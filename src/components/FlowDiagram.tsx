import { ArrowDown, ArrowRight } from 'lucide-react'
import { Fragment } from 'react'

type FlowDiagramProps = {
  steps: string[]
  /** Optional final branches, e.g. ['Automatic Approval', 'Human Review'] */
  branches?: { label: string; detail?: string; tone: 'success' | 'review' }[]
  caption?: string
}

/**
 * Generic, illustrative left-to-right flow diagram (stacks vertically on mobile).
 * Intentionally simple – it shows the shape of a solution, not any confidential architecture.
 */
export function FlowDiagram({ steps, branches, caption }: FlowDiagramProps) {
  return (
    <figure className="w-full">
      <div className="flex flex-col items-stretch gap-2 lg:flex-row lg:items-center">
        {steps.map((step, i) => (
          <Fragment key={step}>
            <div className="flex-1 rounded-xl border border-slate-200 bg-white px-4 py-3 text-center shadow-sm dark:border-white/10 dark:bg-ink-800">
              <span className="block font-mono text-[10px] tracking-wider text-brand-600 uppercase dark:text-accent-400">
                Step {i + 1}
              </span>
              <span className="mt-0.5 block text-sm font-semibold text-heading dark:text-white">{step}</span>
            </div>
            {(i < steps.length - 1 || branches) && (
              <span className="flex justify-center text-slate-400 dark:text-slate-500" aria-hidden="true">
                <ArrowDown className="h-4 w-4 lg:hidden" />
                <ArrowRight className="hidden h-4 w-4 lg:block" />
              </span>
            )}
          </Fragment>
        ))}
        {branches && (
          <div className="flex flex-col gap-2 lg:w-44 lg:shrink-0">
            {branches.map((b) => (
              <div
                key={b.label}
                className={`rounded-xl border px-4 py-2.5 text-center text-sm font-semibold ${
                  b.tone === 'success'
                    ? 'border-emerald-300 bg-emerald-50 text-emerald-800 dark:border-emerald-400/30 dark:bg-emerald-500/10 dark:text-emerald-300'
                    : 'border-amber-300 bg-amber-50 text-amber-800 dark:border-amber-400/30 dark:bg-amber-500/10 dark:text-amber-300'
                }`}
              >
                <span className="block">{b.label}</span>
                {b.detail && <span className="block font-mono text-xs font-medium opacity-80">{b.detail}</span>}
              </div>
            ))}
          </div>
        )}
      </div>
      {caption && <figcaption className="mt-4 text-center text-xs text-slate-500 dark:text-slate-500">{caption}</figcaption>}
    </figure>
  )
}
