window.BENCHMARK_DATA = {
  "lastUpdate": 1796446471092,
  "repoUrl": "https://github.com/gfargo/git-scenarios",
  "entries": {
    "git-scenarios spin-up benchmarks": [
      {
        "commit": {
          "author": {
            "email": "294710345+gfargo-horizon-agent[bot]@users.noreply.github.com",
            "name": "gfargo-horizon-agent[bot]",
            "username": "gfargo-horizon-agent[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "06bc68eae03fe25e3dbb60f550e1138f6bf4108b",
          "message": "feat(bench): benchmark harness + CI regression tracking (#68)\n\n* feat(bench): add benchmark harness and CI regression tracking\n\nAdds `npm run bench` — a plain ESM harness that measures scenario\nspin-up time for empty-repo, dirty-many-files, and large-repo with\nwarmup discarding, 5 measured iterations per scenario, and median/min\nreporting.  Also writes bench-results.json (customSmallerIsBetter\nformat) consumed by the new CI `bench` job which stores results to\ngh-pages and fails when any scenario regresses more than 50% vs the\nstored baseline.\n\nCloses #41\nPlane: [OSS-72](https://compass.tailb82ead.ts.net:3443/gfargo/browse/OSS-72/)\n\nCo-Authored-By: Claude Sonnet 4.6 <noreply@anthropic.com>\n\n* fix(ci): initialize gh-pages branch before benchmark-action fetch\n\nbenchmark-action/github-action-benchmark always fetches the gh-pages\nbranch to load historical baseline data, even on PR runs.  On the first\nrun the branch does not yet exist, so the git fetch fails with:\n\n  fatal: couldn't find remote ref gh-pages\n\nAdd a step that creates the branch with an empty data store when it is\nabsent, ensuring the action can always fetch a valid baseline and\nregression tracking starts working from the first push to main.\n\n---------\n\nCo-authored-by: gfargo-horizon-agent[bot] <294710345+gfargo-horizon-agent[bot]@users.noreply.github.com>\nCo-authored-by: Claude Sonnet 4.6 <noreply@anthropic.com>",
          "timestamp": "2026-06-24T20:56:11Z",
          "tree_id": "7f8b10d710eb2f69d4f3ff0cdc8dc0137dc196cb",
          "url": "https://github.com/gfargo/git-scenarios/commit/06bc68eae03fe25e3dbb60f550e1138f6bf4108b"
        },
        "date": 1782334651455,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "empty-repo",
            "value": 169.72,
            "unit": "ms"
          },
          {
            "name": "dirty-many-files",
            "value": 941.3,
            "unit": "ms"
          },
          {
            "name": "large-repo",
            "value": 7256.52,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "294710345+gfargo-horizon-agent[bot]@users.noreply.github.com",
            "name": "gfargo-horizon-agent[bot]",
            "username": "gfargo-horizon-agent[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "18a31b3528d1758ae61fceb25ee8414ecff04c4f",
          "message": "feat(cli): interactive fuzzy picker for no-args invocation (#74)\n\nWhen git-scenarios is invoked with no arguments in a TTY, open an\ninteractive fuzzy-find picker instead of printing help. The picker\nfilters the scenario catalogue by name/summary/tags as the user types,\nshows a live preview pane, and lets the user choose create/inspect/\ndescribe after selecting a scenario. Non-TTY, CI=true, and\n--no-interactive fall back to the existing printHelp() output so the\nexisting e2e test (\"prints usage when no command given\") stays green.\n\nPure picker logic lives in src/interactive.ts (scoreScenario,\nfilterScenarios, renderPreview) with unit tests in\nsrc/interactive.test.ts. The readline event loop and ANSI rendering\nlive in bin/cli.ts (commandPick + runActionMenu).\n\nCo-authored-by: gfargo-horizon-agent[bot] <294710345+gfargo-horizon-agent[bot]@users.noreply.github.com>\nCo-authored-by: Claude Sonnet 4.6 <noreply@anthropic.com>",
          "timestamp": "2026-06-25T02:40:37Z",
          "tree_id": "768cb8bb3e101e75e97a64125ce3b64903f5e428",
          "url": "https://github.com/gfargo/git-scenarios/commit/18a31b3528d1758ae61fceb25ee8414ecff04c4f"
        },
        "date": 1782355317558,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "empty-repo",
            "value": 168.02,
            "unit": "ms"
          },
          {
            "name": "dirty-many-files",
            "value": 940.32,
            "unit": "ms"
          },
          {
            "name": "large-repo",
            "value": 7191.6,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "3642037+gfargo@users.noreply.github.com",
            "name": "Griffen Fargo",
            "username": "gfargo"
          },
          "committer": {
            "email": "3642037+gfargo@users.noreply.github.com",
            "name": "Griffen Fargo",
            "username": "gfargo"
          },
          "distinct": true,
          "id": "36349b06b7e97ffcdd19959dabec3135b7710c67",
          "message": "style(www): rework hero headline layout and light theme palette\n\n- Light theme: replace warm manila cream with cool parchment (blue-grey\n  off-white #f5f7f9). Same blueprint aesthetic, less antique shop.\n- Hero headline: replace eyebrow + 01 callout with compact badge pill,\n  tighten vertical rhythm, vertically center content, reduce padding.\n- Fix h2 padding-left leak: global 3.2rem balloon offset was applying\n  to the hero display heading. Added explicit reset.\n- Reorder hero content: badge → heading → lede → install → CTAs.\n- Shorten tagline: 'One line of code' → 'One line' (punchier).",
          "timestamp": "2026-06-25T15:50:12-04:00",
          "tree_id": "dcf1df0fd3d25f38d56c5afb0e38b9712c6032f5",
          "url": "https://github.com/gfargo/git-scenarios/commit/36349b06b7e97ffcdd19959dabec3135b7710c67"
        },
        "date": 1782417104831,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "empty-repo",
            "value": 169.12,
            "unit": "ms"
          },
          {
            "name": "dirty-many-files",
            "value": 938.92,
            "unit": "ms"
          },
          {
            "name": "large-repo",
            "value": 7234.05,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "3642037+gfargo@users.noreply.github.com",
            "name": "Griffen Fargo",
            "username": "gfargo"
          },
          "committer": {
            "email": "3642037+gfargo@users.noreply.github.com",
            "name": "Griffen Fargo",
            "username": "gfargo"
          },
          "distinct": true,
          "id": "0969e40985a925b09ca1e6fe3801a23e10cad718",
          "message": "style(www): rework hero title block with meaningful metadata\n\nReplace decorative engineering-drawing fields (Sheet, Scale, Drawn by,\nDate) with real package info (Version, Output format, Runtime, Peer dep,\nAuthor). Remove MIT license cell to avoid duplicating the footer.",
          "timestamp": "2026-06-25T23:28:22-04:00",
          "tree_id": "d5e9d36eb433bd04fa6bf6b2c33968510792cccf",
          "url": "https://github.com/gfargo/git-scenarios/commit/0969e40985a925b09ca1e6fe3801a23e10cad718"
        },
        "date": 1782444590811,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "empty-repo",
            "value": 169.76,
            "unit": "ms"
          },
          {
            "name": "dirty-many-files",
            "value": 945.42,
            "unit": "ms"
          },
          {
            "name": "large-repo",
            "value": 7210.45,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "294710345+gfargo-horizon-agent[bot]@users.noreply.github.com",
            "name": "gfargo-horizon-agent[bot]",
            "username": "gfargo-horizon-agent[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "c86e6c71ee0777f2d4025eefc519550cf5537376",
          "message": "feat(cli): add diff command for side-by-side scenario comparison (#80)\n\nCloses #50\nPlane: [OSS-63](https://compass.tailb82ead.ts.net:3443/gfargo/browse/OSS-63/)\n\nCo-authored-by: gfargo-horizon-agent[bot] <294710345+gfargo-horizon-agent[bot]@users.noreply.github.com>\nCo-authored-by: Claude Sonnet 4.6 <noreply@anthropic.com>",
          "timestamp": "2026-06-27T15:17:00Z",
          "tree_id": "ddc1cc5a8e232623a9528b9b9a37b243d60566f1",
          "url": "https://github.com/gfargo/git-scenarios/commit/c86e6c71ee0777f2d4025eefc519550cf5537376"
        },
        "date": 1782573504947,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "empty-repo",
            "value": 167.59,
            "unit": "ms"
          },
          {
            "name": "dirty-many-files",
            "value": 930.35,
            "unit": "ms"
          },
          {
            "name": "large-repo",
            "value": 7126.95,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "294710345+gfargo-horizon-agent[bot]@users.noreply.github.com",
            "name": "gfargo-horizon-agent[bot]",
            "username": "gfargo-horizon-agent[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "0e8023f5b7df30de4b134481473baa7e96be1d28",
          "message": "docs(contributing): add scenario template + step-by-step guide and checklist (#81)\n\nCo-authored-by: gfargo-horizon-agent[bot] <294710345+gfargo-horizon-agent[bot]@users.noreply.github.com>",
          "timestamp": "2026-06-27T15:17:02Z",
          "tree_id": "5e3183a7d7dcf0bf11b4e1106ac1c83d6aea3817",
          "url": "https://github.com/gfargo/git-scenarios/commit/0e8023f5b7df30de4b134481473baa7e96be1d28"
        },
        "date": 1782573506326,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "empty-repo",
            "value": 167.87,
            "unit": "ms"
          },
          {
            "name": "dirty-many-files",
            "value": 934.75,
            "unit": "ms"
          },
          {
            "name": "large-repo",
            "value": 7150.93,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "294710345+gfargo-horizon-agent[bot]@users.noreply.github.com",
            "name": "gfargo-horizon-agent[bot]",
            "username": "gfargo-horizon-agent[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "d363b732991f368dcddaed23d5e3ffd771429baf",
          "message": "feat(adapters): add Playwright fixture and Cypress task adapters (#77)\n\n* feat(adapters): add Playwright fixture and Cypress task adapters\n\nImplements OSS-59: E2E framework adapters so web-based git GUIs and IDE\nextensions can spin up git scenarios inside Playwright and Cypress test suites.\n\nCo-Authored-By: Claude Sonnet 4.6 <noreply@anthropic.com>\n\n* fix(adapters): apply remote option in Playwright and Cypress adapters\n\nBoth adapters passed options (including `remote`) directly to\n`createTempGitRepo`, which only accepts `autoCleanup`. The `remote`\nfield was silently dropped instead of being applied via\n`repo.git.addRemote('origin', remote)` after scenario setup.\n\nFix mirrors `spinUpScenario.ts`: destructure `remote` out of the\noptions object, pass the remainder to `createTempGitRepo`, then call\n`addRemote` when the field is present.\n\nTests added for both adapters asserting the origin remote is reachable\nafter `spinUp` / the repo fixture resolves.\n\nCo-Authored-By: Claude Sonnet 4.6 <noreply@anthropic.com>\n\n* chore: revert unrelated devDependency bumps to main versions\n\nReverts @types/jest, ts-jest, and typescript version spec bumps that\nwere not needed for the Playwright/Cypress adapter work. Also restores\nthe bench script that was accidentally removed. Scope now matches only\nthe adapter additions and remote-option fix.\n\n---------\n\nCo-authored-by: gfargo-horizon-agent[bot] <294710345+gfargo-horizon-agent[bot]@users.noreply.github.com>\nCo-authored-by: Claude Sonnet 4.6 <noreply@anthropic.com>",
          "timestamp": "2026-06-27T15:17:10Z",
          "tree_id": "7cbc2f6a3b48af829a25f68d719772fb1c247bf1",
          "url": "https://github.com/gfargo/git-scenarios/commit/d363b732991f368dcddaed23d5e3ffd771429baf"
        },
        "date": 1782573513838,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "empty-repo",
            "value": 166.2,
            "unit": "ms"
          },
          {
            "name": "dirty-many-files",
            "value": 931.97,
            "unit": "ms"
          },
          {
            "name": "large-repo",
            "value": 7119.19,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "294710345+gfargo-horizon-agent[bot]@users.noreply.github.com",
            "name": "gfargo-horizon-agent[bot]",
            "username": "gfargo-horizon-agent[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "2057a549fa9fd53a05debf0c8306977f96d94ed7",
          "message": "feat(scenarios): add installed-hooks, commits-with-notes, and mixed-tags scenarios (#73)\n\n* feat(scenarios): add installed-hooks, commits-with-notes, and mixed-tags scenarios\n\nThree new deterministic metadata scenarios with co-located contract tests:\n\n- installed-hooks (worktree): pre-commit and commit-msg hooks installed\n  and executable; hooks added after setup commits to avoid blocking setup\n- commits-with-notes (history): two commits with git notes in\n  refs/notes/commits; first commit also annotated in refs/notes/ci\n- mixed-tags (history): lightweight tag (v0.1.0), annotated tag object\n  (v1.0.0), and a tree-pointing tag (tree-snapshot)\n\nAll registered in the scenario index; README and docs updated (35 → 38).\n\nCo-Authored-By: Claude Sonnet 4.6 <noreply@anthropic.com>\n\n* docs(scenarios): add missing detail sections for commits-with-notes, mixed-tags, installed-hooks\n\nAdd per-scenario detail page entries that were skipped in the initial PR:\n- history.md: commits-with-notes and mixed-tags sections\n- worktree-stash.md: installed-hooks section\n\nEach entry follows the existing concise format: one-line description,\nContracts list, and a usefulness note.\n\nCo-Authored-By: Claude Sonnet 4.6 <noreply@anthropic.com>\n\n---------\n\nCo-authored-by: gfargo-horizon-agent[bot] <294710345+gfargo-horizon-agent[bot]@users.noreply.github.com>\nCo-authored-by: Claude Sonnet 4.6 <noreply@anthropic.com>",
          "timestamp": "2026-06-28T16:53:01-07:00",
          "tree_id": "7a2e2be7044a79bf4f47e7a0905c042e4c9ee770",
          "url": "https://github.com/gfargo/git-scenarios/commit/2057a549fa9fd53a05debf0c8306977f96d94ed7"
        },
        "date": 1782690860364,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "empty-repo",
            "value": 166.14,
            "unit": "ms"
          },
          {
            "name": "dirty-many-files",
            "value": 930.9,
            "unit": "ms"
          },
          {
            "name": "large-repo",
            "value": 7054.53,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "294710345+gfargo-horizon-agent[bot]@users.noreply.github.com",
            "name": "gfargo-horizon-agent[bot]",
            "username": "gfargo-horizon-agent[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "f75a5adcb4d14671e8250a2644a325ce762d621a",
          "message": "feat(cache): content-addressed scenario cache via directory copy (#75)\n\n* feat(cache): content-addressed scenario cache via directory copy\n\nAdds a cache layer (`src/scenarioCache.ts`) that materialises each\nscenario once into a template directory keyed by\n`${scenarioName}@${libraryVersion}`, then serves subsequent calls by\ncopying that template rather than replaying every git atom.\n\nChanges:\n- `src/scenarioCache.ts` — new module: `materializeCached()`,\n  `clearScenarioCache()`, `cacheRoot()` with `GIT_SCENARIOS_CACHE_DIR`\n  env override. Atomic rename for concurrent-builder safety.\n- `src/tempGitRepo.ts` — extracts `makeRepoHandle()` helper; exports\n  `wrapRepoAtPath()` so the cache can wrap a copied directory;\n  adds `cache?: boolean` to `CreateTempGitRepoOptions`.\n- `src/spinUpScenario.ts` — routes through `materializeCached()` when\n  `{ cache: true }`.\n- `src/fromScenario.ts` — adds optional leading options object overload\n  (`fromScenario(name, { cache: true }, ...steps)`) while keeping all\n  existing call-sites working.\n- `src/index.ts` — exports `clearScenarioCache`, `cacheRoot`,\n  `FromScenarioOptions`.\n- `bin/cli.ts` (`commandClean`) — also scans `git-scenarios-cache/`\n  for template dirs and surfaces them in the listing with a `(cache)`\n  label.\n- `src/scenarioCache.test.ts` — 14 new tests covering cache miss/hit,\n  hash-identity (including a scenario with real commits), `autoCleanup`,\n  `clearScenarioCache`, `spinUpScenario`/`fromScenario` integration.\n\nCo-Authored-By: Claude Sonnet 4.6 <noreply@anthropic.com>\n\n* chore: sync package-lock.json version to 1.1.0\n\nCo-Authored-By: Claude Sonnet 4.6 <noreply@anthropic.com>\n\n* fix(cache): safety gate for worktrees/submodules + restore commit clock on cache hit\n\nTwo bugs addressed:\n\n1. materializeCached() now detects scenarios that cannot be faithfully\n   reproduced by directory copy (linked worktrees with absolute gitdir\n   back-pointers, submodules) and declines the cache for them, falling\n   back to cold replay. Detection checks .git/worktrees/ (non-empty) and\n   .gitmodules (present).\n\n2. The commit-clock counter is now persisted to .git/GIT_SCENARIOS_CLOCK\n   inside the template, then restored for the copied repo. Without this,\n   extra steps applied after a cache hit started the clock at 0 rather\n   than at the post-scenario position, producing different commit hashes\n   than a cold fromScenario() call.\n\nNew exports on commitClock: getCommitClockCount / setCommitClockCount.\n\nTests added:\n- declines to cache multiple-worktrees (no template written, returns cold-replay repo)\n- declines to cache submodule-with-history (same)\n- fromScenario({ cache: true }, extraStep) is hash-identical to cold replay\n\nCo-Authored-By: Claude Sonnet 4.6 <noreply@anthropic.com>\n\n* fix(cache): avoid double build for uncacheable scenarios; read version from package.json\n\n- buildTemplate now returns the already-built TempGitRepo on the uncacheable path\n  (worktrees / submodules) instead of discarding it and returning false.\n  materializeCached reuses that repo directly, eliminating the second cold replay.\n- LIBRARY_VERSION is no longer a hand-synced literal: scenarioCache.ts reads it\n  from package.json at runtime via readFileSync + __dirname.\n- tsup.config.ts: shims: true added to the library build so __dirname is available\n  in ESM output (the CJS build and jest/ts-jest already have it natively).\n\nCo-Authored-By: Claude Sonnet 4.6 <noreply@anthropic.com>\n\n---------\n\nCo-authored-by: gfargo-horizon-agent[bot] <294710345+gfargo-horizon-agent[bot]@users.noreply.github.com>\nCo-authored-by: Claude Sonnet 4.6 <noreply@anthropic.com>",
          "timestamp": "2026-06-28T16:53:05-07:00",
          "tree_id": "0e8c6ae0c7a0e96cb107603bde9b2f1ad32b2ae2",
          "url": "https://github.com/gfargo/git-scenarios/commit/f75a5adcb4d14671e8250a2644a325ce762d621a"
        },
        "date": 1782690867271,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "empty-repo",
            "value": 168.27,
            "unit": "ms"
          },
          {
            "name": "dirty-many-files",
            "value": 943.59,
            "unit": "ms"
          },
          {
            "name": "large-repo",
            "value": 7280.67,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "294710345+gfargo-horizon-agent[bot]@users.noreply.github.com",
            "name": "gfargo-horizon-agent[bot]",
            "username": "gfargo-horizon-agent[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "12158b6fde49615e81f1a96195ebdf2d80856970",
          "message": "feat(cli): add doctor command for environment health checks (#76)\n\nAdds `git-scenarios doctor` that runs pass/warn/fail checks on: git\nversion (≥ 2.25.0), temp-dir writability, leftover scenario dirs, and\noptional git-lfs. Exits non-zero when any hard check fails. Supports\n--json for machine-readable output. Exports parseGitVersion for unit\ntesting and guards main() with require.main === module.\n\nCo-authored-by: gfargo-horizon-agent[bot] <294710345+gfargo-horizon-agent[bot]@users.noreply.github.com>\nCo-authored-by: Claude Sonnet 4.6 <noreply@anthropic.com>",
          "timestamp": "2026-06-28T17:10:22-07:00",
          "tree_id": "2bd3c472159650911c888d25437f3d66a64e79c0",
          "url": "https://github.com/gfargo/git-scenarios/commit/12158b6fde49615e81f1a96195ebdf2d80856970"
        },
        "date": 1782691907338,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "empty-repo",
            "value": 166.74,
            "unit": "ms"
          },
          {
            "name": "dirty-many-files",
            "value": 935.25,
            "unit": "ms"
          },
          {
            "name": "large-repo",
            "value": 7091.92,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "294710345+gfargo-horizon-agent[bot]@users.noreply.github.com",
            "name": "gfargo-horizon-agent[bot]",
            "username": "gfargo-horizon-agent[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "e2e7fc341b15ace535c51b5e0682b81ef4ddc68d",
          "message": "feat(cli): add completions command and list --names flag (#79)\n\n- Add src/completions.ts with generateCompletion(shell) for bash/zsh/fish\n- Scenario names are resolved dynamically at TAB time via list --names\n- Add commandCompletions to bin/cli.ts; wire into parseArgs, main, printHelp\n- Add --names flag to commandList for newline-separated name output\n- Add src/completions.test.ts (15 unit tests)\n- Add e2e tests to bin/cli.e2e.test.ts (completions + list --names)\n- Update README.md and www CLI guide with install instructions\n\nCo-authored-by: gfargo-horizon-agent[bot] <294710345+gfargo-horizon-agent[bot]@users.noreply.github.com>",
          "timestamp": "2026-06-28T17:23:29-07:00",
          "tree_id": "de7b54832d42a42685cc17dc7d678ae0d14e8eb0",
          "url": "https://github.com/gfargo/git-scenarios/commit/e2e7fc341b15ace535c51b5e0682b81ef4ddc68d"
        },
        "date": 1782692695098,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "empty-repo",
            "value": 167.01,
            "unit": "ms"
          },
          {
            "name": "dirty-many-files",
            "value": 931.57,
            "unit": "ms"
          },
          {
            "name": "large-repo",
            "value": 7040.96,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "294710345+gfargo-horizon-agent[bot]@users.noreply.github.com",
            "name": "gfargo-horizon-agent[bot]",
            "username": "gfargo-horizon-agent[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "08e64f363316bb6f3bd2392964d6a31ced4d6832",
          "message": "feat(mcp): MCP server exposing scenarios to AI coding agents (#87)\n\n* feat(mcp): add MCP server exposing scenarios to AI coding agents\n\n- src/mcp.ts: createMcpServer() + runMcpServer() with 6 tools\n  (list_scenarios, describe_scenario, inspect_scenario,\n  materialize_scenario, capture_repo, cleanup_scenario)\n- bin/mcp.ts: thin stdio binary entry point\n- src/mcp.test.ts: 15 tests covering all tools via InMemoryTransport\n- package.json: add ./mcp export, git-scenarios-mcp bin,\n  @modelcontextprotocol/sdk@1.29.0 dependency\n- tsup.config.ts: add mcp library + bin/mcp build entries\n- www/: MCP server docs page + sidebar entry\n\nNew dependency: @modelcontextprotocol/sdk@1.29.0 (required by this feature)\n\n* fix(mcp): use basename check in isTempScenarioPath for macOS /tmp compat\n\n* fix(mcp): use path.basename for cross-platform temp-path + repo-name handling\n\nWindows CI failed because isTempScenarioPath and capture_repo's defaultName\nsplit on a hardcoded '/', so backslash-separated paths never matched. Use\npath.basename (platform-aware) instead.\n\n* fix(mcp): guard capture_repo against non-existent path (Windows)\n\nsimple-git's constructor throws synchronously on a directory that does\nnot exist (Windows has no /tmp), escaping the checkIsRepo try/catch and\nsurfacing a raw non-JSON error. Guard with existsSync first and collapse\nthe redundant double checkIsRepo.\n\n---------\n\nCo-authored-by: gfargo-horizon-agent[bot] <294710345+gfargo-horizon-agent[bot]@users.noreply.github.com>\nCo-authored-by: gfargo <ghfargo@gmail.com>",
          "timestamp": "2026-06-28T17:23:34-07:00",
          "tree_id": "063c84c536ef3d9ba4378ffba1ac1948c46147ac",
          "url": "https://github.com/gfargo/git-scenarios/commit/08e64f363316bb6f3bd2392964d6a31ced4d6832"
        },
        "date": 1782692696739,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "empty-repo",
            "value": 167.95,
            "unit": "ms"
          },
          {
            "name": "dirty-many-files",
            "value": 935.78,
            "unit": "ms"
          },
          {
            "name": "large-repo",
            "value": 7169.68,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "294710345+gfargo-horizon-agent[bot]@users.noreply.github.com",
            "name": "gfargo-horizon-agent[bot]",
            "username": "gfargo-horizon-agent[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "4ae24784a60022ac5dcfa2241433edd8258c6cac",
          "message": "feat(ci): add attw + publint package-checks job (#83)\n\nRun @arethetypeswrong/cli and publint against the npm pack tarball in CI\nto catch dual CJS/ESM/types-resolution regressions before publish.\n\nAlso fixes the exports map across all 11 subpath entries to use\ncondition-specific types (require.types → .d.cts, import.types → .d.ts),\nresolving the FalseESM issue both tools detected against the old flat map.\n\nCo-authored-by: gfargo-horizon-agent[bot] <294710345+gfargo-horizon-agent[bot]@users.noreply.github.com>\nCo-authored-by: Claude Sonnet 4.6 <noreply@anthropic.com>",
          "timestamp": "2026-06-28T17:36:14-07:00",
          "tree_id": "03085c116621802e583ba39da0668e138e869bd5",
          "url": "https://github.com/gfargo/git-scenarios/commit/4ae24784a60022ac5dcfa2241433edd8258c6cac"
        },
        "date": 1782693461950,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "empty-repo",
            "value": 168.51,
            "unit": "ms"
          },
          {
            "name": "dirty-many-files",
            "value": 940.02,
            "unit": "ms"
          },
          {
            "name": "large-repo",
            "value": 7273.23,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "294710345+gfargo-horizon-agent[bot]@users.noreply.github.com",
            "name": "gfargo-horizon-agent[bot]",
            "username": "gfargo-horizon-agent[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "e3a628e552103fcf476646eb6484cf7d0ca6ce25",
          "message": "docs(www): add scenario decision guide and alternatives comparison (#85)\n\nCo-authored-by: gfargo-horizon-agent[bot] <294710345+gfargo-horizon-agent[bot]@users.noreply.github.com>",
          "timestamp": "2026-06-28T17:36:18-07:00",
          "tree_id": "0f3890ddd002f57bb4a4cac14d23c71f4e43d956",
          "url": "https://github.com/gfargo/git-scenarios/commit/e3a628e552103fcf476646eb6484cf7d0ca6ce25"
        },
        "date": 1782693462808,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "empty-repo",
            "value": 166.56,
            "unit": "ms"
          },
          {
            "name": "dirty-many-files",
            "value": 930.24,
            "unit": "ms"
          },
          {
            "name": "large-repo",
            "value": 7099.34,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "294710345+gfargo-horizon-agent[bot]@users.noreply.github.com",
            "name": "gfargo-horizon-agent[bot]",
            "username": "gfargo-horizon-agent[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "dcedc7c6f6ef6b0c753e370c01d1aa69a3ffcc78",
          "message": "feat(action): add composite GitHub Action to materialize scenarios in CI (#86)\n\nShips action.yml at repo root so it can be consumed as\nuses: gfargo/git-scenarios@<ref>.\n\n- Inputs: scenario (required), path, remote, version\n- Output: path — absolute path to the materialized repo\n- Wraps existing 'git-scenarios create --path --remote' CLI command\n- Passes inputs through env vars to avoid shell injection\n- Falls back to npx when git-scenarios binary isn't pre-installed\n- Guards against pre-existing target path\n\nAlso adds:\n- .github/workflows/action-test.yml: self-test CI job that packs and\n  installs the local CLI globally then exercises uses: ./ with\n  assertions on branch, git validity, and remote URL\n- www/src/content/docs/docs/guides/github-action.md: docs page\n- README.md: GitHub Action section before The CLI section\n- www/astro.config.mjs: GitHub Action entry in the Guides sidebar\n\nCo-authored-by: gfargo-horizon-agent[bot] <294710345+gfargo-horizon-agent[bot]@users.noreply.github.com>",
          "timestamp": "2026-06-28T17:36:58-07:00",
          "tree_id": "4a1cca05b9276070efb3e8a1d78daa0ccbde82c8",
          "url": "https://github.com/gfargo/git-scenarios/commit/dcedc7c6f6ef6b0c753e370c01d1aa69a3ffcc78"
        },
        "date": 1782693499654,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "empty-repo",
            "value": 169.99,
            "unit": "ms"
          },
          {
            "name": "dirty-many-files",
            "value": 937.18,
            "unit": "ms"
          },
          {
            "name": "large-repo",
            "value": 7195.1,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "294710345+gfargo-horizon-agent[bot]@users.noreply.github.com",
            "name": "gfargo-horizon-agent[bot]",
            "username": "gfargo-horizon-agent[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "47632b2ad441f0db3337c0ad5e77e252355ac4f0",
          "message": "feat(www): add per-scenario permalink pages with snippets and git graph (#88)\n\nGenerates a static page at /scenarios/<name> for every entry in\nscenarios.json. Each page shows the scenario's description, contracts,\ntags, branches, three copy-paste snippets (library / CLI / Jest adapter),\nand the captured ASCII git log --graph output. Empty-graph scenarios\n(empty-repo) degrade gracefully with an explanatory message.\n\nScenarioBrowser cards now link scenario names to their permalink for\nshareable entry points. browse.mdx updated with tips and cross-links.\n\nCloses #58\n\nCo-authored-by: gfargo-horizon-agent[bot] <294710345+gfargo-horizon-agent[bot]@users.noreply.github.com>\nCo-authored-by: Claude Sonnet 4.6 <noreply@anthropic.com>",
          "timestamp": "2026-06-28T17:39:48-07:00",
          "tree_id": "11b25e224bef39f42f10c9447def44ce3218a2c0",
          "url": "https://github.com/gfargo/git-scenarios/commit/47632b2ad441f0db3337c0ad5e77e252355ac4f0"
        },
        "date": 1782693675197,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "empty-repo",
            "value": 167.25,
            "unit": "ms"
          },
          {
            "name": "dirty-many-files",
            "value": 941.46,
            "unit": "ms"
          },
          {
            "name": "large-repo",
            "value": 7211.11,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "294710345+gfargo-horizon-agent[bot]@users.noreply.github.com",
            "name": "gfargo-horizon-agent[bot]",
            "username": "gfargo-horizon-agent[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "01cc423625f5e4d480fc814885758da6a3d92602",
          "message": "feat(www): add in-browser scenario playground with interactive commit graph (#89)\n\nAdds a Playground page to the marketing site that renders each scenario's\ncommit DAG interactively in the browser — no install required.\n\n- www/scripts/generate-scenarios-json.mjs: capture structured `commits`\n  array (hash, parents, refs, subject, author, date) via git log --pretty\n  alongside the existing ASCII graph; add to scenarios.json payload.\n- www/src/lib/graph-layout.mjs: pure computeLanes() function that assigns\n  each commit a horizontal lane and computes parent edges from the\n  date-ordered git log output.\n- www/src/components/ScenarioPlayground.astro: interactive component with\n  a searchable scenario sidebar, kind-filter pills, SVG commit graph\n  (lane-colored circles + bezier edges), commit-detail hover panel, and\n  deep-link support via #scenario=<name> URL hash.\n- www/src/content/docs/docs/scenarios/playground.mdx: new Playground page\n  that renders the component with framing copy.\n- www/astro.config.mjs: add Playground entry to the Scenarios sidebar.\n- www/src/content/docs/docs/scenarios/browse.mdx: cross-link to Playground\n  in See also.\n- www/src/data/scenarios.json: regenerated with commits field (43 scenarios,\n  42 with graphs).\n\nCo-authored-by: gfargo-horizon-agent[bot] <294710345+gfargo-horizon-agent[bot]@users.noreply.github.com>\nCo-authored-by: Claude Sonnet 4.6 <noreply@anthropic.com>",
          "timestamp": "2026-06-28T17:51:52-07:00",
          "tree_id": "1ec0943a1ea548468359006cb1b0ad18a11dcf7c",
          "url": "https://github.com/gfargo/git-scenarios/commit/01cc423625f5e4d480fc814885758da6a3d92602"
        },
        "date": 1782694397743,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "empty-repo",
            "value": 169.19,
            "unit": "ms"
          },
          {
            "name": "dirty-many-files",
            "value": 944.24,
            "unit": "ms"
          },
          {
            "name": "large-repo",
            "value": 7221.15,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "294710345+gfargo-horizon-agent[bot]@users.noreply.github.com",
            "name": "gfargo-horizon-agent[bot]",
            "username": "gfargo-horizon-agent[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "8618111c55497660e377d958918e3388766113fa",
          "message": "ci: add API surface snapshot + drift gate (#82)\n\n- Add bin/api-report.mjs: loops all 11 published entry points and runs\n  api-extractor programmatically, generating etc/<slug>.api.md per entry\n- Add etc/*.api.md: committed baseline reports for all entry points\n- Add .gitattributes: normalise API report line endings to LF across OSes\n- Add api:update / api:check scripts to package.json\n- Add @microsoft/api-extractor 7.58.9 as pinned devDependency\n- Add API surface check CI step (ubuntu-latest only, after Build)\n\nCI fails when a public export signature changes without the committed\nreport being updated. Run npm run api:update to regenerate.\n\nCo-authored-by: gfargo-horizon-agent[bot] <294710345+gfargo-horizon-agent[bot]@users.noreply.github.com>",
          "timestamp": "2026-06-28T17:51:47-07:00",
          "tree_id": "5e12116198edfb021d4515c803248688f9d1996f",
          "url": "https://github.com/gfargo/git-scenarios/commit/8618111c55497660e377d958918e3388766113fa"
        },
        "date": 1782694397105,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "empty-repo",
            "value": 168.55,
            "unit": "ms"
          },
          {
            "name": "dirty-many-files",
            "value": 943.26,
            "unit": "ms"
          },
          {
            "name": "large-repo",
            "value": 7240.84,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "294710345+gfargo-horizon-agent[bot]@users.noreply.github.com",
            "name": "gfargo-horizon-agent[bot]",
            "username": "gfargo-horizon-agent[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "5bd7267ea7cb97d6b00b18bea056f5e421ddec86",
          "message": "feat(test): add Stryker mutation testing on the core (#84)\n\nInstalls @stryker-mutator/core + @stryker-mutator/jest-runner and wires\nmutation testing scoped to the deterministic core: commitClock.ts,\ncapture.ts, atoms/seededFiles.ts, and atoms/chain.ts.\n\n- stryker.config.mjs: Jest runner, perTest coverage analysis, low concurrency\n  (git subprocess contention), generous timeoutMS for shelling tests\n- package.json: test:mutation script + two Stryker devDeps\n- .gitignore: exclude reports/ and .stryker-tmp/\n- ci.yml: non-blocking mutation job (continue-on-error: true) with HTML\n  artifact upload; thresholds.break stays null until baseline is stable\n- MUTATION.md: scope rationale, thresholds, baseline instructions\n\nCloses #63\nPlane: [OSS-50](https://compass.tailb82ead.ts.net:3443/gfargo/browse/OSS-50/)\n\nCo-authored-by: gfargo-horizon-agent[bot] <294710345+gfargo-horizon-agent[bot]@users.noreply.github.com>\nCo-authored-by: Claude Sonnet 4.6 <noreply@anthropic.com>",
          "timestamp": "2026-06-28T18:04:27-07:00",
          "tree_id": "92775c49c021dec53ad829f239a92316f0e17407",
          "url": "https://github.com/gfargo/git-scenarios/commit/5bd7267ea7cb97d6b00b18bea056f5e421ddec86"
        },
        "date": 1782695155475,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "empty-repo",
            "value": 171.6,
            "unit": "ms"
          },
          {
            "name": "dirty-many-files",
            "value": 950.92,
            "unit": "ms"
          },
          {
            "name": "large-repo",
            "value": 7364.35,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "ghfargo@gmail.com",
            "name": "gfargo",
            "username": "gfargo"
          },
          "committer": {
            "email": "ghfargo@gmail.com",
            "name": "gfargo",
            "username": "gfargo"
          },
          "distinct": true,
          "id": "f2c41b21d32109063d469860a65e9979cce9fdcb",
          "message": "chore(release): 1.2.0\n\nMCP server, doctor, completions, GitHub Action, content-addressed cache,\nmetadata scenarios, attw/publint + API-surface gate + mutation testing,\nand the in-browser playground / permalink pages / decision guide.\n\nCo-Authored-By: Claude Opus 4.8 <noreply@anthropic.com>",
          "timestamp": "2026-06-28T21:26:43-04:00",
          "tree_id": "1afaffb716009ee7edb6add08ca2443a2c1e7003",
          "url": "https://github.com/gfargo/git-scenarios/commit/f2c41b21d32109063d469860a65e9979cce9fdcb"
        },
        "date": 1782696491208,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "empty-repo",
            "value": 168.09,
            "unit": "ms"
          },
          {
            "name": "dirty-many-files",
            "value": 933.16,
            "unit": "ms"
          },
          {
            "name": "large-repo",
            "value": 7130.04,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "3642037+gfargo@users.noreply.github.com",
            "name": "Griffen Fargo",
            "username": "gfargo"
          },
          "committer": {
            "email": "3642037+gfargo@users.noreply.github.com",
            "name": "Griffen Fargo",
            "username": "gfargo"
          },
          "distinct": true,
          "id": "64bf1a19766397170d0c9c6e66c679b2f6611841",
          "message": "fix(www): update specs strip to show 5 test runner adapters\n\nWas showing '2 (jest · vitest)' but we ship Jest, Vitest, node:test,\nMocha, and AVA adapters since v0.7.0.",
          "timestamp": "2026-06-29T09:47:45-04:00",
          "tree_id": "74fa79021b6f2cffd42a7f798f8124e5db8255a0",
          "url": "https://github.com/gfargo/git-scenarios/commit/64bf1a19766397170d0c9c6e66c679b2f6611841"
        },
        "date": 1782740958375,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "empty-repo",
            "value": 169.85,
            "unit": "ms"
          },
          {
            "name": "dirty-many-files",
            "value": 948.58,
            "unit": "ms"
          },
          {
            "name": "large-repo",
            "value": 7368.84,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "3642037+gfargo@users.noreply.github.com",
            "name": "Griffen Fargo",
            "username": "gfargo"
          },
          "committer": {
            "email": "3642037+gfargo@users.noreply.github.com",
            "name": "Griffen Fargo",
            "username": "gfargo"
          },
          "distinct": true,
          "id": "f67c401f42ed46ab3d64599d41df4fd6ff0aff2a",
          "message": "docs(www): audit and fix stale content for v1.1.0\n\n- Fix coco-git-test- → git-scenarios- in DiagramPipeline SVG\n- Update scenario count 32 → 46 across all pages (hero, specs strip,\n  SVG schematic, browse, overview, quick-start, index cards, tip block,\n  playground cross-refs, changelog, ScenarioBrowser comment)\n- Add snapshot() to TempGitRepo type in atoms/overview\n- Remove hardcoded '32' from changelog prose (use 'all' instead)",
          "timestamp": "2026-06-29T09:54:34-04:00",
          "tree_id": "ce5d4dd0974a21d3243fe27b1f4fa51c08a1ce18",
          "url": "https://github.com/gfargo/git-scenarios/commit/f67c401f42ed46ab3d64599d41df4fd6ff0aff2a"
        },
        "date": 1782741368043,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "empty-repo",
            "value": 168.89,
            "unit": "ms"
          },
          {
            "name": "dirty-many-files",
            "value": 943.89,
            "unit": "ms"
          },
          {
            "name": "large-repo",
            "value": 7245.43,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "294710345+gfargo-horizon-agent[bot]@users.noreply.github.com",
            "name": "gfargo-horizon-agent[bot]",
            "username": "gfargo-horizon-agent[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "b5ca9e526ebd64cf5df77d45b0116efb77b83bd6",
          "message": "feat(api): extend drift gate to cover mcp, playwright, and cypress exports (#90)\n\nAdd mcp, playwright, and cypress to the ENTRIES array in bin/api-report.mjs so\nall 14 tsup entry points are tracked by the API-surface gate. Commit the three\ngenerated baselines (etc/mcp.api.md, etc/playwright.api.md, etc/cypress.api.md).\n\nCo-authored-by: gfargo-horizon-agent[bot] <294710345+gfargo-horizon-agent[bot]@users.noreply.github.com>\nCo-authored-by: Claude Sonnet 4.6 <noreply@anthropic.com>",
          "timestamp": "2026-06-29T09:57:47-04:00",
          "tree_id": "57670e82fd83cc7ec0d11236a43c07782c65cca2",
          "url": "https://github.com/gfargo/git-scenarios/commit/b5ca9e526ebd64cf5df77d45b0116efb77b83bd6"
        },
        "date": 1782741555391,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "empty-repo",
            "value": 170.93,
            "unit": "ms"
          },
          {
            "name": "dirty-many-files",
            "value": 951.18,
            "unit": "ms"
          },
          {
            "name": "large-repo",
            "value": 7224.95,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "3642037+gfargo@users.noreply.github.com",
            "name": "Griffen Fargo",
            "username": "gfargo"
          },
          "committer": {
            "email": "3642037+gfargo@users.noreply.github.com",
            "name": "Griffen Fargo",
            "username": "gfargo"
          },
          "distinct": true,
          "id": "20cea6fad2243f0f7e43737def32af5c53b47422",
          "message": "docs(www): update introduction scenario count to 46",
          "timestamp": "2026-06-29T10:00:33-04:00",
          "tree_id": "b0223ef5bbf8b3f86086e29bbefb3d1a8f2e4a7f",
          "url": "https://github.com/gfargo/git-scenarios/commit/20cea6fad2243f0f7e43737def32af5c53b47422"
        },
        "date": 1782741724528,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "empty-repo",
            "value": 166.28,
            "unit": "ms"
          },
          {
            "name": "dirty-many-files",
            "value": 929.47,
            "unit": "ms"
          },
          {
            "name": "large-repo",
            "value": 7077.3,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "3642037+gfargo@users.noreply.github.com",
            "name": "Griffen Fargo",
            "username": "gfargo"
          },
          "committer": {
            "email": "3642037+gfargo@users.noreply.github.com",
            "name": "Griffen Fargo",
            "username": "gfargo"
          },
          "distinct": true,
          "id": "bb8386cb93ed0b216c04525d7b9d804eab9174c7",
          "message": "ci: run mutation testing only on main, add job summary + timeout\n\n- Mutation job now only triggers on push to main (not PRs)\n  Saves ~37 min of CI per PR while keeping the data on every merge.\n\n- Added timeout-minutes: 45 to cap runaway jobs\n\n- Added a Summary step that writes mutation results to the GitHub\n  Actions run summary (the Overview tab). This makes the score\n  visible without downloading artifacts — harder to forget about.\n\n- Mutated files and score excerpt appear in the run summary markdown\n  so you see the results at a glance when reviewing the CI run.",
          "timestamp": "2026-06-29T18:26:15-04:00",
          "tree_id": "fd2ed64e819a31058d8ec2c039fbf82dc8e9aceb",
          "url": "https://github.com/gfargo/git-scenarios/commit/bb8386cb93ed0b216c04525d7b9d804eab9174c7"
        },
        "date": 1782772061813,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "empty-repo",
            "value": 161.88,
            "unit": "ms"
          },
          {
            "name": "dirty-many-files",
            "value": 994.2,
            "unit": "ms"
          },
          {
            "name": "large-repo",
            "value": 7408.49,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "3642037+gfargo@users.noreply.github.com",
            "name": "Griffen Fargo",
            "username": "gfargo"
          },
          "committer": {
            "email": "3642037+gfargo@users.noreply.github.com",
            "name": "Griffen Fargo",
            "username": "gfargo"
          },
          "distinct": true,
          "id": "17c26b872a95f61c0be8e27cbd5db052338e4e97",
          "message": "test: fix timeout flakes in property tests and scenario cache\n\nProperty tests that create many repos were timing out under full-suite\nload (83 suites competing for I/O). Fixes:\n\n- Property 5+6: reduce from 10 repos to 5, bump timeout 30s → 60s\n- Property 3: bump timeout 60s → 90s (15 runs × repo creation)\n- Property 7: bump timeout 30s → 60s per atom\n- Property 11: reduce from 20 runs to 10, bump timeout 60s → 90s\n- scenarioCache: add explicit 60s timeout for submodule-with-history\n\nThe property confidence is unchanged — 5 repos still validates the\ninvariant; the original 10 was overkill for a deterministic system.",
          "timestamp": "2026-06-29T18:49:44-04:00",
          "tree_id": "7b88d4487e014280383742a55db6f3fbf9d04160",
          "url": "https://github.com/gfargo/git-scenarios/commit/17c26b872a95f61c0be8e27cbd5db052338e4e97"
        },
        "date": 1782773477432,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "empty-repo",
            "value": 171.12,
            "unit": "ms"
          },
          {
            "name": "dirty-many-files",
            "value": 950.77,
            "unit": "ms"
          },
          {
            "name": "large-repo",
            "value": 7459.81,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "3642037+gfargo@users.noreply.github.com",
            "name": "Griffen Fargo",
            "username": "gfargo"
          },
          "committer": {
            "email": "3642037+gfargo@users.noreply.github.com",
            "name": "Griffen Fargo",
            "username": "gfargo"
          },
          "distinct": true,
          "id": "b1196288c80abb0be8553a7b7d88b89a66455cf8",
          "message": "docs: update website and README for v1.2.0 features\n\n- Add v1.2.0 changelog entry (MCP server, VS Code extension, cache,\n  doctor/diff commands, new scenarios, Playwright/Cypress adapters)\n- Add VS Code Extension guide page + sidebar entry\n- Update installation.md exports table (mcp, playwright, cypress)\n- Update CLI guide with doctor and diff commands + flags\n- Update jest-adapter guide with Playwright/Cypress sections\n- Fix index.mdx adapter count: 5 → 7\n- Update README status line: v1.1.0→v1.2.0, 35→46 scenarios,\n  5→7 adapters, add MCP/VS Code/diff/doctor mentions\n- Add MCP Server and VS Code Extension sections to README TOC",
          "timestamp": "2026-07-03T09:01:11-04:00",
          "tree_id": "ed6d54b7ca68d295694cdfc5785c59d441a1bc40",
          "url": "https://github.com/gfargo/git-scenarios/commit/b1196288c80abb0be8553a7b7d88b89a66455cf8"
        },
        "date": 1783083762179,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "empty-repo",
            "value": 167.35,
            "unit": "ms"
          },
          {
            "name": "dirty-many-files",
            "value": 931.08,
            "unit": "ms"
          },
          {
            "name": "large-repo",
            "value": 7102.36,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "GhFargo@gmail.com",
            "name": "Griffen Fargo",
            "username": "gfargo"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "942aad292d80652bec62a730eb2d80c0a3b78ff9",
          "message": "feat(vscode): VS Code extension — create scenario from command palette (#91)\n\nfeat(vscode): VS Code extension — create scenario from command palette",
          "timestamp": "2026-07-03T09:21:35-04:00",
          "tree_id": "71ddb6186b4314af6698190675245cc07474d459",
          "url": "https://github.com/gfargo/git-scenarios/commit/942aad292d80652bec62a730eb2d80c0a3b78ff9"
        },
        "date": 1783084979623,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "empty-repo",
            "value": 168.2,
            "unit": "ms"
          },
          {
            "name": "dirty-many-files",
            "value": 940.4,
            "unit": "ms"
          },
          {
            "name": "large-repo",
            "value": 7231.78,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "3642037+gfargo@users.noreply.github.com",
            "name": "Griffen Fargo",
            "username": "gfargo"
          },
          "committer": {
            "email": "3642037+gfargo@users.noreply.github.com",
            "name": "Griffen Fargo",
            "username": "gfargo"
          },
          "distinct": true,
          "id": "7ea69e4a8cd0b755af0bcdc729582ef3045e0a08",
          "message": "chore(vscode): remove redundant activationEvents\n\nVS Code auto-generates onCommand activation events from the\ncontributes.commands section — explicit activationEvents are\nunnecessary and trigger a diagnostic warning.",
          "timestamp": "2026-07-03T09:48:47-04:00",
          "tree_id": "943ebc95ab87be7ff63b96ebb021608bc5aec97b",
          "url": "https://github.com/gfargo/git-scenarios/commit/7ea69e4a8cd0b755af0bcdc729582ef3045e0a08"
        },
        "date": 1783086623160,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "empty-repo",
            "value": 169.01,
            "unit": "ms"
          },
          {
            "name": "dirty-many-files",
            "value": 943.56,
            "unit": "ms"
          },
          {
            "name": "large-repo",
            "value": 7211.99,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "3642037+gfargo@users.noreply.github.com",
            "name": "Griffen Fargo",
            "username": "gfargo"
          },
          "committer": {
            "email": "3642037+gfargo@users.noreply.github.com",
            "name": "Griffen Fargo",
            "username": "gfargo"
          },
          "distinct": true,
          "id": "4d47576497ce0947ea0214d3659733366c8b07fb",
          "message": "chore(www): regenerate scenarios.json",
          "timestamp": "2026-07-03T09:55:47-04:00",
          "tree_id": "a7dc8c158d22c8a09cb3caabe62b3c2750362d05",
          "url": "https://github.com/gfargo/git-scenarios/commit/4d47576497ce0947ea0214d3659733366c8b07fb"
        },
        "date": 1783087042034,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "empty-repo",
            "value": 168.52,
            "unit": "ms"
          },
          {
            "name": "dirty-many-files",
            "value": 942.17,
            "unit": "ms"
          },
          {
            "name": "large-repo",
            "value": 7213.54,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "3642037+gfargo@users.noreply.github.com",
            "name": "Griffen Fargo",
            "username": "gfargo"
          },
          "committer": {
            "email": "3642037+gfargo@users.noreply.github.com",
            "name": "Griffen Fargo",
            "username": "gfargo"
          },
          "distinct": true,
          "id": "9e0a9c32642acaf57e34b45f187f67729c8f1fe2",
          "message": "feat(vscode): prepare extension for Marketplace publishing\n\n- Add publisher, icon, categories, keywords, repository metadata\n- Bundle @gfargo/git-scenarios + simple-git into extension.js (no\n  runtime node_modules needed — lean 90KB VSIX)\n- Move runtime deps to devDependencies (build-time only, bundled)\n- Simplify .vscodeignore (exclude all node_modules since bundled)\n- Suppress harmless import.meta esbuild warning\n- Add LICENSE, icon.png (256x256 from favicon.svg)\n- Add .gitignore for .vsix artifacts\n- Add package/publish npm scripts\n- Version 0.1.0",
          "timestamp": "2026-07-03T10:00:52-04:00",
          "tree_id": "fce2dfaf8d6cc79e220122a00096d0a1e8454016",
          "url": "https://github.com/gfargo/git-scenarios/commit/9e0a9c32642acaf57e34b45f187f67729c8f1fe2"
        },
        "date": 1783087344784,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "empty-repo",
            "value": 171.73,
            "unit": "ms"
          },
          {
            "name": "dirty-many-files",
            "value": 951.36,
            "unit": "ms"
          },
          {
            "name": "large-repo",
            "value": 7355.23,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "GhFargo@gmail.com",
            "name": "Griffen Fargo",
            "username": "gfargo"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "81047f0fe3fe0964699df298e8bc68b01276b163",
          "message": "Merge pull request #92 from gfargo/feat/mock-factory-layer\n\nfeat: add mock factory layer",
          "timestamp": "2026-07-04T22:44:28-04:00",
          "tree_id": "25a4beb7ea93293bf4b1b3f6bdea3e2fa730464a",
          "url": "https://github.com/gfargo/git-scenarios/commit/81047f0fe3fe0964699df298e8bc68b01276b163"
        },
        "date": 1783219558569,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "empty-repo",
            "value": 167.68,
            "unit": "ms"
          },
          {
            "name": "dirty-many-files",
            "value": 940.47,
            "unit": "ms"
          },
          {
            "name": "large-repo",
            "value": 7198.36,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "3642037+gfargo@users.noreply.github.com",
            "name": "Griffen Fargo",
            "username": "gfargo"
          },
          "committer": {
            "email": "3642037+gfargo@users.noreply.github.com",
            "name": "Griffen Fargo",
            "username": "gfargo"
          },
          "distinct": true,
          "id": "fd11bef169abd376d4546e9c408349ef9902b29b",
          "message": "ci: add release-please for automated releases",
          "timestamp": "2026-07-05T14:57:13-04:00",
          "tree_id": "e0f28aa2da1d13d477609d7d386ef34a61bf9f4c",
          "url": "https://github.com/gfargo/git-scenarios/commit/fd11bef169abd376d4546e9c408349ef9902b29b"
        },
        "date": 1783277934170,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "empty-repo",
            "value": 166.77,
            "unit": "ms"
          },
          {
            "name": "dirty-many-files",
            "value": 1230.53,
            "unit": "ms"
          },
          {
            "name": "large-repo",
            "value": 8451.91,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "3642037+gfargo@users.noreply.github.com",
            "name": "Griffen Fargo",
            "username": "gfargo"
          },
          "committer": {
            "email": "3642037+gfargo@users.noreply.github.com",
            "name": "Griffen Fargo",
            "username": "gfargo"
          },
          "distinct": true,
          "id": "77c47bf82096f5a02dca5a0dd662125a393815ed",
          "message": "ci: fix release-please tag format (no component prefix)",
          "timestamp": "2026-07-05T16:25:52-04:00",
          "tree_id": "43410b99280bd159c1fdf124ee54a15bff131dad",
          "url": "https://github.com/gfargo/git-scenarios/commit/77c47bf82096f5a02dca5a0dd662125a393815ed"
        },
        "date": 1783283249367,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "empty-repo",
            "value": 166.27,
            "unit": "ms"
          },
          {
            "name": "dirty-many-files",
            "value": 932.18,
            "unit": "ms"
          },
          {
            "name": "large-repo",
            "value": 7193.04,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "GhFargo@gmail.com",
            "name": "Griffen Fargo",
            "username": "gfargo"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "9890413ac69a0b1dcadd5a1b3687e8bea2723ca8",
          "message": "Merge pull request #105 from gfargo/fix/cli-flag-parsing-and-engines-range\n\nfix: CLI flag-before-positional parsing and engines.node range",
          "timestamp": "2026-07-12T15:30:47-04:00",
          "tree_id": "8b53dd7543f533bfa97345e7972eaa49162d7b1c",
          "url": "https://github.com/gfargo/git-scenarios/commit/9890413ac69a0b1dcadd5a1b3687e8bea2723ca8"
        },
        "date": 1783884737349,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "empty-repo",
            "value": 168.83,
            "unit": "ms"
          },
          {
            "name": "dirty-many-files",
            "value": 939.85,
            "unit": "ms"
          },
          {
            "name": "large-repo",
            "value": 7194.38,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "GhFargo@gmail.com",
            "name": "Griffen Fargo",
            "username": "gfargo"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "fcf0777e2a1bddcc54567331b7efb761aa6251b7",
          "message": "Merge pull request #106 from gfargo/release-please--branches--main--components--git-scenarios\n\nchore(main): release 1.3.1",
          "timestamp": "2026-07-12T17:18:41-04:00",
          "tree_id": "14be100f76975353473470835063c55922c61ea9",
          "url": "https://github.com/gfargo/git-scenarios/commit/fcf0777e2a1bddcc54567331b7efb761aa6251b7"
        },
        "date": 1783891208579,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "empty-repo",
            "value": 165.82,
            "unit": "ms"
          },
          {
            "name": "dirty-many-files",
            "value": 931.66,
            "unit": "ms"
          },
          {
            "name": "large-repo",
            "value": 7128.35,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "GhFargo@gmail.com",
            "name": "Griffen Fargo",
            "username": "gfargo"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "04fee137df816969d47cc6e89d81a4bc9b3b3867",
          "message": "Merge pull request #107 from gfargo/fix/low-severity-mock-and-snapshot-bugs\n\nfix: bucket of four low-severity mock/snapshot/docs bugs",
          "timestamp": "2026-07-13T12:12:05-04:00",
          "tree_id": "721d5bc7fc06a9077e01f21bcba753d10f25c1a1",
          "url": "https://github.com/gfargo/git-scenarios/commit/04fee137df816969d47cc6e89d81a4bc9b3b3867"
        },
        "date": 1783959234040,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "empty-repo",
            "value": 164.89,
            "unit": "ms"
          },
          {
            "name": "dirty-many-files",
            "value": 1268.77,
            "unit": "ms"
          },
          {
            "name": "large-repo",
            "value": 8808.18,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "GhFargo@gmail.com",
            "name": "Griffen Fargo",
            "username": "gfargo"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "0d684409e180761aadbdefc91da450d47f32984e",
          "message": "Merge pull request #108 from gfargo/release-please--branches--main--components--git-scenarios\n\nchore(main): release 1.3.2",
          "timestamp": "2026-07-13T12:12:48-04:00",
          "tree_id": "cb42f34ec912cde199d0dcb708ea3a0c720d8317",
          "url": "https://github.com/gfargo/git-scenarios/commit/0d684409e180761aadbdefc91da450d47f32984e"
        },
        "date": 1783959259586,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "empty-repo",
            "value": 167.04,
            "unit": "ms"
          },
          {
            "name": "dirty-many-files",
            "value": 938.1,
            "unit": "ms"
          },
          {
            "name": "large-repo",
            "value": 7129.23,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "294710345+gfargo-horizon-agent[bot]@users.noreply.github.com",
            "name": "gfargo-horizon-agent[bot]",
            "username": "gfargo-horizon-agent[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "0cec737a778aeb4cb5ddea77341af3f19d9bdb6e",
          "message": "test(e2e): harden dist freshness gate — fail loudly on stale build (#109)\n\n* test(e2e): harden dist freshness gate in cli.e2e.test.ts\n\nReplace the silent-skip-on-stale-build path with a two-tier gate:\n\n- dist/ absent entirely → suite skips (dev convenience preserved)\n- dist/ present but stale → dedicated 'dist freshness' describe runs\n  and fails loudly with an actionable message\n\nTwo new tests guard the exact regression from issue #104:\n1. dist/bin/mcp.cjs exists (git-scenarios-mcp bin, added v1.3.0) —\n   the mcp binary was the canonical missing artifact in the stale dist.\n2. --help output contains doctor, diff, completions — these commands\n   were absent from the pre-v1.3.0 stale dist snapshot.\n\nAlso documents the build-before-e2e requirement in CONTRIBUTING.md.\n\nNo production source changed; test + docs only.\n\n* test(e2e): surface fix hint in failure message; drop HAS_BUILD alias\n\nTwo nits from review:\n- Replace silent expect().toBe(true) with throw new Error() so the\n  'run npm run build' hint appears directly in Jest failure output\n  instead of being hidden in a comment.\n- Remove the HAS_BUILD = !DIST_ABSENT alias; use !DIST_ABSENT directly\n  in the (? describe : describe.skip) gate — one less level of\n  indirection with no readability benefit.\n\n---------\n\nCo-authored-by: gfargo-horizon-agent[bot] <294710345+gfargo-horizon-agent[bot]@users.noreply.github.com>",
          "timestamp": "2026-07-17T22:13:05Z",
          "tree_id": "4a812b0bfe4dd7b7805a55e764dfc7c54ee1385d",
          "url": "https://github.com/gfargo/git-scenarios/commit/0cec737a778aeb4cb5ddea77341af3f19d9bdb6e"
        },
        "date": 1784326476934,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "empty-repo",
            "value": 172.53,
            "unit": "ms"
          },
          {
            "name": "dirty-many-files",
            "value": 951.99,
            "unit": "ms"
          },
          {
            "name": "large-repo",
            "value": 7383.59,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "294710345+gfargo-horizon-agent[bot]@users.noreply.github.com",
            "name": "gfargo-horizon-agent[bot]",
            "username": "gfargo-horizon-agent[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "e48049a81be85f73725dfe7318dbb4eeffb57cf9",
          "message": "fix(atoms): correct shallowAt(depth) off-by-one boundary (#111)\n\nThe shallow boundary commit written to .git/shallow is itself still\nreachable — only its parents get cut off. shallowAt(depth) computed\nthe boundary as HEAD~depth, leaving depth+1 commits reachable instead\nof depth, contradicting its own docstring and git clone --depth\nsemantics. Boundary is now HEAD~(depth-1).\n\nCo-authored-by: gfargo-horizon-agent[bot] <294710345+gfargo-horizon-agent[bot]@users.noreply.github.com>",
          "timestamp": "2026-07-18T15:19:31Z",
          "tree_id": "6ad32997489fa9ffdd62f9c16f93d211ca4d965d",
          "url": "https://github.com/gfargo/git-scenarios/commit/e48049a81be85f73725dfe7318dbb4eeffb57cf9"
        },
        "date": 1784388059253,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "empty-repo",
            "value": 168.56,
            "unit": "ms"
          },
          {
            "name": "dirty-many-files",
            "value": 938.49,
            "unit": "ms"
          },
          {
            "name": "large-repo",
            "value": 7306.17,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "294710345+gfargo-horizon-agent[bot]@users.noreply.github.com",
            "name": "gfargo-horizon-agent[bot]",
            "username": "gfargo-horizon-agent[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "b0af5d33eb43b4dada21899eb0a03639a0d60bab",
          "message": "fix(scopes): continue parent commit clock for all atoms inside withRemoteTracking (#112)\n\nOnly commitAll pulled dates from the parent's clock; commit/emptyCommit/\nbulkCommits/etc. keyed off the clone's own path, restarting the\ndeterministic clock at the 2020-01-01 epoch and letting upstream commits\ntie or overlap with the parent's dates. Seed the clone's clock from the\nparent's position at scope-entry and propagate it back on exit, so every\natom used inside the scope continues one deterministic sequence.\n\nCo-authored-by: gfargo-horizon-agent[bot] <294710345+gfargo-horizon-agent[bot]@users.noreply.github.com>",
          "timestamp": "2026-07-18T15:20:35Z",
          "tree_id": "7d4deb759f89ad7852c8462573de8ee72283fdd3",
          "url": "https://github.com/gfargo/git-scenarios/commit/b0af5d33eb43b4dada21899eb0a03639a0d60bab"
        },
        "date": 1784388124346,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "empty-repo",
            "value": 168.58,
            "unit": "ms"
          },
          {
            "name": "dirty-many-files",
            "value": 944.11,
            "unit": "ms"
          },
          {
            "name": "large-repo",
            "value": 7221.14,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "294710345+gfargo-horizon-agent[bot]@users.noreply.github.com",
            "name": "gfargo-horizon-agent[bot]",
            "username": "gfargo-horizon-agent[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "174c271794f8a98377592ba1c2df073985bd722c",
          "message": "fix: prevent temp repo leaks when scenario setup throws (#110)\n\nplaywright/vitest/cypress adapters and the CLI create command each\ncreated a temp git repo, then ran (throwable) scenario setup before\ncleanup was wired up or the repo was registered for cleanup. If setup\nthrew, the temp dir under /tmp/git-scenarios-* was orphaned.\n\nWrap createTempGitRepo() + setup/remote/extraSteps in try/catch so a\nthrow triggers cleanup before rethrowing, and add cleanup calls to the\nthree early-return failure branches in the CLI's create command.\n\nCo-authored-by: gfargo-horizon-agent[bot] <294710345+gfargo-horizon-agent[bot]@users.noreply.github.com>",
          "timestamp": "2026-07-18T16:28:11Z",
          "tree_id": "bfaeb9809f895081a96c7bc7941094cbc78efbea",
          "url": "https://github.com/gfargo/git-scenarios/commit/174c271794f8a98377592ba1c2df073985bd722c"
        },
        "date": 1784392179982,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "empty-repo",
            "value": 172.46,
            "unit": "ms"
          },
          {
            "name": "dirty-many-files",
            "value": 951.23,
            "unit": "ms"
          },
          {
            "name": "large-repo",
            "value": 7317.9,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "294710345+gfargo-horizon-agent[bot]@users.noreply.github.com",
            "name": "gfargo-horizon-agent[bot]",
            "username": "gfargo-horizon-agent[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "a7fc4cecb02871330d468e1b37ea9769e9811413",
          "message": "fix(atoms): pin tagger date on annotated tags for replay determinism (#113)\n\nAnnotated tags were the one commit-like git object not pinned to the\nshared commit clock, so `git tag -a` embedded the real wall-clock time\nand produced a different tag object SHA on every replay. Pin\nGIT_COMMITTER_DATE (merged, not replaced, so a withAuthor scope's\nidentity survives) from the commit clock, with an optional `date`\noverride for parity with the other date-pinning atoms.\n\nCo-authored-by: gfargo-horizon-agent[bot] <294710345+gfargo-horizon-agent[bot]@users.noreply.github.com>",
          "timestamp": "2026-07-18T16:28:23Z",
          "tree_id": "a963831db55e3bbe967875fd619639b3d43c0b0e",
          "url": "https://github.com/gfargo/git-scenarios/commit/a7fc4cecb02871330d468e1b37ea9769e9811413"
        },
        "date": 1784392193540,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "empty-repo",
            "value": 169.56,
            "unit": "ms"
          },
          {
            "name": "dirty-many-files",
            "value": 947.7,
            "unit": "ms"
          },
          {
            "name": "large-repo",
            "value": 7270.74,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "294710345+gfargo-horizon-agent[bot]@users.noreply.github.com",
            "name": "gfargo-horizon-agent[bot]",
            "username": "gfargo-horizon-agent[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "b77f912b79ce9a50b16d0095ac79b47380de941d",
          "message": "fix(scenarioCache): never serve stale templates for custom scenarios (#114)\n\nThe on-disk cache keyed every scenario by `${name}@${LIBRARY_VERSION}`,\nwhich is safe for built-ins (setup only changes on a version bump) but\nunsafe for consumer-registered custom scenarios, whose setup can change\nwithout any package version change. Custom scenarios are now identified\nby reference identity against the built-in registry and are only cached\nwhen they declare an explicit `version`; otherwise they're always\ncold-replayed so a stale template can never be served.\n\nCo-authored-by: gfargo-horizon-agent[bot] <294710345+gfargo-horizon-agent[bot]@users.noreply.github.com>",
          "timestamp": "2026-07-18T16:28:35Z",
          "tree_id": "c8027dabeb3b83e3d166bd0a4aad852a0c0ca168",
          "url": "https://github.com/gfargo/git-scenarios/commit/b77f912b79ce9a50b16d0095ac79b47380de941d"
        },
        "date": 1784392211751,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "empty-repo",
            "value": 169.8,
            "unit": "ms"
          },
          {
            "name": "dirty-many-files",
            "value": 947.68,
            "unit": "ms"
          },
          {
            "name": "large-repo",
            "value": 7388.04,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "GhFargo@gmail.com",
            "name": "Griffen Fargo",
            "username": "gfargo"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "ef565fabedae80e3afd65390bff527aeb78bc1cc",
          "message": "Merge pull request #115 from gfargo/release-please--branches--main--components--git-scenarios\n\nchore(main): release 1.3.3",
          "timestamp": "2026-07-18T12:29:52-04:00",
          "tree_id": "94fcc8bc5668428f00bf0aafc877812e92de6583",
          "url": "https://github.com/gfargo/git-scenarios/commit/ef565fabedae80e3afd65390bff527aeb78bc1cc"
        },
        "date": 1784392282792,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "empty-repo",
            "value": 171.17,
            "unit": "ms"
          },
          {
            "name": "dirty-many-files",
            "value": 958.68,
            "unit": "ms"
          },
          {
            "name": "large-repo",
            "value": 7480.2,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "GhFargo@gmail.com",
            "name": "Griffen Fargo",
            "username": "gfargo"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "7bf7374d93f0fd38b15254102ff1e8740a31d852",
          "message": "Merge pull request #118 from gfargo/docs/scenario-contribution-template\n\ndocs: add new-scenario contribution template & checklist",
          "timestamp": "2026-07-21T17:45:51-04:00",
          "tree_id": "3b39e5b9b6a022e8de635ad0ba78d9f0f496042a",
          "url": "https://github.com/gfargo/git-scenarios/commit/7bf7374d93f0fd38b15254102ff1e8740a31d852"
        },
        "date": 1784670441337,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "empty-repo",
            "value": 167.05,
            "unit": "ms"
          },
          {
            "name": "dirty-many-files",
            "value": 947.86,
            "unit": "ms"
          },
          {
            "name": "large-repo",
            "value": 7179.29,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "GhFargo@gmail.com",
            "name": "Griffen Fargo",
            "username": "gfargo"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "86acd88949b607f1faf2ec85d9545019042f4cea",
          "message": "Merge pull request #116 from gfargo/feat/executable-contracts\n\nfeat: add verifyContracts() for executable scenario contracts",
          "timestamp": "2026-07-21T21:17:48-04:00",
          "tree_id": "77731c31946d06cb2f26b757a842120839d27e95",
          "url": "https://github.com/gfargo/git-scenarios/commit/86acd88949b607f1faf2ec85d9545019042f4cea"
        },
        "date": 1784683159303,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "empty-repo",
            "value": 167.72,
            "unit": "ms"
          },
          {
            "name": "dirty-many-files",
            "value": 942.37,
            "unit": "ms"
          },
          {
            "name": "large-repo",
            "value": 7172.28,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "GhFargo@gmail.com",
            "name": "Griffen Fargo",
            "username": "gfargo"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "d898cf6a133b118b59a647372d755a3ae2b1be55",
          "message": "Merge pull request #121 from gfargo/chore/close-completed-issues\n\nchore: close issues for already-implemented features",
          "timestamp": "2026-07-23T00:10:11-04:00",
          "tree_id": "77731c31946d06cb2f26b757a842120839d27e95",
          "url": "https://github.com/gfargo/git-scenarios/commit/d898cf6a133b118b59a647372d755a3ae2b1be55"
        },
        "date": 1784779900262,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "empty-repo",
            "value": 167.05,
            "unit": "ms"
          },
          {
            "name": "dirty-many-files",
            "value": 934.12,
            "unit": "ms"
          },
          {
            "name": "large-repo",
            "value": 7116.21,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "GhFargo@gmail.com",
            "name": "Griffen Fargo",
            "username": "gfargo"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "dff64eccd26abf6363834d8fb6ad7781f406c2d6",
          "message": "Merge pull request #117 from gfargo/feat/vitest-test-extend-fixture\n\nfeat(vitest): add scenarioTest() for test.extend fixture API",
          "timestamp": "2026-07-23T20:45:45-04:00",
          "tree_id": "385f72c1a820c781b024a4f30de9768e9ac91ba1",
          "url": "https://github.com/gfargo/git-scenarios/commit/dff64eccd26abf6363834d8fb6ad7781f406c2d6"
        },
        "date": 1784854032633,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "empty-repo",
            "value": 167.66,
            "unit": "ms"
          },
          {
            "name": "dirty-many-files",
            "value": 935.83,
            "unit": "ms"
          },
          {
            "name": "large-repo",
            "value": 7113.21,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "GhFargo@gmail.com",
            "name": "Griffen Fargo",
            "username": "gfargo"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "f245e0750813b23e7ba544d87c97e5ee8f49f428",
          "message": "Merge pull request #120 from gfargo/feat/parallel-materialization\n\nfeat: add spinUpAll() for parallel scenario materialization",
          "timestamp": "2026-07-23T20:46:31-04:00",
          "tree_id": "79b92b65bb3cefe20834fe51efd57b7e76053643",
          "url": "https://github.com/gfargo/git-scenarios/commit/f245e0750813b23e7ba544d87c97e5ee8f49f428"
        },
        "date": 1784854078033,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "empty-repo",
            "value": 171.73,
            "unit": "ms"
          },
          {
            "name": "dirty-many-files",
            "value": 944.77,
            "unit": "ms"
          },
          {
            "name": "large-repo",
            "value": 7373.27,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "GhFargo@gmail.com",
            "name": "Griffen Fargo",
            "username": "gfargo"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "f8f6f53a8807efc03b44b2c070d5c8aa78c8edbc",
          "message": "Merge pull request #122 from gfargo/docs/readme-new-apis\n\ndocs: add README sections for new APIs (verifyContracts, spinUpAll, scenarioTest)",
          "timestamp": "2026-07-23T20:46:48-04:00",
          "tree_id": "e7b9d9cba9d347bb244b967f7de7cc40e7b4b3d8",
          "url": "https://github.com/gfargo/git-scenarios/commit/f8f6f53a8807efc03b44b2c070d5c8aa78c8edbc"
        },
        "date": 1784854098390,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "empty-repo",
            "value": 168.42,
            "unit": "ms"
          },
          {
            "name": "dirty-many-files",
            "value": 940.89,
            "unit": "ms"
          },
          {
            "name": "large-repo",
            "value": 7200.94,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "GhFargo@gmail.com",
            "name": "Griffen Fargo",
            "username": "gfargo"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "6c7948b7cab4870747d333781c69b42c8a6bc462",
          "message": "Merge pull request #126 from gfargo/fix/flaky-temp-dir-leak-test\n\nfix: prevent temp repo leaks in core API + fix flaky e2e test",
          "timestamp": "2026-07-23T22:41:48-04:00",
          "tree_id": "6b0d244f810d08540509963eabbfa16c04bc1924",
          "url": "https://github.com/gfargo/git-scenarios/commit/6c7948b7cab4870747d333781c69b42c8a6bc462"
        },
        "date": 1784860992741,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "empty-repo",
            "value": 170.13,
            "unit": "ms"
          },
          {
            "name": "dirty-many-files",
            "value": 943.33,
            "unit": "ms"
          },
          {
            "name": "large-repo",
            "value": 7284.73,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "GhFargo@gmail.com",
            "name": "Griffen Fargo",
            "username": "gfargo"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "4b07bc26614b17d60c7ffb9cd1096358d232ee4d",
          "message": "Merge pull request #125 from gfargo/feat/cli-init-command\n\nfeat(cli): add `git-scenarios init` command",
          "timestamp": "2026-07-23T22:42:41-04:00",
          "tree_id": "bb95b85c660be798a87fea1f78a5c5fe765e2287",
          "url": "https://github.com/gfargo/git-scenarios/commit/4b07bc26614b17d60c7ffb9cd1096358d232ee4d"
        },
        "date": 1784861046946,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "empty-repo",
            "value": 167.98,
            "unit": "ms"
          },
          {
            "name": "dirty-many-files",
            "value": 939.61,
            "unit": "ms"
          },
          {
            "name": "large-repo",
            "value": 7245.61,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "GhFargo@gmail.com",
            "name": "Griffen Fargo",
            "username": "gfargo"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "c58a4c90be8dcc76c9e600e338174db06e6679fb",
          "message": "Merge pull request #124 from gfargo/feat/new-scenarios-sparse-multiremote\n\nfeat(scenarios): add sparse-checkout-monorepo and multi-remote-fetch-conflict",
          "timestamp": "2026-07-24T00:18:58-04:00",
          "tree_id": "974780ed2f57865d1167e853b6b778dfed10d7a2",
          "url": "https://github.com/gfargo/git-scenarios/commit/c58a4c90be8dcc76c9e600e338174db06e6679fb"
        },
        "date": 1784866826751,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "empty-repo",
            "value": 170.37,
            "unit": "ms"
          },
          {
            "name": "dirty-many-files",
            "value": 948.33,
            "unit": "ms"
          },
          {
            "name": "large-repo",
            "value": 7408.7,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "GhFargo@gmail.com",
            "name": "Griffen Fargo",
            "username": "gfargo"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "9be50e0e7044ebb5a8d68a0e191d8e76d8ba65c8",
          "message": "Merge pull request #123 from gfargo/feat/benchmark-spinup-all\n\nperf: add spinUpAll serial vs parallel benchmark",
          "timestamp": "2026-07-24T12:58:51-04:00",
          "tree_id": "75d751ca8f3a25f06f0fe7a872eb1c5f451da70e",
          "url": "https://github.com/gfargo/git-scenarios/commit/9be50e0e7044ebb5a8d68a0e191d8e76d8ba65c8"
        },
        "date": 1784912436133,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "empty-repo",
            "value": 167.17,
            "unit": "ms"
          },
          {
            "name": "dirty-many-files",
            "value": 935.35,
            "unit": "ms"
          },
          {
            "name": "large-repo",
            "value": 7225.25,
            "unit": "ms"
          },
          {
            "name": "spinUpAll-serial-8",
            "value": 3235.77,
            "unit": "ms"
          },
          {
            "name": "spinUpAll-parallel-8",
            "value": 1100.31,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "GhFargo@gmail.com",
            "name": "Griffen Fargo",
            "username": "gfargo"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "41ea95642b109ad98e1e910bffcd1ecc17e18b5e",
          "message": "Merge pull request #127 from gfargo/fix/env-merge-root-cause\n\nfix(atoms): merge git environment instead of replacing it",
          "timestamp": "2026-07-25T03:39:45-04:00",
          "tree_id": "4ceadff76d95f3ded37b8b966fece8b65b605fe6",
          "url": "https://github.com/gfargo/git-scenarios/commit/41ea95642b109ad98e1e910bffcd1ecc17e18b5e"
        },
        "date": 1784965285634,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "empty-repo",
            "value": 168.37,
            "unit": "ms"
          },
          {
            "name": "dirty-many-files",
            "value": 944.13,
            "unit": "ms"
          },
          {
            "name": "large-repo",
            "value": 7276.69,
            "unit": "ms"
          },
          {
            "name": "spinUpAll-serial-8",
            "value": 3259.42,
            "unit": "ms"
          },
          {
            "name": "spinUpAll-parallel-8",
            "value": 1131.94,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "294710345+gfargo-horizon-agent[bot]@users.noreply.github.com",
            "name": "gfargo-horizon-agent[bot]",
            "username": "gfargo-horizon-agent[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "f2ac185366a525bb493adf51367dbe570b98c303",
          "message": "fix(atoms): restore detached HEAD in onBranch (#136)\n\nstatus.current returns \"HEAD\" (not null) when detached, so the\nrestore step was matching name !== \"HEAD\" and leaving the repo\nchecked out on the target branch instead of back on the original\ndetached commit. Capture the commit sha via status.detached and\nre-detach onto it in the finally block.\n\nCo-authored-by: gfargo-horizon-agent[bot] <294710345+gfargo-horizon-agent[bot]@users.noreply.github.com>",
          "timestamp": "2026-08-01T23:56:37Z",
          "tree_id": "4a51af04e48a463f5316d5184658eb0b63be063d",
          "url": "https://github.com/gfargo/git-scenarios/commit/f2ac185366a525bb493adf51367dbe570b98c303"
        },
        "date": 1785628703398,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "empty-repo",
            "value": 166.49,
            "unit": "ms"
          },
          {
            "name": "dirty-many-files",
            "value": 939.43,
            "unit": "ms"
          },
          {
            "name": "large-repo",
            "value": 7433.5,
            "unit": "ms"
          },
          {
            "name": "spinUpAll-serial-8",
            "value": 3348.62,
            "unit": "ms"
          },
          {
            "name": "spinUpAll-parallel-8",
            "value": 1144.59,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "294710345+gfargo-horizon-agent[bot]@users.noreply.github.com",
            "name": "gfargo-horizon-agent[bot]",
            "username": "gfargo-horizon-agent[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "2363e14512edc81cfe56b14976f7841f6a947bfb",
          "message": "fix(atoms): make commit() throw when nothing is staged (#135)\n\nPreviously commit() ran `git commit` directly through simple-git's\n.raw(), which resolves (rather than rejects) when there's nothing to\ncommit — producing no commit and no error. commit() now calls a new\nrequireStaged() precondition first, so it fails loudly with an\nInvalidArgumentError. emptyCommit() is unaffected and remains the way\nto make an intentional empty commit.\n\nCo-authored-by: gfargo-horizon-agent[bot] <294710345+gfargo-horizon-agent[bot]@users.noreply.github.com>",
          "timestamp": "2026-08-01T23:59:52Z",
          "tree_id": "dbf0289d9e469e3ef622dcd87455b746ff169bd5",
          "url": "https://github.com/gfargo/git-scenarios/commit/2363e14512edc81cfe56b14976f7841f6a947bfb"
        },
        "date": 1785628893554,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "empty-repo",
            "value": 168.02,
            "unit": "ms"
          },
          {
            "name": "dirty-many-files",
            "value": 951.56,
            "unit": "ms"
          },
          {
            "name": "large-repo",
            "value": 7432.67,
            "unit": "ms"
          },
          {
            "name": "spinUpAll-serial-8",
            "value": 3329.44,
            "unit": "ms"
          },
          {
            "name": "spinUpAll-parallel-8",
            "value": 1148.33,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "294710345+gfargo-horizon-agent[bot]@users.noreply.github.com",
            "name": "gfargo-horizon-agent[bot]",
            "username": "gfargo-horizon-agent[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "3ab0ac483858130c37cb1b9ec13d1450467c1f53",
          "message": "fix(assert): inSyncWithUpstream fails when no upstream configured (#134)\n\n* fix(assert): inSyncWithUpstream fails when no upstream is configured\n\nPreviously, inSyncWithUpstream() would pass silently on a branch\nwith no upstream configured, because both ahead and behind default\nto 0 when git status --porcelain=v1 -b reports no '...' segment.\n\nRoot cause: StatusSnapshot had no way to distinguish 'synced at 0'\nfrom 'no upstream at all'.\n\nFix:\n- Add upstream: string | null to StatusSnapshot (null = no upstream)\n- Parse the upstream ref from the '## branch...upstream' porcelain\n  header in parseStatus()\n- Add a guard in inSyncWithUpstream() that throws RepoAssertionError\n  with a clear message when upstream is null\n- Regenerate etc/index.api.md with the new field\n- Add tests covering: null upstream on a no-remote repo, null for\n  feature-pr-ready, non-null for branch-tracking-upstream; and\n  assert/matcher tests for the pass/fail cases\n\nPotential follow-up: ahead(0)/behind(0) still pass on no-upstream\nbranches (they only check the count, not tracking presence). Out of\nscope for this item.\n\n* fix(assert): address review feedback on inSyncWithUpstream no-upstream tests\n\nAssert on the matcher's result shape directly instead of relying on\nJest's `.not` inversion, which only passes because evaluate() catches\nRepoAssertionError and converts it to `{ pass: false }` — a non-obvious\nside effect that wouldn't surface if that plumbing ever changed.\n\nAlso update the stale ahead/behind JSDoc, which still said \"0 when no\nupstream\" even though `upstream: null` is now the authoritative signal.\n\n---------\n\nCo-authored-by: gfargo-horizon-agent[bot] <294710345+gfargo-horizon-agent[bot]@users.noreply.github.com>",
          "timestamp": "2026-08-02T01:59:19Z",
          "tree_id": "d97e1cfd216aa440524f2481b9384d002d26ca2a",
          "url": "https://github.com/gfargo/git-scenarios/commit/3ab0ac483858130c37cb1b9ec13d1450467c1f53"
        },
        "date": 1785636066976,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "empty-repo",
            "value": 169.74,
            "unit": "ms"
          },
          {
            "name": "dirty-many-files",
            "value": 959.43,
            "unit": "ms"
          },
          {
            "name": "large-repo",
            "value": 7543.1,
            "unit": "ms"
          },
          {
            "name": "spinUpAll-serial-8",
            "value": 3363.76,
            "unit": "ms"
          },
          {
            "name": "spinUpAll-parallel-8",
            "value": 1170.45,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "294710345+gfargo-horizon-agent[bot]@users.noreply.github.com",
            "name": "gfargo-horizon-agent[bot]",
            "username": "gfargo-horizon-agent[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "3949c2424a18ae53d181148624bd8d7056cd54b0",
          "message": "fix(atoms): make stashChanges throw instead of silently no-op (#137)\n\ngit stash push is a silent no-op when there's nothing to stash (e.g.\nuntracked-only changes without -u), and simple-git doesn't surface\nthat as an error. stashChanges now compares the stash count before\nand after and throws with an actionable message. Also fixes the\ndocstring example, which hit this exact case.\n\nCo-authored-by: gfargo-horizon-agent[bot] <294710345+gfargo-horizon-agent[bot]@users.noreply.github.com>",
          "timestamp": "2026-08-02T02:10:29Z",
          "tree_id": "3ee8ffe50d98460afa2887e8c06431319dc0a599",
          "url": "https://github.com/gfargo/git-scenarios/commit/3949c2424a18ae53d181148624bd8d7056cd54b0"
        },
        "date": 1785636736679,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "empty-repo",
            "value": 166.81,
            "unit": "ms"
          },
          {
            "name": "dirty-many-files",
            "value": 945.09,
            "unit": "ms"
          },
          {
            "name": "large-repo",
            "value": 7527.92,
            "unit": "ms"
          },
          {
            "name": "spinUpAll-serial-8",
            "value": 3435.48,
            "unit": "ms"
          },
          {
            "name": "spinUpAll-parallel-8",
            "value": 1245.73,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "294710345+gfargo-horizon-agent[bot]@users.noreply.github.com",
            "name": "gfargo-horizon-agent[bot]",
            "username": "gfargo-horizon-agent[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "16ed00611bff12acdd4870fd12b2c1ed9451c413",
          "message": "fix(cli): replace spawnSync('mv') with cross-platform fs move for create --path (#138)\n\n* fix(cli): replace spawnSync('mv') with cross-platform fs move for create --path\n\ngit-scenarios create --path <dir> shelled out to the POSIX mv binary, which\ndoesn't exist on Windows. Move via fs.renameSync, falling back to cpSync +\nrmSync on EXDEV (cross-device rename, e.g. temp dir and target on different\nvolumes on CI/Windows).\n\n* fix(cli): document and surface moveDir's non-nesting semantics\n\nrenameSync doesn't nest into a pre-existing target directory the way\nGNU mv does — it replaces an empty dir or throws ENOTEMPTY/EEXIST for\na non-empty one. Document that this is intentional (it matches the\n--path contract of materializing the scenario at <dir> rather than\ninside it), surface a clear error message instead of a generic\n\"Failed to move\" when the target isn't empty, and add a regression\ntest plus a README note.\n\n---------\n\nCo-authored-by: gfargo-horizon-agent[bot] <294710345+gfargo-horizon-agent[bot]@users.noreply.github.com>",
          "timestamp": "2026-08-02T04:39:21Z",
          "tree_id": "8a1a6801ad820a1c01e7ff1a47792deca7da9baf",
          "url": "https://github.com/gfargo/git-scenarios/commit/16ed00611bff12acdd4870fd12b2c1ed9451c413"
        },
        "date": 1785645676552,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "empty-repo",
            "value": 169.19,
            "unit": "ms"
          },
          {
            "name": "dirty-many-files",
            "value": 959.17,
            "unit": "ms"
          },
          {
            "name": "large-repo",
            "value": 7551.53,
            "unit": "ms"
          },
          {
            "name": "spinUpAll-serial-8",
            "value": 3422.06,
            "unit": "ms"
          },
          {
            "name": "spinUpAll-parallel-8",
            "value": 1248.03,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "294710345+gfargo-horizon-agent[bot]@users.noreply.github.com",
            "name": "gfargo-horizon-agent[bot]",
            "username": "gfargo-horizon-agent[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "06e8022cde8f94f64be70c4dbd77889e691e0986",
          "message": "fix(atoms): resolve git-dir paths via rev-parse instead of hardcoded .git (#140)\n\n* fix(atoms): resolve git-dir paths via rev-parse instead of hardcoded .git\n\ninstallHook, removeHook, shallowAt, and unshallow joined `.git` onto\nrepo.path directly, which breaks in a linked worktree where `.git` is\na file (gitdir pointer) rather than a directory. Route resolution\nthrough `git rev-parse --git-path` instead, which correctly targets\nthe common dir for shared files and the per-worktree dir otherwise.\nAlso drops the equivalent hardcoded fallback in verifyContracts.ts.\n\n* fix(atoms): route startInteractiveRebase's git-dir check through gitDirPath\n\nstartInteractiveRebase still checked existsSync(join(repo.path, '.git',\n'rebase-merge')) after the rest of the atoms were migrated to\ngitDirPath()/git rev-parse --git-path. On a linked worktree, .git is a\nfile, so this check was always false and the atom threw its \"did not\npause at the edit step\" error even when the rebase paused correctly.\nAdds a regression test on the worktree fixture asserting the rebase\nactually pauses.\n\n---------\n\nCo-authored-by: gfargo-horizon-agent[bot] <294710345+gfargo-horizon-agent[bot]@users.noreply.github.com>",
          "timestamp": "2026-08-02T14:55:26Z",
          "tree_id": "13e2b11d102a0e4015bde4cce1ec5df9c3446a79",
          "url": "https://github.com/gfargo/git-scenarios/commit/06e8022cde8f94f64be70c4dbd77889e691e0986"
        },
        "date": 1785682632905,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "empty-repo",
            "value": 168.27,
            "unit": "ms"
          },
          {
            "name": "dirty-many-files",
            "value": 961.39,
            "unit": "ms"
          },
          {
            "name": "large-repo",
            "value": 7510.81,
            "unit": "ms"
          },
          {
            "name": "spinUpAll-serial-8",
            "value": 3457.74,
            "unit": "ms"
          },
          {
            "name": "spinUpAll-parallel-8",
            "value": 1255.21,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "GhFargo@gmail.com",
            "name": "Griffen Fargo",
            "username": "gfargo"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "ddcc0d812f12e78653a5453c416c85ea464b8a72",
          "message": "Merge pull request #141 from gfargo/agent/site-i18n-review-44a206\n\nwww: add sitemap, Starlight i18n scaffold, CJK font fallback",
          "timestamp": "2026-08-10T19:17:22-04:00",
          "tree_id": "656d46ffba8dc780bb018ff8c1b07a30ffee5b23",
          "url": "https://github.com/gfargo/git-scenarios/commit/ddcc0d812f12e78653a5453c416c85ea464b8a72"
        },
        "date": 1786403948787,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "empty-repo",
            "value": 169.74,
            "unit": "ms"
          },
          {
            "name": "dirty-many-files",
            "value": 953.21,
            "unit": "ms"
          },
          {
            "name": "large-repo",
            "value": 7424.12,
            "unit": "ms"
          },
          {
            "name": "spinUpAll-serial-8",
            "value": 3410.01,
            "unit": "ms"
          },
          {
            "name": "spinUpAll-parallel-8",
            "value": 1237.97,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "GhFargo@gmail.com",
            "name": "Griffen Fargo",
            "username": "gfargo"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "87b2468170590d56d533a8311d92ef942153bd1d",
          "message": "Merge pull request #142 from gfargo/feat/www-i18n-string-extraction\n\nwww: extract hardcoded UI strings into i18n translation dictionary",
          "timestamp": "2026-08-10T19:51:35-04:00",
          "tree_id": "af1439158f81cdf4b6495643d27deaf72ac83e5f",
          "url": "https://github.com/gfargo/git-scenarios/commit/87b2468170590d56d533a8311d92ef942153bd1d"
        },
        "date": 1786405996173,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "empty-repo",
            "value": 168.18,
            "unit": "ms"
          },
          {
            "name": "dirty-many-files",
            "value": 950.07,
            "unit": "ms"
          },
          {
            "name": "large-repo",
            "value": 7340.41,
            "unit": "ms"
          },
          {
            "name": "spinUpAll-serial-8",
            "value": 3386.69,
            "unit": "ms"
          },
          {
            "name": "spinUpAll-parallel-8",
            "value": 1217.8,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "GhFargo@gmail.com",
            "name": "Griffen Fargo",
            "username": "gfargo"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "53de36fbc9d595a7c6e366d1ff81a6cd612261a1",
          "message": "Merge pull request #139 from gfargo/agent/git-scenarios-ci-benchmark-pr-permissions\n\nfix(ci): grant pull-requests: write to the benchmark job",
          "timestamp": "2026-08-10T20:08:32-04:00",
          "tree_id": "dd5ec915312a5da037b333ad3b877c8f4eedfe90",
          "url": "https://github.com/gfargo/git-scenarios/commit/53de36fbc9d595a7c6e366d1ff81a6cd612261a1"
        },
        "date": 1786407022963,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "empty-repo",
            "value": 170.55,
            "unit": "ms"
          },
          {
            "name": "dirty-many-files",
            "value": 957.36,
            "unit": "ms"
          },
          {
            "name": "large-repo",
            "value": 7432.79,
            "unit": "ms"
          },
          {
            "name": "spinUpAll-serial-8",
            "value": 3356.84,
            "unit": "ms"
          },
          {
            "name": "spinUpAll-parallel-8",
            "value": 1217.96,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "GhFargo@gmail.com",
            "name": "Griffen Fargo",
            "username": "gfargo"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "df79de8086d65f57f57e8a440fe27545348b4248",
          "message": "Merge pull request #119 from gfargo/release-please--branches--main--components--git-scenarios\n\nchore(main): release 1.4.0",
          "timestamp": "2026-08-10T20:09:04-04:00",
          "tree_id": "bf8cc409871b5deb7d7f63627930503bd853e4ab",
          "url": "https://github.com/gfargo/git-scenarios/commit/df79de8086d65f57f57e8a440fe27545348b4248"
        },
        "date": 1786407047500,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "empty-repo",
            "value": 165.25,
            "unit": "ms"
          },
          {
            "name": "dirty-many-files",
            "value": 941.06,
            "unit": "ms"
          },
          {
            "name": "large-repo",
            "value": 7240.27,
            "unit": "ms"
          },
          {
            "name": "spinUpAll-serial-8",
            "value": 3268.55,
            "unit": "ms"
          },
          {
            "name": "spinUpAll-parallel-8",
            "value": 1180.07,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "GhFargo@gmail.com",
            "name": "Griffen Fargo",
            "username": "gfargo"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "bf73dfae80add033ef0afebe05edfe81b7206003",
          "message": "Merge pull request #143 from gfargo/fix/www-zh-cn-translation-review\n\nwww: fix zh-CN translation errors from linguistic review",
          "timestamp": "2026-08-10T20:22:44-04:00",
          "tree_id": "49c097fd18f4632e66d5a7286f89d4075972e7fc",
          "url": "https://github.com/gfargo/git-scenarios/commit/bf73dfae80add033ef0afebe05edfe81b7206003"
        },
        "date": 1786407868753,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "empty-repo",
            "value": 162.03,
            "unit": "ms"
          },
          {
            "name": "dirty-many-files",
            "value": 911.96,
            "unit": "ms"
          },
          {
            "name": "large-repo",
            "value": 6928.88,
            "unit": "ms"
          },
          {
            "name": "spinUpAll-serial-8",
            "value": 3183.72,
            "unit": "ms"
          },
          {
            "name": "spinUpAll-parallel-8",
            "value": 1136.13,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "GhFargo@gmail.com",
            "name": "Griffen Fargo",
            "username": "gfargo"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "f2b2cc0e602d38b2121afd8323c5b42a289b04f4",
          "message": "Merge pull request #144 from gfargo/release-please--branches--main--components--git-scenarios\n\nchore(main): release 1.4.1",
          "timestamp": "2026-08-11T08:45:51-04:00",
          "tree_id": "259d0b6fe14adb591c51d5b7a6300a4064bab62c",
          "url": "https://github.com/gfargo/git-scenarios/commit/f2b2cc0e602d38b2121afd8323c5b42a289b04f4"
        },
        "date": 1786452459289,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "empty-repo",
            "value": 169.62,
            "unit": "ms"
          },
          {
            "name": "dirty-many-files",
            "value": 957.98,
            "unit": "ms"
          },
          {
            "name": "large-repo",
            "value": 7483.99,
            "unit": "ms"
          },
          {
            "name": "spinUpAll-serial-8",
            "value": 3412.89,
            "unit": "ms"
          },
          {
            "name": "spinUpAll-parallel-8",
            "value": 1239.08,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "GhFargo@gmail.com",
            "name": "Griffen Fargo",
            "username": "gfargo"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "94697b75a489c256751658bf497963c34d649036",
          "message": "Merge pull request #145 from gfargo/chore/www-cleanup-and-changelog\n\nwww: remove Starlight attribution, update stale changelog page",
          "timestamp": "2026-08-15T09:11:09-04:00",
          "tree_id": "b17aa08426c68b5f192099b785617ecaf2d0e23a",
          "url": "https://github.com/gfargo/git-scenarios/commit/94697b75a489c256751658bf497963c34d649036"
        },
        "date": 1786799573369,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "empty-repo",
            "value": 165.01,
            "unit": "ms"
          },
          {
            "name": "dirty-many-files",
            "value": 942.5,
            "unit": "ms"
          },
          {
            "name": "large-repo",
            "value": 7251.12,
            "unit": "ms"
          },
          {
            "name": "spinUpAll-serial-8",
            "value": 3348.82,
            "unit": "ms"
          },
          {
            "name": "spinUpAll-parallel-8",
            "value": 1207.28,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "GhFargo@gmail.com",
            "name": "Griffen Fargo",
            "username": "gfargo"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "0d9e8ba51f8257c2f59eb301f2cd9fbd91fc9d34",
          "message": "feat(atoms): support simple-git 4 (#147)\n\nsimple-git 4 added an environment guard: ambient GIT_* variables are\nstripped from every git child, and an explicit .env({...}) that names one\nthrows unless it is listed in the allowEnvironment option. gitAt() pins\ndates and scope identity through .env() and forwards the contributor's own\nenvironment, so on v4 every commit atom failed (683 of 1221 tests).\n\ngitAt() now passes allowEnvironment computed from the GIT_* names it hands\nto git. simple-git 3 ignores the option, so one code path serves both\nmajors; a local options type keeps it compiling against both sets of\ntypings. VISUAL joins EDITOR and PAGER in the stripped set so a\ncontributor's $VISUAL cannot change what a fixture builds.\n\nThe peer range widens to ^3.0.0 || ^4.0.0, CI gains a job that runs the\nbuild and suite against simple-git 4, and CONTRIBUTING explains how to\ntest both majors.\n\nCloses #146",
          "timestamp": "2026-10-28T20:10:25-04:00",
          "tree_id": "36fa2338571bfcf70c3ad416c0f392840cc71b5d",
          "url": "https://github.com/gfargo/git-scenarios/commit/0d9e8ba51f8257c2f59eb301f2cd9fbd91fc9d34"
        },
        "date": 1793232728132,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "empty-repo",
            "value": 171.8,
            "unit": "ms"
          },
          {
            "name": "dirty-many-files",
            "value": 950.65,
            "unit": "ms"
          },
          {
            "name": "large-repo",
            "value": 7545.14,
            "unit": "ms"
          },
          {
            "name": "spinUpAll-serial-8",
            "value": 3445.31,
            "unit": "ms"
          },
          {
            "name": "spinUpAll-parallel-8",
            "value": 1236.57,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "41898282+github-actions[bot]@users.noreply.github.com",
            "name": "github-actions[bot]",
            "username": "github-actions[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "d8bbd5f7552eb12175276499729061eb7d918ad8",
          "message": "chore(main): release 1.5.0 (#148)\n\nCo-authored-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>",
          "timestamp": "2026-10-28T20:51:18-04:00",
          "tree_id": "84a7805a1767a05ed9e4c29f4526f113359e1b65",
          "url": "https://github.com/gfargo/git-scenarios/commit/d8bbd5f7552eb12175276499729061eb7d918ad8"
        },
        "date": 1793235184544,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "empty-repo",
            "value": 171.59,
            "unit": "ms"
          },
          {
            "name": "dirty-many-files",
            "value": 968.04,
            "unit": "ms"
          },
          {
            "name": "large-repo",
            "value": 7593.57,
            "unit": "ms"
          },
          {
            "name": "spinUpAll-serial-8",
            "value": 3468.53,
            "unit": "ms"
          },
          {
            "name": "spinUpAll-parallel-8",
            "value": 1269.2,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "GhFargo@gmail.com",
            "name": "Griffen Fargo",
            "username": "gfargo"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "a477173ae9be04e64430613bfe60ae3fa57c79b2",
          "message": "ci: publish to npm with Trusted Publishing instead of an NPM_TOKEN (#149)",
          "timestamp": "2026-10-30T11:55:06-04:00",
          "tree_id": "f3c596cf74c5f719dbca1c9d9b4256f328cd8754",
          "url": "https://github.com/gfargo/git-scenarios/commit/a477173ae9be04e64430613bfe60ae3fa57c79b2"
        },
        "date": 1793375815663,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "empty-repo",
            "value": 167.19,
            "unit": "ms"
          },
          {
            "name": "dirty-many-files",
            "value": 940.93,
            "unit": "ms"
          },
          {
            "name": "large-repo",
            "value": 7553.53,
            "unit": "ms"
          },
          {
            "name": "spinUpAll-serial-8",
            "value": 3416.07,
            "unit": "ms"
          },
          {
            "name": "spinUpAll-parallel-8",
            "value": 1201.09,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "GhFargo@gmail.com",
            "name": "Griffen Fargo",
            "username": "gfargo"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "de1a93ab4398e80415e5765faf3f787f66a87993",
          "message": "chore: updates homepage in package.json (#150)",
          "timestamp": "2026-10-30T12:39:52-04:00",
          "tree_id": "376416c893e7feb65d4e8fc94e14dd60c3bb7c77",
          "url": "https://github.com/gfargo/git-scenarios/commit/de1a93ab4398e80415e5765faf3f787f66a87993"
        },
        "date": 1793378496259,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "empty-repo",
            "value": 168.14,
            "unit": "ms"
          },
          {
            "name": "dirty-many-files",
            "value": 956.82,
            "unit": "ms"
          },
          {
            "name": "large-repo",
            "value": 7498.77,
            "unit": "ms"
          },
          {
            "name": "spinUpAll-serial-8",
            "value": 3421.21,
            "unit": "ms"
          },
          {
            "name": "spinUpAll-parallel-8",
            "value": 1243.27,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "GhFargo@gmail.com",
            "name": "Griffen Fargo",
            "username": "gfargo"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "0c2486f2a7cc742351310879d061b5a83e4d5241",
          "message": "fix: keep the CLI bins when publishing with newer npm (#151)\n\nnpm 12 rejects bin paths with a leading ./ and drops the entries, so the\npublished package would have shipped without its git-scenarios and\ngit-scenarios-mcp commands. Pin the publish job to npm 11.",
          "timestamp": "2026-10-30T13:44:23-04:00",
          "tree_id": "b7aea12315b27ee5d86fa1c8453a33498951abcc",
          "url": "https://github.com/gfargo/git-scenarios/commit/0c2486f2a7cc742351310879d061b5a83e4d5241"
        },
        "date": 1793382363724,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "empty-repo",
            "value": 169.98,
            "unit": "ms"
          },
          {
            "name": "dirty-many-files",
            "value": 944.28,
            "unit": "ms"
          },
          {
            "name": "large-repo",
            "value": 7149.86,
            "unit": "ms"
          },
          {
            "name": "spinUpAll-serial-8",
            "value": 3306.11,
            "unit": "ms"
          },
          {
            "name": "spinUpAll-parallel-8",
            "value": 1172.47,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "GhFargo@gmail.com",
            "name": "Griffen Fargo",
            "username": "gfargo"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "62e272ef1fc3717b224dda9c935b9406560278a1",
          "message": "ci: stage npm releases for 2FA approval instead of publishing directly (#153)\n\nThe trusted publisher grants npm stage publish, so a direct npm publish is\nrefused with an OIDC 403. Staged versions wait for maintainer approval.",
          "timestamp": "2026-10-30T14:03:30-04:00",
          "tree_id": "45afa54926bfaa3f805764fbdda40b66a19616b6",
          "url": "https://github.com/gfargo/git-scenarios/commit/62e272ef1fc3717b224dda9c935b9406560278a1"
        },
        "date": 1793383516625,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "empty-repo",
            "value": 168.7,
            "unit": "ms"
          },
          {
            "name": "dirty-many-files",
            "value": 953.93,
            "unit": "ms"
          },
          {
            "name": "large-repo",
            "value": 7428.89,
            "unit": "ms"
          },
          {
            "name": "spinUpAll-serial-8",
            "value": 3412.29,
            "unit": "ms"
          },
          {
            "name": "spinUpAll-parallel-8",
            "value": 1243.63,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "41898282+github-actions[bot]@users.noreply.github.com",
            "name": "github-actions[bot]",
            "username": "github-actions[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "6c2404de4acc28d5b53347f1841ffafad916cd8e",
          "message": "chore(main): release 1.5.1 (#152)\n\nCo-authored-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>",
          "timestamp": "2026-10-30T14:06:05-04:00",
          "tree_id": "d6259636ceccbf1bd96d87702bfa48833c55df56",
          "url": "https://github.com/gfargo/git-scenarios/commit/6c2404de4acc28d5b53347f1841ffafad916cd8e"
        },
        "date": 1793383667537,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "empty-repo",
            "value": 169.58,
            "unit": "ms"
          },
          {
            "name": "dirty-many-files",
            "value": 951.55,
            "unit": "ms"
          },
          {
            "name": "large-repo",
            "value": 7570.47,
            "unit": "ms"
          },
          {
            "name": "spinUpAll-serial-8",
            "value": 3435.26,
            "unit": "ms"
          },
          {
            "name": "spinUpAll-parallel-8",
            "value": 1245.9,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "GhFargo@gmail.com",
            "name": "Griffen Fargo",
            "username": "gfargo"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "14436a8f20372f9af439ec593b1d2cd827cb5516",
          "message": "fix: keep the node: prefix so the node-test adapter loads (#159)\n\ntsup strips node: prefixes by default, turning node:test into a bare\ntest import. That builtin only exists with the prefix, so importing\n@gfargo/git-scenarios/node-test failed with ERR_MODULE_NOT_FOUND (the\npublished 1.5.1 is affected). Set removeNodeProtocol: false and add a\ntest that checks dist/ for the prefix.",
          "timestamp": "2026-12-04T14:32:09-05:00",
          "tree_id": "d5fcbad3dc9f8f37c45b5eb4606741e2cfd46074",
          "url": "https://github.com/gfargo/git-scenarios/commit/14436a8f20372f9af439ec593b1d2cd827cb5516"
        },
        "date": 1796412866586,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "empty-repo",
            "value": 170.8,
            "unit": "ms"
          },
          {
            "name": "dirty-many-files",
            "value": 967.19,
            "unit": "ms"
          },
          {
            "name": "large-repo",
            "value": 7527.68,
            "unit": "ms"
          },
          {
            "name": "spinUpAll-serial-8",
            "value": 3435.44,
            "unit": "ms"
          },
          {
            "name": "spinUpAll-parallel-8",
            "value": 1252.83,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "GhFargo@gmail.com",
            "name": "Griffen Fargo",
            "username": "gfargo"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "401b925cb90036dcf7b49ae5932f1a89b15427fa",
          "message": "perf: create temp repos with a single git spawn (#155)\n\ncreateTempGitRepo ran git init, three git config calls and\ngit checkout -b main: five processes per repo, paid in every\nbeforeEach. It now runs git init once and writes HEAD and the\nidentity/signing config into .git directly. git init -b main is not\nused because the library supports git 2.25.\n\nAlso sets tag.gpgsign=false so a global tag.gpgsign=true can't make\nannotated-tag atoms call gpg.\n\nRefs #154",
          "timestamp": "2026-12-04T14:32:12-05:00",
          "tree_id": "dfb54325983095885dbb9303f717437a059fabb0",
          "url": "https://github.com/gfargo/git-scenarios/commit/401b925cb90036dcf7b49ae5932f1a89b15427fa"
        },
        "date": 1796413023822,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "empty-repo",
            "value": 6.09,
            "unit": "ms"
          },
          {
            "name": "dirty-many-files",
            "value": 798.05,
            "unit": "ms"
          },
          {
            "name": "large-repo",
            "value": 7409.38,
            "unit": "ms"
          },
          {
            "name": "spinUpAll-serial-8",
            "value": 2148.25,
            "unit": "ms"
          },
          {
            "name": "spinUpAll-parallel-8",
            "value": 954.47,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "GhFargo@gmail.com",
            "name": "Griffen Fargo",
            "username": "gfargo"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "19e987d4a3a4714c581f73f6d5bcd1e578c261e5",
          "message": "perf: write bulkCommits through a single git fast-import (#156)\n\nbulkCommits ran git add and git commit per spec: 50 processes for 25\ncommits. It now writes every commit in one git fast-import stream,\nafter a round of parallel read-only checks, and brings the index level\nwith one git update-index. Trees, messages, identities and dates match\nwhat git commit produces, so the SHAs are unchanged.\n\nIt falls back to committing one by one whenever fast-import could\nproduce different bytes (dirty work tree, detached HEAD, operations in\nprogress, commit hooks, signing, attributes, CR in content, ignored\npaths, dates without a timezone). New option { hooks } forces either\npath.\n\nRefs #154",
          "timestamp": "2026-12-04T14:32:16-05:00",
          "tree_id": "fafa241eb641877c5690b7c95c6b8e975c5dc3da",
          "url": "https://github.com/gfargo/git-scenarios/commit/19e987d4a3a4714c581f73f6d5bcd1e578c261e5"
        },
        "date": 1796413072376,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "empty-repo",
            "value": 6.27,
            "unit": "ms"
          },
          {
            "name": "dirty-many-files",
            "value": 796.61,
            "unit": "ms"
          },
          {
            "name": "large-repo",
            "value": 7423.65,
            "unit": "ms"
          },
          {
            "name": "spinUpAll-serial-8",
            "value": 2173.19,
            "unit": "ms"
          },
          {
            "name": "spinUpAll-parallel-8",
            "value": 962.45,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "GhFargo@gmail.com",
            "name": "Griffen Fargo",
            "username": "gfargo"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "81283b18c2a132fecf39c159c364774074af8055",
          "message": "feat: add a readOnly guard for shared describeWithScenario fixtures (#158)\n\n* feat: add a readOnly guard for shared describeWithScenario fixtures\n\ndescribeWithScenario builds its scenario once per describe block and\nshares it across tests. readOnly: true checks after each test that the\nrepo is unchanged (status + for-each-ref fingerprint, snapshotRepo diff\non mismatch) and fails the test that mutated it. Supported in the jest,\nvitest, node:test and mocha adapters.\n\nRefs #154\n\n* test: read the child jest run as JSON so it passes on Windows",
          "timestamp": "2026-12-04T14:50:04-05:00",
          "tree_id": "9649c4c07fa9091c3c08dadc9814a151109ec1d6",
          "url": "https://github.com/gfargo/git-scenarios/commit/81283b18c2a132fecf39c159c364774074af8055"
        },
        "date": 1796413902361,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "empty-repo",
            "value": 6.25,
            "unit": "ms"
          },
          {
            "name": "dirty-many-files",
            "value": 799.43,
            "unit": "ms"
          },
          {
            "name": "large-repo",
            "value": 7610.79,
            "unit": "ms"
          },
          {
            "name": "spinUpAll-serial-8",
            "value": 2160.24,
            "unit": "ms"
          },
          {
            "name": "spinUpAll-parallel-8",
            "value": 897.95,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "GhFargo@gmail.com",
            "name": "Griffen Fargo",
            "username": "gfargo"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "da21be22ce1baab6ad28db35a5457b1ef4711778",
          "message": "feat: add a hermetic git config setup entry point (#157)\n\n* feat: add a hermetic git config setup entry point\n\n@gfargo/git-scenarios/setup points GIT_CONFIG_GLOBAL at a temp file\n(identity, commit/tag gpgsign off, init.defaultBranch=main), sets\nGIT_CONFIG_NOSYSTEM=1 and clears the variables that redirect git or\ninject config (GIT_DIR, GIT_INDEX_FILE, GIT_CONFIG_PARAMETERS, ...).\nuseHermeticGitConfig() is the function form with restore().\n\nDocumented for jest (globalSetup: jest sandboxes process.env in\nsetupFiles, so spawned processes never see it), vitest and node:test.\n\nRefs #154\n\n* test: check hermetic config scopes portably\n\n* test: allow a quoted origin path on Windows",
          "timestamp": "2026-12-04T15:00:50-05:00",
          "tree_id": "1716fc38faf8b612575c4b3ac6128e52b806f044",
          "url": "https://github.com/gfargo/git-scenarios/commit/da21be22ce1baab6ad28db35a5457b1ef4711778"
        },
        "date": 1796414543238,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "empty-repo",
            "value": 3.57,
            "unit": "ms"
          },
          {
            "name": "dirty-many-files",
            "value": 775.8,
            "unit": "ms"
          },
          {
            "name": "large-repo",
            "value": 6966.99,
            "unit": "ms"
          },
          {
            "name": "spinUpAll-serial-8",
            "value": 1972.89,
            "unit": "ms"
          },
          {
            "name": "spinUpAll-parallel-8",
            "value": 826.68,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "GhFargo@gmail.com",
            "name": "Griffen Fargo",
            "username": "gfargo"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "8c574a95ed567f1b602ec9b3059f4573853c45f0",
          "message": "perf: add a fixture benchmark and a README performance section (#161)\n\nbench/fixtures.mjs measures createTempGitRepo, bulkCommits (fast and\nper-commit paths), cached vs replayed spinUpScenario and a concurrent\nbuild, with git process counts. npm run bench runs it and records\nfixtures/* entries for CI regression tracking. The README gains a\nPerformance section with per-atom process costs, measured numbers and\nguidance.\n\nRefs #154",
          "timestamp": "2026-12-04T15:22:09-05:00",
          "tree_id": "4989e46463bf57b43587fe045bf4dc40934109d5",
          "url": "https://github.com/gfargo/git-scenarios/commit/8c574a95ed567f1b602ec9b3059f4573853c45f0"
        },
        "date": 1796415927462,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "empty-repo",
            "value": 5.31,
            "unit": "ms"
          },
          {
            "name": "dirty-many-files",
            "value": 790.13,
            "unit": "ms"
          },
          {
            "name": "large-repo",
            "value": 7344.61,
            "unit": "ms"
          },
          {
            "name": "spinUpAll-serial-8",
            "value": 2102.31,
            "unit": "ms"
          },
          {
            "name": "spinUpAll-parallel-8",
            "value": 940.36,
            "unit": "ms"
          },
          {
            "name": "fixtures/createTempGitRepo",
            "value": 5.16,
            "unit": "ms"
          },
          {
            "name": "fixtures/bulkCommits-25",
            "value": 27.27,
            "unit": "ms"
          },
          {
            "name": "fixtures/bulkCommits-25-per-commit",
            "value": 1539.74,
            "unit": "ms"
          },
          {
            "name": "fixtures/spinUp-large-repo",
            "value": 7244.89,
            "unit": "ms"
          },
          {
            "name": "fixtures/spinUp-large-repo-cached",
            "value": 253.05,
            "unit": "ms"
          },
          {
            "name": "fixtures/spinUp-feature-pr-ready",
            "value": 442.17,
            "unit": "ms"
          },
          {
            "name": "fixtures/spinUp-feature-pr-ready-cached",
            "value": 36.84,
            "unit": "ms"
          },
          {
            "name": "fixtures/parallel-8-bulkCommits-25",
            "value": 131.02,
            "unit": "ms"
          },
          {
            "name": "fixtures/parallel-8-bulkCommits-25-per-commit",
            "value": 2114.63,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "GhFargo@gmail.com",
            "name": "Griffen Fargo",
            "username": "gfargo"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "2ff31e707000a0a93ff1613c881cd0f592c91f7f",
          "message": "docs(www): document fast fixtures, hermetic setup and readOnly, and polish the landing page (#162)\n\n- New guides: Performance and Hermetic Git Config, linked in the sidebar.\n- bulkCommits options, the describeWithScenario readOnly guard, the\n  ./setup export and the 1.6.0 changes in the existing pages.\n- Landing page: the hero headline now renders at its intended size\n  (Starlight's h2 rule was overriding it), no sideways overflow on\n  phones, larger title-block labels, an eighth kit card for fast and\n  hermetic fixtures, Where-to-next cards with a line each, a current\n  release tip, tighter card spacing and a capped paragraph measure.\n- Regenerate scenarios.json, which was stale.",
          "timestamp": "2026-12-04T15:41:25-05:00",
          "tree_id": "4eb7c4c2855c23c00392b02886d7a57dac9b90ab",
          "url": "https://github.com/gfargo/git-scenarios/commit/2ff31e707000a0a93ff1613c881cd0f592c91f7f"
        },
        "date": 1796417102469,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "empty-repo",
            "value": 4.85,
            "unit": "ms"
          },
          {
            "name": "dirty-many-files",
            "value": 944.83,
            "unit": "ms"
          },
          {
            "name": "large-repo",
            "value": 7895.7,
            "unit": "ms"
          },
          {
            "name": "spinUpAll-serial-8",
            "value": 2411.5,
            "unit": "ms"
          },
          {
            "name": "spinUpAll-parallel-8",
            "value": 916.97,
            "unit": "ms"
          },
          {
            "name": "fixtures/createTempGitRepo",
            "value": 4.3,
            "unit": "ms"
          },
          {
            "name": "fixtures/bulkCommits-25",
            "value": 22.83,
            "unit": "ms"
          },
          {
            "name": "fixtures/bulkCommits-25-per-commit",
            "value": 1597.93,
            "unit": "ms"
          },
          {
            "name": "fixtures/spinUp-large-repo",
            "value": 7498.91,
            "unit": "ms"
          },
          {
            "name": "fixtures/spinUp-large-repo-cached",
            "value": 177.99,
            "unit": "ms"
          },
          {
            "name": "fixtures/spinUp-feature-pr-ready",
            "value": 433.13,
            "unit": "ms"
          },
          {
            "name": "fixtures/spinUp-feature-pr-ready-cached",
            "value": 25.97,
            "unit": "ms"
          },
          {
            "name": "fixtures/parallel-8-bulkCommits-25",
            "value": 141.43,
            "unit": "ms"
          },
          {
            "name": "fixtures/parallel-8-bulkCommits-25-per-commit",
            "value": 2294.04,
            "unit": "ms"
          }
        ]
      }
    ],
    "git-scenarios benchmarks": [
      {
        "commit": {
          "author": {
            "email": "GhFargo@gmail.com",
            "name": "Griffen Fargo",
            "username": "gfargo"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "86dd8ee981e16723d3182963acb6ca09595766fa",
          "message": "ci: stop benchmark alerts on millisecond jitter (#163)\n\nThe benchmark fails CI when a value exceeds 1.5x its stored baseline.\nSince createTempGitRepo went to one git spawn, empty-repo takes about\n4 ms on CI, so a few milliseconds of runner jitter tripped the ratio\n(on a docs-only PR it read 17 ms against 3.6 ms).\n\nValues under 25 ms are now reported at that floor, with the measured\nmedian kept in the entry's extra field. A fast case alerts once it\npasses 37.5 ms. The series gets a new name so the floored values are\nnot compared against the old unfloored baseline.",
          "timestamp": "2026-12-04T17:03:30-05:00",
          "tree_id": "54ead7104ce7d7a52342ec02170504efb468a745",
          "url": "https://github.com/gfargo/git-scenarios/commit/86dd8ee981e16723d3182963acb6ca09595766fa"
        },
        "date": 1796422003176,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "empty-repo",
            "value": 25,
            "unit": "ms",
            "extra": "median 5.4 ms (reported at the 25 ms noise floor)"
          },
          {
            "name": "dirty-many-files",
            "value": 775.09,
            "unit": "ms",
            "extra": "median 775.09 ms"
          },
          {
            "name": "large-repo",
            "value": 7348.14,
            "unit": "ms",
            "extra": "median 7348.14 ms"
          },
          {
            "name": "spinUpAll-serial-8",
            "value": 2084.04,
            "unit": "ms"
          },
          {
            "name": "spinUpAll-parallel-8",
            "value": 884.27,
            "unit": "ms"
          },
          {
            "name": "fixtures/createTempGitRepo",
            "value": 25,
            "unit": "ms",
            "extra": "median 4.65 ms (reported at the 25 ms noise floor)"
          },
          {
            "name": "fixtures/bulkCommits-25",
            "value": 25,
            "unit": "ms",
            "extra": "median 22.6 ms (reported at the 25 ms noise floor)"
          },
          {
            "name": "fixtures/bulkCommits-25-per-commit",
            "value": 1518.48,
            "unit": "ms",
            "extra": "median 1518.48 ms"
          },
          {
            "name": "fixtures/spinUp-large-repo",
            "value": 7238.21,
            "unit": "ms",
            "extra": "median 7238.21 ms"
          },
          {
            "name": "fixtures/spinUp-large-repo-cached",
            "value": 178.5,
            "unit": "ms",
            "extra": "median 178.5 ms"
          },
          {
            "name": "fixtures/spinUp-feature-pr-ready",
            "value": 439.01,
            "unit": "ms",
            "extra": "median 439.01 ms"
          },
          {
            "name": "fixtures/spinUp-feature-pr-ready-cached",
            "value": 25.05,
            "unit": "ms",
            "extra": "median 25.05 ms"
          },
          {
            "name": "fixtures/parallel-8-bulkCommits-25",
            "value": 104.75,
            "unit": "ms",
            "extra": "median 104.75 ms"
          },
          {
            "name": "fixtures/parallel-8-bulkCommits-25-per-commit",
            "value": 2012.35,
            "unit": "ms",
            "extra": "median 2012.35 ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "GhFargo@gmail.com",
            "name": "Griffen Fargo",
            "username": "gfargo"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "6566e195aa4963fa010dbc5e539541c69230905c",
          "message": "feat: honor the hermetic git config in the library's own git calls (#165)\n\n* feat: honor the hermetic git config in the library's own git calls\n\nCommit atoms, scopes and the fast-import path build their environment\nfrom process.env minus the variables simple-git treats as unsafe, so\nGIT_CONFIG_GLOBAL was dropped and those calls read ~/.gitconfig even\nunder @gfargo/git-scenarios/setup.\n\nuseHermeticGitConfig now also sets GITSCENARIOS_HERMETIC_CONFIG to the\nfile it created. The library keeps GIT_CONFIG_GLOBAL only when it\nmatches that marker, and enables simple-git's allowUnsafeConfigPaths\nfor those calls alone. Any other GIT_CONFIG_GLOBAL is still dropped.\n\n* fix: keep HERMETIC_USER_NAME's doc comment on its declaration",
          "timestamp": "2026-12-04T17:03:42-05:00",
          "tree_id": "18498a9c934f17cc7b8e90f9d9d6a0ddf45fef4f",
          "url": "https://github.com/gfargo/git-scenarios/commit/6566e195aa4963fa010dbc5e539541c69230905c"
        },
        "date": 1796422019448,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "empty-repo",
            "value": 25,
            "unit": "ms",
            "extra": "median 5.59 ms (reported at the 25 ms noise floor)"
          },
          {
            "name": "dirty-many-files",
            "value": 789.6,
            "unit": "ms",
            "extra": "median 789.6 ms"
          },
          {
            "name": "large-repo",
            "value": 7352.4,
            "unit": "ms",
            "extra": "median 7352.4 ms"
          },
          {
            "name": "spinUpAll-serial-8",
            "value": 2126.65,
            "unit": "ms"
          },
          {
            "name": "spinUpAll-parallel-8",
            "value": 942.33,
            "unit": "ms"
          },
          {
            "name": "fixtures/createTempGitRepo",
            "value": 25,
            "unit": "ms",
            "extra": "median 5.75 ms (reported at the 25 ms noise floor)"
          },
          {
            "name": "fixtures/bulkCommits-25",
            "value": 28.78,
            "unit": "ms",
            "extra": "median 28.78 ms"
          },
          {
            "name": "fixtures/bulkCommits-25-per-commit",
            "value": 1554.91,
            "unit": "ms",
            "extra": "median 1554.91 ms"
          },
          {
            "name": "fixtures/spinUp-large-repo",
            "value": 7233.78,
            "unit": "ms",
            "extra": "median 7233.78 ms"
          },
          {
            "name": "fixtures/spinUp-large-repo-cached",
            "value": 249.9,
            "unit": "ms",
            "extra": "median 249.9 ms"
          },
          {
            "name": "fixtures/spinUp-feature-pr-ready",
            "value": 439.81,
            "unit": "ms",
            "extra": "median 439.81 ms"
          },
          {
            "name": "fixtures/spinUp-feature-pr-ready-cached",
            "value": 36.65,
            "unit": "ms",
            "extra": "median 36.65 ms"
          },
          {
            "name": "fixtures/parallel-8-bulkCommits-25",
            "value": 131.44,
            "unit": "ms",
            "extra": "median 131.44 ms"
          },
          {
            "name": "fixtures/parallel-8-bulkCommits-25-per-commit",
            "value": 2137.5,
            "unit": "ms",
            "extra": "median 2137.5 ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "GhFargo@gmail.com",
            "name": "Griffen Fargo",
            "username": "gfargo"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "ce1e1dad37e1cfa5aacd5f8d526c26473f4e0b9a",
          "message": "perf: build large-repo and shallow-clone with bulkCommits (#164)\n\nBoth scenarios commit long runs one addCommit at a time, two git\nprocesses per commit. Writing each run through bulkCommits produces the\nsame repo (commits, SHAs, refs, tags, .git/shallow, index) in a\nfraction of the time:\n\n  large-repo     21.9 s -> 2.0 s\n  shallow-clone   2.0 s -> 0.36 s\n\nlarge-repo was the source of the Windows determinism timeouts. Both\nscenarios now run under the strict hash-equality check rather than the\nstructural one: the commit clock already made them deterministic.",
          "timestamp": "2026-12-04T17:11:23-05:00",
          "tree_id": "e5f5c06ffbddaaba1f2ce0ca31c81f82047a50ae",
          "url": "https://github.com/gfargo/git-scenarios/commit/ce1e1dad37e1cfa5aacd5f8d526c26473f4e0b9a"
        },
        "date": 1796422360753,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "empty-repo",
            "value": 25,
            "unit": "ms",
            "extra": "median 4.61 ms (reported at the 25 ms noise floor)"
          },
          {
            "name": "dirty-many-files",
            "value": 778.43,
            "unit": "ms",
            "extra": "median 778.43 ms"
          },
          {
            "name": "large-repo",
            "value": 359.93,
            "unit": "ms",
            "extra": "median 359.93 ms"
          },
          {
            "name": "spinUpAll-serial-8",
            "value": 2061.8,
            "unit": "ms"
          },
          {
            "name": "spinUpAll-parallel-8",
            "value": 872.61,
            "unit": "ms"
          },
          {
            "name": "fixtures/createTempGitRepo",
            "value": 25,
            "unit": "ms",
            "extra": "median 4.34 ms (reported at the 25 ms noise floor)"
          },
          {
            "name": "fixtures/bulkCommits-25",
            "value": 25,
            "unit": "ms",
            "extra": "median 21.46 ms (reported at the 25 ms noise floor)"
          },
          {
            "name": "fixtures/bulkCommits-25-per-commit",
            "value": 1508.63,
            "unit": "ms",
            "extra": "median 1508.63 ms"
          },
          {
            "name": "fixtures/spinUp-large-repo",
            "value": 352.86,
            "unit": "ms",
            "extra": "median 352.86 ms"
          },
          {
            "name": "fixtures/spinUp-large-repo-cached",
            "value": 147.11,
            "unit": "ms",
            "extra": "median 147.11 ms"
          },
          {
            "name": "fixtures/spinUp-feature-pr-ready",
            "value": 430.69,
            "unit": "ms",
            "extra": "median 430.69 ms"
          },
          {
            "name": "fixtures/spinUp-feature-pr-ready-cached",
            "value": 25,
            "unit": "ms",
            "extra": "median 24.33 ms (reported at the 25 ms noise floor)"
          },
          {
            "name": "fixtures/parallel-8-bulkCommits-25",
            "value": 107.33,
            "unit": "ms",
            "extra": "median 107.33 ms"
          },
          {
            "name": "fixtures/parallel-8-bulkCommits-25-per-commit",
            "value": 1938.04,
            "unit": "ms",
            "extra": "median 1938.04 ms"
          }
        ]
      }
    ],
    "git-scenarios benchmarks (100 ms floor)": [
      {
        "commit": {
          "author": {
            "email": "GhFargo@gmail.com",
            "name": "Griffen Fargo",
            "username": "gfargo"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "77071c3f78acb467a34fb53833c87701d31e1f4e",
          "message": "ci: raise the benchmark noise floor to 100 ms (#167)\n\nThe 25 ms floor from #163 was still inside runner jitter:\nfixtures/bulkCommits-25 read 42.5 ms against a stored 25 ms on a\ndocs-only PR. Values under 100 ms are now reported at 100 ms, so a\nfast case alerts once it passes 150 ms. The slow cases (large-repo,\nper-commit runs, parallel runs) are unaffected.\n\nThe series is renamed again so the first floored-at-100 values are not\ncompared against values floored at 25 ms.",
          "timestamp": "2026-12-04T18:12:04-05:00",
          "tree_id": "9dfe72b7c2c574583f4d3416bb2cc20365474919",
          "url": "https://github.com/gfargo/git-scenarios/commit/77071c3f78acb467a34fb53833c87701d31e1f4e"
        },
        "date": 1796425998944,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "empty-repo",
            "value": 100,
            "unit": "ms",
            "extra": "median 70.77 ms (reported at the 100 ms noise floor)"
          },
          {
            "name": "dirty-many-files",
            "value": 777.41,
            "unit": "ms",
            "extra": "median 777.41 ms"
          },
          {
            "name": "large-repo",
            "value": 373.46,
            "unit": "ms",
            "extra": "median 373.46 ms"
          },
          {
            "name": "spinUpAll-serial-8",
            "value": 2064.74,
            "unit": "ms"
          },
          {
            "name": "spinUpAll-parallel-8",
            "value": 939.8,
            "unit": "ms"
          },
          {
            "name": "fixtures/createTempGitRepo",
            "value": 100,
            "unit": "ms",
            "extra": "median 4.6 ms (reported at the 100 ms noise floor)"
          },
          {
            "name": "fixtures/bulkCommits-25",
            "value": 100,
            "unit": "ms",
            "extra": "median 21.97 ms (reported at the 100 ms noise floor)"
          },
          {
            "name": "fixtures/bulkCommits-25-per-commit",
            "value": 1512.36,
            "unit": "ms",
            "extra": "median 1512.36 ms"
          },
          {
            "name": "fixtures/spinUp-large-repo",
            "value": 367.49,
            "unit": "ms",
            "extra": "median 367.49 ms"
          },
          {
            "name": "fixtures/spinUp-large-repo-cached",
            "value": 148.86,
            "unit": "ms",
            "extra": "median 148.86 ms"
          },
          {
            "name": "fixtures/spinUp-feature-pr-ready",
            "value": 430.26,
            "unit": "ms",
            "extra": "median 430.26 ms"
          },
          {
            "name": "fixtures/spinUp-feature-pr-ready-cached",
            "value": 100,
            "unit": "ms",
            "extra": "median 25.58 ms (reported at the 100 ms noise floor)"
          },
          {
            "name": "fixtures/parallel-8-bulkCommits-25",
            "value": 129.86,
            "unit": "ms",
            "extra": "median 129.86 ms"
          },
          {
            "name": "fixtures/parallel-8-bulkCommits-25-per-commit",
            "value": 1919.98,
            "unit": "ms",
            "extra": "median 1919.98 ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "GhFargo@gmail.com",
            "name": "Griffen Fargo",
            "username": "gfargo"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "fb6b3953a58bf3578e3edce982b0a68f27a28c6c",
          "message": "docs: cover the 1.6 follow-ups in the README and docs site (#166)\n\n* docs: cover the 1.6 follow-ups in the README and docs site\n\n- Performance tables: large-repo now replays in 2.3 s with 46 git\n  processes (was 23 s, 244), since it is built with bulkCommits.\n- Note which scenarios use bulkCommits, and update the cache guidance.\n- Website changelog: the faster large-repo and shallow-clone, the\n  hermetic config reaching the library's own git calls, and the\n  benchmark noise floor.\n\n* docs: the benchmark floor is 100 ms",
          "timestamp": "2026-12-04T18:21:00-05:00",
          "tree_id": "cb66a10bc9e34957ff0b5955c9668d74de551793",
          "url": "https://github.com/gfargo/git-scenarios/commit/fb6b3953a58bf3578e3edce982b0a68f27a28c6c"
        },
        "date": 1796426545195,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "empty-repo",
            "value": 100,
            "unit": "ms",
            "extra": "median 6.12 ms (reported at the 100 ms noise floor)"
          },
          {
            "name": "dirty-many-files",
            "value": 1037.55,
            "unit": "ms",
            "extra": "median 1037.55 ms"
          },
          {
            "name": "large-repo",
            "value": 466.07,
            "unit": "ms",
            "extra": "median 466.07 ms"
          },
          {
            "name": "spinUpAll-serial-8",
            "value": 2289.7,
            "unit": "ms"
          },
          {
            "name": "spinUpAll-parallel-8",
            "value": 962.46,
            "unit": "ms"
          },
          {
            "name": "fixtures/createTempGitRepo",
            "value": 100,
            "unit": "ms",
            "extra": "median 12.02 ms (reported at the 100 ms noise floor)"
          },
          {
            "name": "fixtures/bulkCommits-25",
            "value": 100,
            "unit": "ms",
            "extra": "median 42.53 ms (reported at the 100 ms noise floor)"
          },
          {
            "name": "fixtures/bulkCommits-25-per-commit",
            "value": 1824.51,
            "unit": "ms",
            "extra": "median 1824.51 ms"
          },
          {
            "name": "fixtures/spinUp-large-repo",
            "value": 459.96,
            "unit": "ms",
            "extra": "median 459.96 ms"
          },
          {
            "name": "fixtures/spinUp-large-repo-cached",
            "value": 322.3,
            "unit": "ms",
            "extra": "median 322.3 ms"
          },
          {
            "name": "fixtures/spinUp-feature-pr-ready",
            "value": 450.64,
            "unit": "ms",
            "extra": "median 450.64 ms"
          },
          {
            "name": "fixtures/spinUp-feature-pr-ready-cached",
            "value": 100,
            "unit": "ms",
            "extra": "median 40.84 ms (reported at the 100 ms noise floor)"
          },
          {
            "name": "fixtures/parallel-8-bulkCommits-25",
            "value": 113.84,
            "unit": "ms",
            "extra": "median 113.84 ms"
          },
          {
            "name": "fixtures/parallel-8-bulkCommits-25-per-commit",
            "value": 2073.61,
            "unit": "ms",
            "extra": "median 2073.61 ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "41898282+github-actions[bot]@users.noreply.github.com",
            "name": "github-actions[bot]",
            "username": "github-actions[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "7e7d45096c35d1f420abc7decd71b849da7617a8",
          "message": "chore(main): release 1.6.0 (#160)\n\nCo-authored-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>",
          "timestamp": "2026-12-04T18:57:06-05:00",
          "tree_id": "b5de1b4a078399df9d8ac60a870a5e0d0e19f566",
          "url": "https://github.com/gfargo/git-scenarios/commit/7e7d45096c35d1f420abc7decd71b849da7617a8"
        },
        "date": 1796428732179,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "empty-repo",
            "value": 100,
            "unit": "ms",
            "extra": "median 4.74 ms (reported at the 100 ms noise floor)"
          },
          {
            "name": "dirty-many-files",
            "value": 778.97,
            "unit": "ms",
            "extra": "median 778.97 ms"
          },
          {
            "name": "large-repo",
            "value": 375.73,
            "unit": "ms",
            "extra": "median 375.73 ms"
          },
          {
            "name": "spinUpAll-serial-8",
            "value": 2177.51,
            "unit": "ms"
          },
          {
            "name": "spinUpAll-parallel-8",
            "value": 883.51,
            "unit": "ms"
          },
          {
            "name": "fixtures/createTempGitRepo",
            "value": 100,
            "unit": "ms",
            "extra": "median 4.58 ms (reported at the 100 ms noise floor)"
          },
          {
            "name": "fixtures/bulkCommits-25",
            "value": 100,
            "unit": "ms",
            "extra": "median 22.65 ms (reported at the 100 ms noise floor)"
          },
          {
            "name": "fixtures/bulkCommits-25-per-commit",
            "value": 1570.12,
            "unit": "ms",
            "extra": "median 1570.12 ms"
          },
          {
            "name": "fixtures/spinUp-large-repo",
            "value": 370.25,
            "unit": "ms",
            "extra": "median 370.25 ms"
          },
          {
            "name": "fixtures/spinUp-large-repo-cached",
            "value": 158.74,
            "unit": "ms",
            "extra": "median 158.74 ms"
          },
          {
            "name": "fixtures/spinUp-feature-pr-ready",
            "value": 432.58,
            "unit": "ms",
            "extra": "median 432.58 ms"
          },
          {
            "name": "fixtures/spinUp-feature-pr-ready-cached",
            "value": 100,
            "unit": "ms",
            "extra": "median 26.46 ms (reported at the 100 ms noise floor)"
          },
          {
            "name": "fixtures/parallel-8-bulkCommits-25",
            "value": 104.21,
            "unit": "ms",
            "extra": "median 104.21 ms"
          },
          {
            "name": "fixtures/parallel-8-bulkCommits-25-per-commit",
            "value": 1976.62,
            "unit": "ms",
            "extra": "median 1976.62 ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "GhFargo@gmail.com",
            "name": "Griffen Fargo",
            "username": "gfargo"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "8f3cf949e3f5d26f8d59394f38cbf0ca0d717785",
          "message": "docs(www): date the v1.6.0 changelog entry (#168)",
          "timestamp": "2026-12-04T19:14:38-05:00",
          "tree_id": "af896d509ed04c072fd0970984ee93b8c27a66d9",
          "url": "https://github.com/gfargo/git-scenarios/commit/8f3cf949e3f5d26f8d59394f38cbf0ca0d717785"
        },
        "date": 1796429749489,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "empty-repo",
            "value": 100,
            "unit": "ms",
            "extra": "median 3.07 ms (reported at the 100 ms noise floor)"
          },
          {
            "name": "dirty-many-files",
            "value": 756.9,
            "unit": "ms",
            "extra": "median 756.9 ms"
          },
          {
            "name": "large-repo",
            "value": 293.04,
            "unit": "ms",
            "extra": "median 293.04 ms"
          },
          {
            "name": "spinUpAll-serial-8",
            "value": 1940.42,
            "unit": "ms"
          },
          {
            "name": "spinUpAll-parallel-8",
            "value": 817.53,
            "unit": "ms"
          },
          {
            "name": "fixtures/createTempGitRepo",
            "value": 100,
            "unit": "ms",
            "extra": "median 3.41 ms (reported at the 100 ms noise floor)"
          },
          {
            "name": "fixtures/bulkCommits-25",
            "value": 100,
            "unit": "ms",
            "extra": "median 17.38 ms (reported at the 100 ms noise floor)"
          },
          {
            "name": "fixtures/bulkCommits-25-per-commit",
            "value": 1448.66,
            "unit": "ms",
            "extra": "median 1448.66 ms"
          },
          {
            "name": "fixtures/spinUp-large-repo",
            "value": 292.17,
            "unit": "ms",
            "extra": "median 292.17 ms"
          },
          {
            "name": "fixtures/spinUp-large-repo-cached",
            "value": 117.38,
            "unit": "ms",
            "extra": "median 117.38 ms"
          },
          {
            "name": "fixtures/spinUp-feature-pr-ready",
            "value": 419.55,
            "unit": "ms",
            "extra": "median 419.55 ms"
          },
          {
            "name": "fixtures/spinUp-feature-pr-ready-cached",
            "value": 100,
            "unit": "ms",
            "extra": "median 18 ms (reported at the 100 ms noise floor)"
          },
          {
            "name": "fixtures/parallel-8-bulkCommits-25",
            "value": 100,
            "unit": "ms",
            "extra": "median 78.48 ms (reported at the 100 ms noise floor)"
          },
          {
            "name": "fixtures/parallel-8-bulkCommits-25-per-commit",
            "value": 1852.4,
            "unit": "ms",
            "extra": "median 1852.4 ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "GhFargo@gmail.com",
            "name": "Griffen Fargo",
            "username": "gfargo"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "054de80ee557e523b625d9b31f0e549a9ca441e3",
          "message": "ci: make benchmark alerts warn-only on pull requests (#169)\n\nShared-runner noise keeps tripping the 1.5x alert on unchanged code:\nfixtures/spinUp-large-repo-cached read 322 ms against 149 ms on a\ndocs-only commit, above the 100 ms floor. On pull requests an alert now\nposts its comment without failing the job. Pushes to main still fail.",
          "timestamp": "2026-12-04T19:39:42-05:00",
          "tree_id": "5df0b24d796a4d7770794aeb75ccb1e7582967a1",
          "url": "https://github.com/gfargo/git-scenarios/commit/054de80ee557e523b625d9b31f0e549a9ca441e3"
        },
        "date": 1796431255918,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "empty-repo",
            "value": 100,
            "unit": "ms",
            "extra": "median 3.44 ms (reported at the 100 ms noise floor)"
          },
          {
            "name": "dirty-many-files",
            "value": 780.56,
            "unit": "ms",
            "extra": "median 780.56 ms"
          },
          {
            "name": "large-repo",
            "value": 311.38,
            "unit": "ms",
            "extra": "median 311.38 ms"
          },
          {
            "name": "spinUpAll-serial-8",
            "value": 2022.31,
            "unit": "ms"
          },
          {
            "name": "spinUpAll-parallel-8",
            "value": 852.3,
            "unit": "ms"
          },
          {
            "name": "fixtures/createTempGitRepo",
            "value": 100,
            "unit": "ms",
            "extra": "median 3.53 ms (reported at the 100 ms noise floor)"
          },
          {
            "name": "fixtures/bulkCommits-25",
            "value": 100,
            "unit": "ms",
            "extra": "median 18.33 ms (reported at the 100 ms noise floor)"
          },
          {
            "name": "fixtures/bulkCommits-25-per-commit",
            "value": 1506.13,
            "unit": "ms",
            "extra": "median 1506.13 ms"
          },
          {
            "name": "fixtures/spinUp-large-repo",
            "value": 305.46,
            "unit": "ms",
            "extra": "median 305.46 ms"
          },
          {
            "name": "fixtures/spinUp-large-repo-cached",
            "value": 121.98,
            "unit": "ms",
            "extra": "median 121.98 ms"
          },
          {
            "name": "fixtures/spinUp-feature-pr-ready",
            "value": 429.44,
            "unit": "ms",
            "extra": "median 429.44 ms"
          },
          {
            "name": "fixtures/spinUp-feature-pr-ready-cached",
            "value": 100,
            "unit": "ms",
            "extra": "median 17.83 ms (reported at the 100 ms noise floor)"
          },
          {
            "name": "fixtures/parallel-8-bulkCommits-25",
            "value": 100,
            "unit": "ms",
            "extra": "median 82.26 ms (reported at the 100 ms noise floor)"
          },
          {
            "name": "fixtures/parallel-8-bulkCommits-25-per-commit",
            "value": 1877.47,
            "unit": "ms",
            "extra": "median 1877.47 ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "GhFargo@gmail.com",
            "name": "Griffen Fargo",
            "username": "gfargo"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "bcc1505fa46565d1fc781252c81317e60823470a",
          "message": "docs(www): tighten landing-page copy and show real CLI output (#171)\n\nCopy (unslop and ux-copy passes):\n- The supporting paragraph says who it's for and what one line does.\n- No em dashes on the landing page; vague phrases replaced with what\n  happens (same commits, hashes and dates every run).\n- 'What it replaces' cards name concrete costs.\n- Labels: 'Copied' after copying, 'View on GitHub', 'Node.js' in the\n  stats strip, 'Mock factories' in sentence case.\n\nLayout:\n- The headline is the page's h1; the title-block name is a paragraph.\n- On phones the title block keeps name and version only, so the\n  headline and both buttons fit on the first screen.\n- Card text is 16px. Splash asides share the paragraphs' grid and\n  line length. The stats strip no longer overflows at 375px.\n\nCLI section: the terminal GIF opened on an almost empty frame. It is\nreplaced by the commands beside the real, deterministic output of\n'git-scenarios inspect mid-merge-conflict', plus a link to the CLI docs.",
          "timestamp": "2026-12-04T21:15:13-05:00",
          "tree_id": "4f6384fdf73ae34f22a48531bf41eeebbe201793",
          "url": "https://github.com/gfargo/git-scenarios/commit/bcc1505fa46565d1fc781252c81317e60823470a"
        },
        "date": 1796436998284,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "empty-repo",
            "value": 100,
            "unit": "ms",
            "extra": "median 6.49 ms (reported at the 100 ms noise floor)"
          },
          {
            "name": "dirty-many-files",
            "value": 800.63,
            "unit": "ms",
            "extra": "median 800.63 ms"
          },
          {
            "name": "large-repo",
            "value": 427.53,
            "unit": "ms",
            "extra": "median 427.53 ms"
          },
          {
            "name": "spinUpAll-serial-8",
            "value": 2188.81,
            "unit": "ms"
          },
          {
            "name": "spinUpAll-parallel-8",
            "value": 982.66,
            "unit": "ms"
          },
          {
            "name": "fixtures/createTempGitRepo",
            "value": 100,
            "unit": "ms",
            "extra": "median 5.75 ms (reported at the 100 ms noise floor)"
          },
          {
            "name": "fixtures/bulkCommits-25",
            "value": 100,
            "unit": "ms",
            "extra": "median 28.57 ms (reported at the 100 ms noise floor)"
          },
          {
            "name": "fixtures/bulkCommits-25-per-commit",
            "value": 1594.53,
            "unit": "ms",
            "extra": "median 1594.53 ms"
          },
          {
            "name": "fixtures/spinUp-large-repo",
            "value": 417.61,
            "unit": "ms",
            "extra": "median 417.61 ms"
          },
          {
            "name": "fixtures/spinUp-large-repo-cached",
            "value": 195.59,
            "unit": "ms",
            "extra": "median 195.59 ms"
          },
          {
            "name": "fixtures/spinUp-feature-pr-ready",
            "value": 459.77,
            "unit": "ms",
            "extra": "median 459.77 ms"
          },
          {
            "name": "fixtures/spinUp-feature-pr-ready-cached",
            "value": 100,
            "unit": "ms",
            "extra": "median 32.12 ms (reported at the 100 ms noise floor)"
          },
          {
            "name": "fixtures/parallel-8-bulkCommits-25",
            "value": 140.41,
            "unit": "ms",
            "extra": "median 140.41 ms"
          },
          {
            "name": "fixtures/parallel-8-bulkCommits-25-per-commit",
            "value": 2222.63,
            "unit": "ms",
            "extra": "median 2222.63 ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "GhFargo@gmail.com",
            "name": "Griffen Fargo",
            "username": "gfargo"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "367f8705ef0fd2b299783495caba200472a322b6",
          "message": "feat: export hermeticSimpleGitOptions for consumer simple-git instances (#177)\n\nsimple-git 4 strips GIT_CONFIG_GLOBAL from the git processes it spawns\nunless it is listed in allowEnvironment, so the hermetic config never\nreached a consumer's own simpleGit() calls. A bare repo made that way got\ngit's built-in default branch (master on CI) while fixtures were on main.\n\nhermeticSimpleGitOptions(dirOrOptions) copies the options and allows\nGIT_CONFIG_GLOBAL and GIT_CONFIG_NOSYSTEM while a hermetic config is\napplied. The README's Hermetic git config section documents the gap.\n\nCloses #176",
          "timestamp": "2026-12-04T22:34:06-05:00",
          "tree_id": "e557f2f3fce078f64c4e6124dde3463a63caed5b",
          "url": "https://github.com/gfargo/git-scenarios/commit/367f8705ef0fd2b299783495caba200472a322b6"
        },
        "date": 1796441715423,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "empty-repo",
            "value": 100,
            "unit": "ms",
            "extra": "median 4.35 ms (reported at the 100 ms noise floor)"
          },
          {
            "name": "dirty-many-files",
            "value": 762.34,
            "unit": "ms",
            "extra": "median 762.34 ms"
          },
          {
            "name": "large-repo",
            "value": 336.92,
            "unit": "ms",
            "extra": "median 336.92 ms"
          },
          {
            "name": "spinUpAll-serial-8",
            "value": 1982.14,
            "unit": "ms"
          },
          {
            "name": "spinUpAll-parallel-8",
            "value": 858.33,
            "unit": "ms"
          },
          {
            "name": "fixtures/createTempGitRepo",
            "value": 100,
            "unit": "ms",
            "extra": "median 3.89 ms (reported at the 100 ms noise floor)"
          },
          {
            "name": "fixtures/bulkCommits-25",
            "value": 100,
            "unit": "ms",
            "extra": "median 19.12 ms (reported at the 100 ms noise floor)"
          },
          {
            "name": "fixtures/bulkCommits-25-per-commit",
            "value": 1547.13,
            "unit": "ms",
            "extra": "median 1547.13 ms"
          },
          {
            "name": "fixtures/spinUp-large-repo",
            "value": 336.63,
            "unit": "ms",
            "extra": "median 336.63 ms"
          },
          {
            "name": "fixtures/spinUp-large-repo-cached",
            "value": 115.89,
            "unit": "ms",
            "extra": "median 115.89 ms"
          },
          {
            "name": "fixtures/spinUp-feature-pr-ready",
            "value": 416.41,
            "unit": "ms",
            "extra": "median 416.41 ms"
          },
          {
            "name": "fixtures/spinUp-feature-pr-ready-cached",
            "value": 100,
            "unit": "ms",
            "extra": "median 19.3 ms (reported at the 100 ms noise floor)"
          },
          {
            "name": "fixtures/parallel-8-bulkCommits-25",
            "value": 100,
            "unit": "ms",
            "extra": "median 91.92 ms (reported at the 100 ms noise floor)"
          },
          {
            "name": "fixtures/parallel-8-bulkCommits-25-per-commit",
            "value": 1863.58,
            "unit": "ms",
            "extra": "median 1863.58 ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "GhFargo@gmail.com",
            "name": "Griffen Fargo",
            "username": "gfargo"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "451582abbd8e3ffcd0708c77de3380ea456cca10",
          "message": "feat: canonical repo.path, dir/parent options and openRepo (#178)\n\n* feat: canonical repo.path, dir/parent options and openRepo\n\ncreateTempGitRepo now returns the realpath of the repo directory, so\nrepo.path matches git rev-parse --show-toplevel (on macOS /private/var\ninstead of /var). New dir and parent options choose where the repo goes,\nand work with the scenario cache. openRepo(path) returns a full handle\nfor a work tree or bare repo that already exists.\n\nCloses #174\n\n* test: compare repo paths with native realpath\n\nfs.realpathSync keeps Windows 8.3 short names (RUNNER~1) while the\nlibrary resolves them, like git does.",
          "timestamp": "2026-12-04T22:42:26-05:00",
          "tree_id": "2cd897e578ffb024da68ff9591ce5badfb6a10a6",
          "url": "https://github.com/gfargo/git-scenarios/commit/451582abbd8e3ffcd0708c77de3380ea456cca10"
        },
        "date": 1796442218954,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "empty-repo",
            "value": 100,
            "unit": "ms",
            "extra": "median 4.77 ms (reported at the 100 ms noise floor)"
          },
          {
            "name": "dirty-many-files",
            "value": 781.26,
            "unit": "ms",
            "extra": "median 781.26 ms"
          },
          {
            "name": "large-repo",
            "value": 354.19,
            "unit": "ms",
            "extra": "median 354.19 ms"
          },
          {
            "name": "spinUpAll-serial-8",
            "value": 2115.59,
            "unit": "ms"
          },
          {
            "name": "spinUpAll-parallel-8",
            "value": 873.56,
            "unit": "ms"
          },
          {
            "name": "fixtures/createTempGitRepo",
            "value": 100,
            "unit": "ms",
            "extra": "median 4.32 ms (reported at the 100 ms noise floor)"
          },
          {
            "name": "fixtures/bulkCommits-25",
            "value": 100,
            "unit": "ms",
            "extra": "median 41.09 ms (reported at the 100 ms noise floor)"
          },
          {
            "name": "fixtures/bulkCommits-25-per-commit",
            "value": 1534.89,
            "unit": "ms",
            "extra": "median 1534.89 ms"
          },
          {
            "name": "fixtures/spinUp-large-repo",
            "value": 337.58,
            "unit": "ms",
            "extra": "median 337.58 ms"
          },
          {
            "name": "fixtures/spinUp-large-repo-cached",
            "value": 120.33,
            "unit": "ms",
            "extra": "median 120.33 ms"
          },
          {
            "name": "fixtures/spinUp-feature-pr-ready",
            "value": 432.34,
            "unit": "ms",
            "extra": "median 432.34 ms"
          },
          {
            "name": "fixtures/spinUp-feature-pr-ready-cached",
            "value": 100,
            "unit": "ms",
            "extra": "median 19.25 ms (reported at the 100 ms noise floor)"
          },
          {
            "name": "fixtures/parallel-8-bulkCommits-25",
            "value": 100,
            "unit": "ms",
            "extra": "median 95.47 ms (reported at the 100 ms noise floor)"
          },
          {
            "name": "fixtures/parallel-8-bulkCommits-25-per-commit",
            "value": 1907.25,
            "unit": "ms",
            "extra": "median 1907.25 ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "GhFargo@gmail.com",
            "name": "Griffen Fargo",
            "username": "gfargo"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "541af1f6633d84b1a6f02321a41fab53ba67b507",
          "message": "feat: setConfig unsafe opt-in for keys simple-git refuses (#180)\n\nsetConfig(key, value, { unsafe: true }) writes keys such as core.editor,\ndiff.external and remote.<name>.uploadpack by running git config\ndirectly, the same under simple-git 3 and 4. Without the option those\nkeys now fail with an InvalidArgumentError that names it.\n\nCloses #173",
          "timestamp": "2026-12-04T22:46:59-05:00",
          "tree_id": "f47959a5aca839c45a6a60028144e16de973f260",
          "url": "https://github.com/gfargo/git-scenarios/commit/541af1f6633d84b1a6f02321a41fab53ba67b507"
        },
        "date": 1796442492904,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "empty-repo",
            "value": 100,
            "unit": "ms",
            "extra": "median 4.58 ms (reported at the 100 ms noise floor)"
          },
          {
            "name": "dirty-many-files",
            "value": 778.66,
            "unit": "ms",
            "extra": "median 778.66 ms"
          },
          {
            "name": "large-repo",
            "value": 365.84,
            "unit": "ms",
            "extra": "median 365.84 ms"
          },
          {
            "name": "spinUpAll-serial-8",
            "value": 2070.31,
            "unit": "ms"
          },
          {
            "name": "spinUpAll-parallel-8",
            "value": 878.19,
            "unit": "ms"
          },
          {
            "name": "fixtures/createTempGitRepo",
            "value": 100,
            "unit": "ms",
            "extra": "median 4.31 ms (reported at the 100 ms noise floor)"
          },
          {
            "name": "fixtures/bulkCommits-25",
            "value": 100,
            "unit": "ms",
            "extra": "median 21.48 ms (reported at the 100 ms noise floor)"
          },
          {
            "name": "fixtures/bulkCommits-25-per-commit",
            "value": 1511.93,
            "unit": "ms",
            "extra": "median 1511.93 ms"
          },
          {
            "name": "fixtures/spinUp-large-repo",
            "value": 361.21,
            "unit": "ms",
            "extra": "median 361.21 ms"
          },
          {
            "name": "fixtures/spinUp-large-repo-cached",
            "value": 157.31,
            "unit": "ms",
            "extra": "median 157.31 ms"
          },
          {
            "name": "fixtures/spinUp-feature-pr-ready",
            "value": 428.99,
            "unit": "ms",
            "extra": "median 428.99 ms"
          },
          {
            "name": "fixtures/spinUp-feature-pr-ready-cached",
            "value": 100,
            "unit": "ms",
            "extra": "median 25.18 ms (reported at the 100 ms noise floor)"
          },
          {
            "name": "fixtures/parallel-8-bulkCommits-25",
            "value": 112.11,
            "unit": "ms",
            "extra": "median 112.11 ms"
          },
          {
            "name": "fixtures/parallel-8-bulkCommits-25-per-commit",
            "value": 1921.51,
            "unit": "ms",
            "extra": "median 1921.51 ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "GhFargo@gmail.com",
            "name": "Griffen Fargo",
            "username": "gfargo"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "44151011ff07acb9d57907f5b27d06d19195f953",
          "message": "feat: loose bulkCommits, custom rebase todos, inline describeWithScenario (#181)\n\n- bulkCommits({ loose: true }) raises fastimport.unpackLimit so every\n  object is written loose; the docs now say when fast-import packs.\n- startInteractiveRebase(onto, { todo }) and startInteractiveRebase({\n  onto, todo }) replace git's todo with the given lines and pin the\n  committer date of rewritten commits.\n- describeWithScenario in the jest, vitest, mocha and node:test adapters\n  takes a Scenario object or a bare Step as well as a name.\n\nCloses #175",
          "timestamp": "2026-12-04T22:59:00-05:00",
          "tree_id": "d322e5335748123f35419ae02164d52003c714a0",
          "url": "https://github.com/gfargo/git-scenarios/commit/44151011ff07acb9d57907f5b27d06d19195f953"
        },
        "date": 1796443220943,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "empty-repo",
            "value": 100,
            "unit": "ms",
            "extra": "median 6.18 ms (reported at the 100 ms noise floor)"
          },
          {
            "name": "dirty-many-files",
            "value": 800.64,
            "unit": "ms",
            "extra": "median 800.64 ms"
          },
          {
            "name": "large-repo",
            "value": 410.68,
            "unit": "ms",
            "extra": "median 410.68 ms"
          },
          {
            "name": "spinUpAll-serial-8",
            "value": 2151.48,
            "unit": "ms"
          },
          {
            "name": "spinUpAll-parallel-8",
            "value": 959.82,
            "unit": "ms"
          },
          {
            "name": "fixtures/createTempGitRepo",
            "value": 100,
            "unit": "ms",
            "extra": "median 5.78 ms (reported at the 100 ms noise floor)"
          },
          {
            "name": "fixtures/bulkCommits-25",
            "value": 100,
            "unit": "ms",
            "extra": "median 27.5 ms (reported at the 100 ms noise floor)"
          },
          {
            "name": "fixtures/bulkCommits-25-per-commit",
            "value": 1572.08,
            "unit": "ms",
            "extra": "median 1572.08 ms"
          },
          {
            "name": "fixtures/spinUp-large-repo",
            "value": 406.11,
            "unit": "ms",
            "extra": "median 406.11 ms"
          },
          {
            "name": "fixtures/spinUp-large-repo-cached",
            "value": 218.83,
            "unit": "ms",
            "extra": "median 218.83 ms"
          },
          {
            "name": "fixtures/spinUp-feature-pr-ready",
            "value": 453.49,
            "unit": "ms",
            "extra": "median 453.49 ms"
          },
          {
            "name": "fixtures/spinUp-feature-pr-ready-cached",
            "value": 100,
            "unit": "ms",
            "extra": "median 36.78 ms (reported at the 100 ms noise floor)"
          },
          {
            "name": "fixtures/parallel-8-bulkCommits-25",
            "value": 136.46,
            "unit": "ms",
            "extra": "median 136.46 ms"
          },
          {
            "name": "fixtures/parallel-8-bulkCommits-25-per-commit",
            "value": 2169.72,
            "unit": "ms",
            "extra": "median 2169.72 ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "GhFargo@gmail.com",
            "name": "Griffen Fargo",
            "username": "gfargo"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "eb713e308b626f8639ee9cde802335ecfcc923d3",
          "message": "feat: createBareRepo and the withBareRemote atom (#179)\n\n* feat: createBareRepo and the withBareRemote atom\n\ncreateBareRepo() makes a bare repository with HEAD written to\nrefs/heads/main (or the head given), so it doesn't depend on\ninit.defaultBranch. withBareRemote() creates one inside the fixture's\n.git, adds it as a remote and pushes the current branch with -u, giving\ntests a real remote to push to, fetch from and clone. Scenarios that use\nit are replayed instead of served from the template cache.\n\nCloses #172\n\n* test: give the clone an identity and compare native realpaths\n\nCI has no global git identity, and on Windows fs.realpathSync keeps 8.3\nshort names that the library resolves.\n\n* test: clone without autocrlf in the withBareRemote test\n\nWindows runners set core.autocrlf=true, so the clone checked README.md\nout with CRLF.",
          "timestamp": "2026-12-04T23:05:32-05:00",
          "tree_id": "78ebfe0177fd27fc669379963f7fa8f2d8c7f0aa",
          "url": "https://github.com/gfargo/git-scenarios/commit/eb713e308b626f8639ee9cde802335ecfcc923d3"
        },
        "date": 1796443615409,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "empty-repo",
            "value": 100,
            "unit": "ms",
            "extra": "median 5.88 ms (reported at the 100 ms noise floor)"
          },
          {
            "name": "dirty-many-files",
            "value": 794.82,
            "unit": "ms",
            "extra": "median 794.82 ms"
          },
          {
            "name": "large-repo",
            "value": 413.39,
            "unit": "ms",
            "extra": "median 413.39 ms"
          },
          {
            "name": "spinUpAll-serial-8",
            "value": 2168.46,
            "unit": "ms"
          },
          {
            "name": "spinUpAll-parallel-8",
            "value": 957.95,
            "unit": "ms"
          },
          {
            "name": "fixtures/createTempGitRepo",
            "value": 100,
            "unit": "ms",
            "extra": "median 5.34 ms (reported at the 100 ms noise floor)"
          },
          {
            "name": "fixtures/bulkCommits-25",
            "value": 100,
            "unit": "ms",
            "extra": "median 26.75 ms (reported at the 100 ms noise floor)"
          },
          {
            "name": "fixtures/bulkCommits-25-per-commit",
            "value": 1569.61,
            "unit": "ms",
            "extra": "median 1569.61 ms"
          },
          {
            "name": "fixtures/spinUp-large-repo",
            "value": 412.83,
            "unit": "ms",
            "extra": "median 412.83 ms"
          },
          {
            "name": "fixtures/spinUp-large-repo-cached",
            "value": 190.7,
            "unit": "ms",
            "extra": "median 190.7 ms"
          },
          {
            "name": "fixtures/spinUp-feature-pr-ready",
            "value": 457.48,
            "unit": "ms",
            "extra": "median 457.48 ms"
          },
          {
            "name": "fixtures/spinUp-feature-pr-ready-cached",
            "value": 100,
            "unit": "ms",
            "extra": "median 33.85 ms (reported at the 100 ms noise floor)"
          },
          {
            "name": "fixtures/parallel-8-bulkCommits-25",
            "value": 137.1,
            "unit": "ms",
            "extra": "median 137.1 ms"
          },
          {
            "name": "fixtures/parallel-8-bulkCommits-25-per-commit",
            "value": 2155.12,
            "unit": "ms",
            "extra": "median 2155.12 ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "41898282+github-actions[bot]@users.noreply.github.com",
            "name": "github-actions[bot]",
            "username": "github-actions[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "bc8e533bb947dc390c005e859d42db84a4ffc9f6",
          "message": "chore(main): release 1.7.0 (#170)\n\nCo-authored-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>",
          "timestamp": "2026-12-04T23:07:18-05:00",
          "tree_id": "4c6f8b24522fdc9b67d69173e52d748011e8d628",
          "url": "https://github.com/gfargo/git-scenarios/commit/bc8e533bb947dc390c005e859d42db84a4ffc9f6"
        },
        "date": 1796443740737,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "empty-repo",
            "value": 100,
            "unit": "ms",
            "extra": "median 10.65 ms (reported at the 100 ms noise floor)"
          },
          {
            "name": "dirty-many-files",
            "value": 783.94,
            "unit": "ms",
            "extra": "median 783.94 ms"
          },
          {
            "name": "large-repo",
            "value": 367.97,
            "unit": "ms",
            "extra": "median 367.97 ms"
          },
          {
            "name": "spinUpAll-serial-8",
            "value": 2096.43,
            "unit": "ms"
          },
          {
            "name": "spinUpAll-parallel-8",
            "value": 914.63,
            "unit": "ms"
          },
          {
            "name": "fixtures/createTempGitRepo",
            "value": 100,
            "unit": "ms",
            "extra": "median 4.35 ms (reported at the 100 ms noise floor)"
          },
          {
            "name": "fixtures/bulkCommits-25",
            "value": 100,
            "unit": "ms",
            "extra": "median 20.87 ms (reported at the 100 ms noise floor)"
          },
          {
            "name": "fixtures/bulkCommits-25-per-commit",
            "value": 1526.41,
            "unit": "ms",
            "extra": "median 1526.41 ms"
          },
          {
            "name": "fixtures/spinUp-large-repo",
            "value": 349,
            "unit": "ms",
            "extra": "median 349 ms"
          },
          {
            "name": "fixtures/spinUp-large-repo-cached",
            "value": 121.5,
            "unit": "ms",
            "extra": "median 121.5 ms"
          },
          {
            "name": "fixtures/spinUp-feature-pr-ready",
            "value": 430.1,
            "unit": "ms",
            "extra": "median 430.1 ms"
          },
          {
            "name": "fixtures/spinUp-feature-pr-ready-cached",
            "value": 100,
            "unit": "ms",
            "extra": "median 20.38 ms (reported at the 100 ms noise floor)"
          },
          {
            "name": "fixtures/parallel-8-bulkCommits-25",
            "value": 102.33,
            "unit": "ms",
            "extra": "median 102.33 ms"
          },
          {
            "name": "fixtures/parallel-8-bulkCommits-25-per-commit",
            "value": 1930.87,
            "unit": "ms",
            "extra": "median 1930.87 ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "41898282+github-actions[bot]@users.noreply.github.com",
            "name": "github-actions[bot]",
            "username": "github-actions[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "bc8e533bb947dc390c005e859d42db84a4ffc9f6",
          "message": "chore(main): release 1.7.0 (#170)\n\nCo-authored-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>",
          "timestamp": "2026-12-04T23:07:18-05:00",
          "tree_id": "4c6f8b24522fdc9b67d69173e52d748011e8d628",
          "url": "https://github.com/gfargo/git-scenarios/commit/bc8e533bb947dc390c005e859d42db84a4ffc9f6"
        },
        "date": 1796446470288,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "empty-repo",
            "value": 100,
            "unit": "ms",
            "extra": "median 6.05 ms (reported at the 100 ms noise floor)"
          },
          {
            "name": "dirty-many-files",
            "value": 795.48,
            "unit": "ms",
            "extra": "median 795.48 ms"
          },
          {
            "name": "large-repo",
            "value": 405.15,
            "unit": "ms",
            "extra": "median 405.15 ms"
          },
          {
            "name": "spinUpAll-serial-8",
            "value": 2112.9,
            "unit": "ms"
          },
          {
            "name": "spinUpAll-parallel-8",
            "value": 943.61,
            "unit": "ms"
          },
          {
            "name": "fixtures/createTempGitRepo",
            "value": 100,
            "unit": "ms",
            "extra": "median 5.56 ms (reported at the 100 ms noise floor)"
          },
          {
            "name": "fixtures/bulkCommits-25",
            "value": 100,
            "unit": "ms",
            "extra": "median 26.34 ms (reported at the 100 ms noise floor)"
          },
          {
            "name": "fixtures/bulkCommits-25-per-commit",
            "value": 1538.93,
            "unit": "ms",
            "extra": "median 1538.93 ms"
          },
          {
            "name": "fixtures/spinUp-large-repo",
            "value": 400.25,
            "unit": "ms",
            "extra": "median 400.25 ms"
          },
          {
            "name": "fixtures/spinUp-large-repo-cached",
            "value": 213.11,
            "unit": "ms",
            "extra": "median 213.11 ms"
          },
          {
            "name": "fixtures/spinUp-feature-pr-ready",
            "value": 441.09,
            "unit": "ms",
            "extra": "median 441.09 ms"
          },
          {
            "name": "fixtures/spinUp-feature-pr-ready-cached",
            "value": 100,
            "unit": "ms",
            "extra": "median 36.61 ms (reported at the 100 ms noise floor)"
          },
          {
            "name": "fixtures/parallel-8-bulkCommits-25",
            "value": 136.93,
            "unit": "ms",
            "extra": "median 136.93 ms"
          },
          {
            "name": "fixtures/parallel-8-bulkCommits-25-per-commit",
            "value": 2185.38,
            "unit": "ms",
            "extra": "median 2185.38 ms"
          }
        ]
      }
    ]
  }
}