import type { Metadata } from "next";
import { Suspense, type ReactNode } from "react";
import { CalculatorPage, Editorial, Faq, JsonLd, RelatedLinks } from "./shell";
import { EmbedWidgetBox } from "./EmbedWidgetBox";
import { FinancePartnerSlot } from "./FinancePartnerSlot";
import { SITE_URL } from "@/lib/site";
import { MATH_SOLVERS, type MathSolverConfig } from "@/lib/mathSolvers";
import { getCompleteCalculatorFaqs } from "@/lib/calcFaqs";
import { ALL_CALCULATORS } from "@/lib/calculators";
import { getCalcOgUrl } from "@/lib/og";
import LASTMOD_MAP from "@/lib/lastmod.json";

function CalculatorSkeleton() {
  return (
    <div
      aria-busy="true"
      aria-label="Loading calculator"
      className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,22rem)_1fr] lg:items-start min-h-[540px]"
    >
      <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900 space-y-4">
        <div className="h-4 w-32 rounded bg-slate-200 dark:bg-slate-800" />
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="h-12 rounded-lg bg-slate-100 dark:bg-slate-800/80" />
          <div className="h-12 rounded-lg bg-slate-100 dark:bg-slate-800/80" />
          <div className="h-12 rounded-lg bg-slate-100 dark:bg-slate-800/80" />
          <div className="h-12 rounded-lg bg-slate-100 dark:bg-slate-800/80" />
        </div>
        <div className="h-11 w-full rounded-xl bg-emerald-700/20 dark:bg-emerald-900/40" />
      </div>
      <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-7 dark:border-slate-800 dark:bg-slate-900 space-y-5 min-h-[420px]">
        <div className="h-12 w-48 rounded-lg bg-slate-100 dark:bg-slate-800" />
        <div className="mx-auto size-[180px] rounded-full border-[22px] border-slate-100 dark:border-slate-800" />
        <div className="space-y-2.5 pt-2">
          <div className="h-4 w-full rounded bg-slate-100 dark:bg-slate-800/70" />
          <div className="h-4 w-5/6 rounded bg-slate-100 dark:bg-slate-800/70" />
          <div className="h-4 w-4/6 rounded bg-slate-100 dark:bg-slate-800/70" />
        </div>
      </div>
    </div>
  );
}

/**
 * Shared server-rendered frame for every redesigned calculator: JSON-LD,
 * breadcrumb + H1, the interactive tool (children), then the SEO article.
 */
