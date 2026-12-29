import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const REPO = process.cwd();

const BATCH5_ROUTES = [
  {
    route: "/calculators/measurements/weight-converter",
    file: "app/calculators/measurements/weight-converter/page.tsx",
    title: "Weight Converter: lbs to kg, kg to lbs and Stone, Free",
    description:
      "Free weight converter, no ads. Convert pounds, kilograms, ounces, grams and stone both ways instantly, with exact conversion factors.",
    appCategory: "UtilitiesApplication",
    callout:
      "A search answer can give one conversion. Here you enter any weight and see pounds, kilograms, ounces, grams and stone together.",
    requiredFaqs: [
      "How many pounds are in a kilogram?",
      "How do I convert stone to kilograms?",
      "How many ounces are in a pound?",
      "Is a ton the same everywhere?",
      "Why does my weight look different in kg and lbs?",
    ],
    requiredLinks: [
      { href: "/calculators/measurements/volume-converter", anchor: "volume converter" },
      { href: "/calculators/measurements/length-converter", anchor: "length converter" },
    ],
  },
  {
    route: "/calculators/measurements/volume-converter",
    file: "app/calculators/measurements/volume-converter/page.tsx",
    title: "Volume Converter: Gallons to Liters, Cups and fl oz",
    description:
      "Free volume converter, no ads. Convert gallons, liters, milliliters, cups, tablespoons and fluid ounces instantly, US and UK units.",
    appCategory: "UtilitiesApplication",
    callout:
      "A search answer can quote one gallon. Here you enter your amount and see liters, cups, fluid ounces and tablespoons at once.",
    requiredFaqs: [
      "How many liters are in a US gallon?",
      "How many cups are in a liter?",
      "How many tablespoons are in a cup?",
      "What is the difference between fluid ounces and ounces?",
      "How do I convert milliliters to fluid ounces?",
    ],
    requiredLinks: [
      { href: "/calculators/measurements/weight-converter", anchor: "weight converter" },
      { href: "/calculators/measurements/length-converter", anchor: "length converter" },
    ],
  },
  {
    route: "/calculators/measurements/length-converter",
    file: "app/calculators/measurements/length-converter/page.tsx",
    title: "Length Converter: Feet to Meters, Inches and Miles",
    description:
      "Free length converter, no ads. Convert meters, feet, inches, centimeters, kilometers and miles instantly with exact SI factors.",
    appCategory: "UtilitiesApplication",
    callout:
      "A search answer can give one height. Here you enter any length and see feet, inches, meters, centimeters and miles together.",
    requiredFaqs: [
      "How many centimeters are in an inch?",
      "How do I convert feet and inches to centimeters?",
      "How many kilometers are in a mile?",
      "How many meters are in a foot?",
      "What is a nautical mile?",
    ],
    requiredLinks: [
      { href: "/calculators/measurements/weight-converter", anchor: "weight converter" },
      { href: "/calculators/transportation/distance-calculator", anchor: "distance calculator" },
    ],
  },
  {
    route: "/calculators/baby/due-date-calculator",
    file: "app/calculators/baby/due-date-calculator/page.tsx",
    title: "Pregnancy Due Date Calculator: When Is Baby Due?",
    description:
      "Free pregnancy due date calculator, no ads. Estimate your due date and milestones from your last period or conception date.",
    appCategory: "HealthApplication",
    callout:
      "A search answer can explain 40 weeks. Here you enter your last period or conception date and see your due date and milestones.",
    requiredFaqs: [
      "How is a pregnancy due date calculated?",
      "Will my baby arrive on the due date?",
      "What if my cycle is not 28 days?",
      "Can I calculate from the conception date?",
      "When does an ultrasound change the due date?",
    ],
    requiredLinks: [
      { href: "/calculators/health/ovulation-calculator", anchor: "ovulation calculator" },
      { href: "/calculators/datetime/date-difference-calculator", anchor: "date difference calculator" },
    ],
  },
  {
    route: "/calculators/math/standard-deviation-calculator",
    file: "app/calculators/math/standard-deviation-calculator/page.tsx",
    title: "Standard Deviation Calculator: Sample and Population",
    description:
      "Free standard deviation calculator, no ads. Find sample and population deviation, variance and mean with step by step working.",
    appCategory: "UtilitiesApplication",
    callout:
      "A search answer can define deviation. Here you paste your numbers and see mean, variance and both deviation types with working.",
    requiredFaqs: [
      "What does standard deviation tell me?",
      "Sample or population, which one do I use?",
      "How is standard deviation calculated?",
      "What is variance?",
      "Can standard deviation be zero?",
    ],
    requiredLinks: [
      { href: "/calculators/datetime/date-difference-calculator", anchor: "date difference calculator" },
    ],
  },
  {
    route: "/calculators/datetime/date-difference-calculator",
    file: "app/calculators/datetime/date-difference-calculator/page.tsx",
    title: "Date Difference Calculator: Days Between Two Dates",
    description:
      "Free date difference calculator, no ads. Count exact days, weeks, months and business workdays between any two dates instantly.",
    appCategory: "UtilitiesApplication",
    callout:
      "A search answer can count one gap. Here you pick any two dates and see days, weeks, months and workdays together.",
    requiredFaqs: [
      "How many days are between two dates?",
      "Does it count the start and end date?",
      "How do I count business workdays only?",
      "How many days are in a leap year?",
      "How old am I in days?",
    ],
    requiredLinks: [
      { href: "/calculators/baby/due-date-calculator", anchor: "pregnancy due date calculator" },
      { href: "/calculators/health/ovulation-calculator", anchor: "ovulation calculator" },
    ],
  },
  {
    route: "/calculators/transportation/distance-calculator",
    file: "app/calculators/transportation/distance-calculator/page.tsx",
    title: "Distance Calculator: How Far and How Long to Drive?",
    description:
      "Free distance calculator, no ads. Work out travel distance, driving time and average speed for your trip in miles or kilometers.",
    appCategory: "UtilitiesApplication",
    callout:
      "A search answer can quote one trip. Here you enter distance and speed, or time, and see how far and how long together.",
    requiredFaqs: [
      "How do I calculate travel time?",
      "How do I find average speed?",
      "How far can I drive in 2 hours?",
      "Why is real driving time longer than the estimate?",
      "Miles or kilometers, which should I use?",
    ],
    requiredLinks: [
      { href: "/calculators/measurements/length-converter", anchor: "length converter" },
      { href: "/calculators/datetime/date-difference-calculator", anchor: "date difference calculator" },
    ],
  },
  {
    route: "/calculators/health/heart-rate-zone-calculator",
    file: "app/calculators/health/heart-rate-zone-calculator/page.tsx",
    title: "Heart Rate Zone Calculator: Find Your Zone 2, Free",
    description:
      "Free heart rate zone calculator, no ads. Find your 5 training zones, max heart rate and Zone 2 fat burning range by age.",
    appCategory: "HealthApplication",
    callout:
      "A search answer can quote a zone. Here you enter age and resting heart rate and see your own 5 zones in beats per minute.",
    requiredFaqs: [
      "What is Zone 2 heart rate?",
      "How is max heart rate estimated?",
      "Why does resting heart rate matter?",
      "What are the 5 heart rate zones?",
      "How much Zone 2 training is enough?",
    ],
    requiredLinks: [
      { href: "/calculators/health/lean-body-mass-calculator", anchor: "lean body mass calculator" },
    ],
  },
  {
    route: "/calculators/health/lean-body-mass-calculator",
    file: "app/calculators/health/lean-body-mass-calculator/page.tsx",
    title: "Lean Body Mass Calculator: LBM and FFMI, Free",
    description:
      "Free lean body mass calculator, no ads. Estimate LBM, fat mass and FFMI with Boer, James and Hume formulas in kg or lbs.",
    appCategory: "HealthApplication",
    callout:
      "A search answer can define lean mass. Here you enter height, weight and sex and see LBM, fat mass and FFMI together.",
    requiredFaqs: [
      "What is lean body mass?",
      "How is lean body mass calculated?",
      "What is FFMI?",
      "Is lean body mass the same as muscle mass?",
      "Why track lean body mass while losing weight?",
    ],
    requiredLinks: [
      { href: "/calculators/health/heart-rate-zone-calculator", anchor: "heart rate zone calculator" },
      { href: "/calculators/measurements/weight-converter", anchor: "weight converter" },
    ],
  },
  {
    route: "/calculators/health/ovulation-calculator",
    file: "app/calculators/health/ovulation-calculator/page.tsx",
    title: "Ovulation Calculator: Fertile Window and Peak Days",
    description:
      "Free ovulation calculator, no ads. Find your ovulation day, 6 day fertile window and peak conception dates from your cycle.",
    appCategory: "HealthApplication",
    callout:
      "A search answer can name day 14. Here you enter your last period and cycle length and see your fertile window and peak days.",
    requiredFaqs: [
      "When do I ovulate?",
      "What is the fertile window?",
      "What if my cycle is irregular?",
      "How long does the egg survive?",
      "Can this calculator guarantee pregnancy or prevent it?",
    ],
    requiredLinks: [
      { href: "/calculators/baby/due-date-calculator", anchor: "pregnancy due date calculator" },
      { href: "/calculators/datetime/date-difference-calculator", anchor: "date difference calculator" },
    ],
  },
];

