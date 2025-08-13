'use client'

import siteConfig from '@/site.config'

const socialIcons = {
  github: '🐙',
  linkedin: '💼',
  twitter: '🐦',
  instagram: '📷',
  youtube: '📺',
  discord: '💬'
}

export default function SocialLinks() {
  const socials = Object.entries(siteConfig.socials).filter(([_, url]) => url !== '...')

  if (socials.length === 0) {
    return null
  }

  return (
    <div className="social-links hidden md:block">
      {socials.map(([platform, url]) => (
        <a
          key={platform}
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center w-12 h-12 bg-gray-800/50 backdrop-blur-sm rounded-full border border-gray-700 hover:border-cyan-400 hover:bg-gray-700/50 transition-all duration-300 group"
          aria-label={`Visit ${platform} profile`}
        >
          <span className="text-xl group-hover:scale-110 transition-transform duration-300">
            {socialIcons[platform as keyof typeof socialIcons] || '🔗'}
          </span>
        </a>
      ))}
    </div>
  )
}
