#!/usr/bin/env node
/**
 * Fixture-path benchmark: measures the building blocks test suites pay
 * for in every `beforeEach`, and how many git processes each one
 * spawns. Process count is the number that matters under a parallel
 * test runner, where each spawn costs far more than it does alone.
 *
 * Usage:  npm run bench            (runs this after bench/index.mjs)
 *         node bench/fixtures.mjs  (after `npm run build`)
 *
 * Appends `fixtures/*` entries to bench-results.json when that file
 * exists, so CI tracks them alongside the scenario timings.
 */

import { createRequire } from 'node:module'
import { readFile, writeFile } from 'node:fs/promises'
import { existsSync } from 'node:fs'
import { resolve, dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = dirname(fileURLToPath(import.meta.url))
const require = createRequire(import.meta.url)

// Count git processes. The CJS build and simple-git both call through
// the `child_process` module object, so patching it sees every spawn.
const cp = require('node:child_process')
let gitSpawns = 0
for (const name of ['spawn', 'execFile']) {
  const original = cp[name]
  cp[name] = function (cmd, ...rest) {
    if (/(^|[\\/])git(\.exe)?$/.test(String(cmd))) gitSpawns++
    return original.call(this, cmd, ...rest)
  }
}

// BENCH_DIST points at another build (e.g. an older release) to compare.
const distDir = process.env.BENCH_DIST ? resolve(process.env.BENCH_DIST) : resolve(__dirname, '..', 'dist')
const lib = require(join(distDir, 'index.cjs'))
const { bulkCommits } = require(join(distDir, 'atoms', 'index.cjs'))

const WARMUP = 2
const ITERATIONS = Number(process.env.BENCH_ITERATIONS ?? 7)
const PARALLEL = 8

const SPECS_25 = Array.from({ length: 25 }, (_, i) => ({
  message: `feat: change ${i}`,
  files: { [`src/file-${i}.ts`]: `export const v${i} = ${i}\n`, 'CHANGELOG.md': `## ${i}\n` },
}))

function median(values) {
  const sorted = [...values].sort((a, b) => a - b)
  const mid = Math.floor(sorted.length / 2)
  return sorted.length % 2 ? sorted[mid] : (sorted[mid - 1] + sorted[mid]) / 2
}

/** Time `build()` (which returns a repo); cleanup is not timed. */
async function measure(build) {
  const times = []
  let spawns = 0
  for (let i = 0; i < WARMUP + ITERATIONS; i++) {
    const before = gitSpawns
    const start = performance.now()
    const repo = await build()
    const elapsed = performance.now() - start
    const used = gitSpawns - before
    await repo.cleanup()
    if (i >= WARMUP) {
      times.push(elapsed)
      spawns = used
    }
  }
  return { ms: median(times), spawns }
}

/** Wall time for PARALLEL concurrent builds — closer to a parallel test runner. */
async function measureParallel(build) {
  const times = []
  for (let i = 0; i < 3; i++) {
    const start = performance.now()
    const repos = await Promise.all(Array.from({ length: PARALLEL }, build))
    times.push(performance.now() - start)
    await Promise.all(repos.map((r) => r.cleanup()))
  }
  return { ms: median(times) }
}

const withCommits = (opts) => async () => {
  const repo = await lib.createTempGitRepo()
  await bulkCommits(SPECS_25, opts)(repo)
  return repo
}

const CASES = [
  { key: 'createTempGitRepo', label: 'createTempGitRepo()', build: () => lib.createTempGitRepo() },
  { key: 'bulkCommits-25', label: 'createTempGitRepo + bulkCommits(25)', build: withCommits({}) },
  {
    key: 'bulkCommits-25-per-commit',
    label: '  same, { hooks: true } (git commit each)',
    build: withCommits({ hooks: true }),
  },
  { key: 'spinUp-large-repo', label: "spinUpScenario('large-repo')", build: () => lib.spinUpScenario('large-repo') },
  {
    key: 'spinUp-large-repo-cached',
    label: "  same, { cache: true } (template copy)",
    build: () => lib.spinUpScenario('large-repo', { cache: true }),
  },
  {
    key: 'spinUp-feature-pr-ready',
    label: "spinUpScenario('feature-pr-ready')",
    build: () => lib.spinUpScenario('feature-pr-ready'),
  },
  {
    key: 'spinUp-feature-pr-ready-cached',
    label: '  same, { cache: true } (template copy)',
    build: () => lib.spinUpScenario('feature-pr-ready', { cache: true }),
  },
]

const PARALLEL_CASES = [
  { key: 'parallel-8-bulkCommits-25', label: `${PARALLEL}× repo + bulkCommits(25), concurrent`, build: withCommits({}) },
  {
    key: 'parallel-8-bulkCommits-25-per-commit',
    label: '  same, { hooks: true }',
    build: withCommits({ hooks: true }),
  },
]

async function main() {
  console.log(`\nfixture benchmark (${ITERATIONS} samples after ${WARMUP} warmups, median)\n`)
  console.log(`${'Case'.padEnd(48)} ${'ms'.padStart(9)} ${'git spawns'.padStart(11)}`)
  console.log('─'.repeat(70))

  const results = []
  for (const c of CASES) {
    const { ms, spawns } = await measure(c.build)
    results.push({ name: `fixtures/${c.key}`, unit: 'ms', value: Number(ms.toFixed(2)) })
    console.log(`${c.label.padEnd(48)} ${ms.toFixed(1).padStart(9)} ${String(spawns).padStart(11)}`)
  }
  for (const c of PARALLEL_CASES) {
    const { ms } = await measureParallel(c.build)
    results.push({ name: `fixtures/${c.key}`, unit: 'ms', value: Number(ms.toFixed(2)) })
    console.log(`${c.label.padEnd(48)} ${ms.toFixed(1).padStart(9)} ${'—'.padStart(11)}`)
  }
  console.log('─'.repeat(70))

  const outPath = resolve(__dirname, '..', 'bench-results.json')
  if (!process.env.BENCH_DIST && existsSync(outPath)) {
    const existing = JSON.parse(await readFile(outPath, 'utf8'))
    const kept = existing.filter((entry) => !String(entry.name).startsWith('fixtures/'))
    await writeFile(outPath, JSON.stringify([...kept, ...results], null, 2) + '\n')
    console.log('\nAppended fixtures/* entries to bench-results.json')
  }
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
