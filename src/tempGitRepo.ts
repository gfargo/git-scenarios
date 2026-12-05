import {
  access,
  appendFile,
  mkdir,
  readFile as readFileFs,
  realpath,
  rm,
  stat,
  writeFile as writeFileContent,
} from 'fs/promises'
import { constants, rmSync } from 'fs'
import { dirname, join, resolve } from 'path'
import { simpleGit, type SimpleGit } from 'simple-git'

import { InvalidArgumentError } from './errors'
import { allocateRepoDir } from './repoDir'

import { nextCommitDate, resetCommitClock } from './commitClock'
import { datePin, gitAt } from './atoms/gitEnv'
import { snapshotRepo, type RepoSnapshot } from './snapshot'

/**
 * Handle returned by `createTempGitRepo` and every scenario factory.
 *
 * Tests get a real on-disk git repo plus a few convenience helpers.
 * The repo is fully owned by the caller — call `cleanup()` in test
 * teardown to remove it, or set `autoCleanup: true` for a process-exit
 * safety net.
 */
export type TempGitRepo = {
  /**
   * Absolute path to the directory containing the repo, with symlinks
   * resolved: the same string `git rev-parse --show-toplevel` prints.
   * On macOS that is `/private/var/folders/…`, not the `/var/folders/…`
   * that `os.tmpdir()` returns.
   */
  path: string
  /** Pre-configured `simple-git` instance bound to `path`. */
  git: SimpleGit
  /**
   * Write `content` to a path relative to the repo root. Parent
   * directories are created as needed. Does NOT stage.
   */
  writeFile: (filePath: string, content: string) => Promise<void>
  /**
   * Read a file's content (utf-8) from a path relative to the repo
   * root. Throws if the file doesn't exist.
   */
  readFile: (filePath: string) => Promise<string>
  /**
   * Test whether a path exists in the repo (relative to the repo
   * root). Returns `true` for files and directories alike.
   */
  exists: (filePath: string) => Promise<boolean>
  /** `git add . && git commit -m <message>` in one call. */
  commitAll: (message: string) => Promise<void>
  /**
   * Capture a structured snapshot of the repo's current state — HEAD,
   * branches, working-tree status, in-progress operation, conflicts,
   * stashes, and the commit graph. Read-only. The programmatic
   * counterpart to the `git-scenarios inspect` CLI command.
   */
  snapshot: () => Promise<RepoSnapshot>
  /**
   * Remove the temp directory. Safe to call multiple times — the
   * second call is a no-op. `cleanup` also removes the repo from the
   * autoCleanup tracker so the process-exit hook doesn't double-free.
   */
  cleanup: () => Promise<void>
}

export type CreateTempGitRepoOptions = {
  /**
   * When true, the repo is automatically cleaned up when the process
   * exits (via a `beforeExit` hook). This is a safety net — you should
   * still call `cleanup()` explicitly in test teardown, but this
   * catches cases where a test crashes or forgets to clean up.
   *
   * Default: false (backward-compatible — repos persist until
   * explicitly cleaned up or removed via `git-scenarios clean`).
   */
  autoCleanup?: boolean
  /**
   * When true, `spinUpScenario` and `fromScenario` serve this repo
   * from a content-addressed template cache rather than replaying the
   * scenario's atoms on every call. Cache hits are near-instant (a
   * directory copy instead of replaying all commits).
   *
   * Cache key: `${scenarioName}@${libraryVersion}`.
   * Cache root: `$GIT_SCENARIOS_CACHE_DIR` or `<os.tmpdir()>/git-scenarios-cache`.
   *
   * Default: false.
   */
  cache?: boolean
  /**
   * Create the repo at exactly this path instead of a fresh temp
   * directory. Missing parent directories are created. The directory
   * must not exist yet or be empty. `cleanup()` removes it.
   *
   * For tests that need repos at fixed places relative to each other
   * (a repo inside an allowed root, a sibling outside it). Can't be
   * combined with `parent`.
   */
  dir?: string
  /**
   * Create the repo in a fresh uniquely named directory under `parent`
   * (created if missing) instead of under `os.tmpdir()`. Can't be
   * combined with `dir`.
   */
  parent?: string
}

/** Options for {@link openRepo}. */
export type OpenRepoOptions = {
  /** Same as {@link CreateTempGitRepoOptions.autoCleanup}. Default: false. */
  autoCleanup?: boolean
}

/**
 * Tracks repos registered for auto-cleanup. The process-exit hook
 * iterates this set and removes any that haven't been cleaned up yet.
 */
const autoCleanupPaths = new Set<string>()
let exitHookRegistered = false

