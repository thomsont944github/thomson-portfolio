import { ArrowUpRight, Bot, Braces, FileScan, Network, ShieldCheck, Terminal, UserCheck, Workflow } from 'lucide-react'
import { lazy } from 'react'
import { useTheme } from '../hooks/useTheme'
import { Link } from 'react-router-dom'
import { SceneShell } from './3d/SceneShell'
import { FlowDiagram } from './FlowDiagram'
import { Reveal } from './Reveal'
import { Section } from './Section'
import { SectionHeading } from './SectionHeading'

const capabilities = [
  {
    icon: Bot,
    title: 'Claude & Claude Code',
    text: 'Claude Sonnet 4.5 for document understanding, and Claude Code to build, package and deploy agents and integration processes.',
  },
  {
    icon: Network,
    title: 'Boomi AgentStudio',
    text: 'Designing AI agents in AgentStudio and connecting them to integration processes through the Boomi Agent Step.',
  },
  {
    icon: Terminal,
    title: 'Boomi Companion',
    text: 'Using Boomi Companion plugins with Claude Code to work with Boomi through its APIs.',
  },
  {
    icon: FileScan,
    title: 'AI invoice extraction',
    text: 'Turning PDF and scanned invoices into structured data that downstream systems can use.',
  },
  {
    icon: Braces,
    title: 'Structured JSON output',
    text: 'Defined input and output schemas so agent responses are predictable and machine-validated.',
  },
  {
    icon: UserCheck,
    title: 'Human-in-the-loop approval',
    text: 'Confidence-based routing: automatic approval at 0.85+ and human review below that threshold.',
  },
  {
    icon: Workflow,
    title: 'API-driven automation',
    text: 'REST and OAuth-based integrations with Power Automate and Boomi across finance systems.',
  },
  {
    icon: ShieldCheck,
    title: 'Business process integration',
    text: 'Connecting Coupa, QuickBooks Online and Dynamics 365 Business Central with reliable, auditable flows.',
  },
]

const AIAgentWorkflow = lazy(() => import('./3d/AIAgentWorkflow'))

const STATIC_FLOW = (
  <div className="glass grid h-[380px] place-items-center !rounded-3xl p-5 sm:h-[500px] sm:p-8">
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

export function AISection() {
  const { theme } = useTheme()
  return (
    <Section id="ai" labelledBy="ai-title" className="bg-section-blue overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 right-0 h-96 w-96 rounded-full bg-accent-400/10 blur-3xl"
      />
      <SectionHeading
        id="ai-title"
        eyebrow="AI & automation"
        title="Exploring the Future of Intelligent Automation"
        description="Practical, production-minded Agentic AI: LLM-powered agents that sit inside real business integrations, with structured outputs and a human in control of uncertain results."
      />

      {/* Main case study */}
      <Reveal>
        <article className="glass glow-border relative !rounded-3xl p-6 sm:p-10">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <div className="max-w-2xl">
              <p className="badge-brand !py-0.5">Featured AI case study</p>
              <h3 className="mt-4 text-2xl font-bold sm:text-3xl">AI-Powered Invoice Extraction Agent</h3>
              <p className="mt-3 leading-relaxed text-slate-600 dark:text-slate-400">
                An agent built in Boomi AgentStudio, running on Claude Sonnet 4.5, that converts PDF and scanned invoices into
                validated JSON. Results at 0.85+ confidence are approved automatically; anything below is routed to a person
                for review.
              </p>
            </div>
            <Link to="/projects/ai-invoice-extraction-agent" className="btn btn-secondary shrink-0">
              Read case study <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10">
            <SceneShell
              label="Interactive 3D AI workflow: invoice PDF to Boomi AgentStudio, Claude Sonnet 4.5, structured JSON, confidence validation, then automatic approval or human review"
              fallback={STATIC_FLOW}
            >
              {(active) => <AIAgentWorkflow active={active} dark={theme === 'dark'} />}
            </SceneShell>
          </div>
        </article>
      </Reveal>

      {/* Capabilities */}
      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {capabilities.map((c, i) => (
          <Reveal key={c.title} delay={(i % 4) * 0.05}>
            <div className="glass card-hover h-full p-5">
              <c.icon className="h-5 w-5 text-accent-500 dark:text-accent-400" aria-hidden="true" />
              <h4 className="mt-3 text-sm font-semibold">{c.title}</h4>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">{c.text}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
