import type { Metadata } from "next";
import Link from "next/link";
import VideoGameHoursCalculator from "@/components/calcs/entertainment/video-game-hours-calculator";
import { CalcPage } from "@/components/flagship/CalcPage";
import { DataTable, Formula } from "@/components/flagship/shell";
import { VideoGameCostPerHourValueChart } from "@/components/flagship/entertainment/editorial-charts";

const PATH = "/calculators/entertainment/video-game-hours-calculator";
const CANONICAL_URL = "https://www.calcdigi.com/calculators/entertainment/video-game-hours-calculator";
const TITLE = "Video Game Hours & Backlog Calculator: Time to Beat";
const FULL_TITLE = "Video Game Hours & Backlog Calculator: Time to Beat | CalcDigi";
const DESCRIPTION =
  "Free video game hours and Steam backlog calculator. Find how long it takes to beat your games, weekly hours left, and cost per hour with instant steps.";
const H1_TITLE = "Video Game Hours & Steam Backlog Calculator";
const INTRO =
  "Estimate how long it will take to beat your video game backlog, track weekly gaming hours left, and calculate entertainment cost per hour across Main Story, Extras, and 100% Completionist runs.";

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
        url: "https://www.calcdigi.com/og/video-game-hours-calculator.png",
        width: 1200,
        height: 630,
        alt: "Video Game Hours and Backlog Calculator by CalcDigi",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: FULL_TITLE,
    description: DESCRIPTION,
    images: ["https://www.calcdigi.com/og/video-game-hours-calculator.png"],
    creator: "@CalcDigi",
    site: "@CalcDigi",
  },
};

const RELATED_CALCULATORS = [
  { href: "/calculators/entertainment/book-reading-time-calculator", icon: "📚", name: "Book Reading Time Calculator" },
  { href: "/calculators/entertainment/spotify-listening-stats-calculator", icon: "🎵", name: "Spotify Listening Stats Calculator" },
  { href: "/calculators/entertainment/gaming-pc-build-calculator", icon: "🖥️", name: "Gaming PC Build Calculator" },
  { href: "/calculators/entertainment/streaming-cost-calculator", icon: "📺", name: "Streaming Cost Calculator" },
];

const FAQ_ITEMS = [
  {
    q: "How long will it take to finish a video game or Steam backlog?",
    a: "Multiply the number of games by each title's base length and your playstyle multiplier (1.0x Main Story, 1.4x Main + Extras, or 2.2x Completionist), then divide by your weekly hours. For example, 8 games averaging 35 hours at a 1.4x pace equal 392 hours, or about 39.2 weeks at 10 hours per week.",
  },
  {
    q: "How do you calculate cost per hour for video games?",
    a: "Divide your total purchase price by total hours played: Cost Per Hour = Game Price / Total Hours Played. A $70 game played for 100 hours costs $0.70 per hour, far less than a $15 movie ticket ($6 to $7.50 per hour).",
  },
  {
    q: "How do I track weekly video game hours remaining?",
    a: "Subtract hours already played from your weekly gaming allowance: Hours Left = Weekly Budget - Hours Played. If you budget 5 hours per week and have already played 2 hours, you have 3 hours left for the rest of the week.",
  },
  {
    q: "What is the difference between Main Story, Main + Extras, and 100% Completionist?",
    a: "Main Story (1.0x) covers only mandatory campaign missions. Main + Extras (1.4x) includes major side quests and exploration. Completionist (2.2x or higher) covers every achievement, collectible, and optional challenge.",
  },
  {
    q: "Are Xbox Game Pass or PlayStation Plus worth it in 2026?",
    a: "If you finish at least three $70 releases per year, a $15 to $20 monthly subscription generally beats buying games at launch. If you spend 150+ hours inside one or two owned RPGs, buying on seasonal Steam or console sales usually lowers your cost per hour.",
  },
];

