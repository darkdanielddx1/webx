'use client'

import { useState, useEffect } from 'react'

export default function PerformanceToggle() {
  const [isReducedMotion, setIsReducedMotion] = useState(false)
  const [isLowPower, setIsLowPower] = useState(false)
  const [deviceCores, setDeviceCores] = useState<string | number>('Unknown')
  const [deviceMemory, setDeviceMemory] = useState<string | number>('Unknown')

  useEffect(() => {
    // Check user preferences
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const cores = typeof navigator.hardwareConcurrency === 'number' ? navigator.hardwareConcurrency : 4
    const memory = typeof (navigator as unknown as { deviceMemory?: number }).deviceMemory === 'number' ? (navigator as unknown as { deviceMemory?: number }).deviceMemory! : 4
    const isLowPowerDevice = cores < 4 || memory < 4
    
    setIsReducedMotion(prefersReduced)
    setIsLowPower(isLowPowerDevice)
    setDeviceCores(typeof navigator.hardwareConcurrency === 'number' ? navigator.hardwareConcurrency : 'Unknown')
    setDeviceMemory(typeof (navigator as unknown as { deviceMemory?: number }).deviceMemory === 'number' ? (navigator as unknown as { deviceMemory?: number }).deviceMemory! : 'Unknown')
  }, [])

  const toggleReducedMotion = () => {
    const newValue = !isReducedMotion
    setIsReducedMotion(newValue)
    
    // Store in localStorage
    localStorage.setItem('reduced-motion', newValue.toString())
    
    // Apply to document
    if (newValue) {
      document.documentElement.style.setProperty('--animation-duration', '0.01ms')
    } else {
      document.documentElement.style.removeProperty('--animation-duration')
    }
  }

  const toggleLowPower = () => {
    const newValue = !isLowPower
    setIsLowPower(newValue)
    localStorage.setItem('low-power-mode', newValue.toString())
  }

  return (
    <div className="fixed top-4 right-4 z-50">
      <button
        onClick={() => {
          const settings = document.getElementById('settings-panel')
          if (settings) {
            settings.classList.toggle('hidden')
          }
        }}
        className="p-3 bg-gray-800/80 backdrop-blur-sm rounded-lg border border-gray-700 hover:border-cyan-400 transition-colors"
        aria-label="Open settings"
      >
        <span className="text-xl">⚙️</span>
      </button>
      
      <div
        id="settings-panel"
        className="absolute top-12 right-0 bg-gray-900/95 backdrop-blur-sm rounded-lg border border-gray-700 p-4 min-w-[250px] hidden"
      >
        <h3 className="text-lg font-semibold text-white mb-4">Settings</h3>
        
        <div className="space-y-4">
          {/* Reduced Motion Toggle */}
          <div className="flex items-center justify-between">
            <div>
              <label className="text-sm font-medium text-gray-300">
                Reduce Motion
              </label>
              <p className="text-xs text-gray-500">
                Minimize animations for accessibility
              </p>
            </div>
            <button
              onClick={toggleReducedMotion}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                isReducedMotion ? 'bg-cyan-500' : 'bg-gray-600'
              }`}
            >
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                  isReducedMotion ? 'translate-x-6' : 'translate-x-1'
                }`}
              />
            </button>
          </div>
          
          {/* Low Power Mode Toggle */}
          <div className="flex items-center justify-between">
            <div>
              <label className="text-sm font-medium text-gray-300">
                Low Power Mode
              </label>
              <p className="text-xs text-gray-500">
                Optimize for battery life
              </p>
            </div>
            <button
              onClick={toggleLowPower}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                isLowPower ? 'bg-cyan-500' : 'bg-gray-600'
              }`}
            >
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                  isLowPower ? 'translate-x-6' : 'translate-x-1'
                }`}
              />
            </button>
          </div>
          
          {/* Device Info */}
          <div className="pt-4 border-t border-gray-700">
            <div className="text-xs text-gray-500 space-y-1">
              <div>CPU Cores: {deviceCores}</div>
              <div>Memory: {deviceMemory} GB</div>
              <div>WebGL: {typeof WebGLRenderingContext !== 'undefined' ? 'Supported' : 'Not Supported'}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
