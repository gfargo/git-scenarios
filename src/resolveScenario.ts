/**
 * Internal helper: look up a scenario by name in the mutable registry,
 * throwing a friendly error (with the list of available names) if it's
 * not found. Used by every public entry point that takes a scenario
 * name string — keeps the error message consistent across
 * `spinUpScenario`, `fromScenario`, the Jest adapter, and any future
 * framework adapters.
 */

import type { Step } from './atoms/types'
import type { Scenario } from './scenarios/types'
import { ScenarioNotFoundError } from './errors'
import { findRegistered, listRegistered } from './registry'

/**
 * Resolve a scenario name to a registered `Scenario`, or throw with
 * the list of available names so the caller can spot a typo.
 *
 * The caller can pass an `origin` label to attribute the error to a
 * specific entry point (e.g. `'describeWithScenario'`,
 * `'spinUpScenario'`) — useful when the same lookup happens through
 * multiple wrappers.
 */
// eslint-disable-next-line @typescript-eslint/no-unused-vars
export function resolveScenario(name: string, _origin?: string): Scenario {
  const scenario = findRegistered(name)
  if (!scenario) {
    const availableScenarios = listRegistered().map((s) => s.name)
    throw new ScenarioNotFoundError(name, availableScenarios)
  }
  return scenario
}

/**
 * What `describeWithScenario` accepts: a registered scenario's name, a
 * `Scenario` object (for instance from `defineScenario`, registered or
 * not), or a bare `Step` such as a `chain(...)` of atoms.
 */
export type ScenarioSource = string | Scenario | Step

/**
 * Resolve a {@link ScenarioSource} to the step that builds the repo.
 * Names go through {@link resolveScenario}.
 */
export function resolveScenarioSource(source: ScenarioSource, origin?: string): Step {
  if (typeof source === 'string') return resolveScenario(source, origin).setup
  if (typeof source === 'function') return source
  return source.setup
}

/** The name shown in a `describe` title: the scenario's name, or `inline` for a bare step. */
export function scenarioLabel(source: ScenarioSource): string {
  if (typeof source === 'string') return source
  if (typeof source === 'function') return 'inline'
  return source.name
}
