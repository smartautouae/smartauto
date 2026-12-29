import Link from 'next/link'
import { getPublishedPosts } from '@/lib/blog/public'
import BlogPostCard from '@/components/blog/BlogPostCard'

export default async function LatestFromBlog() {
  const posts = (await getPublishedPosts()).slice(0, 3)

  if (posts.length === 0) return null

  return (
    <section
      className="py-24"
      style={{ background: 'linear-gradient(180deg,#0A0A0A 0%,#060606 100%)' }}
    >
      <div className="w-full max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2
            className="font-bold leading-snug"
            style={{ fontFamily: 'var(--font-playfair),serif', fontSize: 'clamp(2rem,4vw,3rem)', color: '#fff' }}
          >
            Latest <span className="gold-text">from the blog</span>
          </h2>
          <div
            className="w-14 h-0.5 mx-auto mt-5 rounded-full"
            style={{ background: 'linear-gradient(to right,#C9A84C,#E8C96A)' }}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {posts.map((post) => (
            <BlogPostCard key={post.id} post={post} />
          ))}
        </div>

        <div className="text-center mt-12">
          <Link
            href="/blog"
            className="inline-flex items-center gap-1.5 text-gold text-[13px] font-semibold no-underline hover:gap-3 transition-all duration-300"
          >
            View all posts →
          </Link>
        </div>
      </div>
    </section>
  )
}
