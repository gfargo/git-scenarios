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
        '--json',
      ],
      { cwd: root, encoding: 'utf8', env: { ...process.env, FORCE_COLOR: '0' } },
    )
    expect(result.status).not.toBe(0)
    const report = JSON.parse(result.stdout) as {
      numFailedTests: number
      numPassedTests: number
      testResults: { assertionResults: { title: string; status: string; failureMessages: string[] }[] }[]
    }
    const byTitle = Object.fromEntries(
      report.testResults[0].assertionResults.map((a) => [a.title, a]),
    )
    expect(byTitle['reads the log'].status).toBe('passed')
    expect(byTitle['writes a file'].status).toBe('failed')
    expect(byTitle['writes a file'].failureMessages.join('\n')).toMatch(/changed the shared read-only repo/)
    expect(byTitle['still reads after the failure'].status).toBe('passed')
    expect([report.numFailedTests, report.numPassedTests]).toEqual([1, 2])
  }, 120_000)
})
