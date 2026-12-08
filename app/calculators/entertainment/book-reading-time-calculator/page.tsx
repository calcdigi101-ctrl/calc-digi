import type { Metadata } from "next";
import Link from "next/link";
import BookReadingTimeCalculator from "@/components/calcs/entertainment/book-reading-time-calculator";
import { CalcPage } from "@/components/flagship/CalcPage";
import { DataTable, Formula } from "@/components/flagship/shell";
import { BookReadingPacingTimelineChart } from "@/components/flagship/entertainment/editorial-charts";

const PATH = "/calculators/entertainment/book-reading-time-calculator";
const TITLE = "Book Reading Time Calculator: Pages, WPM & Days";
const FULL_TITLE = "Book Reading Time Calculator: Pages, WPM & Days | CalcDigi";
const DESCRIPTION =
  "Free book reading time calculator. Estimate total reading hours and days to finish any book from page count, words per page, WPM speed, and daily minutes.";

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
        alt: "Book Reading Time Calculator - CalcDigi",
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
  { href: "/calculators/education/reading-speed-calculator", icon: "📖", name: "Reading Speed Calculator" },
  { href: "/calculators/entertainment/podcast-length-calculator", icon: "🎧", name: "Podcast Length Calculator" },
  { href: "/calculators/entertainment/video-game-hours-calculator", icon: "🎮", name: "Video Game Hours Calculator" },
  { href: "/calculators/education/study-hours-calculator", icon: "📚", name: "Study Hours Calculator" },
];

const FAQ_ITEMS = [
  {
    q: "What is the average adult reading speed in words per minute (WPM)?",
    a: "Cognitive literacy studies put average adult silent reading speed at 200 to 260 words per minute (WPM) for general fiction and everyday nonfiction. Dense textbooks, legal contracts, or technical manuals slow most readers to 120–180 WPM, while experienced avid readers often reach 300–400 WPM.",
  },
  {
    q: "How many words are on a typical book page?",
    a: "Standard trade paperbacks and hardcovers average 250 to 300 words per page (with 275 words/page serving as a reliable baseline). Compact mass-market paperbacks hold 320–380 words per page, and large-format academic textbooks often contain 400–550 words per page.",
  },
  {
    q: "How long does it take to read a 300-page book?",
    a: "At 275 words per page, a 300-page book has roughly 82,500 words. At an average pace of 250 WPM, it takes 330 minutes (5.5 hours) of continuous reading. At 30 minutes per day, you will finish it in 11 days.",
  },
  {
    q: "How does book reading time compare to audiobook listening time?",
    a: "Audiobook narrators record at roughly 150 to 160 WPM, so listening at 1.0× speed takes about 60% longer than silent reading at 250 WPM. Increasing playback to 1.25× (~190 WPM) or 1.5× (~230 WPM) brings audiobook completion close to silent reading speed.",
  },
  {
    q: "How many pages per hour does an average reader finish?",
    a: "At 250 WPM and 275 words per page, you read (250 × 60) ÷ 275 = 54.5 pages per hour—just under one page per minute. For dense 400-word-per-page nonfiction at 180 WPM, pace drops to about 27 pages per hour.",
  },
  {
    q: "How many minutes a day does it take to read 30 or 50 books a year?",
    a: "For a typical 320-page book (~5.9 hours at 250 WPM), reading 25 minutes a day finishes roughly 25–30 books in a year. Reading 50 minutes a day completes about one 320-page book every week—roughly 50 books per year.",
  },
];

