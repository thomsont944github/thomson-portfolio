import { Sparkles } from '@react-three/drei'
import { useFrame } from '@react-three/fiber'
import { useRef } from 'react'
import type * as THREE from 'three'
import { ecosystemCategories, ecosystemCenter, ecosystemNodes } from '../../data/diagrams'
import DiagramViewer from './DiagramViewer'

function OrbitRings({ dark, animate }: { dark: boolean; animate: boolean }) {
  const group = useRef<THREE.Group>(null)
  useFrame((_, d) => {
    if (animate && group.current) group.current.rotation.y -= d * 0.05
  })
  return (
    <group ref={group}>
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[3.3, 0.012, 8, 160]} />
        <meshBasicMaterial color={dark ? '#5b9bff' : '#2563eb'} transparent opacity={0.45} />
      </mesh>
      <mesh rotation={[Math.PI / 2.3, 0.25, 0]}>
        <torusGeometry args={[4.1, 0.008, 8, 160]} />
        <meshBasicMaterial color="#22d3ee" transparent opacity={0.3} />
      </mesh>
      <mesh rotation={[Math.PI / 1.8, -0.3, 0]}>
        <torusGeometry args={[1.35, 0.01, 8, 100]} />
        <meshBasicMaterial color="#5b9bff" transparent opacity={0.5} />
      </mesh>
    </group>
  )
}

/** A. 3D technology ecosystem – THOMSON at the centre, technologies on a rotatable orbit. */
export default function TechnologyOrbit({ active, dark }: { active: boolean; dark: boolean }) {
  return (
    <DiagramViewer
      nodes={ecosystemNodes}
      centerNode={ecosystemCenter}
      radial
      categories={ecosystemCategories}
      active={active}
      dark={dark}
      baseDistance={8.6}
      cameraHeight={3.4}
      renderExtras={({ dark: d, animate, lowDetail }) => (
        <>
          <OrbitRings dark={d} animate={animate} />
          <Sparkles count={lowDetail ? 25 : 50} scale={[10, 5, 10]} size={2.2} speed={animate ? 0.3 : 0} color="#5b9bff" opacity={0.6} />
        </>
      )}
    />
  )
}
