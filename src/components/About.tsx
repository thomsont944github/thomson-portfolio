import { motion, useReducedMotion } from 'framer-motion'
import { Cloud, Layers, Server, Workflow } from 'lucide-react'
import { lazy } from 'react'
import { useTheme } from '../hooks/useTheme'
import { HeroFallback } from './3d/HeroFallback'
import { SceneShell } from './3d/SceneShell'
import { profile } from '../data/profile'
import { Reveal } from './Reveal'
import { Section } from './Section'
import { SectionHeading } from './SectionHeading'

// About visual (reference Dec_1_2): photo inside an interactive, rotatable 3D technology orbit.
const HeroScene = lazy(() => import('./3d/HeroScene'))

const focusIcons = [Server, Layers, Cloud, Workflow]
const focusColors = [
  'from-brand-600 to-brand-400',
  'from-accent-500 to-brand-500',
  'from-brand-500 to-accent-400',
  'from-brand-700 to-accent-500',
]

export function About() {
  const reduce = useReducedMotion()
  const { theme } = useTheme()
  return (
    <Section id="about" labelledBy="about-title" className="bg-section-light">
      <SectionHeading id="about-title" eyebrow="About me" title="Engineer by training, builder by habit." />

      <div className="grid items-center gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-12">
        <Reveal>
          <SceneShell
            className="h-[400px] sm:h-[480px] lg:h-[520px]"
            label="Interactive 3D illustration: Thomson's photograph surrounded by orbiting technology chips for C#, .NET, React, Azure, SQL, APIs and AI"
            fallback={<HeroFallback />}
          >
            {(active) => <HeroScene active={active} dark={theme === 'dark'} />}
          </SceneShell>
        </Reveal>

        <div>
          <Reveal className="space-y-4 text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300">
            {profile.about.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
          </Reveal>

          <dl className="mt-8 grid gap-3 sm:grid-cols-2">
            {profile.highlights.map((h, i) => (
              <motion.div
                key={h.label}
                initial={reduce ? false : { opacity: 0, y: 14, scale: 0.97 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.45, delay: i * 0.08 }}
                className="glass card-hover px-5 py-4"
              >
                <dt className="font-mono text-[11px] tracking-wider text-slate-500 uppercase dark:text-slate-400">{h.label}</dt>
                <dd className="mt-1 font-semibold text-heading dark:text-white">{h.value}</dd>
              </motion.div>
            ))}
          </dl>
        </div>
      </div>

      <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {profile.focusAreas.map((f, i) => {
          const Icon = focusIcons[i % focusIcons.length]
          return (
            <Reveal key={f.title} delay={i * 0.06}>
              <div className="card card-hover group h-full p-6">
                <span
                  className={`grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br text-white shadow-lg shadow-indigo-500/20 transition group-hover:scale-110 ${focusColors[i % focusColors.length]}`}
                >
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="mt-4 text-base font-semibold">{f.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">{f.text}</p>
              </div>
            </Reveal>
          )
        })}
      </div>
    </Section>
  )
}
