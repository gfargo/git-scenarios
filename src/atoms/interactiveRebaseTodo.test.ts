/**
 * startInteractiveRebase with a custom todo (#175).
 */

import { existsSync, readFileSync } from 'fs'
import { join } from 'path'

import { createTempGitRepo, type TempGitRepo } from '../tempGitRepo'
import { addCommit } from './addCommit'
import { chain } from './chain'
import { abortRebase, startInteractiveRebase } from './rebase'

async function withHistory(callback: (repo: TempGitRepo, sha: Record<string, string>) => Promise<void>) {
  const repo = await createTempGitRepo()
  try {
    await chain(
      addCommit({ message: 'base', files: { 'a.txt': '0\n' } }),
      addCommit({ message: 'one', files: { 'a.txt': '1\n' } }),
      addCommit({ message: 'two', files: { 'b.txt': 'b\n' } }),
      addCommit({ message: 'three', files: { 'a.txt': '3\n' } }),
    )(repo)
    const rev = async (r: string) => (await repo.git.revparse([r])).trim()
    await callback(repo, { one: await rev('HEAD~2'), two: await rev('HEAD~1'), three: await rev('HEAD') })
  } finally {
    await repo.cleanup()
  }
}

const gitDir = (repo: TempGitRepo) => join(repo.path, '.git')
const done = (repo: TempGitRepo) =>
  readFileSync(join(gitDir(repo), 'rebase-merge', 'done'), 'utf8').trim().split('\n')

describe('startInteractiveRebase with a custom todo', () => {
  it('stops at a reword that conflicts', async () => {
    await withHistory(async (repo, sha) => {
      await startInteractiveRebase({
        onto: 'HEAD~3',
        todo: [`reword ${sha.three}`, `pick ${sha.one}`, `pick ${sha.two}`],
      })(repo)

      expect(existsSync(join(gitDir(repo), 'rebase-merge', 'interactive'))).toBe(true)
      expect(done(repo).pop()).toMatch(new RegExp(`^reword ${sha.three}`))
      const status = await repo.git.status()
      expect(status.conflicted).toEqual(['a.txt'])
      await abortRebase()(repo)
    })
  })

  it('stops at a break, with the rest of the todo left', async () => {
    await withHistory(async (repo, sha) => {
      await startInteractiveRebase('HEAD~3', {
        todo: [`pick ${sha.one}`, 'break', `pick ${sha.two}`, `pick ${sha.three}`],
      })(repo)

      expect((await repo.git.revparse(['HEAD'])).trim()).toBe(sha.one)
      const todo = readFileSync(join(gitDir(repo), 'rebase-merge', 'git-rebase-todo'), 'utf8')
      expect(todo).toContain(`pick ${sha.two}`)
      expect(todo).toContain(`pick ${sha.three}`)
    })
  })

  it('accepts abbreviated SHAs and refs', async () => {
    await withHistory(async (repo, sha) => {
      await startInteractiveRebase('HEAD~3', { todo: [`pick ${sha.one.slice(0, 7)}`, 'pick HEAD~1', 'break'] })(repo)
      expect((await repo.git.revparse(['HEAD'])).trim()).toBe(sha.two)
    })
  })

  it('writes reordered commits with deterministic dates', async () => {
    const heads: string[] = []
    for (let i = 0; i < 2; i++) {
      await withHistory(async (repo, sha) => {
        await startInteractiveRebase('HEAD~3', { todo: [`pick ${sha.two}`, `pick ${sha.one}`, 'break'] })(repo)
        const log = await repo.git.raw(['log', '--format=%s', '-3'])
        expect(log.trim().split('\n')).toEqual(['one', 'two', 'base'])
        heads.push((await repo.git.revparse(['HEAD'])).trim())
      })
    }
    expect(heads[0]).toBe(heads[1])
  })

  it('throws when the todo runs to the end', async () => {
    await withHistory(async (repo, sha) => {
      const attempt = startInteractiveRebase('HEAD~3', {
        todo: [`pick ${sha.one}`, `pick ${sha.two}`, `pick ${sha.three}`],
      })(repo)
      await expect(attempt).rejects.toThrow(/ran to the end/)
      expect(existsSync(join(gitDir(repo), 'rebase-merge'))).toBe(false)
    })
  })

  it('keeps the default behaviour without a todo', async () => {
    await withHistory(async (repo, sha) => {
      await startInteractiveRebase('HEAD~3')(repo)
      expect(done(repo)[0]).toMatch(new RegExp(`^edit ${sha.one}`))
    })
  })
})
