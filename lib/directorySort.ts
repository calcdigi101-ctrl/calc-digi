export type DirectorySortOrder = "popular" | "az" | "za";

export const DIRECTORY_PAGE_SIZE = 48;

export const POPULAR_CALCULATOR_SLUGS = [
  "mortgage-calculator",
  "bmi-calculator",
  "percentage-calculator",
  "compound-interest-calculator",
  "loan-calculator",
  "calorie-calculator",
  "tdee-calculator",
  "bmr-calculator",
  "gpa-calculator",
  "age-calculator",
  "scientific-calculator",
  "salary-calculator",
  "tax-calculator",
  "auto-loan-calculator",
  "inflation-calculator",
  "retirement-calculator",
  "401k-calculator",
  "study-hours-calculator",
  "home-affordability-calculator",
  "rent-vs-buy-calculator",
  "profit-margin-calculator",
  "sales-tax-calculator",
  "weight-converter",
  "volume-converter",
  "length-converter",
  "due-date-calculator",
  "standard-deviation-calculator",
  "body-fat-calculator",
  "date-difference-calculator",
  "distance-calculator",
  "video-game-hours-calculator",
  "concert-ticket-calculator",
] as const;

const POPULAR_RANK = new Map<string, number>(
  POPULAR_CALCULATOR_SLUGS.map((slug, idx) => [slug, idx])
);

export function sortDirectoryCalculators<T extends { name: string; slug: string }>(
  items: readonly T[],
  sortBy: DirectorySortOrder
): T[] {
  const copy = [...items];
  if (sortBy === "az") {
    return copy.sort((a, b) => a.name.localeCompare(b.name));
  }
  if (sortBy === "za") {
    return copy.sort((a, b) => b.name.localeCompare(a.name));
  }
  return copy.sort((a, b) => {
    const rankA = POPULAR_RANK.get(a.slug) ?? Number.MAX_SAFE_INTEGER;
    const rankB = POPULAR_RANK.get(b.slug) ?? Number.MAX_SAFE_INTEGER;
    if (rankA !== rankB) return rankA - rankB;
    return 0;
  });
}
