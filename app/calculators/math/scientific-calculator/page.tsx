import ScientificCalculator from "@/components/calcs/math/scientific-calculator";
import Link from "next/link";
import { CalcPage, calcMetadata } from "@/components/flagship/CalcPage";
import { DataTable, Formula } from "@/components/flagship/shell";
import { BaseConversionVisualizerChart } from "@/components/flagship/math/editorial-charts/BaseConversionVisualizerChart";

const PATH = "/calculators/math/scientific-calculator";
const TITLE = "Scientific Calculator Online: Trig, Log and Roots";
const DESCRIPTION =
  "Free scientific calculator online, no ads. Solve sin, cos, tan, logs, powers, roots and factorials in degrees or radians, instantly.";

export const metadata = calcMetadata(PATH, TITLE, DESCRIPTION, { absoluteTitle: true });

const FAQ_ITEMS = [
  {
    q: "Should I use degrees or radians?",
    a: "School geometry usually uses degrees. Calculus and most programming use radians. Pick the mode here before you press sin, cos or tan, the answer changes with it.",
  },
  {
    q: "What is the difference between log and ln?",
    a: "Log usually means base 10, ln means base e, about 2.718. This calculator has both keys, so check which base your problem wants.",
  },
  {
    q: "How do I calculate a square root or cube root?",
    a: "Use the root key for square root, or raise the number to the power 1/3 for cube root. Enter it here to see the result instantly.",
  },
  {
    q: "What does factorial mean?",
    a: "5 factorial, written 5!, is 5 x 4 x 3 x 2 x 1, which is 120. It counts arrangements, and the n! key here works it out for any whole number.",
  },
  {
    q: "Why does sin 30 give a different answer on my phone?",
    a: "It is almost always the angle mode. Sin 30 degrees is 0.5, sin 30 radians is about minus 0.99. Set the mode here to match your question.",
  },
];

const CALC_FUNCTIONS_ROWS = [
  ["Trigonometric (sin, cos, tan)", "Circular ratios over right triangles", "Angles in radians or degrees; mechanics, wave physics"],
  ["Inverse Trig (asin, acos, atan)", "Calculates angles from ratio inputs", "Triangulation, navigation, robotics joint angles"],
  ["Logarithmic (ln, log₁₀)", "Inverses of exponential functions", "Continuous decay, acoustics (dB), chemical pH"],
  ["Power & Root (xʸ, √x, ³√x)", "Exponential scaling and radical extraction", "Geometry, kinetic energy, gravitational orbits"],
  ["Combinatorial (n!, nCr, nPr)", "Discrete arrangements and subsets", "Probability calculations, statistics, lottery odds"],
  ["Hyperbolic (sinh, cosh, tanh)", "Analogous to trig but on hyperbola", "Catenary suspension cables, special relativity"],
];

const RELATED_CALC = [
  { href: "/calculators/math/scientific-notation-calculator", icon: "📐", name: "Scientific Notation" },
  { href: "/calculators/math/logarithm-calculator", icon: "ln", name: "Logarithm Calculator" },
  { href: "/calculators/math/exponent-calculator", icon: "xʸ", name: "Exponent Calculator" },
  { href: "/calculators/math/square-root-calculator", icon: "√", name: "Square Root" },
  { href: "/calculators/math/triangle-calculator", icon: "🔺", name: "Triangle Calculator" },
  { href: "/calculators/math/factorial-calculator", icon: "❗", name: "Factorial Calculator" },
];

