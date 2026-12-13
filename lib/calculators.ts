// The canonical list of every calculator. Navigation, search, footer counts,
// category pages and the homepage explorer all read from here, so add or remove
// calculators in this file only.

export type CategoryId =
  | "health"
  | "finance"
  | "math"
  | "datetime"
  | "housing"
  | "conversion"
  | "electronics"
  | "internet"
  | "education"
  | "weather"
  | "transportation"
  | "food"
  | "business"
  | "science"
  | "physics"
  | "environment"
  | "entertainment"
  | "engineering"
  | "geography"
  | "baby";

export interface Calculator {
  name: string;
  icon: string;
  slug: string;
  category: CategoryId;
  categories?: CategoryId[];
  href: string;
  lastUpdated?: string;
}

export interface DirectoryCalculator extends Calculator {
  categories: CategoryId[];
}

export const DEFAULT_LAST_UPDATED = "2026-11-03";

export interface Category {
  id: CategoryId;
  label: string;
  emoji: string;
  calculators: Calculator[];
}

export const CATEGORIES: Category[] = [
  {
    id: "health",
    label: "Health & Fitness",
    emoji: "🩺",
    calculators: [
      { name: "BMI Calculator", icon: "⚖️", slug: "bmi-calculator", category: "health", href: "/calculators/health/bmi-calculator" },
      { name: "Calorie Calculator", icon: "🥗", slug: "calorie-calculator", category: "health", href: "/calculators/health/calorie-calculator" },
      { name: "TDEE Calculator", icon: "⚡", slug: "tdee-calculator", category: "health", href: "/calculators/health/tdee-calculator" },
      { name: "BMR Calculator", icon: "🔥", slug: "bmr-calculator", category: "health", href: "/calculators/health/bmr-calculator" },
      { name: "Macro Calculator", icon: "🧬", slug: "macro-calculator", category: "health", href: "/calculators/health/macro-calculator" },
      { name: "Ideal Weight Calculator", icon: "🏋️", slug: "ideal-weight-calculator", category: "health", href: "/calculators/health/ideal-weight-calculator" },
      { name: "Body Fat Calculator", icon: "📊", slug: "body-fat-calculator", category: "health", href: "/calculators/health/body-fat-calculator" },
      { name: "Water Intake Calculator", icon: "💧", slug: "water-intake-calculator", category: "health", href: "/calculators/health/water-intake-calculator" },
      { name: "Protein Intake Calculator", icon: "🥩", slug: "protein-intake-calculator", category: "health", href: "/calculators/health/protein-intake-calculator" },
      { name: "Heart Rate Zone Calculator", icon: "❤️", slug: "heart-rate-zone-calculator", category: "health", href: "/calculators/health/heart-rate-zone-calculator" },
      { name: "Weight Loss Calculator", icon: "📉", slug: "weight-loss-calculator", category: "health", href: "/calculators/health/weight-loss-calculator" },
      { name: "Lean Body Mass Calculator", icon: "💪", slug: "lean-body-mass-calculator", category: "health", href: "/calculators/health/lean-body-mass-calculator" },
      { name: "Ovulation Calculator", icon: "📅", slug: "ovulation-calculator", category: "health", href: "/calculators/health/ovulation-calculator" },
      { name: "Sleep Calculator", icon: "😴", slug: "sleep-calculator", category: "health", href: "/calculators/health/sleep-calculator" },
      { name: "Pace Calculator", icon: "🏃", slug: "pace-calculator", category: "health", href: "/calculators/health/pace-calculator" },
      { name: "VO2 Max Calculator", icon: "🫁", slug: "vo2-max-calculator", category: "health", href: "/calculators/health/vo2-max-calculator" },
      { name: "One Rep Max Calculator", icon: "🏋️", slug: "one-rep-max-calculator", category: "health", href: "/calculators/health/one-rep-max-calculator" },
      { name: "Waist to Hip Ratio", icon: "📏", slug: "waist-to-hip-ratio-calculator", category: "health", href: "/calculators/health/waist-to-hip-ratio-calculator" },
      { name: "Blood Pressure Analyzer", icon: "💊", slug: "blood-pressure-calculator", category: "health", href: "/calculators/health/blood-pressure-calculator" },
      { name: "Bra Size Calculator", icon: "👙", slug: "bra-size-calculator", category: "health", href: "/calculators/health/bra-size-calculator" },
      { name: "Period Calculator", icon: "🌸", slug: "period-calculator", category: "health", href: "/calculators/health/period-calculator" },
      { name: "Fertility Calculator", icon: "🌺", slug: "fertility-calculator", category: "health", href: "/calculators/health/fertility-calculator" },
      { name: "Baby Weight Calculator", icon: "👶", slug: "baby-weight-calculator", category: "health", href: "/calculators/baby/baby-weight-percentile-calculator" },
      { name: "Child Height Predictor", icon: "📐", slug: "child-height-predictor", category: "health", href: "/calculators/health/child-height-predictor" },
      { name: "Pushup Fitness Test", icon: "💪", slug: "pushup-test-calculator", category: "health", href: "/calculators/health/pushup-test-calculator" },
      { name: "Swim Pace Calculator", icon: "🏊", slug: "swim-pace-calculator", category: "health", href: "/calculators/health/swim-pace-calculator" },
      { name: "Cycling Calculator", icon: "🚴", slug: "cycling-calculator", category: "health", href: "/calculators/health/cycling-calculator" },
      { name: "Calorie Burn Calculator", icon: "🔥", slug: "calorie-burn-calculator", category: "health", href: "/calculators/health/calorie-burn-calculator" },
      { name: "Steps to Calories", icon: "👟", slug: "steps-to-calories-calculator", category: "health", href: "/calculators/health/steps-to-calories-calculator" },
      { name: "Intermittent Fasting", icon: "⏱️", slug: "intermittent-fasting-calculator", category: "health", href: "/calculators/health/intermittent-fasting-calculator" },
      { name: "Alcohol Unit Calculator", icon: "🍷", slug: "alcohol-unit-calculator", category: "health", href: "/calculators/health/alcohol-unit-calculator" },
      { name: "Smoking Cost Calculator", icon: "🚬", slug: "smoking-cost-calculator", category: "health", href: "/calculators/health/smoking-cost-calculator" },
      { name: "Waist to Height Ratio", icon: "📏", slug: "waist-to-height-ratio-calculator", category: "health", href: "/calculators/health/waist-to-height-ratio-calculator" },
      { name: "Body Shape Calculator", icon: "👤", slug: "body-shape-calculator", category: "health", href: "/calculators/health/body-shape-calculator" },
    ],
  },
  {
    id: "finance",
    label: "Finance & Money",
    emoji: "💰",
    calculators: [
      { name: "Mortgage Calculator", icon: "🏠", slug: "mortgage-calculator", category: "finance", href: "/calculators/finance/mortgage-calculator" },
      { name: "Loan Calculator", icon: "💰", slug: "loan-calculator", category: "finance", href: "/calculators/finance/loan-calculator" },
      { name: "Auto Loan Calculator", icon: "🚗", slug: "auto-loan-calculator", category: "finance", href: "/calculators/finance/auto-loan-calculator" },
      { name: "Credit Card Payoff", icon: "💳", slug: "credit-card-payoff-calculator", category: "finance", href: "/calculators/finance/credit-card-payoff-calculator" },
      { name: "Compound Interest", icon: "📈", slug: "compound-interest-calculator", category: "finance", href: "/calculators/finance/compound-interest-calculator" },
      { name: "Savings Calculator", icon: "🏦", slug: "savings-calculator", category: "finance", href: "/calculators/finance/savings-calculator" },
      { name: "Retirement Calculator", icon: "🌅", slug: "retirement-calculator", category: "finance", href: "/calculators/finance/retirement-calculator" },
      { name: "Tax Calculator", icon: "📋", slug: "tax-calculator", category: "finance", href: "/calculators/finance/tax-calculator" },
      { name: "Salary Calculator", icon: "💼", slug: "salary-calculator", category: "finance", href: "/calculators/finance/salary-calculator" },
      { name: "Inflation Calculator", icon: "📊", slug: "inflation-calculator", category: "finance", href: "/calculators/finance/inflation-calculator" },
      { name: "Investment Calculator", icon: "📈", slug: "investment-calculator", category: "finance", href: "/calculators/finance/investment-calculator" },
      { name: "Budget Calculator", icon: "📊", slug: "budget-calculator", category: "finance", href: "/calculators/finance/budget-calculator" },
      { name: "Net Worth Calculator", icon: "💰", slug: "net-worth-calculator", category: "finance", href: "/calculators/finance/net-worth-calculator" },
      { name: "ROI Calculator", icon: "📈", slug: "roi-calculator", category: "finance", href: "/calculators/business/roi-calculator" },
      { name: "Down Payment Calculator", icon: "🏡", slug: "down-payment-calculator", category: "finance", href: "/calculators/housing/down-payment-calculator" },
      { name: "Debt Payoff Calculator", icon: "💳", slug: "debt-payoff-calculator", category: "finance", href: "/calculators/finance/debt-payoff-calculator" },
      { name: "Emergency Fund Calculator", icon: "🆘", slug: "emergency-fund-calculator", category: "finance", href: "/calculators/finance/emergency-fund-calculator" },
      { name: "401k Calculator", icon: "💼", slug: "401k-calculator", category: "finance", href: "/calculators/finance/401k-calculator" },
      { name: "Sales Tax Calculator", icon: "🧾", slug: "sales-tax-calculator", category: "finance", href: "/calculators/business/sales-tax-calculator" },
      { name: "APR Calculator", icon: "📑", slug: "apr-calculator", category: "finance", href: "/calculators/finance/apr-calculator" },
      { name: "Dividend Calculator", icon: "💵", slug: "dividend-calculator", category: "finance", href: "/calculators/finance/dividend-calculator" },
      { name: "Currency Converter", icon: "💱", slug: "currency-converter", category: "finance", href: "/calculators/finance/currency-converter" },
      { name: "PayPal Fee Calculator", icon: "💸", slug: "paypal-fee-calculator", category: "finance", href: "/calculators/finance/paypal-fee-calculator" },
      { name: "Hourly to Salary", icon: "⏰", slug: "hourly-to-salary-calculator", category: "finance", href: "/calculators/finance/hourly-to-salary-calculator" },
      { name: "Take Home Pay", icon: "💵", slug: "take-home-pay-calculator", category: "finance", href: "/calculators/finance/take-home-pay-calculator" },
      { name: "Roth IRA Calculator", icon: "💼", slug: "roth-ira-calculator", category: "finance", href: "/calculators/finance/roth-ira-calculator" },
      { name: "CD Calculator", icon: "🏦", slug: "cd-calculator", category: "finance", href: "/calculators/finance/cd-calculator" },
      { name: "APY Calculator", icon: "📈", slug: "apy-calculator", category: "finance", href: "/calculators/finance/apy-calculator" },
      { name: "Rent vs Buy Calculator", icon: "⚖️", slug: "rent-vs-buy-calculator", category: "finance", href: "/calculators/housing/rent-vs-buy-calculator" },
      { name: "Home Affordability", icon: "🏡", slug: "home-affordability-calculator", category: "finance", href: "/calculators/housing/home-affordability-calculator" },
      { name: "Stock Return Calculator", icon: "📊", slug: "stock-return-calculator", category: "finance", href: "/calculators/finance/stock-return-calculator" },
      { name: "Crypto Profit Calculator", icon: "₿", slug: "crypto-profit-calculator", category: "finance", href: "/calculators/finance/crypto-profit-calculator" },
      { name: "Freelancer Tax Calculator", icon: "📋", slug: "freelancer-tax-calculator", category: "finance", href: "/calculators/finance/freelancer-tax-calculator" },
      { name: "Business Profit Calculator", icon: "💼", slug: "business-profit-calculator", category: "finance", href: "/calculators/finance/business-profit-calculator" },
      { name: "VAT Calculator", icon: "🧾", slug: "vat-calculator", category: "finance", href: "/calculators/finance/vat-calculator" },
      { name: "Social Security Calculator", icon: "🛡️", slug: "social-security-calculator", category: "finance", href: "/calculators/finance/social-security-calculator" },
      { name: "Child Support Calculator", icon: "👶", slug: "child-support-calculator", category: "finance", href: "/calculators/finance/child-support-calculator" },
      { name: "Alimony Calculator", icon: "💑", slug: "alimony-calculator", category: "finance", href: "/calculators/finance/alimony-calculator" },
      { name: "College Savings Calculator", icon: "🎓", slug: "college-savings-calculator", category: "finance", href: "/calculators/finance/college-savings-calculator" },
      { name: "Break Even Calculator", icon: "⚖️", slug: "break-even-calculator", category: "finance", href: "/calculators/business/break-even-calculator" },
    ],
  },
  {
    id: "math",
    label: "Math & Statistics",
    emoji: "📐",
    calculators: [
      { name: "Percentage Calculator", icon: "%", slug: "percentage-calculator", category: "math", href: "/calculators/math/percentage-calculator" },
      { name: "Fraction Calculator", icon: "½", slug: "fraction-calculator", category: "math", href: "/calculators/math/fraction-calculator" },
      { name: "Scientific Calculator", icon: "🔬", slug: "scientific-calculator", category: "math", href: "/calculators/math/scientific-calculator" },
      { name: "Average Calculator", icon: "📐", slug: "average-calculator", category: "math", href: "/calculators/math/average-calculator" },
      { name: "Ratio Calculator", icon: "⚖️", slug: "ratio-calculator", category: "math", href: "/calculators/math/ratio-calculator" },
      { name: "Probability Calculator", icon: "🎲", slug: "probability-calculator", category: "math", href: "/calculators/math/probability-calculator" },
      { name: "Square Root Calculator", icon: "√", slug: "square-root-calculator", category: "math", href: "/calculators/math/square-root-calculator" },
      { name: "Exponent Calculator", icon: "📈", slug: "exponent-calculator", category: "math", href: "/calculators/math/exponent-calculator" },
      { name: "Logarithm Calculator", icon: "📊", slug: "logarithm-calculator", category: "math", href: "/calculators/math/logarithm-calculator" },
      { name: "Quadratic Equation Solver", icon: "🔢", slug: "quadratic-equation-calculator", category: "math", href: "/calculators/math/quadratic-equation-calculator" },
      { name: "Triangle Calculator", icon: "🔺", slug: "triangle-calculator", category: "math", href: "/calculators/math/triangle-calculator" },
      { name: "Area Calculator", icon: "📐", slug: "area-calculator", category: "math", href: "/calculators/math/area-calculator" },
      { name: "Volume Calculator", icon: "🧊", slug: "volume-calculator", category: "math", href: "/calculators/math/volume-calculator" },
      { name: "Standard Deviation Calculator", icon: "📉", slug: "standard-deviation-calculator", category: "math", href: "/calculators/math/standard-deviation-calculator" },
      { name: "Roman Numeral Converter", icon: "🏛️", slug: "roman-numeral-converter", category: "math", href: "/calculators/math/roman-numeral-converter" },
      { name: "GCF Calculator", icon: "🔢", slug: "gcf-calculator", category: "math", href: "/calculators/math/gcf-calculator" },
      { name: "LCM Calculator", icon: "📐", slug: "lcm-calculator", category: "math", href: "/calculators/math/lcm-calculator" },
      { name: "Prime Number Checker", icon: "🔍", slug: "prime-number-checker", category: "math", href: "/calculators/math/prime-number-checker" },
      { name: "Factorial Calculator", icon: "❗", slug: "factorial-calculator", category: "math", href: "/calculators/math/factorial-calculator" },
      { name: "Permutation Calculator", icon: "🔀", slug: "permutation-calculator", category: "math", href: "/calculators/math/permutation-calculator" },
      { name: "Combination Calculator", icon: "🎯", slug: "combination-calculator", category: "math", href: "/calculators/math/combination-calculator" },
      { name: "Matrix Calculator", icon: "🔲", slug: "matrix-calculator", category: "math", href: "/calculators/math/matrix-calculator" },
      { name: "Decimal to Fraction", icon: "½", slug: "decimal-to-fraction-calculator", category: "math", href: "/calculators/math/decimal-to-fraction-calculator" },
      { name: "Percentage Change", icon: "📈", slug: "percentage-change-calculator", category: "math", href: "/calculators/math/percentage-change-calculator" },
      { name: "Long Division Calculator", icon: "➗", slug: "long-division-calculator", category: "math", href: "/calculators/math/long-division-calculator" },
      { name: "Absolute Value Calculator", icon: "||", slug: "absolute-value-calculator", category: "math", href: "/calculators/math/absolute-value-calculator" },
      { name: "Rounding Calculator", icon: "🔢", slug: "rounding-calculator", category: "math", href: "/calculators/math/rounding-calculator" },
      { name: "Significant Figures", icon: "🔬", slug: "significant-figures-calculator", category: "math", href: "/calculators/math/significant-figures-calculator" },
      { name: "Median Calculator", icon: "📊", slug: "median-calculator", category: "math", href: "/calculators/math/median-calculator" },
      { name: "Variance Calculator", icon: "📉", slug: "variance-calculator", category: "math", href: "/calculators/math/variance-calculator" },
      { name: "Random Number Generator", icon: "🎲", slug: "random-number-generator", category: "math", href: "/calculators/math/random-number-generator" },
      { name: "Percent Error Calculator", icon: "📏", slug: "percent-error-calculator", category: "math", href: "/calculators/math/percent-error-calculator" },
      { name: "Binary Calculator", icon: "0️⃣", slug: "binary-calculator", category: "math", href: "/calculators/math/binary-calculator" },
      { name: "Hex Calculator", icon: "#️⃣", slug: "hex-calculator", category: "math", href: "/calculators/math/hex-calculator" },
      { name: "Factor Calculator", icon: "🧮", slug: "factor-calculator", category: "math", href: "/calculators/math/factor-calculator" },
      { name: "Scientific Notation Calculator", icon: "🔟", slug: "scientific-notation-calculator", category: "math", href: "/calculators/math/scientific-notation-calculator" },
      { name: "Big Number Calculator", icon: "💯", slug: "big-number-calculator", category: "math", href: "/calculators/math/big-number-calculator" },
      { name: "Number Sequence Calculator", icon: "🔗", slug: "number-sequence-calculator", category: "math", href: "/calculators/math/number-sequence-calculator" },
      { name: "Sample Size Calculator", icon: "📋", slug: "sample-size-calculator", category: "math", href: "/calculators/math/sample-size-calculator" },
      { name: "Z-Score Calculator", icon: "📈", slug: "z-score-calculator", category: "math", href: "/calculators/math/z-score-calculator" },
      { name: "Confidence Interval Calculator", icon: "🎯", slug: "confidence-interval-calculator", category: "math", href: "/calculators/math/confidence-interval-calculator" },
      { name: "Slope Calculator", icon: "📉", slug: "slope-calculator", category: "math", href: "/calculators/math/slope-calculator" },
      { name: "Distance Formula Calculator", icon: "📍", slug: "distance-formula-calculator", category: "math", href: "/calculators/math/distance-formula-calculator" },
      { name: "Circle Calculator", icon: "⭕", slug: "circle-calculator", category: "math", href: "/calculators/math/circle-calculator" },
      { name: "Surface Area Calculator", icon: "📦", slug: "surface-area-calculator", category: "math", href: "/calculators/math/surface-area-calculator" },
      { name: "Pythagorean Theorem Calculator", icon: "🔺", slug: "pythagorean-theorem-calculator", category: "math", href: "/calculators/math/pythagorean-theorem-calculator" },
    ],
  },
  {
    id: "datetime",
    label: "Date & Time",
    emoji: "📅",
    calculators: [
      { name: "Age Calculator", icon: "🎂", slug: "age-calculator", category: "datetime", href: "/calculators/datetime/age-calculator" },
      { name: "Date Difference Calculator", icon: "📅", slug: "date-difference-calculator", category: "datetime", href: "/calculators/datetime/date-difference-calculator" },
      { name: "Time Calculator", icon: "⏱️", slug: "time-calculator", category: "datetime", href: "/calculators/datetime/time-calculator" },
      { name: "Days Until Calculator", icon: "⏳", slug: "days-until-calculator", category: "datetime", href: "/calculators/datetime/days-until-calculator" },
      { name: "Workdays Calculator", icon: "💼", slug: "workdays-calculator", category: "datetime", href: "/calculators/datetime/workdays-calculator" },
      { name: "Time Zone Converter", icon: "🌍", slug: "time-zone-converter", category: "datetime", href: "/calculators/datetime/time-zone-converter" },
      { name: "Birthday Calculator", icon: "🎉", slug: "birthday-calculator", category: "datetime", href: "/calculators/datetime/birthday-calculator" },
      { name: "Unix Timestamp Converter", icon: "🖥️", slug: "unix-timestamp-converter", category: "datetime", href: "/calculators/datetime/unix-timestamp-converter" },
      { name: "Week Number Calculator", icon: "📆", slug: "week-number-calculator", category: "datetime", href: "/calculators/datetime/week-number-calculator" },
      { name: "Leap Year Calculator", icon: "🗓️", slug: "leap-year-calculator", category: "datetime", href: "/calculators/datetime/leap-year-calculator" },
      { name: "Day of Week Calculator", icon: "📋", slug: "date-to-day-calculator", category: "datetime", href: "/calculators/datetime/date-to-day-calculator" },
      { name: "Time Duration Calculator", icon: "⏰", slug: "time-duration-calculator", category: "datetime", href: "/calculators/datetime/time-duration-calculator" },
      { name: "Month Calculator", icon: "📆", slug: "month-calculator", category: "datetime", href: "/calculators/datetime/month-calculator" },
      { name: "Year Calculator", icon: "📅", slug: "year-calculator", category: "datetime", href: "/calculators/datetime/year-calculator" },
    ],
  },
  {
    id: "housing",
    label: "Housing & Building",
    emoji: "🏠",
    calculators: [
      { name: "Home Affordability Calculator", icon: "🏡", slug: "home-affordability-calculator", category: "housing", href: "/calculators/housing/home-affordability-calculator" },
      { name: "Rent vs Buy Calculator", icon: "🔑", slug: "rent-vs-buy-calculator", category: "housing", href: "/calculators/housing/rent-vs-buy-calculator" },
      { name: "Property Tax Calculator", icon: "🧾", slug: "property-tax-calculator", category: "housing", href: "/calculators/housing/property-tax-calculator" },
      { name: "Down Payment Calculator", icon: "💰", slug: "down-payment-calculator", category: "housing", href: "/calculators/housing/down-payment-calculator" },
      { name: "Refinance Calculator", icon: "🔄", slug: "refinance-calculator", category: "housing", href: "/calculators/housing/refinance-calculator" },
      { name: "Square Footage Calculator", icon: "📐", slug: "square-footage-calculator", category: "housing", href: "/calculators/housing/square-footage-calculator" },
      { name: "Rent Affordability Calculator", icon: "🏘️", slug: "rent-calculator", category: "housing", href: "/calculators/housing/rent-calculator" },
      { name: "Flooring Calculator", icon: "🧱", slug: "flooring-calculator", category: "housing", href: "/calculators/housing/flooring-calculator" },
      { name: "Paint Calculator", icon: "🎨", slug: "paint-calculator", category: "housing", href: "/calculators/housing/paint-calculator" },
      { name: "Renovation Cost Calculator", icon: "🔨", slug: "renovation-cost-calculator", category: "housing", href: "/calculators/housing/renovation-cost-calculator" },
      { name: "Room Area Calculator", icon: "📏", slug: "room-area-calculator", category: "housing", href: "/calculators/housing/room-area-calculator" },
      { name: "Fence Cost Calculator", icon: "🚧", slug: "fence-cost-calculator", category: "housing", href: "/calculators/housing/fence-cost-calculator" },
      { name: "Home Equity Calculator", icon: "💎", slug: "home-equity-calculator", category: "housing", href: "/calculators/housing/home-equity-calculator" },
      { name: "Concrete Calculator", icon: "🏗️", slug: "concrete-calculator", category: "housing", href: "/calculators/housing/concrete-calculator" },
      { name: "Roof Area Calculator", icon: "🏚️", slug: "roof-area-calculator", category: "housing", href: "/calculators/housing/roof-area-calculator" },
      { name: "Land Area Calculator", icon: "🌍", slug: "land-area-calculator", category: "housing", href: "/calculators/housing/land-area-calculator" },
      { name: "Electricity Cost Calculator", icon: "⚡", slug: "electricity-cost-calculator", category: "housing", href: "/calculators/housing/electricity-cost-calculator" },
    ],
  },
  {
    id: "conversion",
    label: "Measurements & Conversions",
    emoji: "📏",
    calculators: [
      { name: "Length Converter", icon: "📏", slug: "length-converter", category: "conversion", href: "/calculators/measurements/length-converter" },
      { name: "Weight Converter", icon: "⚖️", slug: "weight-converter", category: "conversion", href: "/calculators/measurements/weight-converter" },
      { name: "Temperature Converter", icon: "🌡️", slug: "temperature-converter", category: "conversion", href: "/calculators/measurements/temperature-converter" },
      { name: "Volume Converter", icon: "🥄", slug: "volume-converter", category: "conversion", href: "/calculators/measurements/volume-converter" },
      { name: "Speed Converter", icon: "🚀", slug: "speed-converter", category: "conversion", href: "/calculators/measurements/speed-converter" },
      { name: "Area Converter", icon: "📐", slug: "area-converter", category: "conversion", href: "/calculators/measurements/area-converter" },
      { name: "Pressure Converter", icon: "💨", slug: "pressure-converter", category: "conversion", href: "/calculators/measurements/pressure-converter" },
      { name: "Energy Converter", icon: "⚡", slug: "energy-converter", category: "conversion", href: "/calculators/measurements/energy-converter" },
      { name: "Power Converter", icon: "💪", slug: "power-converter", category: "conversion", href: "/calculators/measurements/power-converter" },
      { name: "Data Storage Converter", icon: "💾", slug: "data-storage-converter", category: "conversion", href: "/calculators/measurements/data-storage-converter" },
      { name: "Time Converter", icon: "⏱️", slug: "time-converter", category: "conversion", href: "/calculators/measurements/time-converter" },
      { name: "Angle Converter", icon: "📐", slug: "angle-converter", category: "conversion", href: "/calculators/measurements/angle-converter" },
      { name: "Fuel Economy Converter", icon: "⛽", slug: "fuel-economy-converter", category: "conversion", href: "/calculators/measurements/fuel-economy-converter" },
      { name: "Cooking Measurement Converter", icon: "🍳", slug: "cooking-measurement-converter", category: "conversion", href: "/calculators/measurements/cooking-measurement-converter" },
      { name: "Shoe Size Converter", icon: "👟", slug: "shoe-size-converter", category: "conversion", href: "/calculators/measurements/shoe-size-converter" },
      { name: "Clothing Size Converter", icon: "👕", slug: "clothing-size-converter", category: "conversion", href: "/calculators/measurements/clothing-size-converter" },
      { name: "Number System Converter", icon: "🔢", slug: "number-system-converter", category: "conversion", href: "/calculators/measurements/number-system-converter" },
      { name: "Currency Converter", icon: "💱", slug: "currency-converter", category: "conversion", href: "/calculators/finance/currency-converter" },
      { name: "Roman Numeral Converter", icon: "🏛️", slug: "roman-numeral-converter", category: "conversion", href: "/calculators/math/roman-numeral-converter" },
      { name: "Torque Converter", icon: "🔧", slug: "torque-converter", category: "conversion", href: "/calculators/measurements/torque-converter" },
    ],
  },
  {
    id: "electronics",
    label: "Electronics & Engineering",
    emoji: "⚡",
    calculators: [
      { name: "Ohm's Law Calculator", icon: "⚡", slug: "ohms-law-calculator", category: "electronics", href: "/calculators/electronics/ohms-law-calculator" },
      { name: "Resistor Color Code Calculator", icon: "🎨", slug: "resistor-color-code-calculator", category: "electronics", href: "/calculators/electronics/resistor-color-code-calculator" },
      { name: "Battery Life Calculator", icon: "🔋", slug: "battery-life-calculator", category: "electronics", href: "/calculators/electronics/battery-life-calculator" },
      { name: "Power Calculator", icon: "🔌", slug: "power-calculator", category: "electronics", href: "/calculators/electronics/power-calculator" },
      { name: "LED Resistor Calculator", icon: "💡", slug: "led-resistor-calculator", category: "electronics", href: "/calculators/electronics/led-resistor-calculator" },
      { name: "Frequency Calculator", icon: "📡", slug: "frequency-calculator", category: "electronics", href: "/calculators/electronics/frequency-calculator" },
      { name: "Capacitor Calculator", icon: "⚙️", slug: "capacitor-calculator", category: "electronics", href: "/calculators/electronics/capacitor-calculator" },
      { name: "Inductor Calculator", icon: "🔁", slug: "inductor-calculator", category: "electronics", href: "/calculators/electronics/inductor-calculator" },
      { name: "Voltage Divider Calculator", icon: "🔽", slug: "voltage-divider-calculator", category: "electronics", href: "/calculators/electronics/voltage-divider-calculator" },
      { name: "Transformer Calculator", icon: "🔄", slug: "transformer-calculator", category: "electronics", href: "/calculators/electronics/transformer-calculator" },
      { name: "Wire Gauge Calculator", icon: "🔧", slug: "wire-gauge-calculator", category: "electronics", href: "/calculators/electronics/wire-gauge-calculator" },
      { name: "Solar Panel Calculator", icon: "☀️", slug: "solar-panel-calculator", category: "electronics", href: "/calculators/electronics/solar-panel-calculator" },
      { name: "Three Phase Power Calculator", icon: "⚡", slug: "three-phase-power-calculator", category: "electronics", href: "/calculators/electronics/three-phase-power-calculator" },
      { name: "Decibel Calculator", icon: "🔊", slug: "decibel-calculator", category: "electronics", href: "/calculators/electronics/decibel-calculator" },
      { name: "RC Time Constant Calculator", icon: "⏱️", slug: "rc-time-constant-calculator", category: "electronics", href: "/calculators/electronics/rc-time-constant-calculator" },
    ],
  },
  {
    id: "internet",
    label: "Internet & Technology",
    emoji: "🌐",
    calculators: [
      { name: "Internet Speed Calculator", icon: "🌐", slug: "internet-speed-calculator", category: "internet", href: "/calculators/internet/internet-speed-calculator" },
      { name: "Download Time Calculator", icon: "⬇️", slug: "download-time-calculator", category: "internet", href: "/calculators/internet/download-time-calculator" },
      { name: "Bandwidth Calculator", icon: "📊", slug: "bandwidth-calculator", category: "internet", href: "/calculators/internet/bandwidth-calculator" },
      { name: "IP Subnet Calculator", icon: "🔗", slug: "ip-subnet-calculator", category: "internet", href: "/calculators/internet/ip-subnet-calculator" },
      { name: "Data Usage Calculator", icon: "📡", slug: "data-usage-calculator", category: "internet", href: "/calculators/internet/data-usage-calculator" },
      { name: "Email Size Calculator", icon: "📧", slug: "email-size-calculator", category: "internet", href: "/calculators/internet/email-size-calculator" },
      { name: "Cloud Storage Calculator", icon: "☁️", slug: "cloud-storage-calculator", category: "internet", href: "/calculators/internet/cloud-storage-calculator" },
      { name: "Ping & Latency Calculator", icon: "🏓", slug: "ping-latency-calculator", category: "internet", href: "/calculators/internet/ping-latency-calculator" },
      { name: "VPN Speed Calculator", icon: "🔒", slug: "vpn-speed-calculator", category: "internet", href: "/calculators/internet/vpn-speed-calculator" },
      { name: "Streaming Quality Calculator", icon: "📺", slug: "streaming-quality-calculator", category: "internet", href: "/calculators/internet/streaming-quality-calculator" },
      { name: "Server Uptime Calculator", icon: "🖥️", slug: "server-uptime-calculator", category: "internet", href: "/calculators/internet/server-uptime-calculator" },
      { name: "Website Load Time Calculator", icon: "⚡", slug: "website-load-time-calculator", category: "internet", href: "/calculators/internet/website-load-time-calculator" },
    ],
  },
  {
    id: "education",
    label: "Education & School",
    emoji: "🎓",
    calculators: [
      { name: "GPA Calculator", icon: "🎓", slug: "gpa-calculator", category: "education", href: "/calculators/education/gpa-calculator" },
      { name: "Grade Calculator", icon: "📊", slug: "grade-calculator", category: "education", href: "/calculators/education/grade-calculator" },
      { name: "Final Grade Calculator", icon: "🏁", slug: "final-grade-calculator", category: "education", href: "/calculators/education/final-grade-calculator" },
      { name: "Percentage Grade Calculator", icon: "📝", slug: "percentage-grade-calculator", category: "education", href: "/calculators/education/percentage-grade-calculator" },
      { name: "CGPA Calculator", icon: "📈", slug: "cgpa-calculator", category: "education", href: "/calculators/education/cgpa-calculator" },
      { name: "Test Score Calculator", icon: "✏️", slug: "test-score-calculator", category: "education", href: "/calculators/education/test-score-calculator" },
      { name: "Study Hours Calculator", icon: "⏱️", slug: "study-hours-calculator", category: "education", href: "/calculators/education/study-hours-calculator" },
      { name: "Reading Speed Calculator", icon: "📖", slug: "reading-speed-calculator", category: "education", href: "/calculators/education/reading-speed-calculator" },
      { name: "College Cost Calculator", icon: "🏫", slug: "college-cost-calculator", category: "education", href: "/calculators/education/college-cost-calculator" },
      { name: "Student Loan Calculator", icon: "💰", slug: "student-loan-calculator", category: "education", href: "/calculators/education/student-loan-calculator" },
      { name: "Scholarship Calculator", icon: "🏅", slug: "scholarship-calculator", category: "education", href: "/calculators/education/scholarship-calculator" },
      { name: "SAT Score Calculator", icon: "📋", slug: "sat-score-calculator", category: "education", href: "/calculators/education/sat-score-calculator" },
      { name: "ACT Score Calculator", icon: "📋", slug: "act-score-calculator", category: "education", href: "/calculators/education/act-score-calculator" },
      { name: "Class Rank Calculator", icon: "🏆", slug: "class-rank-calculator", category: "education", href: "/calculators/education/class-rank-calculator" },
      { name: "Attendance Calculator", icon: "📅", slug: "attendance-calculator", category: "education", href: "/calculators/education/attendance-calculator" },
    ],
  },
  {
    id: "weather",
    label: "Weather & Nature",
    emoji: "🌤️",
    calculators: [
      { name: "Heat Index Calculator", icon: "🌡️", slug: "heat-index-calculator", category: "weather", href: "/calculators/weather/heat-index-calculator" },
      { name: "Wind Chill Calculator", icon: "🌬️", slug: "wind-chill-calculator", category: "weather", href: "/calculators/weather/wind-chill-calculator" },
      { name: "Dew Point Calculator", icon: "💧", slug: "dew-point-calculator", category: "weather", href: "/calculators/weather/dew-point-calculator" },
      { name: "UV Index Calculator", icon: "☀️", slug: "uv-index-calculator", category: "weather", href: "/calculators/weather/uv-index-calculator" },
      { name: "Rainfall Calculator", icon: "🌧️", slug: "rainfall-calculator", category: "weather", href: "/calculators/weather/rainfall-calculator" },
      { name: "Snowfall Calculator", icon: "❄️", slug: "snowfall-calculator", category: "weather", href: "/calculators/weather/snowfall-calculator" },
      { name: "Humidity Calculator", icon: "💨", slug: "humidity-calculator", category: "weather", href: "/calculators/weather/humidity-calculator" },
      { name: "Lightning Distance Calculator", icon: "⚡", slug: "severe-weather-calculator", category: "weather", href: "/calculators/weather/severe-weather-calculator" },
    ],
  },
  {
    id: "transportation",
    label: "Transportation & Travel",
    emoji: "🚗",
    calculators: [
      { name: "Fuel Cost Calculator", icon: "⛽", slug: "fuel-cost-calculator", category: "transportation", href: "/calculators/transportation/fuel-cost-calculator" },
      { name: "MPG Calculator", icon: "📊", slug: "mpg-calculator", category: "transportation", href: "/calculators/transportation/mpg-calculator" },
      { name: "Road Trip Cost Calculator", icon: "🛣️", slug: "road-trip-cost-calculator", category: "transportation", href: "/calculators/transportation/road-trip-cost-calculator" },
      { name: "Car Depreciation Calculator", icon: "📉", slug: "car-depreciation-calculator", category: "transportation", href: "/calculators/transportation/car-depreciation-calculator" },
      { name: "EV Savings Calculator", icon: "🔋", slug: "ev-savings-calculator", category: "transportation", href: "/calculators/transportation/ev-savings-calculator" },
      { name: "Commute Cost Calculator", icon: "🏙️", slug: "commute-cost-calculator", category: "transportation", href: "/calculators/transportation/commute-cost-calculator" },
      { name: "Speed Distance Time", icon: "⏱️", slug: "speed-distance-time-calculator", category: "transportation", href: "/calculators/transportation/speed-distance-time-calculator" },
      { name: "Car Payment Calculator", icon: "💳", slug: "car-payment-calculator", category: "transportation", href: "/calculators/transportation/car-payment-calculator" },
      { name: "Tire Size Calculator", icon: "🔵", slug: "tire-size-calculator", category: "transportation", href: "/calculators/transportation/tire-size-calculator" },
      { name: "Flight Time Calculator", icon: "✈️", slug: "flight-time-calculator", category: "transportation", href: "/calculators/transportation/flight-time-calculator" },
      { name: "Parking Cost Calculator", icon: "🅿️", slug: "parking-cost-calculator", category: "transportation", href: "/calculators/transportation/parking-cost-calculator" },
      { name: "Toll Cost Calculator", icon: "🛣️", slug: "toll-cost-calculator", category: "transportation", href: "/calculators/transportation/toll-cost-calculator" },
      { name: "Bike Pace Calculator", icon: "🚴", slug: "bike-pace-calculator", category: "transportation", href: "/calculators/transportation/bike-pace-calculator" },
      { name: "Distance Calculator", icon: "📍", slug: "distance-calculator", category: "transportation", href: "/calculators/transportation/distance-calculator" },
      { name: "Moving Cost Calculator", icon: "📦", slug: "moving-cost-calculator", category: "transportation", href: "/calculators/transportation/moving-cost-calculator" },
    ],
  },
  {
    id: "food",
    label: "Food & Cooking",
    emoji: "🍕",
    calculators: [
      { name: "Recipe Scaler", icon: "🍽️", slug: "recipe-scaler", category: "food", href: "/calculators/food/recipe-scaler" },
      { name: "Cooking Conversion Calculator", icon: "🔄", slug: "cooking-conversion-calculator", category: "food", href: "/calculators/food/cooking-conversion-calculator" },
      { name: "Food Cost Calculator", icon: "💰", slug: "food-cost-calculator", category: "food", href: "/calculators/food/food-cost-calculator" },
      { name: "Cooking Time Calculator", icon: "⏱️", slug: "cooking-time-calculator", category: "food", href: "/calculators/food/cooking-time-calculator" },
      { name: "Nutrition Calculator", icon: "🥗", slug: "nutrition-calculator", category: "food", href: "/calculators/food/nutrition-calculator" },
      { name: "Tip Calculator", icon: "🧾", slug: "tip-calculator", category: "food", href: "/calculators/food/tip-calculator" },
      { name: "Alcohol Unit Calculator", icon: "🍺", slug: "alcohol-unit-calculator", category: "food", href: "/calculators/health/alcohol-unit-calculator" },
      { name: "Caffeine Calculator", icon: "☕", slug: "coffee-caffeine-calculator", category: "food", href: "/calculators/food/coffee-caffeine-calculator" },
      { name: "Baking Substitution Calculator", icon: "🧁", slug: "baking-substitution-calculator", category: "food", href: "/calculators/food/baking-substitution-calculator" },
      { name: "Calorie Burn Calculator", icon: "🔥", slug: "calorie-burn-calculator", category: "food", href: "/calculators/health/calorie-burn-calculator" },
    ],
  },
  {
    id: "business",
    label: "Business & Entrepreneurship",
    emoji: "💼",
    calculators: [
      { name: "ROI Calculator", icon: "📈", slug: "roi-calculator", category: "business", href: "/calculators/business/roi-calculator" },
      { name: "Break Even Calculator", icon: "⚖️", slug: "break-even-calculator", category: "business", href: "/calculators/business/break-even-calculator" },
      { name: "Profit Margin Calculator", icon: "💹", slug: "profit-margin-calculator", category: "business", href: "/calculators/business/profit-margin-calculator" },
      { name: "Markup Calculator", icon: "🏷️", slug: "markup-calculator", category: "business", href: "/calculators/business/markup-calculator" },
      { name: "Discount Calculator", icon: "🎯", slug: "discount-calculator", category: "business", href: "/calculators/business/discount-calculator" },
      { name: "Sales Tax Calculator", icon: "🧾", slug: "sales-tax-calculator", category: "business", href: "/calculators/business/sales-tax-calculator" },
      { name: "Invoice Calculator", icon: "📄", slug: "invoice-calculator", category: "business", href: "/calculators/business/invoice-calculator" },
      { name: "Freelance Rate Calculator", icon: "💻", slug: "freelance-rate-calculator", category: "business", href: "/calculators/business/freelance-rate-calculator" },
      { name: "CAC Calculator", icon: "📊", slug: "cac-calculator", category: "business", href: "/calculators/business/cac-calculator" },
      { name: "LTV Calculator", icon: "♾️", slug: "ltv-calculator", category: "business", href: "/calculators/business/ltv-calculator" },
      { name: "Burn Rate Calculator", icon: "🔥", slug: "burn-rate-calculator", category: "business", href: "/calculators/business/burn-rate-calculator" },
      { name: "COGS Calculator", icon: "📦", slug: "cogs-calculator", category: "business", href: "/calculators/business/cogs-calculator" },
      { name: "Employee Cost Calculator", icon: "👥", slug: "employee-cost-calculator", category: "business", href: "/calculators/business/employee-cost-calculator" },
      { name: "Ecommerce Profit Calculator", icon: "🛒", slug: "ecommerce-profit-calculator", category: "business", href: "/calculators/business/ecommerce-profit-calculator" },
      { name: "Business Loan Calculator", icon: "🏦", slug: "business-loan-calculator", category: "business", href: "/calculators/business/business-loan-calculator" },
      { name: "Wholesale Price Calculator", icon: "🏭", slug: "wholesale-price-calculator", category: "business", href: "/calculators/business/wholesale-price-calculator" },
      { name: "Startup Valuation Calculator", icon: "🚀", slug: "startup-valuation-calculator", category: "business", href: "/calculators/business/startup-valuation-calculator" },
      { name: "Business Revenue Calculator", icon: "💰", slug: "business-revenue-calculator", category: "business", href: "/calculators/business/business-revenue-calculator" },
      { name: "Payroll Calculator", icon: "💵", slug: "payroll-calculator", category: "business", href: "/calculators/business/payroll-calculator" },
      { name: "Shrinkage Calculator", icon: "📉", slug: "shrinkage-calculator", category: "business", href: "/calculators/business/shrinkage-calculator" },
    ],
  },
  {
    id: "science",
    label: "Science & Chemistry",
    emoji: "⚗️",
    calculators: [
      { name: "Molecular Weight Calculator", icon: "🧬", slug: "molecular-weight-calculator", category: "science", href: "/calculators/science/molecular-weight-calculator" },
      { name: "Molarity Calculator", icon: "⚗️", slug: "molarity-calculator", category: "science", href: "/calculators/science/molarity-calculator" },
      { name: "pH Calculator", icon: "🧪", slug: "ph-calculator", category: "science", href: "/calculators/science/ph-calculator" },
      { name: "Ideal Gas Law Calculator", icon: "💨", slug: "ideal-gas-law-calculator", category: "science", href: "/calculators/science/ideal-gas-law-calculator" },
      { name: "Density Calculator", icon: "⚖️", slug: "density-calculator", category: "science", href: "/calculators/science/density-calculator" },
      { name: "Half-Life Calculator", icon: "☢️", slug: "half-life-calculator", category: "science", href: "/calculators/science/half-life-calculator" },
      { name: "Specific Heat Calculator", icon: "🌡️", slug: "specific-heat-calculator", category: "science", href: "/calculators/science/specific-heat-calculator" },
      { name: "Percent Yield Calculator", icon: "📊", slug: "percent-yield-calculator", category: "science", href: "/calculators/science/percent-yield-calculator" },
      { name: "Stoichiometry Calculator", icon: "⚙️", slug: "stoichiometry-calculator", category: "science", href: "/calculators/science/stoichiometry-calculator" },
      { name: "Buffer Calculator", icon: "🔬", slug: "buffer-calculator", category: "science", href: "/calculators/science/buffer-calculator" },
      { name: "Concentration Calculator", icon: "💧", slug: "concentration-calculator", category: "science", href: "/calculators/science/concentration-calculator" },
      { name: "Osmolarity Calculator", icon: "🩺", slug: "osmolarity-calculator", category: "science", href: "/calculators/science/osmolarity-calculator" },
      { name: "Boiling Point Calculator", icon: "🫧", slug: "boiling-point-calculator", category: "science", href: "/calculators/science/boiling-point-calculator" },
      { name: "Empirical Formula Calculator", icon: "🔭", slug: "empirical-formula-calculator", category: "science", href: "/calculators/science/empirical-formula-calculator" },
      { name: "Ohm's Law Calculator", icon: "⚡", slug: "ohms-law-calculator", category: "science", href: "/calculators/electronics/ohms-law-calculator" },
    ],
  },
  {
    id: "physics",
    label: "Physics",
    emoji: "🔭",
    calculators: [
      { name: "Velocity Calculator", icon: "🏃", slug: "velocity-calculator", category: "physics", href: "/calculators/physics/velocity-calculator" },
      { name: "Acceleration Calculator", icon: "🚀", slug: "acceleration-calculator", category: "physics", href: "/calculators/physics/acceleration-calculator" },
      { name: "Force Calculator", icon: "💪", slug: "force-calculator", category: "physics", href: "/calculators/physics/force-calculator" },
      { name: "Momentum Calculator", icon: "🎱", slug: "momentum-calculator", category: "physics", href: "/calculators/physics/momentum-calculator" },
      { name: "Kinetic Energy Calculator", icon: "⚡", slug: "kinetic-energy-calculator", category: "physics", href: "/calculators/physics/kinetic-energy-calculator" },
      { name: "Potential Energy Calculator", icon: "🏔️", slug: "potential-energy-calculator", category: "physics", href: "/calculators/physics/potential-energy-calculator" },
      { name: "Work Energy Calculator", icon: "🔧", slug: "work-energy-calculator", category: "physics", href: "/calculators/physics/work-energy-calculator" },
      { name: "Power Calculator", icon: "💡", slug: "power-calculator", category: "physics", href: "/calculators/electronics/power-calculator" },
      { name: "Projectile Motion Calculator", icon: "🎯", slug: "projectile-motion-calculator", category: "physics", href: "/calculators/physics/projectile-motion-calculator" },
      { name: "Free Fall Calculator", icon: "🪂", slug: "free-fall-calculator", category: "physics", href: "/calculators/physics/free-fall-calculator" },
      { name: "Gravitational Force Calculator", icon: "🌍", slug: "gravitational-force-calculator", category: "physics", href: "/calculators/physics/gravitational-force-calculator" },
      { name: "Circular Motion Calculator", icon: "🔄", slug: "circular-motion-calculator", category: "physics", href: "/calculators/physics/circular-motion-calculator" },
      { name: "Wave Frequency Calculator", icon: "🌊", slug: "wave-frequency-calculator", category: "physics", href: "/calculators/physics/wave-frequency-calculator" },
      { name: "Pressure Calculator", icon: "🗜️", slug: "pressure-calculator", category: "physics", href: "/calculators/physics/pressure-calculator" },
      { name: "Torque Calculator", icon: "⚙️", slug: "torque-calculator", category: "physics", href: "/calculators/physics/torque-calculator" },
    ],
  },
  {
    id: "environment",
    label: "Environment",
    emoji: "🌱",
    calculators: [
      { name: "Carbon Footprint Calculator", icon: "🌿", slug: "carbon-footprint-calculator", category: "environment", href: "/calculators/environment/carbon-footprint-calculator" },
      { name: "Solar Panel Calculator", icon: "☀️", slug: "solar-panel-calculator", category: "environment", href: "/calculators/electronics/solar-panel-calculator" },
      { name: "Water Usage Calculator", icon: "💧", slug: "water-usage-calculator", category: "environment", href: "/calculators/environment/water-usage-calculator" },
      { name: "Energy Consumption Calculator", icon: "⚡", slug: "energy-consumption-calculator", category: "environment", href: "/calculators/environment/energy-consumption-calculator" },
      { name: "Tree Planting Calculator", icon: "🌳", slug: "tree-planting-calculator", category: "environment", href: "/calculators/environment/tree-planting-calculator" },
      { name: "Recycling Savings Calculator", icon: "♻️", slug: "recycling-savings-calculator", category: "environment", href: "/calculators/environment/recycling-savings-calculator" },
      { name: "EV Savings Calculator", icon: "🚘", slug: "electric-vehicle-savings-calculator", category: "environment", href: "/calculators/environment/electric-vehicle-savings-calculator" },
      { name: "Air Quality Index Calculator", icon: "🌿", slug: "air-quality-index-calculator", category: "environment", href: "/calculators/environment/air-quality-index-calculator" },
    ],
  },
  {
    id: "entertainment",
    label: "Entertainment",
    emoji: "🎲",
    calculators: [
      { name: "Movie Ticket Calculator", icon: "🎬", slug: "movie-ticket-price-calculator", category: "entertainment", href: "/calculators/entertainment/movie-ticket-price-calculator" },
      { name: "Streaming Cost Calculator", icon: "📺", slug: "streaming-cost-calculator", category: "entertainment", href: "/calculators/entertainment/streaming-cost-calculator" },
      { name: "Gaming PC Build Calculator", icon: "🎮", slug: "gaming-pc-build-calculator", category: "entertainment", href: "/calculators/entertainment/gaming-pc-build-calculator" },
      { name: "Concert Ticket Calculator", icon: "🎷", slug: "concert-ticket-calculator", category: "entertainment", href: "/calculators/entertainment/concert-ticket-calculator" },
      { name: "Book Reading Time Calculator", icon: "📖", slug: "book-reading-time-calculator", category: "entertainment", href: "/calculators/entertainment/book-reading-time-calculator" },
      { name: "Spotify Listening Stats", icon: "🎵", slug: "spotify-listening-stats-calculator", category: "entertainment", href: "/calculators/entertainment/spotify-listening-stats-calculator" },
      { name: "Video Game Hours Calculator", icon: "🎮", slug: "video-game-hours-calculator", category: "entertainment", href: "/calculators/entertainment/video-game-hours-calculator" },
      { name: "Party Planning Calculator", icon: "🎊", slug: "party-planning-calculator", category: "entertainment", href: "/calculators/entertainment/party-planning-calculator" },
      { name: "Vacation Entertainment Budget", icon: "✈️", slug: "travel-entertainment-calculator", category: "entertainment", href: "/calculators/entertainment/travel-entertainment-calculator" },
      { name: "Podcast Length Calculator", icon: "🎧", slug: "podcast-length-calculator", category: "entertainment", href: "/calculators/entertainment/podcast-length-calculator" },
    ],
  },
  {
    id: "engineering",
    label: "Engineering",
    emoji: "🏗️",
    calculators: [
      { name: "Beam Load Calculator", icon: "🏗️", slug: "beam-load-calculator", category: "engineering", href: "/calculators/engineering/beam-load-calculator" },
      { name: "Concrete Mix Calculator", icon: "🔨", slug: "concrete-mix-calculator", category: "engineering", href: "/calculators/engineering/concrete-mix-calculator" },
      { name: "Pipe Flow Calculator", icon: "🔆", slug: "pipe-flow-calculator", category: "engineering", href: "/calculators/engineering/pipe-flow-calculator" },
      { name: "Gear Ratio Calculator", icon: "⚙️", slug: "gear-ratio-calculator", category: "engineering", href: "/calculators/engineering/gear-ratio-calculator" },
      { name: "Electrical Load Calculator", icon: "⚡", slug: "electrical-load-calculator", category: "engineering", href: "/calculators/engineering/electrical-load-calculator" },
      { name: "HVAC Load Calculator", icon: "❄️", slug: "hvac-load-calculator", category: "engineering", href: "/calculators/engineering/hvac-load-calculator" },
      { name: "Structural Steel Calculator", icon: "🏗️", slug: "structural-steel-calculator", category: "engineering", href: "/calculators/engineering/structural-steel-calculator" },
      { name: "Pump Calculator", icon: "🔄", slug: "pump-calculator", category: "engineering", href: "/calculators/engineering/pump-calculator" },
      { name: "Bolt Torque Calculator", icon: "🔧", slug: "bolt-torque-calculator", category: "engineering", href: "/calculators/engineering/bolt-torque-calculator" },
      { name: "Heat Transfer Calculator", icon: "🌡️", slug: "heat-transfer-calculator", category: "engineering", href: "/calculators/engineering/heat-transfer-calculator" },
      { name: "Signal-to-Noise Calculator", icon: "📶", slug: "signal-to-noise-calculator", category: "engineering", href: "/calculators/engineering/signal-to-noise-calculator" },
      { name: "Reynolds Number Calculator", icon: "🕐", slug: "reynolds-number-calculator", category: "engineering", href: "/calculators/engineering/reynolds-number-calculator" },
    ],
  },
  {
    id: "geography",
    label: "Geography",
    emoji: "🗺️",
    calculators: [
      { name: "Distance Between Cities", icon: "🌐", slug: "distance-between-cities-calculator", category: "geography", href: "/calculators/geography/distance-between-cities-calculator" },
      { name: "Latitude Longitude Calc", icon: "📍", slug: "latitude-longitude-calculator", category: "geography", href: "/calculators/geography/latitude-longitude-calculator" },
      { name: "Time Zone Difference", icon: "🕐", slug: "time-zone-difference-calculator", category: "geography", href: "/calculators/geography/time-zone-difference-calculator" },
      { name: "Map Scale Calculator", icon: "🗺", slug: "map-scale-calculator", category: "geography", href: "/calculators/geography/map-scale-calculator" },
      { name: "Elevation Grade Calc", icon: "⛰️", slug: "elevation-grade-calculator", category: "geography", href: "/calculators/geography/elevation-grade-calculator" },
      { name: "Country Statistics Calc", icon: "🏴", slug: "country-area-population-calculator", category: "geography", href: "/calculators/geography/country-area-population-calculator" },
    ],
  },
  {
    id: "baby",
    label: "Baby & Parenting",
    emoji: "👶",
    calculators: [
      { name: "Pregnancy Due Date Calculator", icon: "👶", slug: "due-date-calculator", category: "baby", href: "/calculators/baby/due-date-calculator" },
      { name: "Baby Weight Percentile", icon: "⚖️", slug: "baby-weight-percentile-calculator", category: "baby", href: "/calculators/baby/baby-weight-percentile-calculator" },
      { name: "Baby Feeding Calculator", icon: "🍼", slug: "baby-feeding-calculator", category: "baby", href: "/calculators/baby/baby-feeding-calculator" },
      { name: "Diaper Cost Calculator", icon: "🧹", slug: "diaper-cost-calculator", category: "baby", href: "/calculators/baby/diaper-cost-calculator" },
      { name: "Baby Sleep Calculator", icon: "😴", slug: "baby-sleep-calculator", category: "baby", href: "/calculators/baby/baby-sleep-calculator" },
      { name: "Child Height Predictor", icon: "📈", slug: "child-height-predictor", category: "baby", href: "/calculators/health/child-height-predictor" },
      { name: "Childcare Cost Calculator", icon: "🏠", slug: "childcare-cost-calculator", category: "baby", href: "/calculators/baby/childcare-cost-calculator" },
      { name: "Baby Name Popularity", icon: "🌟", slug: "baby-name-popularity-calculator", category: "baby", href: "/calculators/baby/baby-name-popularity-calculator" },
    ],
  },
];

