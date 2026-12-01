import { useSyncExternalStore } from 'react'

/**
 * Runtime palette used by the 3D (three.js) scenes, which cannot read Tailwind classes.
 * DEFAULT_PALETTE is the site's active theme. Data files keep role hexes from the old palette
 * (see ROLE_BY_HEX), which are mapped onto whichever palette is active.
 * The theme-preview page swaps this palette at runtime (see setPalette).
 */
export type Palette = {
  night: string // page background
  surface: string // secondary surfaces / bands
  mist: string // body text
  blush: string // secondary accent / highlighted words
  coral: string // primary accent / buttons
  spark: string // tertiary accent (separators, small markers)
  deep: string // deep accent used for one diagram category
  muted: string // muted text / neutral node
  muted2: string // more muted neutral
  stat: string // hero statistics
  onCoral: string // text on primary buttons
}

/** Charcoal & Coral – the previous theme; kept for the comparison page. */
export const CHARCOAL_CORAL_PALETTE: Palette = {
  night: '#2c2b30',
  surface: '#4f4f51',
  mist: '#d6d6d6',
  blush: '#f2c4ce',
  coral: '#f58f7c',
  spark: '#f2c4ce',
  deep: '#c0503b',
  muted: '#a3a2a6',
  muted2: '#7e7d82',
  stat: '#f58f7c',
  onCoral: '#2c2b30',
}

/** Coastal & Earthy – the site's active theme (must match the tokens in src/index.css). */
export const DEFAULT_PALETTE: Palette = {
  night: '#2e4052',
  surface: '#3f5363',
  mist: '#f0e5d8',
  blush: '#a5c9ca',
  coral: '#d9bf77',
  spark: '#c84b31',
  deep: '#c84b31',
  muted: '#acaba9',
  muted2: '#8f9295',
  stat: '#d9bf77',
  onCoral: '#2e4052',
}

let current: Palette = DEFAULT_PALETTE
const listeners = new Set<() => void>()

export function setPalette(p: Palette) {
  current = p
  listeners.forEach((l) => l())
}

export function usePalette(): Palette {
  return useSyncExternalStore(
    (cb) => {
      listeners.add(cb)
      return () => listeners.delete(cb)
    },
    () => current,
  )
}

/**
 * Data files (diagrams.ts, skills.ts) store colours as hex values from the default palette.
 * This maps those hex values onto the active palette's roles, so diagrams follow the theme.
 */
const ROLE_BY_HEX: Record<string, keyof Palette | 'white'> = {
  '#f58f7c': 'coral',
  '#f2c4ce': 'blush',
  '#d6d6d6': 'mist',
  '#a3a2a6': 'muted',
  '#7e7d82': 'muted2',
  '#c0503b': 'deep',
  '#4f4f51': 'surface',
  '#2c2b30': 'night',
  '#ffffff': 'white',
}

export function resolveColor(hex: string, p: Palette): string {
  const role = ROLE_BY_HEX[hex.toLowerCase()]
  if (!role) return hex
  return role === 'white' ? '#ffffff' : p[role]
}

/** Linear mix of two hex colours (t = share of b). */
export function mix(a: string, b: string, t: number): string {
  const pa = parseInt(a.slice(1), 16)
  const pb = parseInt(b.slice(1), 16)
  const ch = (shift: number) => {
    const x = (pa >> shift) & 255
    const y = (pb >> shift) & 255
    return Math.round(x + (y - x) * t)
  }
  return '#' + [16, 8, 0].map((s) => ch(s).toString(16).padStart(2, '0')).join('')
}
