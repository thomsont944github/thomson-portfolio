import { ArrowLeft, ArrowRight, Building2, CalendarDays, CheckCircle2, Layers, Lightbulb, Target, Wrench } from 'lucide-react'
import type { ReactNode } from 'react'
import { Link, useParams } from 'react-router-dom'
import { FlowDiagram } from '../components/FlowDiagram'
import { Reveal } from '../components/Reveal'
import { getProjectBySlug, projects } from '../data/projects'
import { useDocumentMeta } from '../hooks/useDocumentTitle'
import NotFound from './NotFound'

function Block({ icon, title, children }: { icon: ReactNode; title: string; children: ReactNode }) {
  return (
    <Reveal>
      <section className="card p-6 sm:p-8">
        <h2 className="flex items-center gap-3 text-lg font-bold">
          <span className="grid h-9 w-9 place-items-center rounded-lg bg-brand-600/10 text-brand-600 dark:bg-brand-500/10 dark:text-brand-300">
            {icon}
          </span>
          {title}
        </h2>
        <div className="mt-5 text-slate-600 dark:text-slate-400">{children}</div>
      </section>
    </Reveal>
  )
}

function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="space-y-3">
      {items.map((it) => (
        <li key={it} className="flex gap-3 leading-relaxed">
          <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-brand-500 dark:text-accent-400" aria-hidden="true" />
          <span>{it}</span>
        </li>
      ))}
    </ul>
  )
}

export default function ProjectDetail() {
  const { slug } = useParams()
  const project = getProjectBySlug(slug)

  useDocumentMeta(
    project
      ? { title: `${project.title} – Case Study`, description: project.summary, path: `/projects/${project.slug}` }
      : { title: 'Project not found' },
  )

  if (!project) return <NotFound />

  const index = projects.findIndex((p) => p.slug === project.slug)
  const next = projects[(index + 1) % projects.length]
  const isAI = project.slug === 'ai-invoice-extraction-agent'

  return (
    <article className="relative pt-28 pb-20 sm:pt-32">
      <div aria-hidden="true" className="grid-bg pointer-events-none absolute inset-x-0 top-0 h-[28rem]" />
      <div className="container-page relative">
        <Link
          to={{ pathname: '/', hash: '#projects' }}
          className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-brand-600 dark:text-slate-400 dark:hover:text-white"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" /> All projects
        </Link>

        {/* Header */}
        <header className="mt-8 max-w-3xl">
          <div className="flex flex-wrap gap-2">
            {project.categories.map((c) => (
              <span key={c} className="badge-brand">
                {c}
              </span>
            ))}
          </div>
          <h1 className="mt-5 text-3xl leading-tight font-extrabold sm:text-5xl">{project.title}</h1>
          <p className="mt-3 text-lg text-slate-600 dark:text-slate-400">{project.subtitle}</p>

          <dl className="mt-8 flex flex-wrap gap-x-8 gap-y-3 text-sm">
            <div className="flex items-center gap-2">
              <Building2 className="h-4 w-4 text-slate-400" aria-hidden="true" />
              <dt className="sr-only">Company</dt>
              <dd className="text-slate-700 dark:text-slate-300">{project.company}</dd>
            </div>
            <div className="flex items-center gap-2">
              <Target className="h-4 w-4 text-slate-400" aria-hidden="true" />
              <dt className="sr-only">Domain</dt>
              <dd className="text-slate-700 dark:text-slate-300">{project.domain}</dd>
            </div>
            {project.period && (
              <div className="flex items-center gap-2">
                <CalendarDays className="h-4 w-4 text-slate-400" aria-hidden="true" />
                <dt className="sr-only">Period</dt>
                <dd className="text-slate-700 dark:text-slate-300">{project.period}</dd>
              </div>
            )}
          </dl>
        </header>

        {/* Diagram */}
        {project.flow && (
          <Reveal className="mt-12">
            <div className="rounded-2xl border border-dashed border-slate-300 bg-white/60 p-5 sm:p-8 dark:border-white/10 dark:bg-ink-850/50">
              <p className="mb-5 font-mono text-xs tracking-wider text-slate-500 uppercase">Illustrative flow</p>
              <FlowDiagram
                steps={project.flow}
                branches={
                  isAI
                    ? [
                        { label: 'Automatic Approval', detail: 'confidence ≥ 0.85', tone: 'success' },
                        { label: 'Human Review', detail: 'confidence < 0.85', tone: 'review' },
                      ]
                    : undefined
                }
                caption="Simplified, generic diagram for illustration only – not the client's actual architecture."
              />
            </div>
          </Reveal>
        )}

        <div className="mt-12 grid gap-8 lg:grid-cols-[1fr_20rem]">
          <div className="space-y-6">
            <Block icon={<Layers className="h-4.5 w-4.5" />} title="Project overview">
              <div className="space-y-3 leading-relaxed">
                {project.overview.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </Block>
            <Block icon={<Target className="h-4.5 w-4.5" />} title="Business problem">
              <p className="leading-relaxed">{project.problem}</p>
            </Block>
            <Block icon={<CheckCircle2 className="h-4.5 w-4.5" />} title="My contribution">
              <BulletList items={project.contribution} />
            </Block>
            <Block icon={<Wrench className="h-4.5 w-4.5" />} title="Technical implementation">
              <BulletList items={project.implementation} />
            </Block>
            <Block icon={<Lightbulb className="h-4.5 w-4.5" />} title="Key engineering challenges">
              <BulletList items={project.challenges} />
            </Block>
            {project.outcome && (
              <Block icon={<CheckCircle2 className="h-4.5 w-4.5" />} title="Outcome">
                <p className="leading-relaxed">{project.outcome}</p>
              </Block>
            )}
          </div>

          <aside className="space-y-6 lg:sticky lg:top-24 lg:self-start">
            <div className="card p-6">
              <h2 className="font-mono text-xs tracking-wider text-slate-500 uppercase">Technologies used</h2>
              <ul className="mt-4 flex flex-wrap gap-2">
                {project.tech.map((t) => (
                  <li key={t} className="badge">
                    {t}
                  </li>
                ))}
              </ul>
            </div>
            <div className="card p-6 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              <p>
                <span className="font-semibold text-heading dark:text-white">Confidentiality: </span>
                Client source code, data, credentials and internal architecture are not shared. Contact me to discuss this work
                in more detail.
              </p>
              <Link to={{ pathname: '/', hash: '#contact' }} className="btn btn-primary mt-5 w-full">
                Get in touch
              </Link>
            </div>
          </aside>
        </div>

        {/* Next project */}
        <nav aria-label="More projects" className="mt-16 border-t border-slate-200 pt-8 dark:border-white/5">
          <Link
            to={`/projects/${next.slug}`}
            className="group card card-hover flex items-center justify-between gap-6 p-6"
          >
            <span>
              <span className="block font-mono text-xs tracking-wider text-slate-500 uppercase">Next case study</span>
              <span className="mt-1 block text-lg font-bold text-heading dark:text-white">{next.title}</span>
            </span>
            <ArrowRight className="h-5 w-5 shrink-0 text-brand-600 transition group-hover:translate-x-1 dark:text-brand-300" aria-hidden="true" />
          </Link>
        </nav>
      </div>
    </article>
  )
}
