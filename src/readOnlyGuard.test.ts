import { spawnSync } from 'child_process'
import { join } from 'path'

import { spinUpScenario } from './spinUpScenario'
import { createReadOnlyGuard } from './readOnlyGuard'
import type { TempGitRepo } from './tempGitRepo'

describe('createReadOnlyGuard', () => {
  let repo: TempGitRepo

  beforeEach(async () => {
    repo = await spinUpScenario('two-commit-feature')
  })

  afterEach(async () => {
    await repo.cleanup()
  })

  it('passes while the repo is unchanged, including after reads', async () => {
    const guard = await createReadOnlyGuard(repo, 'test')
    await repo.git.log()
    await repo.git.status()
    await repo.readFile((await repo.git.raw(['ls-files'])).split('\n')[0])
    await expect(guard.verify('reader')).resolves.toBeUndefined()
  })

  it('fails on a new commit and names the test and the fields', async () => {
    const guard = await createReadOnlyGuard(repo, 'describeWithScenario')
    await repo.writeFile('new.txt', 'x\n')
    await repo.commitAll('sneaky')
    const err = await guard.verify('writer').catch((e: Error) => e)
    expect(err).toBeInstanceOf(Error)
    expect((err as Error).message).toMatch(/^describeWithScenario: Test "writer" changed the shared read-only repo/)
    expect((err as Error).message).toMatch(/^ {2}head: /m)
    expect((err as Error).message).toMatch(/^ {2}commitCount: /m)
  })

  it('fails on an untracked file', async () => {
    const guard = await createReadOnlyGuard(repo, 'test')
    await repo.writeFile('stray.txt', 'x\n')
    await expect(guard.verify()).rejects.toThrow(/status: .*stray\.txt/)
  })

  it('fails on a new branch', async () => {
    const guard = await createReadOnlyGuard(repo, 'test')
    await repo.git.raw(['branch', 'extra'])
    await expect(guard.verify()).rejects.toThrow(/branches: /)
  })

  it('adopts the changed state so only the offending test fails', async () => {
    const guard = await createReadOnlyGuard(repo, 'test')
    await repo.writeFile('stray.txt', 'x\n')
    await expect(guard.verify('first')).rejects.toThrow()
    await expect(guard.verify('second')).resolves.toBeUndefined()
  })
})

describe('describeWithScenario readOnly (jest, end to end)', () => {
  it('fails only the test that mutates the shared repo', () => {
    const root = join(__dirname, '..')
    const result = spawnSync(
      process.execPath,
      [
        require.resolve('jest/bin/jest'),
        '--config',
        join(root, 'jest.config.cjs'),
        '--rootDir',
        root,
        '--testMatch',
        '**/src/__fixtures__/readOnlyMutation.fixture.ts',
        '--no-watchman',
        '--ci',
        '--coverage=false',
      ],
      { cwd: root, encoding: 'utf8', env: { ...process.env, FORCE_COLOR: '0' } },
    )
    const output = result.stdout + result.stderr
    expect(result.status).not.toBe(0)
    expect(output).toMatch(/✓ reads the log/)
    expect(output).toMatch(/✕ writes a file/)
    expect(output).toMatch(/✓ still reads after the failure/)
    expect(output).toMatch(/changed the shared read-only repo/)
    expect(output).toMatch(/Tests: +1 failed, 2 passed, 3 total/)
  }, 120_000)
})
