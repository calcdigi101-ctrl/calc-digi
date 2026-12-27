import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { BodyFatCalculator } from "@/components/flagship/health/BodyFatCalculator";
import { NavyBodyFatCircumferenceChart } from "@/components/flagship/health/editorial-charts/NavyBodyFatCircumferenceChart";
import { CalcPage, calcMetadata } from "@/components/flagship/CalcPage";
import { DataTable, Formula } from "@/components/flagship/shell";

const PATH = "/calculators/health/body-fat-calculator";
const TITLE = "Body Fat Calculator: Navy Method, Free and No Ads";
const DESCRIPTION =
  "Enter neck, waist and height to get your body fat percentage, fat mass and lean mass by the Navy tape method. Free, no ads, no sign up.";

export const metadata: Metadata = calcMetadata(PATH, TITLE, DESCRIPTION, { absoluteTitle: true });

const FAQ_ITEMS = [
  {
    q: "What is a healthy body fat percentage?",
    a: "Roughly 10 to 20% for most men and 18 to 28% for most women is a common healthy range, and age shifts it. Enter your measurements here to see where you sit.",
  },
  {
    q: "How accurate is the Navy body fat method?",
    a: "Usually within about 3 to 4 percentage points of lab methods when measurements are taken carefully. Measure at the same spots each time to track change.",
  },
  {
    q: "How much fat mass do I carry?",
    a: "Fat mass is body weight times body fat percentage. At 80 kg and 20%, that is 16 kg. Enter your numbers here for your fat and lean mass.",
  },
  {
    q: "Does body fat percentage change with age?",
    a: "Yes. Muscle usually falls and fat rises with age, so the same weight can mean a higher percentage later. Recheck here every few months to track the trend.",
  },
  {
    q: "How often should I measure body fat?",
    a: "Every 2 to 4 weeks is enough to see real change. Daily readings mostly show water shifts, not fat change.",
  },
];

const ACE_ROWS = [
  ["Essential Fat", "2% – 5%", "10% – 13%", "Minimal physiological threshold for nerve myelination and hormone production."],
  ["Athletes", "6% – 13%", "14% – 20%", "Striated muscular definition, vascularity, and high physical conditioning."],
  ["Fitness (Optimal Health)", "14% – 17%", "21% – 24%", "Athletic appearance, visible abdominal contours, low cardiometabolic risk."],
  ["Average (Acceptable)", "18% – 24%", "25% – 31%", "Normal population baseline without elevated chronic disease indicators."],
  ["Obese (Elevated Risk)", "≥ 25%", "≥ 32%", "Substantially higher risks of Type 2 diabetes, hypertension, and fatty liver disease."],
];

const METHOD_ROWS = [
  ["DEXA (Dual-Energy X-ray Absorptiometry)", "±1.5% Error", "Three-compartment bone, fat, and lean regional scan.", "High ($150–$300)"],
  ["Hydrostatic Underwater Weighing", "±1.5% Error", "Measures total body density via water displacement.", "Moderate ($75–$150)"],
  ["US Navy Circumference (This Tool)", "±3.0% – 4.0%", "Inelastic tape measurement at neck, waist, and hip.", "100% Free / Immediate"],
  ["Bioelectrical Impedance Analysis (BIA)", "±4.0% – 6.0%", "Measures electrical alternating current resistance; hydration-sensitive.", "Low to Moderate"],
  ["Skinfold Calipers (Jackson-Pollock)", "±3.5% – 4.5%", "Subcutaneous fat fold thickness pinch across 3 or 7 anatomical sites.", "Low (Requires technician)"],
];

const RELATED = [
  { href: "https://www.calcdigi.com/calculators/health/bmi-calculator", icon: "⚖️", name: "BMI Calculator (Body Mass Index)" },
  { href: "https://www.calcdigi.com/calculators/health/calorie-calculator", icon: "🥗", name: "Calorie Needs Calculator" },
  { href: "https://www.calcdigi.com/calculators/health/tdee-calculator", icon: "⚡", name: "TDEE Calculator (Daily Calorie Needs)" },
  { href: "https://www.calcdigi.com/calculators/health/ideal-weight-calculator", icon: "🎯", name: "Ideal Body Weight Calculator" },
];

