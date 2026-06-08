import { useEffect, useRef, useState } from 'react'
import type { View } from '../navigation'
import { useGameStore } from '../store/useGameStore'
import { generateCat, type CatDraft } from '../game/generateCat'
import { rarityOdds } from '../game/rarity'
import { RARITY_ORDER, RARITY_LABEL, RARITY_COLOR } from '../game/rarity'
import { AdoptionModal } from '../components/AdoptionModal'

type Phase = 'idle' | 'running' | 'paused' | 'done'

const PRESETS = [5, 15, 25, 45, 60]
const RING_R = 116
const RING_C = 2 * Math.PI * RING_R

function fmt(total: number): string {
  const m = Math.floor(total / 60)
  const s = total % 60
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`
}

export function TimerPage({ navigate }: { navigate: (v: View) => void }) {
  const adoptCat = useGameStore((s) => s.adoptCat)

  const [minutes, setMinutes] = useState(25)
  const [task, setTask] = useState('')
  const [phase, setPhase] = useState<Phase>('idle')
  const [remaining, setRemaining] = useState(25 * 60)
  const [draft, setDraft] = useState<CatDraft | null>(null)

  const endTimeRef = useRef(0)
  const sessionMinutesRef = useRef(25)
  const sessionTaskRef = useRef('')

  // Tick while running, driven by wall-clock so it stays accurate if throttled.
  useEffect(() => {
    if (phase !== 'running') return
    const id = window.setInterval(() => {
      const rem = Math.max(0, Math.round((endTimeRef.current - Date.now()) / 1000))
      setRemaining(rem)
      if (rem <= 0) {
        window.clearInterval(id)
        setDraft(generateCat(sessionMinutesRef.current, sessionTaskRef.current))
        setPhase('done')
      }
    }, 250)
    return () => window.clearInterval(id)
  }, [phase])

  // Dev-only hook to finish the active session instantly (used for testing).
  useEffect(() => {
    if (!import.meta.env.DEV) return
    ;(window as unknown as { __fcFinish?: () => void }).__fcFinish = () => {
      endTimeRef.current = Date.now()
    }
    return () => {
      delete (window as unknown as { __fcFinish?: () => void }).__fcFinish
    }
  }, [])

  const start = () => {
    const m = Math.max(1, Math.min(180, Math.round(minutes)))
    sessionMinutesRef.current = m
    sessionTaskRef.current = task
    endTimeRef.current = Date.now() + m * 60 * 1000
    setRemaining(m * 60)
    setPhase('running')
  }

  const pause = () => setPhase('paused')

  const resume = () => {
    endTimeRef.current = Date.now() + remaining * 1000
    setPhase('running')
  }

  const giveUp = () => {
    setPhase('idle')
    setRemaining(minutes * 60)
  }

  const onAdopt = (name: string) => {
    if (draft) adoptCat(draft, name)
    setDraft(null)
    setPhase('idle')
    setRemaining(minutes * 60)
    navigate('home')
  }

  const running = phase === 'running'
  const paused = phase === 'paused'
  const active = running || paused

  const total = active ? sessionMinutesRef.current * 60 : minutes * 60
  const shown = active ? remaining : minutes * 60
  const progress = total > 0 ? shown / total : 1
  const odds = rarityOdds(minutes)

  return (
    <>
      <div className="page-head">
        <h1>Focus Session</h1>
        <p>Pick how long you'll focus. Finish the session to adopt a cat — longer focus, rarer friends.</p>
      </div>

      <div className="timer">
        {/* Clock */}
        <div className="card timer__clockwrap">
          <div className="timer__ring">
            <svg viewBox="0 0 260 260">
              <circle className="timer__ring-track" cx="130" cy="130" r={RING_R} />
              <circle
                className="timer__ring-bar"
                cx="130"
                cy="130"
                r={RING_R}
                strokeDasharray={RING_C}
                strokeDashoffset={RING_C * (1 - progress)}
                style={{ stroke: progress < 0.15 && active ? 'var(--accent)' : undefined }}
              />
            </svg>
            <div className="timer__ring-center">
              <div className="timer__time">{fmt(shown)}</div>
              <div className="timer__time-label">
                {running ? 'focusing…' : paused ? 'paused' : 'ready'}
              </div>
            </div>
          </div>

          {active && (
            <div className="status-pill">
              <span className="dot" />
              {running ? 'Stay with it — your cat is on the way' : 'Paused'}
            </div>
          )}

          <div className="timer__actions">
            {phase === 'idle' && (
              <button className="btn btn--primary btn--lg" onClick={start}>
                Start focusing
              </button>
            )}
            {running && (
              <>
                <button className="btn btn--ghost" onClick={pause}>
                  Pause
                </button>
                <button className="btn btn--danger" onClick={giveUp}>
                  Give up
                </button>
              </>
            )}
            {paused && (
              <>
                <button className="btn btn--primary" onClick={resume}>
                  Resume
                </button>
                <button className="btn btn--danger" onClick={giveUp}>
                  Give up
                </button>
              </>
            )}
          </div>
        </div>

        {/* Setup / focus info */}
        <div className="card timer__panel">
          {!active ? (
            <>
              <label className="label" htmlFor="task">
                What are you focusing on?
              </label>
              <input
                id="task"
                className="input"
                value={task}
                onChange={(e) => setTask(e.target.value)}
                placeholder="e.g. Writing my essay"
                maxLength={60}
              />

              <label className="label" style={{ marginTop: 22 }}>
                Duration
              </label>
              <div className="timer__presets">
                {PRESETS.map((p) => (
                  <button
                    key={p}
                    className={`preset${minutes === p ? ' is-active' : ''}`}
                    onClick={() => {
                      setMinutes(p)
                      setRemaining(p * 60)
                    }}
                  >
                    {p} min
                  </button>
                ))}
              </div>
              <div className="timer__custom">
                <input
                  className="input"
                  type="number"
                  min={1}
                  max={180}
                  value={minutes}
                  onChange={(e) => {
                    const v = Number(e.target.value)
                    setMinutes(v)
                    setRemaining(Math.max(1, v) * 60)
                  }}
                />
                <span className="muted">minutes (1–180)</span>
              </div>

              <div className="odds">
                <div className="label" style={{ marginBottom: 12 }}>
                  Trait odds at {Math.max(1, Math.round(minutes))} min
                </div>
                {RARITY_ORDER.map((r) => {
                  const pct = odds[r] * 100
                  return (
                    <div className="odds__row" key={r}>
                      <span className="odds__name">{RARITY_LABEL[r]}</span>
                      <span className="odds__bar">
                        <span
                          className="odds__fill"
                          style={{ width: `${Math.max(2, pct)}%`, background: RARITY_COLOR[r] }}
                        />
                      </span>
                      <span className="odds__pct">{pct < 1 ? pct.toFixed(1) : Math.round(pct)}%</span>
                    </div>
                  )
                })}
              </div>
            </>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14, height: '100%' }}>
              <div>
                <div className="label">Focusing on</div>
                <h2 style={{ fontSize: '1.4rem' }}>{task.trim() || 'A focus session'}</h2>
              </div>
              <p className="muted" style={{ lineHeight: 1.6 }}>
                Put your phone down and stay in the moment. When the timer reaches zero, a brand-new
                cat will be waiting to meet you.
              </p>
              <div className="odds" style={{ marginTop: 'auto' }}>
                <div className="label" style={{ marginBottom: 12 }}>
                  This session's odds ({sessionMinutesRef.current} min)
                </div>
                {RARITY_ORDER.slice(2).map((r) => {
                  const sOdds = rarityOdds(sessionMinutesRef.current)
                  const pct = sOdds[r] * 100
                  return (
                    <div className="odds__row" key={r}>
                      <span className="odds__name">{RARITY_LABEL[r]}</span>
                      <span className="odds__bar">
                        <span
                          className="odds__fill"
                          style={{ width: `${Math.max(2, pct)}%`, background: RARITY_COLOR[r] }}
                        />
                      </span>
                      <span className="odds__pct">{pct < 1 ? pct.toFixed(1) : Math.round(pct)}%</span>
                    </div>
                  )
                })}
              </div>
            </div>
          )}
        </div>
      </div>

      {phase === 'done' && draft && <AdoptionModal draft={draft} onAdopt={onAdopt} />}
    </>
  )
}
