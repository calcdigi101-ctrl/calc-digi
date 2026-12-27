import type { Metadata } from "next";
import { Suspense } from "react";
import { MacroCalculator } from "@/components/flagship/health/MacroCalculator";
import { calcMetadata } from "@/components/flagship/CalcPage";
import { CalculatorPage, DataTable, Editorial, Faq, Formula, JsonLd, RelatedLinks } from "@/components/flagship/shell";
import { MacroFuelPartitioningChart } from "@/components/flagship/health/editorial-charts/MacroFuelPartitioningChart";
import { SITE_URL } from "@/lib/site";

const PATH = "/calculators/health/macro-calculator";
const TITLE = "Macro Calculator: Protein, Carbs and Fat in Grams";
const DESCRIPTION =
  "Enter your calories and goal to split protein, carbs and fat into daily grams for fat loss, muscle gain or keto. Free, no ads.";

export const metadata: Metadata = calcMetadata(PATH, TITLE, DESCRIPTION, { absoluteTitle: true });

const FAQ_ITEMS = [
  {
    q: "How many grams of protein, carbs and fat should I eat?",
    a: "It depends on calories and goal. At 2,000 calories with a 30/40/30 split, that is about 150 g protein, 200 g carbs and 67 g fat. Enter yours here.",
  },
  {
    q: "What macro split is best for fat loss?",
    a: "Higher protein helps protect muscle in a deficit. Many people start near 35 to 40% protein, then adjust carbs and fat to preference.",
  },
  {
    q: "How do keto macros differ?",
    a: "Keto keeps carbs very low, often under 50 g a day, with fat making up most calories. Pick the keto option here to see your grams.",
  },
  {
    q: "Do macros matter if calories are right?",
    a: "Calories decide weight change, macros decide what that change is made of. Enough protein protects muscle while you lose fat.",
  },
  {
    q: "How do I split macros for muscle gain?",
    a: "A small calorie surplus with protein near 1.6 to 2.2 g/kg works for most people. Set your goal here to get the grams.",
  },
];

const MACRO_ENERGY_ROWS = [
  ["Protein", "4 kcal / gram", "10% – 35%", "Tissue repair, enzyme synthesis, muscle preservation & high TEF satiety."],
  ["Carbohydrates", "4 kcal / gram", "45% – 65%", "Primary glycogen fuel for brain, central nervous system, and anaerobic exercise."],
  ["Dietary Fats", "9 kcal / gram", "20% – 35%", "Steroid hormone synthesis (testosterone, estrogen), cell membrane integrity & fat-soluble vitamin absorption."],
  ["Dietary Fiber", "1.5 – 2 kcal / gram", "25 – 38 g / day", "Microbiome gut health, blood glucose regulation & LDL cholesterol clearance."],
];

const DIET_SPLITS = [
  ["Balanced (Standard)", "30% Protein", "40% Carbohydrates", "30% Fats", "Best for overall wellness, endurance sports, and general population maintenance."],
  ["High Protein (Bodybuilding)", "40% Protein", "35% Carbohydrates", "25% Fats", "Ideal for aggressive cutting, muscle hypertrophy, and powerlifting."],
  ["Low Carb (Athletic)", "35% Protein", "20% Carbohydrates", "45% Fats", "Favorable for insulin sensitivity improvement and metabolic flexibility."],
  ["Ketogenic (Keto)", "25% Protein", "5% Carbohydrates", "70% Fats", "Produces nutritional ketosis with hepatic ketone body generation."],
];

const RELATED = [
  { href: "https://www.calcdigi.com/calculators/health/calorie-calculator", icon: "🥗", name: "Calorie Needs Calculator" },
  { href: "https://www.calcdigi.com/calculators/health/body-fat-calculator", icon: "📊", name: "Body Fat Percentage Calculator" },
  { href: "https://www.calcdigi.com/calculators/health/bmi-calculator", icon: "⚖️", name: "BMI Calculator (Body Mass Index)" },
  { href: "https://www.calcdigi.com/calculators/health/tdee-calculator", icon: "⚡", name: "TDEE Calculator (Daily Calorie Needs)" },
];

