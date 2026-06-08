import type { ReactNode } from 'react'
import type { PartDef, FurPalette } from '../types'
import { PAW } from './geometry'

const L = PAW.left
const R = PAW.right

function mound(x: number, y: number, fill: string, stroke: string, ry = PAW.ry): ReactNode {
  return <ellipse cx={x} cy={y} rx={PAW.rx} ry={ry} fill={fill} stroke={stroke} strokeWidth={2.5} />
}

function toes(x: number, y: number, color: string): ReactNode {
  return (
    <g stroke={color} strokeWidth={2.2} strokeLinecap="round">
      <line x1={x - 8} y1={y - 12} x2={x - 8} y2={y - 2} />
      <line x1={x + 8} y1={y - 12} x2={x + 8} y2={y - 2} />
    </g>
  )
}

const Plain: PartDef = {
  id: 'paws-plain',
  category: 'paws',
  name: 'Plain Paws',
  rarity: 'common',
  render: (fur: FurPalette) => (
    <g>
      {mound(L.x, L.y, fur.base, fur.shade)}
      {mound(R.x, R.y, fur.base, fur.shade)}
      {toes(L.x, L.y, fur.shade)}
      {toes(R.x, R.y, fur.shade)}
    </g>
  ),
}

const Beans: PartDef = {
  id: 'paws-beans',
  category: 'paws',
  name: 'Toe Beans',
  rarity: 'common',
  render: (fur) => {
    const pink = '#E79CA0'
    const pad = (x: number, y: number) => (
      <g fill={pink}>
        <ellipse cx={x} cy={y + 4} rx={7} ry={6} />
        <circle cx={x - 8} cy={y - 4} r={2.6} />
        <circle cx={x} cy={y - 6} r={2.6} />
        <circle cx={x + 8} cy={y - 4} r={2.6} />
      </g>
    )
    return (
      <g>
        {mound(L.x, L.y, fur.base, fur.shade)}
        {mound(R.x, R.y, fur.base, fur.shade)}
        {pad(L.x, L.y)}
        {pad(R.x, R.y)}
      </g>
    )
  },
}

const Socks: PartDef = {
  id: 'paws-socks',
  category: 'paws',
  name: 'White Socks',
  rarity: 'uncommon',
  render: (fur) => {
    const sock = '#FAF6EC'
    return (
      <g>
        {mound(L.x, L.y, sock, fur.shade)}
        {mound(R.x, R.y, sock, fur.shade)}
        {toes(L.x, L.y, fur.shade)}
        {toes(R.x, R.y, fur.shade)}
      </g>
    )
  },
}

const Fluffy: PartDef = {
  id: 'paws-fluffy',
  category: 'paws',
  name: 'Fluffy Paws',
  rarity: 'uncommon',
  render: (fur) => {
    const tuft = (x: number, y: number) => (
      <g fill={fur.base} stroke={fur.shade} strokeWidth={2}>
        <circle cx={x - 14} cy={y - 6} r={8} />
        <circle cx={x} cy={y - 12} r={9} />
        <circle cx={x + 14} cy={y - 6} r={8} />
      </g>
    )
    return (
      <g>
        {tuft(L.x, L.y)}
        {tuft(R.x, R.y)}
        {mound(L.x, L.y, fur.base, fur.shade)}
        {mound(R.x, R.y, fur.base, fur.shade)}
      </g>
    )
  },
}

const Mittens: PartDef = {
  id: 'paws-mittens',
  category: 'paws',
  name: 'Mittens',
  rarity: 'rare',
  render: (fur) => {
    const mit = '#FAF6EC'
    return (
      <g>
        {mound(L.x, L.y, mit, fur.shade)}
        {mound(R.x, R.y, mit, fur.shade)}
        <g stroke={fur.shade} strokeWidth={2} strokeLinecap="round">
          <line x1={L.x - 9} y1={L.y - 12} x2={L.x - 9} y2={L.y + 6} />
          <line x1={L.x} y1={L.y - 14} x2={L.x} y2={L.y + 8} />
          <line x1={L.x + 9} y1={L.y - 12} x2={L.x + 9} y2={L.y + 6} />
          <line x1={R.x - 9} y1={R.y - 12} x2={R.x - 9} y2={R.y + 6} />
          <line x1={R.x} y1={R.y - 14} x2={R.x} y2={R.y + 8} />
          <line x1={R.x + 9} y1={R.y - 12} x2={R.x + 9} y2={R.y + 6} />
        </g>
      </g>
    )
  },
}

const Boots: PartDef = {
  id: 'paws-boots',
  category: 'paws',
  name: 'Adventure Boots',
  rarity: 'epic',
  render: () => {
    const boot = '#7A5A3C'
    const cuff = '#9C7A56'
    const one = (x: number, y: number) => (
      <g>
        <ellipse cx={x} cy={y} rx={PAW.rx} ry={PAW.ry + 4} fill={boot} stroke="#5E4429" strokeWidth={2.5} />
        <rect x={x - PAW.rx} y={y - PAW.ry - 4} width={PAW.rx * 2} height={8} rx={4} fill={cuff} />
        <line x1={x - 10} y1={y + 4} x2={x + 10} y2={y + 4} stroke="#5E4429" strokeWidth={2} strokeLinecap="round" />
      </g>
    )
    return (
      <g>
        {one(L.x, L.y)}
        {one(R.x, R.y)}
      </g>
    )
  },
}

const Golden: PartDef = {
  id: 'paws-golden',
  category: 'paws',
  name: 'Golden Paws',
  rarity: 'legendary',
  render: (fur) => {
    const one = (x: number, y: number) => (
      <g>
        {mound(x, y, fur.base, fur.shade)}
        <path
          d={`M ${x - PAW.rx} ${y} a ${PAW.rx} ${PAW.ry} 0 0 0 ${PAW.rx * 2} 0 Z`}
          fill="url(#grad-golden-paw)"
        />
        <circle cx={x - 9} cy={y + 5} r={1.8} fill="#fff" />
        <circle cx={x + 7} cy={y + 7} r={1.4} fill="#fff" />
      </g>
    )
    return (
      <g>
        <defs>
          <linearGradient id="grad-golden-paw" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FBE590" />
            <stop offset="100%" stopColor="#C99A2E" />
          </linearGradient>
        </defs>
        {one(L.x, L.y)}
        {one(R.x, R.y)}
      </g>
    )
  },
}

export const PAWS: PartDef[] = [Plain, Beans, Socks, Fluffy, Mittens, Boots, Golden]
