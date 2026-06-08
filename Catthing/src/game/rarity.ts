import type { Rarity } from './types'

/** Rarity tiers ordered from most common to rarest. */
export const RARITY_ORDER: Rarity[] = [
  'common',
  'uncommon',
  'rare',
  'epic',
  'legendary',
]

export const RARITY_RANK: Record<Rarity, number> = {
  common: 0,
  uncommon: 1,
  rare: 2,
  epic: 3,
  legendary: 4,
}

export const RARITY_LABEL: Record<Rarity, string> = {
  common: 'Common',
  uncommon: 'Uncommon',
  rare: 'Rare',
  epic: 'Epic',
  legendary: 'Legendary',
}

/** Badge / accent colour per tier. */
export const RARITY_COLOR: Record<Rarity, string> = {
  common: '#9BA58C', // muted sage
  uncommon: '#5BA46A', // green
  rare: '#4C8FCB', // blue
  epic: '#9B6FD0', // purple
  legendary: '#E0A93B', // gold
}

/**
 * Relative weight of each rarity tier for a session of `minutes` length.
 * Longer sessions shift probability toward rarer tiers; legendary stays
 * special even at the practical 2-hour ceiling.
 */
export function rarityWeights(minutes: number): Record<Rarity, number> {
  const t = Math.max(0, Math.min(minutes, 120)) / 120 // 0..1
  return {
    common: Math.max(3, 60 - 52 * t),
    uncommon: 22 + 8 * t,
    rare: 8 + 22 * t,
    epic: 1.5 + 12 * t,
    legendary: 0.4 + 6 * t,
  }
}

/** Normalised probability (0..1) of each tier for a session of `minutes`. */
export function rarityOdds(minutes: number): Record<Rarity, number> {
  const w = rarityWeights(minutes)
  const total = RARITY_ORDER.reduce((sum, r) => sum + w[r], 0)
  return {
    common: w.common / total,
    uncommon: w.uncommon / total,
    rare: w.rare / total,
    epic: w.epic / total,
    legendary: w.legendary / total,
  }
}

/** Roll a single rarity tier weighted by focus duration. */
export function rollRarity(minutes: number, rng: () => number = Math.random): Rarity {
  const w = rarityWeights(minutes)
  const total = RARITY_ORDER.reduce((sum, r) => sum + w[r], 0)
  let roll = rng() * total
  for (const r of RARITY_ORDER) {
    roll -= w[r]
    if (roll <= 0) return r
  }
  return 'common'
}

/** The rarest tier among a set of rarities (used for a cat's overall rating). */
export function maxRarity(rarities: Rarity[]): Rarity {
  return rarities.reduce<Rarity>(
    (best, r) => (RARITY_RANK[r] > RARITY_RANK[best] ? r : best),
    'common',
  )
}

/** Combined chance of landing rare-or-better, as a 0..1 probability. */
export function rarePlusChance(minutes: number): number {
  const odds = rarityOdds(minutes)
  return odds.rare + odds.epic + odds.legendary
}
