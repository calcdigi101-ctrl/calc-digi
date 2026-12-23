import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const REPO = process.cwd();

const PART_A_HUBS = [
  {
    route: "/pages/baby",
    file: "app/pages/baby/page.tsx",
    title: "Baby Calculators: Feeding, Due Date, Weight | CalcDigi",
    description:
      "Pick your baby's age and weight to get feeding amounts, due date and growth percentile in seconds. 8 free baby calculators, no ads, no sign up.",
    quickPickerHeading: "What do you need right now?",
    requiredLinks: [
      "/calculators/baby/baby-feeding-calculator",
      "/calculators/baby/due-date-calculator",
      "/calculators/baby/baby-weight-percentile-calculator",
      "/calculators/baby/baby-sleep-calculator",
    ],
    requiredFaqs: [
      "How much milk should a newborn drink per day?",
      "How is a due date calculated?",
      "What percentile should my baby be?",
    ],
  },
  {
    route: "/pages/datetime",
    file: "app/pages/datetime/page.tsx",
    title: "Date Calculators: Age, Days Between, Time Zones | CalcDigi",
    description:
      "Enter your exact dates to get age, days between, workdays and time zone conversions instantly. 14 free date and time calculators, no ads, no sign up.",
    quickPickerHeading: "What do you need right now?",
    requiredLinks: [
      "/calculators/datetime/age-calculator",
      "/calculators/datetime/date-difference-calculator",
      "/calculators/datetime/time-zone-converter",
      "/calculators/datetime/workdays-calculator",
    ],
    requiredFaqs: [
      "How many days are there between two dates?",
      "How old am I in days?",
      "Does the time zone converter handle daylight saving?",
    ],
  },
];

