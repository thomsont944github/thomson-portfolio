import {
  animate,
  motion,
  useAnimationFrame,
  useInView,
  useMotionValue,
  useReducedMotion,
  useTransform,
  type MotionValue,
} from 'framer-motion'
import { BriefcaseBusiness, Bot, Cloud, Code2, Database, Hand, RefreshCcw } from 'lucide-react'
import { useRef, useState, type PointerEvent } from 'react'
import { profile } from '../data/profile'

const floatingChips = [
  { Icon: Code2, label: 'C#', className: '-top-4 -left-4', color: 'text-brand-500', delay: '0s' },
  { Icon: Cloud, label: 'Azure', className: 'top-1/4 -right-6', color: 'text-accent-400', delay: '1.5s' },
  { Icon: Database, label: 'SQL', className: 'top-[55%] -left-7', color: 'text-emerald-500', delay: '0.8s' },
  { Icon: Bot, label: 'AI', className: '-bottom-5 right-6', color: 'text-brand-400', delay: '2.2s' },
]

function sum(values: MotionValue<number>[]) {
  return values.reduce((a, v) => a + v.get(), 0)
}

/**
 * Hero visual (reference Dec_1_1): the profile card as a real 3D object.
 *  - gently sways on its own,
 *  - tilts towards the mouse,
 *  - click/touch-and-drag spins it a full 360° (with inertia) and it settles on the front or back face,
 *  - floating technology chips sit in front of the card for parallax depth.
 */
