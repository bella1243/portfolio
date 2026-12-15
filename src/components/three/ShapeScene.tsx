import { useMemo, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Environment, Float, Lightformer, MeshDistortMaterial } from '@react-three/drei'
import * as THREE from 'three'
import { useSceneActivity } from './useSceneActivity'
import { usePointer } from './usePointer'

export type ShapeVariant = 'knot' | 'crystal'

export interface ShapeSceneProps {
  variant: ShapeVariant
  theme: 'dark' | 'light'
}

function Shape({ variant, theme, animate }: ShapeSceneProps & { animate: boolean }) {
  const mesh = useRef<THREE.Group>(null)
  const pointer = usePointer()
  const copper = theme === 'dark' ? '#b88960' : '#c67d45'
  const glass = theme === 'dark' ? '#efe7dd' : '#ffffff'

  useFrame((_, delta) => {
    const m = mesh.current
    if (!m) return
    if (animate) m.rotation.z += delta * 0.15
    const k = 1 - Math.pow(0.004, delta)
    m.rotation.y += (pointer.current.x * 0.5 - m.rotation.y) * k
    m.rotation.x += (pointer.current.y * 0.3 - m.rotation.x) * k
  })

  const f = animate ? 1 : 0
  const geometry = useMemo(
    () =>
      variant === 'knot'
        ? new THREE.TorusKnotGeometry(0.95, 0.3, 220, 32, 2, 3)
        : new THREE.IcosahedronGeometry(1.15, 0),
    [variant]
  )

  return (
    <>
      <ambientLight intensity={theme === 'dark' ? 0.3 : 0.65} />
      <directionalLight position={[3, 3, 5]} intensity={1.3} />
      <Environment resolution={128} frames={1}>
        <Lightformer intensity={2} position={[0, 3, 3]} scale={[6, 2, 1]} />
        <Lightformer intensity={1.2} position={[-4, 0, 2]} rotation-y={Math.PI / 2} scale={[5, 3, 1]} color={copper} />
      </Environment>

      <Float speed={1.5 * f} rotationIntensity={0.4 * f} floatIntensity={0.9 * f}>
        <group ref={mesh}>
          {variant === 'knot' ? (
            <mesh geometry={geometry}>
              <meshStandardMaterial color={copper} metalness={0.9} roughness={0.22} />
            </mesh>
          ) : (
            <>
              <mesh geometry={geometry}>
                <meshPhysicalMaterial
                  color={glass}
                  metalness={0.1}
                  roughness={0.05}
                  clearcoat={1}
                  iridescence={1}
                  iridescenceIOR={1.5}
                  flatShading
                  transparent
                  opacity={0.42}
                  depthWrite={false}
                />
              </mesh>
              <mesh scale={0.5}>
                <icosahedronGeometry args={[1, 16]} />
                <MeshDistortMaterial color={copper} metalness={0.85} roughness={0.2} distort={0.3} speed={animate ? 1.5 : 0} />
              </mesh>
            </>
          )}
        </group>
      </Float>
    </>
  )
}

export default function ShapeScene(props: ShapeSceneProps) {
  const { ref, active, reducedMotion } = useSceneActivity<HTMLDivElement>()

  return (
    <div ref={ref} className="absolute inset-0">
      <Canvas
        frameloop={active ? (reducedMotion ? 'demand' : 'always') : 'never'}
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, 5], fov: 40 }}
        gl={{ antialias: true, alpha: true }}
        style={{ pointerEvents: 'none' }}
        aria-hidden
      >
        <Shape {...props} animate={!reducedMotion} />
      </Canvas>
    </div>
  )
}
