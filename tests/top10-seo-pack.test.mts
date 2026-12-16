import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const REPO = process.cwd();

const PACK: Array<{
  file: string;
  title: string;
  description: string;
  usesCalcMetadata?: boolean;
  isHtml?: boolean;
}> = [
  {
    file: "public/landing.html",
    title: "Free Online Calculators: 325 Tools, No Ads | CalcDigi",
    description:
      "325 free calculators for health, finance, math and daily life. No ads, no sign up, instant results in your browser. Check your numbers on CalcDigi.",
    isHtml: true,
  },
  {
    file: "app/calculators/math/percentage-calculator/page.tsx",
    title: "Percentage Calculator: % of a Number, Change, Discount",
    description:
      "Free percentage calculator with no ads. Find percent of a number, percentage change and discounts instantly, with worked examples. No sign up needed.",
  },
  {
    file: "app/calculators/food/tip-calculator/page.tsx",
    title: "Tip Calculator: How Much to Tip? Split the Bill Free",
    description:
      "Free tip calculator, no ads. Work out the tip and split the bill between friends in seconds, with a quick guide on tipping percentages.",
  },
  {
    file: "app/calculators/math/area-calculator/page.tsx",
    title: "Area Calculator: Square, Circle, Triangle and More",
    description:
      "Free area calculator with no ads. Find the area of squares, circles, triangles and more, with formulas and worked examples shown step by step.",
    usesCalcMetadata: true,
  },
  {
    file: "app/calculators/health/ideal-weight-calculator/page.tsx",
    title: "Ideal Weight Calculator: What Should You Weigh?",
    description:
      "Free ideal weight calculator, no ads. See your healthy weight range by height, age and gender, with the formulas explained in plain words.",
    usesCalcMetadata: true,
  },
  {
    file: "app/calculators/math/volume-calculator/page.tsx",
    title: "Volume Calculator: Cube, Sphere, Cylinder and More",
    description:
      "Free volume calculator with no ads. Work out the volume of cubes, spheres, cylinders and cones instantly, with formulas and examples.",
    usesCalcMetadata: true,
  },
  {
    file: "app/calculators/datetime/age-calculator/page.tsx",
    title: "Age Calculator: Exact Age in Years, Months and Days",
    description:
      "Free age calculator, no ads. Find your exact age in years, months and days from your date of birth, plus days until your next birthday.",
  },
  {
    file: "app/calculators/health/bmi-calculator/page.tsx",
    title: "BMI Calculator: Are You Overweight? Check Free, No Ads",
    description:
      "Free BMI calculator with no ads. Enter height and weight to see your BMI and category in seconds, with a clear guide to what the number means.",
  },
  {
    file: "app/calculators/finance/compound-interest-calculator/page.tsx",
    title: "Compound Interest Calculator: Watch Your Money Grow",
    description:
      "Free compound interest calculator, no ads. See how savings grow with monthly deposits and interest, with a year by year breakdown.",
  },
  {
    file: "app/calculators/finance/mortgage-calculator/page.tsx",
    title: "Mortgage Calculator: Monthly Payment, Taxes, Insurance",
    description:
      "Free mortgage calculator with no ads. Estimate your monthly payment with taxes, insurance and interest, and see the full repayment breakdown.",
  },
];

test("Top 10 Pages Title + Meta Pack: exact <= 60 char titles, descriptions, and OG alignment", () => {
  for (const item of PACK) {
    assert.ok(item.title.length <= 60, `Title too long (${item.title.length}): ${item.title}`);
    const src = fs.readFileSync(path.join(REPO, item.file), "utf8");
    assert.ok(src.includes(item.title), `${item.file} missing title: ${item.title}`);
    assert.ok(src.includes(item.description), `${item.file} missing description: ${item.description}`);

    if (item.isHtml) {
      assert.match(src, new RegExp(`<title>${item.title.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}</title>`));
      assert.ok(src.includes(`property="og:title" content="${item.title}"`));
      assert.ok(src.includes(`property="og:description" content="${item.description}"`));
    } else if (item.usesCalcMetadata) {
      assert.match(src, /absoluteTitle:\s*true/);
    } else {
      assert.match(src, /title:\s*\{\s*absolute:\s*TITLE\s*\}/);
      assert.match(src, /openGraph:\s*\{[\s\S]*title:\s*(?:TITLE|FULL_TITLE)/);
      assert.match(src, /twitter:\s*\{[\s\S]*title:\s*(?:TITLE|FULL_TITLE)/);
    }
  }
});
