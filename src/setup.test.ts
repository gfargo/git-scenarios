import { existsSync, readFileSync, rmSync } from 'fs'
import { dirname } from 'path'

const KEYS = ['GIT_CONFIG_GLOBAL', 'GIT_CONFIG_NOSYSTEM', 'GITSCENARIOS_HERMETIC_CONFIG', 'GIT_DIR']

describe('@gfargo/git-scenarios/setup', () => {
  const saved: Record<string, string | undefined> = {}

  beforeEach(() => {
    for (const key of KEYS) saved[key] = process.env[key]
  })

  afterEach(() => {
    // The module's exit hook belongs to jest's sandboxed process object
    // and never fires, so remove the file here.
    const created = process.env.GITSCENARIOS_HERMETIC_CONFIG
    if (created && created !== saved.GITSCENARIOS_HERMETIC_CONFIG) {
      rmSync(dirname(created), { recursive: true, force: true })
    }
    for (const key of KEYS) {
      if (saved[key] === undefined) delete process.env[key]
      else process.env[key] = saved[key]
    }
  })

  it('applies the hermetic config on import', () => {
    process.env.GIT_DIR = '/hook/repo/.git'
    jest.isolateModules(() => {
      require('./setup')
    })
    const path = process.env.GIT_CONFIG_GLOBAL!
    expect(path).toBe(process.env.GITSCENARIOS_HERMETIC_CONFIG)
    expect(existsSync(path)).toBe(true)
    expect(readFileSync(path, 'utf8')).toContain('gpgsign = "false"')
    expect(process.env.GIT_CONFIG_NOSYSTEM).toBe('1')
    expect(process.env.GIT_DIR).toBeUndefined()
  })

  it('reuses an inherited hermetic config instead of writing another', async () => {
    let first = ''
    jest.isolateModules(() => {
      require('./setup')
      first = process.env.GIT_CONFIG_GLOBAL!
    })
    let mod: { default: () => Promise<void>; setup: () => void } | undefined
    jest.isolateModules(() => {
      mod = require('./setup')
    })
    expect(process.env.GIT_CONFIG_GLOBAL).toBe(first)
    await mod!.default()
    mod!.setup()
    expect(process.env.GIT_CONFIG_GLOBAL).toBe(first)
  })
})
