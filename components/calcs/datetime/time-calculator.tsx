"use client";

import React from "react";
import { CalcEngine } from "@/components/flagship/engine/CalcEngine";
import type { CalcConfig } from "@/components/flagship/engine/types";

export const timeCalculatorConfig: CalcConfig = {
  id: "time-calculator",
  title: "Time Calculator: Add & Subtract Hours and Minutes",
  fields: [
    { kind: "number", key: "h1", label: "Hours 1", default: 8, min: 0, max: 999 },
    { kind: "number", key: "m1", label: "Minutes 1", default: 45, min: 0, max: 59 },
    {
      kind: "choice",
      key: "op",
      label: "Arithmetic Operation",
      default: "add",
      segmented: true,
      options: [
        { label: "Add Time (+)", value: "add" },
        { label: "Subtract Time (−)", value: "sub" },
      ],
    },
    { kind: "number", key: "h2", label: "Hours 2", default: 3, min: 0, max: 999 },
    { kind: "number", key: "m2", label: "Minutes 2", default: 30, min: 0, max: 59 },
  ],
  presets: [
    { label: "Work Shift + Overtime (8h 45m + 3h 30m)", values: { h1: 8, m1: 45, op: "add", h2: 3, m2: 30 } },
    { label: "Full Flight Transit (12h 15m + 4h 45m)", values: { h1: 12, m1: 15, op: "add", h2: 4, m2: 45 } },
    { label: "Shift Minus Break (10h 00m − 1h 45m)", values: { h1: 10, m1: 0, op: "sub", h2: 1, m2: 45 } },
    { label: "Cross-Midnight Subtract (1h 15m − 3h 45m)", values: { h1: 1, m1: 15, op: "sub", h2: 3, m2: 45 } },
  ],
  compute: (vals) => {
    const h1 = Number(vals.h1) || 0;
    const m1 = Number(vals.m1) || 0;
    const h2 = Number(vals.h2) || 0;
    const m2 = Number(vals.m2) || 0;
    const op = vals.op === "sub" ? "sub" : "add";

    const totalM1 = h1 * 60 + m1;
    const totalM2 = h2 * 60 + m2;
    const rawNetM = op === "add" ? totalM1 + totalM2 : totalM1 - totalM2;
    const isNegative = rawNetM < 0;
    const absM = Math.abs(rawNetM);

    const resH = Math.floor(absM / 60);
    const resM = absM % 60;
    const decimalHours = rawNetM / 60;
    const sign = isNegative ? "−" : "";

    const mod24M = ((rawNetM % 1440) + 1440) % 1440;
    const clockH = Math.floor(mod24M / 60);
    const clockM = mod24M % 60;
    const clock24 = `${String(clockH).padStart(2, "0")}:${String(clockM).padStart(2, "0")}`;

    const chartData =
      absM === 0
        ? [{ name: "Zero Net Duration (0m)", value: 1, color: "#94a3b8" }]
        : [
            ...(resH > 0 ? [{ name: "Whole Hours (in mins)", value: resH * 60, color: "#10b981" }] : []),
            ...(resM > 0 ? [{ name: "Remainder Minutes", value: resM, color: "#3b82f6" }] : []),
          ];

    return {
      hero: {
        value: `${sign}${resH}h ${resM}m`,
        label: `Result of Time ${op === "add" ? "Addition" : "Subtraction"}`,
        sub: isNegative
          ? `${Math.abs(decimalHours).toFixed(2)} decimal hours earlier • 24h clock wrap: ${clock24}`
          : `Equivalent to ${decimalHours.toFixed(2)} decimal hours (${rawNetM.toLocaleString()} total minutes)`,
      },
      badge: {
        text: isNegative ? `Negative Delta (24h Clock: ${clock24})` : `${decimalHours.toFixed(2)} Decimal Hours`,
        tone: isNegative ? "warn" : "good",
      },
      rows: [
        { label: "Hours & Minutes (HH:MM)", value: `${sign}${resH} hrs ${resM} mins`, strong: true },
        { label: "Decimal Hours (Payroll)", value: `${decimalHours.toFixed(4)} hrs`, strong: true },
        { label: "Total Minutes", value: `${rawNetM.toLocaleString()} mins` },
        { label: "Total Seconds", value: `${(rawNetM * 60).toLocaleString()} secs` },
        { label: "24-Hour Clock Modulo", value: clock24 },
      ],
      secondary: [
        { label: "Time Operand 1", value: `${h1}h ${m1}m (${totalM1.toLocaleString()} mins)` },
        { label: "Operation", value: op === "add" ? "Addition (+)" : "Subtraction (−)" },
        { label: "Time Operand 2", value: `${h2}h ${m2}m (${totalM2.toLocaleString()} mins)` },
      ],
      chart: {
        type: "donut",
        title: "Minute Composition of Result",
        format: "num",
        data: chartData,
      },
      steps: [
        `Convert Time 1 to minutes: (${h1} × 60) + ${m1} = ${totalM1.toLocaleString()} minutes.`,
        `Convert Time 2 to minutes: (${h2} × 60) + ${m2} = ${totalM2.toLocaleString()} minutes.`,
        `Compute net minutes: ${totalM1.toLocaleString()} ${op === "add" ? "+" : "−"} ${totalM2.toLocaleString()} = ${rawNetM.toLocaleString()} minutes.`,
        `Convert back to hours and minutes: ${absM.toLocaleString()} ÷ 60 = ${resH} hrs with ${resM} mins remainder (${sign}${resH}h ${resM}m, or ${decimalHours.toFixed(2)} decimal hours).`,
      ],
      note: {
        text: "Time uses base-60 (sexagesimal) arithmetic: 60 minutes per hour and 60 seconds per minute. Payroll systems typically bill using Decimal Hours (Minutes ÷ 60).",
        tone: "neutral",
      },
    };
  },
};

export default function TimeCalculatorComponent() {
  return <CalcEngine config={timeCalculatorConfig} />;
}