export default function VideoGameHoursPage() {
  return (
    <CalcPage
      path={PATH}
      category={{ href: "/pages/entertainment", label: "Entertainment" }}
      title={H1_TITLE}
      breadcrumbLabel="Video Game Hours Calculator"
      intro={INTRO}
      description={DESCRIPTION}
      appCategory="UtilitiesApplication"
      faq={FAQ_ITEMS}
      exactFaq={true}
      showEmbedBox={true}
      howToNameOverride="How to Calculate Video Game Backlog Hours and Cost Per Hour"
      authorOverride={{
        "@type": "Person",
        name: "CalcDigi Gaming Team",
        url: "https://www.calcdigi.com/pages/about",
      }}
      datePublishedOverride="2026-10-25"
      dateModifiedOverride="2026-12-09"
      hideEmbedAttribution={true}
      related={RELATED_CALCULATORS}
      article={
        <>
          <div className="mb-8 flex flex-wrap items-center justify-between gap-y-2 gap-x-4 border-b border-slate-200/70 pb-4 text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-50 px-2.5 py-0.5 font-medium text-indigo-700 ring-1 ring-inset ring-indigo-600/20 dark:bg-indigo-950/40 dark:text-indigo-400 dark:ring-indigo-500/30">
                <svg className="size-3.5 shrink-0 text-indigo-600 dark:text-indigo-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                  <path d="m9 12 2 2 4-4" />
                </svg>
                Interactive Entertainment Standards
              </span>
              <span className="hidden text-slate-300 sm:inline dark:text-slate-700">•</span>
              <span className="text-slate-600 dark:text-slate-400">
                Aligned with <a href="https://www.theesa.com/" target="_blank" rel="noopener" className="font-semibold text-slate-800 dark:text-slate-200 underline">ESA Playtime Reports</a> &amp; <a href="https://howlongtobeat.com/" target="_blank" rel="noopener" className="font-semibold text-slate-800 dark:text-slate-200 underline">HowLongToBeat Benchmarks</a>
              </span>
            </div>
            <div className="flex items-center gap-2 text-slate-500 dark:text-slate-400">
              <span>Gaming Pacing Reference</span>
              <span>•</span>
              <time dateTime="2026-12-09">Updated December 2026</time>
            </div>
          </div>

          {/* Quick Answer & Formula Block (AEO) */}
          <div className="not-prose mb-8 rounded-2xl border border-blue-100 bg-gradient-to-br from-blue-50/60 to-indigo-50/40 p-5 dark:border-blue-900/40 dark:from-blue-950/20 dark:to-indigo-950/10">
            <div className="mb-2 text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <span className="text-blue-600 dark:text-blue-400">💡</span> Quick Answer &amp; Formula: Game Completion &amp; Backlog Time
            </div>
            <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
              Total game completion time is <code>Total Hours = Games × Base Hours × Style Multiplier</code> (<code>1.0×</code> Main Story, <code>1.4×</code> Main + Extras, <code>2.2×</code> Completionist). Divide by weekly playtime for weeks to finish (<code>Weeks = Total Hours ÷ Hours/Week</code>), and divide spend by hours for value (<code>Cost/Hr = Spend ÷ Total Hours</code>). Compare hardware budgets with our{" "}
              <Link href="/calculators/entertainment/gaming-pc-build-calculator" className="font-semibold text-blue-600 underline hover:text-blue-800 dark:text-blue-400">gaming PC build calculator</Link>.
            </p>
          </div>

          <h2>How to Estimate Game Completion Time &amp; Weekly Hours</h2>
          <p>
            Whether you are eyeing a giant Steam backlog or planning how many days a single RPG will take before a busy work month, playtime depends on three variables: base campaign length, playstyle depth, and consistent weekly hours.
          </p>
          <Formula>
            <div className="font-sans text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Backlog Time, Weekly Remaining &amp; Value Formulas</div>
            Effective Hours Per Game = Base Story Hours × Style Multiplier (1.0 / 1.4 / 2.2)
            <br />
            Total Backlog Hours = Number of Games × Effective Hours Per Game
            <br />
            Weeks to Finish = Total Backlog Hours ÷ Weekly Gaming Hours
            <br />
            Cost Per Hour = Total Spend ÷ Total Backlog Hours
          </Formula>

          <h2>Worked Examples: Steam Backlog &amp; Weekly Gaming Budget</h2>
          <div className="not-prose my-5 grid gap-4 md:grid-cols-2">
            <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
              <div className="text-xs font-bold uppercase tracking-wide text-emerald-700 dark:text-emerald-400 mb-1">
                Example 1: Steam Backlog &amp; Cost Per Hour
              </div>
              <p className="text-sm font-semibold text-slate-900 dark:text-white mb-2">
                8 backlog games (35h avg), Main + Extras (1.4×), 10 hrs/week, $160 spent
              </p>
              <ul className="text-xs space-y-1.5 text-slate-700 dark:text-slate-300">
                <li><strong>Effective Hours Per Game:</strong> 35 × 1.4 = <strong>49.0 hours</strong></li>
                <li><strong>Total Backlog Time:</strong> 8 × 49.0 = <strong>392 total hours</strong></li>
                <li><strong>Time to Finish:</strong> 392 ÷ 10 hrs/wk = <strong>39.2 weeks (~9.1 months)</strong></li>
                <li><strong>Entertainment Value:</strong> $160 ÷ 392 hrs = <strong>$0.41 per hour</strong></li>
              </ul>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
              <div className="text-xs font-bold uppercase tracking-wide text-blue-700 dark:text-blue-400 mb-1">
                Example 2: Weekly Time Limit &amp; Beat Pace
              </div>
              <p className="text-sm font-semibold text-slate-900 dark:text-white mb-2">
                5 hours allowed per week, 2 hours already played, tackling a 24-hour story
              </p>
              <ul className="text-xs space-y-1.5 text-slate-700 dark:text-slate-300">
                <li><strong>Weekly Hours Remaining:</strong> 5 hrs allowance - 2 hrs played = <strong>3 hours left this week</strong></li>
                <li><strong>Total Weeks to Beat 24h Game:</strong> 24 ÷ 5 hrs/wk = <strong>4.8 weeks (~34 days)</strong></li>
                <li><strong>At 2026 Handheld Pace (+15 min/day):</strong> Adding 1.75 hrs/wk on commute drops clear time to <strong>3.6 weeks</strong>.</li>
              </ul>
            </div>
          </div>

          <h2>2026 Video Game Genres, Completion Times &amp; Cost Per Hour</h2>
          <p>
            Game length varies widely by genre. Linear action stories respect tight schedules, while open-world RPGs and roguelikes push cost per hour below $0.75:
          </p>
          <DataTable
            head={["Genre / Playstyle", "Main Story", "Main + Extras (1.4×)", "100% Completionist", "Typical Cost / Hr (at $70)"]}
            rows={[
              ["Linear Action (e.g., Uncharted)", "12 – 16 hrs", "18 – 22 hrs", "30 – 40 hrs", "$3.18 – $4.38 / hr"],
              ["Action RPG / Soulslike (e.g., Elden Ring)", "45 – 55 hrs", "70 – 95 hrs", "120 – 150 hrs", "$0.74 – $1.00 / hr"],
              ["Open-World RPG (e.g., Baldur's Gate 3)", "60 – 75 hrs", "95 – 120 hrs", "160 – 220+ hrs", "$0.58 – $0.74 / hr"],
              ["Indie Roguelike (e.g., Hades, $25)", "20 – 25 hrs", "35 – 55 hrs", "90 – 120 hrs", "$0.45 – $0.71 / hr ($25)"],
              ["Game Pass / PS Plus (3 AAA/yr @ $180)", "~90 hrs/yr", "~126 hrs/yr", "~200+ hrs/yr", "$0.90 – $1.43 / hr"],
            ]}
            highlight={2}
          />

          <div className="not-prose my-6">
            <VideoGameCostPerHourValueChart />
          </div>

          <h2>Gaming vs. Movies, Books &amp; Live Events (Cost Per Hour)</h2>
          <p>
            Comparing how long games take against other leisure budgets shows why interactive media remains one of the lowest-cost hobbies per hour in 2026:
          </p>
          <DataTable
            head={["Entertainment Activity", "Typical Cost", "Duration", "Cost Per Hour"]}
            rows={[
              ["Movie Theater (Ticket + Snack)", "$25 – $35", "2.5 hrs", "$10.00 – $14.00 / hr"],
              ["Live Concert or Sports Event", "$90 – $160", "3.0 hrs", "$30.00 – $53.33 / hr"],
              ["Paperback Novel", "$16 – $20", "8 – 10 hrs", "$1.60 – $2.50 / hr"],
              ["AAA Video Game ($70, 50 hrs)", "$70", "50 hrs", "$1.40 / hr"],
              ["Steam Sale RPG ($20, 80 hrs)", "$20", "80 hrs", "$0.25 / hr"],
            ]}
            highlight={3}
          />

          <h2>Edge Cases: Why Backlogs Grow Faster Than You Finish Them</h2>
          <ul>
            <li><strong>Sunk Cost &amp; Unplayed Sales:</strong> A $20 sale bundle you never launch has an infinite cost per hour. Give borderline games a 2-hour trial and retire titles that feel like chores.</li>
            <li><strong>Completionist Burnout (2.2×+):</strong> Chasing collectibles often doubles playtime without doubling enjoyment. Reserve 100% trophy runs for your top favorite games.</li>
            <li><strong>Weekly Bandwidth Reality:</strong> Even at 10 hours per week (520 hours per year), you can finish roughly 7 to 10 medium-length games annually. Cap active installs to 2 titles (one long campaign, one short indie) to avoid choice paralysis.</li>
          </ul>
          <p>
            Balance your screen time across other entertainment tools with our{" "}
            <Link href="/calculators/entertainment/book-reading-time-calculator" className="font-semibold text-blue-600 underline hover:text-blue-800 dark:text-blue-400">book reading time calculator</Link>,{" "}
            <Link href="/calculators/entertainment/spotify-listening-stats-calculator" className="font-semibold text-blue-600 underline hover:text-blue-800 dark:text-blue-400">Spotify listening stats calculator</Link>,{" "}
            <Link href="/calculators/entertainment/streaming-cost-calculator" className="font-semibold text-blue-600 underline hover:text-blue-800 dark:text-blue-400">streaming cost calculator</Link>, and{" "}
            <Link href="/calculators/math/percentage-calculator" className="font-semibold text-blue-600 underline hover:text-blue-800 dark:text-blue-400">percentage calculator</Link>.
          </p>
        </>
      }
    >
      <VideoGameHoursCalculator />
    </CalcPage>
  );
}
