import { Children, cloneElement, isValidElement, type ReactElement, type ReactNode } from "react";
import { ChevronRight } from "lucide-react";
import { cn } from "@/lib/cn";
import { isInlineMathExpression, renderLatexToHtml } from "@/lib/latex";
import { buildReportErrorUrl } from "@/lib/site";

export const card =
  "rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900 min-w-0 max-w-full";

/** Page frame for redesigned calculators: slate background, breadcrumb, H1. */
export function CalculatorPage({
  crumbs,
  title,
  intro,
  callout,
  canonicalUrl,
  author,
  lastUpdated,
  hideEmbedAttribution,
  children,
}: {
  crumbs: { href?: string; label: string }[];
  title: string;
  intro: ReactNode;
  callout?: string;
  canonicalUrl?: string;
  author?: { name: string; url?: string };
  lastUpdated?: string;
  hideEmbedAttribution?: boolean;
  children: ReactNode;
}) {
  const lastCrumbHref = crumbs?.[crumbs.length - 1]?.href;
  const targetUrl =
    canonicalUrl ||
    (lastCrumbHref?.startsWith("http")
      ? lastCrumbHref
      : lastCrumbHref
      ? `https://www.calcdigi.com${lastCrumbHref}`
      : "https://www.calcdigi.com");

  const cleanTitle = title
    .replace(/\s*\(Instant & Ad-Free\).*$/i, "")
    .replace(/\s*\|\s*CalcDigi.*$/i, "")
    .replace(/\s*–\s*CalcDigi.*$/i, "")
    .replace(/\s*:.*$/i, "")
    .trim();
  const calculatorName = /\bcalculat(or|ion)\b/i.test(cleanTitle)
    ? cleanTitle
    : `${cleanTitle} Calculator`;
  const anchorText = `${calculatorName} by CalcDigi`;

  return (
    <main className="fx bg-slate-50 pb-16 text-slate-900 dark:bg-slate-950 dark:text-slate-100 overflow-x-clip">
      <div className="mx-auto max-w-[1180px] px-3.5 pt-6 sm:px-6">
        <nav aria-label="Breadcrumb" className="fx-no-print mb-4">
          <ol className="flex flex-wrap items-center gap-1 text-xs sm:text-sm text-slate-500 dark:text-slate-400">
            {crumbs.map((c, i) => (
              <li key={c.label} className="flex items-center gap-1">
                {i > 0 ? <ChevronRight aria-hidden className="size-3.5" /> : null}
                {c.href ? (
                  <a href={c.href} className="inline-flex items-center min-h-[36px] py-1 px-1 hover:text-emerald-600 hover:underline dark:hover:text-emerald-400">
                    {c.label}
                  </a>
                ) : (
                  <span aria-current="page" className="inline-flex items-center min-h-[36px] py-1 px-1 text-slate-700 dark:text-slate-300">
                    {c.label}
                  </span>
                )}
              </li>
            ))}
          </ol>
        </nav>

        <div className="fx-no-print">
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-slate-900 dark:text-white break-words" style={{ fontFamily: "var(--font-sans)" }}>
            {title}
          </h1>
          <p className="mt-2 max-w-3xl text-sm sm:text-base text-slate-600 dark:text-slate-400">{intro}</p>
          {callout ? (
            <p className="mt-2.5 max-w-3xl rounded-lg border border-emerald-200/80 bg-emerald-50/70 px-3.5 py-2 text-xs sm:text-sm font-medium text-emerald-900 dark:border-emerald-900/50 dark:bg-emerald-950/30 dark:text-emerald-200">
              {callout}
            </p>
          ) : null}
          {/* E-E-A-T Freshness & Authorship Trust Line */}
          <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-500 dark:text-slate-400">
            <span className="inline-flex items-center gap-1.5 font-medium text-slate-700 dark:text-slate-300">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
              By {author?.url ? (
                <a href={author.url} className="hover:underline text-slate-700 dark:text-slate-300 font-medium">
                  {author.name}
                </a>
              ) : (
                author?.name || "CalcDigi Editorial Team"
              )}
            </span>
            <span>•</span>
            <span>Last updated: {lastUpdated || "November 2026"}</span>
            <span>•</span>
            <span className="inline-flex items-center gap-1 text-emerald-700 dark:text-emerald-400 font-medium">
              <svg className="w-3.5 h-3.5" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z" clipRule="evenodd" />
              </svg>
              Verified for Accuracy
            </span>
            <span>•</span>
            <a
              href={buildReportErrorUrl(targetUrl)}
              className="inline-flex items-center gap-1 font-medium text-slate-600 dark:text-slate-300 hover:text-emerald-700 dark:hover:text-emerald-400 underline underline-offset-2"
            >
              Report an error
            </a>
          </div>
        </div>
        {children}

        {/* Embedded Widget Bottom Attribution Bar (Visible only inside embedded iframes) */}
        {!hideEmbedAttribution ? (
          <div className="fx-embed-attribution hidden mt-4 pt-3 border-t border-slate-200 dark:border-slate-800 text-xs text-slate-500">
            <div className="flex items-center justify-between w-full">
              <span className="flex items-center gap-1.5 font-medium">
                <span className="w-2 h-2 rounded-full bg-emerald-600 inline-block"></span>
                <span>
                  Free calculator widget by{" "}
                  <a
                    href={targetUrl}
                    target="_blank"
                    rel="noopener"
                    className="text-emerald-600 dark:text-emerald-400 font-bold hover:underline"
                  >
                    {anchorText}
                  </a>
                </span>
              </span>
              <a
                href={targetUrl}
                target="_blank"
                rel="noopener"
                className="inline-flex items-center gap-1 text-[11px] font-semibold text-slate-500 hover:text-emerald-600 dark:text-slate-400 dark:hover:text-emerald-400"
              >
                <span>Open Full Screen</span>
                <span>↗</span>
              </a>
            </div>
          </div>
        ) : null}

        {/* Printable Official Invoice Header (positioned below content in DOM so crawlers index H1 immediately) */}
        <div className="fx-print-invoice-header hidden print:block mb-6 border-b-2 border-slate-900 pb-4">
          <div className="flex items-start justify-between">
            <div>
              <div className="flex items-center gap-2">
                <span className="text-2xl font-black tracking-tight text-slate-900" style={{ letterSpacing: "-0.03em" }}>
                  CalcDigi
                </span>
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-600 inline-block"></span>
              </div>
              <p className="text-xs text-slate-600 font-medium mt-0.5">
                www.calcdigi.com • High-Precision Digital Calculation Engine
              </p>
            </div>
            <div className="text-right">
              <span className="inline-block px-3 py-1 text-xs font-bold uppercase tracking-wider bg-slate-100 text-slate-900 rounded border border-slate-300">
                Official Calculation Summary
              </span>
              <p className="text-[11px] text-slate-500 mt-1 font-mono">
                Document Ref: CD-{title.replace(/[^a-zA-Z0-9]/g, "").slice(0, 8).toUpperCase()}
              </p>
            </div>
          </div>
          <div className="mt-4 pt-3 border-t border-slate-200 flex items-center justify-between">
            <div className="text-xl font-bold text-slate-900">{title}</div>
            <span className="text-xs text-slate-600 font-medium">Verified Result Sheet</span>
          </div>
        </div>

        {/* Printable Official Invoice Footer */}
        <div className="fx-print-invoice-footer hidden print:block mt-8 pt-4 border-t border-slate-300 text-center text-xs text-slate-500">
          <div className="flex items-center justify-between text-slate-600 mb-1">
            <span className="font-semibold text-slate-900">CalcDigi Platform • Precision Verified</span>
            <span>www.calcdigi.com</span>
          </div>
          <p className="text-[11px] text-slate-400">
            This calculation summary was generated by CalcDigi (www.calcdigi.com). Algorithms engineered to exact clinical, financial, and mathematical standards.
          </p>
        </div>
      </div>
    </main>
  );
}