function registerExitHook(): void {
  if (exitHookRegistered) return
  exitHookRegistered = true

  process.on('exit', () => {
    // Synchronous cleanup on exit — async won't complete in 'exit' handler
    for (const p of autoCleanupPaths) {
      try {
        rmSync(p, { recursive: true, force: true })
      } catch {
        // Best effort — don't crash the exit
      }
    }
  })
}

const DEFAULT_USER_NAME = 'Git Scenarios Test'
const DEFAULT_USER_EMAIL = 'test@git-scenarios.dev'

/**
 * Appended to the `.git/config` that `git init` writes, in the same
 * format `git config` itself uses. Equivalent to running
 * `git config user.name …`, `user.email …`, `commit.gpgsign false` and
 * `tag.gpgsign false`, without four extra processes. Signing is off
 * for tags as well as commits so a developer's global
 * `tag.gpgsign=true` can't make an annotated-tag atom call gpg.
 */
const REPO_CONFIG = [
  '[user]',
  `\tname = ${DEFAULT_USER_NAME}`,
  `\temail = ${DEFAULT_USER_EMAIL}`,
  '[commit]',
  '\tgpgsign = false',
  '[tag]',
  '\tgpgsign = false',
  '',
].join('\n')

/** Build a TempGitRepo handle for an already-configured git directory. */
function makeRepoHandle(
  repoPath: string,
  git: SimpleGit,
  options: CreateTempGitRepoOptions,
): TempGitRepo {
  if (options.autoCleanup) {
    autoCleanupPaths.add(repoPath)
    registerExitHook()
  }

  const writeFile = async (filePath: string, content: string) => {
    const absolutePath = join(repoPath, filePath)
    await mkdir(dirname(absolutePath), { recursive: true })
    await writeFileContent(absolutePath, content)
  }

  const readFile = async (filePath: string) => readFileFs(join(repoPath, filePath), 'utf8')

  const exists = async (filePath: string): Promise<boolean> => {
    try {
      await access(join(repoPath, filePath), constants.F_OK)
      return true
    } catch {
      return false
    }
  }

  return {
    path: repoPath,
    git,
    writeFile,
    readFile,
    exists,
    commitAll: async (message: string) => {
      await git.add('.')
      // Deterministic date so the commit hash is reproducible. An
      // explicit-date path isn't offered here — callers that need to
      // pin a date use the `commit`/`addCommit` atoms.
      const date = nextCommitDate(repoPath)
      // Merge (never replace) the environment so hooks keep PATH/HOME,
      // and use a fresh instance so the pin doesn't leak onto `git`.
      await gitAt(repoPath, datePin(date)).commit(message)
    },
    snapshot: () => snapshotRepo(git),
    cleanup: async () => {
      autoCleanupPaths.delete(repoPath)
      resetCommitClock(repoPath)
      await rm(repoPath, { recursive: true, force: true })
    },
  }
}

/**
 * Create a fresh temporary git repository.
 *
 * The repo is initialized with:
 * - Branch: `main`
 * - Identity: `Git Scenarios Test <test@git-scenarios.dev>`
 * - GPG signing: disabled (`commit.gpgsign=false`, `tag.gpgsign=false`)
 *
 * Costs a single git process (`git init`); the branch and config are
 * written to `.git/` directly.
 *
 * The repo goes in a fresh directory under `os.tmpdir()`, or where the
 * `dir` / `parent` options say. `repo.path` has symlinks resolved.
 *
 * @param options - Configuration options
 * @returns A TempGitRepo handle with path, git instance, and helpers
 */
export async function createTempGitRepo(
  options: CreateTempGitRepoOptions = {},
): Promise<TempGitRepo> {
  const repoPath = await allocateRepoDir(options)
  const git = simpleGit(repoPath)

  // One git process. `git init` still does the platform probing
  // (core.ignorecase, core.precomposeunicode, core.filemode, symlinks)
  // that a hand-built `.git` would miss. Everything after that is plain
  // file writes: under a parallel test runner each extra git spawn
  // costs far more than the write it replaces.
  //
  // `git init -b main` would set the branch too, but it needs git 2.28
  // and the library supports 2.25, so HEAD is written directly. That is
  // exactly what `git checkout -b main` does on an unborn branch.
  await git.init()
  const gitDir = join(repoPath, '.git')
  await writeFileContent(join(gitDir, 'HEAD'), 'ref: refs/heads/main\n')
  await appendFile(join(gitDir, 'config'), REPO_CONFIG)

  return makeRepoHandle(repoPath, git, options)
}

