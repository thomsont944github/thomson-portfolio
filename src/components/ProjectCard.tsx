import { motion } from 'framer-motion'
import { ArrowUpRight, Building2 } from 'lucide-react'
import type { Project } from '../data/projects'
import { ProjectVisual } from './ProjectVisual'
import { TiltCard } from './TiltCard'

type ProjectCardProps = {
  project: Project
  onOpen: (slug: string) => void
}

/** Interactive project card: 3D tilt, glowing gradient edge and illustration. Opens the project modal. */
export function ProjectCard({ project, onOpen }: ProjectCardProps) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.25 }}
      className="h-full"
    >
      <TiltCard className="h-full rounded-2xl">
        <article className="glow-border group relative flex h-full flex-col overflow-hidden rounded-2xl bg-white shadow-sm transition duration-300 hover:shadow-2xl hover:shadow-indigo-500/15 dark:bg-ink-850">
          <ProjectVisual slug={project.slug} className="h-36 shrink-0" />
          <div className="flex flex-1 flex-col p-6 [transform:translateZ(20px)]">
            <div className="flex flex-wrap items-center gap-2">
              {project.categories.map((c) => (
                <span key={c} className="badge-brand !py-0.5 !text-[11px]">
                  {c}
                </span>
              ))}
            </div>

            <h3 className="mt-4 text-lg leading-snug font-bold">
              <button
                type="button"
                onClick={() => onOpen(project.slug)}
                aria-haspopup="dialog"
                className="text-left after:absolute after:inset-0 after:content-[''] focus-visible:outline-none"
              >
                {project.title}
              </button>
            </h3>
            <p className="mt-1 text-sm font-medium text-slate-500 dark:text-slate-400">{project.subtitle}</p>

            <p className="mt-4 flex-1 text-sm leading-relaxed text-slate-600 dark:text-slate-400">{project.summary}</p>

            <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Technologies">
              {project.tech.slice(0, 5).map((t) => (
                <li key={t} className="badge !text-[11px]">
                  {t}
                </li>
              ))}
              {project.tech.length > 5 && <li className="badge !text-[11px]">+{project.tech.length - 5}</li>}
            </ul>

            <div className="mt-6 flex items-end justify-between gap-4 border-t border-slate-200 pt-4 text-sm dark:border-white/5">
              <span className="flex min-w-0 items-start gap-2 text-slate-500 dark:text-slate-400">
                <Building2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                <span className="min-w-0 leading-tight">
                  <span className="block font-medium text-slate-700 dark:text-slate-300">{project.company}</span>
                  <span className="block text-xs">{project.domain}</span>
                </span>
              </span>
              <span className="flex shrink-0 items-center gap-1 font-medium whitespace-nowrap text-indigo-600 transition group-hover:gap-2 dark:text-lavender-300">
                View details <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </span>
            </div>
          </div>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-2xl ring-indigo-500 ring-offset-2 group-has-[button:focus-visible]:ring-2"
          />
        </article>
      </TiltCard>
    </motion.div>
  )
}