/**
 * 12-column asymmetric tool grid: form in the left 7 columns, sticky result
 * card in the right 5. Stacks to a single column below lg.
 */
export function ToolGrid({ form, result }: { form: ReactNode; result: ReactNode }) {
  return (
    <div className="mt-6 grid gap-6 lg:grid-cols-12 lg:items-start">
      <div className="lg:col-span-7">{form}</div>
      <div className="lg:sticky lg:top-24 lg:col-span-5">{result}</div>
    </div>
  );
}

/** Long-form SEO content, always rendered below the interactive tool. */
export function Editorial({ children }: { children: ReactNode }) {
  return (
    <article
      className={cn(
        card,
        "mt-10 p-4 sm:p-8 text-[15px] leading-relaxed text-slate-700 dark:text-slate-300",
        "[&_h2]:mt-10 [&_h2]:mb-3 [&_h2]:text-xl sm:[&_h2]:text-2xl [&_h2]:font-bold [&_h2]:tracking-tight [&_h2]:text-slate-900 dark:[&_h2]:text-white [&_h2:first-child]:mt-0",
        "[&_h3]:mt-6 [&_h3]:mb-2 [&_h3]:text-base sm:[&_h3]:text-lg [&_h3]:font-semibold [&_h3]:text-slate-900 dark:[&_h3]:text-white",
        "[&_p]:mb-3 [&_ul]:mb-3 [&_ul]:list-disc [&_ul]:pl-5 sm:[&_ul]:pl-6 [&_ol]:mb-3 [&_ol]:list-decimal [&_ol]:pl-5 sm:[&_ol]:pl-6 [&_li]:mb-1",
        "[&_strong]:font-semibold [&_strong]:text-slate-900 dark:[&_strong]:text-white",
        "[&_a]:font-medium [&_a]:text-emerald-600 [&_a]:underline-offset-2 hover:[&_a]:underline dark:[&_a]:text-emerald-400",
      )}
    >
      {children}
    </article>
  );
}

