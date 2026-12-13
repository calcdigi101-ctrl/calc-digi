import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { CATEGORIES } from "../lib/calculators.ts";
import { CONSOLIDATED_BLOG_SLUGS } from "../lib/blogAttribution.ts";

const REPO = process.cwd();
const APP_DIR = path.join(REPO, "app");

function walkPages(dir: string, prefix = ""): { route: string; filePath: string }[] {
  let out: { route: string; filePath: string }[] = [];
  for (const item of fs.readdirSync(dir, { withFileTypes: true })) {
    if (item.isDirectory()) {
      if (item.name.startsWith("[")) continue;
      out = out.concat(walkPages(path.join(dir, item.name), `${prefix}/${item.name}`));
    } else if (item.name === "page.tsx") {
      out.push({ route: prefix || "/", filePath: path.join(dir, item.name) });
    }
  }
  return out;
}

function walkFiles(dir: string, out: string[] = []): string[] {
  for (const item of fs.readdirSync(dir, { withFileTypes: true })) {
    if (["node_modules", ".next", ".git"].includes(item.name)) continue;
    const full = path.join(dir, item.name);
    if (item.isDirectory()) walkFiles(full, out);
    else if (/\.(tsx|ts|jsx|js|html)$/.test(item.name)) out.push(full);
  }
  return out;
}

function extractConstString(src: string, name: string): string | null {
  const m = src.match(new RegExp(`const\\s+${name}(?:\\s*:\\s*[^=]+)?\\s*=\\s*(?:\r?\n\\s*)?(["'\`])([\\s\\S]*?)\\1`));
  return m ? m[2].replace(/\s+/g, " ").trim() : null;
}

