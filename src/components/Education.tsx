import { education } from '../data/certifications'
import { Certifications } from './Certifications'
import { Reveal } from './Reveal'
import { Section } from './Section'
import { SectionHeading } from './SectionHeading'

export function Education() {
  return (
    <Section id="education" labelledBy="education-title" className="bg-section-blue">
      <SectionHeading id="education-title" index="07" eyebrow="Education & Certifications" title="Learning" highlight="Learning" />
      <div className="grid gap-12 lg:grid-cols-2">
        <Reveal>
          <h3 className="font-mono text-xs tracking-[0.18em] text-brand-700 uppercase dark:text-coral">Education</h3>
          <ol className="mt-4 divide-y divide-slate-200 border-y border-slate-200 dark:divide-white/[0.07] dark:border-white/[0.07]">
            {education.map((e) => (
              <li key={e.qualification} className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 py-4">
                <div className="min-w-0">
                  <p className="font-semibold text-slate-900 dark:text-white">
                    {e.qualification}
                    {e.field && <span className="font-normal text-slate-600 dark:text-mist"> – {e.field}</span>}
                  </p>
                  <p className="text-sm text-slate-600 dark:text-slate-400">
                    {e.institution}
                    {e.location && `, ${e.location}`}
                  </p>
                </div>
                <p className="text-right font-mono text-xs text-slate-500 dark:text-slate-400">
                  {e.period}
                  <span className="block text-brand-700 dark:text-blush">{e.score}</span>
                </p>
              </li>
            ))}
          </ol>
        </Reveal>
        <Certifications />
      </div>
    </Section>
  )
}
