/**
 * bulkCommits writes through `git fast-import` when it can, and must
 * produce exactly what the per-commit `git add . && git commit` path
 * produces. Every equivalence test here builds the same history twice,
 * once on the fast path and once with `{ hooks: true }` (which forces
 * the per-commit path), and compares the results.
 */

import { existsSync } from 'fs'
import { chmod, readdir, rm } from 'fs/promises'
import { join } from 'path'

import { createTempGitRepo, type TempGitRepo } from '../tempGitRepo'
import { bulkCommits, type BulkCommitSpec, type BulkCommitsOptions } from './bulkCommits'
import { cleanupMessage, toRawDate } from './fastImport'
import { installHook } from './hooks'
import { withAuthor } from './scopes'
import type { Step } from './types'

const repos: TempGitRepo[] = []

afterEach(async () => {
  await Promise.all(repos.splice(0).map((r) => r.cleanup()))
})

async function fresh(): Promise<TempGitRepo> {
  const repo = await createTempGitRepo()
  repos.push(repo)
  return repo
}

type RepoState = {
  log: string
  index: string
  status: string
  files: Record<string, string>
}

async function stateOf(repo: TempGitRepo, paths: string[]): Promise<RepoState> {
  const files: Record<string, string> = {}
  for (const p of paths) files[p] = await repo.readFile(p)
  return {
    log: await repo.git.raw(['log', '--all', '--format=%H %T %an <%ae> %ad %cn <%ce> %cd%n%B', '--date=raw']),
    index: await repo.git.raw(['ls-files', '-s']),
    status: await repo.git.raw(['status', '--porcelain=v1', '--untracked-files=all']),
    files,
  }
}

/** Build `setup` then `bulkCommits(specs)` both ways and return both states. */
async function bothWays(
  specs: BulkCommitSpec[],
  setup: Step = async () => {},
  wrap: (s: Step) => Step = (s) => s,
  paths: string[] = [],
): Promise<[RepoState, RepoState]> {
  const run = async (opts: BulkCommitsOptions) => {
    const repo = await fresh()
    await setup(repo)
    await wrap(bulkCommits(specs, opts))(repo)
    return stateOf(repo, paths)
  }
  return [await run({}), await run({ hooks: true })]
}

/**
 * Record the git subcommands spawned while `fn` runs. Patches the CJS
 * `child_process` module object, which both this library and
 * simple-git call through.
 */
async function recordGitCommands(fn: () => Promise<void>): Promise<string[]> {
  // eslint-disable-next-line @typescript-eslint/no-var-requires
  const cp = require('child_process') as typeof import('child_process')
  const original = cp.spawn
  const commands: string[] = []
  cp.spawn = ((cmd: string, args?: readonly string[], ...rest: unknown[]) => {
    if (String(cmd).endsWith('git')) {
      // The subcommand: the first argument that isn't an option or the
      // value of a leading `-c name=value`.
      const list = [...(args ?? [])]
      let i = 0
      while (i < list.length && list[i].startsWith('-')) i += list[i] === '-c' ? 2 : 1
      commands.push(list[i] ?? '')
    }
    return (original as (...a: unknown[]) => unknown)(cmd, args, ...rest)
  }) as typeof cp.spawn
  try {
    await fn()
  } finally {
    cp.spawn = original
  }
  return commands
}

const SPECS: BulkCommitSpec[] = Array.from({ length: 25 }, (_, i) => ({
  message: `feat: change ${i}`,
  files: {
    [`src/file-${i}.ts`]: `export const v${i} = ${i}\n`,
    'CHANGELOG.md': `## ${i}\n`,
  },
}))