export function ProfileCard3D() {
  const reduce = useReducedMotion()
  const wrapRef = useRef<HTMLDivElement>(null)
  const inView = useInView(wrapRef, { margin: '0px 0px -10% 0px' })
  const [error, setError] = useState(false)
  const [flipped, setFlipped] = useState(false)

  const dragY = useMotionValue(0) // accumulated drag rotation (deg)
  const tiltX = useMotionValue(0)
  const tiltY = useMotionValue(0)
  const swayX = useMotionValue(0)
  const swayY = useMotionValue(0)
  const rotateY = useTransform([dragY, tiltY, swayY] as MotionValue<number>[], () => sum([dragY, tiltY, swayY]))
  const rotateX = useTransform([tiltX, swayX] as MotionValue<number>[], () => sum([tiltX, swayX]))

  const drag = useRef<{ active: boolean; startX: number; startRot: number; lastX: number; lastT: number; velocity: number; moved: boolean }>({
    active: false,
    startX: 0,
    startRot: 0,
    lastX: 0,
    lastT: 0,
    velocity: 0,
    moved: false,
  })
  const hovering = useRef(false)

  // Idle sway (automatic, subtle) – paused off-screen, while interacting, or for reduced motion.
  useAnimationFrame((t) => {
    if (reduce || !inView) return
    const idle = !drag.current.active && !hovering.current
    const targetY = idle ? Math.sin(t / 1600) * 9 : 0
    const targetX = idle ? Math.cos(t / 2100) * 3 : 0
    swayY.set(swayY.get() + (targetY - swayY.get()) * 0.05)
    swayX.set(swayX.get() + (targetX - swayX.get()) * 0.05)
  })

  const settle = (velocity = 0) => {
    const projected = dragY.get() + velocity * 0.12
    const target = Math.round(projected / 180) * 180
    setFlipped(Math.abs(Math.round(target / 180)) % 2 === 1)
    animate(dragY, target, { type: 'spring', stiffness: 110, damping: 16, velocity })
  }

  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0) return
    drag.current = { active: true, startX: e.clientX, startRot: dragY.get(), lastX: e.clientX, lastT: performance.now(), velocity: 0, moved: false }
    dragY.stop()
  }

  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    const d = drag.current
    if (d.active) {
      const dx = e.clientX - d.startX
      if (Math.abs(dx) > 4 && !d.moved) {
        d.moved = true
        e.currentTarget.setPointerCapture(e.pointerId)
      }
      if (d.moved) {
        dragY.set(d.startRot + dx * 0.6)
        const now = performance.now()
        const dt = Math.max(now - d.lastT, 1)
        const v = ((e.clientX - d.lastX) * 0.6 * 1000) / dt
        // smooth + clamp so a fast flick spins at most about one extra face
        d.velocity = Math.max(-720, Math.min(720, d.velocity * 0.6 + v * 0.4))
        d.lastX = e.clientX
        d.lastT = now
      }
      tiltX.set(0)
      tiltY.set(0)
      return
    }
    if (reduce || e.pointerType !== 'mouse') return
    const r = e.currentTarget.getBoundingClientRect()
    const px = (e.clientX - r.left) / r.width - 0.5
    const py = (e.clientY - r.top) / r.height - 0.5
    animate(tiltY, px * 18, { duration: 0.3 })
    animate(tiltX, -py * 14, { duration: 0.3 })
  }

  const endDrag = () => {
    const d = drag.current
    if (!d.active) return
    d.active = false
    if (d.moved) settle(d.velocity)
  }

  const flip = () => {
    const current = dragY.get()
    const target = Math.round(current / 180) * 180 + 180
    setFlipped((f) => !f)
    animate(dragY, target, { type: 'spring', stiffness: 90, damping: 15 })
  }

  return (
    <div className="mx-auto w-full max-w-sm px-6 sm:px-0">
      <div
        ref={wrapRef}
        className="relative cursor-grab touch-pan-y select-none active:cursor-grabbing [perspective:1100px]"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onPointerEnter={() => (hovering.current = true)}
        onPointerLeave={() => {
          hovering.current = false
          endDrag()
          animate(tiltX, 0, { duration: 0.5 })
          animate(tiltY, 0, { duration: 0.5 })
        }}
      >
        <div aria-hidden="true" className="absolute -inset-6 rounded-[2.5rem] bg-gradient-to-br from-brand-500/25 via-accent-400/10 to-transparent blur-2xl" />

        <motion.div style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }} className="relative">
          {/* FRONT */}
          <div className="relative [backface-visibility:hidden]" style={{ transformStyle: 'preserve-3d' }} aria-hidden={flipped}>
            <div className="glass glow-border relative !rounded-[2rem] p-4">
              <div className="relative aspect-[4/5] overflow-hidden rounded-[1.4rem] bg-slate-200 dark:bg-ink-800">
                {error ? (
                  <div role="img" aria-label={profile.name} className="bg-brand-gradient grid h-full w-full place-items-center">
                    <span className="font-mono text-6xl font-bold text-white">TT</span>
                  </div>
                ) : (
                  <img
                    src={profile.photo}
                    alt={`Portrait of ${profile.name}`}
                    width={804}
                    height={1072}
                    fetchPriority="high"
                    decoding="async"
                    draggable={false}
                    onError={() => setError(true)}
                    className="h-full w-full object-cover object-[50%_20%]"
                  />
                )}
                <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-ink-950/90 via-ink-950/30 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-5">
                  <p className="text-lg font-bold text-white">{profile.name}</p>
                  <p className="text-sm text-white/80">{profile.title}</p>
                </div>
              </div>
              <div className="mt-4 flex items-center justify-between gap-3 px-1">
                <span className="flex items-center gap-2 text-sm font-medium text-slate-900 dark:text-white">
                  <BriefcaseBusiness className="h-4 w-4 text-brand-500" aria-hidden="true" /> {profile.experience} experience
                </span>
                <span className="badge-brand shrink-0 !py-0.5 whitespace-nowrap">{profile.location.split(',')[0]}, IN</span>
              </div>
            </div>

            {floatingChips.map(({ Icon, label, className, color, delay }) => (
              <span
                key={label}
                aria-hidden="true"
                style={{ animationDelay: delay, transform: 'translateZ(60px)' }}
                className={`absolute [backface-visibility:hidden] ${className}`}
              >
                <span className="glass animate-float flex items-center gap-1.5 !rounded-xl px-3 py-2 text-xs font-semibold text-slate-900 shadow-lg dark:text-white" style={{ animationDelay: delay }}>
                  <Icon className={`h-4 w-4 ${color}`} /> {label}
                </span>
              </span>
            ))}
          </div>

          {/* BACK */}
          <div
            className="glass glow-border absolute inset-0 flex flex-col justify-between !rounded-[2rem] p-7 [backface-visibility:hidden]"
            style={{ transform: 'rotateY(180deg)' }}
            aria-hidden={!flipped}
          >
            <div>
              <span className="grid h-12 w-12 place-items-center rounded-xl bg-gradient-to-br from-brand-600 to-accent-500 font-mono text-xl font-bold text-white shadow-md shadow-brand-600/30">
                T
              </span>
              <p className="mt-5 text-xl font-bold text-slate-900 dark:text-white">{profile.name}</p>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">{profile.title}</p>
            </div>
            <dl className="space-y-3">
              {profile.highlights.map((h) => (
                <div key={h.label} className="border-t border-slate-200 pt-3 dark:border-white/8">
                  <dt className="font-mono text-[11px] tracking-wider text-slate-500 uppercase">{h.label}</dt>
                  <dd className="mt-0.5 text-sm font-medium text-slate-900 dark:text-white">{h.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </motion.div>
      </div>

      <div className="mt-8 flex items-center justify-center gap-3">
        <span className="flex items-center gap-1.5 font-mono text-[11px] text-slate-500 dark:text-slate-400">
          <Hand className="h-3.5 w-3.5" aria-hidden="true" /> Drag to spin 360°
        </span>
        <button
          type="button"
          onClick={flip}
          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-2.5 py-1 font-mono text-[11px] text-slate-600 transition hover:border-brand-400 hover:text-brand-600 dark:border-white/10 dark:text-slate-300 dark:hover:border-brand-400/50 dark:hover:text-white"
          aria-pressed={flipped}
        >
          <RefreshCcw className="h-3 w-3" aria-hidden="true" /> {flipped ? 'Show photo' : 'Flip card'}
        </button>
      </div>
    </div>
  )
}
