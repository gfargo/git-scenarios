import { execFileSync } from 'child_process'
import { existsSync, readFileSync } from 'fs'
import { mkdtemp, rm } from 'fs/promises'
import { tmpdir } from 'os'
import { basename, dirname, join } from 'path'

import {
  DEFAULT_HERMETIC_CONFIG,
  HERMETIC_SIMPLE_GIT_ENV,
  hermeticSimpleGitOptions,
  useHermeticGitConfig,
} from './hermetic'

/** GIT_CONFIG_GLOBAL arrived in git 2.32. */
function gitSupportsConfigGlobal(): boolean {
  const out = execFileSync('git', ['--version'], { encoding: 'utf8' })
  const m = /(\d+)\.(\d+)/.exec(out)
  if (!m) return false
  const [major, minor] = [Number(m[1]), Number(m[2])]
  return major > 2 || (major === 2 && minor >= 32)
}

describe('useHermeticGitConfig', () => {
  it('writes the default config and points git at it', () => {
    const env: NodeJS.ProcessEnv = {}
    const hermetic = useHermeticGitConfig({ env })
    try {
      expect(env.GIT_CONFIG_GLOBAL).toBe(hermetic.configPath)
      expect(env.GIT_CONFIG_NOSYSTEM).toBe('1')
      const text = readFileSync(hermetic.configPath, 'utf8')
      expect(text).toContain('[user]\n\tname = "Git Scenarios Test"\n\temail = "test@git-scenarios.dev"\n')
      expect(text).toContain('[commit]\n\tgpgsign = "false"\n')
      expect(text).toContain('[tag]\n\tgpgsign = "false"\n')
      expect(text).toContain('[init]\n\tdefaultBranch = "main"\n')
    } finally {
      hermetic.restore()
    }
  })

  it('clears variables that redirect git or inject config and identity', () => {
    const env: NodeJS.ProcessEnv = {
      GIT_DIR: '/elsewhere/.git',
      GIT_INDEX_FILE: '/elsewhere/.git/index',
      GIT_CONFIG_PARAMETERS: "'commit.gpgsign'='true'",
      GIT_CONFIG_COUNT: '1',
      GIT_CONFIG_KEY_0: 'commit.gpgsign',
      GIT_CONFIG_VALUE_0: 'true',
      GIT_AUTHOR_NAME: 'Someone',
      PATH: '/usr/bin',
    }
    const hermetic = useHermeticGitConfig({ env })
    try {
      for (const key of [
        'GIT_DIR',
        'GIT_INDEX_FILE',
        'GIT_CONFIG_PARAMETERS',
        'GIT_CONFIG_COUNT',
        'GIT_CONFIG_KEY_0',
        'GIT_CONFIG_VALUE_0',
        'GIT_AUTHOR_NAME',
      ]) {
        expect(env).not.toHaveProperty(key)
      }
      expect(env.PATH).toBe('/usr/bin')
    } finally {
      hermetic.restore()
    }
  })

  it('restore() puts every variable back and deletes the file', () => {
    const env: NodeJS.ProcessEnv = { GIT_DIR: '/x', GIT_CONFIG_GLOBAL: '/home/me/.gitconfig' }
    const hermetic = useHermeticGitConfig({ env })
    expect(existsSync(hermetic.configPath)).toBe(true)
    hermetic.restore()
    hermetic.restore() // idempotent
    expect(env).toEqual({ GIT_DIR: '/x', GIT_CONFIG_GLOBAL: '/home/me/.gitconfig' })
    expect(existsSync(hermetic.configPath)).toBe(false)
  })

  it('leaves the environment alone with clearEnv: false', () => {
    const env: NodeJS.ProcessEnv = { GIT_AUTHOR_NAME: 'Kept' }
    const hermetic = useHermeticGitConfig({ env, clearEnv: false })
    try {
      expect(env.GIT_AUTHOR_NAME).toBe('Kept')
    } finally {
      hermetic.restore()
    }
  })

  it('merges extra config, including subsections and quoting', () => {
    const env: NodeJS.ProcessEnv = {}
    const hermetic = useHermeticGitConfig({
      env,
      config: {
        'commit.gpgsign': 'false',
        'merge.conflictStyle': 'diff3',
        'url.https://example.com/.insteadOf': 'git@example.com:',
        'alias.say': 'say "hi"',
      },
    })
    try {
      const text = readFileSync(hermetic.configPath, 'utf8')
      expect(text).toContain('[merge]\n\tconflictStyle = "diff3"\n')
      expect(text).toContain('[url "https://example.com/"]\n\tinsteadOf = "git@example.com:"\n')
      expect(text).toContain('\tsay = "say \\"hi\\""\n')
    } finally {
      hermetic.restore()
    }
  })

  it('rejects keys without a section', () => {
    expect(() => useHermeticGitConfig({ env: {}, config: { gpgsign: 'false' } })).toThrow(/section\.key/)
  })

  const ifConfigGlobal = gitSupportsConfigGlobal() ? it : it.skip

  ifConfigGlobal('is what git reads (git 2.32+)', async () => {
    const env: NodeJS.ProcessEnv = { ...process.env }
    const hermetic = useHermeticGitConfig({ env, config: { 'core.hooksPath': '/dev/null' } })
    const dir = await mkdtemp(join(tmpdir(), 'git-scenarios-hermetic-test-'))
    try {
      execFileSync('git', ['init', '-q'], { cwd: dir, env })
      const get = (key: string) =>
        execFileSync('git', ['config', '--get', key], { cwd: dir, env, encoding: 'utf8' }).trim()
      for (const [key, value] of Object.entries(DEFAULT_HERMETIC_CONFIG)) {
        expect(get(key)).toBe(value)
      }
      expect(get('core.hooksPath')).toBe('/dev/null')
      // init.defaultBranch takes effect.
      const head = execFileSync('git', ['symbolic-ref', 'HEAD'], { cwd: dir, env, encoding: 'utf8' })
      expect(head.trim()).toBe('refs/heads/main')
      // Nothing at system scope, and every global entry comes from the
      // hermetic file. --show-scope needs git 2.26; this test needs 2.32.
      const lines = execFileSync('git', ['config', '--list', '--show-scope', '--show-origin'], {
        cwd: dir,
        env,
        encoding: 'utf8',
      })
        .split('\n')
        .filter(Boolean)
      const scopes = lines.map((line) => line.split('\t')[0])
      expect(lines.filter((line) => line.startsWith('system\t'))).toEqual([])
      expect(scopes.every((scope) => ['global', 'local', 'command'].includes(scope))).toBe(true)
      const globalEntries = lines.filter((line) => line.startsWith('global\t'))
      expect(globalEntries.length).toBe(Object.keys(DEFAULT_HERMETIC_CONFIG).length + 1)
      for (const line of globalEntries) {
        expect(line).toMatch(/gitconfig"?\t/) // Windows quotes the path
        expect(line).toContain(basename(dirname(hermetic.configPath)))
      }
    } finally {
      hermetic.restore()
      await rm(dir, { recursive: true, force: true })
    }
  })
})

describe('hermeticSimpleGitOptions', () => {
  const MARKER = 'GITSCENARIOS_HERMETIC_CONFIG'

  it('returns the options unchanged when no hermetic config is applied', () => {
    const saved = process.env[MARKER]
    delete process.env[MARKER]
    try {
      expect(hermeticSimpleGitOptions('/repo')).toEqual({ baseDir: '/repo' })
      expect(hermeticSimpleGitOptions()).toEqual({})
    } finally {
      if (saved !== undefined) process.env[MARKER] = saved
    }
  })

  it('ignores a GIT_CONFIG_GLOBAL the hermetic setup did not create', () => {
    const hermetic = useHermeticGitConfig()
    const global = process.env.GIT_CONFIG_GLOBAL
    process.env.GIT_CONFIG_GLOBAL = '/somewhere/else'
    try {
      expect(hermeticSimpleGitOptions('/repo')).toEqual({ baseDir: '/repo' })
    } finally {
      process.env.GIT_CONFIG_GLOBAL = global
      hermetic.restore()
    }
  })

  it("allows the hermetic variables and keeps the caller's options", () => {
    const hermetic = useHermeticGitConfig()
    try {
      expect(hermeticSimpleGitOptions('/repo')).toEqual({
        baseDir: '/repo',
        allowEnvironment: [...HERMETIC_SIMPLE_GIT_ENV],
      })
      const own = {
        baseDir: '/repo',
        maxConcurrentProcesses: 2,
        allowEnvironment: ['GIT_SSH_COMMAND', 'GIT_CONFIG_GLOBAL'],
      }
      expect(hermeticSimpleGitOptions(own)).toEqual({
        baseDir: '/repo',
        maxConcurrentProcesses: 2,
        allowEnvironment: ['GIT_SSH_COMMAND', 'GIT_CONFIG_GLOBAL', 'GIT_CONFIG_NOSYSTEM'],
      })
      // The caller's object is copied, not modified.
      expect(own.allowEnvironment).toEqual(['GIT_SSH_COMMAND', 'GIT_CONFIG_GLOBAL'])
    } finally {
      hermetic.restore()
    }
  })

  const ifConfigGlobal = gitSupportsConfigGlobal() ? it : it.skip

  // The regression from #176: under simple-git 4 a plain simpleGit()
  // dropped GIT_CONFIG_GLOBAL, so a bare repo got git's built-in default
  // branch. A branch name no machine's own config would pick keeps the
  // check independent of the developer's ~/.gitconfig.
  //
  // simple-git spawns git with the real process environment, which jest
  // doesn't let a test change, so the git calls run in a child node
  // process given the hermetic env and the options built here.
  ifConfigGlobal('carries the hermetic config into a consumer simple-git instance', async () => {
    const hermetic = useHermeticGitConfig({ config: { 'init.defaultBranch': 'hermetic-trunk' } })
    const dir = await mkdtemp(join(tmpdir(), 'git-scenarios-hermetic-test-'))
    try {
      const options = hermeticSimpleGitOptions(dir)
      const script = `
        const { simpleGit } = require(${JSON.stringify(require.resolve('simple-git'))})
        const git = simpleGit(JSON.parse(process.argv[1]))
        ;(async () => {
          const branch = await git.raw(['config', '--global', '--get', 'init.defaultBranch'])
          await git.raw(['init', '-q', '--bare', 'remote.git'])
          process.stdout.write(branch.trim())
        })().catch((error) => { console.error(error.message); process.exit(1) })
      `
      const out = execFileSync(process.execPath, ['-e', script, JSON.stringify(options)], {
        env: { ...process.env },
        encoding: 'utf8',
      })
      expect(out).toBe('hermetic-trunk')
      expect(readFileSync(join(dir, 'remote.git', 'HEAD'), 'utf8').trim()).toBe('ref: refs/heads/hermetic-trunk')
    } finally {
      hermetic.restore()
      await rm(dir, { recursive: true, force: true })
    }
  })
})
