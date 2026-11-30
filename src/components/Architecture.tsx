import { FileClock, ShieldCheck, Zap } from 'lucide-react'
import { lazy } from 'react'
import { useTheme } from '../hooks/useTheme'
import { cloudNodes } from '../data/diagrams'
import { SceneShell } from './3d/SceneShell'
import { StaticDiagram } from './3d/StaticDiagram'
import { Reveal } from './Reveal'
import { Section } from './Section'
import { SectionHeading } from './SectionHeading'

const CloudArchitecture = lazy(() => import('./3d/CloudArchitecture'))

/** Practices taken from my project experience (see Experience / Glytec case study). */
const practices = [
  { icon: Zap, title: 'Responsive APIs', text: 'Asynchronous ASP.NET Core endpoints with centralised error handling, validation and logging.' },
  { icon: FileClock, title: 'Traceable data', text: 'Entity Framework Core data models with audit history of changes and user actions.' },
  { icon: ShieldCheck, title: 'Secure integrations', text: 'OAuth 2.0-secured REST integrations with validation and duplicate prevention.' },
]

export function Architecture() {
  const { theme } = useTheme()
  return (
    <Section id="architecture" labelledBy="architecture-title" className="bg-section-navy overflow-hidden">
      <div aria-hidden="true" className="grid-bg pointer-events-none absolute inset-0 opacity-60" />
      <SectionHeading
        id="architecture-title"
        eyebrow="Cloud architecture"
        title="How a typical .NET cloud application fits together"
        description="A generic, illustrative architecture of the kind of systems I build – from a React front end through an ASP.NET Core API to SQL Server, hosted on Microsoft Azure. Rotate it, zoom in and click each layer."
      />

      <Reveal>
        <SceneShell
          label="Interactive 3D cloud architecture: frontend, ASP.NET Core API, authentication, business logic, SQL Server and Microsoft Azure"
          fallback={<StaticDiagram nodes={cloudNodes} flow />}
        >
          {(active) => <CloudArchitecture active={active} dark={theme === 'dark'} />}
        </SceneShell>
      </Reveal>

      <div className="relative mt-12 grid gap-4 md:grid-cols-3">
        {practices.map((p, i) => (
          <Reveal key={p.title} delay={i * 0.06}>
            <div className="glass glow-border h-full p-5">
              <p.icon className="h-5 w-5 text-brand-600 dark:text-accent-400" aria-hidden="true" />
              <h3 className="mt-3 text-base font-semibold">{p.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">{p.text}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
