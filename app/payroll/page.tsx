import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { ArrowLeft, ArrowRight, MapPin } from "lucide-react"
import Link from "next/link"
import type { Metadata } from "next"
import { PROVINCES } from "@/lib/provinces"
import { BreadcrumbJsonLd } from "@/components/json-ld"

export const metadata: Metadata = {
  title: "Canadian payroll by province — AI-native payroll & audit | Node2",
  description:
    "AI-native payroll and audit built in Canada. Find payroll guidance for your province — Ontario, BC, Alberta, Quebec and more — with CRA, CPP/CPP2 and EI handled and your data kept private.",
  alternates: { canonical: "/payroll" },
  openGraph: {
    title: "Canadian payroll by province | Node2",
    description: "AI-native payroll and audit, built in Canada, province by province.",
    url: "/payroll",
    type: "website",
  },
}

export default function PayrollHubPage() {
  return (
    <div className="min-h-screen">
      <Header />
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Payroll", path: "/payroll" },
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
            <p className="text-sm font-medium text-accent uppercase tracking-widest mb-4">Canadian payroll</p>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-medium tracking-tight text-foreground mb-6 leading-[1.05]">
              Payroll, <em className="font-serif italic font-normal">province by province</em>.
            </h1>
            <p className="text-lg sm:text-xl text-muted-foreground leading-relaxed max-w-3xl">
              Every Canadian employer handles federal CPP, CPP2 and EI — but each province adds its own rules. Choose
              yours to see how Node2 Payroll fits, with the AI audit running privately on your own infrastructure.
            </p>
          </div>
        </section>

        <section className="pb-20 px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto grid sm:grid-cols-2 gap-5">
            {PROVINCES.map((p) => (
              <Link
                key={p.slug}
                href={`/payroll/${p.slug}`}
                className="group rounded-2xl border border-border/50 bg-card p-6 hover:border-accent/40 transition-colors"
              >
                <div className="flex items-start justify-between gap-3 mb-3">
                  <div className="w-11 h-11 rounded-full bg-accent/15 flex items-center justify-center shrink-0">
                    <MapPin className="h-5 w-5 text-accent" />
                  </div>
                  <span className="text-[11px] font-mono font-medium tracking-wider text-muted-foreground">
                    {p.code}
                  </span>
                </div>
                <h2 className="text-lg font-medium text-foreground mb-1 group-hover:text-accent transition-colors">
                  Payroll in {p.name}
                </h2>
                <p className="text-sm text-muted-foreground leading-relaxed">{p.specifics[0]}</p>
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
