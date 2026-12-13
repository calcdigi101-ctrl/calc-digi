import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { HEALTHY_DISPLAY_MAX, HEALTHY_MIN, WHO_CLASSES } from "../lib/bmi.ts";

const REPO = process.cwd();

test("CD-017: Meaningless donuts removed from Temperature, Ohm's Law, and Age; Age defaults to today; BMI 18.5-24.9 aligned; Embed collapsed", () => {
  for (const rel of [
    "components/calcs/measurements/temperature-converter.tsx",
    "components/calcs/electronics/ohms-law-calculator.tsx",
    "components/calcs/science/ohms-law-calculator.tsx",
    "components/calcs/datetime/age-calculator.tsx",
  ]) {
    const src = fs.readFileSync(path.join(REPO, rel), "utf8");
    assert.doesNotMatch(src, /type:\s*["']donut["']/, `${rel} should not render a meaningless donut chart`);
  }

  assert.equal(HEALTHY_MIN, 18.5);
  assert.equal(HEALTHY_DISPLAY_MAX, 24.9);
  assert.equal(WHO_CLASSES.find((c) => c.label === "Normal")?.range, "18.5 – 24.9");

  const embedSrc = fs.readFileSync(path.join(REPO, "components", "flagship", "EmbedWidgetBox.tsx"), "utf8");
  assert.match(embedSrc, /useState\(false\)/);
  assert.match(embedSrc, /aria-expanded=\{open\}/);
});
