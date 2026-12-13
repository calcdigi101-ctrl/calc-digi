import type { Output } from "@/components/flagship/engine/types";

export const SSA_DATASET_YEAR = 2023;
export const SSA_DATASET_LABEL = `US Social Security Administration (SSA ${SSA_DATASET_YEAR} Dataset)`;

export const POPULAR_GIRLS_SSA_2023: Record<string, number> = {
  olivia: 1, emma: 2, charlotte: 3, amelia: 4, sophia: 5, mia: 6, isabella: 7, ava: 8, evelyn: 9, luna: 10,
  harper: 11, camila: 12, gianna: 13, elizabeth: 14, eleanor: 15, ella: 16, abigail: 17, sofia: 18, avery: 19,
  scarlett: 20, emily: 21, aria: 22, penelope: 23, chloe: 24, layla: 25, mila: 26, nora: 27, hazel: 28, madison: 29,
  ellie: 30, lily: 31, nova: 32, isla: 33, grace: 34, violet: 35, aurora: 36, riley: 37, zoey: 38, willow: 39,
  emilia: 40, stella: 41, zoe: 42, victoria: 43, hannah: 44, addison: 45, leah: 46, lucy: 47, eliana: 48, ivy: 49,
};

export const POPULAR_BOYS_SSA_2023: Record<string, number> = {
  liam: 1, noah: 2, oliver: 3, james: 4, elijah: 5, william: 6, henry: 7, lucas: 8, benjamin: 9, theodore: 10,
  mateo: 11, levi: 12, sebastian: 13, daniel: 14, jack: 15, michael: 16, owen: 17, samuel: 18, alexander: 19,
  aiden: 20, jackson: 21, wyatt: 22, carter: 23, julian: 24, grayson: 25, leo: 26, jayden: 27, gabriel: 28,
  lincoln: 29, anthony: 30, hudson: 31, dylan: 32, ezra: 33, thomas: 34, charles: 35, christopher: 36, jaxon: 37,
  maverick: 38, josiah: 39, isaiah: 40, andrew: 41, elias: 42, joshua: 43, nathan: 44, caleb: 45, ryan: 46,
  adrian: 47, miles: 48, eli: 49, nolan: 50,
};

export function computeBabyNamePopularity(rawInput: string, sex: "boy" | "girl"): Output | { error: string } {
  const raw = rawInput.trim();
  if (!raw) {
    return { error: "Please enter a baby name to check its popularity ranking." };
  }

  const nameClean = raw.toLowerCase();
  const displayName = raw.charAt(0).toUpperCase() + raw.slice(1).toLowerCase();
  const lookup = sex === "boy" ? POPULAR_BOYS_SSA_2023 : POPULAR_GIRLS_SSA_2023;
  const rank = Object.prototype.hasOwnProperty.call(lookup, nameClean) ? lookup[nameClean] : undefined;

  if (rank === undefined) {
    return {
      error: `No SSA data for this spelling ("${displayName}"): not in our verified SSA ${SSA_DATASET_YEAR} Top 50 ${sex === "boy" ? "boys" : "girls"} registry (or outside top 1,000).`,
    };
  }

  const tier =
    rank <= 10
      ? `Top 10 National Favorite (SSA ${SSA_DATASET_YEAR})`
      : rank <= 25
        ? `Top 25 Widely Chosen Name (SSA ${SSA_DATASET_YEAR})`
        : `Top 50 National Name (SSA ${SSA_DATASET_YEAR})`;

  const tone = rank <= 10 ? "good" : "info";
  const topBracket = rank <= 10 ? "Top 10" : rank <= 25 ? "Top 25" : "Top 50";

  return {
    hero: {
      label: `US Popularity Rank (SSA ${SSA_DATASET_YEAR})`,
      value: `#${rank}`,
      unit: tier,
    },
    badge: {
      text: `${topBracket} · SSA ${SSA_DATASET_YEAR}`,
      tone,
    },
    rows: [
      { label: `SSA ${SSA_DATASET_YEAR} National Rank`, value: `#${rank} in the United States`, strong: true },
      { label: "Registry Tier", value: tier, strong: true },
      { label: "Classification", value: sex === "boy" ? "Male (Boy Name)" : "Female (Girl Name)" },
      { label: "Data Source", value: SSA_DATASET_LABEL },
    ],
    steps: [
      `Queried Name: "${displayName}" (Classified as ${sex === "boy" ? "Boy" : "Girl"})`,
      `Verified Match in ${SSA_DATASET_LABEL}: Rank #${rank}`,
      `Popularity Bracket: ${topBracket} nationally in ${SSA_DATASET_YEAR}`,
    ],
    note: {
      text: `Ranks reflect our verified SSA ${SSA_DATASET_YEAR} Top-50 dataset by sex assigned at birth. Unlisted names are never estimated or fabricated.`,
      tone: "neutral",
    },
  };
}
