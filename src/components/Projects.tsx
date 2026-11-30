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
    <Section id="projects" labelledBy="projects-title" className="bg-section-light overflow-hidden">
      <div aria-hidden="true" className="pointer-events-none absolute top-1/4 -right-40 h-[28rem] w-[28rem] rounded-full bg-lavender-300/25 blur-3xl dark:bg-lavender-500/10" />
      <div aria-hidden="true" className="pointer-events-none absolute bottom-0 -left-40 h-[24rem] w-[24rem] rounded-full bg-accent-400/15 blur-3xl" />
      <SectionHeading
        id="projects-title"
        eyebrow="Featured projects"
        title="Selected work & case studies"
        description="Enterprise projects I have contributed to. Click a card for a quick view, or open the full case study – without exposing confidential client details."
      />

      <div role="group" aria-label="Filter projects by category" className="mb-10 flex flex-wrap gap-2">
        {filters.map((f) => {
          const selected = filter === f
          return (
            <button
              key={f}
              type="button"
              onClick={() => setFilter(f)}
              aria-pressed={selected}
              className={`rounded-full border px-4 py-2 text-sm font-medium transition ${
                selected
                  ? 'border-brand-600 bg-brand-600 text-white shadow-md shadow-indigo-500/25'
                  : 'border-slate-300 bg-white/80 text-slate-700 backdrop-blur hover:border-lavender-400 dark:border-white/10 dark:bg-white/5 dark:text-slate-300 dark:hover:border-lavender-400/50'
              }`}
            >
              {f}
              <span className={`ml-2 font-mono text-xs ${selected ? 'text-white/80' : 'text-slate-400'}`}>{countFor(f)}</span>
            </button>
          )
        })}
      </div>

      <p className="sr-only" aria-live="polite">
        Showing {visible.length} project{visible.length === 1 ? '' : 's'}
      </p>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence initial={false}>
          {visible.map((p) => (
            <ProjectCard key={p.slug} project={p} onOpen={setOpenSlug} />
          ))}
        </AnimatePresence>
      </div>
      <ProjectModal project={openProject} onClose={closeModal} />
    </Section>
  )
}
