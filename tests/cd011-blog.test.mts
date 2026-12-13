import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import {
  CONSOLIDATED_BLOG_REDIRECTS,
  CONSOLIDATED_BLOG_SLUGS,
  resolveArticleAttribution,
} from "../lib/blogAttribution.ts";

const REPO = process.cwd();

test("CD-011: Consolidated duplicate/stale blog slugs are excluded in lib/articles.ts and 301-redirected in next.config.ts", () => {
  const articlesSrc = fs.readFileSync(path.join(REPO, "lib", "articles.ts"), "utf8");
  const nextCfg = fs.readFileSync(path.join(REPO, "next.config.ts"), "utf8");

  assert.match(articlesSrc, /CONSOLIDATED_BLOG_SLUGS\.has\(a\.slug\)/);
  assert.match(articlesSrc, /CONSOLIDATED_BLOG_SLUGS\.has\(slug\)/);

  for (const [oldSlug, targetSlug] of Object.entries(CONSOLIDATED_BLOG_REDIRECTS)) {
    assert.ok(CONSOLIDATED_BLOG_SLUGS.has(oldSlug));
    const re = new RegExp(
      `source:\\s*["']/pages/blog/${oldSlug}["']\\s*,\\s*destination:\\s*["']/pages/blog/${targetSlug}["']\\s*,\\s*permanent:\\s*true`
    );
    assert.match(nextCfg, re, `Missing permanent redirect for consolidated blog slug /pages/blog/${oldSlug}`);
  }
});

test("CD-011: Named editorial authors, reviewers, dates, and YMYL primary sources resolve and render in blog UI", () => {
  const bmi = resolveArticleAttribution("healthy-bmi-for-adults", "Health & Fitness");
  assert.equal(bmi.author.name, "Ali Zain");
  assert.equal(bmi.reviewer.name, "Tassawar Hussain");
  assert.ok(bmi.sources.some((s) => s.publisher.includes("WHO") || s.publisher.includes("CDC")));

  const mortgage = resolveArticleAttribution("how-much-house-can-you-afford", "Real Estate & Mortgage");
  assert.ok(mortgage.sources.some((s) => s.publisher.includes("Fannie Mae")));

  const tax = resolveArticleAttribution("federal-income-tax-brackets-2026", "Taxes & Deductions");
  assert.ok(tax.sources.some((s) => s.publisher.includes("IRS")));

  const directorySrc = fs.readFileSync(path.join(REPO, "components", "BlogDirectory.tsx"), "utf8");
  assert.match(directorySrc, /resolveArticleAttribution\(/);
  assert.match(directorySrc, /formatArticleDate\(/);

  const postSrc = fs.readFileSync(path.join(REPO, "app", "pages", "blog", "[slug]", "page.tsx"), "utf8");
  assert.match(postSrc, /"@type":\s*"Person"/);
  assert.match(postSrc, /reviewedBy:/);
  assert.match(postSrc, /Primary Sources &amp; Methodology References/);
});
