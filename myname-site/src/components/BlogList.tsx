'use client'

import Link from 'next/link'
import { useState, useEffect } from 'react'

interface BlogPost {
  slug: string
  title: string
  description: string
  date: string
  tags: string[]
  coverImage?: string
}

// Mock data for now - will be replaced with MDX parsing
const mockPosts: BlogPost[] = [
  {
    slug: 'welcome-to-my-blog',
    title: 'Welcome to My Blog',
    description: 'An introduction to my thoughts on technology, development, and innovation.',
    date: '2025-01-15',
    tags: ['introduction', 'technology', 'development']
  },
  {
    slug: 'building-modern-web-apps',
    title: 'Building Modern Web Applications',
    description: 'Exploring the latest trends and best practices in web development.',
    date: '2025-01-10',
    tags: ['web development', 'react', 'nextjs']
  }
]

export default function BlogList() {
  const [posts, setPosts] = useState<BlogPost[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Simulate loading
    setTimeout(() => {
      setPosts(mockPosts)
      setIsLoading(false)
    }, 1000)
  }, [])

  if (isLoading) {
    return (
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-600 mb-6">
              Blog
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-cyan-400 to-purple-600 mx-auto rounded-full" />
          </div>
          
          <div className="grid gap-8">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="p-6 bg-gray-800/30 border border-gray-700 rounded-xl animate-pulse">
                <div className="h-6 bg-gray-700 rounded mb-4 w-3/4" />
                <div className="h-4 bg-gray-700 rounded mb-2 w-full" />
                <div className="h-4 bg-gray-700 rounded mb-4 w-2/3" />
                <div className="flex gap-2">
                  {[...Array(3)].map((_, j) => (
                    <div key={j} className="h-6 bg-gray-700 rounded-full w-16" />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className="py-20 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-600 mb-6">
            Blog
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Thoughts, insights, and discoveries from my journey in technology
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-cyan-400 to-purple-600 mx-auto rounded-full mt-6" />
        </div>
        
        <div className="grid gap-8">
          {posts.map((post) => (
            <article
              key={post.slug}
              className="group p-6 bg-gray-800/30 border border-gray-700 rounded-xl hover:border-cyan-400/50 hover:bg-gray-800/50 transition-all duration-300 transform hover:-translate-y-1"
            >
              <Link href={`/blog/${post.slug}`}>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-2xl font-semibold text-white group-hover:text-cyan-400 transition-colors">
                      {post.title}
                    </h3>
                    <span className="text-sm text-gray-500">
                      {new Date(post.date).toLocaleDateString()}
                    </span>
                  </div>
                  
                  <p className="text-gray-300 leading-relaxed">
                    {post.description}
                  </p>
                  
                  <div className="flex flex-wrap gap-2">
                    {post.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 bg-gray-700/50 border border-gray-600 rounded-full text-sm text-cyan-400"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  
                  <div className="text-cyan-400 font-medium group-hover:translate-x-2 transition-transform duration-300">
                    Read more →
                  </div>
                </div>
              </Link>
            </article>
          ))}
        </div>
        
        {posts.length === 0 && (
          <div className="text-center py-16">
            <div className="text-6xl mb-4">📝</div>
            <p className="text-xl text-gray-400">
              No blog posts yet. Check back soon!
            </p>
          </div>
        )}
      </div>
    </section>
  )
}
