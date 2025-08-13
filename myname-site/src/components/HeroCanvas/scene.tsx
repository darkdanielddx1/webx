'use client'

import { useRef, useEffect, useMemo, useState } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { 
  Icosahedron, 
  Sphere, 
  Points, 
  PointMaterial,
  Html 
} from '@react-three/drei'
import * as THREE from 'three'
import { gsap } from 'gsap'

interface SceneProps {
  onIntroComplete: () => void
  duration: number
}

export default function Scene({ onIntroComplete, duration }: SceneProps) {
  const meshRef = useRef<THREE.Mesh>(null)
  const pointsRef = useRef<THREE.Points>(null)
  const groupRef = useRef<THREE.Group>(null)
  const { camera, gl } = useThree()
  
  const [introPhase, setIntroPhase] = useState(0)
  const [isLoading, setIsLoading] = useState(true)

  // Generate particles for background
  const particles = useMemo(() => {
    const count = 1000
    const positions = new Float32Array(count * 3)
    const colors = new Float32Array(count * 3)
    
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 20
      positions[i * 3 + 1] = (Math.random() - 0.5) * 20
      positions[i * 3 + 2] = (Math.random() - 0.5) * 20
      
      colors[i * 3] = Math.random() * 0.5 + 0.5
      colors[i * 3 + 1] = Math.random() * 0.5 + 0.5
      colors[i * 3 + 2] = 1
    }
    
    return { positions, colors }
  }, [])

  // Intro animation sequence
  useEffect(() => {
    if (!meshRef.current || !groupRef.current) return

    const tl = gsap.timeline({
      onComplete: () => {
        setIntroPhase(3)
        onIntroComplete()
      }
    })

    // Phase 1: Globe appears and rotates
    tl.to(meshRef.current.rotation, {
      y: Math.PI * 2,
      duration: duration * 0.4,
      ease: "power2.inOut"
    })
    .to(meshRef.current.scale, {
      x: 1.5,
      y: 1.5,
      z: 1.5,
      duration: duration * 0.2,
      ease: "power2.out"
    }, "-=0.5")

    // Phase 2: Morph into eye/iris
    tl.to(meshRef.current.geometry.parameters, {
      radius: 0.8,
      detail: 2,
      duration: duration * 0.3,
      ease: "power2.inOut",
      onUpdate: () => {
        if (meshRef.current) {
          meshRef.current.geometry.dispose()
          meshRef.current.geometry = new THREE.IcosahedronGeometry(0.8, 2)
        }
      }
    })
    .to(meshRef.current.scale, {
      x: 2,
      y: 2,
      z: 2,
      duration: duration * 0.1,
      ease: "power2.out"
    })

    // Phase 3: Final reveal
    tl.to(groupRef.current.position, {
      y: -2,
      duration: duration * 0.1,
      ease: "power2.out"
    })

    return () => tl.kill()
  }, [duration, onIntroComplete])

  // Continuous rotation during intro
  useFrame((state) => {
    if (!meshRef.current || introPhase >= 3) return

    const time = state.clock.getElapsedTime()
    
    if (introPhase === 0) {
      meshRef.current.rotation.y = time * 0.5
    }
    
    if (introPhase === 1) {
      meshRef.current.rotation.y = time * 0.3
      meshRef.current.rotation.x = Math.sin(time * 0.5) * 0.2
    }
  })

  // Particle animation
  useFrame((state) => {
    if (!pointsRef.current || introPhase >= 3) return
    
    const time = state.clock.getElapsedTime()
    const positions = pointsRef.current.geometry.attributes.position.array as Float32Array
    
    for (let i = 0; i < positions.length; i += 3) {
      positions[i + 1] += Math.sin(time + i) * 0.001
      positions[i + 2] += Math.cos(time + i) * 0.001
    }
    
    pointsRef.current.geometry.attributes.position.needsUpdate = true
  })

  // Camera animation
  useEffect(() => {
    gsap.to(camera.position, {
      z: 3,
      duration: duration * 0.8,
      ease: "power2.inOut"
    })
  }, [camera.position, duration])

  if (isLoading) {
    return (
      <Html center>
        <div className="text-white text-2xl font-bold">
          Loading...
        </div>
      </Html>
    )
  }

  return (
    <group ref={groupRef}>
      {/* Background particles */}
      <Points ref={pointsRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={particles.positions.length / 3}
            array={particles.positions}
            itemSize={3}
          />
          <bufferAttribute
            attach="attributes-color"
            count={particles.colors.length / 3}
            array={particles.colors}
            itemSize={3}
          />
        </bufferGeometry>
        <PointMaterial
          size={0.02}
          vertexColors
          transparent
          opacity={0.6}
        />
      </Points>

      {/* Main globe/eye object */}
      <Icosahedron
        ref={meshRef}
        args={[1, 1]}
        position={[0, 0, 0]}
      >
        <meshStandardMaterial
          color="#00FFD1"
          emissive="#00FFD1"
          emissiveIntensity={0.2}
          wireframe
          transparent
          opacity={0.8}
        />
      </Icosahedron>

      {/* Ambient light */}
      <ambientLight intensity={0.2} />
      
      {/* Point light */}
      <pointLight
        position={[10, 10, 10]}
        intensity={1}
        color="#00FFD1"
      />
    </group>
  )
}
