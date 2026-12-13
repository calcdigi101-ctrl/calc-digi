"use client";

import { CalcEngine } from "@/components/flagship/engine/CalcEngine";
import type { CalcConfig } from "@/components/flagship/engine/types";
import { computeBabyNamePopularity, SSA_DATASET_YEAR } from "@/lib/babyNames";

export const config: CalcConfig = {
  id: "baby-name-popularity-calc",
  title: `Baby Name Popularity & Rank Calculator (SSA ${SSA_DATASET_YEAR})`,
  presets: [
    { label: "Top #1 Boy: Liam", values: { name: "Liam", sex: "boy" } },
    { label: "Top #1 Girl: Olivia", values: { name: "Olivia", sex: "girl" } },
    { label: "Top 10 Boy: Theodore", values: { name: "Theodore", sex: "boy" } },
    { label: "Modern Top 50: Aurora", values: { name: "Aurora", sex: "girl" } },
    { label: "Classic Top 50: Miles", values: { name: "Miles", sex: "boy" } },
  ],
  fields: [
    {
      kind: "text",
      key: "name",
      label: "Enter Baby Name",
      default: "Theodore",
      hint: `Checks verified SSA ${SSA_DATASET_YEAR} Top 50 names (e.g. Liam, Olivia, Noah, Charlotte, Ezra, Hazel)`,
    },
    {
      kind: "choice",
      key: "sex",
      label: "Gender Classification",
      default: "boy",
      segmented: true,
      options: [
        { value: "boy", label: "Boy Name" },
        { value: "girl", label: "Girl Name" },
      ],
    },
  ],
  compute(values) {
    const raw = String(values.name || "");
    const sex = String(values.sex || "boy") === "girl" ? "girl" : "boy";
    return computeBabyNamePopularity(raw, sex);
  },
};

export default function BabyNamePopularityCalculator() {
  return <CalcEngine config={config} />;
}
