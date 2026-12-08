import type { Metadata } from "next";
import Link from "next/link";
import LatitudeLongitudeCalculator from "@/components/calcs/geography/latitude-longitude-calculator";
import { CalcPage } from "@/components/flagship/CalcPage";
import { DataTable, Formula } from "@/components/flagship/shell";
import { LatitudeLongitudeConvergenceChart } from "@/components/flagship/geography/editorial-charts";

const PATH = "/calculators/geography/latitude-longitude-calculator";
const TITLE = "Latitude & Longitude Calculator & Lat Long Converter";
const FULL_TITLE = "Latitude & Longitude Calculator & Lat Long Converter | CalcDigi";
const DESCRIPTION =
  "Free latitude and longitude calculator and lat long converter. Convert Decimal Degrees (DD) to DMS, find UTM zones, antipodes, and distance with steps.";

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
        alt: "Latitude and Longitude Calculator - CalcDigi",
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
  { href: "/calculators/geography/distance-between-cities-calculator", icon: "🌐", name: "Distance Between Cities Calculator" },
  { href: "/calculators/geography/time-zone-difference-calculator", icon: "🕐", name: "Time Zone Difference Calculator" },
  { href: "/calculators/geography/map-scale-calculator", icon: "🗺️", name: "Map Scale Calculator" },
  { href: "/calculators/geography/elevation-grade-calculator", icon: "⛰️", name: "Elevation Grade Calculator" },
];

const FAQ_ITEMS = [
  {
    q: "How do you convert Decimal Degrees (DD) to Degrees-Minutes-Seconds (DMS)?",
    a: "Take the whole-number part as Degrees (°). Multiply the remaining decimal by 60 and take the whole number as Minutes ('). Multiply the leftover decimal by 60 to get Seconds (\"). For 40.7580° N: Degrees = 40°, Minutes = floor(0.7580 × 60) = 45' (with 0.48 remaining), and Seconds = 0.48 × 60 = 28.80\", giving 40° 45' 28.80\" N.",
  },
  {
    q: "How do you convert DMS back to Decimal Degrees?",
    a: "Divide Minutes by 60 and Seconds by 3,600, then add both to Degrees: DD = Degrees + (Minutes / 60) + (Seconds / 3600). Apply a negative sign for South (S) latitudes or West (W) longitudes. For Greenwich (51° 28' 36.84\" N): 51 + (28 / 60) + (36.84 / 3600) = 51 + 0.4667 + 0.0102 = 51.4769°.",
  },
  {
    q: "How many kilometers or miles is 1 degree of latitude vs. 1 degree of longitude?",
    a: "One degree of latitude is nearly constant everywhere on Earth at about 111.13 km (69.05 miles, or 60 nautical miles). One degree of longitude equals 111.32 km at the Equator (0°), shrinks by cos(latitude) to 78.85 km at 45° and 55.80 km at 60°, and reaches 0 km at the North and South Poles.",
  },
  {
    q: "What is an antipodal coordinate and how do you calculate it?",
    a: "Your antipode is the exact opposite point on Earth. Flip the latitude sign (North becomes South, South becomes North) and shift the longitude by 180° (subtract 180° if positive, add 180° if negative). For example, the antipode of Times Square (40.7580° N, -73.9855° W) is 40.7580° S, 106.0145° E in the southern Indian Ocean.",
  },
  {
    q: "How many decimal places should I keep for accurate GPS coordinates in 2026?",
    a: "Four decimal places (0.0001°) cover roughly 11.1 meters, which matches older single-band smartphone GPS. Five decimal places (0.00001°) resolve to ~1.11 meters, ideal for modern dual-frequency (L1+L5) 2026 phones, delivery drop-offs, and GIS pins. Six decimal places (~11.1 cm) are used for RTK drone and land surveying.",
  },
  {
    q: "What is the WGS84 standard and how do UTM zones work?",
    a: "WGS84 (World Geodetic System 1984, aligned to modern ITRF frames for GPS satellites) is the global reference ellipsoid used by Google Maps, Apple Maps, and aviation navigation. UTM (Universal Transverse Mercator) divides the globe into 60 vertical zones of 6° longitude each, calculated as Zone = floor((Longitude + 180) / 6) + 1.",
  },
];

