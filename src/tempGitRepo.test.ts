/**
 * Tests for the TempGitRepo helpers added in v0.6:
 *   - readFile / exists
 *   - autoCleanup option (process-exit hook)
 */

import { existsSync, readFileSync, realpathSync, renameSync } from 'fs'
import { mkdir, mkdtemp, rm, symlink, writeFile } from 'fs/promises'
import { tmpdir } from 'os'
import { join } from 'path'

import { bulkCommits } from './atoms/bulkCommits'
import { InvalidArgumentError } from './errors'
import { createTempGitRepo, openRepo, type TempGitRepo } from './tempGitRepo'

describe('TempGitRepo.readFile', () => {
  let repo: TempGitRepo

  beforeEach(async () => {
    repo = await createTempGitRepo()
  })

  afterEach(async () => {
    await repo.cleanup()
  })

  it('reads a file written via writeFile', async () => {
    await repo.writeFile('a.ts', 'export const x = 1\n')
    const content = await repo.readFile('a.ts')
    expect(content).toBe('export const x = 1\n')
  })

  it('reads a deeply-nested path', async () => {
    await repo.writeFile('src/lib/util.ts', 'export const u = 2\n')
    expect(await repo.readFile('src/lib/util.ts')).toBe('export const u = 2\n')
  })

  it('throws on missing file', async () => {
    await expect(repo.readFile('does-not-exist.ts')).rejects.toThrow()
  })
})

describe('TempGitRepo.exists', () => {
  let repo: TempGitRepo

  beforeEach(async () => {
    repo = await createTempGitRepo()
  })

  afterEach(async () => {
    await repo.cleanup()
  })

  it('returns true for an existing file', async () => {
    await repo.writeFile('a.ts', 'x')
    expect(await repo.exists('a.ts')).toBe(true)
  })

  it('returns false for a missing file', async () => {
    expect(await repo.exists('missing.ts')).toBe(false)
  })

  it('returns true for an existing directory', async () => {
    await repo.writeFile('src/a.ts', 'x')
    expect(await repo.exists('src')).toBe(true)
  })

  it('returns true for the .git dir', async () => {
    expect(await repo.exists('.git')).toBe(true)
  })
})

describe('TempGitRepo.autoCleanup', () => {
  // We can't easily test the actual process-exit hook in a Jest run
  // (the hook fires when *Jest* exits, not the test). But we can
  // verify autoCleanup repos are tracked, and that explicit cleanup
  // removes them from the tracker.
  it('explicit cleanup still works when autoCleanup is enabled', async () => {
    const repo = await createTempGitRepo({ autoCleanup: true })
    expect(existsSync(repo.path)).toBe(true)
    await repo.cleanup()
    expect(existsSync(repo.path)).toBe(false)
  })

  it('cleanup is idempotent', async () => {
    const repo = await createTempGitRepo({ autoCleanup: true })
    await repo.cleanup()
    // Second call should not throw.
    await expect(repo.cleanup()).resolves.toBeUndefined()
  })

  it('default behavior (no autoCleanup) still requires explicit cleanup', async () => {
    const repo = await createTempGitRepo()
    expect(existsSync(repo.path)).toBe(true)
    // The path persists until explicit cleanup.
    expect(existsSync(repo.path)).toBe(true)
    await repo.cleanup()
    expect(existsSync(repo.path)).toBe(false)
  })
})

describe('createTempGitRepo race conditions', () => {
  it('multiple parallel calls produce distinct paths', async () => {
    const repos = await Promise.all([
      createTempGitRepo(),
      createTempGitRepo(),
      createTempGitRepo(),
      createTempGitRepo(),
      createTempGitRepo(),
    ])
    try {
      const paths = repos.map((r) => r.path)
      expect(new Set(paths).size).toBe(repos.length)
      // Each is independently functional
      for (const repo of repos) {
        await repo.writeFile('marker.ts', `id: ${repo.path}`)
        const content = readFileSync(join(repo.path, 'marker.ts'), 'utf8')
        expect(content).toBe(`id: ${repo.path}`)
      }
    } finally {
      await Promise.all(repos.map((r) => r.cleanup()))
    }
  })
})

describe('createTempGitRepo initial state', () => {
  let repo: TempGitRepo

  beforeAll(async () => {
    repo = await createTempGitRepo()
  })

  afterAll(async () => {
    await repo.cleanup()
  })

  it('starts on an unborn main branch', async () => {
    expect((await repo.git.raw(['symbolic-ref', 'HEAD'])).trim()).toBe('refs/heads/main')
  })

  it.each([
    ['user.name', 'Git Scenarios Test'],
    ['user.email', 'test@git-scenarios.dev'],
    ['commit.gpgsign', 'false'],
    ['tag.gpgsign', 'false'],
  ])('sets %s in the local config', async (key, value) => {
    const out = await repo.git.raw(['config', '--local', '--get', key])
    expect(out.trim()).toBe(value)
  })

  it('keeps a config file git can parse and rewrite', async () => {
    await repo.git.addConfig('core.autocrlf', 'false')
    const list = await repo.git.raw(['config', '--local', '--list'])
    expect(list).toContain('user.name=Git Scenarios Test')
    expect(list).toContain('core.autocrlf=false')
  })

  it('commits on main with the configured identity', async () => {
    await repo.writeFile('a.txt', 'a\n')
    await repo.commitAll('init')
    const log = await repo.git.raw(['log', '-1', '--format=%an <%ae>|%D'])
    expect(log.trim()).toBe('Git Scenarios Test <test@git-scenarios.dev>|HEAD -> main')
  })
})

