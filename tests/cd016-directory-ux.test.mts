import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { ALL_CALCULATORS } from "../lib/calculators.ts";
import { DIRECTORY_PAGE_SIZE, sortDirectoryCalculators } from "../lib/directorySort.ts";

const REPO = process.cwd();

test("CD-016: Directory pagination keeps initial DOM <= 60 cards and sort/descriptions cover all 325 tools", () => {
  assert.ok(DIRECTORY_PAGE_SIZE <= 60, `Expected DIRECTORY_PAGE_SIZE <= 60, got ${DIRECTORY_PAGE_SIZE}`);

  const descs = JSON.parse(fs.readFileSync(path.join(REPO, "lib", "calculatorDescriptions.json"), "utf8"));
  for (const calc of ALL_CALCULATORS) {
    assert.ok(typeof descs[calc.href] === "string" && descs[calc.href].length >= 20, `Missing description for ${calc.href}`);
  }

  const az = sortDirectoryCalculators(ALL_CALCULATORS, "az");
  assert.ok(az[0].name.localeCompare(az[az.length - 1].name) < 0);

  const za = sortDirectoryCalculators(ALL_CALCULATORS, "za");
  assert.ok(za[0].name.localeCompare(za[za.length - 1].name) > 0);

  const popular = sortDirectoryCalculators(ALL_CALCULATORS, "popular");
  assert.equal(popular[0].slug, "mortgage-calculator");

  const explorer = fs.readFileSync(path.join(REPO, "components", "CalculatorsExplorer.tsx"), "utf8");
  assert.match(explorer, /DIRECTORY_PAGE_SIZE/);
  assert.match(explorer, /aria-label="Sort calculators"/);
  assert.match(explorer, /DESCRIPTIONS/);

  const catGrid = fs.readFileSync(path.join(REPO, "components", "site", "CategoryInteractiveGrid.tsx"), "utf8");
  assert.match(catGrid, /DIRECTORY_PAGE_SIZE/);
  assert.match(catGrid, /aria-label="Sort category calculators"/);
  assert.match(catGrid, /DESCRIPTIONS/);
});