const CALC_ROUTES = [
  {
    route: "/calculators/business/sales-tax-calculator",
    file: "app/calculators/business/sales-tax-calculator/page.tsx",
    title: "Sales Tax Calculator: Add or Reverse Tax by State | CalcDigi",
    description:
      "Enter price and state rate to add sales tax, or work backwards from the total you paid. Instant breakdown for every US state, free with no ads.",
    appCategory: "FinanceApplication",
    callout:
      "A search answer can quote a rate. Here you can reverse the tax from a receipt total, apply a discount before tax, and copy the full breakdown.",
    requiredFaqs: [
      "How do I reverse sales tax from a total?",
      "Is tax charged before or after a discount?",
      "What is the sales tax rate in my state?",
    ],
    requiredLinks: ["/calculators/finance/salary-calculator", "/calculators/business/discount-calculator"],
  },
  {
    route: "/calculators/baby/baby-feeding-calculator",
    file: "app/calculators/baby/baby-feeding-calculator/page.tsx",
    title: "Baby Feeding Calculator: Oz by Age and Weight | CalcDigi",
    description:
      "Enter age and weight to get daily milk ounces and a feeding schedule for your newborn. Based on AAP guidance, free with no ads and no sign up.",
    appCategory: "HealthApplication",
    requiredFaqs: [
      "How many ounces should a 1 month old eat?",
      "How often should a newborn feed?",
      "Does formula amount differ from breast milk?",
    ],
    requiredLinks: [
      "/pages/baby",
      "/calculators/baby/due-date-calculator",
      "/calculators/baby/baby-weight-percentile-calculator",
    ],
  },
  {
    route: "/calculators/finance/salary-calculator",
    file: "app/calculators/finance/salary-calculator/page.tsx",
    title: "Salary Calculator: Hourly, Monthly and Yearly Pay | CalcDigi",
    description:
      "Convert salary between hourly, weekly, monthly and yearly, and see gross to net pay with tax. Instant breakdown, free with no ads and no sign up.",
    appCategory: "FinanceApplication",
    callout:
      "A search answer can quote an average. Here you can switch hourly to monthly to yearly and see your own gross to net breakdown.",
    requiredFaqs: [
      "How do I convert hourly pay to yearly salary?",
      "What is gross to net pay?",
      "How much is $25 an hour per month?",
    ],
    requiredLinks: ["/calculators/finance/hourly-to-salary-calculator", "/calculators/finance/tax-calculator"],
  },
  {
    route: "/calculators/entertainment/video-game-hours-calculator",
    file: "app/calculators/entertainment/video-game-hours-calculator/page.tsx",
    title: "Video Game Hours Calculator: How Long to Beat Your Backlog?",
    description:
      "Enter your backlog hours and daily play time to see the exact date you finish, by play style. Free, no ads, with cost per hour of play.",
    appCategory: "GameApplication",
    callout:
      "A search answer can quote an average game length. Here you can stack your whole backlog, set your hours per day, and get your finish date.",
    requiredFaqs: [
      "How long will my game backlog take to finish?",
      "How many hours a day do I need to finish in 3 months?",
      "What is my cost per hour of play?",
    ],
    requiredLinks: ["/calculators/education/study-hours-calculator", "/calculators/math/percentage-calculator"],
  },
  {
    route: "/calculators/geography/latitude-longitude-calculator",
    file: "app/calculators/geography/latitude-longitude-calculator/page.tsx",
    title: "Latitude Longitude Calculator: Decimal to DMS, Free",
    description:
      "Paste your coordinates to convert decimal degrees to DMS and back, and find the exact opposite point on Earth. Free, no ads, instant result.",
    appCategory: "UtilitiesApplication",
    callout:
      "A search answer can explain the format. Here you can paste your exact coordinates, flip between decimal and DMS, and copy the result.",
    requiredFaqs: [
      "How do I convert decimal degrees to DMS?",
      "What is the antipode of my location?",
      "How precise are 6 decimal places?",
    ],
    requiredLinks: ["/calculators/geography/distance-between-cities-calculator", "/calculators/datetime/time-zone-converter"],
  },
  {
    route: "/calculators/education/college-cost-calculator",
    file: "app/calculators/education/college-cost-calculator/page.tsx",
    title: "College Cost Calculator: 4 Year Net Price After Aid",
    description:
      "Enter tuition, housing and aid to see your real 4 year net price, not the sticker price. Free college cost calculator, no ads, no sign up.",
    appCategory: "FinanceApplication",
    callout:
      "A search answer can quote average tuition. Here you can enter your college costs and scholarships to see what you will actually pay over 4 years.",
    requiredFaqs: [
      "How much will college really cost me over 4 years?",
      "What is net price versus sticker price?",
      "How much should I save each month for college?",
    ],
    requiredLinks: ["/calculators/education/student-loan-calculator", "/calculators/finance/savings-calculator"],
  },
  {
    route: "/calculators/education/study-hours-calculator",
    file: "app/calculators/education/study-hours-calculator/page.tsx",
    title: "Study Hours Calculator: How Much for 15 Credits?",
    description:
      "Enter your credits and subjects to get weekly study hours by the Carnegie rule, STEM included. Free study hours calculator, no ads, no sign up.",
    appCategory: "EducationalApplication",
    callout:
      "A search answer can quote the 2 to 1 rule. Here you can enter your exact credits and subject mix to get a weekly plan that fits your timetable.",
    requiredFaqs: [
      "How many hours should I study for 15 credits?",
      "Do STEM subjects need more study time?",
      "How do I fit study hours into a busy week?",
    ],
    requiredLinks: ["/calculators/education/gpa-calculator", "/calculators/education/college-cost-calculator"],
  },
  {
    route: "/calculators/science/molarity-calculator",
    file: "app/calculators/science/molarity-calculator/page.tsx",
    title: "Molarity Calculator: M1V1 = M2V2 Dilution, Free",
    description:
      "Enter concentration and volume to get molarity, grams to weigh, and dilution volumes step by step. Free molarity calculator, no ads, no sign up.",
    appCategory: "EducationalApplication",
    callout:
      "A search answer can state the formula. Here you can enter your stock concentration and target volume to get the exact millilitres to pipette.",
    requiredFaqs: [
      "How do I make a 0.5 M solution in 250 mL?",
      "How does M1V1 = M2V2 dilution work?",
      "How many grams do I weigh for my solution?",
    ],
    requiredLinks: ["/calculators/math/percentage-calculator", "/calculators/math/average-calculator"],
  },
  {
    route: "/calculators/health/sleep-calculator",
    file: "app/calculators/health/sleep-calculator/page.tsx",
    title: "Sleep Calculator: Best Bedtime by 90 Minute Cycles",
    description:
      "Enter your wake up time to get bedtimes by 90 minute sleep cycles, so you wake clear, not groggy. Free sleep calculator, no ads, no sign up.",
    appCategory: "HealthApplication",
    callout:
      "A search answer can say sleep 8 hours. Here you can enter your exact wake up time and get bedtimes that end a full cycle.",
    requiredFaqs: [
      "What time should I sleep if I wake at 7 AM?",
      "Why do I feel groggy after 8 hours of sleep?",
      "How many sleep cycles do I need?",
    ],
    requiredLinks: ["/calculators/health/calorie-calculator", "/calculators/health/bmi-calculator"],
  },
  {
    route: "/calculators/health/calorie-calculator",
    file: "app/calculators/health/calorie-calculator/page.tsx",
    title: "Calorie Calculator: How Many Calories a Day? Free",
    description:
      "Enter age, weight and activity to get calories to maintain, lose or gain, with a clear daily target. Free calorie calculator, no ads, no sign up.",
    appCategory: "HealthApplication",
    callout:
      "A search answer can quote 2,000 calories. Here you can enter your body and activity to get your own maintenance and fat loss target.",
    requiredFaqs: [
      "How many calories should I eat to lose weight?",
      "How fast will I lose weight on a 500 calorie deficit?",
      "What is the difference between BMR and TDEE?",
    ],
    requiredLinks: ["/calculators/health/tdee-calculator", "/calculators/health/macro-calculator"],
  },
  {
    route: "/calculators/health/tdee-calculator",
    file: "app/calculators/health/tdee-calculator/page.tsx",
    title: "TDEE Calculator: Calories You Burn Each Day, Free",
    description:
      "Enter age, weight, height and activity to get calories you burn daily, plus fat loss and muscle gain targets. Free TDEE calculator, no ads.",
    appCategory: "HealthApplication",
    callout:
      "A search answer can quote an average burn. Here you can enter your activity level to see maintenance, deficit and surplus numbers for your body.",
    requiredFaqs: [
      "What is my TDEE if I exercise 3 times a week?",
      "How many calories do I burn while sleeping?",
      "Should I eat at TDEE to maintain weight?",
    ],
    requiredLinks: ["/calculators/health/calorie-calculator", "/calculators/health/protein-intake-calculator"],
  },
  {
    route: "/calculators/finance/loan-calculator",
    file: "app/calculators/finance/loan-calculator/page.tsx",
    title: "Loan Calculator: Monthly Payment and Total Interest",
    description:
      "Enter amount, rate and term to see monthly payment, total interest and payoff date, extra payments included. Free loan calculator, no ads.",
    appCategory: "FinanceApplication",
    callout:
      "A search answer can quote a sample payment. Here you can enter your rate and extra monthly payment to see how much interest you actually save.",
    requiredFaqs: [
      "What is the monthly payment on a $20,000 loan?",
      "How much interest will I pay in total?",
      "How much does an extra $100 a month save?",
    ],
    requiredLinks: ["/calculators/finance/mortgage-calculator", "/calculators/finance/compound-interest-calculator"],
  },
];

