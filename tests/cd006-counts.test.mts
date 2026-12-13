import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { ALL_CALCULATORS, CATEGORIES, TOTAL_CALCULATOR_COUNT } from "../lib/calculators.ts";

test("CD-006: canonical unique tool count is 325 and Health has 34", () => {
  assert.equal(TOTAL_CALCULATOR_COUNT, 325);
  assert.equal(ALL_CALCULATORS.length, 325);
  const health = CATEGORIES.find((c) => c.id === "health");
  assert.equal(health?.calculators.length, 34);
});

test("CD-006: zero stale 330+/341+ tool counts or Health 35 counts remain sitewide", () => {
  const filesToCheck = [
    "app/layout.tsx",
    "app/pages/about/page.tsx",
    "app/pages/blog/[slug]/page.tsx",
    "app/api/markdown/route.ts",
    "components/BlogDirectory.tsx",
    "components/CalculatorsExplorer.tsx",
    "components/flagship/CategoryDirectory.tsx",
    "components/flagship/HomeHero.tsx",
    "components/site/CategoryInteractiveGrid.tsx",
    "components/site/Footer.tsx",
    "components/site/HealthCategoryHub.tsx",
    "public/landing.html",
    "public/llms.txt",
    "public/tools.json",
  ];

  const staleRx = /\b(330\+|341\+|341 tools|341 calculators|35 Tools|35 tools|35 Calculators|"total_calculators":\s*340)\b/;
  for (const rel of filesToCheck) {
    const content = fs.readFileSync(path.resolve(rel), "utf8");
    const match = content.match(staleRx);
    assert.equal(match, null, `Found stale count "${match?.[0]}" in ${rel}`);
  }
});
