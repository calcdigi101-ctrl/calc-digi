import { test } from "node:test";
import assert from "node:assert/strict";
import { computeBabyNamePopularity, SSA_DATASET_YEAR } from "../lib/babyNames.ts";

test("CD-002: Xqzwkj and 5 nonsense/unknown strings return explicit error with no rank and no chart", () => {
  const unknownInputs = ["Xqzwkj", "Zzzqqx", "Klmnp9", "Plmokn", "Qazwsx", "Xyznoname"];
  for (const input of unknownInputs) {
    for (const sex of ["boy", "girl"] as const) {
      const out = computeBabyNamePopularity(input, sex);
      assert.ok("error" in out, `Expected error for "${input}" (${sex})`);
      assert.match(out.error, /No SSA data for this spelling/i);
      assert.equal("hero" in out, false);
      assert.equal("chart" in out, false);
    }
  }
});

test("CD-002: known names return exact verified rank for the labelled SSA dataset year", () => {
  const liam = computeBabyNamePopularity("Liam", "boy");
  assert.ok(!("error" in liam), "Expected Liam to succeed");
  assert.equal(liam.hero?.value, "#1");
  assert.ok(liam.hero?.label.includes(String(SSA_DATASET_YEAR)));
  assert.equal("chart" in liam, false);

  const olivia = computeBabyNamePopularity("olivia", "girl");
  assert.ok(!("error" in olivia), "Expected Olivia to succeed");
  assert.equal(olivia.hero?.value, "#1");
  assert.equal(olivia.badge?.text, `Top 10 · SSA ${SSA_DATASET_YEAR}`);
});
