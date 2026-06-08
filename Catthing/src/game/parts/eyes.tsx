import type { ReactNode } from 'react'
import type { PartDef } from '../types'
import { EYE } from './geometry'

const L = EYE.left
const R = EYE.right
const IRIS = '#8BA85C' // cozy green iris
const PUP = '#2E2F25'

/** A standard rounded eye (iris + pupil + two highlights). */
function eyeball(x: number, y: number, rx: number, ry: number, iris = IRIS): ReactNode {
  return (
    <g>
      <ellipse cx={x} cy={y} rx={rx} ry={ry} fill={iris} />
      <ellipse cx={x} cy={y + ry * 0.06} rx={rx * 0.56} ry={ry * 0.64} fill={PUP} />
      <circle cx={x - rx * 0.38} cy={y - ry * 0.42} r={rx * 0.3} fill="#fff" opacity={0.92} />
      <circle cx={x + rx * 0.28} cy={y + ry * 0.34} r={rx * 0.16} fill="#fff" opacity={0.6} />
    </g>
  )
}

function heartPath(cx: number, cy: number, s: number): string {
  return `M ${cx} ${cy + s * 0.85} C ${cx - s * 1.15} ${cy - s * 0.25}, ${cx - s * 0.5} ${cy - s}, ${cx} ${cy - s * 0.35} C ${cx + s * 0.5} ${cy - s}, ${cx + s * 1.15} ${cy - s * 0.25}, ${cx} ${cy + s * 0.85} Z`
}

function starPath(cx: number, cy: number, rOuter: number): string {
  const rInner = rOuter * 0.45
  const pts: string[] = []
  for (let i = 0; i < 10; i++) {
    const r = i % 2 === 0 ? rOuter : rInner
    const a = -Math.PI / 2 + (i * Math.PI) / 5
    pts.push(`${(cx + Math.cos(a) * r).toFixed(2)} ${(cy + Math.sin(a) * r).toFixed(2)}`)
  }
  return 'M ' + pts.join(' L ') + ' Z'
}

const Round: PartDef = {
  id: 'eyes-round',
  category: 'eyes',
  name: 'Round Eyes',
  rarity: 'common',
  render: () => (
    <g>
      {eyeball(L.x, L.y, 11, 13)}
      {eyeball(R.x, R.y, 11, 13)}
    </g>
  ),
}

const Almond: PartDef = {
  id: 'eyes-almond',
  category: 'eyes',
  name: 'Almond Eyes',
  rarity: 'common',
  render: () => {
    const lens = (x: number, y: number) =>
      `M ${x - 13} ${y} Q ${x} ${y - 12} ${x + 13} ${y} Q ${x} ${y + 10} ${x - 13} ${y} Z`
    return (
      <g>
        <path d={lens(L.x, L.y)} fill={IRIS} />
        <path d={lens(R.x, R.y)} fill={IRIS} />
        <ellipse cx={L.x} cy={L.y} rx={6} ry={8} fill={PUP} />
        <ellipse cx={R.x} cy={R.y} rx={6} ry={8} fill={PUP} />
        <circle cx={L.x - 4} cy={L.y - 4} r={2.6} fill="#fff" opacity={0.9} />
        <circle cx={R.x - 4} cy={R.y - 4} r={2.6} fill="#fff" opacity={0.9} />
      </g>
    )
  },
}

const Sleepy: PartDef = {
  id: 'eyes-sleepy',
  category: 'eyes',
  name: 'Sleepy Eyes',
  rarity: 'uncommon',
  render: () => {
    const lid = (x: number, y: number) => `M ${x - 12} ${y - 1} Q ${x} ${y - 8} ${x + 12} ${y - 1}`
    const lower = (x: number, y: number) => `M ${x - 11} ${y} Q ${x} ${y + 8} ${x + 11} ${y} Z`
    return (
      <g>
        <path d={lower(L.x, L.y)} fill={IRIS} />
        <path d={lower(R.x, R.y)} fill={IRIS} />
        <ellipse cx={L.x} cy={L.y + 2} rx={5} ry={4} fill={PUP} />
        <ellipse cx={R.x} cy={R.y + 2} rx={5} ry={4} fill={PUP} />
        <path d={lid(L.x, L.y)} fill="none" stroke="#3a3b30" strokeWidth={3} strokeLinecap="round" />
        <path d={lid(R.x, R.y)} fill="none" stroke="#3a3b30" strokeWidth={3} strokeLinecap="round" />
      </g>
    )
  },
}

const Wide: PartDef = {
  id: 'eyes-wide',
  category: 'eyes',
  name: 'Wide Eyes',
  rarity: 'uncommon',
  render: () => (
    <g>
      {eyeball(L.x, L.y, 13.5, 15.5)}
      {eyeball(R.x, R.y, 13.5, 15.5)}
    </g>
  ),
}

const Wink: PartDef = {
  id: 'eyes-wink',
  category: 'eyes',
  name: 'Playful Wink',
  rarity: 'rare',
  render: () => (
    <g>
      {eyeball(L.x, L.y, 11, 13)}
      <path
        d={`M ${R.x - 11} ${R.y + 3} Q ${R.x} ${R.y - 8} ${R.x + 11} ${R.y + 3}`}
        fill="none"
        stroke="#3a3b30"
        strokeWidth={3.6}
        strokeLinecap="round"
      />
      <path d={`M ${R.x + 11} ${R.y + 3} l 5 -2`} stroke="#3a3b30" strokeWidth={2.4} strokeLinecap="round" />
    </g>
  ),
}

const Heart: PartDef = {
  id: 'eyes-heart',
  category: 'eyes',
  name: 'Heart Eyes',
  rarity: 'epic',
  render: () => (
    <g>
      <ellipse cx={L.x} cy={L.y} rx={12} ry={14} fill="#FBD7E5" />
      <ellipse cx={R.x} cy={R.y} rx={12} ry={14} fill="#FBD7E5" />
      <path d={heartPath(L.x, L.y, 8)} fill="#E36B97" />
      <path d={heartPath(R.x, R.y, 8)} fill="#E36B97" />
      <circle cx={L.x - 4} cy={L.y - 5} r={2.4} fill="#fff" opacity={0.9} />
      <circle cx={R.x - 4} cy={R.y - 5} r={2.4} fill="#fff" opacity={0.9} />
    </g>
  ),
}

const Star: PartDef = {
  id: 'eyes-star',
  category: 'eyes',
  name: 'Starry Eyes',
  rarity: 'legendary',
  render: () => (
    <g>
      <ellipse cx={L.x} cy={L.y} rx={13} ry={15} fill="#2B2A40" />
      <ellipse cx={R.x} cy={R.y} rx={13} ry={15} fill="#2B2A40" />
      <path d={starPath(L.x, L.y, 9)} fill="#FCE08A" />
      <path d={starPath(R.x, R.y, 9)} fill="#FCE08A" />
      <circle cx={L.x} cy={L.y} r={2.2} fill="#fff" />
      <circle cx={R.x} cy={R.y} r={2.2} fill="#fff" />
    </g>
  ),
}

export const EYES: PartDef[] = [Round, Almond, Sleepy, Wide, Wink, Heart, Star]
