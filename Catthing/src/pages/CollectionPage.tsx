import { useGameStore } from '../store/useGameStore'
import { CatPortrait, NEUTRAL_TRAITS } from '../components/CatPortrait'
import {
  PART_GROUPS,
  CATEGORY_ORDER,
  CATEGORY_LABEL,
  HIDDEN_PART_IDS,
  TOTAL_COLLECTIBLE,
  discoveredCount,
} from '../game/parts'
import { RARITY_COLOR, RARITY_LABEL } from '../game/rarity'
import type { Category, CatTraits } from '../game/types'

function previewTraits(category: Category, id: string): CatTraits {
  const t: CatTraits = { ...NEUTRAL_TRAITS }
  t[category] = id
  return t
}

export function CollectionPage() {
  const discovered = useGameStore((s) => s.discovered)
  const found = new Set(discovered)
  const totalFound = discoveredCount(found)
  const overallPct = Math.round((totalFound / TOTAL_COLLECTIBLE) * 100)

  return (
    <>
      <div className="page-head">
        <h1>Collection</h1>
        <p>
          Every cosmetic part you've discovered across all your cats. Keep focusing to fill in the
          silhouettes — the rarest parts only show up on long sessions.
        </p>
      </div>

      <div className="stats">
        <div className="stat">
          <div className="stat__value">
            {totalFound}/{TOTAL_COLLECTIBLE}
          </div>
          <div className="stat__label">Parts discovered</div>
        </div>
        <div className="stat" style={{ flex: 2, minWidth: 220 }}>
          <div className="row-between" style={{ marginBottom: 10 }}>
            <span className="stat__label">Overall completion</span>
            <span className="stat__value" style={{ fontSize: '1.1rem' }}>
              {overallPct}%
            </span>
          </div>
          <div className="progress" style={{ maxWidth: 'none' }}>
            <div className="progress__fill" style={{ width: `${overallPct}%` }} />
          </div>
        </div>
      </div>

      {CATEGORY_ORDER.map((category) => {
        const parts = PART_GROUPS[category].filter((p) => !HIDDEN_PART_IDS.has(p.id))
        const foundHere = parts.filter((p) => found.has(p.id)).length
        const pct = Math.round((foundHere / parts.length) * 100)

        return (
          <section className="collection__group" key={category}>
            <div className="collection__group-head">
              <h2>{CATEGORY_LABEL[category]}</h2>
              <span className="count">
                {foundHere}/{parts.length}
              </span>
              <div className="progress">
                <div className="progress__fill" style={{ width: `${pct}%` }} />
              </div>
            </div>

            <div className="part-grid">
              {parts.map((part) => {
                const isFound = found.has(part.id)
                return (
                  <div
                    key={part.id}
                    className={`part-card${isFound ? '' : ' part-card--locked'}`}
                    title={isFound ? `${part.name} · ${RARITY_LABEL[part.rarity]}` : 'Undiscovered'}
                  >
                    {isFound && (
                      <span
                        className="part-card__rarity-dot"
                        style={{ background: RARITY_COLOR[part.rarity] }}
                      />
                    )}
                    <div className="part-card__portrait">
                      <CatPortrait
                        traits={previewTraits(category, part.id)}
                        size={104}
                        silhouette={!isFound}
                        title={isFound ? part.name : 'undiscovered part'}
                      />
                    </div>
                    <div className="part-card__name">{isFound ? part.name : '???'}</div>
                  </div>
                )
              })}
            </div>
          </section>
        )
      })}
    </>
  )
}
