import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const REPO = process.cwd();

const BATCH3_ROUTES = [
  {
    route: "/calculators/health/body-fat-calculator",
    file: "app/calculators/health/body-fat-calculator/page.tsx",
    title: "Body Fat Calculator: Navy Method, Free and No Ads",
    description:
      "Enter neck, waist and height to get your body fat percentage, fat mass and lean mass by the Navy tape method. Free, no ads, no sign up.",
    appCategory: "HealthApplication",
    callout:
      "A search answer can quote a healthy range. Here you can enter your own tape measurements and see your percentage, fat mass and lean mass.",
    requiredFaqs: [
      "What is a healthy body fat percentage?",
      "How accurate is the Navy body fat method?",
      "How much fat mass do I carry?",
      "Does body fat percentage change with age?",
      "How often should I measure body fat?",
    ],
    requiredLinks: ["/calculators/health/bmi-calculator", "/calculators/health/lean-body-mass-calculator"],
  },
  {
    route: "/calculators/health/bmr-calculator",
    file: "app/calculators/health/bmr-calculator/page.tsx",
    title: "BMR Calculator: Calories You Burn at Rest, Free",
    description:
      "Enter age, weight and height to get calories you burn at rest, plus your daily maintenance target. Free BMR calculator, no ads.",
    appCategory: "HealthApplication",
    callout:
      "A search answer can quote 1,600 calories. Here you can enter your body details and get your own resting burn and maintenance target.",
    requiredFaqs: [
      "What is a normal BMR?",
      "Is BMR the calories I should eat?",
      "Which BMR formula is most accurate?",
      "Does BMR fall with age?",
      "Can I raise my BMR?",
    ],
    requiredLinks: ["/calculators/health/tdee-calculator", "/calculators/health/calorie-calculator"],
  },
  {
    route: "/calculators/health/macro-calculator",
    file: "app/calculators/health/macro-calculator/page.tsx",
    title: "Macro Calculator: Protein, Carbs and Fat in Grams",
    description:
      "Enter your calories and goal to split protein, carbs and fat into daily grams for fat loss, muscle gain or keto. Free, no ads.",
    appCategory: "HealthApplication",
    callout:
      "A search answer can quote a 40/30/30 split. Here you can set your calories and goal and get gram targets you can actually follow.",
    requiredFaqs: [
      "How many grams of protein, carbs and fat should I eat?",
      "What macro split is best for fat loss?",
      "How do keto macros differ?",
      "Do macros matter if calories are right?",
      "How do I split macros for muscle gain?",
    ],
    requiredLinks: ["/calculators/health/protein-intake-calculator", "/calculators/health/calorie-calculator"],
    customJsonLd: true,
  },
  {
    route: "/calculators/health/water-intake-calculator",
    file: "app/calculators/health/water-intake-calculator/page.tsx",
    title: "Water Intake Calculator: How Much Water a Day?",
    description:
      "Enter weight, workout and climate to see how much water to drink daily in liters and ounces. Free water intake calculator, no ads.",
    appCategory: "HealthApplication",
    callout:
      "A search answer can say 8 glasses. Here you can enter your weight and workout sweat loss to get your own liters and ounces.",
    requiredFaqs: [
      "How much water should I drink a day?",
      "Does exercise change how much water I need?",
      "Is 3 liters of water a day too much?",
      "Do tea and coffee count toward water intake?",
      "What are signs I am not drinking enough?",
    ],
    requiredLinks: ["/calculators/health/bmi-calculator", "/calculators/health/calorie-calculator"],
  },
  {
    route: "/calculators/health/protein-intake-calculator",
    file: "app/calculators/health/protein-intake-calculator/page.tsx",
    title: "Protein Intake Calculator: How Much Per Day? Free",
    description:
      "Enter weight and goal to find daily protein in grams, from the 0.8 g/kg minimum to muscle gain targets. Free, no ads, no sign up.",
    appCategory: "HealthApplication",
    callout:
      "A search answer can quote 0.8 g/kg. Here you can enter your weight and training goal to get the gram target that fits you.",
    requiredFaqs: [
      "How much protein do I need per day?",
      "How much protein for muscle gain?",
      "Can I eat too much protein?",
      "How much protein per meal?",
      "Is plant protein enough?",
    ],
    requiredLinks: ["/calculators/health/macro-calculator", "/calculators/health/tdee-calculator"],
  },
  {
    route: "/calculators/health/weight-loss-calculator",
    file: "app/calculators/health/weight-loss-calculator/page.tsx",
    title: "Weight Loss Calculator: Calories and Target Date",
    description:
      "Enter current and goal weight to get your daily calorie target and the date you reach it at a safe pace. Free, no ads, no sign up.",
    appCategory: "HealthApplication",
    callout:
      "A search answer can quote a 500 calorie deficit. Here you can enter your weights and pace to see your target date and daily calories.",
    requiredFaqs: [
      "How many calories should I eat to lose weight?",
      "How long will it take to lose 10 kg?",
      "What is a safe rate of weight loss?",
      "Why did my weight loss stall?",
      "How much protein while losing weight?",
    ],
    requiredLinks: ["/calculators/health/calorie-calculator", "/calculators/health/protein-intake-calculator"],
  },
  {
    route: "/calculators/finance/auto-loan-calculator",
    file: "app/calculators/finance/auto-loan-calculator/page.tsx",
    title: "Auto Loan Calculator: Monthly Car Payment, Free",
    description:
      "Enter price, rate, term, tax and trade-in to see monthly car payment, total interest and payoff schedule. Free, no ads, no sign up.",
    appCategory: "FinanceApplication",
    callout:
      "A search answer can quote a sample payment. Here you can add tax, trade-in and down payment to see the payment you will actually sign.",
    requiredFaqs: [
      "What is the monthly payment on a $30,000 car?",
      "Does a longer loan term save money?",
      "How does trade-in affect my payment?",
      "How much down payment should I put on a car?",
      "What credit score gets the best auto loan rate?",
    ],
    requiredLinks: ["/calculators/finance/loan-calculator", "/calculators/finance/compound-interest-calculator"],
  },
  {
    route: "/calculators/finance/credit-card-payoff-calculator",
    file: "app/calculators/finance/credit-card-payoff-calculator/page.tsx",
    title: "Credit Card Payoff Calculator: Debt Free Date",
    description:
      "Enter balance, APR and payment to see your debt free date, total interest, and what minimum payments really cost. Free, no ads.",
    appCategory: "FinanceApplication",
    callout:
      "A search answer can warn about minimum payments. Here you can enter your balance and APR to see your exact debt free date.",
    requiredFaqs: [
      "How long to pay off $5,000 on a credit card?",
      "Why do minimum payments take so long?",
      "How much extra payment clears debt faster?",
      "Should I pay more than the minimum?",
      "Which card should I pay first?",
    ],
    requiredLinks: ["/calculators/finance/debt-payoff-calculator", "/calculators/finance/loan-calculator"],
  },
  {
    route: "/calculators/finance/savings-calculator",
    file: "app/calculators/finance/savings-calculator/page.tsx",
    title: "Savings Calculator: How Much to Save Each Month?",
    description:
      "Enter goal, timeline and return to work out the monthly deposit you need, with compound growth by year. Free, no ads, no sign up.",
    appCategory: "FinanceApplication",
    callout:
      "A search answer can quote a savings rule. Here you can enter your goal and date to get the exact monthly deposit.",
    requiredFaqs: [
      "How much should I save each month?",
      "How does compound interest grow savings?",
      "What if I start saving later?",
      "How much emergency fund should I save?",
      "Where should I keep savings?",
    ],
    requiredLinks: ["/calculators/finance/compound-interest-calculator", "/calculators/finance/retirement-calculator"],
  },
];

