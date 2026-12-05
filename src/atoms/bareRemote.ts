import { readFileSync, statSync } from 'fs'
import { isAbsolute, join } from 'path'

import { createBareRepo } from '../tempGitRepo'
import { gitForRepo } from './gitEnv'
import type { Step } from './types'
import { withGitError } from './withGitError'

/** Options for {@link withBareRemote}. */
export type WithBareRemoteOptions = {
  /** Remote name. Default: `origin`. */
  name?: string
  /**
   * Push `branch` to the new remote with `git push -u`, so the remote
   * has the commits and the branch tracks it. Default: true. With
   * `false` the remote is added and empty.
   */
  push?: boolean
  /**
   * Branch to push, and the branch the bare repo's `HEAD` points at.
   * Default: the branch checked out in the fixture.
   */
  branch?: string
}

/**
 * Directory inside the fixture's git dir that holds the bare remotes
 * `withBareRemote` creates. Inside `.git` so they don't show up in the
 * work tree and go away with `repo.cleanup()`. The scenario cache
 * checks for it: a copied repo would point at the original's remote.
 */
export const BARE_REMOTES_DIR = 'scenario-remotes'

/**
 * Add a real bare repository as a remote and (by default) push the
 * current branch to it with `-u`. For tests that push, fetch, clone,
 * or count ahead/behind against a remote that exists, where
 * `setRemoteRef` / `withRemoteTracking` (which only write the tracking
 * ref) aren't enough.
 *
 *   chain(
 *     addCommit({ message: 'init', files: { 'README.md': '# repo' } }),
 *     withBareRemote(),                       // origin, main pushed, main tracks origin/main
 *     addCommit({ message: 'local only' }),   // main is now 1 ahead of origin/main
 *   )
 *
 * The bare repo lives at `.git/scenario-remotes/<name>.git` in the
 * fixture (read it back with `git remote get-url <name>`), so it is
 * removed with the fixture. Its `HEAD` points at the pushed branch,
 * whatever `init.defaultBranch` git reads, so `git clone` of it checks
 * out that branch.
 *
 * Repos that use it aren't served from the scenario cache: a copy
 * would still point at the original's remote. `cache: true` replays
 * them instead.
 *
 * **Precondition** with `push` (the default): the branch has at least
 * one commit.
 */
export function withBareRemote(options: WithBareRemoteOptions = {}): Step {
  const name = options.name ?? 'origin'
  const push = options.push ?? true
  return async (repo) => {
    await withGitError('withBareRemote', async () => {
      const git = gitForRepo(repo)
      const branch = options.branch ?? (await git.raw(['symbolic-ref', '--short', 'HEAD'])).trim()
      const remote = await createBareRepo({
        dir: join(gitDirOf(repo.path), BARE_REMOTES_DIR, `${name}.git`),
        head: branch,
      })
      await git.raw(['remote', 'add', name, remote.path])
      if (push) await git.raw(['push', '-q', '-u', name, `${branch}:refs/heads/${branch}`])
    })
  }
}

/**
 * The fixture's git dir. `.git` is a directory for every repo the
 * library creates; a linked worktree or submodule checkout has a
 * `.git` file instead, whose `gitdir:` line is followed.
 */
function gitDirOf(repoPath: string): string {
  const dotGit = join(repoPath, '.git')
  if (statSync(dotGit).isDirectory()) return dotGit
  const line = readFileSync(dotGit, 'utf8').trim()
  const target = line.replace(/^gitdir:\s*/, '')
  return isAbsolute(target) ? target : join(repoPath, target)
}
