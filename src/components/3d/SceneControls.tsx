import { OrbitControls } from '@react-three/drei'
import { useFrame, useThree } from '@react-three/fiber'
import { Minus, Pause, Play, Plus, RotateCcw } from 'lucide-react'
import { useEffect, useRef, type MutableRefObject } from 'react'
import type { OrbitControls as OrbitControlsImpl } from 'three-stdlib'

function allowVerticalScroll(elements: (HTMLElement | undefined)[]) {
  for (const el of elements) {
    if (el?.style && el.style.touchAction !== 'pan-y') el.style.touchAction = 'pan-y'
  }
}

export type ControlsApi = {
  zoomIn: () => void
  zoomOut: () => void
  reset: () => void
}

type OrbitRigProps = {
  apiRef: MutableRefObject<ControlsApi | null>
  autoRotate: boolean
  autoRotateSpeed?: number
  minDistance?: number
  maxDistance?: number
  /** Base camera distance; increased automatically on narrow (portrait) canvases so everything fits. */
  baseDistance: number
  cameraHeight?: number
  /** Half-width (scene units) that must stay visible – the camera backs off on narrow screens. */
  fitHalfWidth?: number
  /** Allow page-style wheel/pinch zoom inside the canvas. Off by default so the page scrolls normally. */
  enableWheelZoom?: boolean
}

/**
 * Orbit controls with smooth inertia (damping), auto-rotation and an imperative API for the
 * HTML zoom / reset buttons. On touch screens vertical swipes still scroll the page;
 * horizontal swipes rotate the scene.
 */
export function OrbitRig({
  apiRef,
  autoRotate,
  autoRotateSpeed = 0.6,
  minDistance = 3,
  maxDistance = 18,
  baseDistance,
  cameraHeight = 1.4,
  enableWheelZoom = false,
  fitHalfWidth = 4,
}: OrbitRigProps) {
  const controls = useRef<OrbitControlsImpl>(null)
  const { camera, size, gl } = useThree()

  // Fit the camera to the canvas aspect ratio, then remember it as the "reset" view.
  useEffect(() => {
    const aspect = size.width / Math.max(size.height, 1)
    const fov = 'fov' in camera ? (camera as { fov: number }).fov : 45
    const fitDistance = fitHalfWidth / (Math.tan((fov * Math.PI) / 360) * aspect)
    const distance = Math.max(baseDistance, fitDistance)
    if (controls.current) controls.current.maxDistance = Math.max(maxDistance, distance * 1.3)
    // eslint-disable-next-line react/immutability -- three.js cameras are mutable by design
    camera.position.set(0, cameraHeight, Math.sqrt(Math.max(distance * distance - cameraHeight * cameraHeight, 1)))
    camera.lookAt(0, 0, 0)
    controls.current?.target.set(0, 0, 0)
    controls.current?.update()
    controls.current?.saveState()
  }, [baseDistance, cameraHeight, camera, size.width, size.height, fitHalfWidth, maxDistance])

  useEffect(() => {
    apiRef.current = {
      zoomIn: () => controls.current?.dollyIn(0.8),
      zoomOut: () => controls.current?.dollyOut(0.8),
      reset: () => controls.current?.reset(),
    }
    return () => {
      apiRef.current = null
    }
  }, [apiRef])

  // Keep vertical page scrolling available on touch devices (OrbitControls sets touch-action: none).
  const events = useThree((s) => s.events)
  useFrame(() => allowVerticalScroll([gl.domElement, events.connected as HTMLElement | undefined]))
  useEffect(() => {
    const els = [gl.domElement, events.connected as HTMLElement | undefined]
    const timers = [0, 300, 1000].map((d) => window.setTimeout(() => allowVerticalScroll(els), d))
    return () => timers.forEach((t) => window.clearTimeout(t))
  }, [gl, events])

  return (
    <OrbitControls
      ref={controls}
      makeDefault
      enableDamping
      dampingFactor={0.06}
      rotateSpeed={0.7}
      enablePan={false}
      enableZoom={enableWheelZoom}
      autoRotate={autoRotate}
      autoRotateSpeed={autoRotateSpeed}
      minDistance={minDistance}
      maxDistance={maxDistance}
      minPolarAngle={Math.PI * 0.12}
      maxPolarAngle={Math.PI * 0.82}
    />
  )
}

type ControlButtonsProps = {
  apiRef: MutableRefObject<ControlsApi | null>
  rotating: boolean
  onToggleRotate: () => void
  onFullReset?: () => void
}

/** HTML overlay buttons (keyboard accessible) for zoom, reset and auto-rotation. */
export function ControlButtons({ apiRef, rotating, onToggleRotate, onFullReset }: ControlButtonsProps) {
  const btn =
    'grid h-9 w-9 place-items-center rounded-lg text-slate-600 transition hover:bg-white hover:text-indigo-600 dark:text-slate-300 dark:hover:bg-white/10 dark:hover:text-white'
  return (
    <div className="glass flex items-center gap-0.5 !rounded-xl p-1">
      <button type="button" className={btn} onClick={() => apiRef.current?.zoomIn()} aria-label="Zoom in" title="Zoom in">
        <Plus className="h-4 w-4" />
      </button>
      <button type="button" className={btn} onClick={() => apiRef.current?.zoomOut()} aria-label="Zoom out" title="Zoom out">
        <Minus className="h-4 w-4" />
      </button>
      <button
        type="button"
        className={btn}
        onClick={onToggleRotate}
        aria-label={rotating ? 'Pause auto-rotation' : 'Resume auto-rotation'}
        aria-pressed={rotating}
        title={rotating ? 'Pause rotation' : 'Auto-rotate'}
      >
        {rotating ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
      </button>
      <button
        type="button"
        className={btn}
        onClick={() => {
          apiRef.current?.reset()
          onFullReset?.()
        }}
        aria-label="Reset view"
        title="Reset view"
      >
        <RotateCcw className="h-4 w-4" />
      </button>
    </div>
  )
}
