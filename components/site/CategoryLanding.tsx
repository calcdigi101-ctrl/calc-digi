import type { Metadata } from "next";
import type { ReactNode } from "react";
import { CATEGORIES, categoryPath, getCategory, type CategoryId } from "@/lib/calculators";
import { CategoryInteractiveGrid } from "@/components/site/CategoryInteractiveGrid";
import { SITE_URL } from "@/lib/site";
import { CATEGORY_CONTENT } from "@/lib/categoryData";

/** Short topic list per category; counts and names always come from lib/calculators. */
const TOPICS: Record<CategoryId, string> = {
  health: "BMI, calorie, TDEE, BMR, body fat, macros, pregnancy, ovulation, sleep, pace and more",
  finance: "mortgage, loan, compound interest, retirement, tax, investment and more",
  math: "percentage, algebra, statistics, geometry and more",
  datetime: "age, date difference, time zone, countdown and more",
  housing: "rent, square footage, paint, flooring, home improvement and more",
  conversion: "length, weight, temperature, volume and more",
  electronics: "Ohm's law, resistor, capacitor, LED, PCB trace and more",
  internet: "bandwidth, download time, IP subnet and more",
  education: "GPA, grade, test score, scholarship and more",
  weather: "wind chill, heat index, dew point, UV index and more",
  transportation: "fuel cost, road trip, flight time and more",
  food: "recipe scaling, cooking conversions, calories and more",
  business: "ROI, profit margin, break-even, payroll, CAC, LTV and more",
  science: "molecular weight, pH, molarity, ideal gas law and more",
  physics: "velocity, force, energy, momentum, projectile motion and more",
  environment: "carbon footprint, solar savings, water usage, recycling, EV savings and air quality",
  entertainment: "movie tickets, streaming costs, gaming PC builds, concerts, party planning and more",
  engineering: "beam load, concrete mix, pipe flow, gear ratio, HVAC BTU, bolt torque and more",
  geography: "city distances, coordinates, time zones, map scale, elevation grade and country statistics",
  baby: "due date, baby weight percentile, feeding amounts, sleep schedule, childcare costs and more",
};

function copy(id: CategoryId) {
  const cat = getCategory(id);
  const count = cat.calculators.length;
  const noun = cat.label.split(" & ")[0].toLowerCase();
  const description = `${count} free ${noun} calculators: ${TOPICS[id]}. Instant results, no sign-up.`;
  const long = `${cat.label} Calculators (${count} Free)`;
  // Title template in app/layout.tsx adds " | CalcDigi" (11 chars).
  // Keep base title <= 49 chars so full title is <= 60 chars with main keyword first.
  const title = (long.length + 11) <= 60 ? long : `${cat.label} Calculators`;
  return { cat, count, description, title };
}

