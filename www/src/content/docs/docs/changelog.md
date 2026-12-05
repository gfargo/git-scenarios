---
title: Release Notes
description: Version history and changelog for @gfargo/git-scenarios.
---

The full changelog lives in [`CHANGELOG.md`](https://github.com/gfargo/git-scenarios/blob/main/CHANGELOG.md). This page summarizes recent releases.

## v1.6.0 — 2026-12-04

Faster fixtures and hermetic test runs. Git spawn count drives fixture cost under parallel test runners, and this release cuts it where suites pay most.

### Highlights

- **`bulkCommits` writes through one `git fast-import`.** 25 commits drop from 55 git processes to 7 (5.1 s → 0.24 s locally), with byte-identical SHAs. It falls back to per-commit `git commit` when hooks, signing, attributes or a dirty tree could change the result. New `{ hooks }` option.
- **`createTempGitRepo` spawns one process instead of five** (418 ms → 57 ms). It also sets `tag.gpgsign=false`.
- **`large-repo` and `shallow-clone` build about 10× faster** (21.9 s → 2.0 s and 2.0 s → 0.36 s). They write their commit runs with `bulkCommits` and produce identical SHAs.
- **`@gfargo/git-scenarios/setup`**: a hermetic git config for test runs (temp `GIT_CONFIG_GLOBAL`, `GIT_CONFIG_NOSYSTEM=1`, hook variables cleared), plus `useHermeticGitConfig()`. The library's own git calls read it too. [Guide →](/docs/guides/hermetic-setup/)
- **`describeWithScenario(..., { readOnly: true })`** fails any test that modifies the shared fixture. Available in the Jest, Vitest, node:test and Mocha adapters.
- **Fixture benchmark** (`npm run bench:fixtures`) tracked in CI, and a [Performance guide](/docs/guides/performance/). Values under 100 ms are reported at a 100 ms floor, so jitter on the fastest cases no longer fails CI.

### Fixes

- The `node-test` adapter loads again. The build had stripped the `node:` prefix from `node:test`.

## v1.5.1 — 2026-10-30

- The CLI bins are kept when publishing with newer npm.

## v1.5.0 — 2026-10-29

- **simple-git 4 support.** The peer range is now `^3.0.0 || ^4.0.0`, and CI runs the suite against both majors.

## v1.4.0 — 2026-08-11

Contract verification, parallel batch spin-up, and a scaffolding command for custom scenarios.

### Highlights

- **`verifyContracts(repo, contracts)`** — machine-verify a scenario's declared contracts against a real repo, instead of trusting them as documentation-only assertions.
- **`spinUpAll(names)`** — materialize multiple scenarios in parallel instead of sequentially.
- **`git-scenarios init`** — CLI command that scaffolds a new custom scenario file.
- **`scenarioTest()`** — Vitest `test.extend` fixture convenience wrapper, alongside the existing `describeWithScenario` / `describeEachScenario`.
- **New scenarios**: `sparse-checkout-monorepo`, `multi-remote-fetch-conflict`

### Fixes

- `inSyncWithUpstream` no longer throws when no upstream is configured
- `commit()` now throws when nothing is staged, instead of silently no-op-ing
- `stashChanges` throws instead of silently no-op-ing
- Git-dir paths resolved via `rev-parse` instead of a hardcoded `.git`
- Detached HEAD state now restored correctly inside `onBranch`
- Git environment variables are merged instead of replaced, so custom `GIT_*` env vars set by the caller survive

[Full release notes →](https://github.com/gfargo/git-scenarios/releases/tag/v1.4.0)

## v1.3.1 – v1.3.3 — 2026-07-12 to 2026-07-18

Three patch releases fixing reliability and determinism issues in the scenario cache and commit clock.

- Fixed a leaked temp repo when a scenario's `setup()` throws partway through
- Fixed the scenario cache serving stale templates for custom (non-built-in) scenarios
- Fixed annotated-tag timestamps not being pinned, breaking replay determinism across runs
- Fixed a `shallowAt(depth)` off-by-one boundary bug
- Fixed CLI boolean flags swallowing the following positional argument
- Loosened the `engines.node` range to include real Node 22/24 LTS installs

[v1.3.3 release notes →](https://github.com/gfargo/git-scenarios/releases/tag/v1.3.3)

## v1.3.0 — 2026-07-12

The mock factory release. In-memory mocks for every `simple-git` result type — no disk I/O, no real git process, sub-millisecond.

### Highlights

- **Mock factory layer** (`@gfargo/git-scenarios/mocks`) — in-memory objects matching `simple-git`'s type signatures (`StatusResult`, `LogResult`, `BranchSummary`, `DiffResult`). Zero runtime dependencies, <1ms per call.
- **Functional factories** — `mockStatusResult()`, `mockLogResult()`, `mockBranchSummary()`, `mockDiffResult()` with sensible defaults and partial overrides.
- **Fluent builders** — `mockStatus().staged('a.ts').modified('b.ts').build()` for incremental construction.
- **`mockSimpleGit()`** — a Proxy-based stub of the full `SimpleGit` interface, framework-agnostic via a `createMockFn` parameter (`jest.fn`, `vi.fn`, etc).
- **`mockFromScenario(name)`** — derive mock objects straight from a registered scenario's contracts, without spinning up a real repo.
- **Pretty-printers** — `printMockStatus()` / `printMockLog()` format mocks as human-readable porcelain output for debugging test failures.

[Full release notes →](https://github.com/gfargo/git-scenarios/releases/tag/v1.3.0)

## v1.2.0 — 2026-06-28

Ecosystem expansion: an MCP server for AI agents, a VS Code extension, a content-addressed scenario cache for near-instant spin-ups, and new CLI commands for environment health and scenario comparison.

### Highlights

- **MCP server** — a Model Context Protocol server that exposes the scenario catalogue and materialization to AI coding agents. Tools: `list_scenarios`, `describe_scenario`, `inspect_scenario`, `materialize_scenario`, `capture_repo`, `cleanup_scenario`. Available via `@gfargo/git-scenarios/mcp` subpath or as the `git-scenarios-mcp` binary.
- **VS Code extension** — spin up scenarios from the command palette ("git-scenarios: Create Scenario…") and clean up with one click. Opens materialized repos in a new VS Code window. Lives in `vscode-extension/` as a self-contained sub-package.
- **Content-addressed scenario cache** — materialize each scenario once into a template, then serve later spin-ups via `git clone --local` (hardlinked objects, near-instant). Removes the large-repo timeout class of problems.
- **`doctor` command** — `git-scenarios doctor [--json]` checks git version, temp-dir writability, leftover dirs, and optional deps.
- **`diff` command** — `git-scenarios diff <a> <b> [--json]` compares two scenarios side by side.
- **Shell completions** — `git-scenarios completions <bash|zsh|fish>` with dynamic scenario-name completion.
- **GitHub Action** — a composite action that materializes a named scenario into the workspace for downstream CI.
- **Playwright & Cypress adapters** — `@gfargo/git-scenarios/playwright` (test.extend fixture) and `@gfargo/git-scenarios/cypress` (task helper) for E2E git-tool testing.
- **`repo.snapshot()`** — structured, read-only description of repo state (HEAD, branches, status, in-progress operation, stash, graph). Also exported standalone as `snapshotRepo(git)`.

### New scenarios (46 total)

- `interactive-rebase-mid-edit` — rebase -i paused at an `edit` action
- `out-of-date-submodule` — parent pinned to older submodule SHA
- `locked-worktree` — linked worktree locked with a reason
- `dangling-commit` — commit dropped from main, recoverable via reflog
- `reset-recoverable-head` — main reset 2 commits back, former tip in reflog
- `git-lfs-pointer`, `crlf-normalization`, `case-collision` — encoding/FS edge cases
- `installed-hooks`, `commits-with-notes`, `mixed-tags` — metadata scenarios

### New atoms

- `startInteractiveRebase(onto)` — starts interactive rebase paused at first commit
- `lockWorktree(path, opts)` / `unlockWorktree(path)` — worktree lock management

[Full release notes →](https://github.com/gfargo/git-scenarios/releases/tag/v1.2.0)

## v1.1.0 — 2026-06-23

Tooling and trust. Two new CLI commands for working with scenarios interactively, plus a determinism fix that makes the "byte-identical every run" promise hold across **all** scenarios — not just the few that pinned dates.

### Highlights

- **`git-scenarios inspect <name>`** — a read-only counterpart to `create`. Materializes a scenario in a throwaway temp repo, prints its commit graph, branches, and working-tree status, then cleans up. `--json` emits a structured `{ graph, branches, status, contracts }` payload. See a scenario's shape without leaving anything on disk.
- **`git-scenarios capture [path]`** — snapshot a real repository's shape into a reusable `defineScenario(...)` module. Reproduces the current branch, commit-graph shape, and working-tree dirty state; emits a ready-to-edit TypeScript module (or `--json` with file contents omitted). Read-only against the target repo. Programmatic helpers available from the new `@gfargo/git-scenarios/capture` subpath.
- **Full hash determinism across all scenarios.** A new deterministic commit clock hands every commit a monotonic date from a fixed epoch, so every commit-creating path is reproducible. Previously only 3 date-pinning scenarios had stable hashes across runs; the rest stamped the wall clock and drifted. Commit hashes for existing scenarios change once with this fix — but since they were never stable before, nothing could have depended on specific values.

### Docs

- New [Testing Recipes](/docs/guides/recipes) guide covering all 5 runner adapters, merge-conflict assertions, staged/unstaged splits, custom scenarios, and graph snapshots.
- Scenario browser now shows each scenario's commit graph inline.

[Full release notes →](https://github.com/gfargo/git-scenarios/releases/tag/v1.1.0)

## v1.0.0 — 2026-05-29

The **stable release**. v1 is about trust, not new features — typed errors, cross-platform verification, determinism guarantees, and removing the last traces of the library's origin as a coco internal helper.

### Highlights

- **Exported error type hierarchy**: `GitScenariosError` base class with `ScenarioNotFoundError`, `GitCommandError`, and `InvalidArgumentError` subclasses. All errors carry a discriminating `code` field.
- **Precondition guards**: `switchToBranch`, `startMerge`, `cherryPick`, `startRebase`, `createBranch` throw `InvalidArgumentError` immediately on empty repos instead of failing deep inside git.
- **`withGitError` helper**: Wraps git command failures in `GitCommandError` with atom name traceability.
- **Async `exists()` fix**: `TempGitRepo.exists()` now uses `fs/promises.access` instead of blocking `existsSync`.
- **Branding cleanup**: Temp prefix `coco-git-test-` → `git-scenarios-`, identity `Coco Test` → `Git Scenarios Test`.
- **macOS CI**: 3 OS × 2 Node versions matrix.
- **Git version compatibility**: Documented minimum (≥2.25.0), CI job testing 2.25.0 + latest.
- **Cross-platform path hardening**: Audited all atoms, fixed `pinSubmodule`, added case-sensitivity docs.
- **11 property-based tests** (fast-check) covering error hierarchy, determinism, path normalization.
- **Determinism verification** for all 32 built-in scenarios.
- **`MIGRATION.md`** documenting all breaking changes with before/after examples.

### Breaking changes

See the [Migration Guide](https://github.com/gfargo/git-scenarios/blob/main/MIGRATION.md) for full details.

[Full release notes →](https://github.com/gfargo/git-scenarios/releases/tag/v1.0.0)

## v0.7.0 — 2026-05-28

The adapter-family release. Completes test-runner coverage across the TypeScript ecosystem.

### Highlights

- **Three new test-runner adapters** (five total):
  - `@gfargo/git-scenarios/node-test` — Node.js native test runner. Same `describeWithScenario` surface as Jest/Vitest, plus a re-exported `it`. No external dependencies.
  - `@gfargo/git-scenarios/mocha` — Mocha framework adapter. Uses runtime-injected globals with `this.timeout(ms)`.
  - `@gfargo/git-scenarios/ava` — AVA framework adapter. Different shape: `withScenario` returns a handle with `setup` / `cleanup` / `getRepo` for `test.before()` / `test.after.always()`.

### Complete adapter family

| Runner | Subpath | Shape |
|---|---|---|
| Jest | `./jest` | `describeWithScenario` + `describeEachScenario` |
| Vitest | `./vitest` | `describeWithScenario` + `describeEachScenario` |
| node:test | `./node-test` | `describeWithScenario` + `describeEachScenario` + `it` |
| Mocha | `./mocha` | `describeWithScenario` + `describeEachScenario` |
| AVA | `./ava` | `withScenario` + `withScenarios` |

[Full release notes →](https://github.com/gfargo/git-scenarios/releases/tag/v0.7.0)

## v0.6.0 — 2026-05-27

The audit-and-ship release. Lots of small wins, several bug fixes, two new framework-level capabilities.

### Highlights

- **5 new scenarios** (32 total, up from 27): `partial-stage`, `monorepo-multi-package`, `merge-no-conflict`, `orphan-branch`, `stash-with-untracked`
- **Lifecycle-completion atoms**: `unstageFiles`, `continueCherryPick`, `abortRevert`, `continueRevert`, `startMerge({ squash: true })`
- **Utility atoms**: `gitClean`, `writeGitignore`, `writeGitattributes`, `bulkCommits`
- **Vitest framework adapter** at `@gfargo/git-scenarios/vitest` — same API as the Jest adapter
- **CLI gets `--json` output** plus `--kind` and `--tag` filters for `list`
- **`spinUpScenario` options bag** (non-breaking): `autoCleanup`, `remote`
- **`TempGitRepo`** gains `readFile(path)` and `exists(path)` helpers
- **Tags on every scenario** plus `findRegisteredByTag()` for filtering the mutable registry
- **`ARCHITECTURE.md`** documenting the layered design

### Bug fixes

- The CLI was importing scenarios from the static built-in array, so custom-registered scenarios were invisible to `list` / `describe` / `create`. The CLI now uses the mutable registry and surfaces custom scenarios alongside the built-ins.
- `process.exit()` was truncating CLI stdout at the pipe buffer boundary (~8KB on Linux) when output was piped. The CLI now sets `process.exitCode` and lets Node drain buffers naturally before exiting.

### Refactors

- Shared `resolveScenario(name, origin)` helper for consistent error messages across `spinUpScenario`, `fromScenario`, and the framework adapters.
- `emptyCommit`/`amendCommit` moved out of `operations.ts` into `commits.ts`.
- Registry storage switched from array to `Map<string, Scenario>` for O(1) lookup.

[Full release notes →](https://github.com/gfargo/git-scenarios/releases/tag/v0.6.0)

## v0.5.0 — 2026-05-22

ESM dual-publish, Jest framework adapter, programmatic scenario registration, four new scenarios.

### Highlights

- **ESM + CJS dual-publish** via tsup. Both formats ship; `import` and `require` both work.
- **Jest framework adapter** (`@gfargo/git-scenarios/jest`) — `describeWithScenario`, `describeEachScenario`
- **Programmatic registration** — `registerScenario`, `registerScenarios`, `unregisterScenario`, `listRegistered`, `findRegistered`, `resetRegistry`
- **Four new scenarios**: `shallow-clone`, `multiple-worktrees`, `large-repo`, `mid-revert-conflict`

[Full release notes →](https://github.com/gfargo/git-scenarios/releases/tag/v0.5.0)

## v0.4.0 — 2026-05-22

Conflict scenarios for rebase + cherry-pick, sparse checkout / shallow / notes / hooks atoms, `fromScenario` API, scenario tags.

### Highlights

- **`mid-rebase-conflict`** and **`mid-cherry-pick-conflict`** scenarios
- **Sparse checkout atoms**: `enableSparseCheckout`, `disableSparseCheckout`
- **Shallow repo atoms**: `shallowAt`, `unshallow`
- **Git notes atoms**: `addNote`, `appendNote`, `removeNote`
- **Git hooks atoms**: `installHook`, `removeHook`
- **`fromScenario(name, ...extraSteps)`** — scenario + custom atoms in one call
- **`Scenario.tags`** field + **`findScenariosByTag`**

[Full release notes →](https://github.com/gfargo/git-scenarios/releases/tag/v0.4.0)

## v0.3.x — May 2026

Upstream tracking atoms, fork-workflow scenarios, detached-HEAD, signed-commits-required, branch-sync-showcase, chip-rendering-showcase, empty-repo.

[v0.3.3 release notes →](https://github.com/gfargo/git-scenarios/releases/tag/v0.3.3)

## v0.2.0 — 2026-05-18

Rebase atoms (`startRebase`, `abortRebase`, `continueRebase`), working-tree atoms (`deleteFiles`, `renameFile`), `conditionally` control flow.

[Full release notes →](https://github.com/gfargo/git-scenarios/releases/tag/v0.2.0)

## v0.1.0 — 2026-05-17

Initial public release. Eleven curated scenarios, the atom layer, the CLI, the programmatic API. Extracted from [`coco`](https://github.com/gfargo/coco) where the library lived as an internal test helper.

[Full release notes →](https://github.com/gfargo/git-scenarios/releases/tag/v0.1.0)
