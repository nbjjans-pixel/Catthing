import type { ReactNode } from 'react'

/** The five rarity tiers, ordered from most to least common. */
export type Rarity = 'common' | 'uncommon' | 'rare' | 'epic' | 'legendary'

/** Every customizable trait category on a cat. */
export type Category =
  | 'furColor'
  | 'head'
  | 'eyes'
  | 'body'
  | 'paws'
  | 'tail'
  | 'accessory'

/**
 * A fur palette drives how the whole cat is coloured. Parts receive this so
 * inner ears, stripes and shadows all stay in the same colour family.
 */
export interface FurPalette {
  /** Main coat colour. */
  base: string
  /** Darker shade for inner ears, stripes and shading. */
  shade: string
  /** Lighter colour for belly, chest and muzzle. */
  belly: string
  /** Optional gradient (used by legendary coats like Galaxy / Golden). */
  gradient?: {
    id: string
    stops: { offset: string; color: string }[]
  }
}

/**
 * A renderer for a non-colour part. Receives the active fur palette and returns
 * SVG nodes positioned inside the shared 240×240 viewBox.
 */
export type PartRenderer = (fur: FurPalette) => ReactNode

/** A single discoverable part variant (everything except fur colours). */
export interface PartDef {
  id: string
  category: Exclude<Category, 'furColor'>
  name: string
  rarity: Rarity
  render: PartRenderer
}

/** A discoverable fur colour. */
export interface FurDef {
  id: string
  category: 'furColor'
  name: string
  rarity: Rarity
  palette: FurPalette
}

export type AnyPart = PartDef | FurDef

/** The seven trait ids that fully describe a generated cat. */
export interface CatTraits {
  furColor: string
  head: string
  eyes: string
  body: string
  paws: string
  tail: string
  accessory: string
}

/** A fully realised, adopted cat living in the player's Home. */
export interface Cat {
  id: string
  name: string
  /** What the player was focusing on during the session that earned this cat. */
  task: string
  /** Planned (uninterrupted) focus length in minutes. */
  focusMinutes: number
  /** Adoption timestamp (ms since epoch). */
  adoptedAt: number
  /** Overall rarity rating, derived from the rarest trait. */
  rarity: Rarity
  traits: CatTraits
}