function canonicalCategoryFromHref(href: string, validIds: Set<string>): CategoryId | null {
  const match = href.match(/^\/calculators\/([^/]+)\//);
  if (!match) return null;
  const raw = match[1] === "measurements" ? "conversion" : match[1];
  return validIds.has(raw) ? (raw as CategoryId) : null;
}

/**
 * Deduplicate cross-listed calculators by canonical href while preserving every
 * category membership in `categories: CategoryId[]`.
 */
export function buildUniqueCalculators(categories: readonly Category[] = CATEGORIES): DirectoryCalculator[] {
  const validIds = new Set(categories.map((c) => c.id));
  const byHref = new Map<string, DirectoryCalculator>();

  for (const cat of categories) {
    for (const calc of cat.calculators) {
      const existing = byHref.get(calc.href);
      const canonicalCat = canonicalCategoryFromHref(calc.href, validIds);
      const isCanonicalEntry = canonicalCat ? cat.id === canonicalCat : false;

      if (!existing) {
        byHref.set(calc.href, {
          ...calc,
          category: canonicalCat ?? calc.category,
          categories: [cat.id],
        });
        continue;
      }

      if (!existing.categories.includes(cat.id)) {
        existing.categories.push(cat.id);
      }
      if (isCanonicalEntry) {
        existing.name = calc.name;
        existing.slug = calc.slug;
        existing.icon = calc.icon;
        existing.category = cat.id;
        if (calc.lastUpdated) existing.lastUpdated = calc.lastUpdated;
      }
    }
  }

  return Array.from(byHref.values());
}

export function filterDirectoryCalculators(
  tools: readonly DirectoryCalculator[],
  categories: readonly Category[],
  activeFilter: CategoryId | "all",
  rawQuery: string
): DirectoryCalculator[] {
  const byCategory =
    activeFilter === "all"
      ? [...tools]
      : tools.filter((calc) => calc.categories.includes(activeFilter));

  const query = rawQuery.trim().toLowerCase();
  if (!query) return byCategory;

  const labelById = new Map(categories.map((c) => [c.id, c.label.toLowerCase()]));
  return byCategory.filter((calc) => {
    if (calc.name.toLowerCase().includes(query)) return true;
    return calc.categories.some((cid) => (labelById.get(cid) ?? "").includes(query));
  });
}

export function formatShowingCount(visibleCount: number, totalCount: number): string {
  if (visibleCount === 1) {
    return `Showing 1 calculator (of ${totalCount})`;
  }
  return `Showing ${visibleCount} of ${totalCount} calculators`;
}

export const ALL_CALCULATORS: DirectoryCalculator[] = buildUniqueCalculators(CATEGORIES);

export const TOTAL_CALCULATOR_COUNT = ALL_CALCULATORS.length;

/** Category landing page (the "conversion" category lives at /pages/measurements). */
export function categoryPath(id: CategoryId): string {
  return id === "conversion" ? "/pages/measurements" : `/pages/${id}`;
}

export function getCategory(id: CategoryId): Category {
  return CATEGORIES.find((c) => c.id === id)!;
}
