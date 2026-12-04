---
title: Performance
description: Why fixture cost is process cost, what each building block spawns, and how to keep a git-heavy test suite fast.
---

Fixture cost is mostly **process cost**. One git process takes about 10 ms on an idle Linux machine, and often several times that on macOS and Windows. Under a parallel test runner, with one jest or vitest worker per core and every worker spawning git, the same process can take 100–200 ms. So what makes a fixture fast is how many git processes it starts, not how much work they do.

## What each building block spawns

| Building block | git processes |
|---|---|
| `createTempGitRepo()` | **1**: `git init`; the branch and config are written to `.git/` directly |
| `bulkCommits(specs)` | **6 for any number of commits**: 4 parallel reads, 1 `git fast-import`, 1 `git update-index` |
| `bulkCommits(specs, { hooks: true })` | 2 per commit (`git add`, `git commit`) |
| `addCommit`, `commit`, `repo.commitAll` | 2 per commit |
| `spinUpScenario(name)` | whatever its atoms cost; `large-repo` and `shallow-clone` use `bulkCommits`, most others `addCommit` |
| `spinUpScenario(name, { cache: true })` | **0** after the first build (a directory copy), however long the history |
| `describeWithScenario(..., { readOnly: true })` | 2 per test for the mutation check, in parallel |

## Measured

`npm run bench:fixtures`, macOS, git 2.39, Node 26, medians of 7 runs. "1.5.1" is the previous release's build; "1.6" is the current one.

| Case | 1.5.1 | 1.6 | git processes |
|---|---|---|---|
| `createTempGitRepo()` | 418 ms | **57 ms** | 5 → 1 |
| `createTempGitRepo()` + `bulkCommits` (25 commits) | 5090 ms | **236 ms** | 55 → 7 |
| 8 of those at once (wall clock) | 7280 ms | **502 ms** | |
| `spinUpScenario('large-repo')`, replayed | 23127 ms | **2293 ms** | 244 → 46 |
| `spinUpScenario('large-repo', { cache: true })` | 194 ms | 213 ms | 0 |
| `spinUpScenario('feature-pr-ready')`, replayed | 1890 ms | 1524 ms | 21 → 17 |
| `spinUpScenario('feature-pr-ready', { cache: true })` | 28 ms | 27 ms | 0 |

Run it on your own machine with `npm run bench:fixtures` in a clone of the repo. Set `BENCH_DIST=path/to/dist` to benchmark another build and compare.

## Guidelines

### Write long histories with `bulkCommits`

`bulkCommits` writes the whole run through one `git fast-import`. Trees, messages, identities and dates match what `git add . && git commit` would produce, so the **SHAs are identical**. 25 commits drop from 55 git processes to 7.

```ts
bulkCommits(
  Array.from({ length: 25 }, (_, i) => ({
    message: `feat: change ${i}`,
    files: { [`src/file-${i}.ts`]: `export const v${i} = ${i}\n` },
  })),
)
```

It falls back to one `git commit` per spec whenever fast-import could produce different bytes: a dirty work tree, detached HEAD, an operation in progress, installed commit hooks, signing, attributes files, `\r` in content, ignored paths, or a `date` without a timezone. Pass `{ hooks: true }` when a test needs its hooks to fire. See [Commits & Staging](/docs/atoms/commits/#bulkcommitsspecs-options).

### Share one repo across read-only tests

`describeWithScenario` builds its scenario **once per `describe` block**. Tests that only read git state can all use that one repo. Add `readOnly: true` and each test is checked against the baseline afterwards, so a test that writes fails immediately instead of breaking the tests after it. See [Shared read-only fixtures](/docs/guides/jest-adapter/#shared-read-only-fixtures-readonly).

On `feature-pr-ready` with 10 read-only tests, building a fresh repo per test takes 19.7 s. One shared repo with the guard takes 3.5 s.

### Cache scenarios you spin up often

`{ cache: true }` builds a scenario once per library version, then copies the template. For `large-repo` that's 2.3 s replayed vs 0.2 s copied, and the gap grows with history length.

```ts
const repo = await spinUpScenario('large-repo', { cache: true })
```

### Make git hermetic

A developer with `commit.gpgsign=true` in their global config runs gpg on every commit the code under test makes. That shows up as local timeouts while CI passes. Load `@gfargo/git-scenarios/setup` as your runner's `globalSetup`. See [Hermetic git config](/docs/guides/hermetic-setup/).
