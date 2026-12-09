import type { Metadata } from 'next'
import Link from 'next/link'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import { buildMetadata } from '@/lib/metadata'
import { getPublishedPosts } from '@/lib/blog/public'
import BlogPostCard from '@/components/blog/BlogPostCard'

export const revalidate = 300

export async function generateMetadata(): Promise<Metadata> {
  return buildMetadata('/blog', {
    title: 'Blog | Smart Auto UAE | Window Tinting Tips & Guides Dubai',
    description: 'Window tinting tips, PPF guides, ceramic coating advice and car care news from the Smart Auto UAE team in Dubai.',
  })
}

export default async function BlogPage() {
  const posts = await getPublishedPosts()
  const [first, ...rest] = posts

  return (
    <>
      <Navbar />
      <main style={{ background: '#0A0A0A', minHeight: '100vh' }}>
        <div className="w-full max-w-6xl mx-auto px-6" style={{ padding: '7rem 1.5rem 5rem' }}>

          <header style={{ marginBottom: '3rem' }}>
            <h1
              style={{
                fontFamily: 'var(--font-playfair)',
                fontSize: 'clamp(2rem, 5vw, 2.75rem)',
                fontWeight: 700,
                color: '#F5F5F5',
                marginBottom: '0.75rem',
              }}
            >
              Smart Auto Blog
            </h1>
            <p className="blog-subtitle" style={{ fontSize: '1rem', color: '#D4D4D4', maxWidth: '55ch' }}>
              Simple guides on window tint, PPF and car care.
            </p>
            <style>{`.blog-subtitle { text-wrap: balance; }`}</style>
          </header>

          {posts.length === 0 ? (
            <div
              style={{
                textAlign: 'center',
                padding: '5rem 1rem',
                background: '#111111',
                border: '1px solid #1E1E1E',
                borderRadius: 8,
              }}
            >
              <p style={{ fontSize: '0.95rem', color: '#D4D4D4', marginBottom: '1rem' }}>
                No posts yet. New guides are coming soon.
              </p>
              <Link href="/services" style={{ color: '#C9A84C', fontSize: '0.9rem', fontWeight: 600 }}>
                See our services
              </Link>
            </div>
          ) : (
            <div style={{ display: 'grid', gap: '1.5rem' }}>
              {first && <BlogPostCard post={first} featured />}
              {rest.length > 0 && (
                <div
                  className="grid gap-6"
                  style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem' }}
                >
                  {rest.map((post) => (
                    <BlogPostCard key={post.id} post={post} />
                  ))}
                </div>
              )}
            </div>
          )}

        </div>
      </main>
      <Footer />
    </>
  )
}
