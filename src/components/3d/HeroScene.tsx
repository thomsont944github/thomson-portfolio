import { Billboard, Float, RoundedBox, Sparkles, Text, useTexture } from '@react-three/drei'
import { Canvas, useFrame } from '@react-three/fiber'
import { Hand } from 'lucide-react'
import { Suspense, useMemo, useRef, useState, type ReactNode } from 'react'
import * as THREE from 'three'
import { profile } from '../../data/profile'
import { isSmallScreen, prefersReducedMotion } from './capabilities'
import { resolveColor, usePalette } from '../../theme/palette'
import { FONT_BOLD, FONT_SEMIBOLD } from './fonts'
import { OrbitRig, type ControlsApi } from './SceneControls'

type Ctx = { dark: boolean; animate: boolean; lowDetail: boolean }

/** The real profile photograph, mapped onto a camera-facing disc (appearance unchanged, only cropped to a circle). */
function PhotoDisc({ dark }: { dark: boolean }) {
  const palette = usePalette()
  const pc = (h: string) => resolveColor(h, palette)
  const texture = useTexture(profile.photo, (t) => {
    t.colorSpace = THREE.SRGBColorSpace
    // Source is 3:4 portrait – show a square area focused on the face.
    t.repeat.set(1, 0.75)
    t.offset.set(0, 0.215)
    t.anisotropy = 4
    t.needsUpdate = true
  })

  return (
    <Billboard>
      <mesh position={[0, 0, -0.02]} renderOrder={9}>
        <circleGeometry args={[1.5, 64]} />
        <meshBasicMaterial color={dark ? pc('#2c2b30') : pc('#ffffff')} depthTest={false} transparent />
      </mesh>
      <mesh renderOrder={10}>
        <circleGeometry args={[1.42, 64]} />
        <meshBasicMaterial map={texture} toneMapped={false} depthTest={false} transparent />
      </mesh>
      {/* gradient-like glowing rim */}
      <mesh>
        <ringGeometry args={[1.42, 1.5, 96]} />
        <meshBasicMaterial color={pc('#f58f7c')} toneMapped={false} depthTest={false} transparent />
      </mesh>
      <mesh>
        <ringGeometry args={[1.62, 1.64, 96]} />
        <meshBasicMaterial color={pc('#f2c4ce')} transparent opacity={0.7} toneMapped={false} />
      </mesh>
    </Billboard>
  )
}

const CHIPS: { label: string; color: string; ring: 0 | 1 | 2; angle: number }[] = [
  { label: 'C#', color: '#f58f7c', ring: 0, angle: 0.2 },
  { label: '.NET', color: '#f2c4ce', ring: 0, angle: 2.3 },
  { label: 'React', color: '#f58f7c', ring: 1, angle: 1.1 },
  { label: 'Azure', color: '#d6d6d6', ring: 1, angle: 3.6 },
  { label: 'SQL', color: '#f2c4ce', ring: 2, angle: 0.9 },
  { label: 'AI', color: '#f58f7c', ring: 2, angle: 4.1 },
  { label: 'API', color: '#d6d6d6', ring: 0, angle: 4.4 },
]

const RINGS = [
  { radius: 2.1, tilt: [1.25, 0, 0.35] as [number, number, number], speed: 0.18, color: '#f58f7c' },
  { radius: 2.5, tilt: [1.7, 0.4, -0.5] as [number, number, number], speed: -0.13, color: '#f2c4ce' },
  { radius: 2.85, tilt: [1.05, -0.5, 0.15] as [number, number, number], speed: 0.1, color: '#d6d6d6' },
]

function TechChip({ label, color, dark }: { label: string; color: string; dark: boolean }) {
  const palette = usePalette()
  const pc = (h: string) => resolveColor(h, palette)
  const ref = useRef<THREE.Group>(null)
  const [hover, setHover] = useState(false)
  useFrame((_, d) => {
    if (!ref.current) return
    const s = THREE.MathUtils.damp(ref.current.scale.x, hover ? 1.3 : 1, 10, d)
    ref.current.scale.setScalar(s)
  })
  const w = Math.max(0.7, label.length * 0.16 + 0.42)
  return (
    <Billboard>
      <group
        ref={ref}
        position={[0, 0, 0.35]}
        onPointerOver={(e) => {
          e.stopPropagation()
          setHover(true)
          document.body.style.cursor = 'grab'
        }}
        onPointerOut={() => {
          setHover(false)
          document.body.style.cursor = ''
        }}
      >
        <RoundedBox args={[w, 0.42, 0.3]} radius={0.1} smoothness={3}>
          <meshStandardMaterial
            color={dark ? pc('#4f4f51') : pc('#ffffff')}
            emissive={hover ? color : dark ? pc('#4f4f51') : pc('#ffffff')}
            emissiveIntensity={hover ? 0.6 : dark ? 0.2 : 0.75}
            roughness={0.35}
            metalness={0.1}
            toneMapped={false}
          />
        </RoundedBox>
        <mesh position={[-w / 2 + 0.17, 0, 0.155]}>
          <circleGeometry args={[0.055, 16]} />
          <meshBasicMaterial color={color} toneMapped={false} />
        </mesh>
        <Text font={FONT_BOLD} position={[0.07, 0, 0.16]} fontSize={0.2} color={dark ? pc('#ffffff') : pc('#2c2b30')} anchorX="center" anchorY="middle">
          {label}
        </Text>
      </group>
    </Billboard>
  )
}

