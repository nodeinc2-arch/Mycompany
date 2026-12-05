import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { ArrowLeft, ArrowRight } from "lucide-react"
import Link from "next/link"
import { notFound } from "next/navigation"
import type { Metadata } from "next"
import { COMPARISONS, getComparison } from "@/lib/comparisons"
import { BreadcrumbJsonLd, FaqJsonLd } from "@/components/json-ld"

export function generateStaticParams() {
  return COMPARISONS.map((c) => ({ competitor: c.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ competitor: string }>
}): Promise<Metadata> {
  const { competitor } = await params
  const c = getComparison(competitor)
  if (!c) return {}
  const title = `Node2 vs ${c.competitor} — Canadian payroll compared | Node2`
  const description = `${c.competitor} vs Node2 Payroll: ${c.angle}`
  const path = `/compare/${c.slug}`
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { title, description, url: path, type: "website" },
    twitter: { card: "summary_large_image", title, description },
  }
}

export default async function ComparisonPage({
  params,
}: {
  params: Promise<{ competitor: string }>
}) {
  const { competitor } = await params
  const c = getComparison(competitor)
  if (!c) notFound()

  const path = `/compare/${c.slug}`
  const faqs = [
    {
      q: `Is Node2 a replacement for ${c.competitor}?`,
      a: `Node2 Payroll takes a different approach: ${c.angle} It's in active development — see the compliance page for exactly what's in place today.`,
    },
    {
      q: `When should I choose ${c.competitor} instead?`,
      a: c.chooseCompetitor,
    },
    {
      q: `When is Node2 the better fit?`,
      a: c.chooseNode2,
    },
  ]

  return (
    <div className="min-h-screen">
      <Header />
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Compare", path: "/compare" },
          { name: `Node2 vs ${c.competitor}`, path },
        ]}
      />
      <FaqJsonLd faqs={faqs} />

      <main id="main-content">
        <section className="pt-32 pb-12 px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <Link
              href="/compare"
              className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mb-8"
            >
              <ArrowLeft className="h-4 w-4" />
              All comparisons
            </Link>
            <p className="text-sm font-medium text-accent uppercase tracking-widest mb-4">Comparison</p>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-medium tracking-tight text-foreground mb-6 leading-[1.05]">
              Node2 vs <em className="font-serif italic font-normal">{c.competitor}</em>
            </h1>
            <p className="text-lg sm:text-xl text-muted-foreground leading-relaxed max-w-3xl mb-4">{c.angle}</p>
            <p className="text-sm text-muted-foreground/80 leading-relaxed max-w-3xl">
              <strong className="font-medium text-foreground">About {c.competitor}:</strong> {c.competitorSummary}
            </p>
          </div>
        </section>

        {/* At-a-glance table */}
        <section className="pb-16 px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto overflow-x-auto">
            <table className="w-full border-collapse text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-3 pr-4 font-medium text-muted-foreground uppercase tracking-wider text-xs">
                    Aspect
                  </th>
                  <th className="text-left py-3 px-4 font-medium text-muted-foreground uppercase tracking-wider text-xs">
                    {c.competitor}
                  </th>
                  <th className="text-left py-3 pl-4 font-medium text-accent uppercase tracking-wider text-xs">Node2</th>
                </tr>
              </thead>
              <tbody>
                {c.rows.map((r) => (
                  <tr key={r.aspect} className="border-b border-border/50 align-top">
                    <td className="py-4 pr-4 font-medium text-foreground">{r.aspect}</td>
                    <td className="py-4 px-4 text-muted-foreground leading-relaxed">{r.competitor}</td>
                    <td className="py-4 pl-4 text-foreground leading-relaxed">{r.node2}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Choose which */}
        <section className="pb-16 px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto grid sm:grid-cols-2 gap-5">
            <div className="rounded-2xl border border-border/50 bg-card p-6">
              <h2 className="text-lg font-medium text-foreground mb-2">Choose {c.competitor} if…</h2>
              <p className="text-sm text-muted-foreground leading-relaxed">{c.chooseCompetitor}</p>
            </div>
            <div className="rounded-2xl border border-accent/30 bg-accent/5 p-6">
              <h2 className="text-lg font-medium text-foreground mb-2">Choose Node2 if…</h2>
              <p className="text-sm text-muted-foreground leading-relaxed">{c.chooseNode2}</p>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="pb-16 px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-2xl sm:text-3xl font-medium text-foreground mb-8">Node2 vs {c.competitor} — questions</h2>
            <div className="space-y-6">
              {faqs.map((f) => (
                <div key={f.q}>
                  <h3 className="text-lg font-medium text-foreground mb-2">{f.q}</h3>
                  <p className="text-muted-foreground leading-relaxed">{f.a}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="pb-20 px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto rounded-2xl border border-accent/20 bg-accent/5 p-6 sm:p-8">
            <h2 className="text-xl sm:text-2xl font-medium text-foreground mb-3">Not sure which fits?</h2>
            <p className="text-muted-foreground leading-relaxed mb-6">
              Tell us about your payroll setup and we&apos;ll give you an honest read on whether Node2 is right for you.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-accent text-accent-foreground px-6 py-3 text-sm font-medium hover:bg-accent/90 transition-colors"
            >
              Start a conversation
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
