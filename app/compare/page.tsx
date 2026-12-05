import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { ArrowLeft, ArrowRight, GitCompare } from "lucide-react"
import Link from "next/link"
import type { Metadata } from "next"
import { COMPARISONS } from "@/lib/comparisons"
import { BreadcrumbJsonLd } from "@/components/json-ld"

export const metadata: Metadata = {
  title: "Compare Node2 to other payroll providers | Node2",
  description:
    "Honest comparisons of Node2 Payroll with ADP, Dayforce, QuickBooks Payroll and Wagepoint — the trade-offs, and when each is the right fit for Canadian payroll.",
  alternates: { canonical: "/compare" },
  openGraph: {
    title: "Compare Node2 to other payroll providers | Node2",
    description: "Honest comparisons with ADP, Dayforce, QuickBooks Payroll and Wagepoint.",
    url: "/compare",
    type: "website",
  },
}

export default function CompareHubPage() {
  return (
    <div className="min-h-screen">
      <Header />
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Compare", path: "/compare" },
        ]}
      />
      <main id="main-content">
        <section className="pt-32 pb-12 px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mb-8"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Home
            </Link>
            <p className="text-sm font-medium text-accent uppercase tracking-widest mb-4">Compare</p>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-medium tracking-tight text-foreground mb-6 leading-[1.05]">
              Honest <em className="font-serif italic font-normal">comparisons</em>.
            </h1>
            <p className="text-lg sm:text-xl text-muted-foreground leading-relaxed max-w-3xl">
              Node2 isn&apos;t for everyone. These comparisons lay out the real trade-offs against established providers —
              and when each is the better choice.
            </p>
          </div>
        </section>

        <section className="pb-20 px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto grid sm:grid-cols-2 gap-5">
            {COMPARISONS.map((c) => (
              <Link
                key={c.slug}
                href={`/compare/${c.slug}`}
                className="group rounded-2xl border border-border/50 bg-card p-6 hover:border-accent/40 transition-colors"
              >
                <div className="w-11 h-11 rounded-full bg-accent/15 flex items-center justify-center mb-4">
                  <GitCompare className="h-5 w-5 text-accent" />
                </div>
                <h2 className="text-lg font-medium text-foreground mb-1 group-hover:text-accent transition-colors">
                  Node2 vs {c.competitor}
                </h2>
                <p className="text-sm text-muted-foreground leading-relaxed">{c.competitorSummary}</p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-sm text-accent font-medium">
                  Compare
                  <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-0.5 transition-transform" />
                </span>
              </Link>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
