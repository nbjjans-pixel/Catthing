import { CATEGORY_ORDER, CATEGORY_LABEL, getPart } from './parts'
import type { AnyPart, CatTraits, Category } from './types'

export interface TraitEntry {
  category: Category
  label: string
  part: AnyPart
}

/** Resolve a cat's traits into ordered { category, label, part } entries. */
export function traitEntries(traits: CatTraits): TraitEntry[] {
  return CATEGORY_ORDER.map((category) => {
    const part = getPart(traits[category])
    return {
      category,
      label: CATEGORY_LABEL[category],
      part: part ?? getPart(CATEGORY_ORDER[0])!,
    }
  })
}
