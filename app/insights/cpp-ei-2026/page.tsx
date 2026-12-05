import { ArticleLayout, type ArticleContent } from "@/components/article-layout"

const content: ArticleContent = {
  tag: "Canadian Payroll",
  title: "CPP, CPP2 and EI in 2026: what employers deduct",
  deck: "Three federal deductions sit on top of income tax on every Canadian paycheque: CPP, the newer second tier CPP2, and EI. Here's how each works, why they have ceilings, and why the numbers must be verified every year.",
  meta: "Canadian payroll · 7 min read",
  sections: [
    {
      heading: "The three federal deductions",
      paragraphs: [
        "Beyond income tax, every Canadian employer deducts Canada Pension Plan (CPP) contributions and Employment Insurance (EI) premiums from employees, and pays an employer share on top. Since the CPP enhancement rolled out, there is also a second CPP tier — CPP2 — on higher earnings.",
        "Each has its own rate, its own earnings range, and its own annual maximum. Get any one of them wrong and both the employee deduction and your employer remittance are off.",
      ],
    },
    {
      heading: "CPP (the base tier)",
      paragraphs: [
        "CPP is contributed on pensionable earnings between a fixed basic exemption and the year's maximum pensionable earnings (the first ceiling, sometimes called the YMPE). The employee pays a set percentage of earnings in that band; the employer matches it dollar for dollar.",
        "Once an employee's year-to-date earnings reach the first ceiling, base CPP contributions stop — and CPP2 may begin.",
      ],
    },
    {
      heading: "CPP2 (the second tier)",
      paragraphs: [
        "CPP2 is an additional contribution on earnings above the first ceiling, up to a second, higher ceiling. It exists because the CPP enhancement extended contributions to a higher band of income to raise future benefits.",
        "Practically, this means a higher earner has two CPP calculations in a year: base CPP up to the first ceiling, then CPP2 on the slice between the first and second ceilings. The employer matches CPP2 as well.",
      ],
    },
    {
      heading: "EI",
      paragraphs: [
        "EI premiums are deducted on insurable earnings up to an annual maximum. The employee pays a percentage; the employer generally pays 1.4 times the employee's premium. Quebec has a lower federal EI rate because it runs its own parental insurance plan (QPIP) alongside it.",
        "Like CPP, EI stops once year-to-date insurable earnings hit the maximum for the year.",
      ],
    },
    {
      heading: "Why the numbers change — and must be verified",
      paragraphs: [
        "The exemption, both CPP ceilings, the EI maximum, and the rates are set annually. A payroll system running last year's figures will under- or over-deduct all year, producing wrong T4s and remittances that have to be corrected.",
        "This is why Node2 Payroll treats tax figures as something to verify against source-of-truth rules — with a tracked sign-off — rather than hard-code and forget. The safest assumption in Canadian payroll is that the numbers changed since last year.",
      ],
      bullets: [
        "CPP basic exemption and first ceiling (YMPE) — set annually.",
        "CPP2 second ceiling and rate — set annually.",
        "EI maximum insurable earnings and premium rate — set annually.",
        "Quebec uses QPP/QPIP with different rates than the rest of Canada.",
      ],
    },
  ],
  disclaimer:
    "General information about Canadian payroll, not tax or legal advice. CPP, CPP2 and EI rates, exemptions and ceilings are set each year — always confirm current figures against the CRA (T4127) and, for Quebec, Revenu Québec before relying on them.",
}

export default function Page() {
  return <ArticleLayout content={content} />
}
