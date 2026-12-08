import type { Metadata } from "next";
import Link from "next/link";
import TimeCalculatorComponent from "@/components/calcs/datetime/time-calculator";
import { CalcPage } from "@/components/flagship/CalcPage";
import { DataTable, Formula } from "@/components/flagship/shell";
import { SexagesimalTimeSubdivisionHierarchyChart } from "@/components/flagship/datetime/editorial-charts";

const PATH = "/calculators/datetime/time-calculator";
const TITLE = "Time Calculator: Add & Subtract Hours, Minutes";
const FULL_TITLE = "Time Calculator: Add & Subtract Hours, Minutes | CalcDigi";
const DESCRIPTION =
  "Free online time calculator to add or subtract hours and minutes using base-60 math. Convert total time into decimal hours, minutes, and seconds instantly.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: PATH },
  openGraph: {
    title: FULL_TITLE,
    description: DESCRIPTION,
    type: "website",
    url: PATH,
    siteName: "CalcDigi",
    images: [
      {
        url: "https://www.calcdigi.com/og-image.png",
        width: 1200,
        height: 630,
        alt: "Time Calculator - CalcDigi",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: FULL_TITLE,
    description: DESCRIPTION,
    images: ["https://www.calcdigi.com/og-image.png"],
    creator: "@CalcDigi",
    site: "@CalcDigi",
  },
};

const RELATED_CALCULATORS = [
  { href: "/calculators/datetime/time-duration-calculator", icon: "⏱️", name: "Time Duration Calculator" },
  { href: "/calculators/datetime/workdays-calculator", icon: "💼", name: "Workdays & Business Days Calculator" },
  { href: "/calculators/datetime/date-difference-calculator", icon: "📅", name: "Date Difference Calculator" },
  { href: "/calculators/datetime/time-zone-converter", icon: "🌐", name: "Time Zone Converter" },
];

const FAQ_ITEMS = [
  {
    q: "How do you add hours and minutes without making base-60 mistakes?",
    a: "Add the minutes separately from the hours. Whenever total minutes reach 60 or more, subtract 60 and carry 1 hour. For example, 8h 45m + 3h 30m gives 11 hours and 75 minutes; carrying 60 minutes as 1 hour leaves 12 hours and 15 minutes (12.25 decimal hours).",
  },
  {
    q: "How do you convert hours and minutes into decimal hours for payroll?",
    a: "Divide the minutes by 60 and add to the whole hours: Decimal Hours = Hours + (Minutes ÷ 60). For example, 8 hours and 45 minutes equals 8 + (45 ÷ 60) = 8.75 decimal hours.",
  },
  {
    q: "How does subtracting time across midnight work?",
    a: "When you subtract a larger time from a smaller clock time (such as 01:15 minus 03:45), the raw difference is -2h 30m (-150 minutes). On a 24-hour clock, adding 24 hours (1,440 minutes) wraps the result to 21:30 (9:30 PM) the night before.",
  },
  {
    q: "Why does time use base 60 instead of base 10?",
    a: "Base-60 (sexagesimal) comes from ancient Mesopotamian astronomy because 60 divides cleanly by 2, 3, 4, 5, 6, 10, 12, 15, 20, and 30 without repeating decimals—making half-hours, quarter-hours, and thirds of an hour exact.",
  },
  {
    q: "What is the 7-minute rule for 2026 payroll time rounding?",
    a: "Under US FLSA (29 CFR §785.48) quarter-hour rounding rules still used by many payroll systems in 2026, 1 to 7 minutes past a quarter hour round down (0.00 or 0.25) and 8 to 14 minutes round up—provided rounding stays neutral and does not systematically underpay employees. Many 2026 cloud timesheets instead bill to the exact minute (decimal hour to 2–4 decimals).",
  },
];

export default function TimeCalculatorPage() {
  return (
    <CalcPage
      path={PATH}
      breadcrumbLabel="Time Calculator"
      intro="Add or subtract hours and minutes with exact base-60 arithmetic. Instantly convert totals into payroll decimal hours, total minutes, seconds, and 24-hour clock wrap."
      category={{ href: "/pages/datetime", label: "Date & Time" }}
      title="Time Calculator: Add & Subtract Hours and Minutes"
      description={DESCRIPTION}
      appCategory="UtilityApplication"
      authorOverride={{
        "@type": "Person",
        name: "CalcDigi Editorial Team",
        url: "https://www.calcdigi.com/pages/about",
      }}
      howToNameOverride="How to Add and Subtract Hours and Minutes"
      datePublishedOverride="2026-01-01"
      dateModifiedOverride="2026-12-08"
      exactFaq={true}
      related={RELATED_CALCULATORS}
      faq={FAQ_ITEMS}
      article={
        <>
          <div className="not-prose mb-8 rounded-2xl border border-emerald-100 bg-emerald-50/60 p-5 dark:border-emerald-950/40 dark:bg-emerald-950/20">
            <div className="mb-2 text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <span className="text-emerald-600 dark:text-emerald-400">⏱️</span> Quick Answer: Base-60 Time Math &amp; Decimal Hours
            </div>
            <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
              Because every hour holds <strong>60 minutes</strong> (not 100), you cannot add <code>8.45 + 3.30</code> on a regular calculator—that gives <code>11.75</code> instead of <code>12h 15m</code> (<code>12.25</code> decimal hours). Convert both times to minutes, add or subtract, then divide by <code>60</code>. Calculating elapsed time between a start and end clock time? Use our{" "}
              <Link href="/calculators/datetime/time-duration-calculator" className="font-semibold text-emerald-700 underline dark:text-emerald-300">
                time duration calculator
              </Link>{" "}
              or adjust for global offsets in our{" "}
              <Link href="/calculators/datetime/time-zone-converter" className="font-semibold text-emerald-700 underline dark:text-emerald-300">
                time zone converter
              </Link>
              .
            </p>
          </div>

          <h2>Worked Examples: Payroll Addition &amp; Shift Deduction</h2>
          <p>
            Here is how base-60 carry and borrow arithmetic works in two real-world scenarios: adding overtime to a shift and subtracting an unpaid meal break.
          </p>
          <div className="not-prose my-5 grid gap-4 md:grid-cols-2">
            <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
              <div className="text-xs font-bold uppercase tracking-wide text-emerald-700 dark:text-emerald-400 mb-1">
                Example 1: Shift + Overtime Addition
              </div>
              <p className="text-sm font-semibold text-slate-900 dark:text-white mb-2">
                Add 8h 45m + 3h 30m
              </p>
              <ul className="text-xs space-y-1.5 text-slate-700 dark:text-slate-300">
                <li><strong>Convert to Minutes:</strong> (8 × 60 + 45) = 525 mins; (3 × 60 + 30) = 210 mins</li>
                <li><strong>Sum Minutes:</strong> 525 + 210 = <strong>735 minutes</strong></li>
                <li><strong>Convert to HH:MM:</strong> 735 ÷ 60 = 12 remainder 15 → <strong>12h 15m</strong></li>
                <li><strong>Decimal Hours (Payroll):</strong> 12 + (15 ÷ 60) = <strong>12.25 hours</strong></li>
              </ul>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
              <div className="text-xs font-bold uppercase tracking-wide text-blue-700 dark:text-blue-400 mb-1">
                Example 2: Unpaid Break Subtraction
              </div>
              <p className="text-sm font-semibold text-slate-900 dark:text-white mb-2">
                Subtract 10h 00m − 1h 45m
              </p>
              <ul className="text-xs space-y-1.5 text-slate-700 dark:text-slate-300">
                <li><strong>Convert to Minutes:</strong> 600 mins − 105 mins = <strong>495 minutes</strong></li>
                <li><strong>Convert to HH:MM:</strong> 495 ÷ 60 = 8 remainder 15 → <strong>8h 15m</strong></li>
                <li><strong>Decimal Hours (Payroll):</strong> 8 + (15 ÷ 60) = <strong>8.25 hours</strong></li>
                <li><strong>Cross-Midnight Check:</strong> 1h 15m − 3h 45m = <strong>−2h 30m</strong> (or <strong>21:30</strong> on a 24h clock)</li>
              </ul>
            </div>
          </div>

          <h2>Time Arithmetic &amp; Decimal Conversion Formulas</h2>
          <Formula>
            Total Minutes = (Hours × 60) + Minutes
            <br />
            Net Minutes = Total Minutes 1 ± Total Minutes 2
            <br />
            Result Hours = floor(|Net Minutes| ÷ 60),  Result Minutes = |Net Minutes| mod 60
            <br />
            Decimal Hours = Net Minutes ÷ 60  =  Hours + (Minutes ÷ 60) + (Seconds ÷ 3600)
          </Formula>

          <h2>Minutes to Decimal Hours Conversion Chart (Payroll &amp; Billing)</h2>
          <p>
            In 2026 payroll software, consulting invoices, and legal billing, hours are multiplied by hourly pay rates in decimal form—not minutes. Keep this quick reference chart handy when checking timesheets:
          </p>
          <DataTable
            head={["Minutes", "Decimal Hours", "Fraction of Hour", "Total Seconds", "Common Billing / Timesheet Use"]}
            rows={[
              ["05 Minutes", "0.0833 hrs", "1/12 hour", "300 sec", "Short rest break / micro-task"],
              ["06 Minutes", "0.1000 hrs", "1/10 hour", "360 sec", "Legal & consulting 0.1-hr billing unit"],
              ["10 Minutes", "0.1667 hrs", "1/6 hour", "600 sec", "Daily standup / dispatch check"],
              ["15 Minutes", "0.2500 hrs", "1/4 hour", "900 sec", "FLSA quarter-hour payroll increment"],
              ["20 Minutes", "0.3333 hrs", "1/3 hour", "1,200 sec", "Short study or sprint block"],
              ["30 Minutes", "0.5000 hrs", "1/2 hour", "1,800 sec", "Standard unpaid lunch break"],
              ["45 Minutes", "0.7500 hrs", "3/4 hour", "2,700 sec", "Three-quarter hour class or meeting"],
              ["50 Minutes", "0.8333 hrs", "5/6 hour", "3,000 sec", "Standard clinical therapy session"],
              ["60 Minutes", "1.0000 hrs", "1 full hour", "3,600 sec", "Full hourly pay or billing unit"],
              ["90 Minutes", "1.5000 hrs", "1.5 hours", "5,400 sec", "Workshop block or match duration"],
            ]}
            highlight={3}
          />

          <h2>Time Hierarchy: Base-60 vs. Decimal Scaling</h2>
          <SexagesimalTimeSubdivisionHierarchyChart />

          <h2>2026 Payroll Rounding vs. Exact-Minute Tracking</h2>
          <p>
            A common source of timesheet discrepancies is assuming all employers round the same way. Under federal wage rules (FLSA 29 CFR §785.48), employers may round clock-ins to the nearest 5, 6 (tenth-hour), or 15 minutes (the 7-minute rule: <code>:01–:07</code> rounds down, <code>:08–:14</code> rounds up) only if rounding averages out fairly over time. Because modern 2026 mobile timecards record exact timestamps, most payroll platforms now pay by exact decimal hours (<code>Minutes ÷ 60</code> rounded to 2 or 4 decimal places).
          </p>

          <h2>Related Time &amp; Schedule Tools</h2>
          <p>
            If you need to count business days across holidays, open our{" "}
            <Link href="/calculators/datetime/workdays-calculator" className="font-semibold text-emerald-600 underline dark:text-emerald-400">
              workdays calculator
            </Link>
            . For multi-day spans between calendar dates, use our{" "}
            <Link href="/calculators/datetime/date-difference-calculator" className="font-semibold text-emerald-600 underline dark:text-emerald-400">
              date difference calculator
            </Link>
            , convert units like milliseconds or days in our{" "}
            <Link href="/calculators/measurements/time-converter" className="font-semibold text-emerald-600 underline dark:text-emerald-400">
              time converter
            </Link>
            , or calculate overtime pay rates with our{" "}
            <Link href="/calculators/math/percentage-calculator" className="font-semibold text-emerald-600 underline dark:text-emerald-400">
              percentage calculator
            </Link>
            .
          </p>
        </>
      }
    >
      <TimeCalculatorComponent />
    </CalcPage>
  );
}
