import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'

export type Theme = 'dark' | 'light'

const STORAGE_KEY = 'theme'

/** The theme-comparison frame always renders in dark mode and never touches the saved preference. */
const isPreviewFrame = () => typeof window !== 'undefined' && window.location.pathname.startsWith('/theme-preview')

function readInitialTheme(): Theme {
  if (typeof document === 'undefined') return 'dark'
  if (isPreviewFrame()) return 'dark'
  return document.documentElement.classList.contains('dark') ? 'dark' : 'light'
}

type ThemeContextValue = { theme: Theme; toggle: () => void }

const ThemeContext = createContext<ThemeContextValue>({ theme: 'dark', toggle: () => {} })

/** Dark by default; remembers the visitor's choice in localStorage. */
export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>(readInitialTheme)

  useEffect(() => {
    if (isPreviewFrame()) return
    const root = document.documentElement
    root.classList.toggle('dark', theme === 'dark')
    root.style.colorScheme = theme
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'dark' ? '#2e4052' : '#f8f4ee')
    try {
      localStorage.setItem(STORAGE_KEY, theme)
    } catch {
      /* storage unavailable – ignore */
    }
  }, [theme])

  const toggle = useCallback(() => {
    if (isPreviewFrame()) return
    setTheme((t) => (t === 'dark' ? 'light' : 'dark'))
  }, [])
  const value = useMemo(() => ({ theme, toggle }), [theme, toggle])

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
}

export function useTheme() {
  return useContext(ThemeContext)
}
