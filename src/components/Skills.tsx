import { motion, useReducedMotion } from 'framer-motion'
import { BrainCircuit, Cloud, Database, LayoutTemplate, Server, Workflow, Wrench, type LucideIcon } from 'lucide-react'
import { lazy } from 'react'
import { ecosystemCenter, ecosystemNodes } from '../data/diagrams'
import { skillCategories, type SkillCategory } from '../data/skills'
import { useTheme } from '../hooks/useTheme'
import { SceneShell } from './3d/SceneShell'
import { StaticDiagram } from './3d/StaticDiagram'
import { Reveal } from './Reveal'
import { Section } from './Section'
import { SectionHeading } from './SectionHeading'
import { TiltCard } from './TiltCard'

const TechnologyOrbit = lazy(() => import('./3d/TechnologyOrbit'))

const ICONS: Record<SkillCategory['icon'], LucideIcon> = {
  server: Server,
  layout: LayoutTemplate,
  database: Database,
  cloud: Cloud,
  workflow: Workflow,
  brain: BrainCircuit,
  wrench: Wrench,
}

export function Skills() {
  const { theme } = useTheme()
  const reduce = useReducedMotion()

  return (
    <Section id="skills" labelledBy="skills-title" className="bg-section-blue overflow-hidden">
      <div aria-hidden="true" className="pointer-events-none absolute top-20 -right-40 h-96 w-96 rounded-full bg-lavender-300/30 blur-3xl dark:bg-lavender-500/10" />
      <SectionHeading
        id="skills-title"
        eyebrow="Technical skills"
        title="A practical, enterprise-grade toolkit."
        description="Explore my technology ecosystem in 3D – drag to rotate it, zoom in, and click any technology to see how I use it. Below, the full toolkit grouped by where it fits in the stack."
      />

      <Reveal>
        <SceneShell
          label="Interactive 3D technology ecosystem with Thomson at the centre and ten connected technologies"
          fallback={<StaticDiagram nodes={[ecosystemCenter, ...ecosystemNodes]} />}
        >
          {(active) => <TechnologyOrbit active={active} dark={theme === 'dark'} />}
        </SceneShell>
      </Reveal>

      <div className="mt-16 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {skillCategories.map((cat, i) => {
          const Icon = ICONS[cat.icon]
          const wide = i === skillCategories.length - 1 && skillCategories.length % 3 === 1
          return (
            <Reveal key={cat.title} delay={(i % 3) * 0.06} className={wide ? 'md:col-span-2 lg:col-span-3' : ''}>
              <TiltCard className="h-full rounded-2xl" max={6}>
                <article className="card group relative h-full overflow-hidden p-6 transition hover:shadow-xl hover:shadow-indigo-500/10">
                  <div aria-hidden="true" className="absolute inset-x-0 top-0 h-1" style={{ background: `linear-gradient(90deg, ${cat.color}, transparent)` }} />
                  <div
                    aria-hidden="true"
                    className="absolute -top-16 -right-16 h-40 w-40 rounded-full opacity-0 blur-2xl transition duration-500 group-hover:opacity-40"
                    style={{ background: cat.color }}
                  />
                  <div className="relative flex items-center gap-3">
                    <span
                      className="grid h-11 w-11 place-items-center rounded-xl text-white shadow-lg transition group-hover:scale-110 group-hover:rotate-6"
                      style={{ background: `linear-gradient(135deg, ${cat.color}, ${cat.color}aa)`, boxShadow: `0 10px 24px -10px ${cat.color}` }}
                    >
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <h3 className="text-base font-semibold">{cat.title}</h3>
                  </div>
                  <p className="relative mt-3 text-sm text-slate-600 dark:text-slate-400">{cat.description}</p>
                  <motion.ul
                    className="relative mt-5 flex flex-wrap gap-2"
                    aria-label={`${cat.title} skills`}
                    initial={reduce ? false : 'hidden'}
                    whileInView="show"
                    viewport={{ once: true, margin: '-40px' }}
                    variants={{ hidden: {}, show: { transition: { staggerChildren: 0.04 } } }}
                  >
                    {cat.skills.map((s) => (
                      <motion.li
                        key={s}
                        variants={{ hidden: { opacity: 0, y: 8 }, show: { opacity: 1, y: 0 } }}
                        whileHover={reduce ? undefined : { y: -3 }}
                        className="badge gap-1.5"
                      >
                        <span className="h-1.5 w-1.5 rounded-full" style={{ background: cat.color }} aria-hidden="true" />
                        {s}
                      </motion.li>
                    ))}
                  </motion.ul>
                </article>
              </TiltCard>
            </Reveal>
          )
        })}
      </div>
    </Section>
  )
}
