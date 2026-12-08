import type { Metadata } from "next";
import { Suspense, type ReactNode } from "react";
import { CalculatorPage, Editorial, Faq, JsonLd, RelatedLinks } from "./shell";
import { EmbedWidgetBox } from "./EmbedWidgetBox";
import { SITE_URL } from "@/lib/site";
import { MATH_SOLVERS, type MathSolverConfig } from "@/lib/mathSolvers";
import { getCompleteCalculatorFaqs } from "@/lib/calcFaqs";
import { ALL_CALCULATORS } from "@/lib/calculators";

/**
 * Shared server-rendered frame for every redesigned calculator: JSON-LD,
 * breadcrumb + H1, the interactive tool (children), then the SEO article.
 */
export function CalcPage({
  path,
  category,
  title,
  breadcrumbLabel,
  intro,
  description,
  appCategory = "UtilityApplication",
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
  breadcrumbLabel?: string;
  intro: string;
  description: string;
  appCategory?: string;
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
    "@id": `${SITE_URL}/#organization`,
    name: "CalcDigi",
    alternateName: [
      "CalcDigi",
      "Calc Digi",
      "calcdigi",
      "calc digi",
      "Digi Calc",
      "Digi Calculator",
      "DigiCalc",
      "Calc-Digi",
      "calcdigi.com",
    ],
    url: `${SITE_URL}/`,
    logo: {
      "@type": "ImageObject",
      url: `${SITE_URL}/og-image.png`,
      width: 1200,
      height: 630,
    },
    sameAs: [
      "https://github.com/calcdigi101-ctrl/calcdigi-core-calculators",
      "https://www.producthunt.com/@calcdigi",
      "https://huggingface.co/calcdigi",
      "https://stackshare.io/calcdigi101/calcdigi-web-stack",
      "https://www.saashub.com/calcdigi",
      "https://www.g2.com/products/calcdigi-business-suite",
      "https://medium.com/@calcdigi101",
      "https://calcdigi.substack.com",
      "https://dev.to/calcdigi",
      "https://calcdigi.hashnode.dev",
      "https://devpost.com/software/calcdigi",
      "https://www.f6s.com/calc-digi1",
      "https://startupbase.io/products/calc-digi",
      "https://www.sideprojectors.com/project/113939/calcdigi",
      "https://sourceforge.net/u/calcdigi/",
      "https://www.reddit.com/user/CalcDigi/",
      "https://x.com/CalcDigi",
      "https://www.instagram.com/calc.digi",
      "https://www.linkedin.com/in/calc-digi-b684a6449/",
      "https://alternativeto.net/software/calcdigi/"
    ],
  };

  const author = authorOverride || {
    "@type": "Organization",
    name: "CalcDigi Editorial Team",
    url: `${SITE_URL}/pages/about`,
    sameAs: [
      "https://x.com/CalcDigi",
      "https://www.linkedin.com/in/calc-digi-b684a6449/"
    ],
  };

  const datePublished = datePublishedOverride || "2026-01-01";
  const dateModified = dateModifiedOverride || "2026-11-15";

  const allFaqs = exactFaq ? faq : getCompleteCalculatorFaqs(title, category.label, faq);

  const resolvedAppCategory = (() => {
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
      name: title,
      url: `${SITE_URL}${path}`,
      description,
      applicationCategory: resolvedAppCategory,
      operatingSystem: "All",
      browserRequirements: "Requires JavaScript",
      inLanguage: "en-US",
      isAccessibleForFree: true,
      softwareVersion: "2026.1",
      datePublished,
      dateModified,
      isPartOf: {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        name: "Calc Digi",
        url: `${SITE_URL}/`,
      },
      author,
      publisher,
      offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    },
    {
      "@type": "HowTo",
      name: howToNameOverride || `How to Calculate Using the ${title}`,
      description: `Step-by-step instructions to calculate and verify results with CalcDigi's ${title}.`,
      inLanguage: "en-US",
      datePublished,
      dateModified,
      isPartOf: {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        name: "Calc Digi",
        url: `${SITE_URL}/`,
      },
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
      isPartOf: {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        name: "Calc Digi",
        url: `${SITE_URL}/`,
      },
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
      isPartOf: {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        name: "Calc Digi",
        url: `${SITE_URL}/`,
      },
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
    const siblings = ALL_CALCULATORS.filter((c) => c.category === catId && c.href !== path);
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
        canonicalUrl={`${SITE_URL}${path}`}
        author={authorOverride ? { name: authorOverride.name, url: authorOverride.url?.replace(SITE_URL, "") } : undefined}
        lastUpdated={
          dateModifiedOverride
            ? new Date(`${dateModifiedOverride}T00:00:00Z`).toLocaleDateString("en-US", {
                month: "long",
                year: "numeric",
                timeZone: "UTC",
              })
            : undefined
        }
        hideEmbedAttribution={hideEmbedAttribution}
      >
        <Suspense fallback={<div className="mt-6 h-[520px] rounded-2xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900" />}>
          {children}
        </Suspense>
        {showEmbedBox ? <EmbedWidgetBox title={breadcrumbLabel || title} slug={path} /> : null}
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
            <h2>{faqTitle || "Frequently asked questions"}</h2>
            <Faq items={allFaqs} />
          </Editorial>
        </div>
      </CalculatorPage>
    </>
  );
}

export function calcMetadata(path: string, title: string, description: string): Metadata {
  return {
    title,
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
          url: `${SITE_URL}/og-image.png`,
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
      images: [`${SITE_URL}/og-image.png`],
      creator: "@CalcDigi",
      site: "@CalcDigi",
    },
  };
}
