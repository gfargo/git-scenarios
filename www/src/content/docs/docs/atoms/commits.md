---
title: Commits & Staging Atoms
description: stageFiles, unstageFiles, commit, addCommit, emptyCommit, amendCommit, and bulkCommits (one git fast-import for a whole run of commits).
---

## `stageFiles(...paths)`

`git add .` (no args) or `git add <paths>`.

```ts
stageFiles()              // git add .
stageFiles('src/app.ts')  // git add src/app.ts
```

## `unstageFiles(...paths)`

The inverse of `stageFiles`. With no args, resets the index (`git reset`); with paths, uses `git restore --staged`.

```ts
chain(
  writeFiles({ 'a.ts': 'a', 'b.ts': 'b' }),
  stageFiles(),                    // both staged
  unstageFiles('b.ts'),            // a still staged, b unstaged
)
```

Useful for assembling partial-stage states where some files are staged and others aren't — a very common real-world worktree shape.

## `commit(message, { date? })`

Commit the staged set. Does not stage anything first.

```ts
chain(
  writeFiles({ 'x.ts': 'x\n' }),
  stageFiles('x.ts'),
  commit('feat: add x'),
)
```

## `addCommit({ message, files?, date? })`

The workhorse: write files + stage all + commit in one atom.

```ts
addCommit({
  message: 'feat: add widget',
  files: { 'src/widget.ts': 'export const widget = {}\n' },
  date: '2024-01-15T12:00:00Z',  // optional: pin author/committer date
})
```

## `emptyCommit(message, { date? })`

`--allow-empty` commit. Useful for "N commits" scenarios where content doesn't matter.

```ts
repeat(20, (i) => emptyCommit(`commit ${i + 1}`))
```

## `amendCommit({ message? })`

`git commit --amend`. With `message`, rewrites the subject; without, keeps existing (`--no-edit`).

```ts
chain(
  addCommit({ message: 'wip' }),
  writeFiles({ 'src/fix.ts': 'fixed\n' }),
  stageFiles('src/fix.ts'),
  amendCommit({ message: 'feat: proper message' }),
)
```

## `bulkCommits(specs, options?)`

Produce N commits through **one `git fast-import` process**. The SHAs are the same as a `chain(...specs.map(addCommit))`, but the run costs 6 git processes in total instead of 2 per commit. Specs without `files` are committed `--allow-empty`.

```ts
bulkCommits([
  { message: 'feat: a', files: { 'a.ts': 'a\n' } },
  { message: 'feat: b', files: { 'b.ts': 'b\n' } },
  { message: 'milestone' },                            // empty commit
  { message: 'old', date: '2024-01-15T12:00:00Z' },    // pinned date
])
```

Messages get the same whitespace cleanup as `git commit -m`. Dates come off the same deterministic commit clock, and atoms that follow continue it. Scopes like `withAuthor` are respected.

**When it falls back to `git commit`.** Whenever fast-import could produce different bytes, `bulkCommits` commits one spec at a time instead, so the result is always what `git add . && git commit` gives. That happens with:
- a dirty work tree or index (`git add .` would sweep it into the first commit), detached HEAD, or a merge/rebase/cherry-pick/revert in progress
- installed `pre-commit`, `prepare-commit-msg`, `commit-msg` or `post-commit` hooks
- `commit.gpgsign`, `commit.cleanup`, `i18n.commitEncoding`, `core.attributesFile`, a root `.gitattributes` or `info/attributes`
- `\r` in content, a spec that writes `.gitignore`/`.gitattributes`, or a path that is ignored
- a `date` that isn't ISO-8601 with an explicit timezone

| Option | Effect |
|---|---|
| `hooks: undefined` (default) | fast-import unless commit hooks are installed, in which case they fire |
| `hooks: true` | always `git commit` per spec, so hooks fire |
| `hooks: false` | fast-import even with hooks installed; they don't run |

Two side effects differ on the fast path: reflogs get one `fast-import` entry for the run rather than one per commit, and the objects land in a pack.

For small numbers of commits with distinct logic, prefer `chain(...)` of `addCommit` atoms for clearer intent. Reach for `bulkCommits` for any run longer than a few commits. See [Performance](/docs/guides/performance/).

## Date pinning

Every commit-producing atom accepts an optional `date`. Pair with `daysAgo(n)`:

```ts
addCommit({ message: 'old commit', date: daysAgo(30) })
```