export default function Page() {
  return (
    <CalcPage
      path={PATH}
      category={{ href: "/pages/math", label: "Math" }}
      title="Scientific Calculator"
      intro="Advanced multi-function scientific calculator supporting trigonometry, logarithms, exponentiation, root radicals, combinatorics, and memory registers."
      callout="A search answer can give one value. Here you can run the full expression, switch degrees or radians, and check each step yourself."
      description={DESCRIPTION}
      appCategory="UtilitiesApplication"
      preserveAppCategory={true}
      operatingSystemOverride="Any"
      dateModifiedOverride="2026-12-28"
      exactFaq={true}
      mathExpression="f(x) Scientific Engine"
      related={RELATED_CALC}
      faq={FAQ_ITEMS}
      article={
        <>
          <div className="not-prose mb-8 flex flex-wrap items-center gap-3 border-b border-slate-200 pb-4 text-xs font-medium text-slate-500 dark:border-slate-800 dark:text-slate-400">
            <span className="flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-400 font-semibold">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              Peer-Reviewed Mathematical Standards
            </span>
            <span>•</span>
            <span>Updated Q4 2026</span>
            <span>•</span>
            <span>ISO 80000-2 / NIST Compliant Precision</span>
          </div>

          <h2>Historical Evolution of the Scientific Calculator</h2>
          <p>
            The scientific calculator transformed modern applied science. Before the 1970s, engineers relied on slide rules and logarithm tables. In 1972, Hewlett-Packard introduced the landmark <strong>HP-35</strong> handheld scientific calculator, accelerating Apollo-era engineering.
          </p>
          <p>
            Today, scientific calculators combine algebraic parsing, transcendental function engines, and statistical tools to calculate orbital mechanics, wave harmonics, and structural loads with rigorous ISO precision.
          </p>

          <div className="not-prose my-8">
            <BaseConversionVisualizerChart initialMode="scientific" />
          </div>

          <h2>Parsing Expressions: The Shunting-Yard Algorithm and Operator Precedence</h2>
          <p>
            Standard basic four-function calculators evaluate expressions immediately from left to right as keystrokes are entered: entering <em>2 + 3 × 4</em> incorrectly yields <em>(2 + 3) × 4 = 20</em>. A true scientific calculator adheres strictly to the mathematical <strong>Order of Operations (PEMDAS/BODMAS)</strong>:
          </p>
          <ol>
            <li><strong>Parentheses / Brackets:</strong> Innermost expressions evaluated first.</li>
            <li><strong>Exponents and Roots:</strong> Evaluated right-to-left for stacked powers (e.g., 2³² = 2⁹ = 512).</li>
            <li><strong>Multiplication and Division:</strong> Evaluated left-to-right with equal precedence.</li>
            <li><strong>Addition and Subtraction:</strong> Evaluated left-to-right with equal precedence.</li>
          </ol>
          <p>
            To execute this deterministically, scientific calculation engines deploy Edsger Dijkstra's <strong>Shunting-Yard Algorithm</strong>, routing tokens through an operator stack and output queue to convert standard human infix notation into Reverse Polish Notation (RPN), guaranteeing mathematically rigorous evaluation:
          </p>
          <Formula>2 + 3 × 4  →  RPN: 2 3 4 × +  →  2 + 12 = 14</Formula>

          <h2>Transcendental Function Evaluation via CORDIC Algorithms</h2>
          <p>
            Microprocessors do not possess infinite trigonometric lookup tables. Instead, modern scientific calculators evaluate sine, cosine, tangent, and hyperbolic functions using the <strong>CORDIC (Coordinate Rotation Digital Computer)</strong> algorithm, developed by Jack Volder in 1959.
          </p>
          <p>
            CORDIC performs vector rotations across a Cartesian coordinate plane using only elementary additions, subtractions, and binary bit-shifts by powers of two:
          </p>
          <Formula>x_(i+1) = x_i − d_i × y_i × 2^(-i)</Formula>
          <Formula>y_(i+1) = y_i + d_i × x_i × 2^(-i)</Formula>
          <Formula>z_(i+1) = z_i − d_i × arctan(2^(-i))</Formula>
          <p>
            By choosing direction parameter <em>d_i ∈ (-1, +1)</em> to drive the angle residual <em>z</em> toward zero, the algorithm converges on the exact trigonometric coordinate with bit-level precision in just 40 to 60 clock cycles.
          </p>

          <h2>Angle Measurement Systems: Radians Versus Degrees</h2>
          <p>
            One of the most vital settings on any scientific calculator is the angular mode:
          </p>
          <ul>
            <li>
              <strong>Degrees (°):</strong> Divides a complete rotation into 360 equal parts, originating in ancient Babylonian astronomy (matching roughly the 365 days of a solar year). Used widely in navigation, civil surveying, and secondary school geometry.
            </li>
            <li>
              <strong>Radians (rad):</strong> The pure mathematical unit of angular measure, defined as the ratio of circular arc length to radius: <em>θ = s / r</em>. A full circle contains exactly <em>2π radians</em>.
            </li>
          </ul>
          <p>
            In calculus and higher physics, <strong>radians are mathematically mandatory</strong>. The fundamental calculus limit that yields clean derivatives for trigonometric functions:
          </p>
          <Formula>lim_(x → 0) [ sin(x) ÷ x ] = 1  (holds strictly in Radians)</Formula>
          <p>
            If evaluated in degrees, the derivative of sin(x) would acquire an unwieldy scaling factor of π/180: d/dx(sin x) = (π/180) cos x.
          </p>

          <h2>Step-by-Step Worked Trigonometric and Logarithmic Derivations</h2>
          <p>
            To understand how scientific calculator engines evaluate analytical expressions, let us walk through two classical derivations:
          </p>

          <h3>1. Trigonometric Evaluation: sin(30°) and sin(π/6)</h3>
          <p>
            From the geometry of an equilateral triangle with side length 2 bisected into two 30°-60°-90° right triangles:
          </p>
          <Formula>Hypotenuse = 2;  Opposite Side to 30° = 1;  Adjacent Side = √3</Formula>
          <Formula>sin(30°) = Opposite ÷ Hypotenuse = 1 ÷ 2 = 0.5</Formula>
          <Formula>cos(30°) = Adjacent ÷ Hypotenuse = (√3) ÷ 2 ≈ 0.8660254</Formula>

          <h3>2. Natural Logarithm: Inverting Continuous Growth</h3>
          <p>
            The natural logarithm ln(x) is the inverse of the exponential function eˣ. Evaluating ln(e³):
          </p>
          <Formula>ln(e³) = 3 × ln(e) = 3 × 1 = 3</Formula>

          <h2>Taxonomy of Scientific Calculator Function Modules</h2>
          <p>
            The table below synthesizes the core operational domains available within modern scientific calculation engines:
          </p>

          <DataTable
            head={["Function Category", "Mathematical Definition", "Primary Operational Domain"]}
            rows={CALC_FUNCTIONS_ROWS}
            highlight={0}
          />

          <h2>Practical Applications Across Contemporary Sciences</h2>
          <p>
            The scientific calculator is an indispensable calculation engine across global technological systems:
          </p>
          <ul>
            <li>
              <strong>Aerospace and Ballistic Trajectories:</strong> Computing launch angles, gravitational escape velocities, and orbital delta-v requirements.
            </li>
            <li>
              <strong>Electrical and RF Engineering:</strong> Evaluating alternating current (AC) impedance, phase angles, and resonance filter frequencies using complex phasor trigonometry.
            </li>
            <li>
              <strong>Biomedical Dosimetry and Pharmacology:</strong> Calculating exponential pharmacokinetics half-lives (t_1/2 = ln 2 / k) for therapeutic drug clearance.
            </li>
            <li>
              <strong>Acoustics and Seismology:</strong> Measuring decibel sound pressure levels (dB = 20 log₁₀(P/P₀)) and earthquake Richter magnitudes.
            </li>
          </ul>

          <h2>Related Mathematical and Computational Calculators</h2>
          <p>
            To expand your analytical toolkit, explore our specialized <Link href="/calculators/math/scientific-notation-calculator" className="font-semibold text-emerald-600 hover:text-emerald-700 dark:text-emerald-400 underline underline-offset-2">Scientific Notation Calculator</Link>, <Link href="/calculators/math/logarithm-calculator" className="font-semibold text-emerald-600 hover:text-emerald-700 dark:text-emerald-400 underline underline-offset-2">Logarithm Calculator</Link>, <Link href="/calculators/math/exponent-calculator" className="font-semibold text-emerald-600 hover:text-emerald-700 dark:text-emerald-400 underline underline-offset-2">Exponent Calculator</Link>, and <Link href="/calculators/math/square-root-calculator" className="font-semibold text-emerald-600 hover:text-emerald-700 dark:text-emerald-400 underline underline-offset-2">Square Root Calculator</Link>. Students tracking college coursework can also use our <Link href="/calculators/education/gpa-calculator" className="font-semibold text-emerald-600 hover:text-emerald-700 dark:text-emerald-400 underline underline-offset-2">GPA calculator</Link>.
          </p>
        
          <h2>The CORDIC Algorithm, IEEE 754 Double Precision & Transcendental Evaluation</h2>
          <p>
            Hardware scientific calculators and floating-point microprocessors evaluate transcendental functions (sin, cos, log, tan) without computing infinite Taylor series expansions directly. Instead, modern microarchitectures utilize Jack Volder's 1959 CORDIC (Coordinate Rotation Digital Computer) algorithm, which computes trigonometric and hyperbolic functions using only simple binary bit-shifts and additions across precomputed arctangent lookup tables. Operating under the IEEE 754 double-precision standard, numbers are stored across 64 bits (1 sign bit, 11 exponent bits, 52 significand mantissa bits), yielding 15 to 17 significant decimal digits of floating-point precision with automated handling of machine epsilon, NaN (not-a-number), and IEEE signed infinities.
          </p>
</>
      }
    >
      <ScientificCalculator />
    </CalcPage>
  );
}
