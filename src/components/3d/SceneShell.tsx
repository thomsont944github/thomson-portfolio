import { Suspense, useEffect, useRef, useState, type ReactNode } from 'react'
import { hasWebGL } from './capabilities'

type SceneShellProps = {
  /** Rendered once the shell is near the viewport and WebGL is available. Receives whether it is on screen. */
  children: (active: boolean) => ReactNode
  /** Static content shown when WebGL is unavailable (and while the 3D code downloads). */
  fallback: ReactNode
  className?: string
  /** Accessible description of the visual. */
  label: string
}

/**
 * Wraps a 3D scene so that it:
 *  - only downloads/mounts when scrolled near (lazy),
 *  - pauses rendering when off-screen (`active` = false),
 *  - shows a static fallback when WebGL is not supported.
 */
export function SceneShell({ children, fallback, className = '', label }: SceneShellProps) {
  const ref = useRef<HTMLDivElement>(null)
  const [near, setNear] = useState(false)
  const [active, setActive] = useState(false)
  const [supported] = useState(() => (typeof window === 'undefined' ? false : hasWebGL()))

  useEffect(() => {
    const el = ref.current
    if (!el || !supported) return
    const nearObserver = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setNear(true)
          nearObserver.disconnect()
        }
      },
      { rootMargin: '400px 0px' },
    )
    const activeObserver = new IntersectionObserver(([entry]) => setActive(entry.isIntersecting), { threshold: 0.05 })
    nearObserver.observe(el)
    activeObserver.observe(el)
    return () => {
      nearObserver.disconnect()
      activeObserver.disconnect()
    }
  }, [supported])

  return (
    <div ref={ref} className={`relative ${className}`} role="group" aria-label={label}>
      {supported && near ? <Suspense fallback={fallback}>{children(active)}</Suspense> : fallback}
    </div>
  )
}
