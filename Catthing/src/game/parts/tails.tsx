import type { ReactNode } from 'react'
import type { PartDef, FurPalette } from '../types'

// Tails are drawn first (behind the body) so the attachment tucks under the
// body ellipse on the lower-right.

function strokedTail(d: string, fur: FurPalette, w: number): ReactNode {
  return (
    <g fill="none" strokeLinecap="round">
      <path d={d} stroke={fur.shade} strokeWidth={w + 4} />
      <path d={d} stroke={fur.base} strokeWidth={w} />
    </g>
  )
}

function smallStar(cx: number, cy: number, r: number): string {
  const ri = r * 0.45
  const pts: string[] = []
  for (let i = 0; i < 10; i++) {
    const rr = i % 2 === 0 ? r : ri
    const a = -Math.PI / 2 + (i * Math.PI) / 5
    pts.push(`${(cx + Math.cos(a) * rr).toFixed(1)} ${(cy + Math.sin(a) * rr).toFixed(1)}`)
  }
  return 'M ' + pts.join(' L ') + ' Z'
}

const CURL = 'M170 212 Q226 206 216 150 Q211 120 188 130'

const Curled: PartDef = {
  id: 'tail-curled',
  category: 'tail',
  name: 'Curled Tail',
  rarity: 'common',
  render: (fur) => strokedTail(CURL, fur, 22),
}

const Straight: PartDef = {
  id: 'tail-straight',
  category: 'tail',
  name: 'Straight Tail',
  rarity: 'common',
  render: (fur) => strokedTail('M168 212 Q204 204 220 162', fur, 22),
}

const Fluffy: PartDef = {
  id: 'tail-fluffy',
  category: 'tail',
  name: 'Fluffy Plume',
  rarity: 'uncommon',
  render: (fur) => {
    const balls: [number, number, number][] = [
      [176, 208, 15], [193, 197, 16], [205, 179, 17],
      [209, 158, 16], [202, 139, 15], [189, 127, 13],
    ]
    return (
      <g>
        {balls.map(([x, y, r], i) => (
          <circle key={i} cx={x} cy={y} r={r} fill={fur.base} stroke={fur.shade} strokeWidth={2} />
        ))}
        {balls.map(([x, y], i) => (
          <circle key={`i${i}`} cx={x} cy={y} r={5} fill={fur.shade} opacity={0.35} />
        ))}
      </g>
    )
  },
}

const Ringed: PartDef = {
  id: 'tail-ringed',
  category: 'tail',
  name: 'Ringed Tail',
  rarity: 'uncommon',
  render: (fur) => (
    <g>
      {strokedTail(CURL, fur, 22)}
      <g fill={fur.shade} opacity={0.7}>
        <circle cx={200} cy={203} r={9} />
        <circle cx={216} cy={184} r={9} />
        <circle cx={218} cy={162} r={9} />
        <circle cx={210} cy={140} r={8} />
      </g>
    </g>
  ),
}

const Bobtail: PartDef = {
  id: 'tail-bobtail',
  category: 'tail',
  name: 'Bobtail',
  rarity: 'rare',
  render: (fur) => (
    <g>
      <ellipse cx={184} cy={206} rx={20} ry={18} fill={fur.base} stroke={fur.shade} strokeWidth={2.5} />
      <circle cx={188} cy={202} r={6} fill={fur.shade} opacity={0.3} />
    </g>
  ),
}

const Fox: PartDef = {
  id: 'tail-fox',
  category: 'tail',
  name: 'Fox Tail',
  rarity: 'epic',
  render: (fur) => (
    <g>
      <path
        d="M166 214 C232 216 248 148 204 116 C218 148 202 186 166 188 Z"
        fill={fur.base}
        stroke={fur.shade}
        strokeWidth={2.5}
        strokeLinejoin="round"
      />
      <path d="M204 116 C220 124 224 140 220 150 C210 140 206 128 204 116 Z" fill="#FAF6EC" />
    </g>
  ),
}

const Comet: PartDef = {
  id: 'tail-comet',
  category: 'tail',
  name: 'Comet Tail',
  rarity: 'legendary',
  render: (fur) => (
    <g>
      <defs>
        <linearGradient id="grad-comet" x1="0" y1="1" x2="1" y2="0">
          <stop offset="0%" stopColor={fur.base} />
          <stop offset="100%" stopColor="#BFA8FF" />
        </linearGradient>
      </defs>
      <g fill="none" strokeLinecap="round">
        <path d="M170 212 Q214 200 224 156" stroke={fur.shade} strokeWidth={16} />
        <path d="M170 212 Q214 200 224 156" stroke="url(#grad-comet)" strokeWidth={12} />
      </g>
      <path d={smallStar(230, 142, 9)} fill="#FCE08A" />
      <path d={smallStar(240, 122, 6)} fill="#fff" />
      <path d={smallStar(228, 110, 4.5)} fill="#CFE0FF" />
      <circle cx={246} cy={134} r={2} fill="#fff" />
    </g>
  ),
}

export const TAILS: PartDef[] = [Curled, Straight, Fluffy, Ringed, Bobtail, Fox, Comet]
