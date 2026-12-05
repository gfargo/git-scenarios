import { execFileSync } from 'child_process'
import { existsSync, readFileSync, realpathSync } from 'fs'
import { mkdtemp, readdir, rm } from 'fs/promises'
import { tmpdir } from 'os'
import { join } from 'path'

import { useHermeticGitConfig } from '../hermetic'
import { cacheRoot, materializeCached } from '../scenarioCache'
import { createBareRepo, createTempGitRepo, type TempGitRepo } from '../tempGitRepo'
import { addCommit } from './addCommit'
import { chain } from './chain'
import { defineScenario } from './defineScenario'
import { BARE_REMOTES_DIR, withBareRemote } from './bareRemote'
import { checkoutBranch, switchToBranch } from './branches'

const git = (cwd: string, ...args: string[]) =>
  execFileSync('git', args, { cwd, encoding: 'utf8', env: { ...process.env } }).trim()

describe('createBareRepo', () => {
  const repos: TempGitRepo[] = []
  afterEach(async () => {
    for (const r of repos.splice(0)) await r.cleanup()
  })

  it('creates a bare repo whose HEAD is main, whatever init.defaultBranch says', async () => {
    const hermetic = useHermeticGitConfig({ config: { 'init.defaultBranch': 'not-main' } })
    try {
      const bare = await createBareRepo()
      repos.push(bare)
      expect(bare.path).toBe(realpathSync.native(bare.path))
      expect(readFileSync(join(bare.path, 'HEAD'), 'utf8')).toBe('ref: refs/heads/main\n')
      expect((await bare.git.raw(['rev-parse', '--is-bare-repository'])).trim()).toBe('true')
    } finally {
      hermetic.restore()
    }
  })

  it('points HEAD at the branch given', async () => {
    const bare = await createBareRepo({ head: 'trunk' })
    repos.push(bare)
    expect(readFileSync(join(bare.path, 'HEAD'), 'utf8')).toBe('ref: refs/heads/trunk\n')
  })

  it('takes an exact dir and refuses a non-empty one', async () => {
    const scratch = realpathSync.native(await mkdtemp(join(tmpdir(), 'git-scenarios-bare-test-')))
    try {
      const bare = await createBareRepo({ dir: join(scratch, 'nested', 'r.git') })
      expect(bare.path).toBe(join(scratch, 'nested', 'r.git'))
      await expect(createBareRepo({ dir: bare.path })).rejects.toThrow(/not empty/)
    } finally {
      await rm(scratch, { recursive: true, force: true })
    }
  })
})

describe('withBareRemote', () => {
  let repo: TempGitRepo
  let scratch: string

  beforeEach(async () => {
    repo = await createTempGitRepo()
    scratch = realpathSync.native(await mkdtemp(join(tmpdir(), 'git-scenarios-bare-test-')))
  })

  afterEach(async () => {
    await repo.cleanup()
    await rm(scratch, { recursive: true, force: true })
  })

  const init = addCommit({ message: 'init', files: { 'README.md': '# repo\n' } })

  it('adds origin inside .git, pushes main with -u, and a clone checks out main', async () => {
    await chain(init, withBareRemote(), addCommit({ message: 'local', files: { 'a.txt': 'a\n' } }))(repo)

    const url = git(repo.path, 'remote', 'get-url', 'origin')
    expect(url).toBe(join(realpathSync.native(repo.path), '.git', BARE_REMOTES_DIR, 'origin.git'))
    expect(git(repo.path, 'rev-parse', '--abbrev-ref', 'main@{upstream}')).toBe('origin/main')
    expect(git(repo.path, 'rev-list', '--left-right', '--count', 'main...origin/main')).toBe('1\t0')
    expect(git(repo.path, 'status', '--porcelain')).toBe('')

    const clone = join(scratch, 'clone')
    // Windows runners set core.autocrlf=true, which would check README.md out with CRLF.
    git(scratch, 'clone', '-q', '-c', 'core.autocrlf=false', url, clone)
    expect(git(clone, 'symbolic-ref', '--short', 'HEAD')).toBe('main')
    expect(readFileSync(join(clone, 'README.md'), 'utf8')).toBe('# repo\n')
  })

  it('is a real remote: pushes from a clone show up on fetch', async () => {
    await chain(init, withBareRemote())(repo)
    const clone = join(scratch, 'clone')
    git(scratch, 'clone', '-q', git(repo.path, 'remote', 'get-url', 'origin'), clone)
    // The clone has no identity of its own and CI has no global config.
    git(clone, '-c', 'user.name=Upstream', '-c', 'user.email=up@example.com', 'commit', '-q', '--allow-empty', '-m', 'upstream only')
    git(clone, 'push', '-q', 'origin', 'main')
    git(repo.path, 'fetch', '-q', 'origin')
    expect(git(repo.path, 'rev-list', '--left-right', '--count', 'main...origin/main')).toBe('0\t1')
  })

  it('takes a name, a branch, and push: false', async () => {
    await chain(
      init,
      switchToBranch('feature'),
      addCommit({ message: 'feat', files: { 'f.txt': 'f\n' } }),
      checkoutBranch('main'),
      withBareRemote({ name: 'upstream', branch: 'feature' }),
      withBareRemote({ name: 'empty', push: false }),
    )(repo)

    const upstream = git(repo.path, 'remote', 'get-url', 'upstream')
    expect(readFileSync(join(upstream, 'HEAD'), 'utf8')).toBe('ref: refs/heads/feature\n')
    expect(git(upstream, 'for-each-ref', '--format=%(refname)')).toBe('refs/heads/feature')
    expect(git(repo.path, 'rev-parse', '--abbrev-ref', 'feature@{upstream}')).toBe('upstream/feature')

    const empty = git(repo.path, 'remote', 'get-url', 'empty')
    expect(existsSync(empty)).toBe(true)
    expect(git(empty, 'for-each-ref')).toBe('')
    expect(readFileSync(join(empty, 'HEAD'), 'utf8')).toBe('ref: refs/heads/main\n')
  })

  it('fails when there is nothing to push', async () => {
    await expect(withBareRemote()(repo)).rejects.toThrow(/main/)
  })

  it('is removed with the fixture', async () => {
    await chain(init, withBareRemote())(repo)
    const url = git(repo.path, 'remote', 'get-url', 'origin')
    await repo.cleanup()
    expect(existsSync(url)).toBe(false)
  })

  it('keeps scenarios that use it out of the scenario cache', async () => {
    const scenario = defineScenario({
      name: 'bare-remote-cache-test',
      summary: 'pushed to a bare origin',
      description: 'pushed to a bare origin',
      kind: 'branch',
      version: '1',
      setup: chain(init, withBareRemote()),
    })
    const served = await materializeCached(scenario)
    try {
      const url = git(served.path, 'remote', 'get-url', 'origin')
      expect(url.startsWith(realpathSync.native(served.path))).toBe(true)
      expect(git(served.path, 'rev-list', '--left-right', '--count', 'main...origin/main')).toBe('0\t0')
      const entries = await readdir(cacheRoot()).catch(() => [] as string[])
      expect(entries.find((e) => e.startsWith('bare-remote-cache-test'))).toBeUndefined()
    } finally {
      await served.cleanup()
    }
  })
})
