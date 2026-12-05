import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { ArrowLeft, ArrowRight } from "lucide-react"
import Link from "next/link"

// Shared renderer for prose articles (the Canadian-payroll insights). Keeps the
// three posts visually identical and lets each page file stay a thin data object.
// Structured data (Article/Breadcrumb JSON-LD) is emitted by each article's
// layout.tsx, matching the convention the existing insight articles use.

export interface ArticleSection {
  heading: string
  /** Paragraphs of body copy. */
  paragraphs?: string[]
  /** Optional bullet list rendered after the paragraphs. */
  bullets?: string[]
}

export interface ArticleContent {
  tag: string
  title: string
  /** Shown under the title. */
  deck: string
  /** Plain-language reading-time + context line, e.g. "Canadian payroll · 6 min read". */
  meta: string
  sections: ArticleSection[]
  /** Short, honest disclaimer shown at the end. */
  disclaimer?: string
}

export function ArticleLayout({ content }: { content: ArticleContent }) {
  return (
    <div className="min-h-screen">
      <Header />
      <main id="main-content">
        <article className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto">
            <Link
              href="/insights"
              className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mb-8"
            >
              <ArrowLeft className="h-4 w-4" />
              All insights
            </Link>

            <p className="text-sm font-medium text-accent uppercase tracking-widest mb-4">{content.tag}</p>
            <h1 className="text-4xl sm:text-5xl font-medium tracking-tight text-foreground mb-5 leading-[1.08]">
              {content.title}
            </h1>
            <p className="text-lg sm:text-xl text-muted-foreground leading-relaxed mb-3">{content.deck}</p>
            <p className="text-xs text-muted-foreground/70 uppercase tracking-wider mb-12">{content.meta}</p>

            <div className="space-y-10">
              {content.sections.map((s) => (
                <section key={s.heading}>
                  <h2 className="text-2xl font-medium text-foreground mb-4">{s.heading}</h2>
                  {s.paragraphs?.map((p, i) => (
                    <p key={i} className="text-muted-foreground leading-relaxed mb-4">
                      {p}
                    </p>
                  ))}
                  {s.bullets && (
                    <ul className="space-y-2 mt-2">
                      {s.bullets.map((b) => (
                        <li key={b} className="flex gap-3 text-muted-foreground leading-relaxed">
                          <span className="text-accent mt-1.5 shrink-0 text-xs">●</span>
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </section>
              ))}
            </div>

            {content.disclaimer && (
              <p className="mt-12 text-xs text-muted-foreground/60 leading-relaxed border-t border-border/50 pt-6">
                {content.disclaimer}
              </p>
            )}

            {/* CTA back to product */}
            <div className="mt-12 rounded-2xl border border-accent/20 bg-accent/5 p-6">
              <h3 className="text-lg font-medium text-foreground mb-2">Payroll you can trust the numbers on</h3>
              <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                Node2 Payroll audits every run against source rules and keeps sensitive data private. See how it works.
              </p>
              <Link href="/solutions/payroll">
                <span className="inline-flex items-center gap-2 text-accent font-medium hover:underline underline-offset-4 text-sm">
                  Explore Node2 Payroll
                  <ArrowRight className="h-4 w-4" />
                </span>
              </Link>
            </div>
          </div>
        </article>
      </main>
      <Footer />
    </div>
  )
}
