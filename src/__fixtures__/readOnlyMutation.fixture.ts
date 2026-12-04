/**
 * Run only by readOnlyGuard.test.ts in a child jest process. The middle
 * test mutates a readOnly fixture and must be the only one to fail.
 */
import { describeWithScenario } from '../jest'

describeWithScenario(
  'two-commit-feature',
  (getRepo) => {
    it('reads the log', async () => {
      expect((await getRepo().git.log()).total).toBeGreaterThan(0)
    })

    it('writes a file', async () => {
      await getRepo().writeFile('oops.txt', 'mutation\n')
    })

    it('still reads after the failure', async () => {
      expect((await getRepo().git.log()).total).toBeGreaterThan(0)
    })
  },
  { readOnly: true },
)
