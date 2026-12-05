import type { Metadata } from "next"

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://www.node2.io"

const title = "CPP, CPP2 and EI in 2026: What Employers Deduct"
const description =
  "A plain-language guide to Canada's federal payroll deductions — CPP, the second-tier CPP2, and EI — how the ceilings, rates and employer shares work, and why they must be verified each year."
const path = "/insights/cpp-ei-2026"

export async function generateMetadata(): Promise<Metadata> {
  return {
    title,
    description,
    keywords: [
      "CPP 2026",
      "CPP2",
      "EI premiums 2026",
      "CPP ceiling YMPE",
      "employer payroll deductions Canada",
      "CPP2 second ceiling",
      "EI maximum insurable earnings",
      "Canadian payroll deductions",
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
    about: ["Canadian Payroll", "CPP", "CPP2", "Employment Insurance"],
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
