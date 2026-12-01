import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import type { Project } from '../data/projects'
import { ProjectIcon } from './ProjectVisual'
import { TiltCard } from './TiltCard'

type ProjectCardProps = {
  project: Project
  index: number
  onOpen: (slug: string) => void
}

/** Minimal project card: label, name, company, one line, 3–5 technologies, View Details. */
export function ProjectCard({ project, index, onOpen }: ProjectCardProps) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.97 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.97 }}
      transition={{ duration: 0.25 }}
      className="h-full"
    >
      <TiltCard className="h-full rounded-xl" max={5} glare={false}>
        <article className="group relative flex h-full flex-col rounded-xl border border-slate-200 bg-white p-6 transition duration-300 hover:border-brand-600 dark:border-white/[0.07] dark:bg-surface/50 dark:hover:border-coral/60">
          <div className="flex items-start justify-between gap-3">
            <span className="badge-brand">{project.categories[0].replace(' & Automation', '')}</span>
            <span className="font-display text-2xl leading-none text-slate-300 transition group-hover:text-brand-600 dark:text-white/15 dark:group-hover:text-coral">
              {String(index + 1).padStart(2, '0')}
            </span>
          </div>

          <div className="mt-5 flex items-center gap-3">
            <ProjectIcon slug={project.slug} />
            <p className="text-xs tracking-wide text-slate-500 uppercase dark:text-slate-400">{project.company}</p>
          </div>

          <h3 className="mt-3 text-lg leading-snug font-semibold">
            <button
              type="button"
              onClick={() => onOpen(project.slug)}
              aria-haspopup="dialog"
              className="text-left after:absolute after:inset-0 after:content-[''] focus-visible:outline-none"
            >
              {project.title}
            </button>
          </h3>

          <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-slate-600 dark:text-mist">{project.tagline}</p>
          <div className="flex-1" aria-hidden="true" />

          <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Main technologies">
            {project.tech.slice(0, 4).map((t) => (
              <li key={t} className="badge !text-[11px]">
                {t}
              </li>
            ))}
          </ul>

          <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.16em] text-brand-700 uppercase transition group-hover:gap-2.5 dark:text-coral">
            View details <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </span>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-xl ring-blush ring-offset-2 group-has-[button:focus-visible]:ring-2 dark:ring-offset-night"
          />
        </article>
      </TiltCard>
    </motion.div>
  )
}