test("Batch 3 AEO Upgrade (2026-12-24): all 9 new routes + Salary cross-reference match exact specs", () => {
  const lastmod = JSON.parse(fs.readFileSync(path.join(REPO, "lib/lastmod.json"), "utf8")) as Record<string, string>;

  for (const item of BATCH3_ROUTES) {
    const src = fs.readFileSync(path.join(REPO, item.file), "utf8");
    assert.ok(item.title.length < 60, `${item.route} title >= 60 chars (${item.title.length})`);
    assert.ok(item.description.length < 155, `${item.route} meta >= 155 chars (${item.description.length})`);
    assert.ok(!/[—–]/.test(item.title + item.description + item.callout), `${item.route} contains em/en dash`);
    assert.ok(src.includes(item.title), `${item.route} missing exact title`);
    assert.ok(src.includes(item.description), `${item.route} missing exact description`);
    assert.ok(src.includes("calcMetadata("), `${item.route} must use calcMetadata`);
    assert.ok(src.includes(item.callout), `${item.route} missing callout`);

    if (!item.customJsonLd) {
      assert.ok(src.includes("exactFaq={true}"), `${item.route} must enable exactFaq={true}`);
      assert.ok(src.includes(`appCategory="${item.appCategory}"`), `${item.route} missing appCategory`);
      assert.ok(!src.includes("application/ld+json"), `${item.route} must not inject duplicate JSON-LD`);
    } else {
      assert.ok(src.includes(`applicationCategory: "${item.appCategory}"`), `${item.route} missing appCategory in JSON-LD`);
      assert.ok(src.includes(`operatingSystem: "Any"`), `${item.route} missing operatingSystem: Any`);
    }

    for (const q of item.requiredFaqs) {
      assert.ok(src.includes(q), `${item.route} missing FAQ: ${q}`);
    }
    for (const link of item.requiredLinks) {
      assert.ok(src.includes(link), `${item.route} missing internal link ${link}`);
    }
    assert.equal(lastmod[item.route], "2026-12-27", `${item.route} lastmod should be 2026-12-27`);
  }

  // Cross-reference 10: Salary Calculator must NOT be overwritten and must have 5 FAQs
  const salarySrc = fs.readFileSync(path.join(REPO, "app/calculators/finance/salary-calculator/page.tsx"), "utf8");
  assert.ok(salarySrc.includes("Salary Calculator: Hourly, Monthly and Yearly Pay | CalcDigi"));
  assert.ok(salarySrc.includes("exactFaq={true}"));
  assert.ok(salarySrc.includes("How many working hours are in a standard year?"));
  assert.ok(salarySrc.includes("What is the difference between bi-weekly and semi-monthly pay?"));
  assert.equal(lastmod["/calculators/finance/salary-calculator"], "2026-12-23");
});
