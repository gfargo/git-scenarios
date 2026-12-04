/**
 * Shared shaping for bench-results.json entries
 * (github-action-benchmark, customSmallerIsBetter).
 *
 * CI fails when a value exceeds 1.5x its stored baseline. On shared
 * runners a single git process jitters by several milliseconds, so a
 * case that takes 4 ms trips that ratio on noise alone. Values below
 * NOISE_FLOOR_MS are reported as the floor; the measured median stays
 * in `extra`, which the benchmark chart shows on hover. A case only
 * alerts once it is slower than 1.5x the floor (150 ms).
 *
 * 25 ms was too low: on shared runners bulkCommits(25) varies between
 * about 20 and 45 ms, which still tripped the ratio on a docs-only PR.
 */
export const NOISE_FLOOR_MS = 100

export function benchEntry(name, ms) {
  const measured = Number(ms.toFixed(2))
  return {
    name,
    unit: 'ms',
    value: Math.max(measured, NOISE_FLOOR_MS),
    extra: `median ${measured} ms${measured < NOISE_FLOOR_MS ? ` (reported at the ${NOISE_FLOOR_MS} ms noise floor)` : ''}`,
  }
}
