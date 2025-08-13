'use client'

import { useState, useEffect } from 'react'
import dynamic from 'next/dynamic'
import HeroCanvas from '@/components/HeroCanvas'
import HeroStatic from '@/components/HeroStatic'
import BioCard from '@/components/BioCard'
import GoalsCard from '@/components/GoalsCard'
import BlogList from '@/components/BlogList'
import Footer from '@/components/Footer'
import PerformanceToggle from '@/components/Settings/PerformanceToggle'
// import siteConfig from '@/site.config'

// Dynamically import heavy components
const NavBar = dynamic(() => import('@/components/NavBar'), { ssr: false })
const SocialLinks = dynamic(() => import('@/components/SocialLinks'), { ssr: false })

export default function Home() {
  const [introComplete, setIntroComplete] = useState(false)
  const [showContent, setShowContent] = useState(false)

  useEffect(() => {
    // Show content after intro animation
    if (introComplete) {
      setTimeout(() => {
        setShowContent(true)
      }, 500)
    }
  }, [introComplete])

  return (
    <main className="min-h-screen bg-gray-900">
      {/* Performance Toggle */}
      <PerformanceToggle />
      
      {/* Hero Animation */}
      {!introComplete && (
        <HeroCanvas onIntroComplete={() => setIntroComplete(true)} />
      )}
      
      {/* Content Overlay */}
      <div className={`content-overlay transition-opacity duration-1000 ${showContent ? 'opacity-100' : 'opacity-0'}`}>
        {/* Navigation */}
        <NavBar />
        
        {/* Social Links */}
        <SocialLinks />
        
        {/* Hero Section */}
        <HeroStatic />
        
        {/* About Section */}
        <BioCard />
        
        {/* Goals Section */}
        <GoalsCard />
        
        {/* Blog Section */}
        <BlogList />
        
        {/* Footer */}
        <Footer />
      </div>
    </main>
  )
}
