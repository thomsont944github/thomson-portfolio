import { motion, useReducedMotion, useScroll, useSpring } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { experiences } from '../data/experience'
import { Reveal } from './Reveal'
import { Section } from './Section'
import { SectionHeading } from './SectionHeading'

export function Experience() {
  const listRef = useRef<HTMLOListElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: listRef, offset: ['start 75%', 'end 55%'] })
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 24 })

  return (
    <Section id="experience" labelledBy="experience-title" className="bg-section-light">
      <SectionHeading id="experience-title" index="04" eyebrow="Experience" title="Where I've worked" highlight="worked" />

      <ol ref={listRef} className="relative space-y-12 pl-8 sm:pl-12">
        {/* Timeline path that fills as you scroll */}
        <span aria-hidden="true" className="absolute top-2 bottom-2 left-[5px] w-px bg-slate-300 sm:left-[13px] dark:bg-white/10" />
        <motion.span
          aria-hidden="true"
          style={reduce ? undefined : { scaleY: progress }}
          className="absolute top-2 bottom-2 left-[5px] w-px origin-top bg-brand-600 sm:left-[13px] dark:bg-coral"
        />

        {experiences.map((exp, i) => (
          <li key={exp.company} className="relative">
            <span aria-hidden="true" className="absolute top-2 -left-8 grid h-[11px] w-[11px] place-items-center sm:-left-12 sm:h-[27px] sm:w-[27px] sm:top-0">
              {exp.current && <span className="absolute inset-0 animate-ping rounded-full bg-coral/40" />}
              <span
                className={`relative h-[11px] w-[11px] rounded-full border-2 sm:h-3.5 sm:w-3.5 ${
                  exp.current ? 'border-brand-600 bg-brand-600 dark:border-coral dark:bg-coral' : 'border-blush bg-slate-50 dark:bg-night'
                }`}
              />
            </span>

            <Reveal delay={i * 0.05}>
              <article className="grid gap-4 lg:grid-cols-[13rem_1fr] lg:gap-10">
                <header>
                  <p className="font-mono text-xs tracking-[0.15em] text-brand-600 uppercase dark:text-blush">{exp.period}</p>
                  <h3 className="font-display mt-2 text-3xl leading-none">{exp.company}</h3>
                  <p className="mt-1.5 text-sm font-medium text-slate-600 dark:text-mist">{exp.role}</p>
                  {exp.current && <span className="badge-brand mt-3">Current</span>}
                </header>

                <div>
                  <ul className="space-y-2.5">
                    {exp.highlights.map((h) => (
                      <li key={h} className="flex gap-3 leading-relaxed text-slate-700 dark:text-mist">
                        <span aria-hidden="true" className="mt-[0.6rem] h-1.5 w-1.5 shrink-0 rounded-full bg-spark" />
                        {h}
                      </li>
                    ))}
                  </ul>

                  <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Technologies">
                    {exp.stack.map((t) => (
                      <li key={t} className="badge">
                        {t}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm">
                    <span className="font-mono text-[11px] tracking-[0.18em] text-slate-500 uppercase">Projects</span>
                    {exp.projects
                      .filter((p) => p.projectSlug)
                      .map((p) => (
                        <Link
                          key={p.name}
                          to={`/projects/${p.projectSlug}`}
                          className="inline-flex items-center gap-1 text-brand-700 underline-offset-4 hover:underline dark:text-coral"
                        >
                          {p.name.replace('Key Project: ', '').replace(' – Insulin Dosing Platform', '')}
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </Link>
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
