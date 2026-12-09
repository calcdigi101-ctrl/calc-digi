import type { Metadata } from "next";
import Link from "next/link";
import StudyHoursCalculatorComponent from "@/components/calcs/education/study-hours-calculator";
import { CalcPage } from "@/components/flagship/CalcPage";
import { DataTable, Formula } from "@/components/flagship/shell";
import { CarnegieStudyHoursAllocationChart } from "@/components/flagship/education/editorial-charts";

const PATH = "/calculators/education/study-hours-calculator";
const CANONICAL_URL = "https://www.calcdigi.com/calculators/education/study-hours-calculator";
const TITLE = "Study Hours Calculator: Credit Hours & 2:1 Rule (2026)";
const FULL_TITLE = "Study Hours Calculator: Credit Hours & 2:1 Rule (2026) | CalcDigi";
const H1_TITLE = "Study Hours Calculator: Carnegie 2:1 Rule & Weekly Schedule";
const DESCRIPTION =
  "Free study hours calculator using the 2026 Carnegie 2:1 rule. Plan weekly credit hours, 4-class schedules, STEM study time, and daily averages with steps.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: CANONICAL_URL },
  openGraph: {
    title: FULL_TITLE,
    description: DESCRIPTION,
    type: "website",
    url: CANONICAL_URL,
    siteName: "CalcDigi",
    images: [
      {
        url: "https://www.calcdigi.com/og/study-hours-calculator.png",
        width: 1200,
        height: 630,
        alt: "Study Hours Calculator - CalcDigi",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: FULL_TITLE,
    description: DESCRIPTION,
    images: ["https://www.calcdigi.com/og/study-hours-calculator.png"],
    creator: "@CalcDigi",
    site: "@CalcDigi",
  },
};

const RELATED_CALCULATORS = [
  { href: "/calculators/education/gpa-calculator", icon: "🎓", name: "GPA Calculator (4.0 Scale)" },
  { href: "/calculators/education/grade-calculator", icon: "📊", name: "Grade Calculator" },
  { href: "/calculators/education/final-grade-calculator", icon: "🏁", name: "Final Grade Calculator" },
  { href: "/calculators/education/reading-speed-calculator", icon: "📖", name: "Reading Speed Calculator" },
];

const FAQ_ITEMS = [
  {
    q: "How many hours should I study for a 3-credit college class?",
    a: "Under the Carnegie 2:1 rule, budget 6 hours of independent study per week outside of lecture for a standard 3-credit class, for a total weekly commitment of 9 hours. Heavy STEM or lab courses often require a 3:1 ratio (9 hours outside class).",
  },
  {
    q: "How many study hours are needed for 15 credit hours?",
    a: "A standard 15-credit full-time load calls for 30 hours of weekly study outside class (15 × 2) plus 15 hours in lecture, totaling 45 academic hours per week, roughly the same time demand as a full-time job.",
  },
  {
    q: "How do you calculate average study hours per day (e.g., 22.5 hours over 3.5 days)?",
    a: "Divide total study hours by the number of study days: Daily Average = Total Hours ÷ Days. For example, 22.5 hours ÷ 3.5 days = 6.43 hours per day (about 6 hours and 26 minutes daily).",
  },
  {
    q: "How do you calculate cumulative study hours with varying daily intensity?",
    a: "Sum each day's logged hours, or multiply each session by an intensity factor (for example, 1.0× for passive review and 1.25×–1.5× for active problem sets or timed recall). For instance, 2 hours on Monday + 3.5 hours on Tuesday + 1.5 hours on Wednesday + 4 hours on Thursday + 2 hours on Friday = 13.0 raw cumulative hours.",
  },
  {
    q: "Does the 2:1 study rule apply to 8-week accelerated or online courses in 2026?",
    a: "Total semester workload stays the same (about 45 combined hours per credit across the term under federal 34 CFR §600.2 rules), so compressed 8-week online or summer courses double the weekly pace to 4–6 hours of study per credit hour each week.",
  },
  {
    q: "Do STEM, pre-med, and engineering classes need more than 2 hours per credit?",
    a: "Yes. Quantitative STEM classes with weekly lab reports, proofs, or coding assignments typically require a 3:1 ratio: 3 outside study hours per credit hour, or 9 hours weekly for a 3-credit class.",
  },
];

export default function StudyHoursCalculatorPage() {
  return (
    <CalcPage
      path={PATH}
      intro={DESCRIPTION}
      category={{ href: "/pages/education", label: "Education and School" }}
      title={H1_TITLE}
      breadcrumbLabel="Study Hours Calculator"
      description={DESCRIPTION}
      appCategory="EducationalApplication"
      mathExpression="Study_Hours = Credits * Rigor_Multiplier * Grade_Multiplier"
      mathSolver={{
        name: "Study Hours & Carnegie Rule Calculator",
        assesses: ["Carnegie 2:1 Study Hours", "Credit Hour Weekly Schedule", "Daily Study Average"],
        eduQuestionType: ["Time Management", "Academic Planning"],
      }}
      related={RELATED_CALCULATORS}
      faq={FAQ_ITEMS}
      exactFaq={true}
      showEmbedBox={true}
      howToNameOverride={H1_TITLE}
      authorOverride={{
        "@type": "Person",
        name: "CalcDigi Academic Team",
        url: "https://www.calcdigi.com/pages/about",
      }}
      datePublishedOverride="2026-01-01"
      dateModifiedOverride="2026-12-09"
      article={
        <>
          <div className="not-prose mb-8 rounded-2xl border border-indigo-200/80 bg-gradient-to-br from-indigo-50/70 to-blue-50/40 p-5 dark:border-indigo-900/40 dark:from-indigo-950/20 dark:to-blue-950/10">
            <div className="mb-2 text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <span className="text-indigo-600 dark:text-indigo-400">💡</span> Quick Answer &amp; Formula: Carnegie 2:1 Study Hours Rule
            </div>
            <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
              Under federal Carnegie guidelines (<strong>34 CFR §600.2</strong>), budget <code>Weekly Study = Credits × 2</code> hours (<code>× 3</code> for STEM) in a 15-to-16 week semester, and <code>Daily Average = Total Hours ÷ Days</code>. Four 3-credit classes (12 credits) require <strong>24 study hours</strong> plus 12 class hours (<strong>36 hours/week</strong>). Plan grades with our{" "}
              <Link href="/calculators/education/final-grade-calculator" className="font-semibold text-indigo-700 underline dark:text-indigo-300">
                final grade calculator
              </Link>{" "}
              and{" "}
              <Link href="/calculators/education/gpa-calculator" className="font-semibold text-indigo-700 underline dark:text-indigo-300">
                GPA calculator
              </Link>
              .
            </p>
          </div>

          <h2>College Credit Hour to Weekly Study Time Matrix</h2>
          <p>
            Use this reference matrix to match your registered credits to realistic weekly study targets across standard 2:1 courses and 3:1 STEM workloads.
          </p>
          <DataTable
            head={["Semester Credits", "Load Status", "In-Class Hours", "Standard Study (2:1)", "STEM / Lab Study (3:1)", "5-Day Daily Target"]}
            rows={[
              ["6 Credits", "Half-Time (Working Adult)", "6 hrs/wk", "12 hrs/wk", "18 hrs/wk", "2.4 – 3.6 hrs/day"],
              ["9 Credits", "Three-Quarter Time", "9 hrs/wk", "18 hrs/wk", "27 hrs/wk", "3.6 – 5.4 hrs/day"],
              ["12 Credits", "Minimum Full-Time", "12 hrs/wk", "24 hrs/wk", "36 hrs/wk", "4.8 – 7.2 hrs/day"],
              ["15 Credits", "Standard Full-Time", "15 hrs/wk", "30 hrs/wk", "45 hrs/wk", "6.0 – 9.0 hrs/day"],
              ["18 Credits", "Academic Overload", "18 hrs/wk", "36 hrs/wk", "54 hrs/wk", "7.2 – 10.8 hrs/day"],
            ]}
            highlight={3}
          />

          <h2>Visual Analysis: Weekly Study Hours by Credit Load &amp; Rigor</h2>
          <CarnegieStudyHoursAllocationChart />

          <h2>Study Hours Formulas (Weekly, Daily Average &amp; Cumulative)</h2>
          <p>
            Whether you are budgeting an entire semester around credit hours or checking your daily average across a cram week, three simple formulas cover every scenario:
          </p>
          <Formula>
            Weekly Study Hours = Enrolled Credits × Rigor Multiplier (1.5 / 2.0 / 3.0) × Grade Multiplier (0.75 / 1.0 / 1.2)
            <br />
            Total Weekly Academic Commitment = Enrolled Credits + Weekly Study Hours
            <br />
            Daily Average Study Hours = Cumulative Study Hours ÷ Number of Study Days
          </Formula>
          <p>
            In the calculator above, <strong>Introductory</strong> courses use <code>1.5 hrs/credit</code>, <strong>Standard</strong> courses use the statutory Carnegie <code>2.0 hrs/credit</code>, and <strong>Rigorous STEM</strong> courses use <code>3.0 hrs/credit</code>. Target grade multipliers adjust effort for an <strong>A</strong> (<code>1.20×</code>), <strong>B</strong> (<code>1.00×</code>), or passing <strong>C</strong> (<code>0.75×</code>).
          </p>

          <h2>Worked Examples: 4-Class Semester Loads &amp; Daily Averages</h2>
          <div className="not-prose my-5 grid gap-4 md:grid-cols-2">
            <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
              <div className="text-xs font-bold uppercase tracking-wide text-emerald-700 dark:text-emerald-400 mb-1">
                Example 1: Four 3-Credit Classes (16-Week Semester)
              </div>
              <p className="text-sm font-semibold text-slate-900 dark:text-white mb-2">
                Student taking 4 classes × 3 credits each (12 total credits, 2:1 rule)
              </p>
              <ul className="text-xs space-y-1.5 text-slate-700 dark:text-slate-300">
                <li><strong>In-Class Time:</strong> 4 classes × 3 hrs = <strong>12 hours/week</strong></li>
                <li><strong>Outside Study Time (2:1):</strong> 12 credits × 2 = <strong>24 study hours/week</strong></li>
                <li><strong>Total Weekly Schedule:</strong> 12 + 24 = <strong>36 academic hours/week</strong></li>
                <li><strong>STEM Note:</strong> Swap to 3:1 STEM rigor (12 × 3) for 36 study hrs + 12 class hrs = <strong>48 hrs/week</strong>.</li>
              </ul>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
              <div className="text-xs font-bold uppercase tracking-wide text-blue-700 dark:text-blue-400 mb-1">
                Example 2: Daily Average &amp; Varying Intensity
              </div>
              <p className="text-sm font-semibold text-slate-900 dark:text-white mb-2">
                22.5 cumulative study hours logged over 3.5 days
              </p>
              <ul className="text-xs space-y-1.5 text-slate-700 dark:text-slate-300">
                <li><strong>Daily Average:</strong> 22.5 ÷ 3.5 = <strong>6.43 hours/day</strong> (~6h 26m/day)</li>
                <li><strong>Varying Daily Intensity Check:</strong> Day 1 (5.0h) + Day 2 (7.5h) + Day 3 (6.5h) + Half-Day 4 (3.5h) = <strong>22.5 total hours</strong></li>
                <li><strong>Weekly 168-Hr Budget Check:</strong> With 56 hrs sleep (8h/night) and 21 hrs meals/hygiene, 91 hrs remain for classes, study, and work.</li>
              </ul>
            </div>
          </div>

          <h2>Semester Format Comparison (2026 Hybrid, Quarter &amp; Accelerated Terms)</h2>
          <p>
            In 2026, many colleges pair traditional 15-week terms with asynchronous online modules and 8-week accelerated sessions. Because federal credit definitions still require roughly <strong>45 total learning hours per credit</strong> across the term, shorter terms compress your weekly study demand:
          </p>
          <DataTable
            head={["Term Format", "Term Length", "In-Class / Video Pace (3 cr)", "Outside Study Pace (3 cr)", "Total Weekly Time (15 cr)"]}
            rows={[
              ["Standard Semester (2:1)", "15 weeks", "3.0 hrs/wk", "6.0 hrs/wk", "45.0 hrs/wk"],
              ["STEM Semester (3:1)", "15 weeks", "3.0 hrs/wk", "9.0 hrs/wk", "60.0 hrs/wk"],
              ["Quarter System", "10 weeks", "4.5 hrs/wk", "9.0 hrs/wk", "67.5 hrs/wk (for 15 qtr cr)"],
              ["Accelerated / Summer", "7.5 – 8 weeks", "6.0 hrs/wk", "12.0 hrs/wk", "90.0 hrs/wk (limit to 6–9 cr)"],
            ]}
            highlight={0}
          />

          <h2>How to Cut Study Hours Without Hurting Grades</h2>
          <p>
            Raw hours only predict grades when you use active study methods. Cognitive research consistently shows that passive re-reading and highlighting create an illusion of fluency, whereas <strong>active recall</strong> (blank-page summaries, flashcards, and timed practice tests) and <strong>spaced repetition</strong> cut required study time by 20–30% for the same exam score. If dense textbook chapters slow you down, measure your pacing with our{" "}
            <Link href="/calculators/education/reading-speed-calculator" className="font-semibold text-emerald-600 underline dark:text-emerald-400">
              reading speed calculator
            </Link>
            .
          </p>
          <p>
            Also watch your combined work-and-study ceiling. Once outside employment passes 15–20 hours per week on top of a 15-credit load (45 academic hours), total structured commitments hit 60–65 hours per week. Use our{" "}
            <Link href="/calculators/datetime/time-duration-calculator" className="font-semibold text-emerald-600 underline dark:text-emerald-400">
              time duration calculator
            </Link>{" "}
            to block exact study shifts around work and verify class attendance margins in our{" "}
            <Link href="/calculators/education/attendance-calculator" className="font-semibold text-emerald-600 underline dark:text-emerald-400">
              attendance calculator
            </Link>{" "}
            or track term percentages in our{" "}
            <Link href="/calculators/education/grade-calculator" className="font-semibold text-emerald-600 underline dark:text-emerald-400">
              grade calculator
            </Link>
            .
          </p>
        </>
      }
    >
      <StudyHoursCalculatorComponent />
    </CalcPage>
  );
}
