import type { DirectoryCalculator, Category, CategoryId } from "./calculators";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://www.calcdigi.com";

export interface OgVisualBar {
  label: string;
  value: number; // 0..100 bar fill percentage
  display: string;
}

export interface CalcOgSpec {
  slug: string;
  title: string;
  category: string;
  formula: string;
  metricLabel: string;
  metricValue: string;
  accentHex: string;
}

export interface BlogOgSpec {
  slug: string;
  title: string;
  category: string;
  chartTitle: string;
  highlight: string;
  bars: OgVisualBar[];
}

export const TOP_30_CALCULATOR_SLUGS = [
  "mortgage-calculator",
  "bmi-calculator",
  "percentage-calculator",
  "compound-interest-calculator",
  "loan-calculator",
  "auto-loan-calculator",
  "salary-calculator",
  "tax-calculator",
  "inflation-calculator",
  "retirement-calculator",
  "401k-calculator",
  "calorie-calculator",
  "tdee-calculator",
  "bmr-calculator",
  "body-fat-calculator",
  "gpa-calculator",
  "study-hours-calculator",
  "age-calculator",
  "date-difference-calculator",
  "scientific-calculator",
  "standard-deviation-calculator",
  "home-affordability-calculator",
  "rent-vs-buy-calculator",
  "profit-margin-calculator",
  "sales-tax-calculator",
  "weight-converter",
  "volume-converter",
  "length-converter",
  "due-date-calculator",
  "distance-calculator",
  "video-game-hours-calculator",
  "concert-ticket-calculator",
] as const;

const CATEGORY_ACCENTS: Record<string, string> = {
  finance: "#059669",
  health: "#0d9488",
  math: "#2563eb",
  education: "#4f46e5",
  housing: "#0f766e",
  business: "#18533b",
  datetime: "#0284c7",
  conversion: "#7c3aed",
  baby: "#db2777",
  transportation: "#d97706",
  entertainment: "#6366f1",
};