export function categoryMetadata(
  id: CategoryId,
  overrides?: {
    title?: string;
    description?: string;
    ogTitle?: string;
    absoluteTitle?: boolean;
  }
): Metadata {
  const { title: defaultTitle, description: defaultDescription } = copy(id);
  const path = categoryPath(id);
  const title = overrides?.title ?? defaultTitle;
  const description = overrides?.description ?? defaultDescription;
  const ogTitle = overrides?.ogTitle ?? (overrides?.absoluteTitle ? title : `${title} | CalcDigi`);
  return {
    title: overrides?.absoluteTitle ? { absolute: title } : title,
    description,
    openGraph: {
      title: ogTitle,
      description,
      type: "website",
      url: path,
      siteName: "CalcDigi",
      images: [
        {
          url: "https://www.calcdigi.com/og-image.png",
          width: 1200,
          height: 630,
          alt: `${title} - CalcDigi`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: ogTitle,
      description,
      images: ["https://www.calcdigi.com/og-image.png"],
      creator: "@CalcDigi",
      site: "@CalcDigi",
    },
    alternates: { canonical: path },
  };
}

/** Landing page for one calculator category, generated from the calculator data. */
export function CategoryLanding({
  id,
  collectionNameOverride,
  overrideFaqs,
  dateModifiedOverride,
  children,
}: {
  id: CategoryId;
  collectionNameOverride?: string;
  overrideFaqs?: { q: string; a: string }[];
  dateModifiedOverride?: string;
  children?: ReactNode;
}) {
  const { cat, count, description } = copy(id);
  const content = CATEGORY_CONTENT[id];
  const resolvedFaqs = overrideFaqs ?? content?.faqs ?? [];
  const resolvedCollectionName = collectionNameOverride || `${cat.label} Calculators`;
  const resolvedDateModified = dateModifiedOverride || "2026-11-03";
  const [first, ...rest] = cat.label.split(" ");
  const url = `${SITE_URL}${categoryPath(id)}`;

  const graph: object[] = [
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
        { "@type": "ListItem", position: 2, name: `${cat.label} Calculators`, item: url },
      ],
    },
    {
      "@type": "CollectionPage",
      name: resolvedCollectionName,
      description,
      url,
      isPartOf: { "@type": "WebSite", name: "CalcDigi", url: `${SITE_URL}/` },
      datePublished: "2026-01-01",
      dateModified: resolvedDateModified,
      author: {
        "@type": "Organization",
        name: "CalcDigi Editorial Team",
        url: `${SITE_URL}/pages/about`,
        sameAs: [
          "https://x.com/CalcDigi",
          "https://www.linkedin.com/in/calc-digi-b684a6449/",
        ],
      },
      publisher: {
        "@type": "Organization",
        name: "CalcDigi",
        url: `${SITE_URL}/`,
        logo: `${SITE_URL}/og-image.png`,
      },
      hasPart: cat.calculators.map((c) => ({ "@type": "WebApplication", name: c.name, url: `${SITE_URL}${c.href}` })),
    },
  ];

  if (resolvedFaqs.length) {
    graph.push({
      "@type": "FAQPage",
      "@id": `${url}#faq`,
      inLanguage: "en-US",
      dateModified: resolvedDateModified,
      publisher: {
        "@type": "Organization",
        name: "CalcDigi",
        url: `${SITE_URL}/`,
      },
      mainEntity: resolvedFaqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: {
          "@type": "Answer",
          text: f.a,
        },
      })),
    });
  }

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": graph,
  };

  return (
    <main className="cat-page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <section className="cat-page-hero">
        <div className="container">
          <nav className="calc-breadcrumb" aria-label="Breadcrumb" style={{ justifyContent: "center", marginBottom: 20 }}>
            <a href="/">Home</a>
            <span className="bc-sep"> / </span>
            <span aria-current="page">{cat.label} Calculators</span>
          </nav>
          <div className="cat-page-badge">
            {cat.emoji} {count} Free Calculators · No Sign-Up
          </div>
          <h1>
            {first} {rest.join(" ")}{" "}
            <br />
            <em>Calculators</em>
          </h1>
          <p className="cat-page-sub">{description}</p>

          {/* 4 Clean Stat Counters */}
          <div className="grid grid-cols-4 sm:flex sm:justify-center gap-1.5 sm:gap-12 pt-4 mt-4 sm:pt-6 sm:mt-6 border-t border-slate-200/80 dark:border-slate-800">
            <div className="text-center min-w-0">
              <div className="font-serif text-lg sm:text-3xl font-bold text-emerald-600 dark:text-emerald-400">{count}</div>
              <div className="text-xs sm:text-[11px] font-semibold text-slate-500 uppercase tracking-wider mt-0.5 sm:mt-1 truncate">Calculators</div>
            </div>
            <div className="text-center min-w-0">
              <div className="font-serif text-lg sm:text-3xl font-bold text-emerald-600 dark:text-emerald-400">100%</div>
              <div className="text-xs sm:text-[11px] font-semibold text-slate-500 uppercase tracking-wider mt-0.5 sm:mt-1 truncate">Free</div>
            </div>
            <div className="text-center min-w-0">
              <div className="font-serif text-lg sm:text-3xl font-bold text-emerald-600 dark:text-emerald-400">0</div>
              <div className="text-xs sm:text-[11px] font-semibold text-slate-500 uppercase tracking-wider mt-0.5 sm:mt-1 truncate">Sign-Up</div>
            </div>
            <div className="text-center min-w-0">
              <div className="font-serif text-lg sm:text-3xl font-bold text-emerald-600 dark:text-emerald-400">Fast</div>
              <div className="text-xs sm:text-[11px] font-semibold text-slate-500 uppercase tracking-wider mt-0.5 sm:mt-1 truncate">Results</div>
            </div>
          </div>
        </div>
      </section>

      {children}

      <section className="section">
        <div className="container">
          <h2 className="cat-section-title">All {cat.label} Calculators</h2>
          <p className="cat-section-sub">Pick a calculator to get started. No registration required.</p>
          
          <CategoryInteractiveGrid
            currentCategoryId={id}
            category={cat}
            allCategories={CATEGORIES}
          />
        </div>
      </section>

      {content ? (
        <section className="section bg-slate-50/70 dark:bg-slate-900/50 border-t border-slate-200/80 dark:border-slate-800 py-12">
          <div className="container max-w-4xl mx-auto px-4">
            <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 sm:p-10 shadow-sm">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 dark:bg-emerald-950/70 border border-emerald-200/60 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300 mb-4">
                <span>📘</span> Verified Calculation Guide &amp; Standards
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white" style={{ fontFamily: "var(--font-sans)" }}>
                {content.introTitle}
              </h2>
              <div className="mt-4 space-y-4 text-[15px] leading-relaxed text-slate-700 dark:text-slate-300">
                {content.guideParagraphs.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>

              <div className="mt-8 pt-6 border-t border-slate-100 dark:border-slate-800">
                <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-4">
                  Key Features &amp; Calculation Standards
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {content.keyFeatures.map((feat, i) => (
                    <div key={i} className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/60">
                      <div className="text-sm font-semibold text-slate-900 dark:text-white flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                        {feat.title}
                      </div>
                      <p className="mt-1 text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                        {feat.desc}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {resolvedFaqs.length ? (
                <div className="mt-10 pt-8 border-t border-slate-100 dark:border-slate-800">
                  <div className="mb-6">
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                      Frequently Asked Questions
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                      Common questions about {cat.label.toLowerCase()} calculations, formulas, and data privacy.
                    </p>
                  </div>
                  <div className="space-y-3">
                    {resolvedFaqs.map((faq, i) => (
                      <details
                        key={i}
                        className="group rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 p-4 transition-all [&_summary::-webkit-details-marker]:hidden"
                      >
                        <summary className="flex cursor-pointer items-center justify-between font-semibold text-slate-900 dark:text-white text-sm sm:text-[15px] select-none">
                          <span>{faq.q}</span>
                          <span className="ml-4 shrink-0 text-slate-400 transition-transform duration-200 group-open:rotate-180">
                            ▼
                          </span>
                        </summary>
                        <p className="mt-3 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed pt-2 border-t border-slate-100 dark:border-slate-800/80">
                          {faq.a}
                        </p>
                      </details>
                    ))}
                  </div>
                </div>
              ) : null}
            </div>
          </div>
        </section>
      ) : null}
    </main>
  );
}
