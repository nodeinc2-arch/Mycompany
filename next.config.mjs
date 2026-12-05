/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    unoptimized: true,
  },
  // `postgres` (the Canada/Supabase durable-store driver) pulls in Node builtins
  // (tls/net/diagnostics_channel/…). Keep it external and server-only so it's
  // never bundled. The durable store is also isolated behind db.ts, and the pure
  // types/data used by client components live in DB-free modules
  // (auth/tenant-data, audit-types, compliance/verify-core), so `postgres` never
  // enters a client bundle.
  serverExternalPackages: ["postgres"],
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          // Force HTTPS in browsers for 2 years, incl. subdomains; preload-eligible.
          {
            key: "Strict-Transport-Security",
            value: "max-age=63072000; includeSubDomains; preload",
          },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
          // Content-Security-Policy. Allow-lists only the third parties the
          // site actually loads (Google Fonts, Tag Manager, Cloudflare
          // Insights) plus Stripe (for the upcoming billing connect) and
          // frames them tightly; everything else is same-origin. 'unsafe-inline'
          // is required for Next's inline hydration/style; script sources are
          // still pinned to the named hosts, so this is a real network
          // boundary, not an open policy.
          {
            key: "Content-Security-Policy",
            value: [
              "default-src 'self'",
              "script-src 'self' 'unsafe-inline' https://www.googletagmanager.com https://static.cloudflareinsights.com https://js.stripe.com",
              "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
              "font-src 'self' https://fonts.gstatic.com data:",
              "img-src 'self' data: https: blob:",
              "connect-src 'self' https://www.googletagmanager.com https://static.cloudflareinsights.com https://api.stripe.com https://api.hsforms.com",
              "frame-src https://js.stripe.com https://hooks.stripe.com",
              "base-uri 'self'",
              "form-action 'self'",
              "frame-ancestors 'self'",
              "object-src 'none'",
              "upgrade-insecure-requests",
            ].join("; "),
          },
        ],
      },
    ]
  },
}

export default nextConfig
