import { motion, useReducedMotion } from 'framer-motion'
import { lazy } from 'react'
import { profile } from '../data/profile'
import { useTheme } from '../hooks/useTheme'
import { HeroFallback } from './3d/HeroFallback'
import { SceneShell } from './3d/SceneShell'
import { Reveal } from './Reveal'
import { Section } from './Section'
import { SectionHeading } from './SectionHeading'

// About visual (reference Dec_1_2): photo inside an interactive, rotatable 3D technology orbit.
const HeroScene = lazy(() => import('./3d/HeroScene'))

export function About() {
  const reduce = useReducedMotion()
  const { theme } = useTheme()
  return (
    <Section id="about" labelledBy="about-title" className="bg-section-blue">
      <div className="grid items-center gap-10 lg:grid-cols-[1fr_1.05fr] lg:gap-14">
        <Reveal className="order-2 lg:order-1">
          <SceneShell
            className="h-[360px] sm:h-[440px] lg:h-[480px]"
            label="Interactive 3D illustration: Thomson's photograph surrounded by orbiting technology chips for C#, .NET, React, Azure, SQL, APIs and AI"
            fallback={<HeroFallback />}
          >
            {(active) => <HeroScene active={active} dark={theme === 'dark'} />}
          </SceneShell>
        </Reveal>

        <div className="order-1 lg:order-2">
          <SectionHeading id="about-title" index="01" eyebrow="About" title="Engineer. Builder. Integrator." highlight="Builder." />

          <Reveal className="-mt-4 space-y-3 text-lg leading-relaxed text-slate-600 dark:text-mist">
            {profile.aboutSummary.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
          </Reveal>

          <dl className="mt-8 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-slate-200 bg-slate-200 dark:border-white/[0.07] dark:bg-white/[0.07]">
            {profile.highlights.map((h, i) => (
              <motion.div
                key={h.label}
                initial={reduce ? false : { opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.4, delay: i * 0.07 }}
                className="bg-white px-5 py-4 dark:bg-night"
              >
                <dt className="font-mono text-[11px] tracking-[0.18em] text-brand-600 uppercase dark:text-blush">{h.label}</dt>
                <dd className="mt-1 font-semibold text-slate-900 dark:text-white">{h.value}</dd>
              </motion.div>
            ))}
          </dl>
        </div>
      </div>
    </Section>
  )
}
