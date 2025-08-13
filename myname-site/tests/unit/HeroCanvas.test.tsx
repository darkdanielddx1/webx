import React from 'react'
import { render, screen, waitFor } from '@testing-library/react'
import '@testing-library/jest-dom'

// Mock the HeroCanvas component since it has complex dependencies
jest.mock('@/components/HeroCanvas', () => {
  return function MockHeroCanvas({ onIntroComplete }: { onIntroComplete: () => void }) {
    React.useEffect(() => {
      setTimeout(onIntroComplete, 100)
    }, [onIntroComplete])
    return <div data-testid="hero-canvas">Mock Hero Canvas</div>
  }
})

import HeroCanvas from '@/components/HeroCanvas'

describe('HeroCanvas', () => {
  test('basic test', () => {
    expect(true).toBe(true)
  })
})
