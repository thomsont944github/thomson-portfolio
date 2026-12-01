import { Check, ChevronLeft, ChevronRight, Copy, ExternalLink, Monitor, Smartphone, Tablet } from 'lucide-react'
import { useCallback, useEffect, useRef, useState } from 'react'
import { THEMES } from '../theme/themes'

/**
 * Local design tool: compare five colour themes on the real homepage.
 * The homepage is rendered in an isolated <iframe> (/theme-preview/frame), so the live site
 * and its saved theme are never changed. Switching themes is instant (postMessage, no reload).
 */

type Device = 'desktop' | 'tablet' | 'mobile'
const DEVICES: { id: Device; label: string; width: string; icon: typeof Monitor }[] = [
  { id: 'desktop', label: 'Desktop', width: '100%', icon: Monitor },
  { id: 'tablet', label: 'Tablet', width: '820px', icon: Tablet },
  { id: 'mobile', label: 'Mobile', width: '390px', icon: Smartphone },
]

function readInitialTheme() {
  const n = Number(new URLSearchParams(window.location.search).get('theme'))
  return THEMES.some((t) => t.id === n) ? n : 1
}

/** Picks black or white text for a swatch label. */
function labelColor(hex: string) {
  const v = parseInt(hex.slice(1), 16)
  const r = (v >> 16) & 255
  const g = (v >> 8) & 255
  const b = v & 255
  return 0.299 * r + 0.587 * g + 0.114 * b > 150 ? '#111111' : '#ffffff'
}

