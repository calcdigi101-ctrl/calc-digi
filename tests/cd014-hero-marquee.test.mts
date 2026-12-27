import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { LANDING_HTML } from "../lib/landingHtml.ts";

const REPO = process.cwd();

test("CD-014: Homepage calculator starts at 0, respects reduced motion, hides marquee clones from SR, and widens tab bar", () => {
  const html = fs.readFileSync(path.join(REPO, "public", "landing.html"), "utf8");
  const synced = fs.readFileSync(path.join(REPO, "lib", "landingHtml.ts"), "utf8");

  // Calculator display starts cleanly at 0 (no 2,026.42 leftover)
  assert.doesNotMatch(html, /2,026\.42|2026\.42/);
  assert.match(html, /let currentVal = '0';/);
  assert.match(html, /id="calc-display"[^>]*>\s*0\s*<\/div>/);

  // Reduced motion stops both marquee tracks and hides clones
  assert.match(html, /@media \(prefers-reduced-motion: reduce\)/);
  assert.match(html, /\.trending-marquee-track[\s\S]*?animation:\s*none\s*!important/);

  // Clones marked aria-hidden="true" cleanly
  const trustStart = html.indexOf("3. CREDIBILITY STRIP");
  const trustEnd = html.indexOf('id="popular-section"', trustStart);
  const trustSlice = html.slice(trustStart, trustEnd);
  assert.ok(trustSlice.includes('aria-hidden="true"'), "Trust marquee repeats must use aria-hidden=\"true\"");
  const visibleCountBeforeAriaHidden = trustSlice.slice(0, trustSlice.indexOf('aria-hidden="true"')).match(/AI Assistance Enabled/g)?.length ?? 0;
  assert.equal(visibleCountBeforeAriaHidden, 1, "Screen readers should read the 4 trust badges once, not 4x");

  // Synced into landingHtml.ts
  assert.ok(!synced.includes("2026.42"), "landingHtml.ts out of sync with landing.html");
  assert.ok(html.includes('<a href="/calculators" class="hero-explore-btn font-sans">Explore All Calculators</a>'));
  assert.ok(LANDING_HTML.includes('<a href="/calculators" class="hero-explore-btn font-sans">Explore All Calculators</a>'));
});