export default function BookReadingTimePage() {
  return (
    <CalcPage
      path={PATH}
      breadcrumbLabel="Book Reading Time Calculator"
      category={{ href: "/pages/entertainment", label: "Entertainment" }}
      title="Book Reading Time Calculator: Hours, Pages & Daily Schedule"
      intro="Calculate how many hours and days it takes to finish any book from page count, words per page, reading speed (WPM), and daily reading minutes—plus 1.0× and 1.25× audiobook comparisons."
      description={DESCRIPTION}
      appCategory="UtilityApplication"
      authorOverride={{
        "@type": "Person",
        name: "CalcDigi Editorial Team",
        url: "https://www.calcdigi.com/pages/about",
      }}
      howToNameOverride="How to Calculate Book Reading Time"
      datePublishedOverride="2026-01-01"
      dateModifiedOverride="2026-12-08"
      exactFaq={true}
      faq={FAQ_ITEMS}
      related={RELATED_CALCULATORS}
      article={
        <>
          <div className="not-prose mb-8 flex flex-wrap items-center justify-between gap-y-2 gap-x-4 border-b border-slate-200/70 pb-4 text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-2.5 py-0.5 font-medium text-blue-700 ring-1 ring-inset ring-blue-600/20 dark:bg-blue-950/40 dark:text-blue-400 dark:ring-blue-500/30">
                Cognitive Literacy Benchmarks
              </span>
              <span className="text-slate-600 dark:text-slate-400">
                Aligned with <strong className="font-semibold text-slate-800 dark:text-slate-200">Trade Publishing &amp; APA Reading Velocity Norms</strong>
              </span>
            </div>
            <div className="flex items-center gap-2 text-slate-500 dark:text-slate-400">
              <span>Reading Pacing Reference</span>
              <span>•</span>
              <time dateTime="2026-12-08">Updated December 2026</time>
            </div>
          </div>

          <div className="not-prose mb-8 rounded-2xl border border-blue-100 bg-gradient-to-br from-blue-50/60 to-indigo-50/40 p-5 dark:border-blue-900/40 dark:from-blue-950/20 dark:to-indigo-950/10">
            <div className="mb-2 text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <span className="text-blue-600 dark:text-blue-400">💡</span> Quick Answer: How Book Reading Time Is Calculated
            </div>
            <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
              Multiply page count by words per page (typically <code>275</code>), then divide by your reading speed in WPM: <strong>Total Minutes = (Pages × Words/Page) ÷ WPM</strong>. A <strong>320-page novel (~88,000 words)</strong> at <strong>250 WPM</strong> takes <strong>352 minutes (5.9 hours)</strong>, or <strong>12 days</strong> at 30 minutes per day. Not sure of your WPM? Measure it first with our{" "}
              <Link href="/calculators/education/reading-speed-calculator" className="font-semibold text-blue-600 underline hover:text-blue-800 dark:text-blue-400">
                reading speed calculator
              </Link>{" "}
              or compare audio formats with our{" "}
              <Link href="/calculators/entertainment/podcast-length-calculator" className="font-semibold text-blue-600 underline hover:text-blue-800 dark:text-blue-400">
                podcast length calculator
              </Link>
              .
            </p>
          </div>

          <h2>Worked Examples: Fiction Novel vs. Dense Textbook</h2>
          <p>
            Two books with similar thickness can take very different amounts of time because font size, margins, and concept density change both words per page and your comfortable WPM.
          </p>
          <div className="not-prose my-5 grid gap-4 md:grid-cols-2">
            <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
              <div className="text-xs font-bold uppercase tracking-wide text-emerald-700 dark:text-emerald-400 mb-1">
                Example 1: Standard Fiction Novel
              </div>
              <p className="text-sm font-semibold text-slate-900 dark:text-white mb-2">
                320 pages, 275 words/page, 250 WPM, 30 min/day
              </p>
              <ul className="text-xs space-y-1.5 text-slate-700 dark:text-slate-300">
                <li><strong>Total Words:</strong> 320 × 275 = <strong>88,000 words</strong></li>
                <li><strong>Total Time:</strong> 88,000 ÷ 250 = <strong>352 mins (5.9 hours)</strong></li>
                <li><strong>Pace:</strong> (250 × 60) ÷ 275 = <strong>54.5 pages/hour</strong></li>
                <li><strong>Days to Finish:</strong> ceil(352 ÷ 30) = <strong>12 days (~1.7 weeks)</strong></li>
                <li><strong>Audiobook (150 WPM):</strong> 88,000 ÷ 9,000 = <strong>9.8 hrs</strong> (7.8 hrs at 1.25×)</li>
              </ul>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
              <div className="text-xs font-bold uppercase tracking-wide text-blue-700 dark:text-blue-400 mb-1">
                Example 2: College Textbook Assignment
              </div>
              <p className="text-sm font-semibold text-slate-900 dark:text-white mb-2">
                600 pages, 400 words/page, 150 WPM, 40 min/day
              </p>
              <ul className="text-xs space-y-1.5 text-slate-700 dark:text-slate-300">
                <li><strong>Total Words:</strong> 600 × 400 = <strong>240,000 words</strong></li>
                <li><strong>Total Time:</strong> 240,000 ÷ 150 = <strong>1,600 mins (26.7 hours)</strong></li>
                <li><strong>Pace:</strong> (150 × 60) ÷ 400 = <strong>22.5 pages/hour</strong></li>
                <li><strong>Days to Finish:</strong> ceil(1,600 ÷ 40) = <strong>40 days (~5.7 weeks)</strong></li>
              </ul>
            </div>
          </div>

          <Formula>
            <div className="font-sans text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
              Book Reading Time &amp; Daily Completion Equations
            </div>
            Total Words = Book Pages × Words Per Page
            <br />
            Total Reading Minutes = Total Words ÷ Reading Speed (WPM)
            <br />
            Pages Per Hour = (Reading Speed WPM × 60) ÷ Words Per Page
            <br />
            Days to Finish = ceil(Total Reading Minutes ÷ Daily Minutes)
            <br />
            Audiobook Hours (1.0×) = Total Words ÷ (150 WPM × 60)
          </Formula>

          <h2>Book Reading Pacing Timeline</h2>
          <div className="not-prose my-6">
            <BookReadingPacingTimelineChart />
          </div>

          <h2>Print Books vs. E-Readers vs. Audiobooks (2026 Format Guide)</h2>
          <p>
            In 2026, most readers switch between print editions, e-ink screens (Kindle, Kobo), and synced audiobooks. Note that e-reader &ldquo;page&rdquo; numbers shift when you resize fonts; if you are reading on an e-ink device, check the publisher&apos;s print page count or total word count for the cleanest estimate.
          </p>
          <DataTable
            head={["Format / Genre", "Typical Page Count", "Words Per Page", "Total Word Count", "Hours @ 250 WPM", "Days @ 30 min/day"]}
            rows={[
              ["Novella / Short Business Book", "120 – 160 pages", "~260 words", "32,000 – 42,000", "2.1 – 2.8 hrs", "5 – 6 days"],
              ["Young Adult / Contemporary", "220 – 280 pages", "~250 words", "55,000 – 70,000", "3.7 – 4.7 hrs", "8 – 10 days"],
              ["Trade Fiction / Thriller", "320 – 380 pages", "~275 words", "88,000 – 105,000", "5.9 – 7.0 hrs", "12 – 14 days"],
              ["History / Deep Nonfiction", "450 – 550 pages", "~290 words", "130,000 – 160,000", "8.7 – 10.7 hrs", "18 – 22 days"],
              ["Epic Fantasy / Sci-Fi", "750 – 950 pages", "~310 words", "232,000 – 295,000", "15.5 – 19.7 hrs", "31 – 40 days"],
              ["Academic Textbook (150 WPM)", "600 pages", "~400 words", "240,000 words", "26.7 hrs (@ 150 WPM)", "54 days"],
            ]}
            highlight={2}
          />

          <h2>What Controls Reading Speed and Retention?</h2>
          <ul>
            <li>
              <strong>Subvocalization:</strong> Most readers silently hear words in their head, which naturally caps comfortable comprehension around 250–320 WPM. Trying to push past 450 WPM turns reading into keyword skimming—useful for scanning references, poor for retaining plot nuance or complex arguments.
            </li>
            <li>
              <strong>Saccadic Eye Fixations &amp; Regressions:</strong> Your eyes jump in short steps (saccades) lasting 200–250 ms. Fatigue, distracting notifications, or unfamiliar jargon cause backward re-reads (regressions) that cut real-world WPM by 20–30%.
            </li>
            <li>
              <strong>Audiobook Playback Speeds:</strong> Standard narration sits at 150–160 WPM. Using 1.25× speed (~190 WPM) trims a 10-hour audiobook to 8 hours without distorting vocal cadence, while 1.5× (~225–235 WPM) trims it to 6.7 hours.
            </li>
          </ul>

          <h2>How to Finish More Books Without Rushing</h2>
          <p>
            Most unfinished books stall because the total page count looks daunting rather than because the reader lacks interest. Anchoring a modest <strong>25–30 minute daily block</strong> to an existing habit—morning coffee or your last half-hour before sleep—yields 25 to 30 pages a day, or roughly <strong>750–900 pages every month</strong>. Combine that with weekly study blocks in our{" "}
            <Link href="/calculators/education/study-hours-calculator" className="font-semibold text-blue-600 underline hover:text-blue-800 dark:text-blue-400">
              study hours calculator
            </Link>{" "}
            and balance your free-time budget using our{" "}
            <Link href="/calculators/entertainment/video-game-hours-calculator" className="font-semibold text-blue-600 underline hover:text-blue-800 dark:text-blue-400">
              video game hours calculator
            </Link>{" "}
            or{" "}
            <Link href="/calculators/math/percentage-calculator" className="font-semibold text-blue-600 underline hover:text-blue-800 dark:text-blue-400">
              percentage calculator
            </Link>{" "}
            to track how far through your annual reading goal you are.
          </p>
        </>
      }
    >
      <BookReadingTimeCalculator />
    </CalcPage>
  );
}
