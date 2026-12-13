export interface EditorialPerson {
  name: string;
  role: string;
  profilePath: string;
}

export interface ArticleSource {
  publisher: string;
  label: string;
  url: string;
}

export interface ArticleAttribution {
  author: EditorialPerson;
  reviewer: EditorialPerson;
  sources: ArticleSource[];
}

/**
 * Overlapping or outdated blog slugs consolidated into permanent canonical guides
 * via 301 redirects in next.config.ts. Filtered out of getArticles() and sitemap.ts
 * even if historical rows remain in Supabase.
 */
export const CONSOLIDATED_BLOG_REDIRECTS: Record<string, string> = {
  "how-much-house-can-i-afford": "how-much-house-can-you-afford",
  "how-much-house-can-you-afford-2025": "how-much-house-can-you-afford",
  "2025-federal-tax-brackets": "federal-income-tax-brackets-2026",
  "how-to-read-your-bmi": "healthy-bmi-for-adults",
  "tdee-vs-bmr": "calorie-deficit-tdee-fat-loss",
};

export const CONSOLIDATED_BLOG_SLUGS = new Set(Object.keys(CONSOLIDATED_BLOG_REDIRECTS));

export const EDITORIAL_AUTHORS = {
  aliZain: {
    name: "Ali Zain",
    role: "Founder & Editorial Lead",
    profilePath: "/pages/about#ali-zain",
  },
  tassawarHussain: {
    name: "Tassawar Hussain",
    role: "Co-Founder & Mathematical Reviewer",
    profilePath: "/pages/about#tassawar-hussain",
  },
} as const satisfies Record<string, EditorialPerson>;

const SOURCES_BY_SLUG: Record<string, ArticleSource[]> = {
  "how-much-house-can-you-afford": [
    {
      publisher: "Fannie Mae",
      label: "Selling Guide B3-6-02: Debt-to-Income Ratios",
      url: "https://selling-guide.fanniemae.com/sel/b3-6-02/debt-income-ratios",
    },
    {
      publisher: "Consumer Financial Protection Bureau (CFPB)",
      label: "Buying a House: Budgeting & Loan Estimate Tools",
      url: "https://www.consumerfinance.gov/owning-a-home/",
    },
    {
      publisher: "Freddie Mac",
      label: "Primary Mortgage Market Survey (PMMS) Rate Benchmarks",
      url: "https://www.freddiemac.com/pmms",
    },
  ],
  "15-vs-30-year-fixed-mortgage": [
    {
      publisher: "Freddie Mac",
      label: "Primary Mortgage Market Survey: 15-Year vs. 30-Year Fixed Rates",
      url: "https://www.freddiemac.com/pmms",
    },
    {
      publisher: "Consumer Financial Protection Bureau (CFPB)",
      label: "Understand Loan Options & Amortization",
      url: "https://www.consumerfinance.gov/owning-a-home/loan-options/",
    },
  ],
  "federal-income-tax-brackets-2026": [
    {
      publisher: "Internal Revenue Service (IRS)",
      label: "IRS Federal Income Tax Rates, Brackets & Standard Deductions",
      url: "https://www.irs.gov/filing/federal-income-tax-rates-and-brackets",
    },
    {
      publisher: "Social Security Administration (SSA)",
      label: "OASDI Contribution and Benefit Base Limit",
      url: "https://www.ssa.gov/oact/cola/cbb.html",
    },
    {
      publisher: "Internal Revenue Service (IRS)",
      label: "Topic No. 751: Social Security and Medicare Withholding Rates",
      url: "https://www.irs.gov/taxtopics/tc751",
    },
  ],
  "healthy-bmi-for-adults": [
    {
      publisher: "Centers for Disease Control and Prevention (CDC)",
      label: "Adult Body Mass Index (BMI) Categories & Screening Guidance",
      url: "https://www.cdc.gov/bmi/adult-calculator/bmi-categories.html",
    },
    {
      publisher: "World Health Organization (WHO)",
      label: "Obesity and Overweight: Adult BMI Cutoffs & Health Risk",
      url: "https://www.who.int/news-room/fact-sheets/detail/obesity-and-overweight",
    },
    {
      publisher: "World Health Organization (WHO)",
      label: "Appropriate Body-Mass Index for Asian Populations (Lancet Expert Consultation)",
      url: "https://pubmed.ncbi.nlm.nih.gov/14726171/",
    },
  ],
  "calorie-deficit-tdee-fat-loss": [
    {
      publisher: "American Journal of Clinical Nutrition",
      label: "Mifflin MD, St Jeor ST et al. (1990): Predictive Equation for Resting Energy Expenditure",
      url: "https://pubmed.ncbi.nlm.nih.gov/2305711/",
    },
    {
      publisher: "USDA & HHS",
      label: "Dietary Guidelines for Americans: Calorie Needs & Activity Estimates",
      url: "https://www.dietaryguidelines.gov/",
    },
    {
      publisher: "National Institute of Diabetes and Digestive and Kidney Diseases (NIDDK)",
      label: "Body Weight Planner & Thermodynamic Energy Balance",
      url: "https://www.niddk.nih.gov/bwp",
    },
  ],
  "power-of-compound-interest": [
    {
      publisher: "U.S. Securities and Exchange Commission (SEC)",
      label: "Investor.gov: Compound Interest & Time-Value Formulas",
      url: "https://www.investor.gov/financial-tools-calculators/calculators/compound-interest-calculator",
    },
    {
      publisher: "Board of Governors of the Federal Reserve System",
      label: "Truth in Savings (Regulation DD) APY Compounding Methodology",
      url: "https://www.federalreserve.gov/supervisionreg/regdd.htm",
    },
  ],
  "20-4-10-car-buying-rule": [
    {
      publisher: "Consumer Financial Protection Bureau (CFPB)",
      label: "Auto Loans: Comparing Terms, APR, and Total Financing Cost",
      url: "https://www.consumerfinance.gov/consumer-tools/auto-loans/",
    },
    {
      publisher: "Board of Governors of the Federal Reserve System",
      label: "G.19 Consumer Credit Release: New Car Loan Terms & Rates",
      url: "https://www.federalreserve.gov/releases/g19/current/",
    },
  ],
  "401k-match-retirement-compounding": [
    {
      publisher: "Internal Revenue Service (IRS)",
      label: "401(k) Plan Contribution Limits & Vesting Rules",
      url: "https://www.irs.gov/retirement-plans/plan-participant-employee/retirement-topics-401k-and-profit-sharing-plan-contribution-limits",
    },
    {
      publisher: "U.S. Department of Labor (DOL)",
      label: "Employer Vesting Schedules & Retirement Plan Fiduciary Guidance",
      url: "https://www.dol.gov/general/topic/retirement",
    },
  ],
  "small-business-valuation-multiples": [
    {
      publisher: "NYU Stern School of Business",
      label: "Damodaran Online: Industry Valuation Multiples & EV/EBITDA Datasets",
      url: "https://pages.stern.nyu.edu/~adamodar/",
    },
    {
      publisher: "U.S. Small Business Administration (SBA)",
      label: "Evaluate Financial Performance & Small Business Valuation Methods",
      url: "https://www.sba.gov/business-guide",
    },
  ],
  "markup-vs-margin-pricing-formula": [
    {
      publisher: "U.S. Small Business Administration (SBA)",
      label: "Pricing Your Product: Cost, Markup, and Profit Margins",
      url: "https://www.sba.gov/business-guide/manage-your-business",
    },
  ],
};

