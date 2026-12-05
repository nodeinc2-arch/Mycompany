// Single source of truth for the comparison pages (Node2 vs <competitor>).
//
// Each entry becomes /compare/<slug> (e.g. /compare/adp), is listed on the
// /compare hub, and is auto-added to the sitemap.
//
// HONESTY NOTE: Node2 Payroll is in active development (see /compliance). These
// pages must not claim Node2 beats an established provider on features it doesn't
// yet ship. The honest, defensible angle is Node2's *approach* — local/private
// AI audit, data residency in Canada, an append-only trail, and being built for
// Canadian payroll specifically — versus the general trade-offs of large cloud
// suites. Competitor descriptions are neutral and factual.

export interface Comparison {
  /** URL slug — the page is /compare/<slug>. */
  slug: string
  /** Competitor display name. */
  competitor: string
  /** One-line neutral description of the competitor. */
  competitorSummary: string
  /** The honest positioning line for this matchup. */
  angle: string
  /** Rows for the at-a-glance table: aspect, what the competitor is, what Node2 is. */
  rows: { aspect: string; competitor: string; node2: string }[]
  /** When each is the better fit — kept fair. */
  chooseCompetitor: string
  chooseNode2: string
}

export const COMPARISONS: Comparison[] = [
  {
    slug: "adp",
    competitor: "ADP",
    competitorSummary:
      "A large, established global payroll and HR provider with broad feature coverage and full-service processing.",
    angle:
      "ADP is a mature full-service suite. Node2's difference is a private, local AI audit layer and Canadian data residency — for teams that care where their payroll data lives.",
    rows: [
      { aspect: "Scope", competitor: "Full-service global payroll & HR suite", node2: "Canadian payroll with an AI auditing layer over your existing tools" },
      { aspect: "AI audit", competitor: "Proprietary cloud tooling", node2: "Small, payroll-scoped models that run on your own infrastructure" },
      { aspect: "Data location", competitor: "ADP-hosted cloud", node2: "Audit runs on your infra; durable store moving to Canada (ca-central-1)" },
      { aspect: "Audit trail", competitor: "Reporting suite", node2: "Append-only log of every sensitive action, by design" },
      { aspect: "Stage", competitor: "Established", node2: "In active development — see /compliance" },
    ],
    chooseCompetitor:
      "Choose ADP if you need a turnkey, full-service provider handling everything end-to-end at large scale today.",
    chooseNode2:
      "Choose Node2 if private, local AI auditing and keeping Canadian payroll data in Canada matter to you.",
  },
  {
    slug: "dayforce",
    competitor: "Dayforce (Ceridian)",
    competitorSummary:
      "A Canadian-born enterprise HCM platform (formerly Ceridian) spanning payroll, HR, workforce management and benefits.",
    angle:
      "Dayforce is a broad enterprise HCM. Node2 is focused and private — an AI audit layer for Canadian payroll that runs on infrastructure you control.",
    rows: [
      { aspect: "Scope", competitor: "Enterprise HCM (payroll, HR, WFM, benefits)", node2: "Focused Canadian payroll + AI audit" },
      { aspect: "Deployment", competitor: "Cloud SaaS", node2: "Local/on-prem AI; Canadian durable store" },
      { aspect: "Best for", competitor: "Large, complex workforces", node2: "Teams wanting privacy and auditability without an enterprise suite" },
      { aspect: "Audit trail", competitor: "Platform reporting", node2: "Append-only, tenant-scoped log" },
      { aspect: "Stage", competitor: "Established", node2: "In active development — see /compliance" },
    ],
    chooseCompetitor:
      "Choose Dayforce if you want a single enterprise HCM for a large, complex organization.",
    chooseNode2:
      "Choose Node2 if you want a lean, private, Canadian-first payroll audit layer over the tools you already use.",
  },
  {
    slug: "quickbooks-payroll",
    competitor: "QuickBooks Payroll",
    competitorSummary:
      "Payroll built into the QuickBooks accounting ecosystem, popular with small businesses already using QuickBooks.",
    angle:
      "QuickBooks Payroll is convenient inside QuickBooks. Node2 connects to QuickBooks (and more) and adds an independent AI audit so the numbers are checked, not just computed.",
    rows: [
      { aspect: "Fits with", competitor: "The QuickBooks ecosystem", node2: "QuickBooks plus other providers, reconciled together" },
      { aspect: "AI audit", competitor: "Built-in calculations", node2: "Independent anomaly + accuracy audit over every run" },
      { aspect: "Privacy", competitor: "Cloud-hosted", node2: "Local AI; sensitive data stays on your infrastructure" },
      { aspect: "Audit trail", competitor: "Accounting records", node2: "Append-only log of sensitive actions" },
      { aspect: "Stage", competitor: "Established", node2: "In active development — see /compliance" },
    ],
    chooseCompetitor:
      "Choose QuickBooks Payroll if you want payroll fully inside QuickBooks and that's your whole stack.",
    chooseNode2:
      "Choose Node2 if you use more than one system, or want an independent, private audit of every pay run.",
  },
  {
    slug: "wagepoint",
    competitor: "Wagepoint",
    competitorSummary:
      "A Canadian small-business payroll service focused on simple, automated payroll runs and remittances.",
    angle:
      "Wagepoint is simple Canadian small-business payroll. Node2 adds a private AI auditing layer and keeps sensitive data on infrastructure you control.",
    rows: [
      { aspect: "Focus", competitor: "Simple automated payroll runs", node2: "Reconciliation + AI audit across your tools" },
      { aspect: "AI audit", competitor: "Standard processing", node2: "Payroll-scoped models that flag anomalies before approval" },
      { aspect: "Privacy", competitor: "Cloud SaaS", node2: "Local AI; durable store moving to Canada" },
      { aspect: "Control", competitor: "Managed service", node2: "Human-in-the-loop approval + append-only trail" },
      { aspect: "Stage", competitor: "Established", node2: "In active development — see /compliance" },
    ],
    chooseCompetitor:
      "Choose Wagepoint if you want the simplest possible hands-off small-business payroll today.",
    chooseNode2:
      "Choose Node2 if auditability and keeping payroll data private and in Canada are priorities.",
  },
]

export function getComparison(slug: string): Comparison | undefined {
  return COMPARISONS.find((c) => c.slug === slug)
}
