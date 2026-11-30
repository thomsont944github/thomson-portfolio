import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Suspense, useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { useTheme } from '../hooks/useTheme'
import { Footer } from './Footer'
import { Navbar } from './Navbar'

/** Scrolls to the hash target (e.g. /#projects) or to the top when the route changes. */
function ScrollManager() {
  const { pathname, hash, key } = useLocation()

  useEffect(() => {
    if (hash) {
      // Wait a frame so the target section has rendered.
      // Wait a frame so the target has rendered, then correct the position a few times in case
      // lazily-loaded 3D sections above it change height while scrolling.
      const id = decodeURIComponent(hash.slice(1))
      const go = (behavior: ScrollBehavior) => document.getElementById(id)?.scrollIntoView({ behavior, block: 'start' })
      const timers = [window.setTimeout(() => go('smooth'), 60)]
      for (const delay of [900, 1600, 2400]) {
        timers.push(
          window.setTimeout(() => {
            const el = document.getElementById(id)
            if (!el) return
            const offset = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0
            if (Math.abs(el.getBoundingClientRect().top - offset) > 6) go('smooth')
          }, delay),
        )
      }
      // Stop correcting as soon as the visitor scrolls themselves.
      const cancel = () => timers.forEach((t) => window.clearTimeout(t))
      window.addEventListener('wheel', cancel, { passive: true, once: true })
      window.addEventListener('touchstart', cancel, { passive: true, once: true })
      return () => {
        cancel()
        window.removeEventListener('wheel', cancel)
        window.removeEventListener('touchstart', cancel)
      }
    }
    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [pathname, hash, key])

  return null
}

function PageLoader() {
  return (
    <div role="status" className="flex min-h-[70vh] items-center justify-center pt-16">
      <span className="h-8 w-8 animate-spin rounded-full border-2 border-brand-500 border-t-transparent" aria-hidden="true" />
      <span className="sr-only">Loading…</span>
    </div>
  )
}

export function Layout() {
  const { theme, toggle } = useTheme()
  const location = useLocation()
  const reduce = useReducedMotion()

  return (
    <div className="flex min-h-screen flex-col">
      <ScrollManager />
      <Navbar theme={theme} onToggleTheme={toggle} />
      <AnimatePresence mode="wait" initial={false}>
        <motion.main
          id="main"
          tabIndex={-1}
          key={location.pathname}
          className="flex-1 outline-none"
          initial={reduce ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={reduce ? undefined : { opacity: 0 }}
          transition={{ duration: 0.2 }}
        >
          <Suspense fallback={<PageLoader />}>
            <Outlet />
          </Suspense>
        </motion.main>
      </AnimatePresence>
      <Footer />
    </div>
  )
}