export function CalcPage({
  path,
  category,
  title,
  schemaName,
  breadcrumbLabel,
  intro,
  callout,
  description,
  appCategory = "UtilityApplication",
  preserveAppCategory = false,
  operatingSystemOverride,
  article,
  html,
  faq = [],
  related = [],
  mathExpression,
  mathSolver,
  authorOverride,
  datePublishedOverride,
  dateModifiedOverride,
  howToNameOverride,
  exactFaq = false,
  hideEmbedAttribution,
  showEmbedBox = false,
  faqTitle,
  children,
}: {
  path: string;
  category: { href: string; label: string };
  title: string;
  schemaName?: string;
  breadcrumbLabel?: string;
  intro: string;
  callout?: string;
  description: string;
  appCategory?: string;
  preserveAppCategory?: boolean;
  operatingSystemOverride?: string;
  /** Hand-written article, rendered below the tool. */
  article?: ReactNode;
  /** Article body (sanitized legacy content), rendered below the tool. */
  html?: string;
  faq?: { q: string; a: string }[];
  related?: { href: string; icon: string; name: string }[];
  mathExpression?: string;
  mathSolver?: MathSolverConfig;
  authorOverride?: { "@type": string; name: string; url?: string; sameAs?: string[] };
  datePublishedOverride?: string;
  dateModifiedOverride?: string;
  howToNameOverride?: string;
  exactFaq?: boolean;
  hideEmbedAttribution?: boolean;
  showEmbedBox?: boolean;
  faqTitle?: string;
  children: ReactNode;
}) {
  const publisher = {
    "@type": "Organization",
    name: "CalcDigi",
    alternateName: ["CalcDigi", "Calc Digi"],
    url: `${SITE_URL}/`,
    logo: {
      "@type": "ImageObject",
      url: `${SITE_URL}/og-image.png`,
      width: 1200,
      height: 630,
    },
    sameAs: [
      "https://x.com/CalcDigi",
      "https://www.instagram.com/calc.digi",
      "https://www.linkedin.com/in/calc-digi-b684a6449/",
      "https://www.producthunt.com/@calcdigi",
      "https://alternativeto.net/software/calcdigi/"
    ],
  };

  const author = authorOverride || {
    "@type": "Person",
    name: "Ali Zain",
    url: `${SITE_URL}/pages/about#ali-zain`,
    sameAs: [
      "https://x.com/CalcDigi",
      "https://www.linkedin.com/in/calc-digi-b684a6449/",
    ],
  };

  const reviewedDateRaw = dateModifiedOverride || (LASTMOD_MAP as Record<string, string>)[path] || "2026-11-15";
  const datePublished = datePublishedOverride || "2026-01-01";
  const dateModified = reviewedDateRaw;
  const formattedLastUpdated = new Date(reviewedDateRaw).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });

  const lowerCat = category.label.toLowerCase();
  const ymylSources =
    lowerCat.includes("finance") || lowerCat.includes("housing") || lowerCat.includes("business")
      ? [
          { publisher: "IRS", label: "Federal Tax Brackets, Standard Deduction & Retirement Caps", url: "https://www.irs.gov/filing/federal-income-tax-rates-and-brackets" },
          { publisher: "SSA", label: "Social Security Wage Base & Benefit Rules", url: "https://www.ssa.gov/oact/cola/cbb.html" },
          { publisher: "CFPB", label: "Consumer Mortgage & Loan Estimate Rules", url: "https://www.consumerfinance.gov/owning-a-home/" },
        ]
      : lowerCat.includes("health") || lowerCat.includes("baby")
        ? [
            { publisher: "WHO", label: "Adult BMI & Child Growth Classifications", url: "https://www.who.int/news-room/fact-sheets/detail/obesity-and-overweight" },
            { publisher: "CDC", label: "Anthropometric Growth & Weight Reference Charts", url: "https://www.cdc.gov/bmi/" },
          ]
        : lowerCat.includes("education")
          ? [
              { publisher: "U.S. Dept. of Education", label: "Carnegie Credit Hour Definition (34 CFR 600.2)", url: "https://www.ecfr.gov/current/title-34/subtitle-B/chapter-VI/part-600/subpart-A/section-600.2" },
            ]
          : [];

  const allFaqs = exactFaq ? faq : getCompleteCalculatorFaqs(title, category.label, faq);

  const resolvedAppCategory = (() => {
    if (preserveAppCategory && appCategory) return appCategory;
    let cat = appCategory;
    if (cat === "UtilitiesApplication") cat = "UtilityApplication";
    if (cat && cat !== "UtilityApplication") return cat;

    const catHref = (category.href || "").toLowerCase();
    const catLabel = (category.label || "").toLowerCase();
    if (catHref.includes("finance") || catHref.includes("business") || catLabel.includes("finance") || catLabel.includes("business")) {
      return "FinanceApplication";
    }
    if (
      catHref.includes("education") ||
      catHref.includes("math") ||
      catHref.includes("science") ||
      catHref.includes("physics") ||
      catLabel.includes("education") ||
      catLabel.includes("math") ||
      catLabel.includes("science") ||
      catLabel.includes("physics")
    ) {
      return "EducationalApplication";
    }
    if (catHref.includes("health") || catHref.includes("baby") || catLabel.includes("health") || catLabel.includes("baby")) {
      return "HealthApplication";
    }
    return "UtilityApplication";
  })();

  const graph: object[] = [
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
        { "@type": "ListItem", position: 2, name: `${category.label} Calculators`, item: `${SITE_URL}${category.href}` },
        { "@type": "ListItem", position: 3, name: breadcrumbLabel || title, item: `${SITE_URL}${path}` },
      ],
    },
    {
      "@type": "WebApplication",
      name: schemaName || title,
      url: `${SITE_URL}${path}`,
      description,
      applicationCategory: resolvedAppCategory,
      operatingSystem: operatingSystemOverride || "All",
      browserRequirements: "Requires JavaScript",
      inLanguage: "en-US",
      isAccessibleForFree: true,
      softwareVersion: "2026.1",
      datePublished,
      dateModified,
      author,
      publisher,
      isPartOf: { "@type": "WebSite", name: "CalcDigi", url: `${SITE_URL}/` },
      offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    },
    {
      "@type": "HowTo",
      name: howToNameOverride || `How to Calculate Using the ${title}`,
      description: `Step-by-step instructions to calculate and verify results with CalcDigi's ${title}.`,
      inLanguage: "en-US",
      datePublished,
      dateModified,
      author,
      publisher,
      step: [
        {
          "@type": "HowToStep",
          position: 1,
          name: "Enter Calculation Inputs",
          text: `Enter your values into the ${title} input fields, choosing appropriate metric or imperial units.`,
        },
        {
          "@type": "HowToStep",
          position: 2,
          name: "Review Instant Precision Results",
          text: `Review the instant calculated output, breakdown summaries, and verified benchmarks.`,
        },
        {
          "@type": "HowToStep",
          position: 3,
          name: "Export or Share Calculation",
          text: "Print an official calculation summary, save as PDF, or share the pre-filled calculation link.",
        },
      ],
    },
    {
      "@type": "FAQPage",
      inLanguage: "en-US",
      datePublished,
      dateModified,
      author,
      publisher,
      mainEntity: allFaqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a.replace(/\*\*/g, "") },
      })),
    },
  ];

  if (
    category.label === "Health" ||
    category.label === "Health & Fitness" ||
    appCategory === "HealthApplication"
  ) {
    graph.push({
      "@type": "MedicalWebPage",
      name: title,
      url: `${SITE_URL}${path}`,
      description,
      inLanguage: "en-US",
      datePublished,
      dateModified,
      author,
      publisher,
      aspect: ["Overview", "Calculation", "Clinical Guidelines", "Reference Ranges"],
      medicalAudience: "Patients and Health Consumers",
    });
  }

  const solverConfig = mathSolver || MATH_SOLVERS[path];
  const mathSolverJsonLd = solverConfig
    ? {
        "@context": "https://schema.org",
        "@type": ["MathSolver", "LearningResource"],
        name: solverConfig.name || title,
        url: `${SITE_URL}${path}`,
        usageInfo: "https://www.calcdigi.com/pages/privacy-policy",
        inLanguage: "en",
        learningResourceType: "Math solver",
        assesses: solverConfig.assesses,
        potentialAction: [
          {
            "@type": "SolveMathAction",
            target: `${SITE_URL}${path}?q={math_expression_string}`,
            "mathExpression-input": "required name=math_expression_string",
            eduQuestionType: solverConfig.eduQuestionType,
          },
        ],
      }
    : null;

  const siblingCalculators = (() => {
    if (related && related.length >= 3) return related.slice(0, 4);
    const catId = category.href.replace("/pages/", "");
    const siblings = ALL_CALCULATORS.filter(
      (c) => (c.categories ?? [c.category]).includes(catId as typeof c.category) && c.href !== path
    );
    const fallbackList = siblings.slice(0, 4).map((s) => ({
      href: `https://www.calcdigi.com${s.href}`,
      icon: s.icon,
      name: s.name,
    }));
    return [...(related || []), ...fallbackList].slice(0, 4);
  })();

  return (
    <>
      <JsonLd data={{ "@context": "https://schema.org", "@graph": graph }} />
      {mathSolverJsonLd ? <JsonLd data={mathSolverJsonLd} /> : null}
      <CalculatorPage
        crumbs={[{ href: "/", label: "Home" }, category, { label: breadcrumbLabel || title }]}
        title={title}
        intro={intro}
        callout={callout}
        canonicalUrl={`${SITE_URL}${path}`}
        author={
          authorOverride
            ? { name: authorOverride.name, url: authorOverride.url?.replace(SITE_URL, "") }
            : { name: "Ali Zain (Reviewed by Tassawar Hussain)", url: "/pages/about#team" }
        }
        lastUpdated={formattedLastUpdated}
        hideEmbedAttribution={hideEmbedAttribution}
      >
        <Suspense fallback={<CalculatorSkeleton />}>
          {children}
        </Suspense>
        {showEmbedBox ? <EmbedWidgetBox title={breadcrumbLabel || title} slug={path} /> : null}
        {category.href === "/pages/finance" ? (
          <FinancePartnerSlot calcPath={path} calcTitle={breadcrumbLabel || title} />
        ) : null}
        {siblingCalculators.length ? (
          <section className="fx-no-print mt-8 rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <span>⚡</span> Related Calculators
              </h2>
              <span className="text-xs font-medium text-slate-500 dark:text-slate-400">Recommended for you</span>
            </div>
            <RelatedLinks links={siblingCalculators} />
          </section>
        ) : null}
        <div className="fx-no-print">
          <Editorial>
            {article}
            {html ? <div className="fx-prose" dangerouslySetInnerHTML={{ __html: html }} /> : null}
            {ymylSources.length > 0 && (
              <div className="my-8 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/60 p-4 sm:p-5 text-xs sm:text-sm">
                <div className="font-bold text-slate-900 dark:text-white mb-2">
                  Primary Source Verification &amp; Review
                </div>
                <p className="text-slate-600 dark:text-slate-300 mb-2">
                  Reviewed by <a href="/pages/about#team" className="font-semibold text-emerald-700 dark:text-emerald-400 underline">Tassawar Hussain &amp; Ali Zain</a> · Verified {formattedLastUpdated}. Reference standards:
                </p>
                <ul className="list-disc pl-5 space-y-1 text-slate-600 dark:text-slate-300">
                  {ymylSources.map((s) => (
                    <li key={s.url}>
                      <strong>{s.publisher}:</strong>{" "}
                      <a href={s.url} target="_blank" rel="noopener noreferrer" className="text-emerald-700 dark:text-emerald-400 underline">
                        {s.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            <h2>{faqTitle || "Frequently asked questions"}</h2>
            <Faq items={allFaqs} />
          </Editorial>
        </div>
      </CalculatorPage>
    </>
  );
}

export function calcMetadata(
  path: string,
  title: string,
  description: string,
  options?: { absoluteTitle?: boolean }
): Metadata {
  const ogImage = getCalcOgUrl(path);
  return {
    title: options?.absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      type: "website",
      url: path,
      siteName: "CalcDigi",
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: `${title} - CalcDigi`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage],
      creator: "@CalcDigi",
      site: "@CalcDigi",
    },
  };
}