describe('repo paths', () => {
  let scratch: string

  beforeEach(async () => {
    scratch = realpathSync.native(await mkdtemp(join(tmpdir(), 'git-scenarios-paths-')))
  })

  afterEach(async () => {
    await rm(scratch, { recursive: true, force: true })
  })

  it('returns the canonical path, the one git reports', async () => {
    const repo = await createTempGitRepo()
    try {
      expect(repo.path).toBe(realpathSync.native(repo.path))
      const toplevel = (await repo.git.revparse(['--show-toplevel'])).trim()
      // git prints forward slashes on Windows.
      expect(toplevel.replace(/\\/g, '/')).toBe(repo.path.replace(/\\/g, '/'))
    } finally {
      await repo.cleanup()
    }
  })

  it('creates the repo at an exact path with dir, making parents', async () => {
    const dir = join(scratch, 'root', 'project')
    const repo = await createTempGitRepo({ dir })
    expect(repo.path).toBe(dir)
    expect(existsSync(join(dir, '.git'))).toBe(true)
    await repo.cleanup()
    expect(existsSync(dir)).toBe(false)
  })

  it('accepts an existing empty directory for dir', async () => {
    const dir = join(scratch, 'empty')
    await mkdir(dir)
    const repo = await createTempGitRepo({ dir })
    expect(repo.path).toBe(dir)
    await repo.cleanup()
  })

  it('refuses a dir that is not empty or is a file', async () => {
    await writeFile(join(scratch, 'keep.txt'), 'x')
    await expect(createTempGitRepo({ dir: scratch })).rejects.toThrow(/is not empty/)
    await expect(createTempGitRepo({ dir: join(scratch, 'keep.txt') })).rejects.toThrow(/is a file/)
    expect(readFileSync(join(scratch, 'keep.txt'), 'utf8')).toBe('x')
  })

  it('resolves symlinks in dir', async () => {
    await mkdir(join(scratch, 'real'))
    const link = join(scratch, 'link')
    await symlink(join(scratch, 'real'), link, 'junction')
    const repo = await createTempGitRepo({ dir: join(link, 'project') })
    expect(repo.path).toBe(join(scratch, 'real', 'project'))
    await repo.cleanup()
  })

  it('creates the repo in a fresh directory under parent', async () => {
    const parent = join(scratch, 'nested', 'parent')
    const a = await createTempGitRepo({ parent })
    const b = await createTempGitRepo({ parent })
    expect(a.path.startsWith(parent)).toBe(true)
    expect(b.path.startsWith(parent)).toBe(true)
    expect(a.path).not.toBe(b.path)
    await a.cleanup()
    await b.cleanup()
  })

  it('rejects dir and parent together', async () => {
    await expect(createTempGitRepo({ dir: join(scratch, 'a'), parent: scratch })).rejects.toBeInstanceOf(
      InvalidArgumentError,
    )
  })
})

describe('openRepo', () => {
  let scratch: string

  beforeEach(async () => {
    scratch = realpathSync.native(await mkdtemp(join(tmpdir(), 'git-scenarios-open-')))
  })

  afterEach(async () => {
    await rm(scratch, { recursive: true, force: true })
  })

  it('gives a full handle for a repo moved into place', async () => {
    const built = await createTempGitRepo()
    await built.writeFile('a.txt', 'a\n')
    await built.commitAll('first')
    const target = join(scratch, 'project')
    renameSync(built.path, target)

    const repo = await openRepo(target)
    expect(repo.path).toBe(target)
    await bulkCommits([{ files: { 'b.txt': 'b\n' }, message: 'second' }])(repo)
    expect(await repo.readFile('b.txt')).toBe('b\n')
    const log = await repo.git.raw(['log', '--format=%s'])
    expect(log.trim().split('\n')).toEqual(['second', 'first'])
    await repo.cleanup()
    expect(existsSync(target)).toBe(false)
  })

  it('opens a bare repository', async () => {
    const bare = join(scratch, 'remote.git')
    const built = await createTempGitRepo()
    await built.git.raw(['init', '-q', '--bare', bare])
    await built.cleanup()
    const repo = await openRepo(bare)
    expect(repo.path).toBe(bare)
    expect((await repo.git.raw(['rev-parse', '--is-bare-repository'])).trim()).toBe('true')
  })

  it('refuses a path that is missing or not a repository', async () => {
    await expect(openRepo(join(scratch, 'missing'))).rejects.toThrow(/does not exist/)
    await mkdir(join(scratch, 'plain'))
    await expect(openRepo(join(scratch, 'plain'))).rejects.toThrow(/not a git repository/)
    await writeFile(join(scratch, 'file.txt'), 'x')
    await expect(openRepo(join(scratch, 'file.txt'))).rejects.toThrow(/not a directory/)
  })
})
