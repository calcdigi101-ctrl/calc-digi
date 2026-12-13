export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://www.calcdigi.com";

export const SUPPORT_EMAIL = "support@calcdigi.com";
export const FORMULAS_EMAIL = "formulas@calcdigi.com";
export const PRIVACY_EMAIL = "privacy@calcdigi.com";

export const SOCIAL_PROFILES = [
  { label: "X (Twitter)", href: "https://x.com/CalcDigi" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/calc-digi-b684a6449/" },
  { label: "Instagram", href: "https://www.instagram.com/calc.digi" },
  { label: "GitHub", href: "https://github.com/calcdigi101-ctrl/calcdigi-core-calculators" },
  { label: "Product Hunt", href: "https://www.producthunt.com/@calcdigi" },
] as const;

export function buildReportErrorUrl(toolPath?: string): string {
  const clean = (toolPath || "").replace(/^https?:\/\/(?:www\.)?calcdigi\.com/, "");
  const params = new URLSearchParams({ topic: "Bug Report" });
  if (clean && clean !== "/") params.set("tool", clean);
  return `/pages/contact?${params.toString()}`;
}