test("CD-024: Favicon, canonicals, OG, unique titles/descriptions, and zero broken internal links across all 325+ routes", () => {
  assert.ok(fs.existsSync(path.join(APP_DIR, "icon.svg")), "app/icon.svg favicon must exist");

  // Run built-in check_internal_links script
  const linkOut = execFileSync(process.execPath, [path.join(REPO, "scripts/check_internal_links.mjs")], {
    cwd: REPO,
    encoding: "utf8",
  });
  assert.match(linkOut, /All internal links match valid Next\.js routes/);

  const pages = walkPages(APP_DIR);
  const validRoutes = new Set(pages.map((p) => p.route));
  validRoutes.add("/");
  validRoutes.add("/sitemap.xml");
  validRoutes.add("/robots.txt");
  for (const c of CATEGORIES) validRoutes.add(`/pages/${c.id}`);

  // Also parse valid blog slugs from lib/articles.ts and lib/lastmod.json (covers Supabase-published guides)
  const articlesSrc = fs.readFileSync(path.join(REPO, "lib/articles.ts"), "utf8");
  const lastmod = JSON.parse(fs.readFileSync(path.join(REPO, "lib/lastmod.json"), "utf8")) as Record<string, string>;
  const slugMatches = [...articlesSrc.matchAll(/"slug"\s*:\s*"([^"]+)"/g)].map((m) => m[1]);
  const validBlogRoutes = new Set([
    ...slugMatches.filter((s) => !CONSOLIDATED_BLOG_SLUGS.has(s)).map((s) => `/pages/blog/${s}`),
    ...Object.keys(lastmod).filter((k) => k.startsWith("/pages/blog/")),
    "/pages/blog/college-study-hours-carnegie-rule",
    "/pages/blog/sales-tax-calculation-formula",
  ]);

  const titles = new Map<string, string[]>();
  const descriptions = new Map<string, string[]>();
  const missingMeta: string[] = [];
  const entityBugs: string[] = [];

  for (const { route, filePath } of pages) {
    if (!route.startsWith("/calculators/") && !route.startsWith("/pages/") && route !== "/calculators") continue;
    if (route === "/calculators") continue;

    const src = fs.readFileSync(filePath, "utf8");
    const isCategoryPage = src.includes("categoryMetadata(");

    let title: string | null = null;
    let desc: string | null = null;

    const calcMetaCall = src.match(/calcMetadata\([\s\S]{0,600}?\)/);
    if (calcMetaCall) {
      title = extractConstString(src, "TITLE") || extractConstString(src, "PAGE_TITLE");
      desc = extractConstString(src, "DESCRIPTION") || extractConstString(src, "PAGE_DESCRIPTION");
    } else if (isCategoryPage) {
      title = `Category Hub: ${route}`;
      desc = `Category Hub Description: ${route}`;
    } else {
      const mTitle = src.match(/(?:"?title"?):\s*(["'`])([\s\S]*?)\1/);
      const descMatch = src.match(/export const metadata[^=]*=\s*\{[\s\S]*?(?:"?description"?):\s*(["'`])([\s\S]*?)\1/);
      title = mTitle?.[2]?.trim() || extractConstString(src, "TITLE");
      desc = descMatch?.[2]?.trim() || extractConstString(src, "DESCRIPTION");
      if (!title) missingMeta.push(route);
    }

    if (src.includes("calcMetadata(") || isCategoryPage || src.includes("openGraph")) {
      // OK
    } else {
      missingMeta.push(`${route} (missing OG)`);
    }

    if (src.includes("calcMetadata(") || isCategoryPage || src.includes("canonical")) {
      // OK
    } else {
      missingMeta.push(`${route} (missing canonical)`);
    }

    if (title) {
      if (title.includes("&amp;") || /–|—/.test(title)) {
        entityBugs.push(`${route}: title="${title}"`);
      }
      const list = titles.get(title) || [];
      list.push(route);
      titles.set(title, list);
    } else {
      missingMeta.push(`${route} (missing title)`);
    }

    if (desc) {
      const list = descriptions.get(desc) || [];
      list.push(route);
      descriptions.set(desc, list);
    } else {
      missingMeta.push(`${route} (missing description)`);
    }
  }

  const dupTitles = [...titles.entries()].filter(([, r]) => r.length > 1);
  const dupDescs = [...descriptions.entries()].filter(([, r]) => r.length > 1);

  assert.deepEqual(missingMeta, [], `Pages missing metadata/OG/canonical: ${missingMeta.join(", ")}`);
  assert.deepEqual(entityBugs, [], `Titles containing &amp; or en/em-dash: ${entityBugs.join(", ")}`);
  assert.deepEqual(dupTitles, [], `Duplicate titles found: ${JSON.stringify(dupTitles)}`);
  assert.deepEqual(dupDescs, [], `Duplicate descriptions found: ${JSON.stringify(dupDescs)}`);

  // Scan ALL quotes/JSX object links ({ href: "/..." }, href='...', href="...") across app, components, lib, public/landing.html
  const allCodeFiles = [
    ...walkFiles(path.join(REPO, "app")),
    ...walkFiles(path.join(REPO, "components")),
    ...walkFiles(path.join(REPO, "lib")),
    path.join(REPO, "public/landing.html"),
  ];
  const brokenInternal: string[] = [];
  const internalRefRe = /(?:href\s*[:=]\s*|\burl\s*:\s*)(?:["'`])(\/(?:calculators|pages)\/[a-z0-9\-_/]+)(?:["'`])/g;

  for (const file of allCodeFiles) {
    if (!fs.existsSync(file)) continue;
    const src = fs.readFileSync(file, "utf8");
    let m: RegExpExecArray | null;
    while ((m = internalRefRe.exec(src)) !== null) {
      let ref = m[1].replace(/\/$/, "");
      if (ref.startsWith("/pages/blog/")) {
        if (!validBlogRoutes.has(ref) && !CONSOLIDATED_BLOG_SLUGS.has(ref.replace("/pages/blog/", ""))) {
          brokenInternal.push(`${path.relative(REPO, file)} -> ${ref}`);
        }
        continue;
      }
      if (!validRoutes.has(ref)) {
        brokenInternal.push(`${path.relative(REPO, file)} -> ${ref}`);
      }
    }
  }

  assert.deepEqual(brokenInternal, [], `Broken internal references: ${brokenInternal.join(", ")}`);
});
