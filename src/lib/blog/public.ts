import 'server-only'
import { createClient } from '@supabase/supabase-js'
import type { Post } from './types'

// Plain anon client, no cookies - safe to call from static/ISR pages.
function publicClient() {
  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  )
}

export async function getPublishedPosts(): Promise<Post[]> {
  const { data, error } = await publicClient()
    .from('posts')
    .select('*')
    .eq('status', 'published')
    .order('published_at', { ascending: false })

  if (error) {
    console.error('getPublishedPosts:', error.message)
    return []
  }
  return data ?? []
}

export async function getPublishedPostBySlug(slug: string): Promise<Post | null> {
  const { data, error } = await publicClient()
    .from('posts')
    .select('*')
    .eq('slug', slug)
    .eq('status', 'published')
    .maybeSingle()

  if (error) {
    console.error('getPublishedPostBySlug:', error.message)
    return null
  }
  return data ?? null
}

export async function getAllPublishedSlugs(): Promise<string[]> {
  const { data, error } = await publicClient()
    .from('posts')
    .select('slug')
    .eq('status', 'published')

  if (error) {
    console.error('getAllPublishedSlugs:', error.message)
    return []
  }
  return (data ?? []).map((p) => p.slug)
}
