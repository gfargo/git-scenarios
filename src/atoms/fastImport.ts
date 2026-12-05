/**
 * Write a run of commits through one `git fast-import` process.
 *
 * `bulkCommits` used to run `git add .` and `git commit` per spec: two
 * processes per commit, and under a parallel test runner each spawn
 * costs far more than the work it does. This module builds the same
 * commits (same trees, messages, identities and dates, so the same
 * SHAs) in a single fast-import stream, then brings the index up to
 * date with one `git update-index`.
 *
 * It only takes the fast path when it can guarantee byte-identical
 * output. {@link planFastImport} returns `null` whenever `git commit`
 * could produce something different, and the caller falls back to the
 * commit-by-commit path:
 *
 *   - the work tree or index is dirty (`git add .` would sweep those
 *     changes into the first commit), HEAD is detached, or a merge,
 *     cherry-pick, revert or rebase is in progress
 *   - a commit hook is installed and the caller didn't opt out of it
 *   - commit signing or a non-default `commit.cleanup` is configured
 *   - attributes are in play (`.gitattributes`, `info/attributes`,
 *     `core.attributesFile`), since clean filters, `ident` and
 *     `working-tree-encoding` rewrite blob content
 *   - any content contains `\r` (autocrlf would normalise it)
 *   - a spec writes `.gitignore` or `.gitattributes`, or a written path
 *     is ignored (`git add .` would skip it)
 *   - a path isn't a plain relative path in NFC, or would overwrite a
 *     symlink or submodule
 *   - a pinned date isn't ISO-8601 with an explicit timezone
 *   - a message is empty after git's whitespace cleanup
 */

import { spawn } from 'child_process'
import { existsSync, readFileSync, statSync } from 'fs'
import { isAbsolute, join, resolve } from 'path'

import { nextCommitDate } from '../commitClock'
import type { TempGitRepo } from '../tempGitRepo'
import { gitEnvForRepo } from './gitEnv'
import type { FileMap } from './types'

/** The subset of a bulk commit spec this module needs. */
export type FastImportSpec = {
  message: string
  files?: FileMap
  date?: string
}

type RunResult = { code: number; stdout: Buffer; stderr: string }

/** Spawn git with optional stdin. Resolves with the exit code; never rejects on non-zero. */
function runGit(
  cwd: string,
  args: string[],
  env: NodeJS.ProcessEnv,
  input?: Buffer | string,
): Promise<RunResult> {
  return new Promise((resolvePromise, reject) => {
    const child = spawn('git', args, { cwd, env, stdio: ['pipe', 'pipe', 'pipe'], windowsHide: true })
    const out: Buffer[] = []
    const err: Buffer[] = []
    child.stdout.on('data', (chunk: Buffer) => out.push(chunk))
    child.stderr.on('data', (chunk: Buffer) => err.push(chunk))
    child.on('error', reject)
    child.on('close', (code) => {
      resolvePromise({
        code: code ?? 1,
        stdout: Buffer.concat(out),
        stderr: Buffer.concat(err).toString('utf8'),
      })
    })
    // An early exit closes stdin; the 'close' handler reports the real error.
    child.stdin.on('error', () => {})
    child.stdin.end(input)
  })
}

async function runGitOrThrow(
  cwd: string,
  args: string[],
  env: NodeJS.ProcessEnv,
  input?: Buffer | string,
): Promise<Buffer> {
  const result = await runGit(cwd, args, env, input)
  if (result.code !== 0) {
    throw new Error(`git ${args[0]} failed (exit ${result.code}): ${result.stderr.trim()}`)
  }
  return result.stdout
}

