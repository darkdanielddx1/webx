'use client'

import siteConfig from '@/site.config'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-gray-900/80 border-t border-gray-800 py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div className="space-y-4">
            <h3 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-600">
              {siteConfig.name}
            </h3>
            <p className="text-gray-400">
              {siteConfig.description}
            </p>
          </div>
          
          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-white">Quick Links</h4>
            <ul className="space-y-2">
              {['About', 'Goals', 'Blog', 'Contact'].map((item) => (
                <li key={item}>
                  <a
                    href={`/${item.toLowerCase()}`}
                    className="text-gray-400 hover:text-cyan-400 transition-colors"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          
          {/* Social */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-white">Connect</h4>
            <div className="flex space-x-4">
              {Object.entries(siteConfig.socials)
                .filter(([_, url]) => url !== '...')
                .map(([platform, url]) => (
                  <a
                    key={platform}
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center text-gray-400 hover:text-cyan-400 hover:bg-gray-700 transition-all duration-300"
                    aria-label={`Visit ${platform} profile`}
                  >
                    {platform === 'github' && '🐙'}
                    {platform === 'linkedin' && '💼'}
                    {platform === 'twitter' && '🐦'}
                    {platform === 'instagram' && '📷'}
                    {platform === 'youtube' && '📺'}
                    {platform === 'discord' && '💬'}
                  </a>
                ))}
            </div>
          </div>
        </div>
        
        {/* Bottom bar */}
        <div className="pt-8 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <p className="text-gray-400 text-sm">
            © {currentYear} {siteConfig.name}. All rights reserved.
          </p>
          
          <div className="flex space-x-6 text-sm text-gray-400">
            <a href="/privacy" className="hover:text-cyan-400 transition-colors">
              Privacy Policy
            </a>
            <a href="/terms" className="hover:text-cyan-400 transition-colors">
              Terms of Service
            </a>
          </div>
        </div>
        
        {/* Made with love */}
        <div className="text-center mt-8 pt-8 border-t border-gray-800">
          <p className="text-gray-500 text-sm">
            Made with ❤️ using Next.js, Three.js, and Tailwind CSS
          </p>
        </div>
      </div>
    </footer>
  )
}
