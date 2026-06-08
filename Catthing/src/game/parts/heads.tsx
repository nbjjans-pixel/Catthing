import type { PartDef, FurPalette } from '../types'

// Ears are drawn before the head ellipse, so their bases tuck neatly under the
// face. Outer ear uses the coat colour with a soft shade outline; the inner ear
// uses the darker shade.

function earStroke(fur: FurPalette) {
  return { fill: fur.base, stroke: fur.shade, strokeWidth: 2.5, strokeLinejoin: 'round' as const }
}

const Pointy: PartDef = {
  id: 'head-pointy',
  category: 'head',
  name: 'Pointy Ears',
  rarity: 'common',
  render: (fur) => (
    <g>
      <path d="M62 58 L70 18 Q72 13 77 18 L100 52 Z" {...earStroke(fur)} />
      <path d="M178 58 L170 18 Q168 13 163 18 L140 52 Z" {...earStroke(fur)} />
      <path d="M74 54 L78 30 L94 52 Z" fill={fur.shade} />
      <path d="M166 54 L162 30 L146 52 Z" fill={fur.shade} />
    </g>
  ),
}

const Round: PartDef = {
  id: 'head-round',
  category: 'head',
  name: 'Round Ears',
  rarity: 'common',
  render: (fur) => (
    <g>
      <path d="M62 58 C56 22 98 16 100 52 Z" {...earStroke(fur)} />
      <path d="M178 58 C184 22 142 16 140 52 Z" {...earStroke(fur)} />
      <path d="M74 54 C74 34 92 34 94 52 Z" fill={fur.shade} />
      <path d="M166 54 C166 34 148 34 146 52 Z" fill={fur.shade} />
    </g>
  ),
}

const Big: PartDef = {
  id: 'head-big',
  category: 'head',
  name: 'Big Ears',
  rarity: 'uncommon',
  render: (fur) => (
    <g>
      <path d="M54 60 L66 8 Q69 3 75 9 L106 50 Z" {...earStroke(fur)} />
      <path d="M186 60 L174 8 Q171 3 165 9 L134 50 Z" {...earStroke(fur)} />
      <path d="M70 56 L77 22 L100 50 Z" fill={fur.shade} />
      <path d="M170 56 L163 22 L140 50 Z" fill={fur.shade} />
    </g>
  ),
}

const Folded: PartDef = {
  id: 'head-folded',
  category: 'head',
  name: 'Folded Ears',
  rarity: 'uncommon',
  render: (fur) => (
    <g>
      <path d="M74 44 C60 50 62 68 82 67 C94 64 93 49 86 46 Z" {...earStroke(fur)} />
      <path d="M166 44 C180 50 178 68 158 67 C146 64 147 49 154 46 Z" {...earStroke(fur)} />
      <path d="M76 50 Q82 61 87 53" fill="none" stroke={fur.shade} strokeWidth={2.5} strokeLinecap="round" />
      <path d="M164 50 Q158 61 153 53" fill="none" stroke={fur.shade} strokeWidth={2.5} strokeLinecap="round" />
    </g>
  ),
}

const Tufted: PartDef = {
  id: 'head-tufted',
  category: 'head',
  name: 'Tufted Lynx Ears',
  rarity: 'rare',
  render: (fur) => (
    <g>
      <path d="M62 58 L70 18 Q72 13 77 18 L100 52 Z" {...earStroke(fur)} />
      <path d="M178 58 L170 18 Q168 13 163 18 L140 52 Z" {...earStroke(fur)} />
      <path d="M74 54 L78 30 L94 52 Z" fill={fur.shade} />
      <path d="M166 54 L162 30 L146 52 Z" fill={fur.shade} />
      {/* lynx tufts */}
      <path d="M73 17 L69 2 L76 14 Z" fill={fur.shade} />
      <path d="M70 19 L62 8 L73 16 Z" fill={fur.shade} />
      <path d="M167 17 L171 2 L164 14 Z" fill={fur.shade} />
      <path d="M170 19 L178 8 L167 16 Z" fill={fur.shade} />
    </g>
  ),
}

const Curl: PartDef = {
  id: 'head-curl',
  category: 'head',
  name: 'Curled Elf Ears',
  rarity: 'epic',
  render: (fur) => (
    <g>
      <path d="M62 58 C48 28 78 6 104 22 C90 28 94 46 100 52 Z" {...earStroke(fur)} />
      <path d="M178 58 C192 28 162 6 136 22 C150 28 146 46 140 52 Z" {...earStroke(fur)} />
      <path d="M74 52 C70 36 86 28 96 36" fill="none" stroke={fur.shade} strokeWidth={3} strokeLinecap="round" />
      <path d="M166 52 C170 36 154 28 144 36" fill="none" stroke={fur.shade} strokeWidth={3} strokeLinecap="round" />
    </g>
  ),
}

const Mane: PartDef = {
  id: 'head-mane',
  category: 'head',
  name: 'Majestic Mane',
  rarity: 'legendary',
  render: (fur) => {
    // Fluffy halo of overlapping tufts around the face.
    const cx = 120
    const cy = 102
    const r = 60
    const bumps = 15
    const petals = Array.from({ length: bumps }, (_, i) => {
      const a = (i / bumps) * Math.PI * 2
      const x = cx + Math.cos(a) * r
      const y = cy + Math.sin(a) * r
      return <circle key={i} cx={x} cy={y} r={17} fill={fur.base} stroke={fur.shade} strokeWidth={2} />
    })
    const inner = Array.from({ length: bumps }, (_, i) => {
      const a = (i / bumps) * Math.PI * 2 + 0.2
      const x = cx + Math.cos(a) * (r - 10)
      const y = cy + Math.sin(a) * (r - 10)
      return <circle key={`i${i}`} cx={x} cy={y} r={9} fill={fur.shade} opacity={0.5} />
    })
    return (
      <g>
        {petals}
        {inner}
        {/* pointy ears on top of the mane */}
        <path d="M62 58 L70 18 Q72 13 77 18 L100 52 Z" {...earStroke(fur)} />
        <path d="M178 58 L170 18 Q168 13 163 18 L140 52 Z" {...earStroke(fur)} />
        <path d="M74 54 L78 30 L94 52 Z" fill={fur.shade} />
        <path d="M166 54 L162 30 L146 52 Z" fill={fur.shade} />
      </g>
    )
  },
}

export const HEADS: PartDef[] = [Pointy, Round, Big, Folded, Tufted, Curl, Mane]