/** Resolve the per-worktree git dir and the common dir for a work tree. */
function resolveGitDirs(repoPath: string): { gitDir: string; commonDir: string } | null {
  const dotGit = join(repoPath, '.git')
  let gitDir: string
  try {
    if (statSync(dotGit).isDirectory()) {
      gitDir = dotGit
    } else {
      const match = /^gitdir:\s*(.+?)\s*$/m.exec(readFileSync(dotGit, 'utf8'))
      if (!match) return null
      gitDir = resolve(repoPath, match[1])
    }
  } catch {
    return null
  }
  let commonDir = gitDir
  const commonFile = join(gitDir, 'commondir')
  if (existsSync(commonFile)) {
    commonDir = resolve(gitDir, readFileSync(commonFile, 'utf8').trim())
  }
  return { gitDir, commonDir }
}

/** Largest value git's int config parser takes: effectively "never pack". */
const LOOSE_UNPACK_LIMIT = 2147483647

const COMMIT_HOOKS = ['pre-commit', 'prepare-commit-msg', 'commit-msg', 'post-commit']

const IN_PROGRESS_MARKERS = [
  'MERGE_HEAD',
  'CHERRY_PICK_HEAD',
  'REVERT_HEAD',
  'rebase-merge',
  'rebase-apply',
  'sequencer',
]

/**
 * Apply git's `whitespace` message cleanup, the mode `git commit -m`
 * uses: strip trailing whitespace from each line, drop leading and
 * trailing blank lines, collapse runs of blank lines into one, and end
 * every line with `\n`.
 */
export function cleanupMessage(message: string): string {
  const out: string[] = []
  let pendingBlank = false
  for (const raw of message.split('\n')) {
    const line = raw.replace(/[ \t\n\v\f\r]+$/, '')
    if (line === '') {
      if (out.length > 0) pendingBlank = true
      continue
    }
    if (pendingBlank) out.push('')
    pendingBlank = false
    out.push(line)
  }
  return out.map((line) => `${line}\n`).join('')
}

const ISO_DATE =
  /^(\d{4})-(\d{2})-(\d{2})[T ](\d{2}):(\d{2})(?::(\d{2})(?:\.\d+)?)?\s*(Z|[+-]\d{2}:?\d{2})$/

/**
 * Convert an ISO-8601 date with an explicit timezone into fast-import's
 * raw `<epoch> <+hhmm>` form, matching how git parses the same string
 * from `GIT_AUTHOR_DATE`. Returns `null` for anything else (relative
 * dates, RFC 2822, no timezone), which sends the caller down the
 * `git commit` path so git does the parsing.
 */
export function toRawDate(date: string): string | null {
  const m = ISO_DATE.exec(date.trim())
  if (!m) return null
  const [year, month, day, hour, minute, second] = m.slice(1, 7).map((v) => (v ? Number(v) : 0))
  if (month < 1 || month > 12 || day < 1 || day > 31 || hour > 23 || minute > 59 || second > 59) {
    return null
  }
  const zone = m[7]
  let offsetMinutes = 0
  let tz = '+0000'
  if (zone !== 'Z') {
    const digits = zone.replace(':', '')
    const sign = digits[0] === '-' ? -1 : 1
    const hh = Number(digits.slice(1, 3))
    const mm = Number(digits.slice(3, 5))
    if (mm > 59) return null
    offsetMinutes = sign * (hh * 60 + mm)
    tz = `${digits[0]}${digits.slice(1, 5)}`
  }
  const utcMs = Date.UTC(year, month - 1, day, hour, minute, second) - offsetMinutes * 60_000
  // Reject dates Date.UTC rolled over (e.g. Feb 30).
  const check = new Date(Date.UTC(year, month - 1, day))
  if (check.getUTCDate() !== day) return null
  return `${Math.floor(utcMs / 1000)} ${tz}`
}

/** A path fast-import can take unquoted and that `git add` would record as-is. */
function isPlainPath(path: string): boolean {
  if (path === '' || path !== path.normalize('NFC')) return false
  if (isAbsolute(path) || path.includes('\\') || path.startsWith('"')) return false
  if (/[\0\n\r]/.test(path)) return false
  return path
    .split('/')
    .every((segment) => segment !== '' && segment !== '.' && segment !== '..' && segment.toLowerCase() !== '.git')
}

