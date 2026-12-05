import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { ArrowLeft, ArrowRight, Check, AlertCircle } from "lucide-react"
import Link from "next/link"
import { notFound } from "next/navigation"
import type { Metadata } from "next"
import { USE_CASES, getUseCase } from "@/lib/use-cases"
import { BreadcrumbJsonLd, ServiceJsonLd } from "@/components/json-ld"

export function generateStaticParams() {
  return USE_CASES.map((u) => ({ useCase: u.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ useCase: string }>
}): Promise<Metadata> {
  const { useCase } = await params
  const u = getUseCase(useCase)
  if (!u) return {}
  const title = `${u.tagline} | Node2`
  const path = `/payroll-for/${u.slug}`
  return {
    title,
    description: u.summary,
    alternates: { canonical: path },
    openGraph: { title, description: u.summary, url: path, type: "website" },
    twitter: { card: "summary_large_image", title, description: u.summary },
  }
}

export default async function UseCasePage({
  params,
}: {
  params: Promise<{ useCase: string }>
}) {
  const { useCase } = await params
  const u = getUseCase(useCase)
  if (!u) notFound()

  const path = `/payroll-for/${u.slug}`

  return (
    <div className="min-h-screen">
      <Header />
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Payroll for", path: "/payroll-for" },
          { name: u.audience, path },
        ]}
      />
      <ServiceJsonLd name={u.tagline} description={u.summary} path={path} serviceType="Payroll software" />

      <main id="main-content">
        <section className="pt-32 pb-16 px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <Link
              href="/payroll-for"
              className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mb-8"
            >
              <ArrowLeft className="h-4 w-4" />
              All use cases
            </Link>
            <p className="text-sm font-medium text-accent uppercase tracking-widest mb-4">Payroll for {u.audience}</p>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-medium tracking-tight text-foreground mb-6 leading-[1.05]">
              {u.tagline.replace(/^Payroll for /, "Payroll for ")}
            </h1>
            <p className="text-lg sm:text-xl text-muted-foreground leading-relaxed max-w-3xl">{u.summary}</p>
          </div>
        </section>

        {/* Pain points */}
        <section className="pb-16 px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-2xl sm:text-3xl font-medium text-foreground mb-8">The payroll pain for {u.audience}</h2>
            <ul className="space-y-3">
              {u.painPoints.map((pp) => (
                <li key={pp} className="flex gap-3 text-foreground">
                  <span className="w-6 h-6 rounded-full bg-amber-500/15 flex items-center justify-center shrink-0 mt-0.5">
                    <AlertCircle className="h-3.5 w-3.5 text-amber-500" />
                  </span>
                  <span className="leading-relaxed">{pp}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Benefits */}
        <section className="pb-16 px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-2xl sm:text-3xl font-medium text-foreground mb-8">How Node2 helps</h2>
            <div className="grid sm:grid-cols-3 gap-5">
              {u.benefits.map((b) => (
                <div key={b.title} className="rounded-2xl border border-border/50 bg-card p-6">
                  <div className="w-11 h-11 rounded-full bg-accent/15 flex items-center justify-center mb-4">
                    <Check className="h-5 w-5 text-accent" />
                  </div>
                  <h3 className="text-base font-medium text-foreground mb-2">{b.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{b.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="pb-20 px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto rounded-2xl border border-accent/20 bg-accent/5 p-6 sm:p-8">
            <h2 className="text-xl sm:text-2xl font-medium text-foreground mb-3">See if Node2 fits your team</h2>
            <p className="text-muted-foreground leading-relaxed mb-6">
              Tell us about your setup and we&apos;ll show you exactly how Node2 Payroll works for {u.audience}.
            </p>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-accent text-accent-foreground px-6 py-3 text-sm font-medium hover:bg-accent/90 transition-colors"
              >
                Start a conversation
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link href="/solutions/payroll">
                <span className="inline-flex items-center gap-2 text-accent font-medium hover:underline underline-offset-4">
                  How Node2 Payroll works
                  <ArrowRight className="h-4 w-4" />
                </span>
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
