/**
 * Tests for the Jest framework adapter.
 */

import { describeWithScenario, describeEachScenario } from './jest'
import { addCommit, chain, defineScenario, switchToBranch, writeFiles } from './atoms'
import { ScenarioNotFoundError } from './errors'
import { resolveScenarioSource, scenarioLabel } from './resolveScenario'

// Test describeWithScenario with a simple scenario
describeWithScenario('empty-repo', (getRepo) => {
  it('provides a repo instance', () => {
    const repo = getRepo()
    expect(repo).toBeDefined()
    expect(repo.path).toBeTruthy()
    expect(repo.git).toBeDefined()
  })

  it('repo has a .git directory', async () => {
    const { existsSync } = await import('fs')
    const { join } = await import('path')
    const repo = getRepo()
    expect(existsSync(join(repo.path, '.git'))).toBe(true)
  })
})

// Test with a scenario that has actual state
describeWithScenario('two-commit-feature', (getRepo) => {
  it('has commits', async () => {
    const repo = getRepo()
    const log = await repo.git.log()
    expect(log.total).toBeGreaterThan(0)
  })

  it('is on main', async () => {
    const repo = getRepo()
    const status = await repo.git.status()
    expect(status.current).toBe('main')
  })
})

// Test with extra steps
describeWithScenario('empty-repo', (getRepo) => {
  it('has the extra file from extraSteps', async () => {
    const { existsSync } = await import('fs')
    const { join } = await import('path')
    const repo = getRepo()
    // empty-repo has no commits, but our extra step adds a file
    // Note: empty-repo is truly empty (no commits), so writeFiles
    // just puts a file in the worktree without committing
    expect(existsSync(join(repo.path, 'injected.ts'))).toBe(true)
  })
}, {
  extraSteps: [writeFiles({ 'injected.ts': 'injected\n' })],
})

// Test describeEachScenario
describeEachScenario(
  ['two-commit-feature', 'feature-branch-one-commit'],
  (getRepo, scenarioName) => {
    it(`${scenarioName} has a git repo`, async () => {
      const repo = getRepo()
      const status = await repo.git.status()
      expect(status.current).toBeTruthy()
    })
  },
)

// readOnly: the guard runs after each test and these tests only read.
describeWithScenario(
  'two-commit-feature',
  (getRepo) => {
    it('reads the log', async () => {
      expect((await getRepo().git.log()).total).toBeGreaterThan(0)
    })

    it('reads the status', async () => {
      expect((await getRepo().git.status()).current).toBe('main')
    })
  },
  { readOnly: true },
)

// Inline fixtures (#175): a bare Step, shared and guarded like a named one.
describeWithScenario(
  chain(
    addCommit({ message: 'init', files: { 'README.md': '# inline\n' } }),
    switchToBranch('feature/inline'),
    addCommit({ message: 'feat: inline', files: { 'a.ts': 'a\n' } }),
  ),
  (getRepo) => {
    it('builds the repo from the inline steps', async () => {
      const log = await getRepo().git.log()
      expect(log.all.map((c) => c.message)).toEqual(['feat: inline', 'init'])
      expect((await getRepo().git.status()).current).toBe('feature/inline')
    })
  },
  { readOnly: true },
)

// A Scenario object that was never registered.
describeWithScenario(
  defineScenario({
    name: 'unregistered-inline',
    summary: 'one commit',
    description: 'one commit, never registered',
    kind: 'branch',
    setup: addCommit({ message: 'only', files: { 'x.txt': 'x\n' } }),
  }),
  (getRepo) => {
    it('builds the repo from the scenario object', async () => {
      expect((await getRepo().git.log()).latest?.message).toBe('only')
    })
  },
)

describe('resolveScenarioSource', () => {
  it('labels and resolves each kind of source', () => {
    const step = addCommit({ message: 'x' })
    expect(resolveScenarioSource(step)).toBe(step)
    expect(scenarioLabel(step)).toBe('inline')
    expect(scenarioLabel('two-commit-feature')).toBe('two-commit-feature')
    expect(typeof resolveScenarioSource('two-commit-feature')).toBe('function')
    expect(() => resolveScenarioSource('no-such-scenario')).toThrow(ScenarioNotFoundError)
  })
})