function basename(path: string): string {
  return path.slice(path.lastIndexOf('/') + 1)
}

/** Parse `git var -l`: config keys (lowercased) and the two ident lines. Last value wins. */
function parseVarList(output: string): { config: Map<string, string>; author?: string; committer?: string } {
  const config = new Map<string, string>()
  let author: string | undefined
  let committer: string | undefined
  for (const line of output.split('\n')) {
    const eq = line.indexOf('=')
    if (eq < 0) continue
    const key = line.slice(0, eq)
    const value = line.slice(eq + 1)
    if (key === 'GIT_AUTHOR_IDENT') author = value
    else if (key === 'GIT_COMMITTER_IDENT') committer = value
    else config.set(key.toLowerCase(), value)
  }
  return { config, author, committer }
}

/** `Name <email> 123 +0000` → `Name <email>`. */
function identName(ident: string | undefined): string | null {
  if (!ident) return null
  const end = ident.lastIndexOf('>')
  return end < 0 ? null : ident.slice(0, end + 1)
}

function isTrue(value: string | undefined): boolean {
  return value !== undefined && ['true', 'yes', 'on', '1', ''].includes(value.toLowerCase())
}

export type FastImportPlan = {
  /** Run the import. Writes the files, commits, and syncs the index. */
  run: () => Promise<void>
}

export type PlanOptions = {
  /** When true, ignore installed commit hooks (they won't fire). */
  skipHooks: boolean
  /**
   * When true, every object is written loose. fast-import already does
   * that for imports under `fastimport.unpackLimit` objects (default:
   * `transfer.unpackLimit`, 100) and writes a pack above it; this raises
   * the limit for the one process.
   */
  loose?: boolean
}

/**
 * Decide whether `specs` can go through fast-import with output
 * identical to `git commit`, and if so return a plan to run it.
 * Returns `null` when the caller must use the commit-by-commit path.
 * Reads only; nothing is written until `plan.run()`.
 */
