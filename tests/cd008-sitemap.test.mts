import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { ALL_CALCULATORS } from "../lib/calculators.ts";

test("CD-008: lib/lastmod.json covers all 325 unique calculators with varied truthful dates", () => {
  const map = JSON.parse(fs.readFileSync(path.resolve("lib/lastmod.json"), "utf8")) as Record<string, string>;
  for (const calc of ALL_CALCULATORS) {
    const d = map[calc.href];
    assert.ok(d && /^\d{4}-\d{2}-\d{2}$/.test(d), `Missing lastmod for ${calc.href}`);
  }
  const uniqueDates = new Set(Object.values(map));
  assert.ok(uniqueDates.size >= 10, `Expected varied lastmod dates, got only ${uniqueDates.size}`);
});

test("CD-008: app/sitemap.ts does not dynamically stamp all URLs with new Date()", () => {
  const src = fs.readFileSync(path.resolve("app/sitemap.ts"), "utf8");
  assert.equal(src.includes("new Date()"), false);
});
