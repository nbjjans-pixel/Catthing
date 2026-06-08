import { useState } from 'react'
import type { View } from '../navigation'
import { useGameStore } from '../store/useGameStore'
import { CatPortrait, NEUTRAL_TRAITS } from '../components/CatPortrait'
import { RarityBadge } from '../components/RarityBadge'
import { traitEntries } from '../game/traits'
import { RARITY_COLOR, RARITY_LABEL, RARITY_RANK } from '../game/rarity'
import type { Cat } from '../game/types'

function CatDetail({ cat, onBack }: { cat: Cat; onBack: () => void }) {
  const renameCat = useGameStore((s) => s.renameCat)
  const releaseCat = useGameStore((s) => s.releaseCat)
  const [editing, setEditing] = useState(false)
  const [name, setName] = useState(cat.name)
  const entries = traitEntries(cat.traits)

  const commitName = () => {
    renameCat(cat.id, name)
    setEditing(false)
  }

  return (
    <>
      <button className="link-btn" onClick={onBack} style={{ marginBottom: 18 }}>
        ← Back to Home
      </button>
      <div className="detail">
        <div className="detail__portrait">
          <CatPortrait traits={cat.traits} size={216} title={cat.name} />
        </div>
        <div>
          <div className="row-between">
            {editing ? (
              <div style={{ display: 'flex', gap: 8, flex: 1 }}>
                <input
                  className="input"
                  value={name}
                  maxLength={24}
                  autoFocus
                  onChange={(e) => setName(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && commitName()}
                />
                <button className="btn btn--primary" onClick={commitName}>
                  Save
                </button>
              </div>
            ) : (
              <h1 style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                {cat.name}
                <button
                  className="link-btn"
                  style={{ fontSize: '0.85rem' }}
                  onClick={() => {
                    setName(cat.name)
                    setEditing(true)
                  }}
                >
                  ✎ rename
                </button>
              </h1>
            )}
          </div>

          <div className="detail__meta">
            <RarityBadge rarity={cat.rarity} />
            <span>🎯 {cat.task}</span>
            <span>⏱ {cat.focusMinutes} min focus</span>
            <span>📅 {new Date(cat.adoptedAt).toLocaleDateString()}</span>
          </div>

          <h3 style={{ marginBottom: 12 }}>Traits</h3>
          <div className="trait-list">
            {entries.map((e) => (
              <div className="trait-row" key={e.category}>
                <div>
                  <div className="trait-row__cat">{e.label}</div>
                  <div className="trait-row__name">{e.part.name}</div>
                </div>
                <span
                  className="rarity"
                  data-rarity={e.part.rarity}
                  style={{ fontSize: '0.62rem', padding: '2px 8px' }}
                >
                  {RARITY_LABEL[e.part.rarity]}
                </span>
              </div>
            ))}
          </div>

          <div style={{ marginTop: 24 }}>
            <button
              className="btn btn--danger"
              onClick={() => {
                if (confirm(`Release ${cat.name}? This can't be undone.`)) {
                  releaseCat(cat.id)
                  onBack()
                }
              }}
            >
              Release {cat.name}
            </button>
          </div>
        </div>
      </div>
    </>
  )
}

export function HomePage({ navigate }: { navigate: (v: View) => void }) {
  const cats = useGameStore((s) => s.cats)
  const [selectedId, setSelectedId] = useState<string | null>(null)

  const selected = cats.find((c) => c.id === selectedId) ?? null

  if (selected) {
    return <CatDetail cat={selected} onBack={() => setSelectedId(null)} />
  }

  if (cats.length === 0) {
    return (
      <div className="empty">
        <CatPortrait traits={NEUTRAL_TRAITS} size={150} silhouette />
        <h3>Your home is cozy but empty</h3>
        <p>Complete a focus session to adopt your very first cat. They're waiting for you!</p>
        <button className="btn btn--primary btn--lg" style={{ marginTop: 20 }} onClick={() => navigate('focus')}>
          Start focusing
        </button>
      </div>
    )
  }

  const totalMinutes = cats.reduce((sum, c) => sum + c.focusMinutes, 0)
  const rarest = cats.reduce((best, c) =>
    RARITY_RANK[c.rarity] > RARITY_RANK[best.rarity] ? c : best,
  )

  return (
    <>
      <div className="page-head">
        <h1>Home</h1>
        <p>Every cat you've adopted by focusing. Tap one to see its story and traits.</p>
      </div>

      <div className="stats">
        <div className="stat">
          <div className="stat__value">{cats.length}</div>
          <div className="stat__label">Cats adopted</div>
        </div>
        <div className="stat">
          <div className="stat__value">{Math.round(totalMinutes / 60 * 10) / 10}h</div>
          <div className="stat__label">Total focus time</div>
        </div>
        <div className="stat">
          <div className="stat__value" style={{ color: RARITY_COLOR[rarest.rarity] }}>
            {RARITY_LABEL[rarest.rarity]}
          </div>
          <div className="stat__label">Rarest friend</div>
        </div>
      </div>

      <div className="grid">
        {cats.map((cat) => (
          <button
            key={cat.id}
            className={`cat-card${cat.rarity === 'legendary' ? ' is-legendary' : ''}`}
            onClick={() => setSelectedId(cat.id)}
          >
            <div className="cat-card__portrait">
              <CatPortrait traits={cat.traits} size={150} title={cat.name} />
            </div>
            <div className="cat-card__name">{cat.name}</div>
            <div className="cat-card__task">{cat.task}</div>
            <RarityBadge rarity={cat.rarity} />
          </button>
        ))}
      </div>
    </>
  )
}