export async function planFastImport(
  repo: TempGitRepo,
  specs: FastImportSpec[],
  options: PlanOptions,
): Promise<FastImportPlan | null> {
  if (specs.length === 0) return null

  // ── Checks that need no git process ────────────────────────────────
  const paths = new Set<string>()
  for (const spec of specs) {
    if (spec.date !== undefined && toRawDate(spec.date) === null) return null
    if (cleanupMessage(spec.message) === '') return null
    for (const [path, content] of Object.entries(spec.files ?? {})) {
      if (!isPlainPath(path)) return null
      const name = basename(path).toLowerCase()
      if (name === '.gitignore' || name === '.gitattributes') return null
      if (content.includes('\r')) return null
      paths.add(path)
    }
  }

  const dirs = resolveGitDirs(repo.path)
  if (!dirs) return null
  if (IN_PROGRESS_MARKERS.some((marker) => existsSync(join(dirs.gitDir, marker)))) return null
  if (existsSync(join(repo.path, '.gitattributes'))) return null
  if (existsSync(join(dirs.commonDir, 'info', 'attributes'))) return null

  // ── One round of parallel reads ────────────────────────────────────
  const env = gitEnvForRepo(repo)
  const [status, vars, index, ignored] = await Promise.all([
    runGit(repo.path, ['status', '--porcelain=v2', '--branch', '-z', '--untracked-files=all'], env),
    runGit(repo.path, ['var', '-l'], env),
    paths.size > 0 ? runGit(repo.path, ['ls-files', '-s', '-z'], env) : null,
    paths.size > 0
      ? runGit(repo.path, ['check-ignore', '--stdin', '-z'], env, [...paths].join('\0') + '\0')
      : null,
  ])

  if (status.code !== 0 || vars.code !== 0) return null

  let parent: string | null = null
  let branch: string | null = null
  for (const record of status.stdout.toString('utf8').split('\0')) {
    if (record === '') continue
    if (record.startsWith('# branch.oid ')) {
      const oid = record.slice('# branch.oid '.length)
      parent = oid === '(initial)' ? null : oid
    } else if (record.startsWith('# branch.head ')) {
      branch = record.slice('# branch.head '.length)
    } else if (record.startsWith('# ')) {
      continue
    } else {
      return null // dirty: staged, modified, unmerged or untracked entry
    }
  }
  if (!branch || branch === '(detached)') return null

  const { config, author, committer } = parseVarList(vars.stdout.toString('utf8'))
  const authorIdent = identName(author)
  const committerIdent = identName(committer)
  if (!authorIdent || !committerIdent) return null
  if (isTrue(config.get('commit.gpgsign'))) return null
  if (config.has('commit.cleanup')) return null
  if (config.has('core.attributesfile')) return null
  if (config.has('i18n.commitencoding')) return null

  if (!options.skipHooks) {
    const hooksPath = config.get('core.hookspath')
    const hooksDir = hooksPath ? resolve(repo.path, hooksPath) : join(dirs.commonDir, 'hooks')
    if (COMMIT_HOOKS.some((hook) => existsSync(join(hooksDir, hook)))) return null
  }

  // Modes of tracked paths: `git add` keeps 100755 on an executable file.
  const trackedModes = new Map<string, string>()
  if (index) {
    if (index.code !== 0) return null
    for (const record of index.stdout.toString('utf8').split('\0')) {
      if (record === '') continue
      const tab = record.indexOf('\t')
      const mode = record.slice(0, record.indexOf(' '))
      trackedModes.set(record.slice(tab + 1), mode)
    }
  }
  for (const path of paths) {
    const mode = trackedModes.get(path)
    if (mode !== undefined && mode !== '100644' && mode !== '100755') return null
  }

  // check-ignore exits 1 when nothing is ignored, 0 when something is.
  if (ignored && (ignored.code !== 1 || ignored.stdout.length > 0)) return null

  return {
    run: async () => {
      // Dates come off the commit clock in spec order, exactly as the
      // per-commit path would draw them.
      const chunks: Buffer[] = []
      const push = (text: string) => chunks.push(Buffer.from(text, 'utf8'))
      const pushData = (data: Buffer) => {
        push(`data ${data.length}\n`)
        chunks.push(data)
        push('\n')
      }
      const ref = `refs/heads/${branch}`

      specs.forEach((spec, i) => {
        const raw = toRawDate(spec.date ?? nextCommitDate(repo.path))!
        push(`commit ${ref}\n`)
        push(`author ${authorIdent} ${raw}\n`)
        push(`committer ${committerIdent} ${raw}\n`)
        pushData(Buffer.from(cleanupMessage(spec.message), 'utf8'))
        if (i === 0 && parent) push(`from ${parent}\n`)
        for (const [path, content] of Object.entries(spec.files ?? {})) {
          const mode = trackedModes.get(path) ?? '100644'
          push(`M ${mode} inline ${path}\n`)
          pushData(Buffer.from(content, 'utf8'))
        }
      })
      push('done\n')

      // Final content of each path, in first-written order.
      const finalFiles = new Map<string, string>()
      for (const spec of specs) {
        for (const [path, content] of Object.entries(spec.files ?? {})) finalFiles.set(path, content)
      }
      for (const [path, content] of finalFiles) await repo.writeFile(path, content)

      const importArgs = ['fast-import', '--quiet', '--done']
      if (options.loose) importArgs.unshift('-c', `fastimport.unpackLimit=${LOOSE_UNPACK_LIMIT}`)
      await runGitOrThrow(repo.path, importArgs, env, Buffer.concat(chunks))

      // The work tree already holds the final content and the new HEAD
      // tree is the old one plus these paths, so adding them brings the
      // index level with HEAD and refreshes their stat data.
      if (finalFiles.size > 0) {
        await runGitOrThrow(
          repo.path,
          ['update-index', '--add', '-z', '--stdin'],
          env,
          [...finalFiles.keys()].join('\0') + '\0',
        )
      }
    },
  }
}
