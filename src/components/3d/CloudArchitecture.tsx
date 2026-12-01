import { resolveColor, usePalette } from '../../theme/palette'
import { RoundedBox } from '@react-three/drei'
import { cloudEdges, cloudNodes, ecosystemCategories } from '../../data/diagrams'
import DiagramViewer from './DiagramViewer'

function AzurePlatform({ lowDetail }: { lowDetail: boolean }) {
  const palette = usePalette()
  const pc = (h: string) => resolveColor(h, palette)
  return (
    <group position={[0, -0.95, 0]}>
      <RoundedBox args={[10.6, 0.12, 4.4]} radius={0.06} smoothness={lowDetail ? 2 : 4}>
        <meshStandardMaterial color={pc('#f2c4ce')} transparent opacity={0.12} roughness={0.2} metalness={0.1} />
      </RoundedBox>
      <gridHelper args={[10, 20, pc('#f2c4ce'), pc('#4f4f51')]} position={[0, 0.07, 0]} scale={[1, 1, 0.44]} />
    </group>
  )
}

/** B. Generic, illustrative cloud architecture with animated request flow. */
export default function CloudArchitecture({ active, dark }: { active: boolean; dark: boolean }) {
  return (
    <DiagramViewer
      nodes={cloudNodes}
      edges={cloudEdges}
      categories={ecosystemCategories.filter((c) => c.name !== 'AI')}
      active={active}
      dark={dark}
      baseDistance={9.2}
      fitHalfWidth={5.4}
      cameraHeight={3.2}
      caption="Generic, illustrative architecture – not a specific employer or client system."
      renderExtras={({ lowDetail }) => <AzurePlatform lowDetail={lowDetail} />}
    />
  )
}
