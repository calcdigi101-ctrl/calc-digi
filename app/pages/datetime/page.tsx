import Link from "next/link";
import { CategoryLanding, categoryMetadata } from "@/components/site/CategoryLanding";

export const metadata = categoryMetadata("datetime", {
  title: "Date Calculators: Age, Days Between, Time Zones | CalcDigi",
  ogTitle: "Date Calculators: Age, Days Between, Time Zones | CalcDigi",
  absoluteTitle: true,
  description:
    "Enter your exact dates to get age, days between, workdays and time zone conversions instantly. 14 free date and time calculators, no ads, no sign up.",
});

const DATETIME_FAQS = [
  {
    q: "How many days are there between two dates?",
    a: "It depends on leap years and month lengths. Enter both dates in the date difference calculator for the exact count, including workdays if you need them.",
  },
  {
    q: "How old am I in days?",
    a: "Enter your birth date in the age calculator to see age in years, months, weeks and total days.",
  },
  {
    q: "Does the time zone converter handle daylight saving?",
    a: "Yes. It uses the IANA time zone database, so daylight saving is applied for the date you pick.",
  },
];

const QUICK_PICKER_ITEMS = [
  {
    prompt: "How old am I exactly?",
    href: "/calculators/datetime/age-calculator",
    anchor: "age calculator",
  },
  {
    prompt: "How many days between two dates?",
    href: "/calculators/datetime/date-difference-calculator",
    anchor: "date difference calculator",
  },
  {
    prompt: "What time is it there?",
    href: "/calculators/datetime/time-zone-converter",
    anchor: "time zone converter",
  },
  {
    prompt: "How many workdays are left?",
    href: "/calculators/datetime/workdays-calculator",
    anchor: "workdays calculator",
  },
];

export default function Page() {
  return (
    <CategoryLanding
      id="datetime"
      collectionNameOverride="Date Calculators: Age, Days Between, Time Zones"
      dateModifiedOverride="2026-12-23"
      overrideFaqs={DATETIME_FAQS}
    >
      <section className="mx-auto max-w-6xl px-4 sm:px-6 pt-6" aria-label="Quick Picker">
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-6 shadow-xs">
          <h2 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white mb-3">
            What do you need right now?
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3">
            {QUICK_PICKER_ITEMS.map((item) => (
              <div
                key={item.href}
                className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 sm:gap-3 rounded-xl border border-slate-100 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/40 px-3.5 py-2.5 text-sm"
              >
                <span className="font-medium text-slate-700 dark:text-slate-300">{item.prompt}</span>
                <Link
                  href={item.href}
                  className="font-semibold text-emerald-700 dark:text-emerald-400 hover:underline shrink-0"
                >
                  {item.anchor}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>
    </CategoryLanding>
  );
}
