import { CHARCOAL_CORAL_PALETTE, DEFAULT_PALETTE, mix, type Palette } from './palette'

/**
 * The five candidate colour themes for the comparison page.
 * `swatches` are the exact hex values supplied (never modified).
 * `palette` decides which swatch plays which role on the site; a few neutrals
 * (darker background, text tints) are derived from the supplied colours with `mix`.
 */
export type ThemeOption = {
  id: number
  name: string
  swatches: string[]
  roles: { label: string; hex: string }[]
  palette: Palette
}

function build(p: Omit<Palette, 'muted' | 'muted2'> & Partial<Pick<Palette, 'muted' | 'muted2'>>): Palette {
  return {
    ...p,
    muted: p.muted ?? mix(p.mist, p.night, 0.35),
    muted2: p.muted2 ?? mix(p.mist, p.night, 0.5),
  }
}

const tropicalNight = '#264653'
const sunsetNight = mix('#355c7d', '#000000', 0.5)

export const THEMES: ThemeOption[] = [
  {
    id: 1,
    name: 'Tropical & Golden',
    swatches: ['#2A9D8F', '#264653', '#E9C46A', '#F4A261', '#F9C74F'],
    palette: build({
      night: tropicalNight,
      surface: mix(tropicalNight, '#2a9d8f', 0.3),
      mist: mix('#ffffff', '#e9c46a', 0.12),
      blush: '#e9c46a',
      coral: '#f4a261',
      spark: '#2a9d8f',
      deep: '#2a9d8f',
      stat: '#f9c74f',
      onCoral: tropicalNight,
    }),
    roles: [],
  },
  {
    id: 2,
    name: 'Sunset',
    swatches: ['#355C7D', '#725A7A', '#C56C86', '#FF7582'],
    palette: build({
      night: sunsetNight,
      surface: '#355c7d',
      mist: mix('#ffffff', '#c56c86', 0.1),
      blush: '#c56c86',
      coral: '#ff7582',
      spark: '#725a7a',
      deep: '#725a7a',
      stat: '#ff7582',
      onCoral: sunsetNight,
    }),
    roles: [],
  },
  {
    id: 3,
    name: 'Coastal & Earthy',
    swatches: ['#2E4052', '#A5C9CA', '#F0E5D8', '#D9BF77', '#C84B31'],
    palette: DEFAULT_PALETTE,
    roles: [],
  },
  {
    id: 4,
    name: 'Charcoal & Coral',
    swatches: ['#2C2B30', '#4F4F51', '#D6D6D6', '#F2C4CE', '#F58F7C'],
    palette: CHARCOAL_CORAL_PALETTE,
    roles: [],
  },
  {
    id: 5,
    name: 'Earthy Modern',
    swatches: ['#27231E', '#3A5253', '#81B29A', '#FFF5F5', '#E07A5F'],
    palette: build({
      night: '#27231e',
      surface: '#3a5253',
      mist: '#fff5f5',
      blush: '#81b29a',
      coral: '#e07a5f',
      spark: '#81b29a',
      deep: mix('#e07a5f', '#27231e', 0.3),
      stat: '#e07a5f',
      onCoral: '#27231e',
    }),
    roles: [],
  },
]

/** Human-readable role legend shown under the swatches. */
for (const t of THEMES) {
  const p = t.palette
  t.roles = [
    { label: 'Background', hex: p.night },
    { label: 'Surfaces', hex: p.surface },
    { label: 'Body text', hex: p.mist },
    { label: 'Primary accent / buttons', hex: p.coral },
    { label: 'Highlights', hex: p.blush },
    { label: 'Markers', hex: p.spark },
  ]
}

/** Applies a palette to the document as CSS variables (used only inside the preview frame). */
export function applyThemeToDocument(p: Palette) {
  const root = document.documentElement
  const vars: Record<string, string> = {
    '--color-night': p.night,
    '--color-surface': p.surface,
    '--color-mist': p.mist,
    '--color-blush': p.blush,
    '--color-coral': p.coral,
    '--color-spark': p.spark,
    '--color-stat': p.stat,
    '--on-coral': p.onCoral,
    '--color-slate-200': mix(p.mist, p.night, 0.05),
    '--color-slate-300': mix(p.mist, p.night, 0.12),
    '--color-slate-400': p.muted,
    '--color-slate-500': p.muted2,
    '--color-ink-950': mix(p.night, '#000000', 0.2),
    '--color-ink-900': p.night,
    '--color-ink-850': mix(p.night, p.surface, 0.35),
    '--color-ink-800': mix(p.night, p.surface, 0.55),
    '--color-brand-200': mix(p.coral, '#ffffff', 0.4),
    '--color-brand-300': p.coral,
    '--color-brand-400': p.coral,
    '--color-brand-500': p.coral,
    '--color-accent-300': p.blush,
    '--color-accent-400': p.blush,
    '--color-accent-500': p.coral,
    '--color-lavender-300': p.blush,
    '--color-lavender-400': p.blush,
  }
  for (const [k, v] of Object.entries(vars)) root.style.setProperty(k, v)
  root.classList.add('dark')
  root.style.colorScheme = 'dark'
  document.body.style.backgroundColor = p.night
}
