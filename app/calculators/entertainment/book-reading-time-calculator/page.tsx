import type { Metadata } from "next";
import Link from "next/link";
import BookReadingTimeCalculator from "@/components/calcs/entertainment/book-reading-time-calculator";
import { CalcPage } from "@/components/flagship/CalcPage";
import { DataTable, Formula } from "@/components/flagship/shell";
import { BookReadingPacingTimelineChart } from "@/components/flagship/entertainment/editorial-charts";

const PATH = "/calculators/entertainment/book-reading-time-calculator";
const TITLE = "Book Reading Time Calculator: Pages, WPM & Daily Plan";
const FULL_TITLE = "Book Reading Time Calculator: Pages, WPM & Daily Plan | CalcDigi";
const DESCRIPTION =
  "Free book reading time calculator. Find total hours and days to finish any book by page count, words per page, WPM speed, and 2026 audiobook playback.";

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
        alt: "Book Reading Time Calculator by CalcDigi",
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
    q: "How long does it take to read a 300-page book?",
    a: "At 275 words per page, a 300-page book has about 82,500 words. At an average adult silent reading speed of 250 WPM, it takes 330 minutes (5.5 hours) of reading. If you read 30 minutes a day, you will finish in 11 days.",
  },
  {
    q: "What is the average adult reading speed in WPM?",
    a: "Most adults read general fiction and everyday nonfiction silently at 200 to 260 words per minute (WPM). Dense textbooks, academic papers, or legal contracts drop typical pacing to 120 to 180 WPM, while experienced avid readers reach 300 to 400 WPM.",
  },
  {
    q: "How many words are on a standard book page?",
    a: "Standard trade paperbacks and hardcovers average 250 to 300 words per page, with 275 words per page serving as the publishing baseline. Compact mass-market paperbacks hold 320 to 380 words per page, and academic textbooks often exceed 400 words per page.",
  },
  {
    q: "How does book reading time compare to audiobook speed?",
    a: "Audiobook narrators average 150 to 160 WPM at 1.0x speed, which takes roughly 60% longer than reading silently at 250 WPM. Increasing playback to 1.25x (~190 WPM) or 1.5x (~225 WPM) brings audiobook completion close to print reading time.",
  },
  {
    q: "Why do Kindle or e-reader page counts differ from print books?",
    a: "E-readers reflow text dynamically whenever you adjust font size, margins, or line spacing, so screen page flips rarely match physical pages. For the most accurate reading time estimate on a Kindle or Kobo, enter the publisher's print page count or total word count.",
  },
];

