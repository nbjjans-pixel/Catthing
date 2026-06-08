import type { AnyPart, PartDef, FurDef, Category } from '../types'
import { FUR_COLORS } from './furColors'
import { HEADS } from './heads'
import { EYES } from './eyes'
import { BODIES } from './bodies'
import { PAWS } from './paws'
import { TAILS } from './tails'
import { ACCESSORIES } from './accessories'

/** Display order for the trait categories. */
export const CATEGORY_ORDER: Category[] = [
  'furColor',
  'head',
  'eyes',
  'body',
  'paws',
  'tail',
  'accessory',
]

export const CATEGORY_LABEL: Record<Category, string> = {
  furColor: 'Fur Colours',
  head: 'Head & Ears',
  eyes: 'Eyes',
  body: 'Body Details',
  paws: 'Paws',
  tail: 'Tails',
  accessory: 'Accessories',
}

/** All variants grouped by category, in display order within each group. */
export const PART_GROUPS: Record<Category, AnyPart[]> = {
  furColor: FUR_COLORS,
  head: HEADS,
  eyes: EYES,
  body: BODIES,
  paws: PAWS,
  tail: TAILS,
  accessory: ACCESSORIES,
}

export const ALL_PARTS: AnyPart[] = CATEGORY_ORDER.flatMap((c) => PART_GROUPS[c])

const BY_ID = new Map<string, AnyPart>(ALL_PARTS.map((p) => [p.id, p]))

export function getPart(id: string): AnyPart | undefined {
  return BY_ID.get(id)
}

/** Resolve a fur colour by id, falling back to the first coat. */
export function getFur(id: string): FurDef {
  const p = BY_ID.get(id)
  if (p && p.category === 'furColor') return p as FurDef
  return FUR_COLORS[0]
}

/** Resolve a non-colour render part by id. */
export function getRenderPart(id: string): PartDef | undefined {
  const p = BY_ID.get(id)
  if (p && p.category !== 'furColor') return p as PartDef
  return undefined
}

/** Parts that exist for generation but aren't shown as collectibles. */
export const HIDDEN_PART_IDS = new Set<string>(['acc-none'])

/** Parts that count toward Collection completion. */
export const COLLECTIBLE_PARTS = ALL_PARTS.filter((p) => !HIDDEN_PART_IDS.has(p.id))
export const TOTAL_COLLECTIBLE = COLLECTIBLE_PARTS.length

/** Number of a player's discovered ids that count toward completion. */
export function discoveredCount(discovered: Iterable<string>): number {
  let n = 0
  for (const id of discovered) {
    if (!HIDDEN_PART_IDS.has(id) && BY_ID.has(id)) n += 1
  }
  return n
}

export const TOTAL_PARTS = ALL_PARTS.length

export {
  FUR_COLORS,
  HEADS,
  EYES,
  BODIES,
  PAWS,
  TAILS,
  ACCESSORIES,
}
