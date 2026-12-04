/**
 * Guards the build output: every `node:`-only builtin must keep its
 * prefix. tsup strips `node:` by default, which turned `node:test`
 * into a bare `test` import and broke `@gfargo/git-scenarios/node-test`.
 *
 * Runs against dist/ when it exists (CI builds before testing).
 */
import { existsSync, readFileSync } from 'fs'
import { join } from 'path'

const dist = join(__dirname, '..', '..', 'dist')
const files = ['node-test.js', 'node-test.cjs']
const run = files.every((f) => existsSync(join(dist, f))) ? describe : describe.skip

run('dist builtins', () => {
  it.each(files)('%s imports node:test with its prefix', (file) => {
    const text = readFileSync(join(dist, file), 'utf8')
    expect(text).toMatch(/["']node:test["']/)
    expect(text).not.toMatch(/(from\s+|require\()["']test["']/)
  })
})
