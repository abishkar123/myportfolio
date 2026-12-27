// Rules ported from github.com/abishkar123/agentic-agent-MortgageIQ
// (src/tools/calculator.ts and src/tools/eligibility.ts) so the homepage
// demo gives the same numbers as the real tools.

export type LineId = "faq" | "calculator" | "eligibility" | "website" | "general" | "broker";

export const lines: { id: LineId; label: string; color: string }[] = [
  { id: "faq", label: "FAQ agent", color: "var(--color-line-blue)" },
  { id: "calculator", label: "Calculator agent", color: "var(--color-line-green)" },
  { id: "eligibility", label: "Eligibility agent", color: "var(--color-line-magenta)" },
  { id: "website", label: "Website agent", color: "var(--color-line-teal)" },
  { id: "general", label: "General agent", color: "var(--color-line-violet)" },
  { id: "broker", label: "Escalation", color: "var(--color-line-orange)" },
];

export const enquiries: { line: LineId; question: string; route: string }[] = [
  {
    line: "broker",
    question: "I declared bankruptcy 2 years ago. Can I still get a mortgage?",
    route: "Sensitive topic, so no agent answers it. It goes to a person.",
  },
  {
    line: "calculator",
    question: "What are my monthly repayments on a home loan?",
    route: "Calculator agent, then the compliance check.",
  },
  {
    line: "eligibility",
    question: "Can I get a home loan on my income and savings?",
    route: "Eligibility agent, then the compliance check.",
  },
  {
    line: "faq",
    question: "What is an offset account?",
    route: "FAQ agent, then the compliance check.",
  },
  {
    line: "website",
    question: "What rates are advertised on the website today?",
    route: "Website agent, then the compliance check.",
  },
  {
    line: "general",
    question: "What does the RBA actually do?",
    route: "General agent. No lending advice, so it skips compliance.",
  },
];

export function monthlyRepayment(principal: number, annualRate: number, termYears = 30) {
  const r = annualRate / 100 / 12;
  const n = termYears * 12;
  const monthly = (principal * (r * Math.pow(1 + r, n))) / (Math.pow(1 + r, n) - 1);
  return { monthly: Math.round(monthly), interest: Math.round(monthly * n - principal) };
}

// The demo assumes a full-time Australian resident with no credit issues,
// which leaves the two rules that depend on the numbers.
export function checkEligibility(income: number, deposit: number, propertyValue: number) {
  const depositPercent = (deposit / propertyValue) * 100;
  const incomeOk = income >= 40000;
  const depositOk = depositPercent >= 5;
  return {
    eligible: incomeOk && depositOk,
    checks: [
      {
        pass: incomeOk,
        note: incomeOk ? "Income meets the $40,000 minimum" : "Income is below the $40,000 minimum",
      },
      {
        pass: depositOk,
        note: `Deposit is ${depositPercent.toFixed(1)}% of the property value, ${
          depositPercent >= 20
            ? "so no mortgage insurance"
            : depositOk
              ? "so mortgage insurance applies"
              : "below the 5% minimum"
        }`,
      },
    ],
  };
}