export default function BodyFatCalculatorPage() {
  return (
    <CalcPage
      path={PATH}
      intro={DESCRIPTION}
      callout="A search answer can quote a healthy range. Here you can enter your own tape measurements and see your percentage, fat mass and lean mass."
      category={{ href: "/pages/health", label: "Health" }}
      title="Body Fat Calculator"
      schemaName="Body Fat Calculator"
      description={DESCRIPTION}
      appCategory="HealthApplication"
      preserveAppCategory={true}
      operatingSystemOverride="Any"
      dateModifiedOverride="2026-12-27"
      exactFaq={true}
      mathExpression="\\%\\text{BF} = 495 / D_b - 450"
      related={RELATED}
      faq={FAQ_ITEMS}
      article={
        <>
          <div className="not-prose mb-8 flex flex-wrap items-center gap-3 border-b border-slate-200 pb-4 text-xs font-medium text-slate-500 dark:border-slate-800 dark:text-slate-400">
            <span className="flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-400 font-semibold">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              US Navy BCA &amp; ACE Clinical Standards
            </span>
            <span>•</span>
            <span>Updated Q4 2026</span>
            <span>•</span>
            <span>Anthropometric Precision</span>
          </div>
          <h2>What Is Body Fat Percentage? (Quick Answer)</h2>
          <p>
            <strong>Body fat percentage (% BF)</strong> represents the total mass of adipose tissue divided by total body weight, expressed as a percentage. Unlike simple scale weight or our <Link href="/calculators/health/bmi-calculator">BMI calculator</Link>, body fat percentage partitions your physical mass into two functional compartments: <strong>Fat Mass</strong> (subcutaneous and visceral adipose tissue) and your <Link href="/calculators/health/lean-body-mass-calculator">lean body mass calculator</Link> total (skeletal muscle, internal organs, bone mineral, and body fluids).
          </p>
          <p>
            The clinically recommended fitness range is <strong>14% to 17% for men</strong> and <strong>21% to 24% for women</strong>. To optimize body composition, individuals typically implement a modest caloric deficit calculated via our <Link href="/calculators/health/calorie-calculator">Calorie Calculator</Link> and track energy expenditure with our <Link href="/calculators/health/tdee-calculator">TDEE Calculator</Link> while engaging in progressive resistance training.
          </p>

          <div className="not-prose my-8">
            <NavyBodyFatCircumferenceChart />
          </div>

          <h2>The Official US Navy Circumference Equations</h2>
          <p>
            The US Navy Body Composition Assessment (BCA) method was formulated in 1984 by researchers JA Hodgdon and MB Beckett at the Naval Health Research Center. It utilizes common logarithmic ratios of anatomical circumferences to calculate body density and estimate body fat percentage without costly clinical equipment:
          </p>

          <h3>US Navy Formula for Men (Centimeters):</h3>
          <Formula>
            {"\\%\\text{ Body Fat} = 495 / (1.0324 - 0.19077 \\log_{10}(\\text{waist} - \\text{neck}) + 0.15456 \\log_{10}(\\text{height})) - 450"}
          </Formula>

          <h3>US Navy Formula for Women (Centimeters):</h3>
          <Formula>
            {"\\%\\text{ Body Fat} = 495 / (1.29579 - 0.35004 \\log_{10}(\\text{waist} + \\text{hip} - \\text{neck}) + 0.22100 \\log_{10}(\\text{height})) - 450"}
          </Formula>

          <p>
            <strong>Imperial Units Form:</strong> When measurements are taken in inches, the logarithmic constant offsets adjust as follows:
          </p>
          <Formula>
            {"\\%\\text{BF}_{\\text{male}} = 86.010 \\log_{10}(\\text{waist} - \\text{neck}) - 70.041 \\log_{10}(\\text{height}) + 36.76"}
          </Formula>
          <Formula>
            {"\\%\\text{BF}_{\\text{female}} = 163.205 \\log_{10}(\\text{waist} + \\text{hip} - \\text{neck}) - 97.684 \\log_{10}(\\text{height}) - 78.387"}
          </Formula>

          <h2>The Siri and Brozek Densitometric Conversion Models</h2>
          <p>
            The US Navy equation first estimates whole-body density ($D_b$) in grams per cubic centimeter before converting density to relative adiposity. In physiological research, two classic two-compartment conversion equations predominate:
          </p>

          <h3>The Siri Formula (1956):</h3>
          <Formula>
            {"\\%\\text{ Body Fat} = \\left(\\frac{4.95}{D_b} - 4.50\\right) \\times 100"}
          </Formula>

          <h3>The Brozek Formula (1963):</h3>
          <Formula>
            {"\\%\\text{ Body Fat} = \\left(\\frac{4.57}{D_b} - 4.142\\right) \\times 100"}
          </Formula>

          <p>
            William E. Siri assumed constant densities for the fat-free mass (1.100 g/cm³) and fat mass (0.9007 g/cm³) across all human subjects. Josef Brozek introduced adjustments to account for biological variations in bone mineralization and intracellular water retention among individuals with higher adiposity. For adult populations between 10% and 30% body fat, both formulas yield estimates that agree within 0.5% to 1.0%.
          </p>

          <h2>Computing Fat Mass & Lean Body Mass</h2>
          <p>
            Once your body fat percentage is determined, your total physical body weight can be partitioned into its constituent physiological components:
          </p>
          <Formula>
            {"\\text{Fat Mass (kg or lbs)} = \\text{Total Weight} \\times \\left(\\frac{\\%\\text{ Body Fat}}{100}\\right)"}
          </Formula>
          <Formula>
            {"\\text{Lean Body Mass (kg or lbs)} = \\text{Total Weight} - \\text{Fat Mass}"}
          </Formula>
          <p>
            For example, an individual weighing 180 lbs with 20% body fat carries 36 lbs of fat mass and 144 lbs of lean body mass. Knowing your lean body mass allows you to calculate exact resting caloric expenditure using the Katch-McArdle formula on our <Link href="/calculators/health/bmr-calculator">BMR Calculator</Link>, and determine daily protein targets using our <Link href="/calculators/health/protein-intake-calculator">Protein Calculator</Link>.
          </p>

          <h2>American Council on Exercise (ACE) Classification Standards</h2>
          <p>
            The American Council on Exercise provides the global standard for interpreting adult body composition categories across biological sex:
          </p>
          <DataTable
            head={["Classification", "Men (% Fat)", "Women (% Fat)", "Physiological Implications"]}
            rows={ACE_ROWS}
            highlight={2}
          />

          <h2>Comparison of Body Composition Assessment Methods</h2>
          <p>
            Various technologies exist to assess human body composition, each balancing clinical diagnostic accuracy against cost, accessibility, and convenience:
          </p>
          <DataTable
            head={["Method", "Clinical Error Margin", "Assessment Mechanism", "Cost & Practicality"]}
            rows={METHOD_ROWS}
            highlight={2}
          />

          <h2>Visceral Adiposity vs Subcutaneous Adiposity</h2>
          <p>
            Not all body fat poses identical physiological consequences. Adipose tissue is classified into two anatomically and biologically distinct depots:
          </p>
          <ul>
            <li>
              <strong>Subcutaneous Adipose Tissue (SAT):</strong> Located directly beneath the skin layer, subcutaneous fat accounts for approximately 80% to 90% of total human body fat. It serves as essential thermal insulation, mechanical impact cushioning, and long-term biochemical energy storage.
            </li>
            <li>
              <strong>Visceral Adipose Tissue (VAT):</strong> Located deep within the abdominal cavity wrapping around hepatic, pancreatic, and intestinal tissues. Visceral adipocytes possess high lipolytic activity, releasing free fatty acids directly into the portal circulation. They secrete pro-inflammatory adipokines (interleukin-6, tumor necrosis factor-alpha, and resistin) that drive chronic systemic inflammation, insulin resistance, atherogenic dyslipidemia, and metabolic syndrome.
            </li>
          </ul>

          <h2>Standardized Anthropometric Measurement Protocol</h2>
          <p>
            To achieve clinical precision within 3% of a DEXA scan using the US Navy method, follow these strict anthropometric guidelines:
          </p>
          <ol>
            <li>
              <strong>Use an Inelastic Measuring Tape:</strong> Always use a non-stretch fiberglass or vinyl anthropometric tape. Avoid elastic cloth or steel tapes that stretch or pinch tissue.
            </li>
            <li>
              <strong>Measure Directly Against Bare Skin:</strong> Do not measure over clothing, belts, or compressive athletic compression gear, as even thin fabrics distort circumference readings by 0.5 to 1.5 inches.
            </li>
            <li>
              <strong>Standardize Respiratory Exhalation:</strong> Measure abdominal waist circumference at the end of a normal, unforced expiration. Do not forcefully suck in the stomach or puff out the abdomen.
            </li>
            <li>
              <strong>Ensure Constant Tape Tension:</strong> The tape should lie completely flat and horizontal to the floor, conforming to the contours of the skin without indenting or compressing the underlying subcutaneous adipose tissue.
            </li>
            <li>
              <strong>Take Multiple Consecutive Readings:</strong> Measure each anatomical site three consecutive times and compute the arithmetic average to eliminate measurement variance.
            </li>
          </ol>

          <h2>Normal Weight Obesity ("Skinny Fat") and Sarcopenia</h2>
          <p>
            A major epidemiological blind spot of simple height-weight metrics is <strong>Normal Weight Obesity (NWO)</strong>, commonly referred to as the "skinny fat" phenotype. Individuals with NWO have a normal Body Mass Index (between 18.5 and 24.9 kg/m²) but harbor an excessively high body fat percentage (exceeding 25% in men or 33% in women) paired with deficient skeletal muscle mass.
          </p>
          <p>
            This condition is frequently exacerbated by age-related sarcopenia, chronic sedentary desk occupations, and recurrent crash dieting without resistance training. Despite appearing slender, individuals with NWO exhibit identical cardiometabolic risk profiles to clinically obese patients, including elevated triglycerides, insulin resistance, endothelial dysfunction, and subclinical systemic inflammation. Identifying this phenotype through circumference body fat tracking allows for early, life-saving nutritional and exercise interventions.
          </p>

          <h2>Waist-to-Hip Ratio (WHR) & Body Morphology Patterns</h2>
          <p>
            In addition to total adipose percentage, regional anatomical fat deposition profoundly dictates chronic cardiovascular outcomes. An <strong>android (apple-shaped)</strong> adipose morphology—characterized by a high waist-to-hip ratio exceeding 0.90 in men or 0.85 in women—concentrates active visceral fat around abdominal viscera, quadrupling risks of myocardial infarction and ischemic stroke.
          </p>
          <p>
            Conversely, a <strong>gynoid (pear-shaped)</strong> morphology deposits protective subcutaneous fat in femoral-gluteal depots, which produces lower circulating free fatty acids and elevated beneficial adiponectin. Measuring waist and hip circumferences routinely serves as both an accurate input for the US Navy formula and an indispensable clinical diagnostic tool for cardiovascular risk stratification.
          </p>

          <h2>Body Recomposition: Gaining Muscle While Losing Fat</h2>
          <p>
            Achieving simultaneous fat loss and muscle hypertrophy—termed <strong>body recomposition</strong>—is the ultimate fitness objective. While conventional wisdom held that energy deficits preclude protein accretion, modern exercise physiology proves recomposition is achievable by managing energy balance and training stimulus.
          </p>
          <p>
            To drive body recomposition:
          </p>
          <ul>
            <li>
              <strong>Implement a Mild Caloric Deficit (200 to 350 kcal/day):</strong> An overly aggressive deficit triggers skeletal muscle catabolism and hormonal fatigue. A modest deficit supplies adequate energy for muscle protein synthesis while mobilizing adipose lipids, as guided by our <Link href="/calculators/health/weight-loss-calculator">Weight Loss Calculator</Link>.
            </li>
            <li>
              <strong>Consume High Quality Protein (2.0 to 2.4 g/kg LBM):</strong> Elevated amino acid availability maintains positive intramuscular nitrogen balance and stimulates mTORC1 signaling. Target nutritional macros precisely via our <Link href="/calculators/health/macro-calculator">Macro Calculator</Link>.
            </li>
            <li>
              <strong>Execute Progressive Resistance Training:</strong> Apply progressive overload across compound multi-joint movements 3 to 5 times per week to create mechanical tension and micro-trauma necessary for myofibrillar hypertrophy.
            </li>
            <li>
              <strong>Benchmark Lean Mass Evolution:</strong> Re-evaluate your circumferences every 3 to 4 weeks. Measure your target progress toward optimal body proportions with our <Link href="/calculators/health/ideal-weight-calculator">Ideal Weight Calculator</Link> and calculate fractional changes with our <Link href="/calculators/math/percentage-calculator">Percentage Calculator</Link>.
            </li>
          </ul>

          <h2>Clinical Conclusions for Sustainable Body Composition</h2>
          <p>
            Tracking body fat percentage rather than raw bathroom scale weight provides true clarity on your metabolic fitness and body composition trajectory. By understanding the distinction between lean tissue retention and adipose loss, establishing evidence-based nutritional protocols, and measuring consistently under standardized conditions, you empower yourself to achieve lasting metabolic vitality and optimal physical conditioning.
          </p>
        </>
      }
    >
      <BodyFatCalculator />
    </CalcPage>
  );
}
