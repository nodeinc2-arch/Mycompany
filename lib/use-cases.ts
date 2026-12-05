// Single source of truth for the use-case / vertical payroll pages.
//
// Each entry becomes /payroll-for/<slug> (e.g. /payroll-for/small-business),
// is listed on the /payroll-for hub, and is auto-added to the sitemap.
// These target "payroll for <who>" searches with substance, not fluff.

export interface UseCase {
  /** URL slug — the page is /payroll-for/<slug>. */
  slug: string
  /** Who this is for (used in headings and nav). */
  audience: string
  /** One-line positioning. */
  tagline: string
  /** Hero paragraph. */
  summary: string
  /** The specific payroll pains this audience feels. */
  painPoints: string[]
  /** How Node2 addresses them (parallel to painPoints, roughly). */
  benefits: { title: string; description: string }[]
}

export const USE_CASES: UseCase[] = [
  {
    slug: "small-business",
    audience: "small businesses",
    tagline: "Payroll for Canadian small businesses",
    summary:
      "Small teams don't have a payroll department — just someone who also does ten other jobs. Node2 Payroll connects the tools you already use and audits every run, so you can trust the numbers without becoming a payroll expert.",
    painPoints: [
      "No dedicated payroll staff — mistakes are easy and costly",
      "Juggling QuickBooks, a bank, and spreadsheets by hand",
      "Worry about getting CRA remittances and T4s right",
    ],
    benefits: [
      { title: "Connect what you have", description: "Reconcile QuickBooks, your bank and more in one place with a guided importer." },
      { title: "AI catches mistakes", description: "Every run is audited for anomalies before anyone approves it." },
      { title: "Human approves the money", description: "Nothing is paid until a person signs off — no silent automation." },
    ],
  },
  {
    slug: "restaurants",
    audience: "restaurants & hospitality",
    tagline: "Payroll for restaurants and hospitality",
    summary:
      "Hourly staff, shifting schedules, tips and high turnover make hospitality payroll uniquely messy. Node2 Payroll reconciles hours from the systems you use and audits the math so pay is right and on time.",
    painPoints: [
      "Variable hours and shift changes every pay period",
      "Tip handling and multiple pay rates per employee",
      "High turnover means constant onboarding and ROEs",
    ],
    benefits: [
      { title: "Handles variable pay", description: "Hourly, multi-rate and shift-based pay reconciled across your tools." },
      { title: "Audit before payday", description: "Anomaly checks flag an off hour-count or rate before it's paid." },
      { title: "Private by default", description: "Staff data stays on your infrastructure, not a third-party cloud model." },
    ],
  },
  {
    slug: "nonprofits",
    audience: "nonprofits & charities",
    tagline: "Payroll for Canadian nonprofits",
    summary:
      "Nonprofits answer to boards, funders and auditors — payroll has to be accurate and fully traceable on a tight budget. Node2 Payroll keeps an append-only audit trail of every sensitive action, so your books stand up to scrutiny.",
    painPoints: [
      "Every dollar is accountable to funders and auditors",
      "Limited budget for payroll software and staff",
      "Need a clean trail for grant and audit reporting",
    ],
    benefits: [
      { title: "Append-only audit trail", description: "Every sensitive action is logged and never altered — built for auditors." },
      { title: "Accuracy you can show", description: "Tax figures are checked against source rules, with a tracked sign-off." },
      { title: "Lean to run", description: "Connects your existing tools instead of forcing an expensive migration." },
    ],
  },
  {
    slug: "startups",
    audience: "startups",
    tagline: "Payroll for Canadian startups",
    summary:
      "Startups move fast and can't afford payroll surprises as they scale. Node2 Payroll gives you an auditable, private payroll layer that grows from your first hire to your fiftieth — on infrastructure you control.",
    painPoints: [
      "Headcount changing fast; payroll has to keep up",
      "Sensitive comp data you don't want in a public cloud",
      "Need to look investor- and audit-ready early",
    ],
    benefits: [
      { title: "Scales with headcount", description: "Per-company subscription that grows as you hire, no re-platforming." },
      { title: "Comp data stays private", description: "Local AI means salaries never leave your environment." },
      { title: "Audit-ready from day one", description: "An immutable log and verified tax math for diligence and auditors." },
    ],
  },
  {
    slug: "accountants",
    audience: "accountants & bookkeepers",
    tagline: "Payroll for accountants and bookkeepers",
    summary:
      "If you run payroll for multiple clients, you need isolation, accuracy and a trail for each one. Node2 Payroll scopes every company separately and audits each run, so you can stand behind the numbers you file.",
    painPoints: [
      "Many clients, each needing strict data separation",
      "Repetitive reconciliation across different providers",
      "Liability if a client's figures are wrong",
    ],
    benefits: [
      { title: "Per-client isolation", description: "Every company is strictly scoped — one client can never see another's data." },
      { title: "Reconcile faster", description: "Normalize multiple providers so you're not re-keying across tools." },
      { title: "Defensible accuracy", description: "Source-checked tax rates and a tracked sign-off reduce your exposure." },
    ],
  },
]

export function getUseCase(slug: string): UseCase | undefined {
  return USE_CASES.find((u) => u.slug === slug)
}