function defaultSourcesForCategory(category: string): ArticleSource[] {
  const lower = category.toLowerCase();
  if (lower.includes("health") || lower.includes("fitness")) {
    return [
      {
        publisher: "World Health Organization (WHO)",
        label: "WHO Anthropometric & Nutrition Assessment Reference",
        url: "https://www.who.int/health-topics/nutrition",
      },
      {
        publisher: "National Institutes of Health (NIH)",
        label: "NIH Dietary & Metabolic Energy Reference Intakes",
        url: "https://www.nih.gov/health-information",
      },
    ];
  }
  if (lower.includes("education") || lower.includes("academic")) {
    return [
      {
        publisher: "U.S. Department of Education",
        label: "Federal Definition of a Credit Hour (34 CFR 600.2)",
        url: "https://www.ecfr.gov/current/title-34/subtitle-B/chapter-VI/part-600/subpart-A/section-600.2",
      },
    ];
  }
  if (lower.includes("tax")) {
    return SOURCES_BY_SLUG["federal-income-tax-brackets-2026"];
  }
  return [
    {
      publisher: "Consumer Financial Protection Bureau (CFPB)",
      label: "Consumer Financial Planning & Rate Calculation Standards",
      url: "https://www.consumerfinance.gov/",
    },
  ];
}

export function resolveArticleAttribution(slug: string, category: string): ArticleAttribution {
  return {
    author: EDITORIAL_AUTHORS.aliZain,
    reviewer: EDITORIAL_AUTHORS.tassawarHussain,
    sources: SOURCES_BY_SLUG[slug] ?? defaultSourcesForCategory(category),
  };
}

export function formatArticleDate(isoDate: string): string {
  return new Date(isoDate).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  });
}
