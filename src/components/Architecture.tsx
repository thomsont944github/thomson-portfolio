import { lazy } from 'react'
import { cloudNodes } from '../data/diagrams'
import { SceneShell } from './3d/SceneShell'
import { StaticDiagram } from './3d/StaticDiagram'
import { Reveal } from './Reveal'
import { Section } from './Section'
import { SectionHeading } from './SectionHeading'

const CloudArchitecture = lazy(() => import('./3d/CloudArchitecture'))

const practices = ['Async APIs with central error handling', 'EF Core models with audit history', 'OAuth-secured REST integrations']

export function Architecture() {
  return (
    <Section id="architecture" labelledBy="architecture-title" className="bg-section-blue">
      <SectionHeading
        id="architecture-title"
        index="03"
        eyebrow="Architecture"
        title="How I build cloud apps"
        highlight="cloud apps"
        description="React → ASP.NET Core API → SQL Server on Microsoft Azure. A generic illustration – rotate it and click each layer."
      />

      <Reveal>
        <SceneShell
          label="Interactive 3D cloud architecture: frontend, ASP.NET Core API, authentication, business logic, SQL Server and Microsoft Azure"
          fallback={<StaticDiagram nodes={cloudNodes} flow />}
        >
          {(active) => <CloudArchitecture active={active} dark />}
        </SceneShell>
      </Reveal>

      <ul className="mt-8 flex flex-wrap gap-x-8 gap-y-2">
        {practices.map((p) => (
          <li key={p} className="flex items-center gap-2 text-sm text-slate-600 dark:text-mist">
            <span className="h-1.5 w-1.5 rounded-full bg-blush" aria-hidden="true" /> {p}
          </li>
        ))}
      </ul>
    </Section>
  )
}
