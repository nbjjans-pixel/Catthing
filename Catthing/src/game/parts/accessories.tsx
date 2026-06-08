import type { PartDef } from '../types'
import { EYE } from './geometry'

const L = EYE.left
const R = EYE.right

const None: PartDef = {
  id: 'acc-none',
  category: 'accessory',
  name: 'No Accessory',
  rarity: 'common',
  render: () => <g />,
}

const Bow: PartDef = {
  id: 'acc-bow',
  category: 'accessory',
  name: 'Ribbon Bow',
  rarity: 'common',
  render: () => {
    const pink = '#E8849F'
    const dark = '#C25E7B'
    return (
      <g stroke={dark} strokeWidth={2} strokeLinejoin="round">
        <path d="M82 46 L62 34 L62 58 Z" fill={pink} />
        <path d="M82 46 L102 34 L102 58 Z" fill={pink} />
        <circle cx={82} cy={46} r={6} fill={dark} stroke="none" />
      </g>
    )
  },
}

const BellCollar: PartDef = {
  id: 'acc-bell',
  category: 'accessory',
  name: 'Bell Collar',
  rarity: 'uncommon',
  render: () => (
    <g>
      <path d="M84 136 Q120 160 156 136" fill="none" stroke="#C6553F" strokeWidth={9} strokeLinecap="round" />
      <circle cx={120} cy={154} r={8} fill="#E7C25A" stroke="#B9912B" strokeWidth={1.5} />
      <line x1={114} y1={154} x2={126} y2={154} stroke="#B9912B" strokeWidth={1.6} />
      <circle cx={120} cy={158} r={1.8} fill="#B9912B" />
    </g>
  ),
}

const Bandana: PartDef = {
  id: 'acc-bandana',
  category: 'accessory',
  name: 'Bandana',
  rarity: 'uncommon',
  render: () => (
    <g>
      <path d="M90 134 L150 134 L120 178 Z" fill="#C6553F" stroke="#9B3F2E" strokeWidth={2} strokeLinejoin="round" />
      <path d="M150 134 l12 -6 -2 14 Z" fill="#C6553F" stroke="#9B3F2E" strokeWidth={2} />
      <g fill="#F4E4D4">
        <circle cx={112} cy={146} r={2.4} />
        <circle cx={128} cy={146} r={2.4} />
        <circle cx={120} cy={158} r={2.4} />
      </g>
    </g>
  ),
}

const Glasses: PartDef = {
  id: 'acc-glasses',
  category: 'accessory',
  name: 'Round Glasses',
  rarity: 'rare',
  render: () => (
    <g fill="none" stroke="#3A3A32" strokeWidth={3}>
      <circle cx={L.x} cy={L.y} r={14} fill="#cfe6f0" fillOpacity={0.25} />
      <circle cx={R.x} cy={R.y} r={14} fill="#cfe6f0" fillOpacity={0.25} />
      <line x1={L.x + 14} y1={L.y - 1} x2={R.x - 14} y2={R.y - 1} />
      <path d={`M ${L.x - 14} ${L.y - 2} q -12 -4 -16 4`} />
      <path d={`M ${R.x + 14} ${R.y - 2} q 12 -4 16 4`} />
    </g>
  ),
}

const FlowerCrown: PartDef = {
  id: 'acc-flowers',
  category: 'accessory',
  name: 'Flower Crown',
  rarity: 'rare',
  render: () => {
    const flower = (cx: number, cy: number, color: string) => (
      <g>
        {[0, 1, 2, 3, 4].map((i) => {
          const a = (i / 5) * Math.PI * 2 - Math.PI / 2
          return (
            <circle key={i} cx={cx + Math.cos(a) * 5} cy={cy + Math.sin(a) * 5} r={3.6} fill={color} />
          )
        })}
        <circle cx={cx} cy={cy} r={3} fill="#F6D85C" />
      </g>
    )
    return (
      <g>
        <path d="M78 66 Q120 44 162 66" fill="none" stroke="#7Fae7f" strokeWidth={3} strokeLinecap="round" />
        {flower(82, 62, '#E88AA8')}
        {flower(102, 53, '#F2B8A2')}
        {flower(120, 49, '#C3B0E0')}
        {flower(138, 53, '#E88AA8')}
        {flower(158, 62, '#F2B8A2')}
      </g>
    )
  },
}

const TopHat: PartDef = {
  id: 'acc-tophat',
  category: 'accessory',
  name: 'Top Hat',
  rarity: 'epic',
  render: () => (
    <g>
      <ellipse cx={120} cy={48} rx={40} ry={8} fill="#2E2E33" />
      <rect x={98} y={8} width={44} height={40} rx={4} fill="#33333A" />
      <rect x={98} y={38} width={44} height={8} fill="#C6553F" />
    </g>
  ),
}

const WizardHat: PartDef = {
  id: 'acc-wizard',
  category: 'accessory',
  name: 'Wizard Hat',
  rarity: 'epic',
  render: () => (
    <g>
      <path d="M88 50 L134 6 L150 52 Z" fill="#4B3F8F" stroke="#372E6B" strokeWidth={2} strokeLinejoin="round" />
      <ellipse cx={119} cy={51} rx={40} ry={8} fill="#5A4DA6" />
      <circle cx={134} cy={8} r={4} fill="#FCE08A" />
      <g fill="#FCE08A">
        <circle cx={112} cy={40} r={2.2} />
        <circle cx={126} cy={30} r={1.8} />
        <circle cx={120} cy={46} r={1.6} />
      </g>
    </g>
  ),
}

const Crown: PartDef = {
  id: 'acc-crown',
  category: 'accessory',
  name: 'Golden Crown',
  rarity: 'legendary',
  render: () => (
    <g>
      <defs>
        <linearGradient id="grad-crown" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FBE590" />
          <stop offset="100%" stopColor="#D4A92E" />
        </linearGradient>
      </defs>
      <path
        d="M88 50 L92 24 L106 40 L120 18 L134 40 L148 24 L152 50 Z"
        fill="url(#grad-crown)"
        stroke="#B9912B"
        strokeWidth={2}
        strokeLinejoin="round"
      />
      <circle cx={120} cy={44} r={3} fill="#E36B97" />
      <circle cx={100} cy={46} r={2.4} fill="#6FA8DC" />
      <circle cx={140} cy={46} r={2.4} fill="#7FBF7F" />
    </g>
  ),
}

const Halo: PartDef = {
  id: 'acc-halo',
  category: 'accessory',
  name: 'Angel Halo',
  rarity: 'legendary',
  render: () => (
    <g>
      <ellipse cx={120} cy={16} rx={30} ry={9} fill="none" stroke="#FCE08A" strokeWidth={6} opacity={0.95} />
      <ellipse cx={120} cy={16} rx={30} ry={9} fill="none" stroke="#fff" strokeWidth={2} opacity={0.8} />
    </g>
  ),
}

export const ACCESSORIES: PartDef[] = [
  None,
  Bow,
  BellCollar,
  Bandana,
  Glasses,
  FlowerCrown,
  TopHat,
  WizardHat,
  Crown,
  Halo,
]
