// Shared structured-data (JSON-LD) helpers.
//
// Google reads JSON-LD to produce rich results — breadcrumbs, FAQ accordions,
// service/offer context. These small components render a single
// <script type="application/ld+json"> each so any page can add schema with one
// line, matching the pattern already used in app/layout.tsx.
//
// Server components (no "use client") so the script is in the initial HTML, which
// is what crawlers parse.

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://www.node2.io"

function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      // Structured data is static, trusted content we construct — safe to inline.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  )
}

/** Absolute URL for a site-relative path (schema wants absolute URLs). */
function abs(path: string): string {
  return path.startsWith("http") ? path : `${SITE_URL}${path.startsWith("/") ? "" : "/"}${path}`
}

/**
 * BreadcrumbList — tells Google the page's place in the hierarchy so it can show
 * a breadcrumb trail in results. Pass the trail from Home → current page.
 */
export function BreadcrumbJsonLd({ items }: { items: { name: string; path: string }[] }) {
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: items.map((it, i) => ({
          "@type": "ListItem",
          position: i + 1,
          name: it.name,
          item: abs(it.path),
        })),
      }}
    />
  )
}

/** FAQPage — eligible for the expandable FAQ rich result. */
export function FaqJsonLd({ faqs }: { faqs: { q: string; a: string }[] }) {
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: faqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      }}
    />
  )
}

/** Service — describes an offering, its provider and the area it serves. */
export function ServiceJsonLd({
  name,
  description,
  path,
  areaServed = "Canada",
  serviceType,
}: {
  name: string
  description: string
  path: string
  areaServed?: string
  serviceType?: string
}) {
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "Service",
        name,
        description,
        serviceType: serviceType ?? name,
        url: abs(path),
        areaServed: { "@type": "Country", name: areaServed },
        provider: {
          "@type": "Organization",
          name: "Node2",
          url: SITE_URL,
        },
      }}
    />
  )
}

/** Article — for blog/insight posts (headline, dates, author, publisher). */
export function ArticleJsonLd({
  headline,
  description,
  path,
  datePublished,
  dateModified,
  author = "Node2",
}: {
  headline: string
  description: string
  path: string
  datePublished: string
  dateModified?: string
  author?: string
}) {
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "Article",
        headline,
        description,
        url: abs(path),
        datePublished,
        dateModified: dateModified ?? datePublished,
        author: { "@type": "Organization", name: author },
        publisher: {
          "@type": "Organization",
          name: "Node2",
          url: SITE_URL,
        },
        mainEntityOfPage: { "@type": "WebPage", "@id": abs(path) },
      }}
    />
  )
}
