import { execFile } from 'child_process'
import { promisify } from 'util'

import { GitCommandError, InvalidArgumentError } from '../errors'
import { gitEnvForRepo } from './gitEnv'
import type { Step } from './types'

const execFileAsync = promisify(execFile)

/** Options for {@link setConfig}. */
export type SetConfigOptions = {
  /** Remove the key (`git config --unset <key>`) instead of setting it. */
  unset?: boolean
  /**
   * Write a key simple-git refuses to set because it makes git run a
   * program: `core.editor`, `core.pager`, `core.sshCommand`,
   * `core.hooksPath`, `core.fsmonitor`, `diff.external`,
   * `remote.<name>.uploadpack` / `receivepack`, and others. Without
   * it `setConfig` throws for those keys and names this option.
   *
   * The value is written by running git directly instead of through
   * simple-git, so it works the same under simple-git 3 and 4. Only
   * the repo's local config changes. Use it for tests that need git to
   * run something (a fake hung `uploadpack`, an editor stub, an
   * external diff tool), with values you control.
   */
  unsafe?: boolean
}

/**
 * Set a local git config value (`git config <key> <value>`). Scoped
 * to the repository — does not touch the user's global config.
 *
 *   setConfig('commit.template', '.gitmessage')   // pin a template
 *   setConfig('user.signingkey', 'ABC123')        // simulate gpg setup
 *   setConfig('merge.conflictstyle', 'diff3')     // tweak diff style
 *   setConfig('core.editor', 'true', { unsafe: true })  // a key simple-git guards
 *
 * Used by scenarios that exercise tools' reading of repo config —
 * commit-message templates, signing-key detection, merge-tool
 * configuration, hooks paths, etc.
 *
 * Pass `unset: true` to remove the key (`git config --unset <key>`)
 * instead of setting it. Useful for scenarios that test "what
 * happens when this config is missing."
 *
 * Keys that make git run a program need `unsafe: true`; see
 * {@link SetConfigOptions.unsafe}.
 */
export function setConfig(key: string, value: string, options: SetConfigOptions = {}): Step {
  const args = options.unset ? ['config', '--unset', key] : ['config', key, value]
  return async (repo) => {
    if (options.unsafe) {
      try {
        await execFileAsync('git', args, { cwd: repo.path, env: gitEnvForRepo(repo), windowsHide: true })
      } catch (err) {
        const e = err as { code?: number | string; stderr?: string; message: string }
        throw new GitCommandError({
          command: `git ${args.join(' ')}`,
          exitCode: typeof e.code === 'number' ? e.code : 1,
          stderr: e.stderr || e.message,
          atomName: 'setConfig',
        })
      }
      return
    }
    try {
      await repo.git.raw(args)
    } catch (err) {
      // simple-git's guard: "Configuring core.editor is not permitted
      // without enabling allowUnsafeEditor". Point at the opt-in instead.
      if (err instanceof Error && /is not permitted without enabling allowUnsafe/.test(err.message)) {
        throw new InvalidArgumentError({
          parameterName: 'key',
          constraint: `simple-git refuses to set "${key}" (${err.message.split('\n')[0]}); pass { unsafe: true } to setConfig to write it anyway`,
          atomName: 'setConfig',
        })
      }
      throw err
    }
  }
}
