import { ArticleLayout, type ArticleContent } from "@/components/article-layout"

const content: ArticleContent = {
  tag: "Canadian Payroll",
  title: "T4s and the Record of Employment (ROE), demystified",
  deck: "Two documents trip up more Canadian employers than almost anything else in payroll: the year-end T4 and the Record of Employment when someone leaves. Here's what each is, when it's due, and where they go wrong.",
  meta: "Canadian payroll · 6 min read",
  sections: [
    {
      heading: "The T4: your year-end summary of pay",
      paragraphs: [
        "A T4 (Statement of Remuneration Paid) reports, for one employee, how much you paid them in a calendar year and how much you withheld — income tax, CPP/CPP2, and EI. You issue a T4 to each employee and file a copy with the CRA.",
        "The amounts on the T4 are a roll-up of every pay run in the year, which is exactly why mid-year accuracy matters: a T4 is only as correct as the 26 (or 52, or 12) runs that fed it. Errors discovered at year-end mean amended slips and reconciliation headaches.",
      ],
    },
    {
      heading: "What's on a T4",
      bullets: [
        "Box 14 — employment income (total gross pay).",
        "Box 16/17 — employee CPP/QPP contributions.",
        "Box 18 — employee EI premiums.",
        "Box 22 — income tax deducted.",
        "Box 24 / 26 — EI and CPP pensionable/insurable earnings (the amounts the deductions were calculated on).",
        "Other boxes for taxable benefits, pension adjustments, and province of employment.",
      ],
    },
    {
      heading: "T4 deadline",
      paragraphs: [
        "T4 slips must be given to employees and filed with the CRA by the last day of February for the previous calendar year. Late filing carries per-slip penalties that scale with how many slips are late and how late they are.",
      ],
    },
    {
      heading: "The ROE: issued when work stops",
      paragraphs: [
        "A Record of Employment is the single most important document for an employee's EI claim. You must issue one whenever there's an interruption of earnings — a layoff, a termination, a leave, or any time an employee goes seven consecutive calendar days without work and without insurable earnings.",
        "The ROE records insurable hours and earnings over a defined number of pay periods, plus the reason for the interruption. Service Canada uses it to decide EI eligibility and benefit amount, so accuracy directly affects a former employee's income.",
      ],
    },
    {
      heading: "ROE deadline and common mistakes",
      paragraphs: [
        "Electronic ROEs are generally due within five calendar days of the end of the pay period in which the interruption occurred (paper ROEs follow different timing). The most common errors are the wrong reason code, miscounted insurable hours, and simply issuing it late.",
        "Because both the T4 and the ROE are built from the same underlying pay data, keeping that data clean and auditable all year is what makes year-end and off-boarding uneventful. That's the problem Node2 Payroll's auditing layer is designed to prevent — catching the anomaly in the run, not in the amended slip.",
      ],
    },
  ],
  disclaimer:
    "General information about Canadian payroll, not tax or legal advice. T4 and ROE rules, boxes, codes and deadlines change — confirm against current CRA and Service Canada guidance or a qualified payroll professional.",
}

export default function Page() {
  return <ArticleLayout content={content} />
}
