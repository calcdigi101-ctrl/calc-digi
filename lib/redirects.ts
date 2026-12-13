import type { DirectoryCalculator } from "./calculators";

/**
 * Build a 1-hop lookup of shorthand calculator URLs (missing the `-calculator` suffix,
 * plus legacy category typos `date-time` and `conversion`) to canonical hrefs.
 */
export function buildShortCalculatorRedirectMap(
  calculators: readonly DirectoryCalculator[]
): Map<string, string> {
  const canonicalHrefs = new Set(calculators.map((calc) => calc.href));
  const map = new Map<string, string>();

  for (const calc of calculators) {
    if (calc.href.endsWith("-calculator")) {
      const shortHref = calc.href.slice(0, -"-calculator".length);
      if (!canonicalHrefs.has(shortHref) && !map.has(shortHref)) {
        map.set(shortHref, calc.href);
      }
    }

    if (calc.href.startsWith("/calculators/datetime/")) {
      const slug = calc.href.slice("/calculators/datetime/".length);
      map.set(`/calculators/date-time/${slug}`, calc.href);
      if (slug.endsWith("-calculator")) {
        const shortSlug = slug.slice(0, -"-calculator".length);
        if (!canonicalHrefs.has(`/calculators/datetime/${shortSlug}`)) {
          map.set(`/calculators/date-time/${shortSlug}`, calc.href);
        }
      }
    } else if (calc.href.startsWith("/calculators/measurements/")) {
      const slug = calc.href.slice("/calculators/measurements/".length);
      map.set(`/calculators/conversion/${slug}`, calc.href);
      if (slug.endsWith("-calculator")) {
        const shortSlug = slug.slice(0, -"-calculator".length);
        if (!canonicalHrefs.has(`/calculators/measurements/${shortSlug}`)) {
          map.set(`/calculators/conversion/${shortSlug}`, calc.href);
        }
      }
    }
  }

  return map;
}
