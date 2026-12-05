/**
 * A hermetic git configuration for test processes.
 *
 * Git reads three config files before a repo's own: the system file,
 * the user's global file, and `$XDG_CONFIG_HOME/git/config`. Whatever a
 * developer has there applies to every repo a test suite creates. The
 * usual casualty is `commit.gpgsign=true`: each fixture commit runs gpg,
 * and a suite that passes in CI times out on that one laptop. Others
 * are quieter: `init.defaultBranch`, `core.hooksPath`, `merge.conflictStyle`,
 * `pull.rebase` and `core.autocrlf` all change what a test sees.
 *
 * Environment variables leak the same way. When a suite runs from a git
 * hook (`pre-commit`, `pre-push`), git exports `GIT_DIR`,
 * `GIT_INDEX_FILE` and friends, and every git call the tests make goes
 * to the hook's repository instead of the fixture.
 *
 * {@link useHermeticGitConfig} fixes both for the current process and
 * every child it spawns: it points `GIT_CONFIG_GLOBAL` at a fresh temp
 * file with a fixed identity and signing off, sets
 * `GIT_CONFIG_NOSYSTEM=1`, and clears the variables that redirect git
 * or inject config and identity. Import `@gfargo/git-scenarios/setup`
 * from a test runner's setup file to apply it with the defaults.
 *
 * `GIT_CONFIG_GLOBAL` needs git 2.32 or later. Older git ignores it and
 * still reads the user's global file; `GIT_CONFIG_NOSYSTEM` and the
 * cleared variables work on every version.
 */

import { mkdtempSync, rmSync, writeFileSync } from 'fs'
import { tmpdir } from 'os'
import { join } from 'path'

/** Identity written to the hermetic global config. Matches `createTempGitRepo`. */
export const HERMETIC_USER_NAME = 'Git Scenarios Test'
export const HERMETIC_USER_EMAIL = 'test@git-scenarios.dev'

/**
 * Set to the config path while a hermetic config is applied. The
 * library's own git calls pass `GIT_CONFIG_GLOBAL` through only when it
 * matches this value, so a config file the library created is honored
 * and any other one is still refused. Child processes inherit it.
 */
export const HERMETIC_MARKER_ENV = 'GITSCENARIOS_HERMETIC_CONFIG'

/**
 * Config written to the hermetic global file, as `section.key → value`.
 * Callers can add to or override it through `config`.
 */
export const DEFAULT_HERMETIC_CONFIG: Readonly<Record<string, string>> = Object.freeze({
  'user.name': HERMETIC_USER_NAME,
  'user.email': HERMETIC_USER_EMAIL,
  'commit.gpgsign': 'false',
  'tag.gpgsign': 'false',
  'init.defaultBranch': 'main',
})

/**
 * Variables cleared by default. They either redirect git to another
 * repository (set by git itself when a hook runs the test suite),
 * inject config from the environment, or override the identity and
 * dates the config sets.
 */
export const HERMETIC_CLEARED_ENV: readonly string[] = Object.freeze([
  // Repository location: exported by git to hooks.
  'GIT_DIR',
  'GIT_WORK_TREE',
  'GIT_INDEX_FILE',
  'GIT_OBJECT_DIRECTORY',
  'GIT_ALTERNATE_OBJECT_DIRECTORIES',
  'GIT_COMMON_DIR',
  'GIT_NAMESPACE',
  'GIT_PREFIX',
  // Config injected through the environment.
  'GIT_CONFIG',
  'GIT_CONFIG_PARAMETERS',
  'GIT_CONFIG_COUNT',
  'GIT_CONFIG_SYSTEM',
  // Identity and dates.
  'GIT_AUTHOR_NAME',
  'GIT_AUTHOR_EMAIL',
  'GIT_AUTHOR_DATE',
  'GIT_COMMITTER_NAME',
  'GIT_COMMITTER_EMAIL',
  'GIT_COMMITTER_DATE',
  'EMAIL',
])

export type HermeticGitConfigOptions = {
  /**
   * Extra config entries (`section.key → value`) merged over
   * {@link DEFAULT_HERMETIC_CONFIG}. Use dotted keys; subsections go in
   * the middle, as in `url.https://example.com/.insteadOf`.
   */
  config?: Record<string, string>
  /**
   * Clear {@link HERMETIC_CLEARED_ENV} (and `GIT_CONFIG_KEY_n` /
   * `GIT_CONFIG_VALUE_n`). Default: true.
   */
  clearEnv?: boolean
  /** Environment to modify. Default: `process.env`. */
  env?: NodeJS.ProcessEnv
}

export type HermeticGitConfig = {
  /** Absolute path of the temp global config file. */
  configPath: string
  /** Put back every variable this call changed and delete the temp file. */
  restore: () => void
}

function formatConfig(entries: Record<string, string>): string {
  const sections = new Map<string, string[]>()
  for (const [fullKey, value] of Object.entries(entries)) {
    const first = fullKey.indexOf('.')
    const last = fullKey.lastIndexOf('.')
    if (first <= 0 || last === fullKey.length - 1) {
      throw new Error(`Invalid git config key "${fullKey}": expected section.key`)
    }
    const section = fullKey.slice(0, first)
    const key = fullKey.slice(last + 1)
    const header =
      first === last
        ? `[${section}]`
        : `[${section} "${fullKey.slice(first + 1, last).replace(/\\/g, '\\\\').replace(/"/g, '\\"')}"]`
    const quoted = `"${value.replace(/\\/g, '\\\\').replace(/"/g, '\\"').replace(/\n/g, '\\n')}"`
    const lines = sections.get(header) ?? []
    lines.push(`\t${key} = ${quoted}`)
    sections.set(header, lines)
  }
  let out = ''
  for (const [header, lines] of sections) out += `${header}\n${lines.join('\n')}\n`
  return out
}

