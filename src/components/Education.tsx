import { GraduationCap } from 'lucide-react'
import { education } from '../data/certifications'
import { Certifications } from './Certifications'
import { Reveal } from './Reveal'
import { Section } from './Section'
import { SectionHeading } from './SectionHeading'

export function Education() {
  return (
    <Section id="education" labelledBy="education-title" className="bg-section-light">
      <div className="grid gap-16 lg:grid-cols-2 lg:gap-12">
        <div>
          <SectionHeading id="education-title" eyebrow="Education" title="Academic background" />
          <ol className="space-y-4">
            {education.map((e, i) => (
              <li key={e.qualification}>
                <Reveal delay={i * 0.06}>
                  <article className="glass card-hover flex gap-4 p-5 sm:p-6">
                    <span className="bg-brand-gradient grid h-11 w-11 shrink-0 place-items-center rounded-xl text-white shadow-md shadow-indigo-500/25">
                      <GraduationCap className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                        <h3 className="text-base font-semibold">
                          {e.qualification}
                          {e.field && <span className="font-normal text-slate-600 dark:text-slate-400"> – {e.field}</span>}
                        </h3>
                        <span className="font-mono text-xs text-slate-500">{e.period}</span>
                      </div>
                      <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                        {e.institution}
                        {e.location && `, ${e.location}`}
                      </p>
                      <p className="mt-2 inline-block font-mono text-xs font-medium text-indigo-600 dark:text-accent-400">{e.score}</p>
                    </div>
                  </article>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
        <Certifications />
      </div>
    </Section>
  )
}
