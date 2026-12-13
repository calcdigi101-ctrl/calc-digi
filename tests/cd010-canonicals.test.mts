import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const REPO = process.cwd();

function walkPages(dir: string, out: string[] = []): string[] {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walkPages(full, out);
    else if (entry.name === "page.tsx") out.push(full);
  }
  return out;
}

test("CD-010: Every app/**/page.tsx route defines a clean canonical without query params or trailing slashes", () => {
  const pages = walkPages(path.join(REPO, "app"));
  const categoryHelper = fs.readFileSync(path.join(REPO, "components", "site", "CategoryLanding.tsx"), "utf8");
  assert.match(
    categoryHelper,
    /alternates:\s*\{\s*canonical:\s*path\s*\}/s,
    "CategoryLanding.tsx categoryMetadata must define clean canonical without query strings"
  );

  const missing: string[] = [];
  const invalidCanonical: string[] = [];

  for (const page of pages) {
    const rel = path.relative(path.join(REPO, "app"), page).replace(/\\/g, "/");
    if (rel === "page.tsx" || rel === "not-found.tsx") continue;

    const text = fs.readFileSync(page, "utf8");
    const usesCanonical =
      /["']?alternates["']?\s*:\s*\{[^}]*["']?canonical["']?\s*:/s.test(text) ||
      /calcMetadata\s*\(/.test(text) ||
      /categoryMetadata\s*\(/.test(text);

    if (!usesCanonical) {
      missing.push(rel);
      continue;
    }

    for (const m of text.matchAll(/["']?canonical["']?\s*:\s*([`"'$][^,\n}]+)/g)) {
      const expr = m[1].trim();
      if (expr.includes("?") || /\/["'`]$/.test(expr)) {
        invalidCanonical.push(`${rel}: ${expr}`);
      }
    }
  }

  assert.deepEqual(missing, [], `Pages missing alternates.canonical: ${missing.join(", ")}`);
  assert.deepEqual(invalidCanonical, [], `Pages with query/trailing-slash canonicals: ${invalidCanonical.join(", ")}`);
  assert.ok(pages.length >= 350, `Expected >=350 route pages, got ${pages.length}`);
});
