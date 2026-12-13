import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { TOP_30_CALCULATOR_SLUGS, getBlogOgUrl, getCalcOgUrl, resolveBlogOgSpec, resolveCalcOgSpec } from "../lib/og.ts";
import { ALL_CALCULATORS } from "../lib/calculators.ts";

const REPO = process.cwd();

test("CD-012: Top 30+ calculators use non-generic 1200x630 OG and Twitter images", () => {
  assert.ok(TOP_30_CALCULATOR_SLUGS.length >= 30);

  for (const slug of TOP_30_CALCULATOR_SLUGS) {
    const calc = ALL_CALCULATORS.find((c) => c.slug === slug);
    assert.ok(calc, `Missing slug ${slug} in ALL_CALCULATORS`);

    const ogUrl = getCalcOgUrl(calc.href);
    assert.ok(!ogUrl.endsWith("/og-image.png"), `${slug} must not resolve to generic /og-image.png`);

    const spec = resolveCalcOgSpec(slug);
    assert.ok(spec.title.length > 0 && spec.formula.length > 0, `Spec incomplete for ${slug}`);

    const pagePath = path.join(REPO, "app", calc.href.slice(1), "page.tsx");
    const src = fs.readFileSync(pagePath, "utf8");
    const usesHelper = src.includes("calcMetadata(");
    const hasCustomOg = src.includes(`/api/og?type=calc&slug=${slug}`) || src.includes(`/og/${slug}.png`);
    assert.ok(usesHelper || hasCustomOg, `${calc.href} is still using generic OG image`);

    if (!usesHelper) {
      assert.match(src, /twitter:\s*\{[^}]*images:/s, `${calc.href} missing twitter.images`);
    }
  }

  const calcPageSrc = fs.readFileSync(path.join(REPO, "components", "flagship", "CalcPage.tsx"), "utf8");
  assert.match(calcPageSrc, /getCalcOgUrl\(path\)/);
});

test("CD-012: Blog guides and app/api/og endpoint provide 1200x630 chart cards with descriptive alt text", () => {
  const routeSrc = fs.readFileSync(path.join(REPO, "app", "api", "og", "route.tsx"), "utf8");
  assert.match(routeSrc, /width:\s*1200/);
  assert.match(routeSrc, /height:\s*630/);

  const postSrc = fs.readFileSync(path.join(REPO, "app", "pages", "blog", "[slug]", "page.tsx"), "utf8");
  assert.match(postSrc, /getBlogOgUrl\(article\.slug\)/);
  assert.match(postSrc, /<img[\s\S]*src=\{`\/api\/og\?type=blog&slug=\$\{encodeURIComponent\(article\.slug\)\}`\}[\s\S]*alt=\{`\$\{article\.title\}/);

  const blogOg = getBlogOgUrl("healthy-bmi-for-adults");
  assert.equal(blogOg, "https://www.calcdigi.com/api/og?type=blog&slug=healthy-bmi-for-adults");
  const spec = resolveBlogOgSpec("healthy-bmi-for-adults");
  assert.ok(spec.bars.length >= 3);
});
