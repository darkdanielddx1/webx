'use client'

import { useEffect, useState } from 'react'
import siteConfig from '@/site.config'

export default function HeroStatic() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) return null

  return (
    <section className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-gray-800 to-black relative overflow-hidden">
      {/* Background particles */}
      <div className="absolute inset-0">
        {[...Array(50)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-cyan-400 rounded-full animate-pulse"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
              animationDuration: `${3 + Math.random() * 2}s`
            }}
          />
        ))}
      </div>

      {/* Matrix rain effect */}
      <div className="matrix-rain" />

      {/* Content */}
      <div className="text-center z-10 px-4">
        <div className="mb-8 animate-fade-in">
          <h1 className="text-6xl md:text-8xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-600 mb-6">
            {siteConfig.name}
          </h1>
          <p className="text-xl md:text-3xl text-gray-300 mb-8 max-w-2xl mx-auto">
            {siteConfig.description}
          </p>
          
          {/* Animated tagline */}
          <div className="text-lg text-gray-400 animate-pulse">
            {siteConfig.title}
          </div>
        </div>

        {/* CTA Button */}
        <button className="px-8 py-4 bg-gradient-to-r from-cyan-500 to-purple-600 text-white font-semibold rounded-lg hover:from-cyan-600 hover:to-purple-700 transition-all duration-300 transform hover:scale-105 hover:shadow-lg hover:shadow-cyan-500/25">
          Explore My Work
        </button>
      </div>

      {/* Floating elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-20 left-20 w-32 h-32 border border-cyan-400/20 rounded-full animate-spin-slow" />
        <div className="absolute bottom-20 right-20 w-24 h-24 border border-purple-400/20 rounded-full animate-spin-slow-reverse" />
        <div className="absolute top-1/2 left-10 w-16 h-16 border border-pink-400/20 rounded-full animate-pulse" />
      </div>
    </section>
  )
}

// Custom animations
const customAnimations = `
  @keyframes fade-in {
    from { opacity: 0; transform: translateY(20px); }
    to { opacity: 1; transform: translateY(0); }
  }
  
  @keyframes spin-slow {
    from { transform: rotate(0deg); }
    to { transform: rotate(360deg); }
  }
  
  @keyframes spin-slow-reverse {
    from { transform: rotate(360deg); }
    to { transform: rotate(0deg); }
  }
  
  .animate-fade-in {
    animation: fade-in 1s ease-out;
  }
  
  .animate-spin-slow {
    animation: spin-slow 20s linear infinite;
  }
  
  .animate-spin-slow-reverse {
    animation: spin-slow-reverse 25s linear infinite;
  }
`

// Inject custom animations
if (typeof document !== 'undefined') {
  const style = document.createElement('style')
  style.textContent = customAnimations
  document.head.appendChild(style)
}
