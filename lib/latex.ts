import katex from "katex";

/**
 * Recover common LaTeX commands if a single backslash inside a JS string
 * literal had been interpreted as a control character (\t, \f, \r, \b, \v).
 */
export function recoverLatexControlEscapes(input: string): string {
  return input
    .replace(/\t(?=(ext|imes|heta|an|anh|au|o|ilde|op|riangle)\b)/g, "\\t")
    .replace(/\f(?=(rac|orall|lat)\b)/g, "\\f")
    .replace(/\r(?=(ight|ho|ceil|floor|ightarrow|Rightarrow)\b)/g, "\\r")
    .replace(/\u0008(?=(eta|ar|inom|egin|ot|ullet|oxed)\b)/g, "\\b")
    .replace(/\u000b(?=(ec|ar|arepsilon|arphi|dots|ee)\b)/g, "\\v");
}

export function looksLikeLatex(text: string): boolean {
  const s = recoverLatexControlEscapes(text);
  return (
    /\\(?:text|frac|times|cdot|left|right|sum|sqrt|Delta|pi|theta|rho|circ|quad|approx|le|ge|iff|rightarrow|implies|lfloor|rfloor|pm|bmod|pmod|ln|log|sin|cos|tan|%|\$|_|{|})/.test(
      s
    ) ||
    /[_^]\{?[-+a-zA-Z0-9]+\}?/.test(s)
  );
}

export function isInlineMathExpression(text: string): boolean {
  const t = text.trim();
  if (t.length === 0 || t.length >= 28) return false;
  return !/[=\n]|\\frac|\\sum|\\int|\\left|\\rightarrow|\\implies|\\quad/.test(t);
}

export function renderLatexToHtml(
  raw: string,
  opts: { displayMode?: boolean } = {}
): { html: string; isLatex: boolean } {
  const normalized = recoverLatexControlEscapes(raw).trim();
  if (!looksLikeLatex(normalized)) {
    return { html: "", isLatex: false };
  }
  const html = katex.renderToString(normalized, {
    displayMode: opts.displayMode ?? !isInlineMathExpression(normalized),
    throwOnError: false,
    strict: false,
    output: "html",
  });
  return { html, isLatex: true };
}
