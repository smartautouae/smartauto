'use client'

import { useState, useTransition } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import {
  Loader2, Save, Send, ArrowLeft, Image as ImageIcon, Trash2,
  MoreHorizontal, EyeOff, X,
} from 'lucide-react'
import { savePost, unpublishPost, deletePost } from '@/lib/blog/admin'
import type { Post } from '@/lib/blog/types'
import RichEditor from '@/components/admin/RichEditor'

const GOLD = '#b8860b'

function slugify(str: string) {
  return str.toLowerCase().trim()
    .replace(/[^\w\s-]/g, '').replace(/[\s_-]+/g, '-').replace(/^-+|-+$/g, '')
}

async function compressToBlob(file: File, maxW = 1600): Promise<Blob> {
  return new Promise((resolve, reject) => {
    const img = new Image()
    const url = URL.createObjectURL(file)
    img.onload = () => {
      let { width, height } = img
      if (width > maxW) { height = Math.round((height * maxW) / width); width = maxW }
      const canvas = document.createElement('canvas')
      canvas.width = width; canvas.height = height
      canvas.getContext('2d')!.drawImage(img, 0, 0, width, height)
      URL.revokeObjectURL(url)
      const tryQ = (q: number) => {
        canvas.toBlob((b) => {
          if (!b) { reject(new Error('Blob failed')); return }
          if (b.size < 300_000 || q <= 0.4) resolve(b)
          else tryQ(Math.round((q - 0.1) * 100) / 100)
        }, 'image/webp', q)
      }
      tryQ(0.85)
    }
    img.onerror = reject
    img.src = url
  })
}

async function uploadCover(blob: Blob, slug: string): Promise<string> {
  const { createClient } = await import('@/lib/supabase/client')
  const supabase = createClient()
  const path = `covers/${slug || 'post'}-${Date.now()}.webp`
  const { error } = await supabase.storage
    .from('blog-media')
    .upload(path, blob, { upsert: false, contentType: 'image/webp' })
  if (error) throw error
  return supabase.storage.from('blog-media').getPublicUrl(path).data.publicUrl
}

const card: React.CSSProperties = {
  background: '#ffffff', border: '1px solid #e8e3d8', borderRadius: '0.75rem', padding: '1.25rem',
}
const labelSt: React.CSSProperties = {
  display: 'block', fontSize: '0.78rem', fontWeight: 600, color: '#1a1814', marginBottom: '0.4rem',
}
const inpSt: React.CSSProperties = {
  width: '100%', padding: '0.65rem 0.8rem', border: '1px solid #e8e3d8', borderRadius: '0.5rem',
  fontSize: '0.9rem', color: '#1a1814', background: '#fafaf9', outline: 'none', minHeight: 44,
}

function CharHint({ value, aimLow, aimHigh, max }: { value: string; aimLow: number; aimHigh: number; max: number }) {
  const len = value.length
  const over = len > max
  const inAim = len >= aimLow && len <= aimHigh
  const color = over ? '#dc2626' : inAim ? '#16a34a' : '#b8b0a0'
  return (
    <span style={{ fontSize: '0.72rem', color, fontVariantNumeric: 'tabular-nums' }}>
      {len} characters · aim for {aimLow}–{aimHigh}
    </span>
  )
}

type Mode = 'new' | 'edit'