export default function BookReadingTimePage() {
  return (
    <CalcPage
      path={PATH}
      breadcrumbLabel="Book Reading Time Calculator"
      category={{ href: "/pages/entertainment", label: "Entertainment" }}
      title="Book Reading Time Calculator: Pages, Hours & Daily Schedule"
      intro="Estimate how many hours and days it takes to finish any book from page count, words per page, WPM reading speed, and daily reading minutes, with 1.0x and 1.25x audiobook comparisons."
      description={DESCRIPTION}
      appCategory="UtilityApplication"
      authorOverride={{
        "@type": "Person",
        name: "CalcDigi Editorial Team",
        url: "https://www.calcdigi.com/pages/about",
      }}
      howToNameOverride="How to Calculate Book Reading Time"
      datePublishedOverride="2026-01-01"
      dateModifiedOverride="2026-12-15"
      showEmbedBox={true}
      hideEmbedAttribution={true}
      exactFaq={true}
      faq={FAQ_ITEMS}
      related={RELATED_CALCULATORS}
      article={
        <>
          {/* Quick Answer & Formula Block (AEO) */}
          <div className="not-prose mb-8 rounded-2xl border border-blue-100 bg-gradient-to-br from-blue-50/60 to-indigo-50/40 p-5 dark:border-blue-900/40 dark:from-blue-950/20 dark:to-indigo-950/10">
            <div className="mb-2 text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <span className="text-blue-600 dark:text-blue-400">💡</span> Quick Answer &amp; Formula: Book Reading Time
            </div>
            <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
              Calculate total reading time with <code>Minutes = (Pages × Words/Page) ÷ WPM</code>. At the 275 words/page publishing baseline and 250 WPM average speed, a 320-page novel (~88,000 words) takes <strong>352 minutes (5.9 hours)</strong>, or <strong>12 days</strong> at 30 minutes daily. Test your exact pace first in our{" "}
              <Link href="/calculators/education/reading-speed-calculator" className="font-semibold text-blue-600 underline hover:text-blue-800 dark:text-blue-400">
                reading speed calculator
              </Link>
              .
            </p>
          </div>

          <h2>How to Calculate Reading Time, Pages Per Hour &amp; Completion Date</h2>
          <p>
            Whether you are pacing a 2026 reading challenge, mapping out university syllabus chapters before midterms, or deciding between print and audio before a trip, book duration depends on word density and reading velocity (words per minute, or WPM).
          </p>
          <Formula>
            <div className="font-sans text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
              Book Reading Time &amp; Daily Completion Formulas
            </div>
            Total Words = Book Pages × Words Per Page
            <br />
            Total Reading Minutes = Total Words ÷ Reading Speed (WPM)
            <br />
            Pages Per Hour = (Reading Speed WPM × 60) ÷ Words Per Page
            <br />
            Days to Finish = ceil(Total Reading Minutes ÷ Daily Minutes Read)
            <br />
            Audiobook Hours (1.0x) = Total Words ÷ (150 WPM × 60)
          </Formula>

          <h2>Worked Examples: Trade Fiction vs. Dense Academic Textbook</h2>
          <p>
            Two books with similar shelf thickness can differ by 4x in reading hours because typesetting density and topic complexity change both words per page and WPM.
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
                <li><strong>Total Reading Time:</strong> 88,000 ÷ 250 = <strong>352 mins (5.9 hours)</strong></li>
                <li><strong>Pages Per Hour:</strong> (250 × 60) ÷ 275 = <strong>54.5 pages/hr</strong></li>
                <li><strong>Days to Finish:</strong> ceil(352 ÷ 30) = <strong>12 days (~1.7 weeks)</strong></li>
                <li><strong>Audiobook (150 WPM):</strong> 88,000 ÷ 9,000 = <strong>9.8 hrs</strong> (7.8 hrs at 1.25x)</li>
              </ul>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
              <div className="text-xs font-bold uppercase tracking-wide text-blue-700 dark:text-blue-400 mb-1">
                Example 2: College Textbook (Edge Case)
              </div>
              <p className="text-sm font-semibold text-slate-900 dark:text-white mb-2">
                600 pages, 400 words/page, 150 WPM, 40 min/day
              </p>
              <ul className="text-xs space-y-1.5 text-slate-700 dark:text-slate-300">
                <li><strong>Total Words:</strong> 600 × 400 = <strong>240,000 words</strong></li>
                <li><strong>Total Reading Time:</strong> 240,000 ÷ 150 = <strong>1,600 mins (26.7 hours)</strong></li>
                <li><strong>Pages Per Hour:</strong> (150 × 60) ÷ 400 = <strong>22.5 pages/hr</strong></li>
                <li><strong>Days to Finish:</strong> ceil(1,600 ÷ 40) = <strong>40 days (~5.7 weeks)</strong></li>
              </ul>
            </div>
          </div>

          <h2>Book Reading Pacing Timeline</h2>
          <div className="not-prose my-6">
            <BookReadingPacingTimelineChart />
          </div>

          <h2>Genre &amp; Format Benchmarks (Print, Kindle &amp; Audiobook in 2026)</h2>
          <p>
            In 2026, many readers switch between print editions, e-ink readers (Kindle, Kobo), and synced audiobooks. Because e-readers recalculate page numbers whenever you change font size, always enter the print edition page count for reliable daily pacing.
          </p>
          <DataTable
            head={["Book Genre / Format", "Typical Pages", "Words/Page", "Total Words", "Time @ 250 WPM", "Days @ 30 min/day"]}
            rows={[
              ["Novella / Business Guide", "120 - 160", "~260", "32,000 - 42,000", "2.1 - 2.8 hrs", "5 - 6 days"],
              ["Young Adult / Contemporary", "220 - 280", "~250", "55,000 - 70,000", "3.7 - 4.7 hrs", "8 - 10 days"],
              ["Trade Fiction / Thriller", "320 - 380", "~275", "88,000 - 105,000", "5.9 - 7.0 hrs", "12 - 14 days"],
              ["History / Deep Nonfiction", "450 - 550", "~290", "130,000 - 160,000", "8.7 - 10.7 hrs", "18 - 22 days"],
              ["Epic Fantasy / Sci-Fi", "750 - 950", "~310", "232,000 - 295,000", "15.5 - 19.7 hrs", "31 - 40 days"],
              ["Academic Textbook (150 WPM)", "600", "~400", "240,000", "26.7 hrs (@ 150 WPM)", "54 days"],
            ]}
            highlight={2}
          />

          <h2>Edge Cases: Subvocalization, Speed Reading &amp; Audiobook Pacing</h2>
          <ul>
            <li>
              <strong>The 400+ WPM Comprehension Drop:</strong> Silent speech (subvocalization) caps normal full-comprehension reading around 250 to 320 WPM. Pushing above 450 WPM turns reading into skimming, which works for fact lookup but cuts retention on dense arguments or fiction nuance.
            </li>
            <li>
              <strong>Audiobook 1.25x vs. 1.5x Sweet Spot:</strong> Studio narrators speak near 150 WPM. Playback at 1.25x (~188 WPM) trims a 10-hour book to 8 hours cleanly, while 1.5x (~225 WPM) matches steady silent reading. Compare audio episode budgets with our{" "}
              <Link href="/calculators/entertainment/podcast-length-calculator" className="font-semibold text-blue-600 underline hover:text-blue-800 dark:text-blue-400">
                podcast length calculator
              </Link>
              .
            </li>
            <li>
              <strong>Daily Habit Math (25 Pages/Day):</strong> Reading 25 standard pages a day adds up to 750 pages a month, or roughly 30 full books a year. Coordinate study reading with our{" "}
              <Link href="/calculators/education/study-hours-calculator" className="font-semibold text-blue-600 underline hover:text-blue-800 dark:text-blue-400">
                study hours calculator
              </Link>
              , track reading goal progress in our{" "}
              <Link href="/calculators/math/percentage-calculator" className="font-semibold text-blue-600 underline hover:text-blue-800 dark:text-blue-400">
                percentage calculator
              </Link>
              , or balance leisure hours in our{" "}
              <Link href="/calculators/entertainment/video-game-hours-calculator" className="font-semibold text-blue-600 underline hover:text-blue-800 dark:text-blue-400">
                video game hours calculator
              </Link>
              .
            </li>
          </ul>
        </>
      }
    >
      <BookReadingTimeCalculator />
    </CalcPage>
  );
}
