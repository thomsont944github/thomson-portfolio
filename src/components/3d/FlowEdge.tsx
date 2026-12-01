import { resolveColor, usePalette } from '../../theme/palette'
import { Line } from '@react-three/drei'
import { useFrame } from '@react-three/fiber'
import { useMemo, useRef } from 'react'
import * as THREE from 'three'

type FlowEdgeProps = {
  from: [number, number, number]
  to: [number, number, number]
  color?: string
  /** Lift of the curve's midpoint, for a pleasant arc. */
  arc?: number
  /** Number of moving "data" particles. 0 disables them. */
  particles?: number
  animate?: boolean
  highlighted?: boolean
  showArrow?: boolean
  dashed?: boolean
}

/** A curved connection with a direction arrow and particles that travel from `from` to `to`. */
export function FlowEdge({
  from,
  to,
  color = '#f2c4ce',
  arc = 0.6,
  particles = 3,
  animate = true,
  highlighted,
  showArrow = true,
  dashed,
}: FlowEdgeProps) {
  const palette = usePalette()
  color = resolveColor(color, palette)
  const curve = useMemo(() => {
    const a = new THREE.Vector3(...from)
    const b = new THREE.Vector3(...to)
    const mid = a.clone().lerp(b, 0.5)
    mid.y += arc
    return new THREE.QuadraticBezierCurve3(a, mid, b)
  }, [from, to, arc])

  const points = useMemo(() => curve.getPoints(40), [curve])

  const arrow = useMemo(() => {
    const t = 0.62
    const pos = curve.getPoint(t)
    const tangent = curve.getTangent(t).normalize()
    const quat = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), tangent)
    return { pos, quat }
  }, [curve])

  const dots = useRef<(THREE.Mesh | null)[]>([])
  const offset = useRef(Math.abs((from[0] * 0.37 + to[2] * 0.11) % 1))

  useFrame((_, delta) => {
    if (!animate) return
    offset.current = (offset.current + delta * 0.22) % 1
    dots.current.forEach((m, i) => {
      if (!m) return
      const t = (offset.current + i / Math.max(particles, 1)) % 1
      m.position.copy(curve.getPoint(t))
      const s = Math.sin(t * Math.PI) // fade in/out at the ends
      m.scale.setScalar(0.6 + s * 0.6)
    })
  })

  return (
    <group>
      <Line
        points={points}
        color={color}
        lineWidth={highlighted ? 3 : 1.6}
        transparent
        opacity={highlighted ? 0.95 : 0.55}
        dashed={dashed}
        dashSize={0.18}
        gapSize={0.12}
      />
      {showArrow && (
        <mesh position={arrow.pos} quaternion={arrow.quat}>
          <coneGeometry args={[0.09, 0.24, 12]} />
          <meshBasicMaterial color={color} transparent opacity={highlighted ? 1 : 0.8} />
        </mesh>
      )}
      {animate &&
        Array.from({ length: particles }).map((_, i) => (
          <mesh
            key={i}
            ref={(el) => {
              dots.current[i] = el
            }}
          >
            <sphereGeometry args={[0.055, 10, 10]} />
            <meshBasicMaterial color={color} toneMapped={false} />
          </mesh>
        ))}
    </group>
  )
}
