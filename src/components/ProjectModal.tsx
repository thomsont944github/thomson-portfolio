import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight, CalendarDays, CheckCircle2, Lightbulb, Target, Wrench, X } from 'lucide-react'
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
      <h3 className="flex items-center gap-2 text-sm font-bold tracking-wide text-heading uppercase dark:text-white">
        <span className="text-indigo-500 dark:text-lavender-300">{icon}</span>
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
          <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-500" />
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
          <div className="absolute inset-0 bg-navy-950/60 backdrop-blur-sm" onClick={onClose} aria-hidden="true" />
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
            className="relative flex max-h-[92vh] w-full max-w-3xl flex-col overflow-hidden rounded-t-3xl bg-white shadow-2xl outline-none sm:rounded-3xl dark:bg-ink-850"
          >
            <div className="relative shrink-0">
              <ProjectVisual slug={project.slug} className="h-36 sm:h-44" />
              <button
                type="button"
                onClick={onClose}
                className="absolute top-3 right-3 grid h-10 w-10 place-items-center rounded-xl border border-white/40 bg-white/25 text-white backdrop-blur-md transition hover:bg-white/40"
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
              <h2 id="project-modal-title" className="mt-4 text-2xl leading-tight font-extrabold sm:text-3xl">
                {project.title}
              </h2>
              <p className="mt-1.5 text-slate-500 dark:text-slate-400">
                {project.company} · {project.domain}
                {project.period && (
                  <span className="ml-2 inline-flex items-center gap-1 font-mono text-xs">
                    <CalendarDays className="h-3.5 w-3.5" aria-hidden="true" /> {project.period}
                  </span>
                )}
              </p>

              <div className="mt-6 space-y-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {project.overview.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>

              <div className="mt-7 grid gap-7 sm:grid-cols-2">
                <Block icon={<Target className="h-4 w-4" />} title="Business problem">
                  <p>{project.problem}</p>
                </Block>
                <Block icon={<Lightbulb className="h-4 w-4" />} title="Technical challenges">
                  <List items={project.challenges} />
                </Block>
                <div className="sm:col-span-2">
                  <Block icon={<CheckCircle2 className="h-4 w-4" />} title="My responsibilities">
                    <List items={project.contribution} />
                  </Block>
                </div>
                <div className="sm:col-span-2">
                  <Block icon={<Wrench className="h-4 w-4" />} title="Technologies used">
                    <ul className="flex flex-wrap gap-2">
                      {project.tech.map((t) => (
                        <li key={t} className="badge">
                          {t}
                        </li>
                      ))}
                    </ul>
                  </Block>
                </div>
                {project.outcome && (
                  <div className="sm:col-span-2">
                    <Block icon={<CheckCircle2 className="h-4 w-4" />} title="Outcome">
                      <p>{project.outcome}</p>
                    </Block>
                  </div>
                )}
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-6 dark:border-white/10">
                <p className="text-xs text-slate-500 dark:text-slate-400">No confidential client code, data or architecture is shown.</p>
                <Link to={`/projects/${project.slug}`} onClick={onClose} className="btn btn-primary">
                  Full case study <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
