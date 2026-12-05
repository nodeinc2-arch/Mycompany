import { ArticleLayout, type ArticleContent } from "@/components/article-layout"

const content: ArticleContent = {
  tag: "Canadian Payroll",
  title: "CRA payroll remittances & the PD7A, explained",
  deck: "Every time you run payroll in Canada, you owe the Canada Revenue Agency more than just your employees' net pay. Here's what a remittance is, how the PD7A works, and the deadlines that carry penalties.",
  meta: "Canadian payroll · 6 min read",
  sections: [
    {
      heading: "What a payroll remittance actually is",
      paragraphs: [
        "When you pay an employee, you withhold amounts from their gross pay — income tax, Canada Pension Plan (CPP) contributions, and Employment Insurance (EI) premiums. A payroll remittance is you sending those withheld amounts, plus the employer's own share of CPP and EI, to the CRA.",
        "In other words, the money you deduct from a paycheque isn't yours and isn't the employee's take-home — it's held in trust and must reach the CRA on a schedule. Missing that schedule is one of the most common and most penalized payroll mistakes in Canada.",
      ],
    },
    {
      heading: "What goes into the remittance",
      bullets: [
        "Income tax withheld from each employee (federal and provincial combined).",
        "CPP contributions — the employee's deduction plus a matching employer share.",
        "CPP2 — the second-tier CPP contribution on earnings above the first ceiling.",
        "EI premiums — the employee's deduction plus the employer share (1.4× the employee amount).",
      ],
    },
    {
      heading: "The PD7A",
      paragraphs: [
        "The PD7A is the statement of account the CRA sends to employers who remit source deductions. It shows your current balance, your remitting period, and how to report and pay. When you remit, you report the amounts and the number of employees for the period.",
        "If you're a newer or smaller employer you'll typically be a regular remitter — remitting monthly, due by the 15th of the month after you paid. As your average withholdings grow, the CRA can move you to an accelerated schedule with tighter, more frequent deadlines.",
      ],
    },
    {
      heading: "Remitter types and deadlines",
      paragraphs: [
        "Your remitter type is set by the CRA based on your average monthly withholding amount (AMWA) from prior years. The categories range from quarterly (smallest), to regular/monthly, to two accelerated threshold tiers that can require remitting several times a month.",
        "The exact thresholds and due dates change, so they must be confirmed against current CRA guidance for your situation — not assumed. Late remittances attract graduated penalties (a percentage of the amount) plus interest, and repeated lateness increases the rate.",
      ],
    },
    {
      heading: "Why accuracy matters more than speed",
      paragraphs: [
        "Remitting is mechanical, but the figures feeding it are not: a wrong CPP ceiling, an outdated EI rate, or a miskeyed province can quietly make every remittance wrong. That's the case for auditing payroll before it's finalized.",
        "Node2 Payroll's approach is to verify the tax figures against source-of-truth rules and keep an append-only record of every run — so when you remit, you can show how the numbers were reached, not just that they were.",
      ],
    },
  ],
  disclaimer:
    "This article is general information about Canadian payroll, not tax or legal advice. Remitter thresholds, rates and deadlines change — confirm your obligations against current CRA guidance (T4001 / T4127) or a qualified payroll professional.",
}

export default function Page() {
  return <ArticleLayout content={content} />
}