export default function Page() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
                { "@type": "ListItem", position: 2, name: "Health Calculators", item: `${SITE_URL}/pages/health` },
                { "@type": "ListItem", position: 3, name: "Macro Calculator", item: `${SITE_URL}${PATH}` },
              ],
            },
            {
              "@type": "WebApplication",
              name: "Macro Calculator",
              url: `${SITE_URL}${PATH}`,
              description: DESCRIPTION,
              applicationCategory: "HealthApplication",
              operatingSystem: "Any",
              browserRequirements: "Requires JavaScript",
              isPartOf: { "@type": "WebSite", name: "CalcDigi", url: `${SITE_URL}/` },
              offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
            },
            {
              "@type": "FAQPage",
              mainEntity: FAQ_ITEMS.map((f) => ({
                "@type": "Question",
                name: f.q,
                acceptedAnswer: { "@type": "Answer", text: f.a },
              })),
            },
          ],
        }}
      />

      <CalculatorPage
        crumbs={[
          { href: "/", label: "Home" },
          { href: "/pages/health", label: "Health" },
          { label: "Macro Calculator" },
        ]}
        title="Macro Calculator"
        intro="Calculate your optimal daily macronutrients (protein, carbohydrates, and fats) in grams and calories based on your body metrics and fitness goals. Includes flexible diet presets, visual donut charts, and per-meal distributions."
        callout="A search answer can quote a 40/30/30 split. Here you can set your calories and goal and get gram targets you can actually follow."
      >
        <Suspense fallback={<div className="h-96 rounded-2xl bg-slate-100 dark:bg-slate-800 animate-pulse" />}>
          <MacroCalculator />
        </Suspense>

        <section className="mt-8 rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <span>⚡</span> Related Calculators
            </h2>
            <span className="text-xs font-medium text-slate-500 dark:text-slate-400">Recommended for you</span>
          </div>
          <RelatedLinks
            links={[
              { href: "https://www.calcdigi.com/calculators/health/calorie-calculator", icon: "🥗", name: "Daily Calorie Calculator" },
              { href: "https://www.calcdigi.com/calculators/health/tdee-calculator", icon: "⚡", name: "TDEE Calculator (Daily Calorie Needs)" },
              { href: "https://www.calcdigi.com/calculators/health/bmr-calculator", icon: "🔥", name: "BMR Calculator (Basal Metabolic Rate)" },
              { href: "https://www.calcdigi.com/calculators/health/protein-intake-calculator", icon: "🥩", name: "Protein Intake Calculator" },
            ]}
          />
        </section>

        <Editorial>
          {/* AI Overview Direct Answer Box (GEO Optimized) */}
          <div className="not-prose my-6 rounded-2xl border border-emerald-200 dark:border-emerald-800/80 bg-gradient-to-br from-emerald-50/70 via-white to-emerald-50/30 dark:from-emerald-950/30 dark:via-slate-900 dark:to-emerald-950/20 p-5 sm:p-6 text-slate-800 dark:text-slate-200">
            <div className="flex items-center gap-2 text-xs font-bold text-emerald-700 dark:text-emerald-400 uppercase tracking-wider mb-2">
              <span>⚡ Quick Answer · What Are Macronutrients?</span>
            </div>
            <p className="text-sm leading-relaxed mb-3">
              <strong>Macronutrients</strong> are the three primary nutritional compounds your body requires in large daily quantities to sustain life and fuel exercise: <strong>Protein</strong> (4 cal/g), <strong>Carbohydrates</strong> (4 cal/g), and <strong>Fats</strong> (9 cal/g). While total energy intake computed with our <a href="/calculators/health/calorie-calculator">calorie calculator</a> determines whether you gain, lose, or maintain weight, your macronutrient ratio determines whether that change is lean muscle or body fat. Explore our dedicated <a href="/calculators/health/protein-intake-calculator">daily protein intake calculator</a> for optimal muscle protein synthesis or the <a href="/calculators/health/intermittent-fasting-calculator">Intermittent Fasting Calculator</a> for scheduled nutrient timing.
            </p>
            <div className="grid sm:grid-cols-3 gap-3 text-xs pt-2 border-t border-emerald-100 dark:border-emerald-900/50">
              <div>
                <span className="font-semibold text-slate-900 dark:text-white">Protein:</span>{" "}
                <span className="text-emerald-700 dark:text-emerald-400 font-bold">0.8 – 1.0 g/lb</span> (Muscle repair)
              </div>
              <div>
                <span className="font-semibold text-slate-900 dark:text-white">Carbs:</span>{" "}
                <span className="text-blue-700 dark:text-blue-400 font-bold">1.0 – 2.5 g/lb</span> (Glycogen fuel)
              </div>
              <div>
                <span className="font-semibold text-slate-900 dark:text-white">Fats:</span>{" "}
                <span className="text-amber-700 dark:text-amber-400 font-bold">0.3 – 0.4 g/lb</span> (Hormones)
              </div>
            </div>
          </div>

          <h2>Macronutrient Energy Density & Clinical Guidelines</h2>
          <p>
            The US Dietary Guidelines establish Acceptable Macronutrient Distribution Ranges (AMDR) to ensure nutritional adequacy and mitigate chronic cardiometabolic conditions:
          </p>
          <DataTable
            head={["Macronutrient", "Energy Value", "Recommended Range (AMDR)", "Primary Biological Function"]}
            rows={MACRO_ENERGY_ROWS}
          />

          <div className="not-prose my-8">
            <MacroFuelPartitioningChart />
          </div>

          <h2>How Macro Grams Are Calculated</h2>
          <p>
            To convert your daily calorie intake into precise macro targets in grams, multiply your total daily calories by each nutrient's percentage split, then divide by the energy density per gram:
          </p>

          <Formula>
            Protein (g) = [Daily Calories × Protein %] ÷ 4 kcal/g
          </Formula>
          <Formula>
            Carbohydrates (g) = [Daily Calories × Carb %] ÷ 4 kcal/g
          </Formula>
          <Formula>
            Dietary Fat (g) = [Daily Calories × Fat %] ÷ 9 kcal/g
          </Formula>

          <h2>Comparing Popular Macro Ratios & Diets</h2>
          <p>
            Different macronutrient combinations cater to distinct training adaptations, metabolic preferences, and lifestyle needs:
          </p>
          <DataTable
            head={["Diet Protocol", "Protein", "Carbs", "Fats", "Best Suited For"]}
            rows={DIET_SPLITS}
          />

          

          <h2>Three Pillars for Successful Macro Tracking</h2>
          <ol>
            <li>
              <strong>Prioritize Protein First:</strong> Ensure you hit your protein target daily. Protein has the highest thermic effect of food (TEF), burning 20–30% of its ingested calories during digestion.
            </li>
            <li>
              <strong>Adjust Carbs and Fats Based on Activity:</strong> On intense training days, higher carbohydrates restock muscle glycogen; on rest days, dietary fats provide sustained cellular energy.
            </li>
            <li>
              <strong>Track with a Digital Food Scale:</strong> Measuring food in grams or ounces with a kitchen scale provides 30–50% greater accuracy than measuring cups or eyeball estimation.
            </li>
          </ol>

          
        {/* Protein Leverage Hypothesis & Micronutrient Synergy */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-100">
            The Protein Leverage Hypothesis &amp; Micronutrient Synergy
          </h2>
          <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
            Macronutrient partitioning exerts profound influence over appetite regulation, metabolic rate, and body composition. The landmark Protein Leverage Hypothesis posits that the human appetite mechanism prioritizes absolute daily protein intake above all other energy substrates:
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 my-4">
            <div className="p-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/50">
              <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100 mb-2">Satiety Signaling &amp; PYY / GLP-1</h3>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                Dietary protein stimulates the enteric secretion of peptide YY (PYY) and glucagon-like peptide-1 (GLP-1) while suppressing the orexigenic hunger hormone ghrelin. Diets low in protein lead to compensatory overconsumption of fats and carbohydrates to satisfy amino acid requirements.
              </p>
            </div>
            <div className="p-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/50">
              <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100 mb-2">Essential Fatty Acid &amp; Fiber Floor</h3>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                Regardless of diet model, dietary fat should never drop below 0.3 g/lb (0.65 g/kg) to protect endocrine hormone synthesis and lipid-soluble vitamin (A, D, E, K) absorption. Concurrently, maintain a minimum of 14 grams of dietary fiber per 1,000 consumed calories to support short-chain fatty acid gut fermentation.
              </p>
            </div>
          </div>
          <h2>Practical Meal Prep &amp; Food Scale Measurement</h2>
          <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
            Measuring food in grams with a digital kitchen scale provides 30% to 50% greater accuracy than measuring cups or spoons. Tailor carbohydrate intake around intensive training bouts to maximize muscle glycogen resynthesis and cellular nutrient partitioning.
          </p>
        </section>

          
          <h2>Practical Meal Prep &amp; Macro Tracking Guidelines</h2>
          <p>
            Execute your macronutrient targets consistently with these proven dietary tracking strategies:
          </p>
          <ul>
            <li><strong>Weigh Food Raw with a Digital Kitchen Scale:</strong> Measuring food in grams or ounces provides 30% to 50% greater accuracy than measuring cups, spoons, or eyeball estimation.</li>
            <li><strong>Batch Cook Lean Protein Sources:</strong> Prepare chicken breast, lean ground beef, tofu, or hard-boiled eggs in advance to ensure high-protein options are always accessible.</li>
            <li><strong>Prioritize High-Volume Vegetables:</strong> Fill your plate with leafy greens, broccoli, zucchini, and peppers to add volume, micronutrients, and dietary fiber without exceeding carbohydrate targets.</li>
            <li><strong>Account for Cooking Oils &amp; Condiments:</strong> A single tablespoon of cooking oil adds 120 calories and 14 grams of fat. Measure cooking oils and salad dressings precisely to avoid unintentional calorie surplus.</li>
          </ul>
          <p>
            Stay consistent with your daily macronutrient targets, and adjust total calories based on real-world body composition progress every 2 to 3 weeks.
          </p>


          
          <h2>Glycogen Supercompensation &amp; Lean Tissue Hydration</h2>
          <p>
            Intramuscular glycogen storage capacity averages approximately 400 to 600 grams in trained adults. Each gram of stored glycogen binds approximately 3 to 4 grams of intracellular water, providing muscles with fullness, mechanical tension, and cellular hydration.
          </p>
          <p>
            Tailoring carbohydrate intake to training demands ensures that active muscles maintain optimal glycogen stores during resistance training while preventing unnecessary spillover into de novo lipogenesis.
          </p>


          <Faq items={FAQ_ITEMS} />
        </Editorial>
      </CalculatorPage>
    </>
  );
}
