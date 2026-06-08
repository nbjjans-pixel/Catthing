import type { CatTraits, FurPalette } from '../game/types'
import { getFur, getRenderPart } from '../game/parts'
import {
  HEAD,
  BODY,
  NOSE,
  HEAD_CLIP_PATH,
  BODY_CLIP_PATH,
} from '../game/parts/geometry'

/** A plain base cat used when previewing a single part in isolation. */
export const NEUTRAL_TRAITS: CatTraits = {
  furColor: 'fur-cream',
  head: 'head-pointy',
  eyes: 'eyes-round',
  body: 'body-solid',
  paws: 'paws-plain',
  tail: 'tail-curled',
  accessory: 'acc-none',
}

interface CatPortraitProps {
  traits: CatTraits
  size?: number
  /** Render a flat grey "undiscovered" silhouette instead of the real cat. */
  silhouette?: boolean
  className?: string
  title?: string
}

const GREY: FurPalette = { base: '#CBC6B7', shade: '#BCB6A4', belly: '#CBC6B7' }

function Face({ shade }: { shade: string }) {
  const { x, y } = NOSE
  return (
    <g>
      {/* nose */}
      <path d={`M${x - 6} ${y - 2} L${x + 6} ${y - 2} Q${x} ${y + 7} ${x - 6} ${y - 2} Z`} fill="#E0918C" />
      {/* mouth */}
      <g fill="none" stroke="#5B4A3C" strokeWidth={2} strokeLinecap="round">
        <path d={`M${x} ${y + 4} Q${x - 6} ${y + 11} ${x - 12} ${y + 8}`} />
        <path d={`M${x} ${y + 4} Q${x + 6} ${y + 11} ${x + 12} ${y + 8}`} />
      </g>
      {/* whiskers */}
      <g stroke={shade} strokeWidth={1.4} strokeLinecap="round" opacity={0.55}>
        <line x1={92} y1={118} x2={62} y2={112} />
        <line x1={92} y1={124} x2={60} y2={124} />
        <line x1={148} y1={118} x2={178} y2={112} />
        <line x1={148} y1={124} x2={180} y2={124} />
      </g>
    </g>
  )
}

export function CatPortrait({
  traits,
  size = 200,
  silhouette = false,
  className,
  title,
}: CatPortraitProps) {
  const fur = getFur(traits.furColor)
  const palette = silhouette ? GREY : fur.palette
  const fill = palette.gradient ? `url(#${palette.gradient.id})` : palette.base
  const effFur: FurPalette = { ...palette, base: fill }

  const headPart = getRenderPart(silhouette ? NEUTRAL_TRAITS.head : traits.head)
  const tailPart = getRenderPart(silhouette ? NEUTRAL_TRAITS.tail : traits.tail)
  const pawPart = getRenderPart(silhouette ? NEUTRAL_TRAITS.paws : traits.paws)
  const eyePart = getRenderPart(traits.eyes)
  const bodyPart = getRenderPart(traits.body)
  const accPart = getRenderPart(traits.accessory)
  const pattern = bodyPart?.render(effFur)

  return (
    <svg
      viewBox="0 0 240 240"
      width={size}
      height={size}
      className={className}
      role="img"
      aria-label={title ?? 'cat'}
    >
      <defs>
        {!silhouette && palette.gradient && (
          <linearGradient id={palette.gradient.id} x1="0" y1="0" x2="0.4" y2="1">
            {palette.gradient.stops.map((s) => (
              <stop key={s.offset} offset={s.offset} stopColor={s.color} />
            ))}
          </linearGradient>
        )}
        <clipPath id="clip-head">
          <path d={HEAD_CLIP_PATH} />
        </clipPath>
        <clipPath id="clip-body">
          <path d={BODY_CLIP_PATH} />
        </clipPath>
      </defs>

      {/* tail (behind body) */}
      {tailPart?.render(effFur)}

      {/* body */}
      <ellipse
        cx={BODY.cx}
        cy={BODY.cy}
        rx={BODY.rx}
        ry={BODY.ry}
        fill={effFur.base}
        stroke={palette.shade}
        strokeWidth={2.5}
      />
      <ellipse cx={120} cy={202} rx={46} ry={34} fill={palette.belly} opacity={0.85} />
      {!silhouette && pattern && <g clipPath="url(#clip-body)">{pattern}</g>}

      {/* paws */}
      {pawPart?.render(effFur)}

      {/* ears / mane (behind head ellipse) */}
      {headPart?.render(effFur)}

      {/* head */}
      <ellipse
        cx={HEAD.cx}
        cy={HEAD.cy}
        rx={HEAD.rx}
        ry={HEAD.ry}
        fill={effFur.base}
        stroke={palette.shade}
        strokeWidth={2.5}
      />
      <ellipse cx={120} cy={119} rx={27} ry={18} fill={palette.belly} opacity={0.8} />
      {!silhouette && pattern && <g clipPath="url(#clip-head)">{pattern}</g>}

      {/* face */}
      {!silhouette && eyePart?.render(effFur)}
      {!silhouette && <Face shade={palette.shade} />}

      {/* accessory (front) */}
      {!silhouette && accPart?.render(effFur)}

      {/* silhouette question mark */}
      {silhouette && (
        <text
          x={120}
          y={140}
          textAnchor="middle"
          fontSize={84}
          fontWeight={700}
          fill="#AAA493"
          fontFamily="Quicksand, sans-serif"
        >
          ?
        </text>
      )}
    </svg>
  )
}
