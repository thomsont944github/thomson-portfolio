import { lazy } from 'react'
import { ecosystemCenter, ecosystemNodes } from '../data/diagrams'
import { skillCategories } from '../data/skills'
import { resolveColor, usePalette } from '../theme/palette'
import { SceneShell } from './3d/SceneShell'
import { StaticDiagram } from './3d/StaticDiagram'
import { Reveal } from './Reveal'
import { Section } from './Section'
import { SectionHeading } from './SectionHeading'

const TechnologyOrbit = lazy(() => import('./3d/TechnologyOrbit'))

export function Skills() {
  const palette = usePalette()
  return (
    <Section id="skills" labelledBy="skills-title" className="bg-section-light">
      <SectionHeading
        id="skills-title"
        index="02"
        eyebrow="Skills"
        title="Technical toolkit"
        highlight="toolkit"
        description="Drag the ecosystem to rotate it; click a technology for details."
      />

      <div className="grid gap-10 lg:grid-cols-[1.15fr_1fr] lg:items-start">
        <Reveal>
          <SceneShell
            label="Interactive 3D technology ecosystem with Thomson at the centre and ten connected technologies"
            fallback={<StaticDiagram nodes={[ecosystemCenter, ...ecosystemNodes]} />}
          >
            {(active) => <TechnologyOrbit active={active} dark />}
          </SceneShell>
        </Reveal>

        <Reveal delay={0.05}>
          <dl className="divide-y divide-slate-200 border-y border-slate-200 dark:divide-white/[0.07] dark:border-white/[0.07]">
            {skillCategories.map((cat) => (
              <div key={cat.title} className="grid gap-2 py-4 sm:grid-cols-[9.5rem_1fr] sm:gap-4">
                <dt className="flex items-center gap-2 font-mono text-xs tracking-[0.16em] text-slate-900 uppercase dark:text-white">
                  <span className="h-2 w-2 rounded-sm" style={{ background: resolveColor(cat.color, palette) }} aria-hidden="true" />
                  {cat.title.replace(' Development', '').replace(' & Practices', '')}
                </dt>
                <dd>
                  <ul className="flex flex-wrap gap-1.5" aria-label={`${cat.title} skills`}>
                    {cat.skills.map((s) => (
                      <li key={s} className="badge">
                        {s}
                      </li>
                    ))}
                  </ul>
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </Section>
  )
}
