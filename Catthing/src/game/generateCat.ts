import type { AnyPart, Cat, CatTraits, Category } from './types'
import { PART_GROUPS, CATEGORY_ORDER, getPart } from './parts'
import { rollRarity, maxRarity, RARITY_RANK, RARITY_ORDER } from './rarity'

/** A generated cat before the player has named and adopted it. */
export type CatDraft = Omit<Cat, 'id' | 'name' | 'adoptedAt'>

/**
 * Pick a variant for a category: roll a rarity weighted by focus duration, then
 * choose uniformly among that category's variants of that rarity. If the rolled
 * tier has no variants, step down to the nearest lower tier that does.
 */
function pickVariant(category: Category, minutes: number, rng: () => number): AnyPart {
  const parts = PART_GROUPS[category]
  const rolled = rollRarity(minutes, rng)
  let rank = RARITY_RANK[rolled]
  let candidates = parts.filter((p) => p.rarity === rolled)
  while (candidates.length === 0 && rank > 0) {
    rank -= 1
    const tier = RARITY_ORDER[rank]
    candidates = parts.filter((p) => p.rarity === tier)
  }
  if (candidates.length === 0) candidates = parts
  return candidates[Math.floor(rng() * candidates.length)]
}

/**
 * Procedurally generate a cat for a completed focus session. Each of the seven
 * trait categories rolls independently; the cat's overall rarity is its rarest
 * trait.
 */
export function generateCat(
  minutes: number,
  task: string,
  rng: () => number = Math.random,
): CatDraft {
  const traits = {} as CatTraits
  for (const category of CATEGORY_ORDER) {
    traits[category] = pickVariant(category, minutes, rng).id
  }
  const rarities = CATEGORY_ORDER.map((c) => getPart(traits[c])?.rarity ?? 'common')
  return {
    task: task.trim() || 'a focus session',
    focusMinutes: minutes,
    rarity: maxRarity(rarities),
    traits,
  }
}