test("AEO Pack + Batch 2 (2026-12-23): all 15 unique routes match exact metadata, FAQs, schema, links, and redirect specs", () => {
  // 1. Homepage (/) checks
  const landing = fs.readFileSync(path.join(REPO, "public/landing.html"), "utf8");
  const homeTitle = "Free Online Calculators: 325 Tools, No Ads | CalcDigi";
  const homeDesc =
    "325 free calculators for health, finance, math and everyday numbers. Enter your numbers, get an instant worked answer. No ads and no sign up.";
  assert.ok(landing.includes(`<title>${homeTitle}</title>`));
  assert.ok(landing.includes(`content="${homeDesc}"`));
  assert.ok(landing.includes('"@type": "CollectionPage"'));
  assert.ok(landing.includes('"@type": "BreadcrumbList"'));
  assert.ok(landing.includes('"@type": "FAQPage"'));
  assert.ok(landing.includes("Are CalcDigi calculators really free?"));
  assert.ok(landing.includes("Yes. All 325 calculators are free, with no ads and no sign up."));
  assert.ok(landing.includes("Do my numbers get saved?"));
  assert.ok(landing.includes("No. Calculations run in your browser and your inputs are not stored."));
  assert.equal((landing.match(/class="faq-item/g) || []).length, 2, "Homepage should have exact 2 visible FAQs");
  assert.ok(!landing.includes("330+"), "Homepage must stay at 325 tools, never 330+");

  // 2. Category Hubs (/pages/baby, /pages/datetime)
  for (const hub of PART_A_HUBS) {
    const src = fs.readFileSync(path.join(REPO, hub.file), "utf8");
    assert.ok(hub.title.length <= 60, `${hub.route} title length ${hub.title.length} exceeds 60`);
    assert.ok(hub.description.length <= 155, `${hub.route} description length ${hub.description.length} exceeds 155`);
    assert.ok(!/[—–]/.test(hub.title + hub.description), `${hub.route} contains em/en dash`);
    assert.ok(src.includes(hub.title), `${hub.route} missing exact title`);
    assert.ok(src.includes(hub.description), `${hub.route} missing exact description`);
    assert.ok(src.includes(hub.quickPickerHeading), `${hub.route} missing Quick Picker`);
    for (const link of hub.requiredLinks) assert.ok(src.includes(link), `${hub.route} missing link ${link}`);
    for (const q of hub.requiredFaqs) assert.ok(src.includes(q), `${hub.route} missing FAQ ${q}`);
  }

  // 3. Calculator pages (12 unique routes)
  for (const item of CALC_ROUTES) {
    const src = fs.readFileSync(path.join(REPO, item.file), "utf8");
    assert.ok(item.title.length <= 60, `${item.route} title length ${item.title.length} exceeds 60`);
    assert.ok(item.description.length <= 155, `${item.route} description length ${item.description.length} exceeds 155`);
    assert.ok(!/[—–]/.test(item.title + item.description + (item.callout || "")), `${item.route} contains em/en dash`);
    assert.ok(src.includes(item.title), `${item.route} missing exact title`);
    assert.ok(src.includes(item.description), `${item.route} missing exact description`);
    assert.ok(src.includes("calcMetadata("), `${item.route} should use calcMetadata for OG/Twitter + canonical parity`);
    assert.ok(src.includes("exactFaq={true}") || src.includes("exactFaq={ true }"), `${item.route} must enable exactFaq={true}`);
    assert.ok(src.includes(`appCategory="${item.appCategory}"`), `${item.route} missing appCategory ${item.appCategory}`);
    assert.ok(!src.includes("application/ld+json"), `${item.route} must not inject duplicate manual JSON-LD`);
    if (item.callout) assert.ok(src.includes(item.callout), `${item.route} missing 1-line callout`);
    for (const q of item.requiredFaqs) {
      assert.ok(src.includes(q), `${item.route} missing exact FAQ question: ${q}`);
      assert.ok(!/[—–]/.test(q), `${item.route} FAQ question contains em/en dash`);
    }
    for (const link of item.requiredLinks) {
      assert.ok(src.includes(link), `${item.route} missing internal link ${link}`);
    }
  }

  // 4. 308 redirect for legacy /calculators/sales-tax-calculator
  const nextConfig = fs.readFileSync(path.join(REPO, "next.config.ts"), "utf8");
  assert.match(
    nextConfig,
    /\{\s*source:\s*"\/calculators\/sales-tax-calculator",\s*destination:\s*"\/calculators\/business\/sales-tax-calculator",\s*permanent:\s*true\s*\}/
  );

  // 5. lastmod.json synced to 2026-12-23
  const lastmod = JSON.parse(fs.readFileSync(path.join(REPO, "lib/lastmod.json"), "utf8")) as Record<string, string>;
  for (const r of ["/", ...PART_A_HUBS.map((h) => h.route), ...CALC_ROUTES.map((c) => c.route)]) {
    assert.equal(lastmod[r], "2026-12-23", `lastmod.json should list 2026-12-23 for ${r}`);
  }
});