/**
 * Give this process (and every git it spawns) a hermetic git config.
 * See the module docs for what changes. Safe to call more than once;
 * each call writes its own file and `restore()` undoes only that call.
 *
 *   const hermetic = useHermeticGitConfig()
 *   // … run git …
 *   hermetic.restore()
 */
export function useHermeticGitConfig(options: HermeticGitConfigOptions = {}): HermeticGitConfig {
  const env = options.env ?? process.env
  // Format first: an invalid key throws before anything is created.
  const text = formatConfig({ ...DEFAULT_HERMETIC_CONFIG, ...options.config })
  const dir = mkdtempSync(join(tmpdir(), 'git-scenarios-config-'))
  const configPath = join(dir, 'gitconfig')
  writeFileSync(configPath, text)

  const saved = new Map<string, string | undefined>()
  const set = (key: string, value: string | undefined) => {
    if (!saved.has(key)) saved.set(key, env[key])
    if (value === undefined) delete env[key]
    else env[key] = value
  }

  if (options.clearEnv !== false) {
    for (const key of HERMETIC_CLEARED_ENV) if (key in env) set(key, undefined)
    for (const key of Object.keys(env)) {
      if (/^GIT_CONFIG_(KEY|VALUE)_\d+$/.test(key)) set(key, undefined)
    }
  }
  set('GIT_CONFIG_GLOBAL', configPath)
  set('GIT_CONFIG_NOSYSTEM', '1')
  set(HERMETIC_MARKER_ENV, configPath)
  // GIT_CONFIG_GLOBAL replaces both ~/.gitconfig and
  // $XDG_CONFIG_HOME/git/config (git 2.32+), so neither is read.

  let restored = false
  return {
    configPath,
    restore: () => {
      if (restored) return
      restored = true
      for (const [key, value] of saved) {
        if (value === undefined) delete env[key]
        else env[key] = value
      }
      rmSync(dir, { recursive: true, force: true })
    },
  }
}

/**
 * Variables the hermetic setup sets that a consumer's own simple-git
 * instance has to be told to keep. See {@link hermeticSimpleGitOptions}.
 */
export const HERMETIC_SIMPLE_GIT_ENV: readonly string[] = Object.freeze([
  'GIT_CONFIG_GLOBAL',
  'GIT_CONFIG_NOSYSTEM',
])

/**
 * The option {@link hermeticSimpleGitOptions} adds. `allowEnvironment`
 * is simple-git 4's environment guard; simple-git 3 ignores it.
 * Declared here rather than taken from `SimpleGitOptions` so the type
 * works against both majors' typings.
 */
export type HermeticSimpleGitOptions = {
  allowEnvironment?: string[]
}

/**
 * simple-git options that let the hermetic config reach git calls made
 * through your own `simpleGit()` instance.
 *
 * simple-git 4 removes every `GIT_*` variable from the environment of
 * the git processes it spawns unless it is named in the
 * `allowEnvironment` option. That includes `GIT_CONFIG_GLOBAL`, so a
 * plain `simpleGit(dir)` reads `~/.gitconfig` (or nothing, on CI)
 * instead of the hermetic file: `commit.gpgsign` comes back, and
 * `git init` falls back to git's built-in default branch.
 *
 *   import { simpleGit } from 'simple-git'
 *   const git = simpleGit(hermeticSimpleGitOptions(dir))
 *   const git2 = simpleGit(hermeticSimpleGitOptions({ baseDir: dir, timeout: { block: 5000 } }))
 *
 * Pass a directory or your own options. They are copied, and
 * `GIT_CONFIG_GLOBAL` and `GIT_CONFIG_NOSYSTEM` are appended to
 * `allowEnvironment`. Nothing is added when no hermetic config is
 * applied to this process (no `@gfargo/git-scenarios/setup`, no
 * {@link useHermeticGitConfig}), or when `GIT_CONFIG_GLOBAL` names a
 * file the hermetic setup didn't create, so call it when you create
 * the instance, after setup has run.
 *
 * Under simple-git 3 the ambient environment already reaches git, and
 * the extra option changes nothing.
 */
export function hermeticSimpleGitOptions(baseDir?: string): { baseDir?: string } & HermeticSimpleGitOptions
export function hermeticSimpleGitOptions<T extends object>(options: T): T & HermeticSimpleGitOptions
export function hermeticSimpleGitOptions(options?: string | object): HermeticSimpleGitOptions {
  const base: Record<string, unknown> & HermeticSimpleGitOptions =
    typeof options === 'string' ? { baseDir: options } : { ...options }
  const applied = process.env[HERMETIC_MARKER_ENV]
  if (!applied || process.env.GIT_CONFIG_GLOBAL !== applied) return base
  const allow = [...(base.allowEnvironment ?? [])]
  for (const key of HERMETIC_SIMPLE_GIT_ENV) if (!allow.includes(key)) allow.push(key)
  return { ...base, allowEnvironment: allow }
}