const CALC_OG_SPECS: Record<string, CalcOgSpec> = {
  "mortgage-calculator": {
    slug: "mortgage-calculator",
    title: "Mortgage Calculator",
    category: "Finance & Home Loans",
    formula: "M = P [ i(1 + i)^n ] / [ (1 + i)^n - 1 ]",
    metricLabel: "Standard Ratio",
    metricValue: "28% / 36% DTI + PITI",
    accentHex: "#059669",
  },
  "bmi-calculator": {
    slug: "bmi-calculator",
    title: "BMI Calculator",
    category: "Health & Anthropometry",
    formula: "BMI = weight(kg) / height(m)^2",
    metricLabel: "WHO Healthy Range",
    metricValue: "18.5 to 24.9 kg/m^2",
    accentHex: "#0d9488",
  },
  "percentage-calculator": {
    slug: "percentage-calculator",
    title: "Percentage Calculator",
    category: "Mathematics & Ratios",
    formula: "P = (Part / Whole) * 100",
    metricLabel: "Includes Modes",
    metricValue: "% Of, Change & Difference",
    accentHex: "#2563eb",
  },
  "compound-interest-calculator": {
    slug: "compound-interest-calculator",
    title: "Compound Interest Calculator",
    category: "Finance & Wealth",
    formula: "A = P (1 + r / n)^(n * t)",
    metricLabel: "Doubling Shortcut",
    metricValue: "Rule of 72 Benchmark",
    accentHex: "#059669",
  },
  "loan-calculator": {
    slug: "loan-calculator",
    title: "Loan Payment Calculator",
    category: "Finance & Amortization",
    formula: "Monthly Payment = P * i / (1 - (1 + i)^-n)",
    metricLabel: "Schedule Output",
    metricValue: "Principal vs. Interest",
    accentHex: "#059669",
  },
  "auto-loan-calculator": {
    slug: "auto-loan-calculator",
    title: "Auto Loan Calculator",
    category: "Finance & Vehicle Buying",
    formula: "Payment = (Price - Down - Trade) * i / (1 - (1+i)^-n)",
    metricLabel: "Safety Benchmark",
    metricValue: "20 / 4 / 10 Car Rule",
    accentHex: "#059669",
  },
  "salary-calculator": {
    slug: "salary-calculator",
    title: "Salary & Take-Home Pay",
    category: "Finance & Payroll",
    formula: "Net = Gross - Federal - FICA - State Tax",
    metricLabel: "2026 Brackets",
    metricValue: "Annual to Hourly Splits",
    accentHex: "#059669",
  },
  "tax-calculator": {
    slug: "tax-calculator",
    title: "Income Tax Calculator",
    category: "Taxes & Deductions",
    formula: "Tax = Sum(Tier Income * Marginal Rate)",
    metricLabel: "IRS Standard",
    metricValue: "Marginal vs. Effective Rate",
    accentHex: "#059669",
  },
  "inflation-calculator": {
    slug: "inflation-calculator",
    title: "Inflation & CPI Calculator",
    category: "Finance & Purchasing Power",
    formula: "Adjusted Value = Amount * (CPI_end / CPI_start)",
    metricLabel: "Dataset Span",
    metricValue: "BLS CPI 1913 to 2026",
    accentHex: "#059669",
  },
  "retirement-calculator": {
    slug: "retirement-calculator",
    title: "Retirement Savings Planner",
    category: "Finance & Retirement",
    formula: "FV = P(1+r)^n + C [ ((1+r)^n - 1) / r ]",
    metricLabel: "Drawdown Guide",
    metricValue: "Real vs. Nominal Return",
    accentHex: "#059669",
  },
  "401k-calculator": {
    slug: "401k-calculator",
    title: "401(k) Match & Growth",
    category: "Finance & Retirement",
    formula: "Total = Employee Deferral + Employer Match",
    metricLabel: "Key Principle",
    metricValue: "Capture 100% Employer Match",
    accentHex: "#059669",
  },
  "calorie-calculator": {
    slug: "calorie-calculator",
    title: "Daily Calorie Calculator",
    category: "Health & Nutrition",
    formula: "Target = TDEE + Deficit or Surplus",
    metricLabel: "Safe Deficit",
    metricValue: "350 to 500 kcal / day",
    accentHex: "#0d9488",
  },
  "tdee-calculator": {
    slug: "tdee-calculator",
    title: "TDEE Expenditure Calculator",
    category: "Health & Metabolism",
    formula: "TDEE = BMR * Activity Factor (1.2 to 1.9)",
    metricLabel: "Core Equation",
    metricValue: "Mifflin-St Jeor Baseline",
    accentHex: "#0d9488",
  },
  "bmr-calculator": {
    slug: "bmr-calculator",
    title: "Basal Metabolic Rate (BMR)",
    category: "Health & Metabolism",
    formula: "BMR = 10*kg + 6.25*cm - 5*age + s",
    metricLabel: "Clinical Standard",
    metricValue: "Mifflin-St Jeor & Katch",
    accentHex: "#0d9488",
  },
  "body-fat-calculator": {
    slug: "body-fat-calculator",
    title: "US Navy Body Fat Calculator",
    category: "Health & Body Composition",
    formula: "BF% = 86.01*log10(ab - neck) - 70.04*log10(ht) + 36.76",
    metricLabel: "Methodology",
    metricValue: "US Navy Circumference Method",
    accentHex: "#0d9488",
  },
  "gpa-calculator": {
    slug: "gpa-calculator",
    title: "College GPA Calculator",
    category: "Education & Academics",
    formula: "GPA = Sum(Grade Points * Credits) / Sum(Credits)",
    metricLabel: "Grading Scale",
    metricValue: "4.0 Weighted & Unweighted",
    accentHex: "#4f46e5",
  },
  "age-calculator": {
    slug: "age-calculator",
    title: "Exact Age Calculator",
    category: "Date & Time Precision",
    formula: "Age = Years + Months + Days since Birth Date",
    metricLabel: "Calendar Engine",
    metricValue: "Leap-Year Exact Breakdown",
    accentHex: "#0284c7",
  },
  "date-difference-calculator": {
    slug: "date-difference-calculator",
    title: "Date Difference Calculator",
    category: "Date & Time Precision",
    formula: "Delta = End Date - Start Date (Days & Workdays)",
    metricLabel: "Precision",
    metricValue: "Calendar + Business Days",
    accentHex: "#0284c7",
  },
  "scientific-calculator": {
    slug: "scientific-calculator",
    title: "Scientific Calculator",
    category: "Mathematics & STEM",
    formula: "sin(x), cos(x), ln(x), n!, x^y, DEG / RAD",
    metricLabel: "Precision Engine",
    metricValue: "Trig, Logs & Memory Keys",
    accentHex: "#2563eb",
  },
  "standard-deviation-calculator": {
    slug: "standard-deviation-calculator",
    title: "Standard Deviation Calculator",
    category: "Statistics & Math",
    formula: "s = sqrt( Sum((x - mean)^2) / (N - 1) )",
    metricLabel: "Dual Modes",
    metricValue: "Sample (n-1) & Population (N)",
    accentHex: "#2563eb",
  },
  "home-affordability-calculator": {
    slug: "home-affordability-calculator",
    title: "Home Affordability Calculator",
    category: "Housing & Real Estate",
    formula: "Max PITI = min(28% Gross Income, 36% Gross - Debt)",
    metricLabel: "Lending Standard",
    metricValue: "28/36 Underwriting Rule",
    accentHex: "#0f766e",
  },
  "rent-vs-buy-calculator": {
    slug: "rent-vs-buy-calculator",
    title: "Rent vs. Buy Calculator",
    category: "Housing & Wealth",
    formula: "Net Wealth = Equity Appreciation - Sunk Costs vs Renting",
    metricLabel: "Decision Horizon",
    metricValue: "Break-Even Ownership Year",
    accentHex: "#0f766e",
  },
  "profit-margin-calculator": {
    slug: "profit-margin-calculator",
    title: "Profit Margin Calculator",
    category: "Business & Pricing",
    formula: "Margin % = ((Revenue - Cost) / Revenue) * 100",
    metricLabel: "Key Distinction",
    metricValue: "Gross Margin vs. Markup",
    accentHex: "#18533b",
  },
  "sales-tax-calculator": {
    slug: "sales-tax-calculator",
    title: "US Sales Tax Calculator",
    category: "Business & Commerce",
    formula: "Pre-Tax Price = Receipt Total / (1 + Tax Rate)",
    metricLabel: "2026 Rates",
    metricValue: "Forward & Reverse Receipt Math",
    accentHex: "#18533b",
  },
  "weight-converter": {
    slug: "weight-converter",
    title: "Weight & Mass Converter",
    category: "Measurements & SI Units",
    formula: "1 lb = 0.45359237 kg = 16 oz = 0.071429 st",
    metricLabel: "NIST Standards",
    metricValue: "lbs, kg, oz, g & Stone",
    accentHex: "#7c3aed",
  },
  "volume-converter": {
    slug: "volume-converter",
    title: "Volume & Liquid Converter",
    category: "Measurements & Cooking",
    formula: "1 US gal = 3.78541 L = 16 cups = 128 fl oz",
    metricLabel: "Instant Conversion",
    metricValue: "Gallons, Liters, Cups & mL",
    accentHex: "#7c3aed",
  },
  "length-converter": {
    slug: "length-converter",
    title: "Length & Distance Converter",
    category: "Measurements & Geometry",
    formula: "1 ft = 0.3048 m | 1 in = 2.54 cm | 1 mi = 1.60934 km",
    metricLabel: "SI Exact",
    metricValue: "Meters, Feet, Inches & Miles",
    accentHex: "#7c3aed",
  },
  "due-date-calculator": {
    slug: "due-date-calculator",
    title: "Pregnancy Due Date Calculator",
    category: "Baby & Obstetrics",
    formula: "EDD = First Day of LMP + 280 Days (40 Weeks)",
    metricLabel: "Clinical Rule",
    metricValue: "Naegele Rule & Milestones",
    accentHex: "#db2777",
  },
  "distance-calculator": {
    slug: "distance-calculator",
    title: "Distance, Speed & Time",
    category: "Transportation & Physics",
    formula: "Distance = Average Speed * Elapsed Time",
    metricLabel: "Kinematics",
    metricValue: "Miles, Kilometers & ETA",
    accentHex: "#d97706",
  },
  "concert-ticket-calculator": {
    slug: "concert-ticket-calculator",
    title: "Concert Affordability Calculator",
    category: "Entertainment & Budget",
    formula: "Work Hours Needed = (Ticket + Fees + Travel) / Net Hourly Wage",
    metricLabel: "True Cost Audit",
    metricValue: "Fees, Travel & Work Hours",
    accentHex: "#6366f1",
  },
};

