'use client'

import { useParams } from 'next/navigation'
import Link from 'next/link'
import NavBar from '@/components/NavBar'
import Footer from '@/components/Footer'

// Mock blog post data - will be replaced with MDX parsing
const mockPost = {
  title: 'Welcome to My Blog',
  date: '2025-01-15',
  content: `
    <p>Welcome to my personal blog! This is where I'll be sharing my thoughts on technology, development, and innovation.</p>
    
    <h2>What to Expect</h2>
    <p>I'll be writing about:</p>
    <ul>
      <li>Web development best practices</li>
      <li>New technologies and frameworks</li>
      <li>Personal projects and experiences</li>
      <li>Industry insights and trends</li>
    </ul>
    
    <h2>Code Example</h2>
    <p>Here's a simple React component:</p>
    <pre><code>function Greeting({ name }) {
  return <h1>Hello, {name}!</h1>
}</code></pre>
    
    <p>Stay tuned for more content coming soon!</p>
  `,
  tags: ['introduction', 'technology', 'development']
}

export default function BlogPost() {
  const params = useParams()
  const _slug = params.slug as string

  return (
    <main className="min-h-screen bg-gray-900">
      <NavBar />
      
      <article className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          {/* Breadcrumb */}
          <nav className="mb-8">
            <Link 
              href="/blog" 
              className="text-cyan-400 hover:text-cyan-300 transition-colors"
            >
              ← Back to Blog
            </Link>
          </nav>
          
          {/* Article Header */}
          <header className="mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-600 mb-6">
              {mockPost.title}
            </h1>
            
            <div className="flex items-center space-x-4 text-gray-400 mb-6">
              <time dateTime={mockPost.date}>
                {new Date(mockPost.date).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric'
                })}
              </time>
              <span>•</span>
              <span>5 min read</span>
            </div>
            
            <div className="flex flex-wrap gap-2">
              {mockPost.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 bg-gray-800/50 border border-gray-700 rounded-full text-sm text-cyan-400"
                >
                  {tag}
                </span>
              ))}
            </div>
          </header>
          
          {/* Article Content */}
          <div 
            className="prose prose-invert prose-lg max-w-none"
            dangerouslySetInnerHTML={{ __html: mockPost.content }}
          />
          
          {/* Article Footer */}
          <footer className="mt-16 pt-8 border-t border-gray-800">
            <div className="flex items-center justify-between">
              <div className="text-gray-400">
                <p>Thanks for reading!</p>
              </div>
              
              <div className="flex space-x-4">
                <button className="px-4 py-2 bg-gray-800/50 border border-gray-700 rounded-lg text-gray-300 hover:border-cyan-400 hover:text-cyan-400 transition-colors">
                  Share
                </button>
                <button className="px-4 py-2 bg-gray-800/50 border border-gray-700 rounded-lg text-gray-300 hover:border-cyan-400 hover:text-cyan-400 transition-colors">
                  Bookmark
                </button>
              </div>
            </div>
          </footer>
        </div>
      </article>
      
      <Footer />
    </main>
  )
}
