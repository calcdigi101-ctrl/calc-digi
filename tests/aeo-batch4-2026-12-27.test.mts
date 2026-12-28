import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const REPO = process.cwd();

const BATCH4_ROUTES = [
  {
    route: "/calculators/education/gpa-calculator",
    file: "app/calculators/education/gpa-calculator/page.tsx",
    title: "GPA Calculator: Semester and Cumulative GPA, Free",
    description:
      "Free GPA calculator, no ads. Work out semester and cumulative GPA on a 4.0 scale, with credit hours, letter grades and weighted classes.",
    appCategory: "EducationApplication",
    callout:
      "A search answer can explain the 4.0 scale. Here you enter your own grades and credit hours and see your exact semester and cumulative GPA.",
    requiredFaqs: [
      "How do I calculate my GPA?",
      "What is a good GPA?",
      "Does a 3 credit class count more than a 1 credit class?",
      "How do I raise my cumulative GPA?",
      "Is an A+ worth more than an A?",
    ],
    requiredLinks: [
      { href: "/calculators/math/scientific-calculator", anchor: "scientific calculator" },
    ],
  },
  {
    route: "/calculators/math/scientific-calculator",
    file: "app/calculators/math/scientific-calculator/page.tsx",
    title: "Scientific Calculator Online: Trig, Log and Roots",
    description:
      "Free scientific calculator online, no ads. Solve sin, cos, tan, logs, powers, roots and factorials in degrees or radians, instantly.",
    appCategory: "UtilitiesApplication",
    callout:
      "A search answer can give one value. Here you can run the full expression, switch degrees or radians, and check each step yourself.",
    requiredFaqs: [
      "Should I use degrees or radians?",
      "What is the difference between log and ln?",
      "How do I calculate a square root or cube root?",
      "What does factorial mean?",
      "Why does sin 30 give a different answer on my phone?",
    ],
    requiredLinks: [
      { href: "/calculators/education/gpa-calculator", anchor: "GPA calculator" },
    ],
  },
  {
    route: "/calculators/finance/tax-calculator",
    file: "app/calculators/finance/tax-calculator/page.tsx",
    title: "Income Tax Calculator: 2026 Brackets and Take-Home",
    description:
      "Free income tax calculator, no ads. See 2026 federal tax, your marginal and effective rate, FICA and take-home pay in seconds.",
    appCategory: "FinanceApplication",
    callout:
      "A search answer can quote a bracket. Here you enter your own income and see your marginal rate, effective rate and take home pay together.",
    requiredFaqs: [
      "What is the difference between marginal and effective tax rate?",
      "Does a raise ever lower my take home pay?",
      "What is FICA tax?",
      "How does the standard deduction help?",
      "Is this calculator exact for filing?",
    ],
    requiredLinks: [
      { href: "/calculators/finance/401k-calculator", anchor: "401(k) calculator" },
      { href: "/calculators/finance/retirement-calculator", anchor: "retirement calculator" },
    ],
  },
  {
    route: "/calculators/finance/inflation-calculator",
    file: "app/calculators/finance/inflation-calculator/page.tsx",
    title: "Inflation Calculator: Buying Power Since 1913, Free",
    description:
      "Free inflation calculator, no ads. See what a dollar from any year since 1913 buys today, and what prices may look like in future.",
    appCategory: "FinanceApplication",
    callout:
      "A search answer can quote this year inflation rate. Here you enter an amount and a year and see what that money buys today.",
    requiredFaqs: [
      "How much has inflation changed the dollar since 1913?",
      "What is CPI?",
      "Why does inflation hurt savings?",
      "How do I work out a future price?",
      "What inflation rate should I plan with?",
    ],
    requiredLinks: [
      { href: "/calculators/finance/investment-calculator", anchor: "investment calculator" },
      { href: "/calculators/finance/retirement-calculator", anchor: "retirement calculator" },
    ],
  },
  {
    route: "/calculators/finance/retirement-calculator",
    file: "app/calculators/finance/retirement-calculator/page.tsx",
    title: "Retirement Calculator: How Much Do You Need? Free",
    description:
      "Free retirement calculator, no ads. Find your target nest egg, monthly savings needed and how long your money lasts after you retire.",
    appCategory: "FinanceApplication",
    callout:
      "A search answer can quote a round number. Here you enter your age, savings and spending and see your own target and monthly amount.",
    requiredFaqs: [
      "How much money do I need to retire?",
      "What is the 4% rule?",
      "How much should I save each month?",
      "Does Social Security count toward my target?",
      "What if I start saving late?",
    ],
    requiredLinks: [
      { href: "/calculators/finance/401k-calculator", anchor: "401(k) calculator" },
      { href: "/calculators/finance/investment-calculator", anchor: "investment calculator" },
    ],
  },
  {
    route: "/calculators/finance/401k-calculator",
    file: "app/calculators/finance/401k-calculator/page.tsx",
    title: "401(k) Calculator: Employer Match and Balance at 65",
    description:
      "Free 401(k) calculator, no ads. Project your balance at 65 with employer match, 2026 contribution limits and compound growth.",
    appCategory: "FinanceApplication",
    callout:
      "A search answer can quote the contribution limit. Here you enter salary, contribution and match and see your projected balance at 65.",
    requiredFaqs: [
      "How much should I put in my 401(k)?",
      "What is an employer match?",
      "Is 401(k) money taxed?",
      "What happens if I leave my job?",
      "Can I take money out early?",
    ],
    requiredLinks: [
      { href: "/calculators/finance/retirement-calculator", anchor: "retirement calculator" },
      { href: "/calculators/finance/tax-calculator", anchor: "income tax calculator" },
    ],
  },
  {
    route: "/calculators/housing/home-affordability-calculator",
    file: "app/calculators/housing/home-affordability-calculator/page.tsx",
    title: "Home Affordability Calculator: How Much House? Free",
    description:
      "Free home affordability calculator, no ads. See how much house you can afford by income, debts, down payment and the 28/36 rule.",
    appCategory: "FinanceApplication",
    callout:
      "A search answer can quote the 28/36 rule. Here you enter income, debts and down payment and see the price range that fits your budget.",
    requiredFaqs: [
      "How much house can I afford?",
      "What is the 28/36 rule?",
      "Does a bigger down payment help?",
      "What costs sit on top of the mortgage payment?",
      "Should I buy at the top of my range?",
    ],
    requiredLinks: [
      { href: "/calculators/housing/rent-vs-buy-calculator", anchor: "rent vs buy calculator" },
    ],
  },
  {
    route: "/calculators/housing/rent-vs-buy-calculator",
    file: "app/calculators/housing/rent-vs-buy-calculator/page.tsx",
    title: "Rent vs Buy Calculator: Which Is Cheaper, and When?",
    description:
      "Free rent vs buy calculator, no ads. Compare 10 year net wealth, monthly costs and the breakeven year before you decide.",
    appCategory: "FinanceApplication",
    callout:
      "A search answer can say buying builds equity. Here you enter rent, price and how long you will stay and see your own breakeven year.",
    requiredFaqs: [
      "Is it cheaper to rent or buy?",
      "What is the breakeven year?",
      "What buying costs do people forget?",
      "How long should I plan to stay before buying?",
      "Is rent really throwing money away?",
    ],
    requiredLinks: [
      { href: "/calculators/housing/home-affordability-calculator", anchor: "home affordability calculator" },
    ],
  },
  {
    route: "/calculators/business/profit-margin-calculator",
    file: "app/calculators/business/profit-margin-calculator/page.tsx",
    title: "Profit Margin Calculator: Gross, Operating and Net",
    description:
      "Free profit margin calculator, no ads. Find gross, operating and net margin from revenue and costs, with industry benchmarks.",
    appCategory: "FinanceApplication",
    callout:
      "A search answer can define margin. Here you enter revenue and costs and see gross, operating and net margin side by side.",
    requiredFaqs: [
      "How do I calculate profit margin?",
      "What is the difference between margin and markup?",
      "What is a good profit margin?",
      "Why is my gross margin fine but net margin low?",
      "How do I improve profit margin?",
    ],
    requiredLinks: [
      { href: "/calculators/finance/investment-calculator", anchor: "investment calculator" },
    ],
  },
  {
    route: "/calculators/finance/investment-calculator",
    file: "app/calculators/finance/investment-calculator/page.tsx",
    title: "Investment Calculator: How Much Will It Grow? Free",
    description:
      "Free investment calculator, no ads. Project portfolio growth with monthly contributions, fees and inflation, year by year.",
    appCategory: "FinanceApplication",
    callout:
      "A search answer can quote average returns. Here you enter your amount, monthly contribution and years and see growth year by year.",
    requiredFaqs: [
      "How much will my investment grow?",
      "What return should I assume?",
      "Why do fees matter so much?",
      "Is monthly investing better than one lump sum?",
      "How does inflation change my result?",
    ],
    requiredLinks: [
      { href: "/calculators/finance/retirement-calculator", anchor: "retirement calculator" },
      { href: "/calculators/finance/inflation-calculator", anchor: "inflation calculator" },
    ],
  },
];

test("Batch 4 AEO Upgrade (2026-12-27): all 10 routes match exact titles, meta, callouts, 5 FAQs, schema, and links", () => {
  const lastmod = JSON.parse(fs.readFileSync(path.join(REPO, "lib/lastmod.json"), "utf8")) as Record<string, string>;

  for (const item of BATCH4_ROUTES) {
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
    assert.equal(lastmod[item.route], "2026-12-28", `${item.route} lastmod should be 2026-12-28`);
  }
});
