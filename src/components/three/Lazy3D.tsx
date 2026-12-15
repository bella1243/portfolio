import { Component, lazy, Suspense, type ReactNode } from 'react'
import type { ShapeSceneProps } from './ShapeScene'

/* three.js is only downloaded when a scene mounts, so it never blocks first paint. */
const ShapeSceneLazy = lazy(() => import('./ShapeScene'))

function webglAvailable() {
  try {
    const canvas = document.createElement('canvas')
    return !!(canvas.getContext('webgl2') || canvas.getContext('webgl'))
  } catch {
    return false
  }
}

const hasWebGL = typeof window !== 'undefined' && webglAvailable()

/** If the 3D scene throws (driver issue, lost context), render nothing instead of breaking the page. */
class SceneBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false }
  static getDerivedStateFromError() {
    return { failed: true }
  }
  render() {
    return this.state.failed ? null : this.props.children
  }
}

export function Shape3D(props: ShapeSceneProps) {
  if (!hasWebGL) return null
  return (
    <SceneBoundary>
      <Suspense fallback={null}>
        <ShapeSceneLazy {...props} />
      </Suspense>
    </SceneBoundary>
  )
}
