import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { ArrowLeft, ArrowRight, Check, ShieldCheck } from "lucide-react"
import Link from "next/link"
import { notFound } from "next/navigation"
import type { Metadata } from "next"
import { PROVINCES, getProvince } from "@/lib/provinces"
import { BreadcrumbJsonLd, FaqJsonLd, ServiceJsonLd } from "@/components/json-ld"

// One static route per province, straight from the registry.
export function generateStaticParams() {
  return PROVINCES.map((p) => ({ province: p.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ province: string }>
}): Promise<Metadata> {
  const { province } = await params
  const p = getProvince(province)
  if (!p) return {}
  const title = `Payroll in ${p.name} — AI-native payroll & audit | Node2`
  const description = `AI-native payroll and audit built in Canada for ${p.name} (${p.code}) businesses. Reconcile your payroll providers, verify CRA tax, CPP/CPP2 and EI, and keep sensitive data private — on your own infrastructure.`
  const path = `/payroll/${p.slug}`
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { title, description, url: path, type: "website" },
    twitter: { card: "summary_large_image", title, description },
  }
}

export default async function ProvincePayrollPage({
  params,
}: {
  params: Promise<{ province: string }>
}) {
  const { province } = await params
  const p = getProvince(province)
  if (!p) notFound()

  const path = `/payroll/${p.slug}`
  const faqs = [
    {
      q: `Does Node2 Payroll support ${p.name} payroll?`,
      a: `Node2 Payroll is built in Canada and designed to handle ${p.name} (${p.code}) payroll — provincial brackets on top of federal CPP, CPP2 and EI, plus the jurisdiction's own obligations. The product is in active development; see our compliance page for exactly what's in place today.`,
    },
    {
      q: `What's specific about running payroll in ${p.name}?`,
      a: `${p.specifics.join(". ")}.`,
    },
    {
      q: `Where does my ${p.name} payroll data live?`,
      a: `The AI audit runs on your own infrastructure, so sensitive payroll data stays with you. Node2's durable store is being migrated to a Canadian region (Montreal, ca-central-1) so stored data physically lives in Canada. See the compliance page for current status.`,
    },
  ]

  return (
    <div className="min-h-screen">
      <Header />
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Payroll", path: "/payroll" },
          { name: p.name, path },
        ]}
      />
      <ServiceJsonLd
        name={`Payroll in ${p.name}`}
        description={`AI-native payroll and audit for ${p.name} businesses.`}
        path={path}
        areaServed={p.name}
        serviceType="Payroll software"
      />
      <FaqJsonLd faqs={faqs} />

      <main id="main-content">
        <section className="pt-32 pb-16 px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <Link
              href="/payroll"
              className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mb-8"
            >
              <ArrowLeft className="h-4 w-4" />
              All provinces
            </Link>

            <p className="text-sm font-medium text-accent uppercase tracking-widest mb-4">
              Payroll · {p.name} ({p.code})
            </p>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-medium tracking-tight text-foreground mb-6 leading-[1.05]">
              Payroll in <em className="font-serif italic font-normal">{p.name}</em>, run by intelligent software.
            </h1>
            <p className="text-lg sm:text-xl text-muted-foreground leading-relaxed max-w-3xl">
              Node2 Payroll connects the payroll providers you already use and adds an AI auditing layer that checks the
              numbers — federal CPP, CPP2 and EI plus {p.name}&apos;s provincial rules — while sensitive data stays on your
              own infrastructure.
            </p>
          </div>
        </section>

        {/* Province-specific payroll context */}
        <section className="pb-16 px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-2xl sm:text-3xl font-medium text-foreground mb-3">
              What makes {p.name} payroll different
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-8 max-w-3xl">
              Beyond the federal deductions every Canadian employer handles, {p.name} employers deal with{" "}
              {p.regulator}. Node2&apos;s audit layer is built to understand these jurisdiction-specific rules.
            </p>
            <ul className="space-y-3">
              {p.specifics.map((s) => (
                <li key={s} className="flex gap-3 text-foreground">
                  <span className="w-6 h-6 rounded-full bg-accent/15 flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="h-3.5 w-3.5 text-accent" />
                  </span>
                  <span className="leading-relaxed">{s}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Privacy / residency note */}
        <section className="pb-16 px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto rounded-2xl border border-border/50 bg-card p-6 sm:p-8">
            <div className="w-11 h-11 rounded-full bg-accent/15 flex items-center justify-center mb-4">
              <ShieldCheck className="h-5 w-5 text-accent" />
            </div>
            <h2 className="text-xl sm:text-2xl font-medium text-foreground mb-3">
              Your {p.name} payroll data stays private
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              The AI auditing runs locally on your own infrastructure — payroll and banking details never go to a
              third-party cloud model. Node2&apos;s durable store is being migrated to a Canadian region so stored data
              physically lives in Canada.{" "}
              <Link href="/compliance" className="text-accent hover:underline underline-offset-4">
                See our compliance status
              </Link>
              .
            </p>
          </div>
        </section>

        {/* FAQ (mirrors the FAQ JSON-LD) */}
        <section className="pb-16 px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-2xl sm:text-3xl font-medium text-foreground mb-8">
              {p.name} payroll — questions
            </h2>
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
            <h2 className="text-xl sm:text-2xl font-medium text-foreground mb-3">
              Running payroll in {p.name}?
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-6">
              Tell us about your setup and we&apos;ll walk you through how Node2 Payroll fits — or see what else we build.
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
