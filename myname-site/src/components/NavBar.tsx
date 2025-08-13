'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/router'

const navItems = [
  { href: '/', label: 'Home', icon: '🏠' },
  { href: '/about', label: 'About', icon: '👤' },
  { href: '/goals', label: 'Goals', icon: '🎯' },
  { href: '/blog', label: 'Blog', icon: '📝' },
  { href: '/contact', label: 'Contact', icon: '📧' }
]

export default function NavBar() {
  const [isMobile, setIsMobile] = useState(false)
  const [isOpen, setIsOpen] = useState(false)
  const [activePath, setActivePath] = useState('/')

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768)
    }
    
    checkMobile()
    window.addEventListener('resize', checkMobile)
    
    // Set active path
    setActivePath(window.location.pathname)
    
    return () => window.removeEventListener('resize', checkMobile)
  }, [])

  if (isMobile) {
    return (
      <nav className="fixed top-4 left-4 z-50 md:hidden">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="p-2 bg-gray-800/80 backdrop-blur-sm rounded-lg border border-gray-700 hover:border-cyan-400 transition-colors"
          aria-label="Toggle navigation menu"
        >
          <div className="w-6 h-6 flex flex-col justify-center items-center">
            <span className={`w-5 h-0.5 bg-white transition-all ${isOpen ? 'rotate-45 translate-y-1' : ''}`} />
            <span className={`w-5 h-0.5 bg-white my-1 transition-all ${isOpen ? 'opacity-0' : ''}`} />
            <span className={`w-5 h-0.5 bg-white transition-all ${isOpen ? '-rotate-45 -translate-y-1' : ''}`} />
          </div>
        </button>
        
        {isOpen && (
          <div className="absolute top-12 left-0 bg-gray-900/95 backdrop-blur-sm rounded-lg border border-gray-700 p-4 min-w-[200px]">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className={`block py-2 px-3 rounded-md transition-colors ${
                  activePath === item.href
                    ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/30'
                    : 'text-gray-300 hover:text-cyan-400 hover:bg-gray-800/50'
                }`}
              >
                <span className="mr-2">{item.icon}</span>
                {item.label}
              </Link>
            ))}
          </div>
        )}
      </nav>
    )
  }

  return (
    <nav className="nav-vertical hidden md:block">
      {navItems.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          className={`flex items-center space-x-3 p-3 rounded-lg transition-all duration-300 hover:bg-gray-800/50 ${
            activePath === item.href
              ? 'text-cyan-400 bg-cyan-500/10 border border-cyan-500/30'
              : 'text-gray-400 hover:text-cyan-400'
          }`}
        >
          <span className="text-lg">{item.icon}</span>
          <span className="font-medium">{item.label}</span>
        </Link>
      ))}
    </nav>
  )
}
