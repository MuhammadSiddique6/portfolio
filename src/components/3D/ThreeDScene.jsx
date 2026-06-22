import { useRef, useEffect } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Sphere, Icosahedron } from '@react-three/drei'
import * as THREE from 'three'

function FloatingParticles() {
  const particlesRef = useRef()

  useEffect(() => {
    if (particlesRef.current) {
      const geometry = particlesRef.current.geometry
      const positions = geometry.attributes.position.array

      for (let i = 0; i < positions.length; i += 3) {
        positions[i] = (Math.random() - 0.5) * 8
        positions[i + 1] = (Math.random() - 0.5) * 8
        positions[i + 2] = (Math.random() - 0.5) * 8
      }
      geometry.attributes.position.needsUpdate = true
    }
  }, [])

  useFrame(() => {
    if (particlesRef.current) {
      particlesRef.current.rotation.x += 0.0001
      particlesRef.current.rotation.y += 0.0002
    }
  })

  return (
    <points ref={particlesRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={500}
          array={new Float32Array(500 * 3)}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial size={0.05} color="#FF3B3B" />
    </points>
  )
}

function RotatingGlobe() {
  const meshRef = useRef()

  useFrame(() => {
    if (meshRef.current) {
      meshRef.current.rotation.x += 0.0005
      meshRef.current.rotation.y += 0.001
    }
  })

  return (
    <group ref={meshRef}>
      <Icosahedron args={[1.5, 4]}>
        <meshPhongMaterial
          color="#FF3B3B"
          emissive="#FF3B3B"
          emissiveIntensity={0.5}
          wireframe={false}
        />
      </Icosahedron>
    </group>
  )
}

export default function ThreeDScene() {
  return (
    <Canvas
      className="w-full h-full"
      camera={{ position: [0, 0, 4], fov: 75 }}
      style={{ background: 'transparent' }}
    >
      <ambientLight intensity={0.6} />
      <pointLight position={[10, 10, 10]} intensity={0.8} color="#FF3B3B" />
      <pointLight position={[-10, -10, -10]} intensity={0.4} color="#0A192F" />
      
      <FloatingParticles />
      <RotatingGlobe />
    </Canvas>
  )
}
