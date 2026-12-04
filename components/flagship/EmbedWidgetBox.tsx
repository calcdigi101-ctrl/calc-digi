"use client";

import { useState } from "react";

interface EmbedWidgetBoxProps {
  title: string;
  slug: string; // e.g. "/calculators/education/study-hours-calculator"
}

export function EmbedWidgetBox({ title, slug }: EmbedWidgetBoxProps) {
  const [copied, setCopied] = useState(false);
  const fullUrl = `https://www.calcdigi.com${slug}`;
  const embedUrl = `${fullUrl}?embed=1`;

  const snippet = `<div style="max-width:680px;margin:16px auto;">
  <iframe src="${embedUrl}" title="${title}" width="100%" height="520" style="border:1px solid #e2e8f0;border-radius:12px;" loading="lazy"></iframe>
  <p style="font-size:12px;color:#64748b;margin-top:6px;text-align:right;">
    Powered by <a href="${fullUrl}" target="_blank" rel="noopener">${title} - CalcDigi</a>
  </p>
</div>`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(snippet);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Fallback ignored
    }
  };

  return (
    <section className="fx-no-print mt-8 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/60 p-5">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
        <div>
          <h3 className="text-base font-semibold text-slate-900 dark:text-white">
            Embed This Calculator on Your Site
          </h3>
          <p className="text-xs text-slate-600 dark:text-slate-400">
            Free for blogs, university guides, and financial resources.
          </p>
        </div>
        <button
          type="button"
          onClick={handleCopy}
          className="px-3.5 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-medium transition-colors"
        >
          {copied ? "Copied Embed Code" : "Copy Embed HTML"}
        </button>
      </div>
      <pre className="overflow-x-auto rounded-xl bg-slate-900 text-slate-100 p-3 text-xs leading-relaxed">
        <code>{snippet}</code>
      </pre>
    </section>
  );
}
