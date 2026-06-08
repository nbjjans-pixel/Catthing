import type { View } from '../navigation'
import { useGameStore } from '../store/useGameStore'
import { TOTAL_COLLECTIBLE, discoveredCount } from '../game/parts'

const TABS: { id: View; label: string; icon: string }[] = [
  { id: 'focus', label: 'Focus', icon: '⏱️' },
  { id: 'home', label: 'Home', icon: '🏡' },
  { id: 'collection', label: 'Collection', icon: '📖' },
]

function Logo() {
  return (
    <svg width="30" height="30" viewBox="0 0 40 40" aria-hidden>
      <path d="M8 10 L13 22 L21 17 Z" fill="#7ba07f" />
      <path d="M32 10 L27 22 L19 17 Z" fill="#7ba07f" />
      <circle cx="20" cy="24" r="13" fill="#a8c3a0" />
      <circle cx="15.5" cy="22.5" r="2.2" fill="#3e5c49" />
      <circle cx="24.5" cy="22.5" r="2.2" fill="#3e5c49" />
      <path d="M20 25 l-2.2 2.4 h4.4 Z" fill="#cd8568" />
      <path d="M17 29 Q20 32 23 29" stroke="#3e5c49" strokeWidth="1.6" fill="none" strokeLinecap="round" />
    </svg>
  )
}

export function NavBar({ view, onChange }: { view: View; onChange: (v: View) => void }) {
  const catCount = useGameStore((s) => s.cats.length)
  const discovered = useGameStore((s) => s.discovered)
  const foundCount = discoveredCount(discovered)

  const badge = (id: View): string | null => {
    if (id === 'home') return catCount > 0 ? String(catCount) : null
    if (id === 'collection') return `${foundCount}/${TOTAL_COLLECTIBLE}`
    return null
  }

  return (
    <header className="nav">
      <div className="nav__brand">
        <Logo />
        Focus Cat
      </div>
      <nav className="nav__tabs">
        {TABS.map((tab) => {
          const count = badge(tab.id)
          return (
            <button
              key={tab.id}
              className={`nav__tab${view === tab.id ? ' is-active' : ''}`}
              onClick={() => onChange(tab.id)}
            >
              <span aria-hidden>{tab.icon}</span>
              {tab.label}
              {count && <span className="badge-count">{count}</span>}
            </button>
          )
        })}
      </nav>
    </header>
  )
}
