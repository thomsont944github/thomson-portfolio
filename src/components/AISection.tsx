import { ArrowUpRight } from 'lucide-react'
import { lazy } from 'react'
import { Link } from 'react-router-dom'
import { SceneShell } from './3d/SceneShell'
import { FlowDiagram } from './FlowDiagram'
import { Reveal } from './Reveal'
import { Section } from './Section'
import { SectionHeading } from './SectionHeading'

const AIAgentWorkflow = lazy(() => import('./3d/AIAgentWorkflow'))

const STATIC_FLOW = (
  <div className="glass grid h-[380px] place-items-center p-5 sm:h-[500px] sm:p-8">
    <FlowDiagram
      steps={['Invoice PDF / Scanned Document', 'Boomi AgentStudio', 'Claude Sonnet 4.5', 'Structured JSON Extraction', 'Confidence Validation']}
      branches={[
        { label: 'Automatic Approval', detail: 'confidence ≥ 0.85', tone: 'success' },
        { label: 'Human Review', detail: 'confidence < 0.85', tone: 'review' },
      ]}
      caption="Illustrative architecture of a professional project – not a publicly accessible AI product."
    />
  </div>
)

const tags = ['Claude Sonnet 4.5', 'Claude Code', 'Boomi AgentStudio', 'Boomi Companion', 'Structured JSON', 'Human-in-the-loop', 'REST & OAuth']

export function AISection() {
  return (
    <Section id="ai" labelledBy="ai-title" className="bg-section-light">
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <SectionHeading
          id="ai-title"
          index="06"
          eyebrow="AI & Automation"
          title="Intelligent automation"
          highlight="automation"
          description="An invoice extraction agent on Claude Sonnet 4.5 in Boomi AgentStudio – auto-approves at 0.85+ confidence, sends the rest to a person."
        />
        <Link to="/projects/ai-invoice-extraction-agent" className="btn btn-secondary mb-10 shrink-0 self-start md:self-auto">
          Case study <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>

      <Reveal>
        <SceneShell
          label="Interactive 3D AI workflow: invoice PDF to Boomi AgentStudio, Claude Sonnet 4.5, structured JSON, confidence validation, then automatic approval or human review"
          fallback={STATIC_FLOW}
        >
          {(active) => <AIAgentWorkflow active={active} dark />}
        </SceneShell>
      </Reveal>

      <ul className="mt-8 flex flex-wrap gap-2" aria-label="AI and automation capabilities">
        {tags.map((t) => (
          <li key={t} className="badge">
            {t}
          </li>
        ))}
      </ul>
    </Section>
  )
}
