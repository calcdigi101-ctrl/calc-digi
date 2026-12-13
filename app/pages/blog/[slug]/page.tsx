import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Calculator, ArrowRight, ArrowLeft, CheckCircle2, BookMarked, ExternalLink } from "lucide-react";
import { CalculatorPage, Editorial, JsonLd } from "@/components/flagship/shell";
import { getArticles, getArticleBySlug } from "@/lib/articles";
import { resolveArticleAttribution } from "@/lib/blogAttribution";
import { getBlogOgUrl } from "@/lib/og";
import { SITE_URL } from "@/lib/site";
import { TOTAL_CALCULATOR_COUNT } from "@/lib/calculators";

export const revalidate = 60;
// Allow new articles published in Supabase to be rendered dynamically on first request
export const dynamicParams = true;

export async function generateStaticParams() {
  const articles = await getArticles();
  return articles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const article = await getArticleBySlug(slug);
  if (!article) return {};
  const path = `/pages/blog/${article.slug}`;
  const ogImage = getBlogOgUrl(article.slug);
  return {
    title: `${article.title}`,
    description: article.excerpt,
    openGraph: {
      title: article.title,
      description: article.excerpt,
      type: "article",
      url: `${SITE_URL}${path}`,
      siteName: "CalcDigi",
      publishedTime: article.published_at,
      modifiedTime: article.updated_at,
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: `${article.title}: ${article.category} Formula and Benchmark Visual`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: article.title,
      description: article.excerpt,
      images: [ogImage],
      creator: "@CalcDigi",
      site: "@CalcDigi",
    },
    alternates: { canonical: path },
  };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = await getArticleBySlug(slug);
  if (!article) notFound();

  const fmt = (d: string) =>
    new Date(d).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" });
  const url = `${SITE_URL}/pages/blog/${article.slug}`;
  const { author, reviewer, sources } = resolveArticleAttribution(article.slug, article.category);

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
                { "@type": "ListItem", position: 2, name: "Blog & Guides", item: `${SITE_URL}/pages/blog` },
                { "@type": "ListItem", position: 3, name: article.title, item: url },
              ],
            },
            {
              "@type": "Article",
              headline: article.title,
              description: article.excerpt,
              datePublished: article.published_at,
              dateModified: article.updated_at,
              mainEntityOfPage: url,
              author: {
                "@type": "Person",
                name: author.name,
                jobTitle: author.role,
                url: `${SITE_URL}${author.profilePath}`,
              },
              reviewedBy: {
                "@type": "Person",
                name: reviewer.name,
                jobTitle: reviewer.role,
                url: `${SITE_URL}${reviewer.profilePath}`,
              },
              publisher: { "@type": "Organization", name: "CalcDigi", url: `${SITE_URL}/` },
              citation: sources.map((s) => s.url),
            },
          ],
        }}
      />
      <CalculatorPage
        crumbs={[{ href: "/", label: "Home" }, { href: "/pages/blog", label: "Blog & Guides" }, { label: article.title }]}
        title={article.title}
        intro={
          <span className="flex flex-wrap items-center gap-2 text-xs sm:text-sm">
            <span className="font-semibold text-emerald-800 dark:text-emerald-300">{article.category}</span>
            <span>·</span>
            <span>{article.read_minutes} min read</span>
            <span>·</span>
            <span>
              By{" "}
              <Link href={author.profilePath} className="font-semibold text-slate-900 dark:text-white underline">
                {author.name}
              </Link>
            </span>
            <span>·</span>
            <span>
              Published <time dateTime={article.published_at}>{fmt(article.published_at)}</time>
            </span>
            <span>·</span>
            <span>
              Updated <time dateTime={article.updated_at}>{fmt(article.updated_at)}</time>
            </span>
            <span>·</span>
            <span className="inline-flex items-center gap-1 text-emerald-700 dark:text-emerald-400 font-medium">
              <CheckCircle2 className="size-3.5" />
              Reviewed by {reviewer.name}
            </span>
          </span>
        }
      >
        <div className="max-w-3xl space-y-8">
          <figure className="overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-xs">
            <img
              src={`/api/og?type=blog&slug=${encodeURIComponent(article.slug)}`}
              alt={`${article.title}: ${article.category} visual benchmark chart and key formula summary`}
              width={1200}
              height={630}
              loading="eager"
              className="w-full h-auto block"
            />
            <figcaption className="px-4 py-2.5 text-xs text-slate-600 dark:text-slate-400 border-t border-slate-100 dark:border-slate-800">
              Visual Benchmark Summary: {article.title} ({article.category})
            </figcaption>
          </figure>
          <Editorial>
            <div className="fx-prose" dangerouslySetInnerHTML={{ __html: article.content }} />
          </Editorial>

          {/* Primary Sources & Methodology References */}
          <section
            aria-label="Primary Sources and Methodology"
            className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 shadow-xs"
          >
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300 mb-3">
              <BookMarked className="size-4 text-emerald-600 dark:text-emerald-400" />
              Primary Sources &amp; Methodology References
            </div>
            <ul className="space-y-2 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
              {sources.map((src) => (
                <li key={src.url} className="flex items-start gap-2">
                  <span className="text-emerald-600 dark:text-emerald-400 font-bold" aria-hidden="true">•</span>
                  <span>
                    <strong className="text-slate-900 dark:text-white">{src.publisher}:</strong>{" "}
                    <a
                      href={src.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-emerald-700 dark:text-emerald-400 hover:underline inline-flex items-center gap-1"
                    >
                      {src.label}
                      <ExternalLink className="size-3 inline" />
                    </a>
                  </span>
                </li>
              ))}
            </ul>
            <p className="mt-3 pt-3 border-t border-slate-100 dark:border-slate-800 text-xs text-slate-500 dark:text-slate-400">
              Authored by <strong className="text-slate-700 dark:text-slate-200">{author.name}</strong> ({author.role}) and reviewed for mathematical accuracy by{" "}
              <strong className="text-slate-700 dark:text-slate-200">{reviewer.name}</strong> ({reviewer.role}). Read our{" "}
              <Link href="/pages/about" className="text-emerald-700 dark:text-emerald-400 underline">
                Editorial &amp; Calculation Standards
              </Link>.
            </p>
          </section>

          {/* Related Calculator Highlight Card */}
          {article.related_calculator_url && (
            <div className="rounded-2xl border border-emerald-200/90 dark:border-emerald-800/60 bg-gradient-to-br from-[#f2f9f5] via-white to-emerald-50/40 dark:from-slate-900 dark:via-slate-900 dark:to-emerald-950/30 p-6 sm:p-7 shadow-xs">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div className="space-y-1.5">
                  <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-800 dark:text-emerald-300">
                    <Calculator className="size-4 text-emerald-600" />
                    Put These Numbers to Work
                  </div>
                  <h4 className="font-serif text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
                    Run Your Exact Scenario in Our Calculator
                  </h4>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                    Test your custom numbers, compare scenarios, and export instant calculations with 100% accuracy.
                  </p>
                </div>
                <a
                  href={article.related_calculator_url}
                  className="whitespace-nowrap px-5 py-3 rounded-xl bg-[#18533b] hover:bg-[#13422f] text-white font-semibold text-sm transition-all shadow-xs hover:shadow-md inline-flex items-center gap-2 cursor-pointer self-stretch sm:self-center justify-center"
                >
                  Open Calculator
                  <ArrowRight className="size-4" />
                </a>
              </div>
            </div>
          )}

          {/* Back to Guides Navigation */}
          <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between">
            <Link
              href="/pages/blog"
              className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-emerald-700 dark:text-emerald-400 hover:underline"
            >
              <ArrowLeft className="size-4" />
              Back to All Guides &amp; Articles
            </Link>
            <Link
              href="/calculators"
              className="text-xs sm:text-sm font-medium text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200"
            >
              Browse {TOTAL_CALCULATOR_COUNT} Calculators →
            </Link>
          </div>
        </div>
      </CalculatorPage>
    </>
  );
}
