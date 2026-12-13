import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";
import { getArticles } from "@/lib/articles";
import { CATEGORIES, ALL_CALCULATORS, categoryPath } from "@/lib/calculators";
import lastmodMap from "@/lib/lastmod.json";

export const revalidate = 86400;

const LASTMOD = lastmodMap as Record<string, string>;
const FALLBACK_DATE = new Date("2026-11-08T00:00:00.000Z");

function dateForRoute(routePath: string, explicit?: string): Date {
  const iso = explicit || LASTMOD[routePath];
  if (!iso) return FALLBACK_DATE;
  const normalized = iso.includes("T") ? iso : `${iso}T00:00:00.000Z`;
  const parsed = new Date(normalized);
  return Number.isNaN(parsed.getTime()) ? FALLBACK_DATE : parsed;
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const routes: MetadataRoute.Sitemap = [];
  const seenUrls = new Set<string>();

  const add = (
    url: string,
    lastModified: Date,
    changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"],
    priority: number
  ) => {
    if (!seenUrls.has(url)) {
      seenUrls.add(url);
      routes.push({ url, lastModified, changeFrequency, priority });
    }
  };

  // 1. Homepage & Hubs
  add(`${SITE_URL}/`, dateForRoute("/"), "daily", 1.0);
  add(`${SITE_URL}/calculators`, dateForRoute("/calculators"), "weekly", 0.9);

  // 2. Info Pages
  const infoPages = ["about", "contact", "privacy-policy", "terms-of-service", "disclaimer", "blog"];
  for (const page of infoPages) {
    const routePath = `/pages/${page}`;
    add(`${SITE_URL}${routePath}`, dateForRoute(routePath), "weekly", 0.7);
  }

  // 3. Category Landing Pages (/pages/[category])
  for (const cat of CATEGORIES) {
    const routePath = categoryPath(cat.id);
    add(`${SITE_URL}${routePath}`, dateForRoute(routePath), "weekly", 0.8);
  }

  // 4. Calculators (Unique URLs only, per-page modified date)
  for (const calc of ALL_CALCULATORS) {
    add(`${SITE_URL}${calc.href}`, dateForRoute(calc.href, calc.lastUpdated), "monthly", 0.8);
  }

  // 5. Blog Articles (exclude consolidated/redirected duplicate slugs)
  const REDIRECTED_BLOG_SLUGS = new Set([
    "how-much-house-can-i-afford",
    "how-much-house-can-you-afford-2025",
    "2025-federal-tax-brackets",
    "how-to-read-your-bmi",
    "tdee-vs-bmr",
  ]);
  const articles = await getArticles();
  for (const a of articles) {
    if (REDIRECTED_BLOG_SLUGS.has(a.slug)) continue;
    add(`${SITE_URL}/pages/blog/${a.slug}`, dateForRoute(`/pages/blog/${a.slug}`, a.updated_at), "monthly", 0.7);
  }

  return routes;
}
