'use client'

import siteConfig from '@/site.config'

export default function BioCard() {
  return (
    <section className="py-20 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-600 mb-6">
            About Me
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-cyan-400 to-purple-600 mx-auto rounded-full" />
        </div>
        
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Bio content */}
          <div className="space-y-6">
            <p className="text-lg text-gray-300 leading-relaxed">
              {siteConfig.description}
            </p>
            
            <p className="text-gray-400 leading-relaxed">
              I&apos;m passionate about creating innovative solutions and pushing the boundaries of what&apos;s possible in technology.
              With a focus on clean code, user experience, and cutting-edge development practices.
            </p>
            
            <div className="flex flex-wrap gap-3">
              {['JavaScript', 'TypeScript', 'React', 'Node.js', 'Python', 'AWS'].map((skill) => (
                <span
                  key={skill}
                  className="px-4 py-2 bg-gray-800/50 border border-gray-700 rounded-full text-sm text-cyan-400 hover:border-cyan-400 transition-colors cursor-default"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
          
          {/* Visual element */}
          <div className="relative">
            <div className="w-80 h-80 mx-auto relative">
              {/* Animated background */}
              <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/20 to-purple-500/20 rounded-full animate-pulse" />
              
              {/* Main circle */}
              <div className="absolute inset-4 bg-gradient-to-br from-gray-800 to-gray-900 rounded-full border border-gray-700 flex items-center justify-center">
                <div className="text-center">
                  <div className="text-6xl mb-4">👨‍💻</div>
                  <div className="text-cyan-400 font-semibold">Developer</div>
                </div>
              </div>
              
              {/* Floating elements */}
              <div className="absolute -top-4 -right-4 w-8 h-8 bg-cyan-400 rounded-full animate-bounce" />
              <div className="absolute -bottom-4 -left-4 w-6 h-6 bg-purple-400 rounded-full animate-bounce" style={{ animationDelay: '0.5s' }} />
              <div className="absolute top-1/2 -right-8 w-4 h-4 bg-pink-400 rounded-full animate-bounce" style={{ animationDelay: '1s' }} />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
