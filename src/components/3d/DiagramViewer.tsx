import { Canvas } from '@react-three/fiber'
import { Hand, Info, X } from 'lucide-react'
import { Suspense, useMemo, useRef, useState, type ReactNode } from 'react'
import type { DiagramCategory, DiagramEdge, DiagramNode } from '../../data/diagrams'
import { resolveColor, usePalette } from '../../theme/palette'
import { isSmallScreen, prefersReducedMotion } from './capabilities'
import { FlowEdge } from './FlowEdge'
import { InteractiveNode } from './InteractiveNode'
import { ControlButtons, OrbitRig, type ControlsApi } from './SceneControls'

export type DiagramViewerProps = {
  nodes: DiagramNode[]
  edges?: DiagramEdge[]
  /** Extra nodes/decoration rendered inside the canvas (receives selection helpers). */
  renderExtras?: (ctx: { dark: boolean; animate: boolean; lowDetail: boolean }) => ReactNode
  /** Extra clickable node rendered with the same interaction (e.g. the centre "THOMSON" node). */
  centerNode?: DiagramNode
  /** Draw edges from the centre node to every node instead of `edges`. */
  radial?: boolean
  categories?: DiagramCategory[]
  active: boolean
  dark: boolean
  baseDistance?: number
  cameraHeight?: number
  heightClass?: string
  caption?: string
  initialSelected?: string | null
  /** Half-width of the diagram in scene units, used to keep it fully visible on narrow screens. */
  fitHalfWidth?: number
}

/**
 * Generic rotatable 3D diagram: drag to rotate (with inertia), zoom/reset buttons, click a node for details,
 * hover highlighting and animated data-flow edges. Also renders an accessible list of nodes as buttons.
 */
