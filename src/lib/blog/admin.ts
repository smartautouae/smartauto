'use server'

import { revalidatePath } from 'next/cache'
import { createClient } from '@/lib/supabase/server'
import { sanitizePostBody } from './sanitize'
import type { Post } from './types'

const DENIED = 'You need to sign in as an admin to do that.'

async function requireAdmin() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return null

  const { data: isAdmin, error } = await supabase.rpc('is_blog_admin')
  if (error || !isAdmin) return null

  return supabase
}

function slugify(str: string): string {
  return str
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_-]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

function friendlyDbError(error: { code?: string; message: string }): string {
  if (error.code === '23505') {
    return 'That web address is already used by another post. Try a different one.'
  }
  return error.message
}

async function revalidateBlogPaths(oldSlug: string | null, newSlug: string | null) {
  revalidatePath('/blog')
  revalidatePath('/sitemap.xml')
  if (oldSlug) revalidatePath(`/blog/${oldSlug}`)
  if (newSlug && newSlug !== oldSlug) revalidatePath(`/blog/${newSlug}`)
}

export type AdminDashboardSummary = {
  totalPosts: number
  publishedCount: number
  recentPosts: Pick<Post, 'id' | 'title' | 'slug' | 'status' | 'updated_at'>[]
}

export async function getAdminPosts(): Promise<Post[]> {
  const supabase = await requireAdmin()
  if (!supabase) return []

  const { data, error } = await supabase
    .from('posts')
    .select('*')
    .order('updated_at', { ascending: false })

  if (error) {
    console.error('getAdminPosts:', error.message)
    return []
  }
  return data ?? []
}

export async function getAdminDashboardSummary(): Promise<AdminDashboardSummary> {
  const supabase = await requireAdmin()
  if (!supabase) return { totalPosts: 0, publishedCount: 0, recentPosts: [] }

  const { data, error } = await supabase
    .from('posts')
    .select('id, title, slug, status, updated_at')
    .order('updated_at', { ascending: false })

  if (error) {
    console.error('getAdminDashboardSummary:', error.message)
    return { totalPosts: 0, publishedCount: 0, recentPosts: [] }
  }

  const posts = data ?? []
  return {
    totalPosts: posts.length,
    publishedCount: posts.filter((p) => p.status === 'published').length,
    recentPosts: posts.slice(0, 5),
  }
}

export async function getAdminPostById(id: string): Promise<Post | null> {
  const supabase = await requireAdmin()
  if (!supabase) return null

  const { data, error } = await supabase
    .from('posts')
    .select('*')
    .eq('id', id)
    .maybeSingle()

  if (error) {
    console.error('getAdminPostById:', error.message)
    return null
  }
  return data
}

export type SavePostInput = {
  id?: string
  title: string
  slug: string
  metaDescription: string
  seoTitle: string
  faqJsonld: string
  coverImageUrl: string
  coverAlt: string
  body: string
  publishedAt?: string | null
  intent: 'draft' | 'publish'
}

export type SaveResult =
  | { ok: true; id: string; slug: string }
  | { ok: false; error: string }

export async function savePost(input: SavePostInput): Promise<SaveResult> {
  const supabase = await requireAdmin()
  if (!supabase) return { ok: false, error: DENIED }

  const title = input.title.trim()
  if (!title) return { ok: false, error: 'Add a title before saving.' }
  if (title.length > 200) return { ok: false, error: 'Title is too long. Keep it under 200 letters.' }

  const slug = slugify(input.slug || title)
  if (!slug || !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug)) {
    return { ok: false, error: 'Web address can only have lowercase letters, numbers and hyphens.' }
  }
  if (slug.length > 120) return { ok: false, error: 'Web address is too long.' }

  const metaDescription = input.metaDescription.trim()
  if (metaDescription.length > 320) {
    return { ok: false, error: 'Short description is too long. Keep it under 320 letters.' }
  }

  const coverAlt = input.coverAlt.trim()
  if (coverAlt.length > 300) {
    return { ok: false, error: 'Photo description is too long. Keep it under 300 letters.' }
  }

  const seoTitle = input.seoTitle.trim()
  if (seoTitle.length > 200) {
    return { ok: false, error: 'Google title is too long. Keep it under 200 letters.' }
  }

  const faqJsonld = input.faqJsonld.trim()
  if (faqJsonld.length > 20000) {
    return { ok: false, error: 'FAQ schema is too long. Keep it under 20000 letters.' }
  }
  if (faqJsonld) {
    try {
      JSON.parse(faqJsonld)
    } catch {
      return { ok: false, error: 'FAQ schema is not valid JSON.' }
    }
  }

  let id = input.id
  let existing: { slug: string; status: string; published_at: string | null } | null = null
  if (id) {
    const { data } = await supabase.from('posts').select('slug, status, published_at').eq('id', id).maybeSingle()
    existing = data ?? null
  }
  const oldSlug = existing?.slug ?? null

  // Saving a live post as "draft" (i.e. without hitting Publish) must not take it offline.
  const keepLive = existing?.status === 'published' && input.intent === 'draft'
  const status = keepLive ? 'published' : (input.intent === 'publish' ? 'published' : 'draft')

  if (status === 'published') {
    if (!metaDescription) return { ok: false, error: 'Add a short description before publishing.' }
    if (!input.coverImageUrl) return { ok: false, error: 'Add a cover photo before publishing.' }
    if (!coverAlt) return { ok: false, error: 'Describe the cover photo before publishing.' }
    const plainBody = input.body.replace(/<[^>]*>/g, '').trim()
    if (!plainBody) return { ok: false, error: 'Add some post text before publishing.' }
  }

  const body = sanitizePostBody(input.body || '')
  const publishedAt = status === 'published'
    ? (keepLive ? existing!.published_at : (input.publishedAt || new Date().toISOString()))
    : null

  const payload = {
    title,
    slug,
    meta_description: metaDescription || null,
    seo_title: seoTitle || null,
    faq_jsonld: faqJsonld || null,
    cover_image_url: input.coverImageUrl || null,
    cover_alt: coverAlt || null,
    body,
    status,
    published_at: publishedAt,
  }

  if (id) {
    const { error } = await supabase.from('posts').update(payload).eq('id', id)
    if (error) return { ok: false, error: friendlyDbError(error) }
  } else {
    const { data, error } = await supabase.from('posts').insert(payload).select('id').single()
    if (error) return { ok: false, error: friendlyDbError(error) }
    id = data.id
  }

  await revalidateBlogPaths(oldSlug, slug)
  revalidatePath('/admin/blog')

  return { ok: true, id: id!, slug }
}

export async function unpublishPost(id: string): Promise<SaveResult> {
  const supabase = await requireAdmin()
  if (!supabase) return { ok: false, error: DENIED }

  const { data, error } = await supabase
    .from('posts')
    .update({ status: 'draft' })
    .eq('id', id)
    .select('slug')
    .single()

  if (error) return { ok: false, error: error.message }

  await revalidateBlogPaths(data.slug, data.slug)
  revalidatePath('/admin/blog')

  return { ok: true, id, slug: data.slug }
}

export async function deletePost(id: string): Promise<{ ok: boolean; error?: string }> {
  const supabase = await requireAdmin()
  if (!supabase) return { ok: false, error: DENIED }

  const { data: existing } = await supabase.from('posts').select('slug').eq('id', id).maybeSingle()

  const { error } = await supabase.from('posts').delete().eq('id', id)
  if (error) return { ok: false, error: error.message }

  if (existing?.slug) await revalidateBlogPaths(existing.slug, null)
  revalidatePath('/admin/blog')

  return { ok: true }
}
