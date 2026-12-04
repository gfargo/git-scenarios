/**
 * `@gfargo/git-scenarios/setup` — hermetic git config for a test run.
 *
 * Importing this module applies {@link useHermeticGitConfig} to the
 * current process once. Every git process spawned afterwards, by the
 * library or by the code under test, inherits the hermetic environment.
 * The temp config file is removed when the process exits.
 *
 * Load it where the environment reaches the processes that run git:
 *
 *   // jest.config.js: globalSetup runs in the parent before workers
 *   // start. Not setupFiles: jest sandboxes process.env there, and
 *   // child processes never see the change.
 *   module.exports = { globalSetup: '@gfargo/git-scenarios/setup' }
 *
 *   // vitest.config.ts
 *   export default defineConfig({ test: { globalSetup: ['@gfargo/git-scenarios/setup'] } })
 *
 *   # node:test
 *   node --import @gfargo/git-scenarios/setup --test
 *
 * It's safe to load more than once in one process tree: a child that
 * inherits the hermetic environment keeps it rather than writing a
 * second file.
 */

import { existsSync } from 'fs'

import { useHermeticGitConfig } from './hermetic'

/** Set to the hermetic config path once applied; children inherit it. */
const MARKER = 'GITSCENARIOS_HERMETIC_CONFIG'

function ensureHermeticGitConfig(): void {
  const applied = process.env[MARKER]
  if (applied && process.env.GIT_CONFIG_GLOBAL === applied && existsSync(applied)) return
  const hermetic = useHermeticGitConfig()
  process.env[MARKER] = hermetic.configPath
  process.once('exit', () => {
    hermetic.restore()
    delete process.env[MARKER]
  })
}

ensureHermeticGitConfig()

/** Jest / Vitest `globalSetup` entry. The import above already did the work. */
export default async function globalSetup(): Promise<void> {
  ensureHermeticGitConfig()
}

/** Vitest `globalSetup` named-export form. */
export function setup(): void {
  ensureHermeticGitConfig()
}
