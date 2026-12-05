import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { ArrowLeft, ArrowRight, Users } from "lucide-react"
import Link from "next/link"
import type { Metadata } from "next"
import { USE_CASES } from "@/lib/use-cases"
import { BreadcrumbJsonLd } from "@/components/json-ld"

export const metadata: Metadata = {
  title: "Payroll built for your team — small business, restaurants & more | Node2",
  description:
    "AI-native Canadian payroll for the way your team actually works — small businesses, restaurants, nonprofits, startups and accountants. Private by default, audited every run.",
  alternates: { canonical: "/payroll-for" },
  openGraph: {
    title: "Payroll built for your team | Node2",
    description: "AI-native Canadian payroll for small business, restaurants, nonprofits, startups and accountants.",
    url: "/payroll-for",
    type: "website",
  },
}

export default function UseCaseHubPage() {
  return (
    <div className="min-h-screen">
      <Header />
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Payroll for", path: "/payroll-for" },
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
            <p className="text-sm font-medium text-accent uppercase tracking-widest mb-4">Payroll for your team</p>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-medium tracking-tight text-foreground mb-6 leading-[1.05]">
              Payroll for <em className="font-serif italic font-normal">the way you work</em>.
            </h1>
            <p className="text-lg sm:text-xl text-muted-foreground leading-relaxed max-w-3xl">
              Different teams feel payroll pain differently. See how Node2 Payroll fits yours — audited every run, private
              on your own infrastructure.
            </p>
          </div>
        </section>

        <section className="pb-20 px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto grid sm:grid-cols-2 gap-5">
            {USE_CASES.map((u) => (
              <Link
                key={u.slug}
                href={`/payroll-for/${u.slug}`}
                className="group rounded-2xl border border-border/50 bg-card p-6 hover:border-accent/40 transition-colors"
              >
                <div className="w-11 h-11 rounded-full bg-accent/15 flex items-center justify-center mb-4">
                  <Users className="h-5 w-5 text-accent" />
                </div>
                <h2 className="text-lg font-medium text-foreground mb-1 group-hover:text-accent transition-colors capitalize">
                  {u.audience}
                </h2>
                <p className="text-sm text-muted-foreground leading-relaxed">{u.summary}</p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-sm text-accent font-medium">
                  View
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
