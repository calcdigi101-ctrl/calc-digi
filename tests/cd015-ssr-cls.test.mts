import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const REPO = process.cwd();

test("CD-015: Calculators isolate useQueryStates inside QuerySync Suspense boundaries for SSR-first HTML (no blank flash)", () => {
  const calcPage = fs.readFileSync(path.join(REPO, "components", "flagship", "CalcPage.tsx"), "utf8");
  assert.match(calcPage, /function CalculatorSkeleton\(\)/);
  assert.match(calcPage, /fallback=\{<CalculatorSkeleton \/>\}/);
  assert.doesNotMatch(calcPage, /fallback=\{<div className="mt-6 h-\[520px\]/);

  for (const rel of [
    "components/flagship/engine/CalcEngine.tsx",
    "components/flagship/mortgage/MortgageCalculator.tsx",
    "components/flagship/bmi/BmiCalculator.tsx",
  ]) {
    const src = fs.readFileSync(path.join(REPO, rel), "utf8");
    assert.doesNotMatch(src, /useQueryStates\(/, `${rel} should delegate URL state to isolated QuerySync`);
    assert.match(src, /<Suspense fallback=\{null\}>\s*<QuerySync/s, `${rel} must mount QuerySync inside Suspense fallback={null}`);
  }
});
