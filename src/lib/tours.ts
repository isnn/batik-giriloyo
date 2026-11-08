/** Rombongan pricing: a flat fee per block of 5 people. */
export const GROUP_BLOCK = 5
export const GROUP_PRICE = 250_000

/**
 * Total and per-person cost for a group. Every started block of 5 costs the flat
 * fee; with fewer than 5 people the one block is split among those attending.
 */
export function groupPrice(people: number): { total: number; each: number } {
  const n = Math.max(1, Math.trunc(people) || 1)
  const total = Math.ceil(n / GROUP_BLOCK) * GROUP_PRICE
  return { total, each: Math.round(total / n) }
}
