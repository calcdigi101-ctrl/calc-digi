import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const REPO = process.cwd();

test("CD-020: Support email, report-error links, and owned social profiles are wired consistently", () => {
  const contactPage = fs.readFileSync(path.join(REPO, "app/pages/contact/page.tsx"), "utf8");
  assert.match(contactPage, /mailto:\$\{SUPPORT_EMAIL\}|support@calcdigi\.com/);
  assert.match(contactPage, /SUPPORT_EMAIL/);
  assert.match(contactPage, /FORMULAS_EMAIL/);
  assert.match(contactPage, /PRIVACY_EMAIL/);
  assert.doesNotMatch(contactPage, /calcdigi101@gmail\.com/);

  const contactForm = fs.readFileSync(path.join(REPO, "app/pages/contact/ContactForm.tsx"), "utf8");
  assert.match(contactForm, /URLSearchParams/);
  assert.match(contactForm, /p\.get\("tool"\)/);

  const footer = fs.readFileSync(path.join(REPO, "components/site/Footer.tsx"), "utf8");
  assert.match(footer, /mailto:\$\{SUPPORT_EMAIL\}|support@calcdigi\.com/);
  assert.doesNotMatch(footer, /calcdigi101@gmail\.com/);
  assert.match(footer, /x\.com\/CalcDigi/);
  assert.match(footer, /linkedin\.com\/in\/calc-digi-b684a6449/);
  assert.match(footer, /instagram\.com\/calc\.digi/);
  assert.match(footer, /github\.com\/calcdigi101-ctrl\/calcdigi-core-calculators/);

  const landing = fs.readFileSync(path.join(REPO, "public/landing.html"), "utf8");
  assert.match(landing, /mailto:support@calcdigi\.com/);
  assert.doesNotMatch(landing, /calcdigi101@gmail\.com/);
  assert.match(landing, /github\.com\/calcdigi101-ctrl\/calcdigi-core-calculators/);

  const shell = fs.readFileSync(path.join(REPO, "components/flagship/shell.tsx"), "utf8");
  assert.match(shell, /buildReportErrorUrl/);
  assert.match(shell, /Report an error/);

  const actions = fs.readFileSync(path.join(REPO, "components/flagship/ResultActions.tsx"), "utf8");
  assert.match(actions, /buildReportErrorUrl/);
  assert.match(actions, /Report an error/);
});

test("CD-021: Finance-only affiliate slot with FTC disclosure, save/copy/share hooks, and pre-message AI disclosure", () => {
  const calcPage = fs.readFileSync(path.join(REPO, "components/flagship/CalcPage.tsx"), "utf8");
  assert.match(calcPage, /category\.href === "\/pages\/finance"/);
  assert.match(calcPage, /FinancePartnerSlot/);

  const slot = fs.readFileSync(path.join(REPO, "components/flagship/FinancePartnerSlot.tsx"), "utf8");
  assert.match(slot, /Advertising Disclosure/);
  assert.match(slot, /data-affiliate-slot="finance-only"/);
  assert.match(slot, /sponsored nofollow/);

  const actions = fs.readFileSync(path.join(REPO, "components/flagship/ResultActions.tsx"), "utf8");
  assert.match(actions, /cd-saved-calcs/);
  assert.match(actions, /copyResult/);
  assert.match(actions, /saveScenario/);

  const header = fs.readFileSync(path.join(REPO, "components/site/Header.tsx"), "utf8");
  assert.match(header, /id="ai-disclosure-banner"/);
  assert.match(header, /AI Disclosure:/);
  assert.ok(header.indexOf('id="ai-disclosure-banner"') < header.indexOf('id="ai-panel-messages"'));

  const landing = fs.readFileSync(path.join(REPO, "public/landing.html"), "utf8");
  assert.match(landing, /id="home-ai-disclosure"/);
  assert.match(landing, /AI Disclosure:/);
  assert.ok(landing.indexOf('id="home-ai-disclosure"') < landing.indexOf('id="ai-chat-box"'));
});

test("CD-022: Live regions, URL query params on all tool families, focus-visible rings, and blog/invoice print CSS", () => {
  const filesWithLive = [
    "components/flagship/engine/CalcEngine.tsx",
    "components/flagship/mortgage/MortgageCalculator.tsx",
    "components/flagship/bmi/BmiCalculator.tsx",
    "components/flagship/health/MacroCalculator.tsx",
    "components/flagship/health/CalorieCalculator.tsx",
    "components/flagship/health/BodyFatCalculator.tsx",
    "components/flagship/math/PercentageCalculator.tsx",
    "components/calcs/math/scientific-calculator.tsx",
    "components/flagship/ResultActions.tsx",
    "components/CalculatorsExplorer.tsx",
    "components/site/CategoryInteractiveGrid.tsx",
  ];
  for (const rel of filesWithLive) {
    const content = fs.readFileSync(path.join(REPO, rel), "utf8");
    assert.match(content, /aria-live="polite"/, `${rel} missing aria-live="polite"`);
  }

  const sci = fs.readFileSync(path.join(REPO, "components/calcs/math/scientific-calculator.tsx"), "utf8");
  assert.match(sci, /URLSearchParams/);
  assert.match(sci, /url\.searchParams\.set\("q"/);
  assert.match(sci, /decodeURIComponent/);

  const macro = fs.readFileSync(path.join(REPO, "components/flagship/health/MacroCalculator.tsx"), "utf8");
  assert.match(macro, /replaceState/);

  const css = fs.readFileSync(path.join(REPO, "app/flagship.css"), "utf8");
  assert.match(css, /:focus-visible/);
  assert.match(css, /body:has\(\.fx-invoice-document\)/);
});