describe('bulkCommits fast path', () => {
  it('writes 25 commits with one fast-import and no git commit', async () => {
    const repo = await fresh()
    const commands = await recordGitCommands(() => bulkCommits(SPECS)(repo))
    expect(commands.filter((c) => c === 'fast-import')).toHaveLength(1)
    expect(commands).not.toContain('commit')
    expect(commands).not.toContain('add')
    // status, var, ls-files and check-ignore in parallel, then
    // fast-import, then update-index.
    expect(commands).toHaveLength(6)
    expect((await repo.git.raw(['rev-list', '--count', 'HEAD'])).trim()).toBe('25')
    expect((await repo.git.status()).isClean()).toBe(true)
  })

  it('matches the per-commit path byte for byte', async () => {
    const [fast, slow] = await bothWays(SPECS, undefined, undefined, ['CHANGELOG.md', 'src/file-24.ts'])
    expect(fast).toEqual(slow)
    expect(fast.status).toBe('')
  })

  it('matches with pinned dates, offsets, empty commits and messy messages', async () => {
    const specs: BulkCommitSpec[] = [
      { message: '\n\nfeat: a   \n\n\n\nbody line\t\n\n', files: { 'a.txt': 'a\n' }, date: '2024-03-01T10:00:00Z' },
      { message: 'chore: empty', date: '2024-03-01T12:30:00+02:00' },
      { message: 'fix: b', files: { 'dir/b.txt': 'b\n', 'a.txt': 'a2\n' }, date: '2024-03-02 08:15:30.250-0530' },
      { message: 'docs: unicode ✓', files: { 'docs/ünïcode.md': 'héllo\n', 'with space.txt': 'x' } },
      { message: 'chore: empty files map', files: {} },
    ]
    const [fast, slow] = await bothWays(specs, undefined, undefined, ['a.txt', 'docs/ünïcode.md'])
    expect(fast).toEqual(slow)
  })

  it('matches when continuing an existing branch', async () => {
    const setup: Step = async (repo) => {
      await repo.writeFile('README.md', 'hi\n')
      await repo.commitAll('init')
    }
    const [fast, slow] = await bothWays(SPECS.slice(0, 5), setup)
    expect(fast).toEqual(slow)
  })

  it('matches inside withAuthor', async () => {
    const wrap = (s: Step) => withAuthor({ name: 'Alice', email: 'alice@example.com' }, s)
    const [fast, slow] = await bothWays(SPECS.slice(0, 3), undefined, wrap)
    expect(fast).toEqual(slow)
    expect(fast.log).toContain('Alice <alice@example.com>')
  })

  if (process.platform !== 'win32') {
    it('keeps the executable bit on a tracked file', async () => {
      const setup: Step = async (repo) => {
        await repo.writeFile('run.sh', '#!/bin/sh\n')
        await chmod(join(repo.path, 'run.sh'), 0o755)
        await repo.commitAll('init')
      }
      const specs: BulkCommitSpec[] = [{ message: 'update script', files: { 'run.sh': '#!/bin/sh\necho hi\n' } }]
      const [fast, slow] = await bothWays(specs, setup)
      expect(fast).toEqual(slow)
      expect(fast.index).toMatch(/^100755 .*\trun\.sh$/m)
    })
  }

  it('shares the commit clock with the atoms that follow', async () => {
    const build = async (opts: BulkCommitsOptions) => {
      const repo = await fresh()
      await bulkCommits(SPECS.slice(0, 3), opts)(repo)
      await repo.writeFile('after.txt', 'x\n')
      await repo.commitAll('after')
      return repo.git.raw(['log', '--format=%H %ad', '--date=iso-strict'])
    }
    expect(await build({})).toBe(await build({ hooks: true }))
  })
})

describe('bulkCommits object storage', () => {
  // 25 specs × (commit + tree + subtree + 2 blobs) is well over git's
  // default fastimport.unpackLimit of 100.
  const packs = async (repo: TempGitRepo) =>
    (await readdir(join(repo.path, '.git', 'objects', 'pack')).catch(() => [] as string[])).filter((f) =>
      f.endsWith('.pack'),
    )
  const looseFile = (repo: TempGitRepo, sha: string) => join(repo.path, '.git', 'objects', sha.slice(0, 2), sha.slice(2))

  it('packs a large run by default', async () => {
    const repo = await fresh()
    await bulkCommits(SPECS)(repo)
    expect(await packs(repo)).toHaveLength(1)
    const head = (await repo.git.revparse(['HEAD'])).trim()
    expect(existsSync(looseFile(repo, head))).toBe(false)
  })

  it('keeps a small run loose, as git does below the unpack limit', async () => {
    const repo = await fresh()
    await bulkCommits(SPECS.slice(0, 2))(repo)
    expect(await packs(repo)).toHaveLength(0)
    expect(existsSync(looseFile(repo, (await repo.git.revparse(['HEAD'])).trim()))).toBe(true)
  })

  it('writes every object loose with loose: true, still through one fast-import', async () => {
    const repo = await fresh()
    const commands = await recordGitCommands(() => bulkCommits(SPECS, { loose: true })(repo))
    expect(commands.filter((c) => c === 'fast-import')).toHaveLength(1)
    expect(commands).not.toContain('commit')
    expect(await packs(repo)).toHaveLength(0)
    const head = (await repo.git.revparse(['HEAD'])).trim()
    expect(existsSync(looseFile(repo, head))).toBe(true)

    // Same commits as the default path.
    const other = await fresh()
    await bulkCommits(SPECS)(other)
    expect((await other.git.revparse(['HEAD'])).trim()).toBe(head)

    // The corruption pattern from #175: deleting the loose object breaks it.
    await rm(looseFile(repo, head))
    await expect(repo.git.raw(['cat-file', '-t', head])).rejects.toThrow()
  })
})