export default function ThemePreview() {
  const [themeId, setThemeId] = useState(readInitialTheme)
  const [device, setDevice] = useState<Device>('desktop')
  const [copied, setCopied] = useState<string | null>(null)
  const frameRef = useRef<HTMLIFrameElement>(null)
  const [initialId] = useState(themeId)

  const theme = THEMES.find((t) => t.id === themeId) ?? THEMES[0]
  const index = THEMES.indexOf(theme)

  const go = useCallback((delta: number) => {
    setThemeId((id) => {
      const i = THEMES.findIndex((t) => t.id === id)
      return THEMES[(i + delta + THEMES.length) % THEMES.length].id
    })
  }, [])

  // Push the theme into the frame and keep it in the URL (no reload).
  useEffect(() => {
    frameRef.current?.contentWindow?.postMessage({ type: 'set-theme', id: themeId }, window.location.origin)
    const url = new URL(window.location.href)
    url.searchParams.set('theme', String(themeId))
    window.history.replaceState(null, '', url)
  }, [themeId])

  useEffect(() => {
    document.title = 'Colour theme comparison | Thomson Thamanampalli'
    const meta = document.createElement('meta')
    meta.name = 'robots'
    meta.content = 'noindex, nofollow'
    document.head.appendChild(meta)
    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement) return
      if (e.key === 'ArrowRight') go(1)
      if (e.key === 'ArrowLeft') go(-1)
      const n = Number(e.key)
      if (n >= 1 && n <= THEMES.length) setThemeId(n)
    }
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      meta.remove()
    }
  }, [go])

  const copy = async (hex: string) => {
    try {
      await navigator.clipboard.writeText(hex)
      setCopied(hex)
      setTimeout(() => setCopied(null), 1500)
    } catch {
      /* clipboard unavailable */
    }
  }

  const deviceWidth = DEVICES.find((d) => d.id === device)!.width

  return (
    <div className="flex min-h-screen flex-col bg-[#161616] font-sans text-neutral-200" style={{ colorScheme: 'dark' }}>
      {/* ---------- Controls ---------- */}
      <header className="sticky top-0 z-10 border-b border-white/10 bg-[#161616]/95 backdrop-blur">
        <div className="mx-auto flex max-w-[1500px] flex-col gap-4 px-4 py-4 sm:px-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="font-mono text-[11px] tracking-[0.2em] text-neutral-500 uppercase">Design exploration · local only</p>
              <h1 className="text-lg font-semibold text-white">Colour theme comparison</h1>
            </div>

            <div className="flex items-center gap-2">
              <div className="flex rounded-md border border-white/10 p-0.5" role="group" aria-label="Preview size">
                {DEVICES.map((d) => (
                  <button
                    key={d.id}
                    type="button"
                    onClick={() => setDevice(d.id)}
                    aria-pressed={device === d.id}
                    title={d.label}
                    className={`flex items-center gap-1.5 rounded px-2.5 py-1.5 text-xs ${
                      device === d.id ? 'bg-white text-black' : 'text-neutral-400 hover:text-white'
                    }`}
                  >
                    <d.icon className="h-3.5 w-3.5" aria-hidden="true" />
                    <span className="hidden sm:inline">{d.label}</span>
                  </button>
                ))}
              </div>
              <a
                href={`/theme-preview/frame?theme=${themeId}`}
                target="_blank"
                rel="noopener"
                className="flex items-center gap-1.5 rounded-md border border-white/10 px-2.5 py-1.5 text-xs text-neutral-300 hover:text-white"
                title="Open this theme full screen in a new tab"
              >
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" /> <span className="hidden sm:inline">Full screen</span>
              </a>
            </div>
          </div>

          {/* Theme selector */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => go(-1)}
              className="grid h-10 w-10 shrink-0 place-items-center rounded-md border border-white/10 hover:border-white/40"
              aria-label="Previous theme"
              title="Previous (←)"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <div role="radiogroup" aria-label="Colour theme" className="flex flex-1 gap-2 overflow-x-auto pb-1">
              {THEMES.map((t) => {
                const selected = t.id === themeId
                return (
                  <button
                    key={t.id}
                    type="button"
                    role="radio"
                    aria-checked={selected}
                    onClick={() => setThemeId(t.id)}
                    className={`flex min-w-[11rem] flex-1 items-center gap-3 rounded-md border px-3 py-2 text-left transition ${
                      selected ? 'border-white bg-white/10' : 'border-white/10 hover:border-white/30'
                    }`}
                  >
                    <span className="flex h-6 shrink-0 overflow-hidden rounded-sm ring-1 ring-white/10" aria-hidden="true">
                      {t.swatches.map((s) => (
                        <span key={s} className="w-3" style={{ background: s }} />
                      ))}
                    </span>
                    <span className="min-w-0">
                      <span className="block font-mono text-[10px] text-neutral-500">OPTION {t.id}</span>
                      <span className="block truncate text-sm font-medium text-white">{t.name}</span>
                    </span>
                    {selected && <Check className="ml-auto h-4 w-4 shrink-0 text-white" aria-label="Selected" />}
                  </button>
                )
              })}
            </div>
            <button
              type="button"
              onClick={() => go(1)}
              className="grid h-10 w-10 shrink-0 place-items-center rounded-md border border-white/10 hover:border-white/40"
              aria-label="Next theme"
              title="Next (→)"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>

          {/* Current theme: name, swatches, roles */}
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex items-baseline gap-3">
              <span className="font-mono text-xs text-neutral-500">
                {index + 1} / {THEMES.length}
              </span>
              <h2 className="text-2xl font-semibold text-white" aria-live="polite">
                {theme.name}
              </h2>
            </div>
            <ul className="flex flex-wrap gap-2" aria-label="Palette colours">
              {theme.swatches.map((hex) => (
                <li key={hex}>
                  <button
                    type="button"
                    onClick={() => copy(hex)}
                    title="Copy hex"
                    className="flex h-12 w-28 flex-col justify-end rounded-md px-2 pb-1.5 text-left ring-1 ring-white/10"
                    style={{ background: hex, color: labelColor(hex) }}
                  >
                    <span className="flex items-center gap-1 font-mono text-xs font-medium">
                      {copied === hex ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3 opacity-60" />}
                      {hex}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
          <ul className="flex flex-wrap gap-x-5 gap-y-1 text-xs text-neutral-400" aria-label="How the colours are used">
            {theme.roles.map((r) => (
              <li key={r.label} className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-sm ring-1 ring-white/20" style={{ background: r.hex }} aria-hidden="true" />
                {r.label}
              </li>
            ))}
          </ul>
        </div>
      </header>

      {/* ---------- Preview ---------- */}
      <main className="flex flex-1 justify-center bg-[#0e0e0e] p-3 sm:p-5">
        <div
          className="h-[calc(100vh-270px)] min-h-[560px] overflow-hidden rounded-lg border border-white/10 shadow-2xl transition-[width] duration-300"
          style={{ width: deviceWidth, maxWidth: '100%' }}
        >
          <iframe
            ref={frameRef}
            title={`Homepage preview – ${theme.name}`}
            src={`/theme-preview/frame?theme=${initialId}`}
            className="h-full w-full bg-black"
            onLoad={() => frameRef.current?.contentWindow?.postMessage({ type: 'set-theme', id: themeId }, window.location.origin)}
          />
        </div>
      </main>
      <p className="bg-[#0e0e0e] pb-3 text-center text-[11px] text-neutral-500">
        Tip: use ← / → or keys 1–5 to switch. The live portfolio theme is not changed.
      </p>
    </div>
  )
}
