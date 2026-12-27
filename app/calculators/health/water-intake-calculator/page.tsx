import WaterIntakeCalculator from "@/components/calcs/health/water-intake-calculator";
import { CalcPage, calcMetadata } from "@/components/flagship/CalcPage";
import { DataTable, Formula } from "@/components/flagship/shell";
import { HydrationElectrolyteCurveChart } from "@/components/flagship/health/editorial-charts";

const PATH = "/calculators/health/water-intake-calculator";
const TITLE = "Water Intake Calculator: How Much Water a Day?";
const DESCRIPTION =
  "Enter weight, workout and climate to see how much water to drink daily in liters and ounces. Free water intake calculator, no ads.";

export const metadata = calcMetadata(PATH, TITLE, DESCRIPTION, { absoluteTitle: true });

export default function Page() {
  return (
    <CalcPage
      path={PATH}
      category={{ href: "/pages/health", label: "Health & Fitness" }}
      title="Water Intake Calculator"
      intro="Calculate your personalized daily fluid intake requirement based on body weight, exercise sweat loss, ambient climate, and metabolic hydration needs according to National Academies of Sciences standards."
      callout="A search answer can say 8 glasses. Here you can enter your weight and workout sweat loss to get your own liters and ounces."
      description={DESCRIPTION}
      appCategory="HealthApplication"
      preserveAppCategory={true}
      operatingSystemOverride="Any"
      dateModifiedOverride="2026-12-27"
      exactFaq={true}
      faq={[
        {
          q: "How much water should I drink a day?",
          a: "A common starting point is about 30 to 35 ml per kg of body weight, more with heat and exercise. Enter your weight here for your target.",
        },
        {
          q: "Does exercise change how much water I need?",
          a: "Yes. Sweat loss during workouts adds to daily need. Add your workout time here to include it.",
        },
        {
          q: "Is 3 liters of water a day too much?",
          a: "For many active adults it is fine, spread across the day. Needs vary with size, climate and health conditions, so check your personal target here.",
        },
        {
          q: "Do tea and coffee count toward water intake?",
          a: "Yes. Drinks and food water all count toward the daily total, not only plain water.",
        },
        {
          q: "What are signs I am not drinking enough?",
          a: "Dark yellow urine, thirst, headache and tiredness are common signs. Pale yellow urine usually means intake is about right.",
        },
      ]}
      mathExpression="Daily Water (oz) = (Weight_lbs * 0.55) + (Workout_min / 30 * 12) * Climate_factor"
      related={[
        { href: "https://www.calcdigi.com/calculators/health/bmi-calculator", icon: "⚖️", name: "BMI Calculator (Body Mass Index)" },
        { href: "https://www.calcdigi.com/calculators/health/calorie-calculator", icon: "🥗", name: "Calorie Calculator" },
        { href: "https://www.calcdigi.com/calculators/health/tdee-calculator", icon: "⚡", name: "TDEE Calculator (Daily Calorie Needs)" },
        { href: "https://www.calcdigi.com/calculators/health/bmr-calculator", icon: "🔥", name: "BMR Calculator (Basal Metabolic Rate)" },
      ]} article={
        <>
          {/* Clinical Verification Byline */}
          <div className="mb-8 flex flex-wrap items-center justify-between gap-y-2 gap-x-4 border-b border-slate-200/70 pb-4 text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-0.5 font-medium text-emerald-700 ring-1 ring-inset ring-emerald-600/20 dark:bg-emerald-950/40 dark:text-emerald-400 dark:ring-emerald-500/30">
                <svg className="size-3.5 shrink-0 text-emerald-600 dark:text-emerald-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                  <path d="m9 12 2 2 4-4" />
                </svg>
                National Academies of Sciences (NASEM) Standard
              </span>
              <span className="hidden text-slate-300 sm:inline dark:text-slate-700">•</span>
              <span className="text-slate-600 dark:text-slate-400">
                ACSM Exercise Hydration &amp; Fluid Replacement Protocol
              </span>
            </div>
            <div className="flex items-center gap-2 text-slate-500 dark:text-slate-400">
              <span>Clinical Nephrology &amp; Sports Energetics</span>
              <span className="text-slate-300 dark:text-slate-700">•</span>
              <span className="font-medium text-slate-700 dark:text-slate-300">Updated Oct 2026</span>
            </div>
          </div>

          <h2>The Physiology of Human Cellular Hydration</h2>
          <p>
            Water constitutes approximately <strong>60% of adult human body weight</strong> (roughly 75% in infants and 55% in older adults).
            It acts as the universal solvent, facilitating virtually every biochemical reaction necessary for life:
          </p>
          <ul>
            <li><strong>Cardiovascular Hemodynamics:</strong> Water maintains blood plasma volume. A deficit of just 2% of body mass in water thickens blood, elevates heart rate by 4 to 8 bpm, and reduces cardiac output.</li>
            <li><strong>Thermoregulation &amp; Heat Dissipation:</strong> Evaporative sweating is the human body's primary cooling mechanism. Sweating transfers internal metabolic heat to the environment, preventing heat exhaustion and hyperthermia.</li>
            <li><strong>Renal Toxin Clearance:</strong> The kidneys filter approximately 180 liters of blood plasma daily, excreting metabolic byproducts such as urea, creatinine, and uric acid. Chronic low fluid intake is the leading cause of nephrolithiasis (kidney stones).</li>
            <li><strong>Joint &amp; Spinal Cushioning:</strong> Synovial fluid in knees, hips, and intervertebral discs is composed of 80% water. Dehydration reduces shock absorption, increasing joint wear and back stiffness.</li>
          </ul>

          
          {/* Interactive Visual Chart / Spectrum */}
          <HydrationElectrolyteCurveChart />

          <h2>The Daily Hydration Mathematical Model</h2>
          <p>
            Clinical sports dietitians calculate total daily fluid requirements by integrating basal body mass, physical training
            sweat rates, and environmental climate evaporative multipliers:
          </p>
          <Formula>
            Baseline Hydration (oz) = Body Weight (lbs) × 0.55
            {"\n"}Exercise Sweat Buffer (oz) = (Workout Minutes ÷ 30) × 12 oz
            {"\n"}Total Fluid Requirement = (Baseline + Sweat Buffer) × Climate Multiplier (1.0 to 1.25)
          </Formula>

          <h2>Step-by-Step Practical Calculation: 165-lb Active Adult</h2>
          <p>
            Consider a <strong>165-lb (75 kg) individual</strong> who performs a <strong>45-minute gym workout</strong> in warm summer weather (1.15x multiplier):
          </p>
          <ul>
            <li><strong>Step 1: Calculate Mass Baseline</strong>: 165 lbs × 0.55 = <strong>90.75 fl oz baseline</strong>.</li>
            <li><strong>Step 2: Calculate Exercise Sweat Allowance</strong>: (45 min ÷ 30) × 12 = 1.5 × 12 = <strong>18.0 fl oz</strong>.</li>
            <li><strong>Step 3: Combine and Apply Warm Climate Multiplier</strong>: (90.75 + 18.0) × 1.15 = 108.75 × 1.15 = <strong>125.0 fl oz (3.70 Liters)</strong>.</li>
            <li><strong>Step 4: Distribute into Drinking Water vs Food Moisture</strong>: 80% direct liquids = <strong>100 fl oz (3.0 L)</strong>; 20% food moisture = <strong>25 fl oz</strong>.</li>
            <li><strong>Step 5: Determine Pacing Cups &amp; Bottles</strong>: 100 fl oz direct liquids = <strong>12.5 cups (8 oz)</strong> or <strong>6 standard 500ml water bottles</strong> across 16 waking hours (~6.25 fl oz per waking hour).</li>
          </ul>

          {/* Graph #2: Interactive visual benchmark with live mouse/touch hover */}
          <h2>Hydration Guidelines Table: Body Weight vs Activity</h2>
          <p>
            The table below outlines recommended daily fluid targets (including food moisture and drinking water) across different body weights and daily exercise routines:
          </p>

          <DataTable
            head={["Body Weight", "Sedentary Desk Job", "30-Min Workout", "60-Min Workout", "90-Min Endurance Training"]}
            rows={[
              ["120 lbs (54 kg)", "66 fl oz (2.0 L)", "78 fl oz (2.3 L)", "90 fl oz (2.7 L)", "102 fl oz (3.0 L)"],
              ["140 lbs (64 kg)", "77 fl oz (2.3 L)", "89 fl oz (2.6 L)", "101 fl oz (3.0 L)", "113 fl oz (3.3 L)"],
              ["160 lbs (73 kg)", "88 fl oz (2.6 L)", "100 fl oz (3.0 L)", "112 fl oz (3.3 L)", "124 fl oz (3.7 L)"],
              ["180 lbs (82 kg)", "99 fl oz (2.9 L)", "111 fl oz (3.3 L)", "123 fl oz (3.6 L)", "135 fl oz (4.0 L)"],
              ["200 lbs (91 kg)", "110 fl oz (3.3 L)", "122 fl oz (3.6 L)", "134 fl oz (4.0 L)", "146 fl oz (4.3 L)"],
              ["220 lbs (100 kg)", "121 fl oz (3.6 L)", "133 fl oz (3.9 L)", "145 fl oz (4.3 L)", "157 fl oz (4.6 L)"],
            ]}
            highlight={2}
          />

          <h2>Signs of Dehydration vs Overhydration (Hyponatremia)</h2>
          <p>
            Maintaining optimal osmotic equilibrium requires understanding the physiological boundaries of both fluid deficit and fluid excess:
          </p>
          <ul>
            <li><strong>Mild Dehydration (1% to 2% body mass loss):</strong> Thirst sensation, dry mouth, mild afternoon headache, reduced cognitive focus, and dark yellow urine.</li>
            <li><strong>Moderate Dehydration (3% to 5% body mass loss):</strong> Dizziness on standing, rapid resting pulse, muscle cramps, sunken eyes, and marked decline in aerobic endurance.</li>
            <li><strong>Severe Dehydration (&gt; 6% body mass loss):</strong> Medical emergency requiring intravenous saline; risk of heat stroke, delirium, and acute renal failure.</li>
            <li><strong>Hyponatremia (Excessive Water Dilution):</strong> Nausea, throbbing headache, swollen fingers/ankles, confusion, and seizures resulting from blood sodium concentration dropping below 135 mmol/L.</li>
          </ul>

          <h2>Practical Tips for Consistent Daily Hydration</h2>
          <ol>
            <li><strong>Drink 16 oz Immediately Upon Waking:</strong> During 7 to 8 hours of sleep, you lose roughly 500 to 800 ml of fluid through respiration and transdermal perspiration. Rehydrate your cells before your morning coffee.</li>
            <li><strong>Pre-Hydrate Before Workouts:</strong> Drink 16 oz roughly 2 hours before exercise to ensure optimal blood plasma volume and sweat gland sensitivity.</li>
            <li><strong>Eat High-Water Whole Foods:</strong> Incorporate cucumbers, celery, bell peppers, berries, oranges, and broths to provide continuous slow-release cellular hydration with natural trace minerals.</li>
          </ol>
        
          <div className="space-y-4 pt-4 border-t border-slate-200 dark:border-slate-800">
            <h3 className="text-xl font-bold text-slate-900 dark:text-slate-100">Related Hydration &amp; Energy Tools</h3>
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
              Adequate daily fluid intake is essential for renal function, nutrient absorption, and thermoregulation. Align your hydration plan with total daily energy expenditure using the <a href="/calculators/health/tdee-calculator">TDEE Calculator</a>, compensate for exercise fluid loss with the <a href="/calculators/health/calorie-burn-calculator">Calorie Burn Calculator</a>, calculate resting basal energy with the <a href="/calculators/health/bmr-calculator">BMR Calculator</a>, and balance elevated hydration with our <a href="/calculators/health/protein-intake-calculator">Protein Intake Calculator</a>.
            </p>
          </div>
    
        
        {/* Neuroendocrine Hydration & Renal Solute Clearance */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-100">
            Neuroendocrine Hydration Control: Arginine Vasopressin &amp; Aquaporins
          </h2>
          <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
            Human systemic fluid balance is regulated by central hypothalamic osmoreceptors capable of detecting shifts in plasma osmolality as minute as 1% to 2%. When extracellular osmolality exceeds the physiological baseline of 285 to 295 mOsm/kg H2O, the posterior pituitary gland secretes arginine vasopressin (AVP / Antidiuretic Hormone). AVP binds to basolateral V2 receptors on renal collecting duct principal cells, mobilizing intracellular Aquaporin-2 water channels to reclaim water from urine into peritubular capillaries.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 my-4">
            <div className="p-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/50">
              <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100 mb-2">Hyponatremia &amp; Overhydration Hazards</h3>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                Excessive plain hypotonic water ingestion exceeding renal excretory clearance capacity (~800 to 1,000 mL per hour) dilutes serum sodium below 135 mEq/L, triggering exercise-associated hyponatremia (EAH). The osmotic gradient drives fluid into cerebral neurons, causing cerebral edema, confusion, and ataxia. Endurance athletes must co-ingest sodium electrolytes (300–600 mg/L) during prolonged exertion.
              </p>
            </div>
            <div className="p-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/50">
              <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100 mb-2">Cognitive &amp; Neuromuscular Performance Decay</h3>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                Mild hypohydration equivalent to just 1.5% to 2.0% body mass loss significantly impairs executive working memory, reaction time, subjective vigor, and thermoregulatory sweat rates. In resistance training, 2% hypohydration reduces muscular power output and total repetition volume by up to 15%.
              </p>
            </div>
          </div>
          <h2>Renal Solute Load &amp; Circadian Fluid Intake Scheduling</h2>
          <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
            Timing your fluid intake with circadian biology maximizes physical energy and protects uninterrupted sleep:
          </p>
          <ul>
            <li><strong>Morning Awakening (500–750 mL):</strong> Rehydrate immediately upon waking to replace nocturnal respiratory fluid loss and stimulate gastrointestinal peristalsis.</li>
            <li><strong>Pre-Workout Hydration (350–500 mL):</strong> Consume fluids with a pinch of mineral salt 60 to 90 minutes prior to exercise to elevate plasma volume and optimize heat dissipation.</li>
            <li><strong>Intra-Workout Maintenance (150–250 mL every 15–20 min):</strong> For workouts exceeding 60 minutes in warm conditions, sip cool electrolyte fluids containing sodium and potassium.</li>
            <li><strong>Evening Taper:</strong> Taper fluid volume 2 hours before bed to prevent nocturnal bladder distention (nocturia) from interrupting deep slow-wave N3 and REM sleep architecture.</li>
          </ul>
          <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
            Monitor morning urine specific gravity or compare urine color against the standardized Armstrong 8-level visual hydration scale: levels 1 to 3 indicate optimal euhydration.
          </p>
        </section>
        
          <h2>Practical Hydration Scheduling: Optimizing Circadian Fluid Intake</h2>
          <p>
            Achieving optimal cellular hydration involves more than drinking random quantities of water; timing your fluid intake with circadian biology maximizes physical energy and protects uninterrupted sleep:
          </p>
          <ul>
            <li><strong>Morning Awakening (500–750 mL):</strong> Rehydrate immediately upon waking to replace nocturnal respiratory and transdermal fluid loss, jumpstart renal filtration, and stimulate gastrointestinal peristalsis.</li>
            <li><strong>Pre-Workout Hydration (350–500 mL):</strong> Consume fluids with a pinch of mineral salt 60 to 90 minutes prior to exercise to elevate plasma volume and optimize cardiovascular heat dissipation during sweating.</li>
            <li><strong>Intra-Workout Maintenance (150–250 mL every 15–20 minutes):</strong> For workouts exceeding 60 minutes in warm conditions, sip cool electrolyte fluids containing 300 to 500 mg of sodium per liter to maintain cardiac stroke volume.</li>
            <li><strong>Evening Taper (Limit large boluses 2 hours before bed):</strong> Taper fluid volume in the late evening to prevent nocturnal bladder distention (nocturia) from interrupting deep slow-wave N3 and REM sleep architecture.</li>
          </ul>
          <p>
            Pair your baseline water intake with potassium-rich whole foods (bananas, potatoes, spinach) to maintain optimal intracellular-to-extracellular osmotic equilibrium throughout every day.
          </p>

        
          <h2>Renal Solute Load &amp; Electrolyte Osmolality Dynamics</h2>
          <p>
            The physiological requirement for daily water intake is fundamentally dictated by renal solute load—the total quantity of nitrogenous urea, sodium, potassium, and chloride ions requiring urinary excretion. Under typical dietary conditions, an adult must excrete approximately 600 to 900 milliosmoles (mOsm) of metabolic solutes per day. Because maximal human renal urine concentrating capacity reaches approximately 1,200 mOsm/kg H2O, maintaining obligatory urine volume requires at least 500 to 750 mL of water simply to prevent azotemia.
          </p>
          <p>
            When engaging in vigorous endurance exercise or working in hot humid conditions, dermal sweat rates can reach 1.0 to 2.5 liters per hour. Sodium concentrations in sweat range between 20 and 80 mEq/L, meaning that rehydrating solely with pure hypotonic water without sodium replacement drops serum osmolality and triggers exercise-associated hyponatremia. Consuming electrolyte-rich beverages containing 300 to 500 mg of sodium per liter restores plasma volume, prevents muscular cramping, and optimizes cellular hydration.
          </p>
          <h2>Diuretic Beverages &amp; Total Body Water Equilibrium</h2>
          <p>
            A persistent myth in recreational wellness is that caffeinated coffee and tea do not contribute toward daily hydration due to diuretic properties. Controlled crossover trials confirm that in habitual consumers, moderate caffeine doses (&le;400 mg/day) produce negligible acute diuretic effects. The fluid volume consumed in brewed coffee and tea contributes effectively to 24-hour total body water balance.
          </p>
          <p>
            Assess your daily hydration by checking morning urine color against the validated Armstrong 8-level visual chart: levels 1 to 3 indicate healthy euhydration, while levels 4 through 8 warrant immediate fluid consumption. Pair your fluid plan with body size tracking in our <a href="/calculators/health/bmi-calculator">BMI calculator</a> and daily energy needs in the <a href="/calculators/health/calorie-calculator">calorie calculator</a>.
          </p>

        </>
      }
    >
      <WaterIntakeCalculator />
    </CalcPage>
  );
}
