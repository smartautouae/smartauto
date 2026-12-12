import type { Metadata } from 'next'
import { getSeoForRoute } from './seo'

const SITE_URL       = 'https://www.smartautouae.ae'  
const SITE_NAME      = 'Smart Auto UAE'
const DEFAULT_OG_IMAGE = '/og-image.jpg'

export async function buildMetadata(
  route: string,
  fallback?: Partial<Metadata>
): Promise<Metadata> {
  const seo = await getSeoForRoute(route)

  const title       = seo?.title       ?? fallback?.title as string       ?? SITE_NAME
  const description = seo?.description ?? fallback?.description as string ?? ''
  const canonical   = seo?.canonical   ?? `${SITE_URL}${route}`
  const ogImage     = seo?.og_image    ?? DEFAULT_OG_IMAGE
  const robots      = seo?.robots      ?? 'index, follow'

  return {
    title,
    description,
    keywords:   seo?.keywords ?? undefined,
    robots,
    alternates: { canonical },
    openGraph: {
      title:       seo?.og_title       ?? title,
      description: seo?.og_description ?? description,
      images:      [{ url: ogImage.startsWith('http') ? ogImage : `${SITE_URL}${ogImage}`, width: 1200, height: 630 }],
      type:        (seo?.og_type ?? 'website') as 'website' | 'article',
      siteName:    SITE_NAME,
      url:         canonical,
    },
    twitter: {
      card:        (seo?.twitter_card ?? 'summary_large_image') as 'summary_large_image' | 'summary',
      title:       seo?.twitter_title       ?? title,
      description: seo?.twitter_description ?? description,
      images:      [seo?.twitter_image ?? ogImage],
    },
  }
}