export default function LatitudeLongitudePage() {
  return (
    <CalcPage
      path={PATH}
      breadcrumbLabel="Latitude & Longitude Calculator"
      category={{ href: "/pages/geography", label: "Geography" }}
      title="Latitude and Longitude Calculator (DD to DMS, UTM & Antipode)"
      intro="Convert GPS coordinates between Decimal Degrees (DD) and Degrees-Minutes-Seconds (DMS), find your UTM zone, measure 1° longitude ground width, and calculate exact antipodal points on the WGS84 reference frame."
      description={DESCRIPTION}
      appCategory="UtilityApplication"
      mathExpression="DD = Deg + (Min / 60) + (Sec / 3600)"
      mathSolver={{
        name: "Latitude and Longitude Coordinate Converter",
        assesses: ["Coordinate Conversion", "Decimal Degrees to DMS", "Meridian Convergence"],
        eduQuestionType: ["Coordinate Geometry"],
      }}
      authorOverride={{
        "@type": "Person",
        name: "CalcDigi Geography Team",
        url: "https://www.calcdigi.com/pages/about",
      }}
      howToNameOverride="How to Convert Latitude and Longitude Coordinates"
      datePublishedOverride="2026-01-01"
      dateModifiedOverride="2026-12-08"
      exactFaq={true}
      showEmbedBox={true}
      faq={FAQ_ITEMS}
      related={RELATED_CALCULATORS}
      article={
        <>
          <div className="not-prose mb-8 flex flex-wrap items-center justify-between gap-y-2 gap-x-4 border-b border-slate-200/70 pb-4 text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-cyan-50 px-2.5 py-0.5 font-medium text-cyan-700 ring-1 ring-inset ring-cyan-600/20 dark:bg-cyan-950/40 dark:text-cyan-400 dark:ring-cyan-500/30">
                WGS84 / ITRF2020 Reference
              </span>
              <span className="text-slate-600 dark:text-slate-400">
                Aligned with <strong className="font-semibold text-slate-800 dark:text-slate-200">NGA WGS84 &amp; ISO 19111 Coordinate Standards</strong>
              </span>
            </div>
            <div className="flex items-center gap-2 text-slate-500 dark:text-slate-400">
              <span>Geodetic Coordinate Guide</span>
              <span>•</span>
              <time dateTime="2026-12-08">Updated December 2026</time>
            </div>
          </div>

          <div className="not-prose mb-8 rounded-2xl border border-blue-100 bg-gradient-to-br from-blue-50/60 to-indigo-50/40 p-5 dark:border-blue-900/40 dark:from-blue-950/20 dark:to-indigo-950/10">
            <div className="mb-2 text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <span className="text-blue-600 dark:text-blue-400">💡</span> Quick Answer &amp; Formula: Lat Long Conversion
            </div>
            <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
              This <strong>lat long converter</strong> transforms Decimal Degrees (DD) into Degrees-Minutes-Seconds (DMS) using <code>Deg = floor(|DD|)</code>, <code>Min = floor(rem × 60)</code>, and <code>Sec = rem2 × 60</code>, while reversing via <code>DD = Deg + Min/60 + Sec/3600</code>. Ground width of 1° longitude follows <code>111.32 × cos(lat) km</code>. Need straight-line miles? Try our{" "}
              <Link href="/calculators/geography/distance-between-cities-calculator" className="font-semibold text-blue-600 underline hover:text-blue-800 dark:text-blue-400">
                distance between cities calculator
              </Link>
              .
            </p>
          </div>

          <h2>Worked Examples: DD to DMS, UTM Zone &amp; Reverse Conversion</h2>
          <p>
            Before copying coordinates between a smartphone map, a marine chart, or a GIS spreadsheet, it helps to see the exact arithmetic behind each format.
          </p>
          <div className="not-prose my-5 grid gap-4 md:grid-cols-2">
            <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
              <div className="text-xs font-bold uppercase tracking-wide text-emerald-700 dark:text-emerald-400 mb-1">
                Example 1: DD → DMS, Width &amp; Antipode
              </div>
              <p className="text-sm font-semibold text-slate-900 dark:text-white mb-2">
                New York (Times Square): <code>40.7580°, -73.9855°</code>
              </p>
              <ul className="text-xs space-y-1.5 text-slate-700 dark:text-slate-300">
                <li><strong>Latitude DMS:</strong> 40° | 0.7580 × 60 = 45.48&apos; → 45&apos; | 0.48 × 60 = 28.80&quot; → <strong>40° 45&apos; 28.80&quot; N</strong></li>
                <li><strong>Longitude DMS:</strong> 73° | 0.9855 × 60 = 59.13&apos; → 59&apos; | 0.13 × 60 = 7.80&quot; → <strong>73° 59&apos; 7.80&quot; W</strong></li>
                <li><strong>1° Longitude Width:</strong> 111.32 × cos(40.7580°) = <strong>84.32 km (52.40 mi)</strong></li>
                <li><strong>UTM Zone:</strong> floor((-73.9855 + 180) / 6) + 1 = <strong>Zone 18N</strong></li>
                <li><strong>Antipode:</strong> (-40.7580°, -73.9855 + 180°) = <strong>40.7580° S, 106.0145° E</strong></li>
              </ul>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
              <div className="text-xs font-bold uppercase tracking-wide text-blue-700 dark:text-blue-400 mb-1">
                Example 2: DMS → Decimal Degrees (Reverse)
              </div>
              <p className="text-sm font-semibold text-slate-900 dark:text-white mb-2">
                Greenwich Observatory: <code>51° 28&apos; 36.84&quot; N, 0° 0&apos; 1.80&quot; E</code>
              </p>
              <ul className="text-xs space-y-1.5 text-slate-700 dark:text-slate-300">
                <li><strong>Latitude DD:</strong> 51 + (28 ÷ 60) + (36.84 ÷ 3,600) = 51 + 0.46667 + 0.01023 = <strong>51.4769° N</strong></li>
                <li><strong>Longitude DD:</strong> 0 + (0 ÷ 60) + (1.80 ÷ 3,600) = <strong>0.0005° E</strong></li>
                <li><strong>Distance to Equator:</strong> 51.4769 × 111.132 = <strong>5,721 km</strong></li>
                <li><strong>UTM Zone:</strong> floor((0.0005 + 180) / 6) + 1 = <strong>Zone 31N</strong></li>
              </ul>
            </div>
          </div>

          <Formula>
            <div className="font-sans text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
              Core Coordinate Conversion &amp; Convergence Formulas
            </div>
            DD to DMS: Deg = floor(|DD|), Min = floor((|DD| - Deg) × 60), Sec = ((|DD| - Deg) × 60 - Min) × 60
            <br />
            DMS to DD: DD = ± (Deg + Min / 60 + Sec / 3600)   [negative for South or West]
            <br />
            1° Longitude Width (km) = 111.32 × cos(Latitude in radians)
            <br />
            UTM Zone = floor((Longitude + 180) / 6) + 1
          </Formula>

          <h2>Coordinate Formats Compared: DD vs. DMS vs. DDM vs. UTM</h2>
          <p>
            Different industries prefer different ways of writing the exact same point on Earth. Choosing the right notation prevents costly transcription errors when sharing locations.
          </p>
          <DataTable
            head={["Format", "Example (NYC Times Square)", "Where It Is Used", "Key Watch-Out"]}
            rows={[
              ["Decimal Degrees (DD)", "40.7580, -73.9855", "Google Maps, GeoJSON, web APIs, GPS databases", "Never pair a minus sign with S or W"],
              ["Degrees-Minutes-Seconds (DMS)", "40° 45' 28.80\" N, 73° 59' 7.80\" W", "Topographic maps, land deeds, Wikipedia", "Minutes and seconds cannot exceed 59.99"],
              ["Degrees Decimal Minutes (DDM)", "40° 45.480' N, 73° 59.130' W", "Marine GPS, aviation charts, geocaching", "Easy to confuse .480' with 48\""],
              ["UTM (Metric Grid)", "18T 585654m E, 4512340m N", "Military, forestry, civil engineering", "Requires knowing the 6° zone and band letter"],
            ]}
            highlight={0}
          />

          <h2>Meridian Convergence &amp; Longitude Width by Latitude</h2>
          <div className="not-prose my-6">
            <LatitudeLongitudeConvergenceChart />
          </div>
          <p>
            Parallels of latitude run in evenly spaced rings around the planet, so 1° of latitude stays nearly fixed at 111.13 km (varying slightly from 110.57 km at the Equator to 111.69 km at the poles due to Earth&apos;s slight flattening). Meridians of longitude, by contrast, meet at the poles. That convergence shrinks the east–west width of 1° of longitude by the cosine of latitude. When converting map distances across different latitudes, pair these numbers with our{" "}
            <Link href="/calculators/geography/map-scale-calculator" className="font-semibold text-blue-600 underline hover:text-blue-800 dark:text-blue-400">
              map scale calculator
            </Link>
            .
          </p>

          <DataTable
            head={["Latitude Parallel", "Reference Landmark", "1° Longitude (km)", "1° Longitude (miles)", "1 Arc-Minute", "1 Arc-Second"]}
            rows={[
              ["0° (Equator)", "Amazon Basin / Kenya", "111.32 km", "69.17 mi", "1.855 km", "30.92 m"],
              ["15° N/S", "Bangkok / Guatemala City", "107.55 km", "66.83 mi", "1.792 km", "29.87 m"],
              ["23.5° N/S", "Tropics of Cancer & Capricorn", "102.11 km", "63.45 mi", "1.702 km", "28.36 m"],
              ["30° N/S", "Houston / Cairo / New Delhi", "96.49 km", "59.96 mi", "1.608 km", "26.80 m"],
              ["45° N/S", "Minneapolis / Milan / Bordeaux", "78.85 km", "48.99 mi", "1.314 km", "21.90 m"],
              ["60° N/S", "Oslo / Helsinki / Anchorage", "55.80 km", "34.67 mi", "0.930 km", "15.50 m"],
              ["66.5° N/S", "Arctic & Antarctic Circles", "44.42 km", "27.60 mi", "0.740 km", "12.34 m"],
              ["90° N/S", "North & South Poles", "0.00 km", "0.00 mi", "0.000 km", "0.00 m"],
            ]}
            highlight={4}
          />

          <h2>GPS Decimal Precision &amp; 2026 GNSS Standards</h2>
          <p>
            By 2026, dual-frequency GNSS chipsets (combining L1 and L5 bands across GPS, Galileo, and BeiDou) have made 1-to-3-meter accuracy standard on modern phones, while WGS84 maintains close alignment with the International Terrestrial Reference Frame (ITRF2020) for sub-decimeter surveying. Storing the right number of decimal places keeps databases lean without losing meaningful precision:
          </p>
          <ul>
            <li><strong>1 Decimal Place (0.1° ≈ 11.1 km):</strong> Distinguishes cities or metro counties.</li>
            <li><strong>2 Decimal Places (0.01° ≈ 1.11 km):</strong> Separates neighborhoods or small towns.</li>
            <li><strong>3 Decimal Places (0.001° ≈ 111 m):</strong> Covers a city block, park, or large farm field.</li>
            <li><strong>4 Decimal Places (0.0001° ≈ 11.1 m):</strong> Legacy single-band smartphone accuracy; resolves an individual building lot.</li>
            <li><strong>5 Decimal Places (0.00001° ≈ 1.11 m):</strong> Matches 2026 dual-frequency phone GPS; pinpoints a storefront door or parked vehicle.</li>
            <li><strong>6 Decimal Places (0.000001° ≈ 11.1 cm):</strong> Used in RTK drone mapping, precision agriculture, and utility trenching.</li>
          </ul>
          <p>
            Beyond 7 decimal places (~1.1 cm), coordinates exceed annual tectonic plate drift (2–10 cm per year). To check local solar time shifts across meridians (every 15° of longitude equals 1 hour), open our{" "}
            <Link href="/calculators/geography/time-zone-difference-calculator" className="font-semibold text-blue-600 underline hover:text-blue-800 dark:text-blue-400">
              time zone difference calculator
            </Link>
            . For terrain slope and vertical relief along a route, see our{" "}
            <Link href="/calculators/geography/elevation-grade-calculator" className="font-semibold text-blue-600 underline hover:text-blue-800 dark:text-blue-400">
              elevation grade calculator
            </Link>
            , or compare regional ratios with our{" "}
            <Link href="/calculators/math/percentage-calculator" className="font-semibold text-blue-600 underline hover:text-blue-800 dark:text-blue-400">
              percentage calculator
            </Link>
            .
          </p>

          <h2>3 Quick Checks Before Pasting Coordinates</h2>
          <ul>
            <li><strong>Watch for Double Negatives:</strong> Use either <code>-73.9855°</code> or <code>73.9855° W</code>, and never <code>-73.9855° W</code>, which some parsers flip into the Eastern Hemisphere.</li>
            <li><strong>Confirm Lat/Lon Order:</strong> Human-facing tools (Google Maps, CalcDigi) expect <code>Latitude, Longitude</code>, whereas GeoJSON and PostGIS store <code>[Longitude, Latitude]</code>.</li>
            <li><strong>Verify Your Datum:</strong> GPS and web maps use WGS84. Legacy paper topo maps (NAD27 in North America, OSGB36 in the UK) can sit 100 to 300 meters off if entered without reprojection.</li>
          </ul>
        </>
      }
    >
      <LatitudeLongitudeCalculator />
    </CalcPage>
  );
}