function renderFormulaNode(node: ReactNode, forceDisplay?: boolean): ReactNode {
  return Children.map(node, (child, idx) => {
    if (typeof child === "string") {
      const displayMode = forceDisplay ?? !isInlineMathExpression(child);
      const { html, isLatex } = renderLatexToHtml(child, { displayMode });
      if (isLatex) {
        return (
          <span
            key={idx}
            aria-label={child}
            className="calcdigi-katex"
            dangerouslySetInnerHTML={{ __html: html }}
          />
        );
      }
      return child;
    }
    if (isValidElement<{ children?: ReactNode }>(child) && child.props?.children !== undefined) {
      return cloneElement(child as ReactElement<{ children?: ReactNode }>, {
        key: idx,
        children: renderFormulaNode(child.props.children, true),
      });
    }
    return child;
  });
}

export function Formula({ children }: { children: ReactNode }) {
  const isSimpleString = typeof children === "string";
  const inline = isSimpleString && isInlineMathExpression(children) && !/[=\n]/.test(children);

  if (inline) {
    return (
      <span className="inline-flex items-center align-baseline mx-0.5 rounded bg-slate-100/90 px-1.5 py-0.5 text-[0.95em] text-slate-900 dark:bg-slate-800/80 dark:text-slate-100">
        {renderFormulaNode(children, false)}
      </span>
    );
  }

  return (
    <span className="block my-4 overflow-x-auto rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-3 text-center text-sm sm:text-base text-slate-900 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-100 leading-relaxed [overflow-wrap:anywhere]">
      {renderFormulaNode(children, true)}
    </span>
  );
}

