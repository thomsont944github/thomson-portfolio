import { AnimatePresence } from 'framer-motion'
import { useCallback, useMemo, useState } from 'react'
import { projectCategories, projects, type ProjectCategory } from '../data/projects'
import { ProjectCard } from './ProjectCard'
import { ProjectModal } from './ProjectModal'
import { Section } from './Section'
import { SectionHeading } from './SectionHeading'

type Filter = 'All' | ProjectCategory

export function Projects() {
  const [filter, setFilter] = useState<Filter>('All')
  const [openSlug, setOpenSlug] = useState<string | null>(null)
  const closeModal = useCallback(() => setOpenSlug(null), [])
  const openProject = projects.find((p) => p.slug === openSlug) ?? null
  const filters: Filter[] = ['All', ...projectCategories]

  const visible = useMemo(
    () => (filter === 'All' ? projects : projects.filter((p) => p.categories.includes(filter))),
    [filter],
  )

  const countFor = (f: Filter) => (f === 'All' ? projects.length : projects.filter((p) => p.categories.includes(f)).length)

  return (
    <Section id="projects" labelledBy="projects-title" className="bg-section-blue">
      <SectionHeading
        id="projects-title"
        index="05"
        eyebrow="Projects"
        title="Selected work"
        highlight="work"
        description="Eight enterprise projects. Open any card for the full details."
      />

      <div role="group" aria-label="Filter projects by category" className="mb-8 flex flex-wrap gap-2">
        {filters.map((f) => {
          const selected = filter === f
          return (
            <button
              key={f}
              type="button"
              onClick={() => setFilter(f)}
              aria-pressed={selected}
              className={`rounded-md border px-3.5 py-1.5 text-xs font-semibold tracking-[0.12em] uppercase transition ${
                selected
                  ? 'border-brand-600 bg-brand-600 text-white dark:border-coral dark:bg-coral dark:text-night'
                  : 'border-slate-300 bg-transparent text-slate-700 hover:border-brand-600 dark:border-white/15 dark:text-mist dark:hover:border-coral dark:hover:text-coral'
              }`}
            >
              {f}
              <span className={`ml-2 font-mono text-xs ${selected ? 'opacity-70' : 'text-slate-400'}`}>{countFor(f)}</span>
            </button>
          )
        })}
      </div>

      <p className="sr-only" aria-live="polite">
        Showing {visible.length} project{visible.length === 1 ? '' : 's'}
      </p>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <AnimatePresence initial={false}>
          {visible.map((p) => (
            <ProjectCard key={p.slug} project={p} index={projects.indexOf(p)} onOpen={setOpenSlug} />
          ))}
        </AnimatePresence>
      </div>
      <ProjectModal project={openProject} onClose={closeModal} />
    </Section>
  )
}