describe('bulkCommits falls back to git commit', () => {
  it('when the work tree has untracked files (swept into the first commit)', async () => {
    const setup: Step = async (repo) => repo.writeFile('stray.txt', 'stray\n')
    const [fast, slow] = await bothWays(SPECS.slice(0, 2), setup)
    expect(fast).toEqual(slow)
    expect(fast.index).toContain('stray.txt')
  })

  it('when a written path is ignored', async () => {
    const setup: Step = async (repo) => {
      await repo.writeFile('.gitignore', '*.log\n')
      await repo.commitAll('ignore logs')
    }
    const specs: BulkCommitSpec[] = [{ message: 'add', files: { 'keep.txt': 'k\n', 'debug.log': 'noise\n' } }]
    const [fast, slow] = await bothWays(specs, setup)
    expect(fast).toEqual(slow)
    expect(fast.index).not.toContain('debug.log')
  })

  it('when a spec writes .gitignore', async () => {
    const specs: BulkCommitSpec[] = [
      { message: 'ignore', files: { '.gitignore': 'out/\n' } },
      { message: 'build', files: { 'src.ts': 's\n', 'out/x.js': 'x\n' } },
    ]
    const [fast, slow] = await bothWays(specs)
    expect(fast).toEqual(slow)
    expect(fast.index).not.toContain('out/x.js')
  })

  it('when HEAD is detached', async () => {
    const setup: Step = async (repo) => {
      await repo.writeFile('a.txt', 'a\n')
      await repo.commitAll('init')
      await repo.git.raw(['checkout', '--detach'])
    }
    const [fast, slow] = await bothWays(SPECS.slice(0, 2), setup)
    expect(fast).toEqual(slow)
  })

  it('when a date has no timezone', async () => {
    const repo = await fresh()
    const commands = await recordGitCommands(() =>
      bulkCommits([{ message: 'local', date: '2024-01-01T00:00:00' }])(repo),
    )
    expect(commands).not.toContain('fast-import')
    expect(commands).toContain('commit')
  })

  it('when a commit hook is installed, so the hook fires', async () => {
    const repo = await fresh()
    await installHook('post-commit', '#!/bin/sh\necho fired >> "$(git rev-parse --git-dir)/fired.log"\n')(repo)
    await bulkCommits(SPECS.slice(0, 3))(repo)
    const log = await repo.readFile('.git/fired.log')
    expect(log.trim().split('\n')).toHaveLength(3)
  })

  it('skips installed hooks with { hooks: false }', async () => {
    const repo = await fresh()
    await installHook('post-commit', '#!/bin/sh\necho fired >> "$(git rev-parse --git-dir)/fired.log"\n')(repo)
    await bulkCommits(SPECS.slice(0, 3), { hooks: false })(repo)
    expect(await repo.exists('.git/fired.log')).toBe(false)
    expect((await repo.git.raw(['rev-list', '--count', 'HEAD'])).trim()).toBe('3')
  })
})

describe('cleanupMessage', () => {
  it.each([
    ['subject', 'subject\n'],
    ['subject\n', 'subject\n'],
    ['  \n\nsubject  \n\n\n\nbody\t\n\n', 'subject\n\nbody\n'],
    ['a\n \nb', 'a\n\nb\n'],
    ['   ', ''],
    ['# not a comment in -m mode', '# not a comment in -m mode\n'],
  ])('%j → %j', (input, expected) => {
    expect(cleanupMessage(input)).toBe(expected)
  })
})

describe('toRawDate', () => {
  it.each([
    ['2020-01-01T00:00:00.000Z', '1577836800 +0000'],
    ['2020-01-01T00:00:00Z', '1577836800 +0000'],
    ['2020-01-01T02:00:00+02:00', '1577836800 +0200'],
    ['2020-01-01 00:00:00 -0530', '1577856600 -0530'],
    ['2020-01-01T00:00Z', '1577836800 +0000'],
  ])('%s → %s', (input, expected) => {
    expect(toRawDate(input)).toBe(expected)
  })

  it.each(['2020-01-01T00:00:00', '2 weeks ago', 'Mon, 1 Jan 2024 00:00:00 +0000', '2020-02-30T00:00:00Z', '2020-13-01T00:00:00Z'])(
    'rejects %s',
    (input) => {
      expect(toRawDate(input)).toBeNull()
    },
  )
})