const BLOG_OG_SPECS: Record<string, BlogOgSpec> = {
  "how-much-house-can-you-afford": {
    slug: "how-much-house-can-you-afford",
    title: "How Much House Can I Afford? (28/36 Rule)",
    category: "Real Estate & Mortgage",
    chartTitle: "Fannie Mae Monthly Income Allocation Ceilings",
    highlight: "28% Housing Cap / 36% Total Debt Ceiling",
    bars: [
      { label: "Max Housing (PITI)", value: 56, display: "28% Gross" },
      { label: "Max Total Debt (DTI)", value: 72, display: "36% Gross" },
      { label: "Residual Take-Home", value: 88, display: "64% Living/Tax" },
    ],
  },
  "15-vs-30-year-fixed-mortgage": {
    slug: "15-vs-30-year-fixed-mortgage",
    title: "15 vs 30-Year Fixed Mortgage: Cost Comparison",
    category: "Real Estate & Mortgage",
    chartTitle: "$400,000 Loan Lifetime Interest Paid",
    highlight: "$326,396 Lifetime Interest Saved on 15-Yr Term",
    bars: [
      { label: "30-Yr Interest (6.75%)", value: 100, display: "$533,960" },
      { label: "15-Yr Interest (6.00%)", value: 39, display: "$207,564" },
      { label: "5-Yr Equity Built (15-Yr)", value: 65, display: "21.6% Owned" },
    ],
  },
  "federal-income-tax-brackets-2026": {
    slug: "federal-income-tax-brackets-2026",
    title: "2026 Federal Income Tax Brackets & Rates",
    category: "Taxes & Deductions",
    chartTitle: "Effective vs. Marginal Rate ($95k Single Filer)",
    highlight: "22% Marginal Bracket = 13.17% Effective Tax Rate",
    bars: [
      { label: "Marginal Bracket", value: 60, display: "22.0%" },
      { label: "Effective Fed Tax", value: 36, display: "13.2%" },
      { label: "FICA Payroll Tax", value: 21, display: "7.65%" },
    ],
  },
  "healthy-bmi-for-adults": {
    slug: "healthy-bmi-for-adults",
    title: "Healthy BMI for Adults: WHO Ranges & Waist Ratio",
    category: "Health & Fitness",
    chartTitle: "WHO & CDC Adult BMI Classification Scale",
    highlight: "18.5 to 24.9 Normal Range + <0.5 Waist-to-Height Rule",
    bars: [
      { label: "Normal Weight", value: 52, display: "18.5 - 24.9" },
      { label: "Overweight Risk", value: 68, display: "25.0 - 29.9" },
      { label: "Obesity Class I+", value: 88, display: "30.0 & Above" },
    ],
  },
  "calorie-deficit-tdee-fat-loss": {
    slug: "calorie-deficit-tdee-fat-loss",
    title: "Calorie Deficit & TDEE Guide for Fat Loss",
    category: "Health & Fitness",
    chartTitle: "Components of Total Daily Energy Expenditure",
    highlight: "15% to 20% Below TDEE Preserves Lean Muscle Mass",
    bars: [
      { label: "Basal Metabolic (BMR)", value: 70, display: "60% - 70%" },
      { label: "Daily Movement (NEAT)", value: 25, display: "15% - 20%" },
      { label: "Food Thermic Effect", value: 14, display: "8% - 10%" },
    ],
  },
  "power-of-compound-interest": {
    slug: "power-of-compound-interest",
    title: "Power of Compound Interest: Math & Wealth Formula",
    category: "Finance & Wealth",
    chartTitle: "$400/mo Investing at 8%: Early 10 Yrs vs Late 30 Yrs",
    highlight: "$48k Saved Ages 25-35 Beats $144k Saved Ages 35-65",
    bars: [
      { label: "Early Starter (Age 25-35)", value: 100, display: "$658,420" },
      { label: "Late Starter (Age 35-65)", value: 90, display: "$597,447" },
      { label: "Out-of-Pocket Ratio", value: 33, display: "$48k vs $144k" },
    ],
  },
  "20-4-10-car-buying-rule": {
    slug: "20-4-10-car-buying-rule",
    title: "The 20/4/10 Rule for Car Financing & Budget",
    category: "Finance & Wealth",
    chartTitle: "Average Vehicle Value Retention vs Loan Risk",
    highlight: "20% Down / 48-Month Max Term / <=10% Gross Income",
    bars: [
      { label: "Year 1 Value", value: 80, display: "80% Retained" },
      { label: "Year 3 Value", value: 60, display: "60% Retained" },
      { label: "Year 5 Value", value: 40, display: "40% Retained" },
    ],
  },
  "401k-match-retirement-compounding": {
    slug: "401k-match-retirement-compounding",
    title: "401(k) Employer Match & Retirement Compounding",
    category: "Finance & Wealth",
    chartTitle: "30-Year Balance ($75k Income at 7.5% Return)",
    highlight: "+$382,900 Advantage From Capturing Full 6% Match",
    bars: [
      { label: "Full 6% Contribution", value: 100, display: "$765,800" },
      { label: "Half 3% Contribution", value: 50, display: "$382,900" },
      { label: "Instant Match Return", value: 70, display: "50% - 100%" },
    ],
  },
  "small-business-valuation-multiples": {
    slug: "small-business-valuation-multiples",
    title: "How to Value a Small Business: SDE & EBITDA",
    category: "Business & Valuation",
    chartTitle: "Typical Transaction Valuation Multiples",
    highlight: "Normalized Cash Flow Drives Enterprise Value",
    bars: [
      { label: "B2B SaaS (ARR/SDE)", value: 92, display: "4.0x - 8.0x" },
      { label: "Local Trades (SDE)", value: 55, display: "2.5x - 4.0x" },
      { label: "E-Commerce (SDE)", value: 46, display: "2.0x - 3.5x" },
    ],
  },
  "markup-vs-margin-pricing-formula": {
    slug: "markup-vs-margin-pricing-formula",
    title: "Markup vs Margin: Differences & Formulas",
    category: "Business & Valuation",
    chartTitle: "Markup Required to Hit Target Gross Margin",
    highlight: "40% Markup Only Yields a 28.57% Gross Margin",
    bars: [
      { label: "20% Gross Margin", value: 30, display: "25% Markup" },
      { label: "33.3% Gross Margin", value: 55, display: "50% Markup" },
      { label: "50% Keystone Margin", value: 95, display: "100% Markup" },
    ],
  },
};