/** Options for {@link createBareRepo}. */
export type CreateBareRepoOptions = {
  /** Same as {@link CreateTempGitRepoOptions.autoCleanup}. Default: false. */
  autoCleanup?: boolean
  /**
   * Branch the bare repo's `HEAD` points at, and so the branch a clone
   * checks out. Default: `main`, matching `createTempGitRepo`.
   */
  head?: string
  /**
   * Create the bare repo at exactly this path (parents are created; it
   * must not exist yet or be empty) instead of a fresh temp directory.
   * Same as {@link CreateTempGitRepoOptions.dir}.
   */
  dir?: string
  /**
   * Create the bare repo in a fresh directory under `parent`. Same as
   * {@link CreateTempGitRepoOptions.parent}.
   */
  parent?: string
}

/**
 * Create a bare repository: a real remote to push to, fetch from and
 * clone. Returns the same handle shape as {@link createTempGitRepo};
 * `path` is the bare repo directory (canonical), and `git` runs
 * commands in it. The work-tree helpers (`writeFile`, `commitAll`)
 * don't apply to a bare repo.
 *
 * `HEAD` is written directly to `refs/heads/<head>` (default `main`), so
 * the result doesn't depend on `init.defaultBranch` or on which config
 * git happened to read. Without that, a bare repo made on a CI machine
 * points at `master` while the fixtures are on `main`, and a clone
 * lands on an unborn branch.
 *
 *   const remote = await createBareRepo()
 *   await addRemote('origin', remote.path)(repo)
 *   await repo.git.push(['-u', 'origin', 'main'])
 *
 * See `withBareRemote` for the common case of adding a bare remote to a
 * fixture and pushing to it in one step.
 */
export async function createBareRepo(options: CreateBareRepoOptions = {}): Promise<TempGitRepo> {
  const head = options.head ?? 'main'
  const repoPath = await allocateRepoDir({ dir: options.dir, parent: options.parent })
  await gitAt(repoPath).raw(['init', '--bare', '-q'])
  await writeFileContent(join(repoPath, 'HEAD'), `ref: refs/heads/${head}\n`)
  return makeRepoHandle(repoPath, simpleGit(repoPath), { autoCleanup: options.autoCleanup })
}

/**
 * Get a full repo handle for a git repository that already exists on
 * disk: one built by hand, moved with `fs.rename`, cloned, or made by
 * another tool. Atoms that need a whole handle (`bulkCommits`,
 * `writeFiles`, …) work on it like on one from `createTempGitRepo`.
 *
 * Nothing in the repo changes: no `git init`, no identity config. The
 * handle's `path` is the canonical form of `path`. Its `cleanup()`
 * deletes the directory, as it does for any other handle.
 *
 *   renameSync(built.path, join(root, 'project'))
 *   const repo = await openRepo(join(root, 'project'))
 *   await bulkCommits(specs)(repo)
 *
 * Throws `InvalidArgumentError` when `path` is not a directory holding
 * a work tree (a `.git` entry) or a bare repository.
 */
export async function openRepo(path: string, options: OpenRepoOptions = {}): Promise<TempGitRepo> {
  const fail = (constraint: string): never => {
    throw new InvalidArgumentError({ parameterName: 'path', constraint, atomName: 'openRepo' })
  }
  let repoPath: string
  try {
    repoPath = await realpath(resolve(path))
  } catch {
    return fail(`${resolve(path)} does not exist`)
  }
  if (!(await stat(repoPath)).isDirectory()) fail(`${repoPath} is not a directory`)
  const has = async (entry: string) =>
    access(join(repoPath, entry), constants.F_OK).then(
      () => true,
      () => false,
    )
  const isWorkTree = await has('.git')
  const isBare = !isWorkTree && (await has('HEAD')) && (await has('objects')) && (await has('refs'))
  if (!isWorkTree && !isBare) fail(`${repoPath} is not a git repository`)
  return wrapRepoAtPath(repoPath, { autoCleanup: options.autoCleanup })
}

/**
 * Wrap an already-initialised on-disk git repo in a TempGitRepo handle.
 * The directory must already contain a valid `.git` tree — no `git init`
 * or identity config is applied. Used by the scenario cache layer to wrap
 * a directory copied from a cached template.
 *
 * @param repoPath - Absolute path to an existing git repository
 * @param options - Configuration options (autoCleanup, etc.)
 */
export async function wrapRepoAtPath(
  repoPath: string,
  options: CreateTempGitRepoOptions = {},
): Promise<TempGitRepo> {
  const git = simpleGit(repoPath)
  return makeRepoHandle(repoPath, git, options)
}
