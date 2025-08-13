import BlogList from '@/components/BlogList'
import NavBar from '@/components/NavBar'
import Footer from '@/components/Footer'

export default function BlogPage() {
  return (
    <main className="min-h-screen bg-gray-900">
      <NavBar />
      <BlogList />
      <Footer />
    </main>
  )
}
