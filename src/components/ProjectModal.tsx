import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowLeft, ArrowUpRight, CalendarDays, CheckCircle2, Cpu, Layers, Lightbulb, Target, Wrench, X } from 'lucide-react'
import { useEffect, useRef, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import type { Project } from '../data/projects'
import { ProjectVisual } from './ProjectVisual'

type ProjectModalProps = {
  project: Project | null
  onClose: () => void
}

function Block({ icon, title, children }: { icon: ReactNode; title: string; children: ReactNode }) {
  return (
    <section>
      <h3 className="flex items-center gap-2 font-mono text-xs font-medium tracking-[0.18em] text-brand-700 uppercase dark:text-coral">
        <span aria-hidden="true">{icon}</span>
        {title}
      </h3>
      <div className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">{children}</div>
    </section>
  )
}

function List({ items }: { items: string[] }) {
  return (
    <ul className="space-y-2">
      {items.map((it) => (
        <li key={it} className="flex gap-2.5">
          <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blush" />
          <span>{it}</span>
        </li>
      ))}
    </ul>
  )
}

/** Accessible project quick-view dialog (Escape / backdrop to close, focus kept inside, scroll locked). */
export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const reduce = useReducedMotion()
  const dialogRef = useRef<HTMLDivElement>(null)
  const lastFocused = useRef<HTMLElement | null>(null)

  useEffect(() => {
    if (!project) return
    lastFocused.current = document.activeElement as HTMLElement
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const t = window.setTimeout(() => dialogRef.current?.focus(), 30)

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'Tab' && dialogRef.current) {
        const focusable = dialogRef.current.querySelectorAll<HTMLElement>('a[href], button:not([disabled])')
        if (focusable.length === 0) return
        const first = focusable[0]
        const last = focusable[focusable.length - 1]
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault()
          last.focus()
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault()
          first.focus()
        }
      }
    }
    window.addEventListener('keydown', onKey)
    return () => {
      window.clearTimeout(t)
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = prevOverflow
      lastFocused.current?.focus?.()
    }
  }, [project, onClose])

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          className="fixed inset-0 z-[60] flex items-end justify-center p-0 sm:items-center sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <div className="absolute inset-0 bg-night/80 backdrop-blur-sm" onClick={onClose} aria-hidden="true" />
          <motion.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            tabIndex={-1}
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: 40, rotateX: 8, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: 30, scale: 0.98 }}
            transition={{ type: 'spring', stiffness: 260, damping: 26 }}
            style={{ transformPerspective: 1000 }}
            className="relative flex max-h-[92vh] w-full max-w-2xl flex-col overflow-hidden rounded-t-xl border border-slate-200 bg-white shadow-2xl outline-none sm:rounded-xl dark:border-white/10 dark:bg-night"
          >
            <div className="relative shrink-0">
              <ProjectVisual slug={project.slug} className="h-24 sm:h-28" />
              <button
                type="button"
                onClick={onClose}
                className="absolute top-3 right-3 grid h-10 w-10 place-items-center rounded-md border border-white/20 bg-night/60 text-white transition hover:border-coral hover:text-coral"
                aria-label="Close project details"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="overflow-y-auto p-6 sm:p-8">
              <div className="flex flex-wrap gap-2">
                {project.categories.map((c) => (
                  <span key={c} className="badge-brand">
                    {c}
                  </span>
                ))}
              </div>
              <h2 id="project-modal-title" className="font-display mt-4 text-4xl leading-none sm:text-5xl">
                {project.title}
              </h2>
              <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
                {project.company} · {project.domain}
                {project.period && (
                  <span className="ml-2 inline-flex items-center gap-1 font-mono text-xs">
                    <CalendarDays className="h-3.5 w-3.5" aria-hidden="true" /> {project.period}
                  </span>
                )}
              </p>

              <div className="mt-8 space-y-7">
                <Block icon={<Layers className="h-4 w-4" />} title="Overview">
                  <div className="space-y-2">
                    {project.overview.map((p) => (
                      <p key={p}>{p}</p>
                    ))}
                  </div>
                </Block>
                <Block icon={<Target className="h-4 w-4" />} title="Business problem">
                  <p>{project.problem}</p>
                </Block>
                <Block icon={<CheckCircle2 className="h-4 w-4" />} title="My role & responsibilities">
                  <List items={project.contribution} />
                </Block>
                <Block icon={<Cpu className="h-4 w-4" />} title="Technical implementation">
                  <List items={project.implementation} />
                </Block>
                <Block icon={<Wrench className="h-4 w-4" />} title="Technologies">
                  <ul className="flex flex-wrap gap-1.5">
                    {project.tech.map((t) => (
                      <li key={t} className="badge">
                        {t}
                      </li>
                    ))}
                  </ul>
                </Block>
                <Block icon={<Lightbulb className="h-4 w-4" />} title={project.outcome ? 'Key contributions & outcome' : 'Key engineering challenges'}>
                  {project.outcome && <p className="mb-3">{project.outcome}</p>}
                  <List items={project.challenges} />
                </Block>
              </div>

              <div className="mt-10 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-6 dark:border-white/10">
                <button type="button" onClick={onClose} className="btn btn-secondary">
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Back to projects
                </button>
                <Link to={`/projects/${project.slug}`} onClick={onClose} className="btn btn-ghost !px-2">
                  Open as page <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
              <p className="mt-4 text-xs text-slate-500 dark:text-slate-400">No confidential client code, data or architecture is shown.</p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
