'use client'

import { useEffect, useState } from 'react'
import Lottie from 'lottie-react'
import siteConfig from '@/site.config'

interface FallbackProps {
  onComplete: () => void
  duration: number
}

export default function Fallback({ onComplete, duration }: FallbackProps) {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const startTime = Date.now()
    const endTime = startTime + duration

    const updateProgress = () => {
      const now = Date.now()
      const elapsed = now - startTime
      const newProgress = Math.min((elapsed / duration) * 100, 100)
      
      setProgress(newProgress)

      if (now < endTime) {
        requestAnimationFrame(updateProgress)
      } else {
        setTimeout(onComplete, 500)
      }
    }

    requestAnimationFrame(updateProgress)
  }, [duration, onComplete])

  return (
    <div className="hero-canvas flex items-center justify-center bg-gradient-to-br from-gray-900 via-gray-800 to-black">
      {/* Matrix rain effect */}
      <div className="matrix-rain" />
      
      {/* Content */}
      <div className="text-center z-10">
        <div className="mb-8">
          <h1 className="text-6xl md:text-8xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-600 mb-4">
            {siteConfig.name}
          </h1>
          <p className="text-xl md:text-2xl text-gray-300">
            {siteConfig.title}
          </p>
        </div>
        
        {/* Progress bar */}
        <div className="w-64 h-2 bg-gray-700 rounded-full overflow-hidden mx-auto">
          <div 
            className="h-full bg-gradient-to-r from-cyan-400 to-purple-600 transition-all duration-100 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
        
        <p className="text-gray-400 mt-4">
          Loading... {Math.round(progress)}%
        </p>
      </div>
      
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-cyan-400 rounded-full animate-pulse"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 2}s`,
              animationDuration: `${2 + Math.random() * 2}s`
            }}
          />
        ))}
      </div>
    </div>
  )
}
