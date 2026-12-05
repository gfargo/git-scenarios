/**
 * Where a new repo goes: the `dir` and `parent` options of
 * `createTempGitRepo`. Kept out of `tempGitRepo.ts` so it stays off that
 * entry point's public surface.
 */

import { mkdir, mkdtemp, readdir, realpath } from 'fs/promises'
import { tmpdir } from 'os'
import { join, resolve } from 'path'

import { InvalidArgumentError } from './errors'
import type { CreateTempGitRepoOptions } from './tempGitRepo'

const TEMP_PREFIX = 'git-scenarios-'

/**
 * Create the empty directory a new repo goes in, as the `dir` and
 * `parent` options say (a fresh temp directory by default), and return
 * its canonical path.
 *
 * Shared by `createTempGitRepo` and the scenario cache, which copies a
 * template into the directory instead of running `git init`.
 */
export async function allocateRepoDir(options: CreateTempGitRepoOptions = {}): Promise<string> {
  const { dir, parent } = options
  if (dir !== undefined && parent !== undefined) {
    throw new InvalidArgumentError({
      parameterName: 'dir',
      constraint: 'pass either dir or parent, not both',
      atomName: 'createTempGitRepo',
    })
  }
  if (dir !== undefined) {
    const target = resolve(dir)
    let entries: string[] | undefined
    try {
      entries = await readdir(target)
    } catch (err) {
      const code = (err as NodeJS.ErrnoException).code
      if (code === 'ENOTDIR') {
        throw new InvalidArgumentError({
          parameterName: 'dir',
          constraint: `${target} is a file, not a directory`,
          atomName: 'createTempGitRepo',
        })
      }
      if (code !== 'ENOENT') throw err
    }
    if (entries && entries.length > 0) {
      throw new InvalidArgumentError({
        parameterName: 'dir',
        constraint: `${target} is not empty`,
        atomName: 'createTempGitRepo',
      })
    }
    await mkdir(target, { recursive: true })
    return realpath(target)
  }
  const base = parent !== undefined ? resolve(parent) : tmpdir()
  if (parent !== undefined) await mkdir(base, { recursive: true })
  return realpath(await mkdtemp(join(base, TEMP_PREFIX)))
}
