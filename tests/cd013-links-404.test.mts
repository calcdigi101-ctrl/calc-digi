import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const REPO = process.cwd();

test("CD-013: Homepage footer legal links are crawlable <a href> anchors synced into lib/landingHtml.ts", () => {
  const html = fs.readFileSync(path.join(REPO, "public", "landing.html"), "utf8");
  const syncedRaw = fs.readFileSync(path.join(REPO, "lib", "landingHtml.ts"), "utf8");
  const synced = syncedRaw.replace(/\\"/g, '"');

  for (const href of ["/pages/about", "/pages/contact", "/pages/privacy-policy", "/pages/terms-of-service", "/pages/disclaimer"]) {
    assert.ok(html.includes(`href="${href}"`), `public/landing.html missing <a href="${href}">`);
    assert.ok(synced.includes(`href="${href}"`), `lib/landingHtml.ts missing <a href="${href}"> (run sync_landing_html)`);
  }

  for (const oldBtn of ["openLegalModal('privacy')", "openLegalModal('terms')", "openLegalModal('disclaimer')", "openLegalModal('contact')"]) {
    assert.ok(!html.includes(oldBtn), `public/landing.html still has non-crawlable ${oldBtn}`);
  }

  assert.ok(html.includes('id="faq"'), "landing.html missing #faq section target");
  assert.ok(html.includes('id="guides"'), "landing.html missing #guides section target");
});

test("CD-013: app/not-found.tsx produces single-brand title without duplicate CalcDigi", () => {
  const notFound = fs.readFileSync(path.join(REPO, "app", "not-found.tsx"), "utf8");
  assert.match(notFound, /title:\s*["']Page Not Found["']/);
  assert.doesNotMatch(notFound, /title:\s*["']Page Not Found \| CalcDigi["']/);
});
