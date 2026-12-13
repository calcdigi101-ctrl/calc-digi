import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const REPO = process.cwd();

test("CD-018: About page and tool bylines substantiate claims, name reviewers, and link primary YMYL sources", () => {
  const about = fs.readFileSync(path.join(REPO, "app", "pages", "about", "page.tsx"), "utf8");
  assert.doesNotMatch(about, /ZERO-KNOWLEDGE ARCHITECTURE/i);
  assert.doesNotMatch(about, /never track your numbers/i);
  assert.doesNotMatch(about, /IRS Rev\. Proc\. 2025-45/);
  assert.match(about, /IRS Rev\. Proc\. 2025-32/);
  assert.match(about, /Client-Side Input Privacy/);

  const calcPage = fs.readFileSync(path.join(REPO, "components", "flagship", "CalcPage.tsx"), "utf8");
  assert.match(calcPage, /Tassawar Hussain/);
  assert.match(calcPage, /Primary Source Verification &amp; Review/);
  assert.match(calcPage, /LASTMOD_MAP/);
});

test("CD-019: Finance & Social Security YMYL pages use 2026 statutory figures and document WEP repeal", () => {
  const ss = fs.readFileSync(path.join(REPO, "app/calculators/finance/social-security-calculator/page.tsx"), "utf8");
  assert.match(ss, /\$184,500/);
  assert.match(ss, /\$24,480/);
  assert.match(ss, /\$65,160/);
  assert.match(ss, /Social Security Fairness Act/);
  assert.doesNotMatch(ss, /for tax year 2024/i);

  const tax = fs.readFileSync(path.join(REPO, "app/calculators/finance/tax-calculator/page.tsx"), "utf8");
  assert.match(tax, /\$16,100/);
  assert.match(tax, /\$184,500/);
  assert.match(tax, /\$12,400/);
  assert.doesNotMatch(tax, /2024 Federal Marginal Tax Brackets/);

  const k401 = fs.readFileSync(path.join(REPO, "app/calculators/finance/401k-calculator/page.tsx"), "utf8");
  assert.match(k401, /\$24,500/);
  assert.match(k401, /\$72,000/);

  const roth = fs.readFileSync(path.join(REPO, "app/calculators/finance/roth-ira-calculator/page.tsx"), "utf8");
  assert.match(roth, /\$7,500/);
  assert.match(roth, /\$153,000/);

  const free = fs.readFileSync(path.join(REPO, "app/calculators/finance/freelancer-tax-calculator/page.tsx"), "utf8");
  assert.match(free, /72\.5 cents/);
  assert.match(free, /\$184,500/);

  const articles = fs.readFileSync(path.join(REPO, "lib", "articles.ts"), "utf8");
  assert.match(articles, /remoteDay > localDay/);
  assert.match(articles, /\$12,400/);
  assert.match(articles, /\$16,100/);
  assert.match(articles, /"updated_at": "2026-12-13"/);
});
