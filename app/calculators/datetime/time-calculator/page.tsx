import type { Metadata } from "next";
import Link from "next/link";
import TimeCalculatorComponent from "@/components/calcs/datetime/time-calculator";
import { CalcPage } from "@/components/flagship/CalcPage";
import { DataTable, Formula } from "@/components/flagship/shell";
import { SexagesimalTimeSubdivisionHierarchyChart } from "@/components/flagship/datetime/editorial-charts";

const PATH = "/calculators/datetime/time-calculator";
const TITLE = "Time Calculator: Add & Subtract Hours & Decimal Math";
const FULL_TITLE = "Time Calculator: Add & Subtract Hours & Decimal Math | CalcDigi";
const DESCRIPTION =
  "Free online time calculator to add or subtract hours and minutes with base-60 math. Convert total time into decimal hours, seconds, and 24-hour clock wrap.";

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
        alt: "Time Calculator by CalcDigi",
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
  { href: "/calculators/measurements/time-converter", icon: "🔄", name: "Time Unit Converter" },
];

const FAQ_ITEMS = [
  {
    q: "How do you add hours and minutes without base-60 errors?",
    a: "Add minutes separately from hours. Whenever minutes reach 60 or more, subtract 60 and carry 1 hour. For example, 8h 45m + 3h 30m gives 11 hours and 75 minutes; carrying 60 minutes leaves 12 hours and 15 minutes (12.25 decimal hours).",
  },
  {
    q: "Why does 0.45 plus 0.45 equal 1h 30m on a time sheet instead of 0.90?",
    a: "If 0.45 is shorthand for 45 minutes (0h 45m), adding two 45-minute blocks totals 90 minutes, which carries over to 1 hour and 30 minutes (1.50 decimal hours). If 0.45 is already decimal hours (27 minutes each), then 0.45 + 0.45 = 0.90 decimal hours (54 minutes).",
  },
  {
    q: "How do you convert hours and minutes to decimal hours, seconds, or milliseconds?",
    a: "Divide minutes by 60 for decimal hours: Hours + (Minutes / 60). Multiply total hours by 3,600 for seconds, or by 3,600,000 for milliseconds. For instance, 1.5 hours equals 90 minutes, 5,400 seconds (1.5 * 60 * 60), or 5,400,000 milliseconds.",
  },
  {
    q: "What is the difference between a Time Calculator and a Time Duration Calculator?",
    a: "A Time Calculator adds or subtracts durations in hours and minutes (like 8h 45m + 3h 30m) and converts them to decimal hours or seconds. A Time Duration Calculator measures elapsed hours between two clock timestamps (like 9:00 AM to 5:30 PM with a meal break).",
  },
  {
    q: "What is the 7-minute rule for 2026 payroll time rounding?",
    a: "Under US FLSA rules (29 CFR 785.48), employers using quarter-hour rounding round 1 to 7 minutes past the quarter hour down and 8 to 14 minutes up, provided rounding stays neutral. Most 2026 cloud timesheets instead pay exact decimal hours (Minutes / 60).",
  },
];

