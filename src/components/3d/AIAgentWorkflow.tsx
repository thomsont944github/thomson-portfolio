import { resolveColor, usePalette } from '../../theme/palette'
import { Sparkles } from '@react-three/drei'
import { aiCategories, aiEdges, aiNodes } from '../../data/diagrams'
import DiagramViewer from './DiagramViewer'

/** C. Illustrative AI invoice extraction workflow with animated, directional data flow. */
export default function AIAgentWorkflow({ active, dark }: { active: boolean; dark: boolean }) {
  const palette = usePalette()
  const pc = (h: string) => resolveColor(h, palette)
  return (
    <DiagramViewer
      nodes={aiNodes}
      edges={aiEdges}
      categories={aiCategories}
      active={active}
      dark={dark}
      baseDistance={9.6}
      fitHalfWidth={6}
      cameraHeight={2.4}
      caption="Illustrative version of a professional project – not a publicly available AI product."
      renderExtras={({ animate, lowDetail }) => (
        <Sparkles
          position={[-0.9, 0, -0.5]}
          count={lowDetail ? 15 : 30}
          scale={[2.4, 2.4, 2.4]}
          size={3}
          speed={animate ? 0.5 : 0}
          color={pc('#f58f7c')}
        />
      )}
    />
  )
}
