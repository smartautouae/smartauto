import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import Image from 'next/image'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import {
  getPublishedPostBySlug,
  getPublishedPosts,
  getAllPublishedSlugs,
} from '@/lib/blog/public'
import { sanitizePostBody } from '@/lib/blog/sanitize'
import BlogPostCard from '@/components/blog/BlogPostCard'

export const revalidate = 300
export const dynamicParams = true

const SITE_URL = 'https://www.smartautouae.ae'

type Props = { params: Promise<{ slug: string }> }

export async function generateStaticParams() {
  const slugs = await getAllPublishedSlugs()
  return slugs.map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const post = await getPublishedPostBySlug(slug)
  if (!post) return { title: 'Post Not Found' }

  const canonical = `${SITE_URL}/blog/${post.slug}`
  const description = post.meta_description ?? ''
  const seoTitle = post.seo_title?.trim() || ''
  const ogTwitterTitle = seoTitle || post.title

  return {
    title: seoTitle ? { absolute: seoTitle } : `${post.title} | Smart Auto UAE`,
    description,
    alternates: { canonical },
    openGraph: {
      type: 'article',
      title: ogTwitterTitle,
      description,
      url: canonical,
      publishedTime: post.published_at ?? undefined,
      modifiedTime: post.updated_at,
      images: post.cover_image_url ? [{ url: post.cover_image_url }] : [],
    },
    twitter: {
      card: 'summary_large_image',
      title: ogTwitterTitle,
      description,
      images: post.cover_image_url ? [post.cover_image_url] : [],
    },
  }
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString('en-AE', { year: 'numeric', month: 'long', day: 'numeric' })
}

const dubaiDay = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Dubai', year: 'numeric', month: '2-digit', day: '2-digit' })

function sameDubaiDay(a: string, b: string) {
  return dubaiDay.format(new Date(a)) === dubaiDay.format(new Date(b))
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params
  const post = await getPublishedPostBySlug(slug)
  if (!post) notFound()

  const canonical = `${SITE_URL}/blog/${post.slug}`
  const body = sanitizePostBody(post.body)
  const updated = post.published_at && post.updated_at > post.published_at && !sameDubaiDay(post.updated_at, post.published_at)

  const otherPosts = (await getPublishedPosts())
    .filter((p) => p.id !== post.id)
    .slice(0, 3)

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.meta_description ?? undefined,
    image: post.cover_image_url ?? undefined,
    datePublished: post.published_at ?? undefined,
    dateModified: post.updated_at,
    url: canonical,
    author: { '@type': 'Organization', name: 'Smart Auto UAE' },
    publisher: {
      '@type': 'Organization',
      name: 'Smart Auto UAE',
      logo: {
        '@type': 'ImageObject',
        url: `${SITE_URL}/images/logo.png`,
        width: 660,
        height: 505,
      },
    },
    mainEntityOfPage: canonical,
  }

  let faqJsonld: string | null = null
  if (post.faq_jsonld) {
    try {
      JSON.parse(post.faq_jsonld)
      faqJsonld = post.faq_jsonld.replace(/</g, '\\u003c')
    } catch {
      faqJsonld = null
    }
  }

  const breadcrumbLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL + '/' },
      { '@type': 'ListItem', position: 2, name: 'Blog', item: `${SITE_URL}/blog` },
      { '@type': 'ListItem', position: 3, name: post.title, item: canonical },
    ],
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }} />
      {faqJsonld && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: faqJsonld }} />
      )}

      <Navbar />
      <main style={{ background: '#0A0A0A', minHeight: '100vh' }}>
        <div className="w-full max-w-3xl mx-auto px-6" style={{ padding: '7rem 1.5rem 5rem' }}>

          <nav style={{ fontSize: '0.8rem', color: '#D4D4D4', marginBottom: '1.5rem' }}>
            <Link href="/blog" style={{ color: '#C9A84C', textDecoration: 'none' }}>Blog</Link>
            <span style={{ margin: '0 0.4rem' }}>/</span>
            <span>{post.title}</span>
          </nav>

          <header style={{ marginBottom: '2rem' }}>
            <h1
              style={{
                fontFamily: 'var(--font-playfair)',
                fontSize: 'clamp(1.75rem, 4vw, 2.5rem)',
                fontWeight: 700,
                color: '#F5F5F5',
                lineHeight: 1.25,
                marginBottom: '0.75rem',
              }}
            >
              {post.title}
            </h1>
            {post.published_at && (
              <p style={{ fontSize: '0.85rem', color: '#C9A84C' }}>
                {formatDate(post.published_at)}
                {updated && <> · Updated {formatDate(post.updated_at)}</>}
              </p>
            )}
          </header>

          {post.cover_image_url && (
            <div style={{ position: 'relative', width: '100%', aspectRatio: '16/9', marginBottom: '2.5rem', borderRadius: 8, overflow: 'hidden' }}>
              <Image
                src={post.cover_image_url}
                alt={post.cover_alt || post.title}
                fill
                sizes="(min-width: 768px) 768px, 100vw"
                style={{ objectFit: 'cover' }}
                priority
              />
            </div>
          )}

          <article
            className="blog-body"
            style={{ maxWidth: '68ch', fontSize: '1.05rem', lineHeight: 1.7, color: '#D4D4D4' }}
            dangerouslySetInnerHTML={{ __html: body }}
          />

          <div
            style={{
              marginTop: '3rem',
              padding: '1.5rem',
              background: '#111111',
              border: '1px solid #1E1E1E',
              borderRadius: 8,
            }}
          >
            <p style={{ color: '#F5F5F5', fontWeight: 600, marginBottom: '0.75rem' }}>
              Need help choosing?
            </p>
            <a
              href="https://wa.me/971567269666"
              target="_blank"
              rel="noopener"
              style={{
                display: 'inline-block',
                color: '#0A0A0A',
                background: '#C9A84C',
                fontWeight: 600,
                fontSize: '0.9rem',
                padding: '0.6rem 1.25rem',
                borderRadius: 6,
                textDecoration: 'none',
              }}
            >
              Chat with us on WhatsApp
            </a>
          </div>

          {otherPosts.length > 0 && (
            <div style={{ marginTop: '3.5rem' }}>
              <h2 style={{ fontFamily: 'var(--font-playfair)', fontSize: '1.3rem', color: '#F5F5F5', marginBottom: '1.25rem' }}>
                More posts
              </h2>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.25rem' }}>
                {otherPosts.map((p) => (
                  <BlogPostCard key={p.id} post={p} />
                ))}
              </div>
            </div>
          )}

        </div>
      </main>
      <Footer />
    </>
  )
}
