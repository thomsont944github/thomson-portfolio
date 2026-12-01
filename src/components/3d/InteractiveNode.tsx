import { resolveColor, usePalette } from '../../theme/palette'
import { Billboard, Float, Text } from '@react-three/drei'
import { useFrame, type ThreeEvent } from '@react-three/fiber'
import { useRef } from 'react'
import * as THREE from 'three'
import { FONT_SEMIBOLD } from './fonts'

export type NodeShape = 'sphere' | 'box' | 'octahedron' | 'icosahedron' | 'cylinder' | 'torus' | 'paper' | 'dodecahedron'

export type InteractiveNodeProps = {
  id: string
  label: string
  position: [number, number, number]
  color: string
  shape?: NodeShape
  size?: number
  selected?: boolean
  hovered?: boolean
  dimmed?: boolean
  dark?: boolean
  animate?: boolean
  lowDetail?: boolean
  labelOffset?: number
  onSelect?: (id: string) => void
  onHover?: (id: string | null) => void
}

function Geometry({ shape, size, lowDetail }: { shape: NodeShape; size: number; lowDetail?: boolean }) {
  const seg = lowDetail ? 16 : 32
  switch (shape) {
    case 'box':
      return <boxGeometry args={[size * 1.5, size * 1.05, size * 0.35]} />
    case 'paper':
      return <boxGeometry args={[size * 1.1, size * 1.45, size * 0.08]} />
    case 'octahedron':
      return <octahedronGeometry args={[size * 1.05, 0]} />
    case 'icosahedron':
      return <icosahedronGeometry args={[size, 0]} />
    case 'dodecahedron':
      return <dodecahedronGeometry args={[size, 0]} />
    case 'cylinder':
      return <cylinderGeometry args={[size * 0.75, size * 0.75, size * 1.25, seg]} />
    case 'torus':
      return <torusGeometry args={[size * 0.7, size * 0.28, lowDetail ? 10 : 16, seg]} />
    default:
      return <sphereGeometry args={[size, seg, seg]} />
  }
}

/**
 * A clickable, hoverable 3D node with a camera-facing label.
 * Click vs. drag is distinguished using the pointer travel distance so rotating never "selects".
 */
export function InteractiveNode({
  id,
  label,
  position,
  color,
  shape = 'sphere',
  size = 0.38,
  selected,
  hovered,
  dimmed,
  dark = false,
  animate = true,
  lowDetail,
  labelOffset,
  onSelect,
  onHover,
}: InteractiveNodeProps) {
  const mesh = useRef<THREE.Mesh>(null)
  const halo = useRef<THREE.Mesh>(null)
  const active = selected || hovered

  useFrame((_, delta) => {
    if (!mesh.current) return
    const target = active ? 1.22 : 1
    const s = THREE.MathUtils.damp(mesh.current.scale.x, target, 10, delta)
    mesh.current.scale.setScalar(s)
    if (animate) mesh.current.rotation.y += delta * (active ? 0.9 : 0.25)
    if (halo.current) {
      const m = halo.current.material as THREE.MeshBasicMaterial
      m.opacity = THREE.MathUtils.damp(m.opacity, selected ? 0.55 : hovered ? 0.3 : 0, 8, delta)
      halo.current.rotation.z += delta * 0.6
    }
  })

  const handleClick = (e: ThreeEvent<MouseEvent>) => {
    e.stopPropagation()
    if (e.delta > 6) return // it was a drag, not a click
    onSelect?.(id)
  }

  const palette = usePalette()
  color = resolveColor(color, palette)
  const labelColor = dark ? '#ffffff' : palette.night
  const outline = dark ? palette.night : '#ffffff'
  const yOffset = labelOffset ?? -(size + 0.42)

  const body = (
    <group position={position}>
      <mesh
        ref={mesh}
        onClick={handleClick}
        onPointerOver={(e) => {
          e.stopPropagation()
          onHover?.(id)
          document.body.style.cursor = 'pointer'
        }}
        onPointerOut={() => {
          onHover?.(null)
          document.body.style.cursor = ''
        }}
      >
        <Geometry shape={shape} size={size} lowDetail={lowDetail} />
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={active ? 0.75 : 0.28}
          roughness={0.32}
          metalness={0.25}
          transparent
          opacity={dimmed ? 0.35 : 1}
        />
      </mesh>
      {/* selection halo */}
      <Billboard>
        <mesh ref={halo}>
          <ringGeometry args={[size * 1.45, size * 1.62, lowDetail ? 32 : 64]} />
          <meshBasicMaterial color={color} transparent opacity={0} depthWrite={false} />
        </mesh>
        <Text
          font={FONT_SEMIBOLD}
          position={[0, yOffset, 0]}
          fontSize={0.24}
          maxWidth={2.4}
          textAlign="center"
          anchorY="top"
          color={labelColor}
          outlineWidth={0.018}
          outlineColor={outline}
          fillOpacity={dimmed ? 0.45 : 1}
        >
          {label}
        </Text>
      </Billboard>
    </group>
  )

  return animate ? (
    <Float speed={1.4} rotationIntensity={0} floatIntensity={0.35} floatingRange={[-0.06, 0.06]}>
      {body}
    </Float>
  ) : (
    body
  )
}
