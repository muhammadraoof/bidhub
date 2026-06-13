import { useRef, useMemo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Points, PointMaterial } from '@react-three/drei'

// Star Field Component - no maath dependency
function StarField({ count = 3000 }) {
  const ref = useRef()

  const sphere = useMemo(() => {
    const positions = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      // Random point in sphere using rejection sampling
      let x, y, z
      do {
        x = (Math.random() - 0.5) * 3
        y = (Math.random() - 0.5) * 3
        z = (Math.random() - 0.5) * 3
      } while (Math.sqrt(x * x + y * y + z * z) > 1.5)
      positions[i * 3] = x
      positions[i * 3 + 1] = y
      positions[i * 3 + 2] = z
    }
    return positions
  }, [count])

  useFrame((state, delta) => {
    if (ref.current) {
      ref.current.rotation.x -= delta / 10
      ref.current.rotation.y -= delta / 15
    }
  })

  return (
    <Points ref={ref} positions={sphere} stride={3} frustumCulled={false}>
      <PointMaterial
        transparent
        color="#ffffff"
        size={0.002}
        sizeAttenuation={true}
        depthWrite={false}
      />
    </Points>
  )
}

// Cosmic Tunnel Component
function CosmicTunnel() {
  const ref = useRef()

  useFrame(() => {
    if (ref.current) {
      ref.current.rotation.z += 0.001
    }
  })

  return (
    <group ref={ref}>
      {[...Array(5)].map((_, i) => (
        <mesh key={i} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[2 + i * 0.5, 0.02, 16, 100]} />
          <meshBasicMaterial
            color={i % 2 === 0 ? '#6366f1' : '#a855f7'}
            transparent
            opacity={0.3 - i * 0.05}
          />
        </mesh>
      ))}
    </group>
  )
}

export default function CosmicAnimation() {
  return (
    <div className="fixed inset-0 z-0">
      <Canvas camera={{ position: [0, 0, 1], fov: 75 }}>
        <StarField count={3000} />
        <CosmicTunnel />
      </Canvas>
      <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0f]/50 via-transparent to-[#0a0a0f]/80 pointer-events-none" />
    </div>
  )
}
