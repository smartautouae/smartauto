'use client'

import Link from 'next/link'
import { useMemo, useState } from 'react'
import { Plus, Pencil, ExternalLink, FileText } from 'lucide-react'
import type { Post } from '@/lib/blog/types'

const GOLD = '#b8860b'

type Filter = 'all' | 'live' | 'drafts'

function StatusPill({ status }: { status: Post['status'] }) {
  const live = status === 'published'
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center', gap: 6,
      padding: '0.2rem 0.6rem', borderRadius: 999,
      fontSize: '0.7rem', fontWeight: 600,
      background: live ? '#f0fdf4' : '#f5f3ef',
      color: live ? '#16a34a' : '#7a7264',
      border: `1px solid ${live ? '#86efac' : '#e8e3d8'}`,
    }}>
      <span style={{ width: 6, height: 6, borderRadius: '50%', background: live ? '#16a34a' : '#b8b0a0', flexShrink: 0 }} aria-hidden="true" />
      {live ? 'Live' : 'Draft'}
    </span>
  )
}

function Thumb({ post }: { post: Post }) {
  if (!post.cover_image_url) {
    return (
      <div style={{
        width: 48, height: 48, borderRadius: '0.5rem', flexShrink: 0,
        background: '#f5f3ef', border: '1px solid #e8e3d8',
        display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#b8b0a0',
      }}>
        <FileText size={17} aria-hidden="true" />
      </div>
    )
  }
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={post.cover_image_url}
      alt=""
      style={{ width: 48, height: 48, borderRadius: '0.5rem', objectFit: 'cover', border: '1px solid #e8e3d8', flexShrink: 0 }}
    />
  )
}

const tabBtn = (active: boolean): React.CSSProperties => ({
  padding: '0.45rem 0.9rem', borderRadius: 999, minHeight: 36,
  fontSize: '0.8rem', fontWeight: 600, cursor: 'pointer',
  border: `1px solid ${active ? '#e8d48a' : '#e8e3d8'}`,
  background: active ? '#fdf8ee' : '#fff', color: active ? GOLD : '#7a7264',
})

const actionBtn: React.CSSProperties = {
  width: 40, height: 40, borderRadius: '0.5rem',
  display: 'flex', alignItems: 'center', justifyContent: 'center',
  background: '#f5f3ef', border: '1px solid #e8e3d8',
  color: '#7a7264', textDecoration: 'none', flexShrink: 0,
}

function dateLabel(post: Post) {
  const d = post.status === 'published' && post.published_at ? post.published_at : post.updated_at
  return new Date(d).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })
}

export default function PostsTable({ posts }: { posts: Post[] }) {
  const [filter, setFilter] = useState<Filter>('all')

  const filtered = useMemo(() => {
    if (filter === 'live') return posts.filter((p) => p.status === 'published')
    if (filter === 'drafts') return posts.filter((p) => p.status === 'draft')
    return posts
  }, [filter, posts])

  const liveCount = posts.filter((p) => p.status === 'published').length

  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: '1.25rem', gap: '1rem', flexWrap: 'wrap' }}>
        <div>
          <h1 style={{ fontSize: '1.25rem', fontWeight: 700, color: '#1a1814' }}>Blog posts</h1>
          <p style={{ fontSize: '0.8rem', color: '#7a7264', marginTop: '0.2rem' }}>
            {posts.length} total · {liveCount} live
          </p>
        </div>
        <Link
          href="/admin/blog/new"
          style={{
            display: 'inline-flex', alignItems: 'center', gap: 6,
            padding: '0.65rem 1.1rem', borderRadius: '0.5rem', minHeight: 44,
            fontSize: '0.85rem', fontWeight: 600,
            background: GOLD, color: '#fff', textDecoration: 'none',
          }}
        >
          <Plus size={15} aria-hidden="true" />
          Write a new post
        </Link>
      </div>

      <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1.25rem' }}>
        <button style={tabBtn(filter === 'all')} onClick={() => setFilter('all')}>All</button>
        <button style={tabBtn(filter === 'live')} onClick={() => setFilter('live')}>Live</button>
        <button style={tabBtn(filter === 'drafts')} onClick={() => setFilter('drafts')}>Drafts</button>
      </div>

      {filtered.length === 0 ? (
        <div style={{
          display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
          padding: '4rem 1rem', gap: '0.75rem',
          background: '#fafaf9', border: '1px solid #e8e3d8', borderRadius: '0.75rem',
        }}>
          <p style={{ color: '#7a7264', fontSize: '0.9rem' }}>
            {posts.length === 0 ? "No posts yet. Tap “Write a new post” to start." : 'Nothing matches this filter.'}
          </p>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
          {filtered.map((post) => (
            <div key={post.id} style={{
              display: 'flex', alignItems: 'center', gap: '0.875rem',
              background: '#fafaf9', border: '1px solid #e8e3d8', borderRadius: '0.75rem',
              padding: '0.75rem 1rem',
            }}>
              <Thumb post={post} />

              <div style={{ flex: 1, minWidth: 0 }}>
                <p style={{
                  fontSize: '0.875rem', fontWeight: 600, color: '#1a1814',
                  overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', marginBottom: '0.3rem',
                }}>
                  {post.title || '(Untitled)'}
                </p>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', flexWrap: 'wrap' }}>
                  <StatusPill status={post.status} />
                  <span style={{ fontSize: '0.72rem', color: '#b8b0a0' }}>{dateLabel(post)}</span>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexShrink: 0 }}>
                <Link href={`/admin/blog/edit/${post.id}`} style={actionBtn} aria-label={`Edit ${post.title}`}>
                  <Pencil size={15} aria-hidden="true" />
                </Link>
                {post.status === 'published' && (
                  <a href={`/blog/${post.slug}`} target="_blank" rel="noopener noreferrer" style={actionBtn} aria-label="View on site">
                    <ExternalLink size={15} aria-hidden="true" />
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
