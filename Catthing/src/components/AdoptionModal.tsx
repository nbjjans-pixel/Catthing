import { useMemo, useState } from 'react'
import { CatPortrait } from './CatPortrait'
import { RarityBadge } from './RarityBadge'
import { traitEntries } from '../game/traits'
import { RARITY_COLOR, RARITY_RANK } from '../game/rarity'
import type { CatDraft } from '../game/generateCat'

const NAME_IDEAS = [
  'Mochi', 'Biscuit', 'Pepper', 'Sage', 'Clover', 'Miso', 'Hazel',
  'Pumpkin', 'Waffle', 'Noodle', 'Olive', 'Tofu', 'Maple', 'Bean',
  'Cinnamon', 'Pickle', 'Marshmallow', 'Pesto', 'Juniper', 'Suki',
]

interface AdoptionModalProps {
  draft: CatDraft
  onAdopt: (name: string) => void
}

export function AdoptionModal({ draft, onAdopt }: AdoptionModalProps) {
  const suggestion = useMemo(
    () => NAME_IDEAS[Math.floor(Math.random() * NAME_IDEAS.length)],
    [],
  )
  const [name, setName] = useState('')
  const entries = traitEntries(draft.traits)
  const fancy = RARITY_RANK[draft.rarity] >= RARITY_RANK.epic

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onAdopt(name.trim() || suggestion)
  }

  return (
    <div className="modal__backdrop">
      <div className="modal">
        {fancy && (
          <div className="sparkles" aria-hidden>
            <span style={{ left: '14%', top: '30%', animationDelay: '0s' }}>✨</span>
            <span style={{ left: '82%', top: '24%', animationDelay: '0.5s' }}>⭐</span>
            <span style={{ left: '24%', top: '60%', animationDelay: '1.1s' }}>✨</span>
            <span style={{ left: '74%', top: '64%', animationDelay: '1.6s' }}>💫</span>
          </div>
        )}

        <div className="modal__eyebrow">Session complete · {draft.focusMinutes} min focused</div>
        <h2 className="modal__title">You adopted a cat!</h2>

        <div className={`modal__portrait${fancy ? ' modal__portrait--legendary' : ''}`}>
          <CatPortrait traits={draft.traits} size={196} title="your new cat" />
        </div>

        <div style={{ marginTop: 14 }}>
          <RarityBadge rarity={draft.rarity} />
        </div>

        <div className="modal__traits">
          {entries.map((e) => (
            <span className="trait-chip" key={e.category}>
              <span className="tdot" style={{ background: RARITY_COLOR[e.part.rarity] }} />
              {e.part.name}
            </span>
          ))}
        </div>

        <form className="modal__name-form" onSubmit={handleSubmit}>
          <input
            className="input"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder={`Name your cat… (e.g. ${suggestion})`}
            maxLength={24}
            autoFocus
          />
          <button type="submit" className="btn btn--primary btn--block btn--lg">
            Welcome home 🏡
          </button>
        </form>
      </div>
    </div>
  )
}