export default function PostEditor({ mode, post }: { mode: Mode; post?: Post }) {
  const router = useRouter()
  const [isPending, startTransition] = useTransition()

  const [title,           setTitle]           = useState(post?.title ?? '')
  const [slug,             setSlug]             = useState(post?.slug ?? '')
  const [slugEditing,      setSlugEditing]      = useState(false)
  const [metaDescription,  setMetaDescription]  = useState(post?.meta_description ?? '')
  const [seoTitle,         setSeoTitle]         = useState(post?.seo_title ?? '')
  const [faqJsonld,        setFaqJsonld]        = useState(post?.faq_jsonld ?? '')
  const [coverImageUrl,    setCoverImageUrl]    = useState(post?.cover_image_url ?? '')
  const [coverAlt,         setCoverAlt]         = useState(post?.cover_alt ?? '')
  const [body,             setBody]             = useState(post?.body ?? '')
  const [publishedAt,      setPublishedAt]      = useState(() => (post?.published_at ?? '').slice(0, 10))
  const [status,           setStatus]           = useState<'draft' | 'published'>(post?.status ?? 'draft')

  const [uploadingCover, setUploadingCover] = useState(false)
  const [error,          setError]          = useState<string | null>(null)
  const [success,        setSuccess]        = useState<string | null>(null)
  const [moreOpen,       setMoreOpen]       = useState(false)
  const [confirmDelete,  setConfirmDelete]  = useState(false)

  const handleTitleChange = (val: string) => {
    setTitle(val)
    if (!slugEditing) setSlug(slugify(val))
  }

  const handleCoverFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    setUploadingCover(true)
    setError(null)
    try {
      const blob = await compressToBlob(file)
      const url  = await uploadCover(blob, slug || slugify(title))
      setCoverImageUrl(url)
    } catch (err) {
      console.error(err)
      setError('Could not upload that photo. Try a different file.')
    }
    setUploadingCover(false)
    e.target.value = ''
  }

  const save = (intent: 'draft' | 'publish') => {
    setError(null)
    setSuccess(null)
    startTransition(async () => {
      const result = await savePost({
        id: post?.id,
        title,
        slug,
        metaDescription,
        seoTitle,
        faqJsonld,
        coverImageUrl,
        coverAlt,
        body,
        publishedAt: publishedAt ? new Date(publishedAt).toISOString() : null,
        intent,
      })
      if (!result.ok) { setError(result.error); return }
      const keptLive = status === 'published' && intent === 'draft'
      setSlug(result.slug)
      if (intent === 'publish') setStatus('published')
      setSuccess(intent === 'publish' ? 'Published.' : keptLive ? 'Changes saved.' : 'Saved as draft.')
      if (mode === 'new') router.replace(`/admin/blog/edit/${result.id}`)
    })
  }

  const takeOffline = () => {
    if (!post) return
    setMoreOpen(false)
    setError(null)
    setSuccess(null)
    startTransition(async () => {
      const result = await unpublishPost(post.id)
      if (!result.ok) { setError(result.error); return }
      setStatus('draft')
      setSuccess('Taken offline. It is now a draft.')
    })
  }

  const confirmAndDelete = () => {
    if (!post) return
    startTransition(async () => {
      const result = await deletePost(post.id)
      if (!result.ok) { setError(result.error ?? 'Could not delete this post.'); setConfirmDelete(false); return }
      router.push('/admin/blog')
    })
  }

  const saveButtons = status === 'published' ? (
    <button
      onClick={() => save('draft')} disabled={isPending}
      style={{
        display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 6,
        padding: '0.6rem 1rem', borderRadius: '0.5rem', minHeight: 44, flex: 1,
        fontSize: '0.85rem', fontWeight: 600,
        background: GOLD, border: 'none', color: '#fff',
        opacity: isPending ? 0.6 : 1, cursor: isPending ? 'not-allowed' : 'pointer',
      }}
    >
      {isPending ? <Loader2 size={15} className="animate-spin" /> : <Save size={15} aria-hidden="true" />}
      Save changes
    </button>
  ) : (
    <>
      <button
        onClick={() => save('draft')} disabled={isPending}
        style={{
          display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 6,
          padding: '0.6rem 1rem', borderRadius: '0.5rem', minHeight: 44, flex: 1,
          fontSize: '0.85rem', fontWeight: 600,
          border: '1px solid #e8e3d8', background: '#f5f3ef', color: '#1a1814',
          opacity: isPending ? 0.6 : 1, cursor: isPending ? 'not-allowed' : 'pointer',
        }}
      >
        {isPending ? <Loader2 size={15} className="animate-spin" /> : <Save size={15} aria-hidden="true" />}
        Save as draft
      </button>
      <button
        onClick={() => save('publish')} disabled={isPending}
        style={{
          display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 6,
          padding: '0.6rem 1rem', borderRadius: '0.5rem', minHeight: 44, flex: 1,
          fontSize: '0.85rem', fontWeight: 600,
          background: GOLD, border: 'none', color: '#fff',
          opacity: isPending ? 0.6 : 1, cursor: isPending ? 'not-allowed' : 'pointer',
        }}
      >
        {isPending ? <Loader2 size={15} className="animate-spin" /> : <Send size={15} aria-hidden="true" />}
        Publish now
      </button>
    </>
  )

  return (
    <div className="editor-page" style={{ minHeight: '100vh', background: '#f7f6f2' }}>

      <header style={{
        position: 'sticky', top: 0, zIndex: 40,
        background: 'rgba(255,255,255,0.92)', backdropFilter: 'blur(12px)',
        borderBottom: '1px solid #e8e3d8',
        padding: '0 1rem', height: 56,
        display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.5rem',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.625rem', minWidth: 0, flex: 1 }}>
          <Link href="/admin/blog" aria-label="Back to posts" style={{
            width: 36, height: 36, borderRadius: '50%', flexShrink: 0,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            border: '1px solid #e8e3d8', color: '#7a7264', textDecoration: 'none', background: '#fff',
          }}>
            <ArrowLeft size={14} aria-hidden="true" />
          </Link>
          <span style={{ fontSize: '0.9rem', fontWeight: 600, color: '#1a1814' }}>
            {mode === 'new' ? 'New post' : status === 'published' ? 'Live post' : 'Draft'}
          </span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexShrink: 0, position: 'relative' }}>
          <div className="editor-desktop-actions" style={{ display: 'none', gap: '0.5rem' }}>
            {saveButtons}
          </div>

          {mode === 'edit' && (
            <button
              onClick={() => setMoreOpen((v) => !v)}
              style={{
                width: 40, height: 40, borderRadius: '0.5rem', flexShrink: 0,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                border: '1px solid #e8e3d8', background: '#fafaf9', color: '#7a7264', cursor: 'pointer',
              }}
              aria-label="More actions"
            >
              <MoreHorizontal size={16} aria-hidden="true" />
            </button>
          )}

          {moreOpen && (
            <>
              <div onClick={() => setMoreOpen(false)} style={{ position: 'fixed', inset: 0, zIndex: 45 }} aria-hidden="true" />
              <div style={{
                position: 'absolute', top: 48, right: 0, zIndex: 46, minWidth: 190,
                background: '#fff', border: '1px solid #e8e3d8', borderRadius: '0.6rem',
                boxShadow: '0 8px 24px rgba(0,0,0,0.12)', overflow: 'hidden',
              }}>
                {status === 'published' && (
                  <button
                    onClick={takeOffline}
                    style={{
                      width: '100%', display: 'flex', alignItems: 'center', gap: 8,
                      padding: '0.75rem 1rem', minHeight: 44, background: 'none', border: 'none',
                      color: '#1a1814', fontSize: '0.82rem', cursor: 'pointer', textAlign: 'left',
                    }}
                  >
                    <EyeOff size={14} aria-hidden="true" /> Take offline
                  </button>
                )}
                <button
                  onClick={() => { setMoreOpen(false); setConfirmDelete(true) }}
                  style={{
                    width: '100%', display: 'flex', alignItems: 'center', gap: 8,
                    padding: '0.75rem 1rem', minHeight: 44, background: 'none', border: 'none',
                    borderTop: status === 'published' ? '1px solid #f0ece4' : 'none',
                    color: '#dc2626', fontSize: '0.82rem', cursor: 'pointer', textAlign: 'left',
                  }}
                >
                  <Trash2 size={14} aria-hidden="true" /> Delete post
                </button>
              </div>
            </>
          )}
        </div>
      </header>

      {confirmDelete && (
        <div style={{ position: 'fixed', inset: 0, zIndex: 70, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1rem', background: 'rgba(0,0,0,0.35)' }}>
          <div style={{ background: '#fff', borderRadius: '0.75rem', padding: '1.5rem', maxWidth: 360, width: '100%' }}>
            <p style={{ fontSize: '0.95rem', fontWeight: 600, color: '#1a1814', marginBottom: '0.5rem' }}>Delete this post?</p>
            <p style={{ fontSize: '0.85rem', color: '#7a7264', marginBottom: '1.25rem' }}>This can&apos;t be undone.</p>
            <div style={{ display: 'flex', gap: '0.75rem' }}>
              <button onClick={() => setConfirmDelete(false)} style={{ flex: 1, minHeight: 44, padding: '0.6rem', borderRadius: '0.5rem', border: '1px solid #e8e3d8', background: '#fff', color: '#1a1814', fontSize: '0.85rem', fontWeight: 600, cursor: 'pointer' }}>
                Cancel
              </button>
              <button onClick={confirmAndDelete} disabled={isPending} style={{ flex: 1, minHeight: 44, padding: '0.6rem', borderRadius: '0.5rem', border: 'none', background: '#dc2626', color: '#fff', fontSize: '0.85rem', fontWeight: 600, cursor: 'pointer', opacity: isPending ? 0.6 : 1 }}>
                {isPending ? 'Deleting…' : 'Delete'}
              </button>
            </div>
          </div>
        </div>
      )}

      <main style={{ maxWidth: 720, margin: '0 auto', padding: '1.25rem 1rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>

        {error && (
          <div style={{ padding: '0.75rem 1rem', borderRadius: '0.5rem', background: '#fef2f2', border: '1px solid #fca5a5', color: '#dc2626', fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            {error}
            <button onClick={() => setError(null)} style={{ marginLeft: 'auto', background: 'none', border: 'none', color: '#dc2626', cursor: 'pointer' }} aria-label="Dismiss"><X size={14} /></button>
          </div>
        )}
        {success && (
          <div style={{ padding: '0.75rem 1rem', borderRadius: '0.5rem', background: '#f0fdf4', border: '1px solid #86efac', color: '#16a34a', fontSize: '0.85rem' }}>
            {success}
          </div>
        )}

        <div style={card}>
          <label style={labelSt} htmlFor="post-title">Title</label>
          <input id="post-title" value={title} onChange={(e) => handleTitleChange(e.target.value)} placeholder="Your post title" style={inpSt} />

          <div style={{ marginTop: '0.75rem', paddingTop: '0.75rem', borderTop: '1px solid #f0ece4' }}>
            <label style={labelSt}>Web address</label>
            {slugEditing ? (
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', flexWrap: 'wrap' }}>
                <span style={{ fontSize: '0.78rem', color: '#b8b0a0' }}>smartautouae.ae/blog/</span>
                <input
                  value={slug} onChange={(e) => setSlug(slugify(e.target.value))}
                  style={{ ...inpSt, flex: 1, minWidth: 140 }}
                />
                <button onClick={() => setSlugEditing(false)} style={{ fontSize: '0.78rem', color: GOLD, background: 'none', border: 'none', cursor: 'pointer', fontWeight: 600 }}>Done</button>
              </div>
            ) : (
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', flexWrap: 'wrap' }}>
                <span style={{ fontSize: '0.78rem', color: '#7a7264', fontFamily: 'monospace', overflowWrap: 'break-word' }}>
                  smartautouae.ae/blog/
                  {slug
                    ? slug.split('-').flatMap((part, i) =>
                        i === 0 ? [part] : [`-`, <wbr key={`wbr-${i}`} />, part]
                      )
                    : '…'}
                </span>
                <button onClick={() => setSlugEditing(true)} style={{ fontSize: '0.78rem', color: GOLD, background: 'none', border: 'none', cursor: 'pointer', fontWeight: 600 }}>
                  change
                </button>
              </div>
            )}
          </div>
        </div>

        <div style={card}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '0.4rem' }}>
            <label style={{ ...labelSt, marginBottom: 0 }} htmlFor="post-meta">Short description for Google</label>
            <CharHint value={metaDescription} aimLow={120} aimHigh={155} max={320} />
          </div>
          <textarea
            id="post-meta" value={metaDescription} onChange={(e) => setMetaDescription(e.target.value)}
            rows={3} placeholder="What this post is about, in one or two sentences…"
            style={{ ...inpSt, resize: 'none' }}
          />
        </div>

        <div style={card}>
          <label style={labelSt} htmlFor="post-seo-title">Google title (optional)</label>
          <input
            id="post-seo-title" value={seoTitle} onChange={(e) => setSeoTitle(e.target.value)}
            placeholder="Leave empty to use the post title" style={inpSt}
          />
          <p style={{ fontSize: '0.75rem', color: '#b8b0a0', marginTop: '0.4rem' }}>
            Leave empty to use the post title.
          </p>
        </div>

        <div style={card}>
          <label style={labelSt} htmlFor="post-faq-jsonld">FAQ schema (optional, JSON-LD)</label>
          <textarea
            id="post-faq-jsonld" value={faqJsonld} onChange={(e) => setFaqJsonld(e.target.value)}
            rows={6} placeholder='{"@context": "https://schema.org", "@type": "FAQPage", ...}'
            style={{ ...inpSt, resize: 'vertical', fontFamily: 'monospace', fontSize: '0.8rem' }}
          />
          <p style={{ fontSize: '0.75rem', color: '#b8b0a0', marginTop: '0.4rem' }}>
            Paste the FAQ JSON-LD. Leave empty if the post has no FAQ schema.
          </p>
        </div>

        <div style={card}>
          <label style={labelSt}>Cover photo</label>
          <label style={{
            display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
            padding: '0.65rem 1rem', borderRadius: '0.5rem', minHeight: 44,
            cursor: uploadingCover ? 'not-allowed' : 'pointer',
            border: '1px dashed #e8e3d8', color: '#7a7264', fontSize: '0.82rem',
            opacity: uploadingCover ? 0.6 : 1,
          }}>
            {uploadingCover ? <Loader2 size={15} className="animate-spin" /> : <ImageIcon size={15} aria-hidden="true" />}
            {uploadingCover ? 'Uploading…' : coverImageUrl ? 'Change photo' : 'Upload photo'}
            <input type="file" accept="image/*" style={{ display: 'none' }} disabled={uploadingCover} onChange={handleCoverFile} />
          </label>

          {coverImageUrl && (
            <div style={{ marginTop: '0.75rem', position: 'relative' }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={coverImageUrl} alt={coverAlt}
                style={{ width: '100%', aspectRatio: '16/9', objectFit: 'cover', borderRadius: '0.5rem', border: '1px solid #e8e3d8' }}
              />
              <button onClick={() => setCoverImageUrl('')} style={{
                position: 'absolute', top: 8, right: 8, background: '#fff', border: '1px solid #e8e3d8',
                borderRadius: '50%', width: 30, height: 30, display: 'flex', alignItems: 'center',
                justifyContent: 'center', cursor: 'pointer', color: '#dc2626',
              }} aria-label="Remove cover photo">
                <Trash2 size={13} aria-hidden="true" />
              </button>
            </div>
          )}

          <div style={{ marginTop: '0.75rem' }}>
            <label style={labelSt} htmlFor="cover-alt">Describe the photo</label>
            <input id="cover-alt" value={coverAlt} onChange={(e) => setCoverAlt(e.target.value)} placeholder="e.g. Black car with ceramic coating in Dubai" style={inpSt} />
          </div>
        </div>

        <div style={card}>
          <label style={labelSt}>Post text</label>
          <RichEditor value={body} onChange={setBody} />
        </div>

        <div style={card}>
          <label style={labelSt} htmlFor="post-date">Publish date</label>
          <input id="post-date" type="date" value={publishedAt} onChange={(e) => setPublishedAt(e.target.value)} style={{ ...inpSt, maxWidth: 220 }} />
          <p style={{ fontSize: '0.75rem', color: '#b8b0a0', marginTop: '0.4rem' }}>Defaults to today when you publish.</p>
        </div>

      </main>

      <div className="editor-mobile-bar" style={{
        display: 'flex', gap: '0.6rem',
        position: 'fixed', bottom: 0, left: 0, right: 0, zIndex: 50,
        padding: '0.6rem 1rem calc(0.6rem + env(safe-area-inset-bottom))',
        background: 'rgba(255,255,255,0.97)', backdropFilter: 'blur(12px)',
        borderTop: '1px solid #e8e3d8',
      }}>
        {saveButtons}
      </div>

      <style>{`
        .editor-page { padding-bottom: 96px; }
        @media (min-width: 769px) {
          .editor-page            { padding-bottom: 0; }
          .editor-mobile-bar     { display: none !important; }
          .editor-desktop-actions { display: flex !important; }
        }
      `}</style>
    </div>
  )
}