export function DataTable({ head, rows, highlight }: { head: string[]; rows: ReactNode[][]; highlight?: number }) {
  return (
    <div className="my-6 rounded-xl border border-slate-200/90 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900 overflow-hidden w-full max-w-full min-w-0">
      {/* Mobile Swipe Hint */}
      <div className="flex items-center justify-between px-3.5 py-1.5 text-[11px] font-medium text-slate-500 bg-slate-50 border-b border-slate-200/70 dark:bg-slate-900/80 dark:border-slate-800 dark:text-slate-400 sm:hidden">
        <span className="flex items-center gap-1">
          <span>📊</span> Data Benchmarks
        </span>
        <span className="text-emerald-700 dark:text-emerald-400 font-semibold flex items-center gap-1">
          Scroll table horizontally &rarr;
        </span>
      </div>
      <div className="overflow-x-auto scrollbar-thin w-full max-w-full min-w-0">
        <table className="w-full min-w-[680px] text-left text-sm border-collapse">
          <thead className="bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-200 border-b border-slate-200 dark:border-slate-800">
            <tr>
              {head.map((h, colIdx) => (
                <th
                  key={h}
                  scope="col"
                  className={cn(
                    "px-4 py-2.5 font-semibold",
                    colIdx === 0
                      ? "sticky left-0 z-20 bg-slate-100 shadow-[2px_0_5px_-2px_rgba(0,0,0,0.1)] dark:bg-slate-800 whitespace-nowrap min-w-[130px]"
                      : "whitespace-nowrap sm:whitespace-normal"
                  )}
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
            {rows.map((r, i) => {
              const isHigh = highlight === i;
              return (
                <tr
                  key={i}
                  className={cn(
                    isHigh && "bg-emerald-50 font-medium dark:bg-emerald-950/40"
                  )}
                >
                  {r.map((cell, j) => (
                    <td
                      key={j}
                      className={cn(
                        "px-4 py-2.5 tabular-nums text-slate-800 dark:text-slate-200",
                        j === 0 && (
                          isHigh
                            ? "sticky left-0 z-10 bg-emerald-50/95 font-semibold shadow-[2px_0_5px_-2px_rgba(0,0,0,0.1)] dark:bg-emerald-950"
                            : "sticky left-0 z-10 bg-white font-semibold shadow-[2px_0_5px_-2px_rgba(0,0,0,0.1)] dark:bg-slate-900"
                        ),
                        j > 0 && "whitespace-nowrap sm:whitespace-normal"
                      )}
                    >
                      {cell}
                    </td>
                  ))}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function renderFaqAnswer(text: string) {
  if (!text.includes("**")) return text;
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, idx) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <strong key={idx} className="font-semibold text-slate-900 dark:text-white">
          {part.slice(2, -2)}
        </strong>
      );
    }
    return part;
  });
}

export function Faq({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div className="divide-y divide-slate-200 rounded-xl border border-slate-200 dark:divide-slate-800 dark:border-slate-800">
      {items.map((it) => (
        <details key={it.q} className="group">
          <summary className="flex min-h-[48px] cursor-pointer items-center justify-between gap-4 px-4 py-3 font-semibold text-slate-900 dark:text-white">
            {it.q}
            <span aria-hidden className="text-xl leading-none text-emerald-600 transition-transform group-open:rotate-45">
              +
            </span>
          </summary>
          <p className="px-4 pb-4 !mb-0">{renderFaqAnswer(it.a)}</p>
        </details>
      ))}
    </div>
  );
}

export function RelatedLinks({ links }: { links: { href: string; icon: string; name: string }[] }) {
  const canonicalLinks = links.slice(0, 4).map((l) => {
    let cleanHref = l.href;
    if (cleanHref.startsWith("http://") || cleanHref.startsWith("https://")) {
      cleanHref = cleanHref.replace(/^https?:\/\/(?:www\.)?calcdigi\.com/, "");
    }
    const fullHref = `https://www.calcdigi.com${cleanHref.startsWith("/") ? cleanHref : `/${cleanHref}`}`;

    let name = l.name.trim();
    if (cleanHref.includes("/gpa-calculator") && (name === "GPA" || name === "GPA Calculator")) {
      name = "GPA Calculator (4.0 Scale)";
    } else if (cleanHref.includes("/loan-calculator") && (name === "Loan" || name === "Loan Calculator")) {
      name = "Loan Payment Calculator";
    } else if (cleanHref.includes("/study-hours-calculator") && (name === "Study" || name === "Study Hours" || name === "Study Hours Calculator: College Credits & Plan")) {
      name = "Study Hours Calculator";
    } else if (!name.toLowerCase().includes("calculator") && !name.toLowerCase().includes("converter") && !name.toLowerCase().includes("hub")) {
      name = `${name} Calculator`;
    }

    return {
      href: fullHref,
      icon: l.icon,
      name,
    };
  });

  return (
    <ul className="!list-none !pl-0 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-3">
      {canonicalLinks.map((l) => (
        <li key={l.href} className="!mb-0">
          <a
            href={l.href}
            className="flex min-h-[44px] items-center gap-2.5 rounded-lg border border-slate-200 px-3.5 py-2.5 !text-slate-800 !no-underline hover:border-emerald-300 hover:bg-emerald-50/70 dark:border-slate-800 dark:!text-slate-200 dark:hover:bg-slate-800 transition-colors"
          >
            <span aria-hidden className="text-lg shrink-0">{l.icon}</span>
            <span className="text-sm font-medium leading-snug">{l.name}</span>
          </a>
        </li>
      ))}
    </ul>
  );
}

/** JSON-LD script tag. */
export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}

/** On single-column layouts the result sits below the form; bring it into view after "Calculate". */
export function revealResult(id: string) {
  if (typeof window === "undefined" || !window.matchMedia("(max-width: 1023px)").matches) return;
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
}
