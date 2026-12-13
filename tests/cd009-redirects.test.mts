import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { ALL_CALCULATORS, CATEGORIES, categoryPath } from "../lib/calculators.ts";
import { buildShortCalculatorRedirectMap } from "../lib/redirects.ts";

const SHORT_CALCULATOR_REDIRECTS = buildShortCalculatorRedirectMap(ALL_CALCULATORS);

const REPO = process.cwd();

function walk(dir: string, exts: string[], out: string[] = []): string[] {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === "node_modules" || entry.name === ".next") continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full, exts, out);
    else if (exts.some((ext) => entry.name.endsWith(ext))) out.push(full);
  }
  return out;
}

test("CD-009: SHORT_CALCULATOR_REDIRECTS covers stripped -calculator slugs with zero collisions", () => {
  const canonical = new Set(ALL_CALCULATORS.map((c) => c.href));
  assert.ok(SHORT_CALCULATOR_REDIRECTS.size >= 290, `Expected >=290 short redirects, got ${SHORT_CALCULATOR_REDIRECTS.size}`);
  assert.equal(SHORT_CALCULATOR_REDIRECTS.get("/calculators/finance/mortgage"), "/calculators/finance/mortgage-calculator");
  assert.equal(SHORT_CALCULATOR_REDIRECTS.get("/calculators/health/bmi"), "/calculators/health/bmi-calculator");
  assert.equal(SHORT_CALCULATOR_REDIRECTS.get("/calculators/datetime/age"), "/calculators/datetime/age-calculator");
  assert.equal(SHORT_CALCULATOR_REDIRECTS.get("/calculators/date-time/age"), "/calculators/datetime/age-calculator");

  for (const [source, dest] of SHORT_CALCULATOR_REDIRECTS) {
    assert.ok(canonical.has(dest), `Redirect target ${dest} is not a canonical calculator URL`);
    assert.ok(!canonical.has(source), `Redirect source ${source} collides with a canonical calculator URL`);
  }
});

test("CD-009: next.config.ts defines 301 permanent redirects for legacy routes and all 20 categories without chains", () => {
  const cfg = fs.readFileSync(path.join(REPO, "next.config.ts"), "utf8");
  const requiredPairs: Array<[string, string]> = [
    ["/about", "/pages/about"],
    ["/contact", "/pages/contact"],
    ["/disclaimer", "/pages/disclaimer"],
    ["/privacy", "/pages/privacy-policy"],
    ["/terms", "/pages/terms-of-service"],
    ["/pages/calculators", "/calculators"],
    ["/calculators/date-time", "/pages/datetime"],
    ["/calculators/date-time/:slug*", "/calculators/datetime/:slug*"],
    ["/calculators/conversion", "/pages/measurements"],
    ["/calculators/conversion/:slug*", "/calculators/measurements/:slug*"],
    ["/pages/blog/how-to-read-your-bmi", "/pages/blog/healthy-bmi-for-adults"],
    ["/pages/blog/tdee-vs-bmr", "/pages/blog/calorie-deficit-tdee-fat-loss"],
  ];

  for (const cat of CATEGORIES) {
    const folder = cat.id === "conversion" ? "measurements" : cat.id;
    requiredPairs.push([`/calculators/${folder}`, categoryPath(cat.id)]);
  }

  for (const [source, dest] of requiredPairs) {
    const escapedSource = source.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const escapedDest = dest.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const re = new RegExp(`source:\\s*["']${escapedSource}["']\\s*,\\s*destination:\\s*["']${escapedDest}["']\\s*,\\s*permanent:\\s*true`);
    assert.match(cfg, re, `Missing permanent 301 redirect ${source} -> ${dest} in next.config.ts`);
  }

  // Verify no redirect destination is also a redirect source (except catch-all :slug* rules won't collide with explicit ones)
  const sources = new Set<string>();
  const destinations: string[] = [];
  for (const m of cfg.matchAll(/source:\s*["']([^"']+)["']\s*,\s*destination:\s*["']([^"']+)["']/g)) {
    const src = m[1];
    const dst = m[2];
    if (src === dst) continue;
    sources.add(src);
    destinations.push(dst);
  }
  for (const dst of destinations) {
    assert.ok(!sources.has(dst), `Redirect chain detected: destination ${dst} is also a redirect source`);
  }
});

test("CD-009: Zero internal code or machine feeds link to variant redirect URLs instead of canonicals", () => {
  const files = [
    ...walk(path.join(REPO, "app"), [".tsx", ".ts"]),
    ...walk(path.join(REPO, "components"), [".tsx", ".ts"]),
    ...walk(path.join(REPO, "lib"), [".ts"]),
    path.join(REPO, "public", "llms.txt"),
  ];

  const badPatterns = [
    /https:\/\/www\.calcdigi\.com\/about\b/,
    /href=["']\/(?:about|privacy|terms|contact|disclaimer)["']/,
    /href=["']\/pages\/calculators["']/,
    /calcdigi\.com\/pages\/calculators\b/,
    /\/calculators\/date-time\//,
  ];

  const hits: string[] = [];
  for (const file of files) {
    const rel = path.relative(REPO, file).replace(/\\/g, "/");
    if (rel === "next.config.ts" || rel === "middleware.ts" || rel === "lib/redirects.ts") continue;
    const text = fs.readFileSync(file, "utf8");
    for (const pat of badPatterns) {
      if (pat.test(text)) hits.push(`${rel} matched ${pat}`);
    }
  }
  assert.deepEqual(hits, [], `Found non-canonical internal URLs: ${hits.join("; ")}`);
});