export default function TimeCalculatorPage() {
  return (
    <CalcPage
      path={PATH}
      breadcrumbLabel="Time Calculator"
      intro="Add or subtract hours and minutes with exact base-60 arithmetic. Instantly convert sums or differences into payroll decimal hours, total minutes, seconds, and 24-hour clock wrap."
      category={{ href: "/pages/datetime", label: "Date & Time" }}
      title="Time Calculator: Add & Subtract Hours and Minutes"
      description={DESCRIPTION}
      appCategory="UtilityApplication"
      mathSolver={{
        name: "Time Calculator",
        assesses: ["Sexagesimal Arithmetic", "Time Addition and Subtraction", "Decimal Hours Conversion"],
        eduQuestionType: ["Arithmetic"],
      }}
      authorOverride={{
        "@type": "Person",
        name: "CalcDigi Editorial Team",
        url: "https://www.calcdigi.com/pages/about",
      }}
      howToNameOverride="How to Add and Subtract Hours and Minutes"
      datePublishedOverride="2026-01-01"
      dateModifiedOverride="2026-12-15"
      showEmbedBox={true}
      hideEmbedAttribution={true}
      exactFaq={true}
      related={RELATED_CALCULATORS}
      faq={FAQ_ITEMS}
      article={
        <>
          {/* Quick Answer & Formula Block (AEO) */}
          <div className="not-prose mb-8 rounded-2xl border border-emerald-100 bg-emerald-50/60 p-5 dark:border-emerald-950/40 dark:bg-emerald-950/20">
            <div className="mb-2 text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <span className="text-emerald-600 dark:text-emerald-400">⏱️</span> Quick Answer &amp; Formula: Base-60 Time Math
            </div>
            <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
              Convert each operand to total minutes with <code>Minutes = (Hours × 60) + Minutes</code>, add or subtract, then divide by 60 (<code>Hours = floor(|Net| ÷ 60)</code>, remainder = minutes) and get payroll decimal hours via <code>Net Minutes ÷ 60</code>. Need hours between two clock times (9:00 AM to 5:30 PM)? Use our{" "}
              <Link href="/calculators/datetime/time-duration-calculator" className="font-semibold text-emerald-700 underline dark:text-emerald-300">
                time duration calculator
              </Link>
              .
            </p>
          </div>

          <h2>Time Addition, Subtraction &amp; Decimal Conversion Formulas</h2>
          <p>
            Unlike base-10 money, every hour contains 60 minutes and every minute contains 60 seconds. Converting durations into a single minute total avoids carry and borrow errors before converting back into hours, minutes, decimal hours, seconds, or milliseconds.
          </p>
          <Formula>
            <div className="font-sans text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
              Base-60 Time Arithmetic &amp; Conversion Equations
            </div>
            Total Minutes = (Hours × 60) + Minutes
            <br />
            Net Minutes = Total Minutes 1 ± Total Minutes 2
            <br />
            Result HH:MM = floor(|Net Minutes| ÷ 60) hrs, (|Net Minutes| mod 60) mins
            <br />
            Decimal Hours = Net Minutes ÷ 60  |  Seconds = Net Minutes × 60  |  Milliseconds = Seconds × 1,000
            <br />
            24-Hour Clock Modulo = ((Net Minutes mod 1,440) + 1,440) mod 1,440
          </Formula>

          <h2>Worked Examples: Payroll Shift Math &amp; Cross-Midnight Wrap</h2>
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
                <li><strong>Carry to HH:MM:</strong> 735 ÷ 60 = 12 remainder 15 → <strong>12h 15m</strong></li>
                <li><strong>Decimal &amp; Seconds:</strong> 12 + (15 ÷ 60) = <strong>12.25 hrs</strong> (44,100 sec)</li>
              </ul>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
              <div className="text-xs font-bold uppercase tracking-wide text-blue-700 dark:text-blue-400 mb-1">
                Example 2: Cross-Midnight Subtraction (Edge Case)
              </div>
              <p className="text-sm font-semibold text-slate-900 dark:text-white mb-2">
                Subtract 1h 15m − 3h 45m
              </p>
              <ul className="text-xs space-y-1.5 text-slate-700 dark:text-slate-300">
                <li><strong>Convert to Minutes:</strong> 75 mins − 225 mins = <strong>−150 minutes</strong></li>
                <li><strong>Signed Delta:</strong> −150 ÷ 60 = <strong>−2h 30m (−2.50 decimal hrs)</strong></li>
                <li><strong>24-Hour Clock Modulo:</strong> (−150 + 1,440) = 1,290 mins → <strong>21:30 (9:30 PM)</strong></li>
                <li><strong>12-Hour Dial Modulo (720):</strong> 1,290 mod 720 = 570 mins → <strong>9:30</strong></li>
              </ul>
            </div>
          </div>

          <h2>Minutes to Decimal Hours, Seconds &amp; Billing Increments</h2>
          <p>
            In 2026 payroll software, consulting invoices, and legal timesheets, minutes must be converted to decimal hours before multiplying by an hourly rate.
          </p>
          <DataTable
            head={["Minutes", "Decimal Hours", "Fraction", "Total Seconds", "Milliseconds", "Common Billing / Payroll Use"]}
            rows={[
              ["05 Minutes", "0.0833 hrs", "1/12 hr", "300 s", "300,000 ms", "5-minute dispatch or break increment"],
              ["06 Minutes", "0.1000 hrs", "1/10 hr", "360 s", "360,000 ms", "Legal & consulting 0.1-hr billing unit"],
              ["10 Minutes", "0.1667 hrs", "1/6 hr", "600 s", "600,000 ms", "Short sprint or standup increment"],
              ["15 Minutes", "0.2500 hrs", "1/4 hr", "900 s", "900,000 ms", "FLSA quarter-hour payroll increment"],
              ["20 Minutes", "0.3333 hrs", "1/3 hr", "1,200 s", "1,200,000 ms", "Focused study or timer block"],
              ["30 Minutes", "0.5000 hrs", "1/2 hr", "1,800 s", "1,800,000 ms", "Standard unpaid lunch break"],
              ["45 Minutes", "0.7500 hrs", "3/4 hr", "2,700 s", "2,700,000 ms", "Three-quarter hour session"],
              ["60 Minutes", "1.0000 hrs", "1 full hr", "3,600 s", "3,600,000 ms", "Full hourly pay or billing unit"],
              ["90 Minutes", "1.5000 hrs", "1.5 hrs", "5,400 s", "5,400,000 ms", "1.5 × 60 × 60 = 5,400 seconds"],
            ]}
            highlight={3}
          />

          <h2>Time Subdivision Hierarchy (Seconds to Years)</h2>
          <SexagesimalTimeSubdivisionHierarchyChart />

          <h2>Edge Cases: Decimal Notation Traps, Dividing Time &amp; 2026 Payroll Rules</h2>
          <ul>
            <li>
              <strong>The 0.45 + 0.45 Notation Trap:</strong> Typing <code>8.45 + 3.30</code> on a regular calculator gives <code>11.75</code>, which mixes up minutes and decimal hundredths. In base-60 time, <code>0h 45m + 0h 45m = 1h 30m</code> (<code>1.50</code> decimal hours), whereas <code>0.45 hrs + 0.45 hrs = 0.90 hrs</code> (54 minutes).
            </li>
            <li>
              <strong>Dividing Time Evenly (Division Time Math):</strong> To split <code>12h 15m</code> evenly across a 5-day week, convert to minutes first (<code>735 ÷ 5 = 147 mins</code>), then convert back to <code>2h 27m</code> per day.
            </li>
            <li>
              <strong>2026 FLSA Rounding vs. Exact Minutes:</strong> Under FLSA 29 CFR 785.48, employers rounding clock-ins to 15-minute increments apply the 7-minute rule (<code>:01 to :07</code> down, <code>:08 to :14</code> up) only if it stays neutral. Modern cloud timecards increasingly pay exact decimal hours (<code>Minutes ÷ 60</code>).
            </li>
          </ul>

          <h2>Related Date &amp; Time Tools</h2>
          <p>
            Measure elapsed shift lengths between clock-in and clock-out timestamps in our{" "}
            <Link href="/calculators/datetime/time-duration-calculator" className="font-semibold text-emerald-600 underline dark:text-emerald-400">
              time duration calculator
            </Link>
            , count business days in our{" "}
            <Link href="/calculators/datetime/workdays-calculator" className="font-semibold text-emerald-600 underline dark:text-emerald-400">
              workdays calculator
            </Link>
            , compare calendar intervals in our{" "}
            <Link href="/calculators/datetime/date-difference-calculator" className="font-semibold text-emerald-600 underline dark:text-emerald-400">
              date difference calculator
            </Link>
            , convert seconds or milliseconds in our{" "}
            <Link href="/calculators/measurements/time-converter" className="font-semibold text-emerald-600 underline dark:text-emerald-400">
              time unit converter
            </Link>
            , or calculate overtime pay boosts in our{" "}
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
