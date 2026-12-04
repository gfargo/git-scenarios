/**
 * Mutation guard for a fixture shared across read-only tests.
 *
 * The `describeWithScenario` adapters build their scenario once per
 * describe block and hand the same repo to every test in it. That is
 * the cheap way to test read-only code, and it's only safe while no
 * test changes the repo: a test that commits, checks out or leaves a
 * file behind changes what every later test sees, and the failures
 * show up far from their cause.
 *
 * With `readOnly: true` the adapters take a {@link snapshotRepo}
 * baseline after setup and check the repo after each test. The per-test
 * check is a fingerprint from two git processes run in parallel
 * (`status --porcelain=v2 --branch` and `for-each-ref`) plus a few file
 * checks for in-progress operations. It catches anything that moves
 * HEAD or a ref (commits, checkouts, branches, tags, stashes), changes
 * the index or a tracked file, adds an untracked file, or starts a
 * merge, rebase, cherry-pick, revert or bisect. Only on a mismatch does
 * the guard take a fresh `snapshotRepo` to describe what changed.
 */

import { existsSync, readFileSync, statSync } from 'fs'
import { isDeepStrictEqual } from 'util'
import { join, resolve } from 'path'

import { snapshotRepo, type RepoSnapshot } from './snapshot'
import type { TempGitRepo } from './tempGitRepo'

export type ReadOnlyGuard = {
  /**
   * Check the repo against the baseline. Throws when it changed, then
   * adopts the new state as the baseline so only the offending test
   * fails, not every test after it.
   */
  verify: (testName?: string) => Promise<void>
}

const OPERATION_MARKERS = [
  'MERGE_HEAD',
  'CHERRY_PICK_HEAD',
  'REVERT_HEAD',
  'BISECT_LOG',
  'rebase-merge',
  'rebase-apply',
]

function gitDirOf(repoPath: string): string {
  const dotGit = join(repoPath, '.git')
  try {
    if (statSync(dotGit).isDirectory()) return dotGit
    const match = /^gitdir:\s*(.+?)\s*$/m.exec(readFileSync(dotGit, 'utf8'))
    if (match) return resolve(repoPath, match[1])
  } catch {
    // Fall through: no markers can be read, the git output still counts.
  }
  return dotGit
}

/** A cheap string that changes whenever the repo's observable state does. */
async function fingerprint(repo: TempGitRepo, gitDir: string): Promise<string> {
  const [status, refs] = await Promise.all([
    repo.git.raw(['status', '--porcelain=v2', '--branch', '--untracked-files=all', '-z']),
    repo.git.raw(['for-each-ref', '--format=%(refname) %(objectname)']),
  ])
  const markers = OPERATION_MARKERS.filter((m) => existsSync(join(gitDir, m))).join(',')
  return `${status}\n--\n${refs}\n--\n${markers}`
}

function describeChange(before: RepoSnapshot, after: RepoSnapshot): string[] {
  const lines: string[] = []
  for (const key of Object.keys(before) as (keyof RepoSnapshot)[]) {
    if (!isDeepStrictEqual(before[key], after[key])) {
      lines.push(`  ${key}: ${JSON.stringify(before[key])} → ${JSON.stringify(after[key])}`)
    }
  }
  if (lines.length === 0) {
    // The fingerprint saw something the snapshot doesn't model, such
    // as a tracked file edited again or a ref outside refs/heads.
    lines.push('  (working tree, index or refs changed; run `git status` and `git for-each-ref` to see)')
  }
  return lines
}

/** Take the baseline for `repo` and return a guard that checks it. */
export async function createReadOnlyGuard(
  repo: TempGitRepo,
  adapter: string,
): Promise<ReadOnlyGuard> {
  const gitDir = gitDirOf(repo.path)
  let [snapshot, print] = await Promise.all([snapshotRepo(repo.git), fingerprint(repo, gitDir)])
  return {
    verify: async (testName) => {
      const currentPrint = await fingerprint(repo, gitDir)
      if (currentPrint === print) return
      const current = await snapshotRepo(repo.git)
      const changes = describeChange(snapshot, current)
      snapshot = current
      print = currentPrint
      const who = testName ? `Test "${testName}"` : 'A test'
      throw new Error(
        `${adapter}: ${who} changed the shared read-only repo at ${repo.path}.\n` +
          `${changes.join('\n')}\n` +
          'Tests in a readOnly block share one repo and must not modify it. ' +
          'Move this test to a block without readOnly, or build its own repo.',
      )
    },
  }
}
