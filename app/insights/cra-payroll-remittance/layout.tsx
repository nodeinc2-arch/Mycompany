import type { Metadata } from "next"

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://www.node2.io"

const title = "CRA Payroll Remittances & the PD7A, Explained"
const description =
  "What Canadian employers owe the CRA each period — income tax, CPP, CPP2 and EI — how the PD7A statement works, remitter types, and the deadlines that trigger penalties."
const path = "/insights/cra-payroll-remittance"

export async function generateMetadata(): Promise<Metadata> {
  return {
    title,
    description,
    keywords: [
      "CRA payroll remittance",
      "PD7A",
      "source deductions",
      "remitter types",
      "payroll remittance deadlines",
      "CPP EI income tax remittance",
      "Canadian payroll",
      "payroll remittance penalties",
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
    about: ["Canadian Payroll", "CRA Remittances", "Source Deductions"],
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