function OrbitingRing({ index, dark, animate }: { index: number } & Pick<Ctx, 'dark' | 'animate'>) {
  const palette = usePalette()
  const pc = (h: string) => resolveColor(h, palette)
  const ring = RINGS[index]
  const spinner = useRef<THREE.Group>(null)
  useFrame((_, d) => {
    if (animate && spinner.current) spinner.current.rotation.z += d * ring.speed
  })
  return (
    <group rotation={ring.tilt}>
      <mesh>
        <torusGeometry args={[ring.radius, 0.012, 8, 180]} />
        <meshBasicMaterial color={pc(ring.color)} transparent opacity={dark ? 0.75 : 0.6} toneMapped={false} />
      </mesh>
      <group ref={spinner}>
        {CHIPS.filter((c) => c.ring === index).map((c) => (
          <group key={c.label} position={[Math.cos(c.angle) * ring.radius, Math.sin(c.angle) * ring.radius, 0]}>
            <TechChip label={c.label} color={pc(c.color)} dark={dark} />
          </group>
        ))}
        {/* small satellite dot */}
        <mesh position={[Math.cos(5.4) * ring.radius, Math.sin(5.4) * ring.radius, 0]}>
          <sphereGeometry args={[0.06, 12, 12]} />
          <meshBasicMaterial color={pc(ring.color)} toneMapped={false} />
        </mesh>
      </group>
    </group>
  )
}

function FloatingShapes({ dark, animate }: Pick<Ctx, 'dark' | 'animate'>) {
  const palette = usePalette()
  const pc = (h: string) => resolveColor(h, palette)
  const mat = (color: string) => <meshStandardMaterial color={color} wireframe transparent opacity={dark ? 0.55 : 0.45} />
  const shapes = (
    <>
      <mesh position={[-2.9, 1.8, -1.5]}>
        <icosahedronGeometry args={[0.42, 0]} />
        {mat(pc('#f2c4ce'))}
      </mesh>
      <mesh position={[2.9, -1.7, -1]}>
        <octahedronGeometry args={[0.38, 0]} />
        {mat(pc('#f58f7c'))}
      </mesh>
      <mesh position={[2.7, 2.0, -2]}>
        <torusGeometry args={[0.28, 0.09, 8, 24]} />
        {mat(pc('#d6d6d6'))}
      </mesh>
      {[
        { t: '</>', p: [-2.6, -1.9, -0.6] },
        { t: '{ }', p: [3.1, 0.6, -1.4] },
        { t: '=>', p: [-3.2, 0.3, -1.8] },
      ].map((s) => (
        <Billboard key={s.t} position={s.p as [number, number, number]}>
          <Text font={FONT_SEMIBOLD} fontSize={0.34} color={dark ? pc('#f2c4ce') : pc('#c0503b')} fillOpacity={0.75}>
            {s.t}
          </Text>
        </Billboard>
      ))}
    </>
  )
  return animate ? (
    <Float speed={1.2} rotationIntensity={0.6} floatIntensity={0.8}>
      {shapes}
    </Float>
  ) : (
    shapes
  )
}

/** Tilts the whole composition towards the pointer for a subtle parallax response. */
function PointerParallax({ children, animate }: { children: ReactNode; animate: boolean }) {
  const ref = useRef<THREE.Group>(null)
  useFrame((state, d) => {
    if (!ref.current || !animate) return
    ref.current.rotation.y = THREE.MathUtils.damp(ref.current.rotation.y, state.pointer.x * 0.2, 3, d)
    ref.current.rotation.x = THREE.MathUtils.damp(ref.current.rotation.x, -state.pointer.y * 0.15, 3, d)
  })
  return <group ref={ref}>{children}</group>
}

export default function HeroScene({ active, dark }: { active: boolean; dark: boolean }) {
  const palette = usePalette()
  const pc = (h: string) => resolveColor(h, palette)
  const reduce = useMemo(() => prefersReducedMotion(), [])
  const lowDetail = useMemo(() => isSmallScreen(), [])
  const animate = !reduce
  const apiRef = useRef<ControlsApi | null>(null)

  return (
    <div className="absolute inset-0">
      <Canvas
        frameloop={active ? 'always' : 'never'}
        dpr={lowDetail ? [1, 1.5] : [1, 2]}
        camera={{ position: [0, 0.5, 7.4], fov: 42 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        style={{ touchAction: 'pan-y' }}
        aria-hidden="true"
      >
        <ambientLight intensity={dark ? 0.6 : 0.9} />
        <directionalLight position={[4, 6, 5]} intensity={1.4} />
        <pointLight position={[-5, -2, 3]} intensity={25} color={pc('#f58f7c')} />
        <Suspense fallback={null}>
          <PointerParallax animate={animate}>
            <PhotoDisc dark={dark} />
            {RINGS.map((_, i) => (
              <OrbitingRing key={i} index={i} dark={dark} animate={animate} />
            ))}
            {!lowDetail && <FloatingShapes dark={dark} animate={animate} />}
            <Sparkles count={lowDetail ? 20 : 45} scale={[8, 6, 4]} size={2.5} speed={animate ? 0.35 : 0} color={dark ? pc('#f58f7c') : pc('#f2c4ce')} />
          </PointerParallax>
        </Suspense>
        <OrbitRig apiRef={apiRef} autoRotate={animate} autoRotateSpeed={0.5} baseDistance={7.4} cameraHeight={0.5} minDistance={6.5} maxDistance={11} fitHalfWidth={3.4} />
      </Canvas>
      <p className="glass pointer-events-none absolute bottom-2 left-1/2 flex -translate-x-1/2 items-center gap-1.5 px-3 py-1.5 font-mono text-[11px] whitespace-nowrap text-slate-600 dark:text-slate-300">
        <Hand className="h-3.5 w-3.5" aria-hidden="true" /> Drag to spin 360°
      </p>
    </div>
  )
}
