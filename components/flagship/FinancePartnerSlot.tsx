import { AFFILIATE_DISCLOSURE, getFinancePartnerOffers } from "@/lib/affiliates";

/**
 * Finance-only partner/affiliate resource slot with explicit FTC disclosure.
 * Must NEVER render on Health, Baby, Education, Science, or non-financial categories.
 */
export function FinancePartnerSlot({
  calcPath,
  calcTitle,
}: {
  calcPath: string;
  calcTitle: string;
}) {
  const offers = getFinancePartnerOffers(calcPath);

  return (
    <aside
      aria-label={`Financial partner resources and advertising disclosure for ${calcTitle}`}
      data-affiliate-slot="finance-only"
      className="fx-no-print mt-8 rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center rounded-full bg-amber-100 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-amber-900 dark:bg-amber-950/60 dark:text-amber-300">
            Advertising Disclosure
          </span>
          <h2 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">
            Compare Rates &amp; Financial Resources
          </h2>
        </div>
        <span className="text-[11px] text-slate-500 dark:text-slate-400">
          Finance tools only
        </span>
      </div>

      <p className="mb-4 rounded-xl border border-slate-200/80 bg-slate-50 px-3.5 py-2.5 text-xs text-slate-600 dark:border-slate-800 dark:bg-slate-950/60 dark:text-slate-300 leading-relaxed">
        {AFFILIATE_DISCLOSURE}
      </p>

      <div className="grid gap-3 sm:grid-cols-2">
        {offers.map((offer) => (
          <div
            key={offer.id}
            className="flex flex-col justify-between rounded-xl border border-slate-200 bg-slate-50/50 p-4 dark:border-slate-800 dark:bg-slate-950/40"
          >
            <div>
              <div className="mb-1.5 flex items-center justify-between gap-2">
                <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
                  {offer.label}
                </span>
                {offer.isSponsored ? (
                  <span className="rounded bg-slate-200 px-1.5 py-0.5 text-[10px] font-semibold text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                    Sponsored
                  </span>
                ) : null}
              </div>
              <h3 className="text-sm font-bold text-slate-900 dark:text-white leading-snug">
                {offer.headline}
              </h3>
              <p className="mt-1.5 text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                {offer.description}
              </p>
            </div>
            <div className="mt-3 pt-2 border-t border-slate-200/70 dark:border-slate-800">
              <a
                href={offer.href}
                rel={offer.isSponsored ? "sponsored nofollow" : undefined}
                className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 hover:underline dark:text-emerald-400"
              >
                <span>{offer.ctaLabel}</span>
                <span aria-hidden="true">-&gt;</span>
              </a>
            </div>
          </div>
        ))}
      </div>
    </aside>
  );
}
