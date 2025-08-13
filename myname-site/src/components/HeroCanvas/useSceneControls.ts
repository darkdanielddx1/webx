import { useState, useCallback } from 'react'

export function useSceneControls() {
  const [introComplete, setIntroComplete] = useState(false)
  const [isReducedMotion, setIsReducedMotion] = useState(false)

  const checkReducedMotion = useCallback(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    setIsReducedMotion(prefersReduced)
    return prefersReduced
  }, [])

  const completeIntro = useCallback(() => {
    setIntroComplete(true)
  }, [])

  const resetIntro = useCallback(() => {
    setIntroComplete(false)
  }, [])

  return {
    introComplete,
    setIntroComplete,
    isReducedMotion,
    checkReducedMotion,
    completeIntro,
    resetIntro
  }
}
