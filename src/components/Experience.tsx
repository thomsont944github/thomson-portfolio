import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring } from 'framer-motion'
import { ArrowUpRight, BriefcaseBusiness, ChevronDown } from 'lucide-react'
import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { experiences, type ExperienceProject } from '../data/experience'
import { Reveal } from './Reveal'
import { Section } from './Section'
import { SectionHeading } from './SectionHeading'

function ProjectBlock({ project, defaultOpen }: { project: ExperienceProject; defaultOpen: boolean }) {
  const [open, setOpen] = useState(defaultOpen)
  const panelId = `exp-${project.projectSlug ?? project.name.replace(/\W+/g, '-').toLowerCase()}`

  return (
    <div className="rounded-xl border border-white/80 bg-white/70 transition hover:border-lavender-300 dark:border-white/5 dark:bg-white/[0.03] dark:hover:border-lavender-400/30">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-controls={panelId}
        className="flex w-full items-start justify-between gap-4 rounded-xl px-5 py-4 text-left"
      >
        <span>
          <span className="block font-semibold text-heading dark:text-white">{project.name}</span>
          {project.period && <span className="mt-0.5 block font-mono text-xs text-slate-500">{project.period}</span>}
        </span>
        <ChevronDown
          aria-hidden="true"
          className={`mt-1 h-4 w-4 shrink-0 text-slate-400 transition-transform ${open ? 'rotate-180' : ''}`}
        />
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={panelId}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden"
          >
            <div className="px-5 pb-5">
              {project.summary && <p className="mb-3 text-sm text-slate-600 italic dark:text-slate-400">{project.summary}</p>}
              <ul className="space-y-2">
                {project.points.map((pt) => (
                  <li key={pt} className="flex gap-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                    <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-500" />
                    {pt}
                  </li>
                ))}
              </ul>
              <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                {project.tech.length > 0 && (
                  <ul className="flex flex-wrap gap-1.5" aria-label="Technologies">
                    {project.tech.map((t) => (
                      <li key={t} className="badge">
                        {t}
                      </li>
                    ))}
                  </ul>
                )}
                {project.projectSlug && (
                  <Link
                    to={`/projects/${project.projectSlug}`}
                    className="inline-flex items-center gap-1 text-sm font-medium text-indigo-600 hover:underline dark:text-lavender-300"
                  >
                    Case study <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export function Experience() {
  const listRef = useRef<HTMLOListElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: listRef, offset: ['start 75%', 'end 55%'] })
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 24 })

  return (
    <Section id="experience" labelledBy="experience-title" className="bg-section-blue overflow-hidden">
      <div aria-hidden="true" className="pointer-events-none absolute -top-24 -left-32 h-96 w-96 rounded-full bg-brand-300/25 blur-3xl dark:bg-brand-600/10" />
      <SectionHeading
        id="experience-title"
        eyebrow="Professional experience"
        title="Career timeline"
        description="Enterprise delivery across healthcare, finance, banking and travel – from .NET APIs and React front ends to integrations and AI agents."
      />

      <ol ref={listRef} className="relative space-y-10 pl-7 sm:pl-12">
        {/* Glowing timeline path that fills as you scroll */}
        <span aria-hidden="true" className="absolute top-2 bottom-2 left-[5px] w-[3px] rounded-full bg-indigo-200/70 sm:left-[13px] dark:bg-white/10" />
        <motion.span
          aria-hidden="true"
          style={reduce ? undefined : { scaleY: progress }}
          className="absolute top-2 bottom-2 left-[5px] w-[3px] origin-top rounded-full bg-gradient-to-b from-brand-500 via-brand-400 to-accent-400 shadow-[0_0_14px_2px_rgba(59,130,246,0.5)] sm:left-[13px]"
        />
        {experiences.map((exp, i) => (
          <li key={exp.company} className="relative">
            <span aria-hidden="true" className="absolute top-7 -left-7 grid h-[13px] w-[13px] place-items-center sm:-left-12 sm:h-[29px] sm:w-[29px] sm:top-5">
              {exp.current && <span className="absolute inset-0 animate-ping rounded-full bg-accent-400/50" />}
              <span
                className={`relative h-[13px] w-[13px] rounded-full ring-4 ring-slate-50 sm:h-4 sm:w-4 dark:ring-ink-900 ${
                  exp.current ? 'bg-gradient-to-br from-accent-400 to-brand-500' : 'bg-gradient-to-br from-brand-500 to-accent-400'
                }`}
              />
            </span>
            <Reveal delay={i * 0.05}>
              <article className="glass glow-border p-6 sm:p-8">
                <header className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <h3 className="flex items-center gap-2 text-xl font-bold">
                      <span className="bg-brand-gradient grid h-9 w-9 place-items-center rounded-lg text-white shadow-md shadow-indigo-500/25"><BriefcaseBusiness className="h-4.5 w-4.5" aria-hidden="true" /></span>
                      {exp.company}
                    </h3>
                    <p className="mt-1 font-medium text-slate-700 dark:text-slate-300">{exp.role}</p>
                  </div>
                  <p className="flex items-center gap-2 font-mono text-sm text-slate-500 dark:text-slate-400">
                    {exp.period}
                    {exp.current && <span className="badge-brand !py-0.5">Current</span>}
                  </p>
                </header>

                {exp.points && (
                  <ul className="mt-5 space-y-2">
                    {exp.points.map((pt) => (
                      <li key={pt} className="flex gap-3 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-400">
                        <span aria-hidden="true" className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-500" />
                        {pt}
                      </li>
                    ))}
                  </ul>
                )}
                {exp.tech && (
                  <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Technologies">
                    {exp.tech.map((t) => (
                      <li key={t} className="badge">
                        {t}
                      </li>
                    ))}
                  </ul>
                )}

                <div className="mt-6">
                  <p className="mb-3 font-mono text-xs tracking-wider text-slate-500 uppercase">Projects</p>
                  <div className="space-y-3">
                    {exp.projects.map((p, idx) => (
                      <ProjectBlock key={p.name} project={p} defaultOpen={i === 0 && idx === 0} />
                    ))}
                  </div>
                </div>
              </article>
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  )
}
