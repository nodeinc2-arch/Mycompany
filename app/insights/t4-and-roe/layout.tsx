import type { Metadata } from "next"

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://www.node2.io"

const title = "T4s and the Record of Employment (ROE), Demystified"
const description =
  "What goes on a T4, when T4 slips are due, when a Record of Employment (ROE) must be issued, the insurable-hours and reason-code rules, and the mistakes Canadian employers make most."
const path = "/insights/t4-and-roe"

export async function generateMetadata(): Promise<Metadata> {
  return {
    title,
    description,
    keywords: [
      "T4 slip",
      "Record of Employment",
      "ROE",
      "T4 deadline",
      "ROE deadline",
      "T4 boxes explained",
      "insurable hours",
      "Canadian payroll year-end",
    ],
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: path,
      type: "article",
      siteName: "Node2",
      images: [{ url: "/og.png", width: 1200, height: 630, alt: title }],
    },
    twitter: { card: "summary_large_image", title, description, images: ["/og.png"] },
  }
}

export default function Layout({ children }: { children: React.ReactNode }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: title,
    description,
    inLanguage: "en-CA",
    about: ["Canadian Payroll", "T4", "Record of Employment"],
    author: { "@type": "Organization", name: "Node2", url: SITE_URL },
    publisher: {
      "@type": "Organization",
      name: "Node2",
      logo: { "@type": "ImageObject", url: `${SITE_URL}/logo-for-dark-bg.jpg` },
    },
    mainEntityOfPage: `${SITE_URL}${path}`,
  }
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      {children}
    </>
  )
}
