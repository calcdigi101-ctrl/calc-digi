import { test } from "node:test";
import assert from "node:assert/strict";
import {
  computePercentageChangeSafe,
  gpaMaxForWeighting,
  hasUnsafeNumericOutput,
  toKelvinChecked,
  validateDateOnOrBefore,
  validateGpaAgainstScale,
  validateNumberInput,
} from "../lib/validation.ts";

test("CD-003: shared validateNumberInput enforces required, finite, integer, min/max", () => {
  assert.equal(validateNumberInput("", { label: "Rate" }).ok, false);
  assert.equal(validateNumberInput("", { label: "Extra", optional: true }).value, 0);
  assert.equal(validateNumberInput("abc", { label: "Rate" }).ok, false);
  assert.equal(validateNumberInput("Infinity", { label: "Rate" }).ok, false);
  assert.equal(validateNumberInput("3.5", { label: "Years", integer: true }).ok, false);
  assert.equal(validateNumberInput("-1", { label: "Price", min: 0 }).ok, false);
  assert.equal(validateNumberInput("0", { label: "Price", min: 0 }).value, 0);
});

test("CD-003: Percentage change from 0 to 125 returns explicit undefined error", () => {
  const res = computePercentageChangeSafe(0, 125);
  assert.equal(res.ok, false);
  if (!res.ok) {
    assert.match(res.error, /Undefined: percent change from zero/i);
  }
  const okRes = computePercentageChangeSafe(100, 125);
  assert.equal(okRes.ok, true);
  if (okRes.ok) assert.equal(okRes.pctChange, 25);
});

test("CD-003: Age Calculator rejects future DOB after as-of date", () => {
  const err = validateDateOnOrBefore("2030-01-01", "2026-12-13");
  assert.ok(err && /cannot be after/i.test(err));
  assert.equal(validateDateOnOrBefore("1995-06-15", "2026-12-13"), undefined);
});

test("CD-003: Temperature converter blocks values below absolute zero across all scales", () => {
  const cErr = toKelvinChecked(-500, "C");
  assert.equal(cErr.ok, false);
  const fErr = toKelvinChecked(-500, "F");
  assert.equal(fErr.ok, false);
  const kErr = toKelvinChecked(-1, "K");
  assert.equal(kErr.ok, false);
  const rErr = toKelvinChecked(-1, "R");
  assert.equal(rErr.ok, false);

  const absZero = toKelvinChecked(-273.15, "C");
  assert.equal(absZero.ok, true);
  if (absZero.ok) assert.equal(absZero.kelvin, 0);
});

test("CD-003: GPA validates against selected 4.0 / 4.5 / 5.0 scale", () => {
  assert.equal(gpaMaxForWeighting("standard"), 4.0);
  assert.equal(gpaMaxForWeighting("honors"), 4.5);
  assert.equal(gpaMaxForWeighting("ap"), 5.0);
  assert.ok(validateGpaAgainstScale(9.0, "standard"));
  assert.ok(validateGpaAgainstScale(4.5, "standard"));
  assert.equal(validateGpaAgainstScale(3.8, "standard"), undefined);
  assert.equal(validateGpaAgainstScale(4.5, "honors"), undefined);
});

test("CD-003: output guard detects NaN and Infinity tokens", () => {
  assert.equal(
    hasUnsafeNumericOutput({ hero: { label: "Test", value: "NaN%" } }),
    true
  );
  assert.equal(
    hasUnsafeNumericOutput({ hero: { label: "Test", value: "Infinity" } }),
    true
  );
  assert.equal(
    hasUnsafeNumericOutput({ hero: { label: "Test", value: "25.00%" } }),
    false
  );
});
