import { ArrowRight } from 'lucide-react'
import { Fragment, useState } from 'react'
import type { DiagramNode } from '../../data/diagrams'
import { resolveColor, usePalette } from '../../theme/palette'

type StaticDiagramProps = {
  nodes: DiagramNode[]
  /** Show arrows between nodes (flow diagrams). */
  flow?: boolean
  heightClass?: string
}

/**
 * Lightweight 2D version of a 3D diagram. Shown while the 3D scene loads and as the
 * permanent fallback when WebGL is not available. Nodes are clickable for descriptions.
 */
export function StaticDiagram({ nodes, flow, heightClass = 'h-[380px] sm:h-[500px]' }: StaticDiagramProps) {
  const palette = usePalette()
  const [selected, setSelected] = useState<string | null>(null)
  const info = nodes.find((n) => n.id === selected)
  return (
    <div className={`glass relative flex flex-col items-center justify-center gap-6 overflow-auto  p-6 ${heightClass}`}>
      <div className="flex max-w-3xl flex-wrap items-center justify-center gap-3">
        {nodes.map((n, i) => (
          <Fragment key={n.id}>
            <button
              type="button"
              onClick={() => setSelected((c) => (c === n.id ? null : n.id))}
              aria-pressed={selected === n.id}
              className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white/80 px-4 py-2.5 text-sm font-semibold text-heading shadow-sm transition hover:-translate-y-0.5 dark:border-white/10 dark:bg-white/5 dark:text-white"
            >
              <span className="h-2.5 w-2.5 rounded-full" style={{ background: resolveColor(n.color, palette) }} aria-hidden="true" />
              {n.label}
            </button>
            {flow && i < nodes.length - 1 && <ArrowRight className="h-4 w-4 text-slate-400" aria-hidden="true" />}
          </Fragment>
        ))}
      </div>
      <p aria-live="polite" className="min-h-12 max-w-xl text-center text-sm text-slate-600 dark:text-slate-300">
        {info ? info.description : 'Select an item to see details.'}
      </p>
    </div>
  )
}
