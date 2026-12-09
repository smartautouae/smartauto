import Link from 'next/link'
import Image from 'next/image'
import type { Post } from '@/lib/blog/types'

function formatDate(iso: string | null) {
  if (!iso) return ''
  return new Date(iso).toLocaleDateString('en-AE', { year: 'numeric', month: 'short', day: 'numeric' })
}

export default function BlogPostCard({ post, featured = false }: { post: Post; featured?: boolean }) {
  return (
    <article
      style={{
        background: '#111111',
        border: '1px solid #1E1E1E',
        borderRadius: 8,
        overflow: 'hidden',
        display: 'grid',
        gridTemplateColumns: featured ? undefined : '1fr',
      }}
      className={featured ? 'md:grid-cols-[60%_40%]' : undefined}
    >
      <Link href={`/blog/${post.slug}`} style={{ display: 'block' }}>
        <div style={{ position: 'relative', width: '100%', aspectRatio: '16/9', background: '#0A0A0A' }}>
          {post.cover_image_url ? (
            <Image
              src={post.cover_image_url}
              alt={post.cover_alt || post.title}
              fill
              sizes={featured ? '(min-width: 768px) 60vw, 100vw' : '(min-width: 768px) 33vw, 100vw'}
              style={{ objectFit: 'cover' }}
              priority={featured}
            />
          ) : null}
        </div>
      </Link>

      <div style={{ padding: featured ? '1.75rem' : '1.25rem', display: 'flex', flexDirection: 'column' }}>
        {post.published_at && (
          <time
            dateTime={post.published_at}
            style={{ fontSize: '0.75rem', color: '#C9A84C', marginBottom: '0.5rem', letterSpacing: '0.02em' }}
          >
            {formatDate(post.published_at)}
          </time>
        )}

        <h2
          style={{
            fontFamily: 'var(--font-playfair)',
            fontSize: featured ? '1.5rem' : '1.15rem',
            fontWeight: 700,
            color: '#F5F5F5',
            lineHeight: 1.3,
            marginBottom: '0.6rem',
          }}
        >
          <Link href={`/blog/${post.slug}`} style={{ color: 'inherit', textDecoration: 'none' }}>
            {post.title}
          </Link>
        </h2>

        {post.meta_description && (
          <p
            style={{
              fontSize: '0.875rem',
              color: '#D4D4D4',
              lineHeight: 1.6,
              marginBottom: '1rem',
              display: '-webkit-box',
              WebkitLineClamp: 2,
              WebkitBoxOrient: 'vertical',
              overflow: 'hidden',
            }}
          >
            {post.meta_description}
          </p>
        )}

        <Link
          href={`/blog/${post.slug}`}
          style={{ fontSize: '0.8rem', fontWeight: 600, color: '#C9A84C', textDecoration: 'none', marginTop: 'auto' }}
        >
          Read the post →
        </Link>
      </div>
    </article>
  )
}
