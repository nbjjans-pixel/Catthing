import { RARITY_LABEL } from '../game/rarity'
import type { Rarity } from '../game/types'

export function RarityBadge({ rarity }: { rarity: Rarity }) {
  return (
    <span className="rarity" data-rarity={rarity}>
      {RARITY_LABEL[rarity]}
    </span>
  )
}
