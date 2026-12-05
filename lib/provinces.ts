// Single source of truth for the province payroll landing pages.
//
// Each entry becomes /payroll/<slug> (e.g. /payroll/ontario), is listed on the
// /payroll hub, and is picked up automatically by the sitemap — add a province
// here and the route, hub card and sitemap entry all follow.
//
// Content is intentionally honest about Node2 Payroll's stage (in development):
// pages describe what the product does and the province's payroll context, not
// claims of filings we don't yet make. See /compliance.

export interface Province {
  /** URL slug — the page is /payroll/<slug>. */
  slug: string
  /** Full province/territory name. */
  name: string
  /** Two-letter code (CRA/ISO). */
  code: string
  /** Provincial payroll regulator / workers' comp body, named for context. */
  regulator: string
  /** 2–3 payroll specifics that matter in this jurisdiction (SEO + substance). */
  specifics: string[]
}

export const PROVINCES: Province[] = [
  {
    slug: "ontario",
    name: "Ontario",
    code: "ON",
    regulator: "WSIB (Workplace Safety and Insurance Board) and the Employer Health Tax (EHT)",
    specifics: [
      "Employer Health Tax (EHT) on Ontario payroll above the exemption threshold",
      "WSIB premiums for most employers",
      "Ontario provincial tax brackets and surtax layered on top of federal CPP, CPP2 and EI",
    ],
  },
  {
    slug: "british-columbia",
    name: "British Columbia",
    code: "BC",
    regulator: "WorkSafeBC and the BC Employer Health Tax",
    specifics: [
      "BC Employer Health Tax (EHT) above the payroll exemption",
      "WorkSafeBC assessments",
      "BC provincial brackets alongside federal CPP/CPP2 and EI",
    ],
  },
  {
    slug: "alberta",
    name: "Alberta",
    code: "AB",
    regulator: "WCB-Alberta",
    specifics: [
      "No provincial payroll/health tax — among the simplest payroll jurisdictions",
      "WCB-Alberta premiums",
      "Alberta's flat-ish provincial brackets with federal CPP/CPP2 and EI",
    ],
  },
  {
    slug: "quebec",
    name: "Quebec",
    code: "QC",
    regulator: "Revenu Québec, the CNESST and the QPP (Quebec Pension Plan)",
    specifics: [
      "Quebec Pension Plan (QPP) instead of CPP, and QPIP (parental insurance) deductions",
      "A separate Revenu Québec remittance in addition to the federal CRA remittance",
      "Quebec Law 25 privacy obligations for employee data",
    ],
  },
  {
    slug: "manitoba",
    name: "Manitoba",
    code: "MB",
    regulator: "WCB Manitoba and the Health and Post-Secondary Education Tax Levy",
    specifics: [
      "Health and Post-Secondary Education Tax Levy (the Manitoba payroll tax) above the exemption",
      "WCB Manitoba premiums",
      "Manitoba provincial brackets with federal CPP/CPP2 and EI",
    ],
  },
  {
    slug: "saskatchewan",
    name: "Saskatchewan",
    code: "SK",
    regulator: "WCB Saskatchewan",
    specifics: [
      "No general provincial payroll tax",
      "WCB Saskatchewan premiums",
      "Saskatchewan provincial brackets with federal CPP/CPP2 and EI",
    ],
  },
  {
    slug: "nova-scotia",
    name: "Nova Scotia",
    code: "NS",
    regulator: "WCB Nova Scotia",
    specifics: [
      "No general provincial payroll tax",
      "WCB Nova Scotia premiums",
      "Nova Scotia provincial brackets with federal CPP/CPP2 and EI",
    ],
  },
  {
    slug: "new-brunswick",
    name: "New Brunswick",
    code: "NB",
    regulator: "WorkSafeNB",
    specifics: [
      "No general provincial payroll tax",
      "WorkSafeNB premiums",
      "New Brunswick provincial brackets with federal CPP/CPP2 and EI",
    ],
  },
  {
    slug: "newfoundland-and-labrador",
    name: "Newfoundland and Labrador",
    code: "NL",
    regulator: "WorkplaceNL and the Health and Post-Secondary Education Tax",
    specifics: [
      "Health and Post-Secondary Education Tax (payroll tax) above the exemption",
      "WorkplaceNL assessments",
      "NL provincial brackets with federal CPP/CPP2 and EI",
    ],
  },
  {
    slug: "prince-edward-island",
    name: "Prince Edward Island",
    code: "PE",
    regulator: "WCB PEI",
    specifics: [
      "No general provincial payroll tax",
      "WCB PEI premiums",
      "PEI provincial brackets with federal CPP/CPP2 and EI",
    ],
  },
]

export function getProvince(slug: string): Province | undefined {
  return PROVINCES.find((p) => p.slug === slug)
}
