import type { FurDef } from '../types'

/**
 * Discoverable coat colours. `base` fills the body/head/ears/tail/paws;
 * `shade` is used for inner ears, stripes and shadows; `belly` lightens the
 * chest, muzzle and tummy. Legendary coats add a gradient sheen.
 */
export const FUR_COLORS: FurDef[] = [
  // ── Common ────────────────────────────────────────────────────────────
  {
    id: 'fur-cream',
    category: 'furColor',
    name: 'Cream',
    rarity: 'common',
    palette: { base: '#EAD9B8', shade: '#CDB68C', belly: '#F7EFDD' },
  },
  {
    id: 'fur-grey',
    category: 'furColor',
    name: 'Grey',
    rarity: 'common',
    palette: { base: '#B9BFC7', shade: '#8E96A1', belly: '#E3E7EC' },
  },
  {
    id: 'fur-ginger',
    category: 'furColor',
    name: 'Ginger',
    rarity: 'common',
    palette: { base: '#E8A765', shade: '#C97F3C', belly: '#F7DEB9' },
  },
  {
    id: 'fur-charcoal',
    category: 'furColor',
    name: 'Charcoal',
    rarity: 'common',
    palette: { base: '#5E5E69', shade: '#3F3F49', belly: '#8B8B97' },
  },
  // ── Uncommon ──────────────────────────────────────────────────────────
  {
    id: 'fur-snow',
    category: 'furColor',
    name: 'Snow',
    rarity: 'uncommon',
    palette: { base: '#F4F2EC', shade: '#D7D2C4', belly: '#FFFFFF' },
  },
  {
    id: 'fur-caramel',
    category: 'furColor',
    name: 'Caramel',
    rarity: 'uncommon',
    palette: { base: '#C98B5A', shade: '#A0683B', belly: '#E9C89C' },
  },
  {
    id: 'fur-slate',
    category: 'furColor',
    name: 'Slate Blue',
    rarity: 'uncommon',
    palette: { base: '#90A1B4', shade: '#697A8B', belly: '#C3CED9' },
  },
  // ── Rare ──────────────────────────────────────────────────────────────
  {
    id: 'fur-mint',
    category: 'furColor',
    name: 'Mint',
    rarity: 'rare',
    palette: { base: '#A8D5BA', shade: '#79B597', belly: '#D7EEE1' },
  },
  {
    id: 'fur-peach',
    category: 'furColor',
    name: 'Peach',
    rarity: 'rare',
    palette: { base: '#F2B8A2', shade: '#D98E73', belly: '#FBDED1' },
  },
  // ── Epic ──────────────────────────────────────────────────────────────
  {
    id: 'fur-lavender',
    category: 'furColor',
    name: 'Lavender',
    rarity: 'epic',
    palette: { base: '#C3B0E0', shade: '#9B82C4', belly: '#E5DBF2' },
  },
  {
    id: 'fur-rose',
    category: 'furColor',
    name: 'Rose Quartz',
    rarity: 'epic',
    palette: { base: '#F2A9C4', shade: '#D77BA0', belly: '#FBD7E5' },
  },
  // ── Legendary ─────────────────────────────────────────────────────────
  {
    id: 'fur-galaxy',
    category: 'furColor',
    name: 'Galaxy',
    rarity: 'legendary',
    palette: {
      base: '#3A2E66',
      shade: '#241C45',
      belly: '#5B4C9A',
      gradient: {
        id: 'grad-galaxy',
        stops: [
          { offset: '0%', color: '#6A4BB0' },
          { offset: '50%', color: '#3A2E66' },
          { offset: '100%', color: '#1E1840' },
        ],
      },
    },
  },
  {
    id: 'fur-golden',
    category: 'furColor',
    name: 'Golden',
    rarity: 'legendary',
    palette: {
      base: '#E7C25A',
      shade: '#C99A2E',
      belly: '#F6E6A8',
      gradient: {
        id: 'grad-golden',
        stops: [
          { offset: '0%', color: '#FBE590' },
          { offset: '45%', color: '#E7C25A' },
          { offset: '100%', color: '#C99A2E' },
        ],
      },
    },
  },
]
