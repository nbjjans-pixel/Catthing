/**
 * Shared anchor geometry for the 240×240 cat viewBox. Every part renderer and
 * the CatPortrait composer reference these so layers line up consistently.
 */
export const VIEW = 240

export const HEAD = { cx: 120, cy: 98, rx: 56, ry: 52 }
export const BODY = { cx: 120, cy: 185, rx: 74, ry: 52 }

export const EYE = {
  left: { x: 99, y: 101 },
  right: { x: 141, y: 101 },
}

export const NOSE = { x: 120, y: 120 }

export const PAW = {
  left: { x: 90, y: 221 },
  right: { x: 150, y: 221 },
  rx: 24,
  ry: 16,
}

/** SVG ellipse-path string helpers (used to build clip paths). */
export function ellipsePath(cx: number, cy: number, rx: number, ry: number): string {
  return `M ${cx - rx} ${cy} a ${rx} ${ry} 0 1 0 ${rx * 2} 0 a ${rx} ${ry} 0 1 0 ${-rx * 2} 0 Z`
}

export const HEAD_CLIP_PATH = ellipsePath(HEAD.cx, HEAD.cy, HEAD.rx, HEAD.ry)
export const BODY_CLIP_PATH = ellipsePath(BODY.cx, BODY.cy, BODY.rx, BODY.ry)
