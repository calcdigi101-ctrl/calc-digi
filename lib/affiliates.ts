export interface PartnerOffer {
  id: string;
  label: string;
  headline: string;
  description: string;
  ctaLabel: string;
  href: string;
  isSponsored: boolean;
}

export const AFFILIATE_DISCLOSURE =
  "Advertising Disclosure: CalcDigi is ad-free and supported optionally by clearly labeled financial partner resources. If you choose a partner link, CalcDigi may receive a referral fee at no cost to you. Partner placements never influence our calculator formulas or results.";

const MORTGAGE_AND_LOAN_OFFERS: PartnerOffer[] = [
  {
    id: "refinance-rate-compare",
    label: "Mortgage & Refinance Check",
    headline: "Compare APR & Closing Scenarios Before Locking a Rate",
    description:
      "Even a 0.25% APR spread changes lifetime mortgage interest significantly. Compare full amortization and closing breakeven before committing.",
    ctaLabel: "Run Loan Comparison",
    href: "/calculators/housing/refinance-calculator",
    isSponsored: false,
  },
  {
    id: "partner-lender-inquiries",
    label: "Sponsored Placement Slot",
    headline: "Verified Lender & APR Comparison Placement",
    description:
      "Reserved strictly for vetted, transparent rate-comparison partners meeting CalcDigi editorial standards.",
    ctaLabel: "Partner Inquiry",
    href: "/pages/contact?topic=Business+Inquiry&slot=finance-lending",
    isSponsored: true,
  },
];

const TAX_AND_RETIREMENT_OFFERS: PartnerOffer[] = [
  {
    id: "retirement-contribution-check",
    label: "Retirement & Tax Planning",
    headline: "Maximize 2026 Tax-Advantaged Space ($24,500 401(k) / $7,500 IRA)",
    description:
      "Model traditional pre-tax vs. Roth after-tax compounding before finalizing payroll deferrals or annual IRA contributions.",
    ctaLabel: "Compare Roth vs. Traditional",
    href: "/calculators/finance/roth-ira-calculator",
    isSponsored: false,
  },
  {
    id: "partner-brokerage-inquiries",
    label: "Sponsored Placement Slot",
    headline: "Low-Fee Brokerage & Retirement Account Placement",
    description:
      "Reserved for transparently disclosed custodian or high-yield savings comparisons with zero hidden fees.",
    ctaLabel: "Partner Inquiry",
    href: "/pages/contact?topic=Business+Inquiry&slot=finance-investing",
    isSponsored: true,
  },
];

const GENERAL_FINANCE_OFFERS: PartnerOffer[] = [
  {
    id: "compound-yield-check",
    label: "Yield & Debt Optimization",
    headline: "Benchmark High-Yield Savings vs. Debt Payoff Return",
    description:
      "Guaranteed APR reduction on high-interest balances often outperforms after-tax cash yields. Test both scenarios side by side.",
    ctaLabel: "Compare Debt Payoff",
    href: "/calculators/finance/debt-payoff-calculator",
    isSponsored: false,
  },
  {
    id: "partner-banking-inquiries",
    label: "Sponsored Placement Slot",
    headline: "FDIC-Insured High-Yield & Banking Partner Slot",
    description:
      "Clearly labeled affiliate placement area supporting free, ad-free calculator maintenance.",
    ctaLabel: "Partner Inquiry",
    href: "/pages/contact?topic=Business+Inquiry&slot=finance-banking",
    isSponsored: true,
  },
];

export function getFinancePartnerOffers(calcPath: string): PartnerOffer[] {
  if (/mortgage|loan|refinance|amortization|apr|heloc|debt/i.test(calcPath)) {
    return MORTGAGE_AND_LOAN_OFFERS;
  }
  if (/tax|401k|ira|retirement|social-security|pension|salary|pay/i.test(calcPath)) {
    return TAX_AND_RETIREMENT_OFFERS;
  }
  return GENERAL_FINANCE_OFFERS;
}