export default function DiagramViewer({
  nodes,
  edges = [],
  renderExtras,
  centerNode,
  radial,
  categories,
  active,
  dark,
  baseDistance = 10,
  cameraHeight = 2,
  heightClass = 'h-[380px] sm:h-[500px]',
  caption,
  initialSelected = null,
  fitHalfWidth = 4.6,
}: DiagramViewerProps) {
  const palette = usePalette()
  const reduce = useMemo(() => prefersReducedMotion(), [])
  const lowDetail = useMemo(() => isSmallScreen(), [])
  const animate = !reduce
  const [rotating, setRotating] = useState(!reduce)
  const [selected, setSelected] = useState<string | null>(initialSelected)
  const [hovered, setHovered] = useState<string | null>(null)
  const apiRef = useRef<ControlsApi | null>(null)

  const all = useMemo(() => (centerNode ? [centerNode, ...nodes] : nodes), [centerNode, nodes])
  const byId = useMemo(() => Object.fromEntries(all.map((n) => [n.id, n])), [all])
  const focusId = hovered ?? selected
  const info = selected ? byId[selected] : null

  const connected = (a: string, b: string) => focusId !== null && (focusId === a || focusId === b)

  const edgeList: DiagramEdge[] = radial && centerNode ? nodes.map((n) => ({ from: centerNode.id, to: n.id, color: n.color, arc: 0 })) : edges

  return (
    <div>
      <div
        className={`glass relative overflow-hidden  ${heightClass} ${
          dark ? 'dark !bg-night' : '!bg-white'
        }`}
      >
        <Canvas
          frameloop={active ? 'always' : 'never'}
          dpr={lowDetail ? [1, 1.5] : [1, 2]}
          camera={{ position: [0, cameraHeight, baseDistance], fov: 45 }}
          gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
          style={{ touchAction: 'pan-y' }}
          onPointerMissed={() => setSelected(null)}
          aria-hidden="true"
        >
          <ambientLight intensity={dark ? 0.55 : 0.8} />
          <directionalLight position={[5, 8, 6]} intensity={dark ? 1.3 : 1.6} />
          <pointLight position={[-6, -3, -4]} intensity={dark ? 30 : 15} color={palette.coral} />
          <Suspense fallback={null}>
            {renderExtras?.({ dark, animate, lowDetail })}
            {edgeList.map((e) => {
              const a = byId[e.from]
              const b = byId[e.to]
              if (!a || !b) return null
              return (
                <FlowEdge
                  key={`${e.from}-${e.to}`}
                  from={a.position}
                  to={b.position}
                  color={e.color}
                  arc={e.arc ?? 0.6}
                  dashed={e.dashed}
                  animate={animate}
                  particles={radial ? 1 : lowDetail ? 2 : 3}
                  showArrow={!radial}
                  highlighted={connected(e.from, e.to)}
                />
              )
            })}
            {all.map((n) => (
              <InteractiveNode
                key={n.id}
                id={n.id}
                label={n.label}
                position={n.position}
                color={n.color}
                shape={n.shape}
                size={n.size}
                dark={dark}
                animate={animate}
                lowDetail={lowDetail}
                selected={selected === n.id}
                hovered={hovered === n.id}
                dimmed={focusId !== null && focusId !== n.id && !edgeList.some((e) => connected(e.from, e.to) && (e.from === n.id || e.to === n.id))}
                onSelect={(id) => setSelected((cur) => (cur === id ? null : id))}
                onHover={setHovered}
              />
            ))}
          </Suspense>
          <OrbitRig
            apiRef={apiRef}
            autoRotate={rotating && !selected}
            baseDistance={baseDistance}
            cameraHeight={cameraHeight}
            minDistance={baseDistance * 0.45}
            maxDistance={baseDistance * 1.8}
            fitHalfWidth={fitHalfWidth}
          />
        </Canvas>

        {/* Hint */}
        <p className="glass pointer-events-none absolute top-3 left-3 hidden items-center gap-1.5 px-3 py-1.5 font-mono text-[11px] text-slate-600 sm:flex dark:text-slate-300">
          <Hand className="h-3.5 w-3.5" aria-hidden="true" />
          Drag to rotate 360° · click a node
        </p>

        {/* Controls */}
        <div className="absolute top-3 right-3">
          <ControlButtons
            apiRef={apiRef}
            rotating={rotating}
            onToggleRotate={() => setRotating((r) => !r)}
            onFullReset={() => setSelected(null)}
          />
        </div>

        {/* Selected node details */}
        <div aria-live="polite" className="pointer-events-none absolute inset-x-3 bottom-3 flex justify-start">
          {info && (
            <div className="glass pointer-events-auto relative w-full max-w-md p-4 pr-10 sm:p-5 sm:pr-12">
              <p className="flex items-center gap-2 text-sm font-semibold text-heading dark:text-white">
                <span className="h-2.5 w-2.5 rounded-full" style={{ background: resolveColor(info.color, palette) }} aria-hidden="true" />
                {info.label}
                {info.category && <span className="font-mono text-[11px] font-normal text-slate-500 dark:text-slate-400">· {info.category}</span>}
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">{info.description}</p>
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="absolute top-3 right-3 grid h-7 w-7 place-items-center rounded-md text-slate-500 hover:bg-white/60 hover:text-heading dark:hover:bg-white/10 dark:hover:text-white"
                aria-label="Close details"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          )}
        </div>
      </div>

      <p className="mt-3 flex items-center gap-1.5 font-mono text-[11px] text-slate-500 sm:hidden dark:text-slate-400">
        <Hand className="h-3.5 w-3.5" aria-hidden="true" /> Swipe sideways to rotate · tap a node or a label below
      </p>

      {/* Accessible node list – also selects nodes in the 3D view */}
      <div className="mt-4 flex flex-wrap items-center gap-2">
        <span className="mr-1 flex items-center gap-1 font-mono text-[11px] tracking-wider text-slate-500 uppercase dark:text-slate-400">
          <Info className="h-3.5 w-3.5" aria-hidden="true" /> Explore
        </span>
        {all.map((n) => (
          <button
            key={n.id}
            type="button"
            onClick={() => setSelected((cur) => (cur === n.id ? null : n.id))}
            onMouseEnter={() => setHovered(n.id)}
            onMouseLeave={() => setHovered(null)}
            onFocus={() => setHovered(n.id)}
            onBlur={() => setHovered(null)}
            aria-pressed={selected === n.id}
            className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium transition ${
              selected === n.id
                ? 'border-brand-600 bg-brand-600 text-white '
                : 'border-slate-200 bg-white/70 text-slate-700 hover:border-lavender-400 dark:border-white/10 dark:bg-white/5 dark:text-slate-200 dark:hover:border-lavender-400/50'
            }`}
          >
            <span className="h-2 w-2 rounded-full" style={{ background: resolveColor(n.color, palette) }} aria-hidden="true" />
            {n.label}
          </button>
        ))}
      </div>

      {(categories || caption) && (
        <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
          {categories && (
            <ul className="flex flex-wrap gap-x-4 gap-y-1" aria-label="Colour legend">
              {categories.map((c) => (
                <li key={c.name} className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
                  <span className="h-2.5 w-2.5 rounded-sm" style={{ background: resolveColor(c.color, palette) }} aria-hidden="true" />
                  {c.name}
                </li>
              ))}
            </ul>
          )}
          {caption && <p className="text-xs text-slate-500 italic dark:text-slate-400">{caption}</p>}
        </div>
      )}
    </div>
  )
}
