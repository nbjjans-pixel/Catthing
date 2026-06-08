import type { PartDef } from '../types'

// Body patterns draw across the whole 240×240 canvas; the CatPortrait composer
// clips the same node to both the head and body ellipses so markings flow
// continuously across the cat.

const Solid: PartDef = {
  id: 'body-solid',
  category: 'body',
  name: 'Solid Coat',
  rarity: 'common',
  render: () => <g />,
}

const Tabby: PartDef = {
  id: 'body-tabby',
  category: 'body',
  name: 'Tabby Stripes',
  rarity: 'common',
  render: (fur) => {
    const xs = [60, 82, 104, 126, 148, 170]
    return (
      <g fill="none" stroke={fur.shade} strokeWidth={7} strokeLinecap="round" opacity={0.5}>
        {xs.map((x, i) => (
          <path key={i} d={`M ${x} 40 Q ${x + (i % 2 ? 10 : -10)} 140 ${x} 245`} />
        ))}
        {/* forehead chevrons */}
        <path d="M104 64 Q120 54 136 64" strokeWidth={5} />
        <path d="M108 76 Q120 68 132 76" strokeWidth={5} />
      </g>
    )
  },
}

const Spotted: PartDef = {
  id: 'body-spotted',
  category: 'body',
  name: 'Spotted',
  rarity: 'uncommon',
  render: (fur) => {
    const spots: [number, number, number][] = [
      [92, 80, 7], [140, 78, 6], [118, 96, 5],
      [86, 170, 9], [120, 188, 10], [156, 168, 8],
      [100, 210, 7], [142, 206, 7], [120, 150, 7],
    ]
    return (
      <g fill={fur.shade} opacity={0.55}>
        {spots.map(([x, y, r], i) => (
          <circle key={i} cx={x} cy={y} r={r} />
        ))}
      </g>
    )
  },
}

const Tuxedo: PartDef = {
  id: 'body-tuxedo',
  category: 'body',
  name: 'Tuxedo',
  rarity: 'uncommon',
  render: () => {
    const bib = '#FAF6EC'
    return (
      <g fill={bib}>
        {/* chest bib */}
        <path d="M120 150 C150 158 152 210 132 236 L108 236 C88 210 90 158 120 150 Z" />
        {/* muzzle / chin */}
        <ellipse cx={120} cy={126} rx={24} ry={16} />
        {/* nose blaze */}
        <path d="M120 70 Q128 100 120 124 Q112 100 120 70 Z" />
      </g>
    )
  },
}

const Bicolor: PartDef = {
  id: 'body-bicolor',
  category: 'body',
  name: 'Patched Bicolor',
  rarity: 'rare',
  render: (fur) => (
    <g fill={fur.shade} opacity={0.85}>
      <path d="M64 70 C60 100 92 110 96 84 C98 64 78 56 64 70 Z" />
      <path d="M150 200 C190 196 196 150 150 150 C120 156 124 206 150 200 Z" />
      <ellipse cx={92} cy={205} rx={22} ry={26} />
    </g>
  ),
}

const Calico: PartDef = {
  id: 'body-calico',
  category: 'body',
  name: 'Calico',
  rarity: 'epic',
  render: () => {
    const orange = '#E8A765'
    const dark = '#5E5E69'
    return (
      <g opacity={0.9}>
        <path d="M62 72 C58 102 90 112 96 86 C98 66 78 58 62 72 Z" fill={orange} />
        <path d="M150 84 C176 80 178 52 150 54 C132 58 132 86 150 84 Z" fill={dark} />
        <ellipse cx={158} cy={188} rx={26} ry={30} fill={orange} />
        <ellipse cx={92} cy={206} rx={22} ry={24} fill={dark} />
        <circle cx={120} cy={150} r={12} fill={orange} />
      </g>
    )
  },
}

const Cosmic: PartDef = {
  id: 'body-cosmic',
  category: 'body',
  name: 'Cosmic Speckle',
  rarity: 'legendary',
  render: () => {
    const dots: [number, number, number, string][] = [
      [88, 84, 2.4, '#fff'], [142, 76, 2, '#FCE08A'], [110, 100, 1.6, '#fff'],
      [80, 160, 2.6, '#fff'], [126, 150, 2, '#CFE0FF'], [160, 176, 2.4, '#FCE08A'],
      [96, 196, 1.8, '#fff'], [140, 206, 2.6, '#fff'], [118, 220, 2, '#FCE08A'],
      [104, 132, 1.6, '#CFE0FF'], [150, 120, 2, '#fff'],
    ]
    // Four-point sparkle centred at (x,y) with reach s.
    const sparkle = (x: number, y: number, s: number) =>
      `M ${x} ${y - s} L ${x + s * 0.3} ${y - s * 0.3} L ${x + s} ${y} L ${x + s * 0.3} ${y + s * 0.3} L ${x} ${y + s} L ${x - s * 0.3} ${y + s * 0.3} L ${x - s} ${y} L ${x - s * 0.3} ${y - s * 0.3} Z`
    return (
      <g>
        {dots.map(([x, y, r, c], i) => (
          <circle key={i} cx={x} cy={y} r={r} fill={c} />
        ))}
        <path d={sparkle(100, 110, 6)} fill="#fff" opacity={0.95} />
        <path d={sparkle(150, 150, 7)} fill="#FCE08A" opacity={0.95} />
        <path d={sparkle(96, 200, 5)} fill="#CFE0FF" opacity={0.9} />
      </g>
    )
  },
}

export const BODIES: PartDef[] = [Solid, Tabby, Spotted, Tuxedo, Bicolor, Calico, Cosmic]
