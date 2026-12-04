import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  trailingSlash: false,
  async headers() {
    return [
      {
        source: "/",
        headers: [
          {
            key: "Link",
            value: '</llms.txt>; rel="describedby"; type="text/plain", </sitemap.xml>; rel="sitemap", </index.md>; rel="alternate"; type="text/markdown"',
          },
        ],
      },
    ];
  },
  async redirects() {
    return [
      // Deduplicated calculators (301 permanent redirects to main URLs)
      { source: "/calculators/physics/power-calculator", destination: "/calculators/electronics/power-calculator", permanent: true },
      { source: "/calculators/finance/home-affordability-calculator", destination: "/calculators/housing/home-affordability-calculator", permanent: true },
      { source: "/calculators/finance/rent-vs-buy-calculator", destination: "/calculators/housing/rent-vs-buy-calculator", permanent: true },
      { source: "/calculators/finance/down-payment-calculator", destination: "/calculators/housing/down-payment-calculator", permanent: true },
      { source: "/calculators/food/alcohol-unit-calculator", destination: "/calculators/health/alcohol-unit-calculator", permanent: true },
      { source: "/calculators/finance/break-even-calculator", destination: "/calculators/business/break-even-calculator", permanent: true },
      { source: "/calculators/finance/roi-calculator", destination: "/calculators/business/roi-calculator", permanent: true },
      { source: "/calculators/finance/sales-tax-calculator", destination: "/calculators/business/sales-tax-calculator", permanent: true },
      { source: "/calculators/science/ohms-law-calculator", destination: "/calculators/electronics/ohms-law-calculator", permanent: true },
      { source: "/calculators/environment/solar-panel-calculator", destination: "/calculators/electronics/solar-panel-calculator", permanent: true },
      { source: "/calculators/food/calorie-burn-calculator", destination: "/calculators/health/calorie-burn-calculator", permanent: true },
      { source: "/calculators/health/baby-weight-calculator", destination: "/calculators/baby/baby-weight-percentile-calculator", permanent: true },
      // Duplicate of the finance mortgage calculator (which it already canonicalised to).
      { source: "/calculators/housing/mortgage-calculator", destination: "/calculators/finance/mortgage-calculator", permanent: true },
      // Year dropped from the slug so the article URL doesn't go stale.
      { source: "/pages/blog/how-much-house-can-you-afford-2025", destination: "/pages/blog/how-much-house-can-you-afford", permanent: true },
      { source: "/pages/blog/how-much-house-can-i-afford", destination: "/pages/blog/how-much-house-can-you-afford", permanent: true },
      { source: "/pages/blog/2025-federal-tax-brackets", destination: "/pages/blog/federal-income-tax-brackets-2026", permanent: true },
      // Category index fallbacks to canonical /pages/[category] landing pages
      { source: "/calculators/geography", destination: "/pages/geography", permanent: true },
      { source: "/calculators/baby", destination: "/pages/baby", permanent: true },
      // Duplicate calculator consolidation (301 permanent redirects)
      { source: "/calculators/health/pregnancy-due-date-calculator", destination: "/calculators/baby/due-date-calculator", permanent: true },
      { source: "/calculators/measurements/currency-converter", destination: "/calculators/finance/currency-converter", permanent: true },
      { source: "/calculators/measurements/roman-numeral-converter", destination: "/calculators/math/roman-numeral-converter", permanent: true },
      { source: "/calculators/baby/child-height-predictor-calculator", destination: "/calculators/health/child-height-predictor", permanent: true },
      // Legacy / broken link fallbacks
      { source: "/calculators/conversion/length-converter", destination: "/calculators/measurements/length-converter", permanent: true },
      { source: "/calculators/health/protein-calculator", destination: "/calculators/health/protein-intake-calculator", permanent: true },
      // Moved calculator 404 recovery redirects (all destinations verified HTTP 200)
      { source: "/calculators/engineering/ohms-law-calculator", destination: "/calculators/electronics/ohms-law-calculator", permanent: true },
      { source: "/calculators/finance/discount-calculator", destination: "/calculators/business/discount-calculator", permanent: true },
      { source: "/calculators/finance/tip-calculator", destination: "/calculators/food/tip-calculator", permanent: true },
      { source: "/calculators/engineering/torque-calculator", destination: "/calculators/physics/torque-calculator", permanent: true },
      { source: "/calculators/everyday/pace-calculator", destination: "/calculators/health/pace-calculator", permanent: true },
      { source: "/calculators/time/exact-age-calculator", destination: "/calculators/datetime/age-calculator", permanent: true },
      { source: "/calculators/engineering/heat-loss-calculator", destination: "/calculators/engineering/heat-transfer-calculator", permanent: true },
    ];
  },
};

export default nextConfig;
