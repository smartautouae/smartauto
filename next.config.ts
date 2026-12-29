// next.config.ts
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactCompiler: true,

  // Force blocking metadata so <title>, canonical, description, robots, og and
  // twitter tags always render inside <head> in the initial HTML — including on
  // our `force-dynamic` pages (/ and /services/*). Next.js 15.2+ otherwise
  // "streams" metadata (appended late in <body>) for dynamic responses unless
  // the UA matches `htmlLimitedBots`. The default list excludes Googlebot, so
  // crawlers and browsers were receiving metadata outside <head>. Matching every
  // UA (/.*/) treats all requests as html-limited, making metadata blocking for
  // all visitors. Only consumer is shouldServeStreamingMetadata(); no other
  // behaviour changes.
  htmlLimitedBots: /.*/,

  // Disables Next's automatic trailing-slash redirect so the legacy
  // old-404 paths handled in middleware.ts get exactly one redirect hop
  // (config redirects run before middleware on Vercel, so leaving the
  // automatic redirect on would strip the slash first, then middleware
  // would redirect again). The "Trailing slash normalisation" rule below
  // restores equivalent behaviour for every other path.
  skipTrailingSlashRedirect: true,

  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "smunvlziaxppavmrhtcl.supabase.co",
        pathname: "/storage/v1/object/public/**",
      },
    ],
  },

  async redirects() {
    return [
      // ── Trailing slash normalisation ──────────────────────────────────
      // Equivalent to Next's built-in (now disabled) /:path+/ -> /:path+,
      // placed first to match its former priority, but excludes the legacy
      // old-404 paths (with or without trailing slash) so those fall
      // through untouched to the exact-match redirect in middleware.ts.
      {
        source:
          "/:path((?!product-category/car-detailing/$|product-tag/car-detailing/$|surface-protective-film-for-marble-granite-quartz-stone-countertop-surface-protection-film/$).+)/",
        destination: "/:path",
        permanent: true,
      },

      // ── Old WordPress service slugs ───────────────────────────────────
      {
        source: "/car-window-tinting-dubai",
        destination: "/services/car-window-tinting-dubai-sharjah",
        permanent: true,
      },
      {
        source: "/car-window-tinting-dubai/",
        destination: "/services/car-window-tinting-dubai-sharjah",
        permanent: true,
      },
      {
        source: "/villa-window-tinting",
        destination: "/services/villa-window-tinting-dubai-sharjah",
        permanent: true,
      },
      {
        source: "/villa-window-tinting/",
        destination: "/services/villa-window-tinting-dubai-sharjah",
        permanent: true,
      },
      {
        source: "/commercial",
        destination: "/services/commercial-window-tinting-dubai-sharjah",
        permanent: true,
      },
      {
        source: "/paint-protection-films",
        destination: "/services/paint-protection-film-dubai-sharjah",
        permanent: true,
      },
      {
        source: "/nano-ceramic-coating",
        destination: "/services/nano-ceramic-coating-dubai-sharjah",
        permanent: true,
      },
      {
        source: "/car-detailing",
        destination: "/services/car-detailing-polishing-dubai-sharjah",
        permanent: true,
      },
      {
        source: "/car-wrapping",
        destination: "/services/car-wrapping-dubai-sharjah",
        permanent: true,
      },
      {
        source: "/switchable-smart-film",
        destination: "/services/switchable-smart-glass-film-dubai-sharjah",
        permanent: true,
      },
      {
        source: "/stone-protection-film",
        destination: "/services/surface-protection-film-dubai-sharjah",
        permanent: true,
      },

      // ── Old WordPress page slugs ──────────────────────────────────────
      { source: "/home",        destination: "/",             permanent: true },
      { source: "/about",       destination: "/why-us",       permanent: true },
      { source: "/about-us",    destination: "/why-us",       permanent: true },
      { source: "/our-branches",destination: "/branches",     permanent: true },
      { source: "/our-gallery", destination: "/gallery",      permanent: true },
      { source: "/reviews",     destination: "/testimonials", permanent: true },
      { source: "/get-in-touch",destination: "/contact",      permanent: true },
    ];
  },
};

export default nextConfig;