export function extractCalcSlug(pathOrSlug: string): string {
  const clean = pathOrSlug.split("?")[0].replace(/\/+$/, "");
  const parts = clean.split("/").filter(Boolean);
  return parts[parts.length - 1] || clean;
}

export function getCalcOgUrl(pathOrSlug: string): string {
  const slug = extractCalcSlug(pathOrSlug);
  if (slug === "study-hours-calculator") {
    return `${SITE_URL}/og/study-hours-calculator.png`;
  }
  if (slug === "video-game-hours-calculator") {
    return `${SITE_URL}/og/video-game-hours-calculator.png`;
  }
  return `${SITE_URL}/api/og?type=calc&slug=${encodeURIComponent(slug)}`;
}

export function getBlogOgUrl(slug: string): string {
  return `${SITE_URL}/api/og?type=blog&slug=${encodeURIComponent(slug)}`;
}

export function resolveCalcOgSpec(
  slug: string,
  calculators?: readonly DirectoryCalculator[],
  categoryLookup?: (id: CategoryId) => Category
): CalcOgSpec {
  const clean = extractCalcSlug(slug);
  if (CALC_OG_SPECS[clean]) return CALC_OG_SPECS[clean];

  const found = calculators?.find((c) => c.slug === clean || c.href.endsWith(`/${clean}`));
  if (found) {
    const catLabel = categoryLookup ? categoryLookup(found.category).label : found.category;
    return {
      slug: found.slug,
      title: found.name,
      category: catLabel,
      formula: "Instant Browser Execution & Real-Time Charts",
      metricLabel: "CalcDigi Standard",
      metricValue: "100% Free & Private",
      accentHex: CATEGORY_ACCENTS[found.category] ?? "#059669",
    };
  }

  return {
    slug: clean,
    title: clean
      .split("-")
      .filter(Boolean)
      .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
      .join(" "),
    category: "Online Calculator",
    formula: "Instant Client-Side Precision Math",
    metricLabel: "CalcDigi Suite",
    metricValue: "Verified Benchmark Formulas",
    accentHex: "#059669",
  };
}

export function resolveBlogOgSpec(slug: string, fallbackTitle?: string, fallbackCategory?: string): BlogOgSpec {
  if (BLOG_OG_SPECS[slug]) return BLOG_OG_SPECS[slug];

  const niceTitle =
    fallbackTitle ||
    slug
      .split("-")
      .filter(Boolean)
      .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
      .join(" ");

  return {
    slug,
    title: niceTitle,
    category: fallbackCategory || "CalcDigi Guide",
    chartTitle: "Methodology & Primary Source Benchmarks",
    highlight: "Peer-Reviewed Formula Breakdown & Worked Examples",
    bars: [
      { label: "Formula Derivation", value: 92, display: "Step-by-Step" },
      { label: "Worked Scenarios", value: 84, display: "Verified Math" },
      { label: "Primary Citations", value: 96, display: "2026 Standards" },
    ],
  };
}
