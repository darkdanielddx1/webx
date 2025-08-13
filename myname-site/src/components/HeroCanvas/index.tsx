'use client'

import { Suspense, useEffect, useState } from 'react'
import dynamic from 'next/dynamic'
import { Canvas } from '@react-three/fiber'
import { Preload } from '@react-three/drei'
import { useSceneControls } from './useSceneControls'
import Fallback from './fallback'
import siteConfig from '@/site.config'

// Dynamically import the 3D scene to avoid SSR issues
const Scene = dynamic(() => import('./scene'), { ssr: false })

interface HeroCanvasProps {
  onIntroComplete: () => void
}

export default function HeroCanvas({ onIntroComplete }: HeroCanvasProps) {
  const [isWebGLSupported, setIsWebGLSupported] = useState(true)
  const [isLoading, setIsLoading] = useState(true)
  const { introComplete, setIntroComplete } = useSceneControls()

  useEffect(() => {
    // Check WebGL support
    const canvas = document.createElement('canvas')
    const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl')
    
    if (!gl) {
      setIsWebGLSupported(false)
      setIsLoading(false)
      return
    }

    // Check for low-power device
    const cores = typeof navigator.hardwareConcurrency === 'number' ? navigator.hardwareConcurrency : 4
    const memory = typeof (navigator as unknown as { deviceMemory?: number }).deviceMemory === 'number' ? (navigator as unknown as { deviceMemory?: number }).deviceMemory! : 4
    const isLowPower = cores < 4 || memory < 4

    if (isLowPower) {
      setIsWebGLSupported(false)
      setIsLoading(false)
      return
    }

    setIsLoading(false)
  }, [])

  useEffect(() => {
    if (introComplete) {
      onIntroComplete()
    }
  }, [introComplete, onIntroComplete])

  // Show fallback for non-WebGL devices or low-power devices
  if (!isWebGLSupported || !isLoading) {
    return (
      <Fallback 
        onComplete={onIntroComplete}
        duration={siteConfig.intro.duration}
      />
    )
  }

  return (
    <div className="hero-canvas">
      <Canvas
        camera={{ position: [0, 0, 5], fov: 75 }}
        gl={{ 
          antialias: true, 
          alpha: true,
          powerPreference: 'high-performance'
        }}
        frameloop="demand"
        onCreated={({ gl }) => {
          gl.setClearColor(0x06060a, 0)
          gl.setPixelRatio(Math.min(window.devicePixelRatio, 2))
        }}
      >
        <Suspense fallback={null}>
          <Scene 
            onIntroComplete={() => setIntroComplete(true)}
            duration={siteConfig.intro.duration}
          />
        </Suspense>
        <Preload all />
      </Canvas>
      
      {/* Matrix rain overlay */}
      <div className="matrix-rain" />
    </div>
  )
}
