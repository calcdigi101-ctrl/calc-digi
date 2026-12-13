import type { Field, Output } from "@/components/flagship/engine/types";

export interface NumberValidationResult {
  ok: boolean;
  value?: number;
  error?: string;
}

const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

/**
 * Shared validation helper for numeric calculator inputs (required, finite, integer, min/max).
 */
export function validateNumberInput(
  raw: unknown,
  opts: {
    label: string;
    min?: number;
    max?: number;
    integer?: boolean;
    optional?: boolean;
    nonNegative?: boolean;
  }
): NumberValidationResult {
  const s = typeof raw === "number" ? String(raw) : String(raw ?? "").trim();
  if (s === "") {
    if (opts.optional) return { ok: true, value: 0 };
    return { ok: false, error: `${opts.label} is required` };
  }

  const n = Number(s);
  if (!Number.isFinite(n)) {
    return { ok: false, error: `Enter a valid number for ${opts.label}` };
  }
  if (opts.integer && !Number.isInteger(n)) {
    return { ok: false, error: `${opts.label} must be a whole number` };
  }
  if (opts.nonNegative && n < 0) {
    return { ok: false, error: `${opts.label} cannot be negative` };
  }

  if (
    (opts.min !== undefined && n < opts.min) ||
    (opts.max !== undefined && n > opts.max)
  ) {
    const range =
      opts.min !== undefined && opts.max !== undefined
        ? `between ${opts.min.toLocaleString()} and ${opts.max.toLocaleString()}`
        : opts.min !== undefined
          ? `at least ${opts.min.toLocaleString()}`
          : `at most ${opts.max!.toLocaleString()}`;
    return { ok: false, error: `${opts.label} must be ${range}` };
  }

  return { ok: true, value: n };
}

/**
 * Check whether an HTML date string (YYYY-MM-DD) parses as a real calendar date.
 */
export function isValidIsoDate(s: string): boolean {
  if (!DATE_RE.test(s)) return false;
  const [y, m, d] = s.split("-").map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d));
  return (
    dt.getUTCFullYear() === y &&
    dt.getUTCMonth() === m - 1 &&
    dt.getUTCDate() === d
  );
}

/**
 * Validate chronological order: start date <= end (as-of) date.
 */
export function validateDateOnOrBefore(
  birthDate: string,
  asOfDate: string
): string | undefined {
  if (!isValidIsoDate(birthDate)) return "Enter a valid Date of Birth";
  if (!isValidIsoDate(asOfDate)) return "Enter a valid As-Of Date";
  if (birthDate > asOfDate) {
    return "Date of birth cannot be after the Age As Of date";
  }
  return undefined;
}

/**
 * Convert temperature to Kelvin and enforce physical absolute zero (>= 0 K).
 */
export function toKelvinChecked(
  value: number,
  unit: "C" | "F" | "K" | "R"
): { ok: true; celsius: number; kelvin: number } | { ok: false; error: string } {
  if (!Number.isFinite(value)) {
    return { ok: false, error: "Enter a valid finite temperature" };
  }
  let celsius = value;
  if (unit === "F") celsius = (value - 32) * (5 / 9);
  else if (unit === "K") celsius = value - 273.15;
  else if (unit === "R") celsius = (value - 491.67) * (5 / 9);

  const kelvin = celsius + 273.15;
  if (kelvin < -1e-9) {
    return {
      ok: false,
      error:
        "Temperature cannot be below absolute zero (-273.15 °C / -459.67 °F / 0 K).",
    };
  }
  return { ok: true, celsius, kelvin: Math.max(0, kelvin) };
}

export function gpaMaxForWeighting(weighting: string): number {
  if (weighting === "ap") return 5.0;
  if (weighting === "honors") return 4.5;
  return 4.0;
}

export function validateGpaAgainstScale(
  gpa: number,
  weighting: string
): string | undefined {
  const maxScale = gpaMaxForWeighting(weighting);
  if (!Number.isFinite(gpa) || gpa < 0 || gpa > maxScale) {
    return `Current Cumulative GPA must be between 0.0 and ${maxScale.toFixed(1)} on the selected scale`;
  }
  return undefined;
}

export type PercentChangeResult =
  | {
      ok: true;
      diff: number;
      pctChange: number;
      isIncrease: boolean;
      ratio: number;
    }
  | { ok: false; error: string };

export function computePercentageChangeSafe(
  fromVal: number,
  toVal: number
): PercentChangeResult {
  if (!Number.isFinite(fromVal) || !Number.isFinite(toVal)) {
    return { ok: false, error: "Enter valid numeric values" };
  }
  if (fromVal === 0) {
    return { ok: false, error: "Undefined: percent change from zero" };
  }
  const diff = toVal - fromVal;
  const pctChange = (diff / fromVal) * 100;
  if (!Number.isFinite(pctChange)) {
    return { ok: false, error: "Undefined: percent change out of bounds" };
  }
  return {
    ok: true,
    diff,
    pctChange,
    isIncrease: diff >= 0,
    ratio: diff / fromVal,
  };
}

/**
 * Guard CalcEngine outputs against NaN / Infinity leaks anywhere in hero/rows/steps.
 */
export function hasUnsafeNumericOutput(output: Output): boolean {
  const badToken = (s: unknown) =>
    typeof s === "string" &&
    (/\bNaN\b/.test(s) || /\b-?Infinity\b/.test(s));

  if (badToken(output.hero?.value) || badToken(output.hero?.unit) || badToken(output.hero?.sub)) {
    return true;
  }
  for (const r of output.rows ?? output.secondary ?? []) {
    if (badToken(r.value) || badToken(r.label)) return true;
  }
  for (const s of output.steps ?? []) {
    if (badToken(s)) return true;
  }
  return false;
}

export function validateFieldBySpec(
  field: Field,
  raw: unknown
): string | undefined {
  if (field.kind === "number") {
    const res = validateNumberInput(raw, {
      label: field.label,
      min: field.min,
      max: field.max,
      integer: field.integer,
      optional: field.optional,
    });
    return res.ok ? undefined : res.error;
  }
  if (field.kind === "date") {
    const s = String(raw ?? "").trim();
    if (!isValidIsoDate(s)) return "Enter a valid date";
  }
  return undefined;
}
