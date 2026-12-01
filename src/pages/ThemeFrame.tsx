import { useEffect } from 'react'
import { setPalette } from '../theme/palette'
import { applyThemeToDocument, THEMES } from '../theme/themes'
import Home from './Home'

/**
 * Renders the real homepage with a candidate colour theme applied.
 * Loaded inside an <iframe> by /theme-preview so the live site's theme is never touched.
 * The parent page switches themes instantly with postMessage({ type: 'set-theme', id }).
 */
export default function ThemeFrame() {
  useEffect(() => {
    const apply = (id: number) => {
      const t = THEMES.find((x) => x.id === id) ?? THEMES[0]
      applyThemeToDocument(t.palette)
      setPalette(t.palette)
    }
    const initial = Number(new URLSearchParams(window.location.search).get('theme')) || 1
    apply(initial)

    const meta = document.createElement('meta')
    meta.name = 'robots'
    meta.content = 'noindex, nofollow'
    document.head.appendChild(meta)

    const onMessage = (e: MessageEvent) => {
      if (e.origin !== window.location.origin) return
      if (e.data?.type === 'set-theme') apply(Number(e.data.id))
    }
    window.addEventListener('message', onMessage)
    return () => {
      window.removeEventListener('message', onMessage)
      meta.remove()
    }
  }, [])

  return <Home />
}
