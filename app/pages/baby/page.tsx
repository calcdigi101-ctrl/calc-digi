import Link from "next/link";
import { CategoryLanding, categoryMetadata } from "@/components/site/CategoryLanding";

export const metadata = categoryMetadata("baby", {
  title: "Baby Calculators: Feeding, Due Date, Weight | CalcDigi",
  ogTitle: "Baby Calculators: Feeding, Due Date, Weight | CalcDigi",
  absoluteTitle: true,
  description:
    "Pick your baby's age and weight to get feeding amounts, due date and growth percentile in seconds. 8 free baby calculators, no ads, no sign up.",
});

const BABY_FAQS = [
  {
    q: "How much milk should a newborn drink per day?",
    a: "Most newborns take about 2.5 ounces per pound of body weight per day, split across 8 to 12 feeds. Enter age and weight in the baby feeding calculator for your baby's exact amount.",
  },
  {
    q: "How is a due date calculated?",
    a: "A due date is usually 280 days from the first day of the last period, adjusted for cycle length. The due date calculator does this from your dates.",
  },
  {
    q: "What percentile should my baby be?",
    a: "Any percentile can be healthy if growth follows its own curve over time. The weight percentile calculator compares your baby with WHO and CDC charts.",
  },
];

const QUICK_PICKER_ITEMS = [
  {
    prompt: "How much should my baby eat?",
    href: "/calculators/baby/baby-feeding-calculator",
    anchor: "baby feeding calculator by age and weight",
  },
  {
    prompt: "When is my due date?",
    href: "/calculators/baby/due-date-calculator",
    anchor: "due date calculator",
  },
  {
    prompt: "Is my baby growing well?",
    href: "/calculators/baby/baby-weight-percentile-calculator",
    anchor: "baby weight percentile calculator",
  },
  {
    prompt: "How much sleep does my baby need?",
    href: "/calculators/baby/baby-sleep-calculator",
    anchor: "baby sleep calculator",
  },
];

export default function Page() {
  return (
    <CategoryLanding
      id="baby"
      collectionNameOverride="Baby Calculators: Feeding, Due Date, Weight"
      dateModifiedOverride="2026-12-23"
      overrideFaqs={BABY_FAQS}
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
