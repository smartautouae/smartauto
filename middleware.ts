// middleware.ts  ← must be at project root, same level as next.config.ts
import { NextRequest, NextResponse } from 'next/server'
import { createServerClient } from '@supabase/ssr'

// Old WordPress 404s: redirect straight to the clean destination, same host,
// dropping any query string, regardless of a trailing slash.
const LEGACY_REDIRECTS: Record<string, string> = {
  '/surface-protective-film-for-marble-granite-quartz-stone-countertop-surface-protection-film':
    '/services/surface-protection-film-dubai-sharjah',
  '/product-category/car-detailing': '/services/car-detailing-polishing-dubai-sharjah',
  '/product-tag/car-detailing': '/services/car-detailing-polishing-dubai-sharjah',
}

export async function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl

  const normalizedPath = pathname.length > 1 && pathname.endsWith('/') ? pathname.slice(0, -1) : pathname
  const legacyDestination = LEGACY_REDIRECTS[normalizedPath]
  if (legacyDestination) {
    return NextResponse.redirect(new URL(legacyDestination, req.nextUrl.origin), 308)
  }

  // Always set from the matched request path - never trust a client-sent x-pathname header
  const requestHeaders = new Headers(req.headers)
  requestHeaders.set('x-pathname', pathname)

  // Let /admin/login through - otherwise infinite redirect loop
  if (pathname.startsWith('/admin/login')) {
    return NextResponse.next({ request: { headers: requestHeaders } })
  }

  // Only protect /admin/*
  if (!pathname.startsWith('/admin')) {
    return NextResponse.next({ request: { headers: requestHeaders } })
  }

  // ── Check Supabase session ────────────────────────────────────────────────
  let res = NextResponse.next({ request: { headers: requestHeaders } })

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return req.cookies.getAll()
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value, options }) => {
            req.cookies.set(name, value)
            res.cookies.set(name, value, options)
          })
        },
      },
    }
  )

  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    // Not logged in → redirect to /admin/login
    const loginUrl = new URL('/admin/login', req.url)
    loginUrl.searchParams.set('redirect', pathname)
    return NextResponse.redirect(loginUrl)
  }

  const { data: isBlogAdmin, error: isBlogAdminError } = await supabase.rpc('is_blog_admin')
  if (isBlogAdminError || !isBlogAdmin) {
    const loginUrl = new URL('/admin/login', req.url)
    loginUrl.searchParams.set('redirect', pathname)
    loginUrl.searchParams.set('denied', '1')
    return NextResponse.redirect(loginUrl)
  }

  return res
}

export const config = {
  matcher: [
    /*
     * Match all paths EXCEPT:
     * - _next/static (static files)
     * - _next/image (image optimisation)
     * - favicon.ico
     * - public assets
     */
    '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico|woff2?|ttf)).*)',
  ],
}