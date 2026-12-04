---
title: Hermetic git config
description: Keep developers' global git config and git's hook environment out of your test runs with @gfargo/git-scenarios/setup.
---

Your global and system git config apply to every repo a test suite creates, and so do some environment variables:

- **`commit.gpgsign=true`** runs gpg on every commit the code under test makes. With a passphrase prompt or a hardware key, each commit blocks: local runs time out while CI passes.
- **`init.defaultBranch`, `core.hooksPath`, `merge.conflictStyle`, `core.autocrlf`** change what tests see, differently on each machine.
- **Running tests from a git hook** (`pre-commit`, `pre-push`) exports `GIT_DIR` and `GIT_INDEX_FILE`. Every git call your tests make then goes to the hook's repository instead of the fixture.

`@gfargo/git-scenarios/setup` makes the run hermetic.

## What it does

- Points `GIT_CONFIG_GLOBAL` at a fresh temp file with:
  - `user.name = Git Scenarios Test`, `user.email = test@git-scenarios.dev`
  - `commit.gpgsign = false`, `tag.gpgsign = false`
  - `init.defaultBranch = main`
- Sets `GIT_CONFIG_NOSYSTEM=1`, so the system file is skipped.
- Clears the variables that redirect git or inject config and identity: `GIT_DIR`, `GIT_WORK_TREE`, `GIT_INDEX_FILE`, `GIT_OBJECT_DIRECTORY`, `GIT_ALTERNATE_OBJECT_DIRECTORIES`, `GIT_COMMON_DIR`, `GIT_NAMESPACE`, `GIT_PREFIX`, `GIT_CONFIG`, `GIT_CONFIG_PARAMETERS`, `GIT_CONFIG_COUNT`/`KEY_n`/`VALUE_n`, `GIT_CONFIG_SYSTEM`, `GIT_AUTHOR_*`, `GIT_COMMITTER_*`, `EMAIL`.
- Removes the temp file when the process exits.
- Applies once per process tree: a child process that inherits the environment reuses the parent's file.

## Wire it into your runner

Load it **where the environment reaches the processes that run git**.

### Jest

```js
// jest.config.js
module.exports = {
  globalSetup: '@gfargo/git-scenarios/setup',
}
```

:::caution[Use `globalSetup`, not `setupFiles`]
Jest gives each test file a sandboxed copy of `process.env`. A variable set in `setupFiles` is visible inside the test, but **processes the test spawns never see it**, and those are exactly the git processes this is for. `globalSetup` runs in the parent before workers start, so they inherit the environment.
:::

### Vitest

```ts
// vitest.config.ts
import { defineConfig } from 'vitest/config'

export default defineConfig({
  test: {
    globalSetup: ['@gfargo/git-scenarios/setup'],
  },
})
```

### node:test

```bash
node --import @gfargo/git-scenarios/setup --test
```

### Mocha and AVA

```bash
mocha --require @gfargo/git-scenarios/setup
```

For AVA, add `"@gfargo/git-scenarios/setup"` to `require` in your AVA config.

## The function form

If you already have a global setup file, call `useHermeticGitConfig()` from it:

```ts
import { useHermeticGitConfig } from '@gfargo/git-scenarios'

export default async function globalSetup() {
  const hermetic = useHermeticGitConfig({
    config: { 'merge.conflictStyle': 'merge' }, // extra or overridden entries
    // clearEnv: false,                         // keep GIT_* variables as they are
  })
  return () => hermetic.restore() // vitest teardown; for jest, call it in globalTeardown
}
```

`restore()` puts back every variable the call changed and deletes the temp file. `DEFAULT_HERMETIC_CONFIG` and `HERMETIC_CLEARED_ENV` are exported if you want to inspect or extend them.

## Limits

- `GIT_CONFIG_GLOBAL` needs **git 2.32 or later**. Older git ignores it and still reads `~/.gitconfig`. The system-file skip and the cleared variables work on every version.
- Git calls the library makes itself go through simple-git, which refuses `GIT_CONFIG_GLOBAL` as unsafe. Repos the library builds get their identity and signing settings from the repo-local `.git/config` that `createTempGitRepo` writes. The setup is for **your code under test** and any repos you build by hand.
