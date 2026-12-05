import { datePin, gitForRepo } from './gitEnv'
import { nextCommitDate } from '../commitClock'
import { planFastImport } from './fastImport'
import type { FileMap, Step } from './types'
import { writeFiles } from './writeFiles'

/**
 * A single commit spec for `bulkCommits`.
 *
 *   - `message` — the commit subject
 *   - `files` — optional FileMap to write before staging + committing.
 *     When omitted, the commit is empty (uses `--allow-empty`).
 *   - `date` — optional pinned author + committer date (ISO).
 */
export type BulkCommitSpec = {
  message: string
  files?: FileMap
  date?: string
}

/** Options for `bulkCommits`. */
export type BulkCommitsOptions = {
  /**
   * Whether commit hooks (`pre-commit`, `prepare-commit-msg`,
   * `commit-msg`, `post-commit`) run for each commit.
   *
   *   - `undefined` (default): hooks run if any are installed. With
   *     none installed, every commit is written by one `git fast-import`.
   *   - `true`: always commit one by one with `git commit`, so hooks fire.
   *   - `false`: use fast-import even when hooks are installed; they
   *     don't run.
   */
  hooks?: boolean
  /**
   * Write every object loose (`.git/objects/xx/…`), as `git commit`
   * does, instead of letting fast-import pack them. Without it a run
   * that creates fewer than 100 objects (git's
   * `fastimport.unpackLimit`, which defaults to `transfer.unpackLimit`)
   * is already loose, and a bigger one lands in a single pack.
   *
   * Only for tests that touch object files directly, such as deleting
   * one under `.git/objects` to simulate corruption. Costs no extra git
   * process, but loose objects are slower to write in bulk. Default:
   * false.
   */
  loose?: boolean
}

/**
 * Produce a sequence of N commits as a single atom. Equivalent to
 * `chain(...specs.map((s) => addCommit(s)))`, with the same SHAs, but
 * written by one `git fast-import` process instead of two git processes
 * per commit.
 *
 *   bulkCommits([
 *     { message: 'feat: a', files: { 'a.ts': 'a\n' } },
 *     { message: 'feat: b', files: { 'b.ts': 'b\n' } },
 *     { message: 'feat: c' }, // empty commit (no diff)
 *   ])
 *
 * Designed for scenarios that need many commits (large-repo,
 * pagination tests, history-shape stress tests). For small numbers
 * of commits with distinct logic, use `chain(...)` of `addCommit`
 * atoms — clearer intent.
 *
 * Specs without `files` are committed with `--allow-empty`, which
 * is the behavior most "fill out a long history" cases want — the
 * commit content doesn't matter, only that the commit exists.
 *
 * ## Fast path
 *
 * The fast path costs a few read-only git processes run in parallel,
 * one `git fast-import` for all the commits, and one
 * `git update-index` to bring the index level with the new HEAD. It
 * produces the same commits `git add . && git commit` would, and
 * `bulkCommits` falls back to that per-commit path whenever it can't
 * guarantee identical output: a dirty work tree, detached HEAD, an
 * operation in progress, installed commit hooks (see
 * {@link BulkCommitsOptions.hooks}), commit signing, attributes files,
 * `\r` in content, writes to `.gitignore`/`.gitattributes` or to an
 * ignored path, or a `date` that isn't ISO-8601 with a timezone.
 *
 * Two side effects differ from the per-commit path: the branch and
 * HEAD reflogs get one `fast-import` entry for the whole run rather
 * than one per commit, and a run that creates 100 objects or more
 * (git's `fastimport.unpackLimit`) lands in a pack rather than as
 * loose objects. Pass `{ loose: true }` to keep every object loose.
 */
export function bulkCommits(specs: BulkCommitSpec[], options: BulkCommitsOptions = {}): Step {
  return async (repo) => {
    if (options.hooks !== true) {
      const plan = await planFastImport(repo, specs, {
        skipHooks: options.hooks === false,
        loose: options.loose === true,
      })
      if (plan) {
        await plan.run()
        return
      }
    }

    for (const spec of specs) {
      const hasFiles = spec.files && Object.keys(spec.files).length > 0
      if (hasFiles) {
        await writeFiles(spec.files!)(repo)
      }
      const args = ['commit']
      if (!hasFiles) {
        args.push('--allow-empty')
      } else {
        await repo.git.add('.')
      }
      args.push('-m', spec.message)
      const date = spec.date ?? nextCommitDate(repo.path)
      await gitForRepo(repo, datePin(date)).raw(args)
    }
  }
}
