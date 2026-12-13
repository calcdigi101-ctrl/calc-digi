import { test } from "node:test";
import assert from "node:assert/strict";
import {
  ALL_CALCULATORS,
  CATEGORIES,
  TOTAL_CALCULATOR_COUNT,
  buildUniqueCalculators,
  filterDirectoryCalculators,
  formatShowingCount,
} from "../lib/calculators.ts";

test("CD-001: unique canonical list contains 325 tools with zero duplicate hrefs", () => {
  const unique = buildUniqueCalculators(CATEGORIES);
  assert.equal(unique.length, 325);
  assert.equal(ALL_CALCULATORS.length, 325);
  assert.equal(TOTAL_CALCULATOR_COUNT, 325);
  assert.equal(new Set(unique.map((c) => c.href)).size, 325);
});

test('CD-001: search "social security" returns exactly 1 card and singular grammar', () => {
  const results = filterDirectoryCalculators(ALL_CALCULATORS, CATEGORIES, "all", "social security");
  assert.equal(results.length, 1);
  assert.equal(results[0]?.href, "/calculators/finance/social-security-calculator");
  assert.equal(formatShowingCount(results.length, ALL_CALCULATORS.length), "Showing 1 calculator (of 325)");
});

test('CD-001: "baby" filter returns exactly 8 unique cards with unique href keys', () => {
  const results = filterDirectoryCalculators(ALL_CALCULATORS, CATEGORIES, "baby", "");
  assert.equal(results.length, 8);
  assert.equal(new Set(results.map((c) => c.href)).size, 8);
  assert.equal(formatShowingCount(results.length, ALL_CALCULATORS.length), "Showing 8 of 325 calculators");
});

test("CD-001: every category filter renders zero duplicates and matches its category list count", () => {
  for (const cat of CATEGORIES) {
    const filtered = filterDirectoryCalculators(ALL_CALCULATORS, CATEGORIES, cat.id, "");
    const expectedHrefs = new Set(cat.calculators.map((c) => c.href));
    assert.equal(filtered.length, expectedHrefs.size, `Category ${cat.id} count mismatch`);
    assert.equal(new Set(filtered.map((c) => c.href)).size, filtered.length, `Category ${cat.id} leaked duplicates`);
    assert.equal(
      formatShowingCount(filtered.length, ALL_CALCULATORS.length),
      filtered.length === 1
        ? `Showing 1 calculator (of ${ALL_CALCULATORS.length})`
        : `Showing ${filtered.length} of ${ALL_CALCULATORS.length} calculators`
    );
  }
});