test("Batch 5 AEO Upgrade (2026-12-28): all 10 routes match exact titles, meta, callouts, 5 FAQs, schema, and links", () => {
  const lastmod = JSON.parse(fs.readFileSync(path.join(REPO, "lib/lastmod.json"), "utf8")) as Record<string, string>;

  for (const item of BATCH5_ROUTES) {
    const src = fs.readFileSync(path.join(REPO, item.file), "utf8");
    assert.ok(item.title.length < 60, `${item.route} title >= 60 chars (${item.title.length})`);
    assert.ok(item.description.length < 155, `${item.route} meta >= 155 chars (${item.description.length})`);
    assert.ok(!/[—–]/.test(item.title + item.description + item.callout), `${item.route} contains em/en dash`);
    assert.ok(src.includes(item.title), `${item.route} missing exact title`);
    assert.ok(src.includes(item.description), `${item.route} missing exact description`);
    assert.ok(src.includes("calcMetadata("), `${item.route} must use calcMetadata`);
    assert.ok(src.includes("absoluteTitle: true"), `${item.route} must set absoluteTitle: true`);
    assert.ok(src.includes(item.callout), `${item.route} missing callout`);
    assert.ok(src.includes("exactFaq={true}"), `${item.route} must enable exactFaq={true}`);
    assert.ok(src.includes(`appCategory="${item.appCategory}"`), `${item.route} missing appCategory`);
    assert.ok(src.includes("preserveAppCategory={true}"), `${item.route} missing preserveAppCategory={true}`);
    assert.ok(src.includes('operatingSystemOverride="Any"'), `${item.route} missing operatingSystemOverride="Any"`);
    assert.ok(!src.includes("application/ld+json"), `${item.route} must not inject duplicate JSON-LD`);
    assert.ok(!/Frequently Asked Questions/i.test(src), `${item.route} must not contain duplicate inline FAQ heading`);

    for (const q of item.requiredFaqs) {
      assert.ok(src.includes(q), `${item.route} missing FAQ: ${q}`);
    }
    for (const link of item.requiredLinks) {
      assert.ok(
        src.includes(`href="${link.href}"`) && src.includes(`>${link.anchor}<`),
        `${item.route} missing internal link ${link.href} (${link.anchor})`
      );
    }
    assert.equal(lastmod[item.route], "2026-12-29", `${item.route} lastmod should be 2026-12-29`);
  }
});
