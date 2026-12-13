import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { renderLatexToHtml } from "../lib/latex.ts";

test("CD-005: sampled LaTeX formulas typeset cleanly with KaTeX and contain zero broken tokens", () => {
  const samples = [
    String.raw`\text{BMI} = \frac{\text{Weight (kg)}}{[\text{Height (m)}]^2}`,
    String.raw`M = P \left[ \frac{r(1+r)^n}{(1+r)^n - 1} \right]`,
    String.raw`\text{Cumulative GPA} = \frac{\sum (\text{Grade Points} \times \text{Credit Hours})}{\sum \text{Total Credit Hours}}`,
    String.raw`V = I \times R \quad \iff \quad I = \frac{V}{R} \quad \iff \quad R = \frac{V}{I}`,
    String.raw`T_{^\circ\text{F}} = \left( T_{^\circ\text{C}} \times \frac{9}{5} \right) + 32`,
    String.raw`\text{Percentage Change (\%)} = \left( \frac{\text{New Value} - \text{Original Value}}{\text{Original Value}} \right) \times 100`,
  ];

  for (const expr of samples) {
    const { html, isLatex } = renderLatexToHtml(expr);
    assert.equal(isLatex, true, `Expected LaTeX detection for ${expr}`);
    assert.ok(html.includes("katex"), "Expected KaTeX markup");
    const visibleText = html.replace(/<[^>]+>/g, "");
    assert.equal(
      /(?<![a-zA-Z])ext\{|(?<![a-zA-Z])rac\{|(?<![a-zA-Z])imes\b|(?<![a-zA-Z])ight\)/.test(visibleText),
      false,
      `Found broken LaTeX tokens in rendered output: ${visibleText}`
    );
  }
});

test("CD-005: zero single-backslash corrupted LaTeX strings remain across app/calculators", () => {
  const root = path.resolve("app/calculators");
  const walk = (d: string, out: string[] = []): string[] => {
    for (const f of fs.readdirSync(d)) {
      const p = path.join(d, f);
      if (fs.statSync(p).isDirectory()) walk(p, out);
      else if (/\.tsx$/.test(f)) out.push(p);
    }
    return out;
  };

  for (const file of walk(root)) {
    const content = fs.readFileSync(file, "utf8");
    for (const m of content.matchAll(/<Formula>([\s\S]*?)<\/Formula>/g)) {
      for (const sm of m[1].matchAll(/\{(["'])([\s\S]*?)\1\}/g)) {
        const rawLiteral = sm[2];
        if (rawLiteral === "\\n") continue;
        assert.equal(
          /(?<!\\)\\(?![\\"'])/.test(rawLiteral),
          false,
          `Unescaped single backslash in ${path.relative(root, file)}: ${rawLiteral}`
        );
      }
    }
  }
});
