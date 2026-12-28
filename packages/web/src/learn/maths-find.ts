/**
 * Where a problem's text holds maths: `$…$` in a line, `$$…$$` for a formula of its own. This small part is in the
 * page's own chunk (`RichText`, visuals.tsx); what draws the formula (maths.tsx) is fetched only when a text has one.
 *
 * A dollar is also money (`$5 and $10`), a shell variable (`$HOME`), a template's `${x}`, a pattern's end. So:
 *
 * 1. Nothing in code (a fence, backticks) is maths, nor is `\$`.
 * 2. Pandoc's rule: the opening `$` has no space after it, the closing one no space before it and no digit after it.
 *    Stricter here: neither touches a word (`a$b$`, `$a$b`; `$n$th` and `$x$s` are allowed).
 * 3. What is between must read as maths (`looksMaths`): a TeX command, or letters, numbers and signs that are not
 *    words of a sentence, a lone name (`$HOME$`, `$total$`), a `{…}` of a template, or a cut-off expression (`$1/$`).
 *    A name may have an index (`$mean_j$`, `$AUC_A$`). A `$$…$$` on lines of its own needs less (`blockMaths`).
 */

export interface MathsPiece {
  readonly tex: string;
  readonly block: boolean;
}

/** Fences, code spans, an escaped dollar, `$$…$$`, `$…$`. A formula of its own may take several lines, never a blank one. */
const SCAN =
  /(^[ \t>]*(`{3,}|~{3,})[\s\S]*?(?:^[ \t>]*\2[`~]*[ \t]*$|(?![\s\S]))|(`+)(?!`)[\s\S]*?[^`]\3(?!`))|\\\$|(?<![\w$])\$\$(?!\$)((?:[^$\n]|\\\$|\n(?![ \t]*\n))+?)\$\$(?![\w$])|(?<![\w$])\$(?![\s$])((?:\\[^\n]|[^$\\\n`])*?)(?<!\s)\$(?!\$|(?!(?:th|st|nd|rd|s)\b)\w)/gm;

/** A formula without what only shapes it, for the tests below: spaces of TeX, dots in a row, a star or a sign as a power, `;` in f(x; y). */
const plain = (tex: string): string =>
  tex
    .replace(/\\[,;:! ]/g, " ")
    .replace(/(?<=[\d,+\s])\.{3}/g, "0")
    .replace(/\^[*+-](?![\w({])/g, "^2")
    .replace(/(?<=[a-zA-Z])\([^(){}]*\)/g, (call) => call.replace(/;/g, ","))
    .trim();

/** Whether what stands between two dollars is maths, not money, a shell line or a template. */
export function looksMaths(tex: string): boolean {
  // A sign named by itself: the mark of a new value, or what is done with two.
  if (/^(?:'{1,3}|[*+\-=<>])$/.test(tex)) return true;
  const t = plain(tex);
  if (t === "") return false;
  // A pattern's alternatives (`^a$|^b$`).
  if (/^[|)]+\(?\^/.test(t)) return false;
  if (/\\(?:[a-zA-Z]{2,}|[|{}])/.test(t)) return true;
  // No command in it: a formula in plain letters, or not a formula.
  if (!/[a-zA-Z0-9]/.test(t) || /["`;@?&\\]|^[{=)\],;:./!*]|[-+*/=(<>,;:.[{^_]$/.test(t)) return false;
  // Bars come in pairs at the ends (`|x|`); one alone is a pipe.
  if (/^\||\|$/.test(t) && t.split("|").length % 2 === 0) return false;
  if (/(?:^|[^\^_]){/.test(t) || t.split("{").length !== t.split("}").length) return false;
  // A shell's name in capitals (`HOME`, `MY_VAR`), but not one with an index (`Z_L`, `AUC_A`).
  if (/^[A-Z]{3,}(?!_[A-Z\d](?![A-Z_\d]))|^[A-Z]+_[A-Z_]{2,}/.test(t)) return false;
  if (/[a-zA-Z]{2,}[\s,]+[a-zA-Z]{2,}/.test(t)) return false;
  // One name alone: two letters, or any with an index of one sign (`mean_j`) or a letter's of any length (`x_max`).
  if (/^[A-Za-z]\w*[a-zA-Z]$/.test(t)) return /^[a-zA-Z]{2}$|^[a-zA-Z]_[a-zA-Z]+$|^[a-zA-Z]+_[a-zA-Z]$/.test(t);
  return t.split(/[([]/).length === t.split(/[)\]]/).length;
}

/**
 * A `$$…$$` on lines of its own is a formula by its place, so less is asked of it: a sign or a number in it, and none
 * of what a shell line, a template, a function's body between `$$` or a sentence has.
 */
const blockMaths = (tex: string): boolean => {
  const t = plain(tex);
  return looksMaths(tex) || (/[=<>+\-*/^_()|\d]/.test(t) && !/["`;@?&$]|(?:^|[^\^_\\]){|\|\||[a-zA-Z]{2,}\s+[a-zA-Z]{2,}|^[A-Z_]{3,}$/.test(t));
};

/**
 * A text cut into its maths and the Markdown around it, each piece left as one of Markdown's picture markers
 * (`[[img:<key><n>]]`), so it may stand in a table's cell, a list or a heading and Markdown never reads the `_` and
 * `*` inside it. `key` is one no picture of the text has.
 */
export function cutMaths(source: string): { readonly md: string; readonly maths: readonly MathsPiece[]; readonly key: string } {
  let key = "tex-";
  while (source.includes(`[[img:${key}`)) key = `x${key}`;
  const maths: MathsPiece[] = [];
  const mark = (tex: string, block: boolean) => `[[img:${key}${maths.push({ tex, block }) - 1}]]`;
  const md = source.replace(SCAN, (whole, code: string | undefined, _fence, _ticks, block: string | undefined, line: string | undefined, at: number) => {
    if (code !== undefined) return whole;
    if (whole === "\\$") return "$";
    const tex = block ?? line ?? "";
    if (block === undefined) return looksMaths(tex) ? mark(tex, false) : whole;
    // On lines of its own at the margin it is a paragraph of its own; in a list, a quote or a cell it stays there.
    const before = at === 0 || source[at - 1] === "\n";
    const after = /^[ \t]*(?:\n|$)/.test(source.slice(at + whole.length, at + whole.length + 40));
    if (!(before && after ? blockMaths(tex) : looksMaths(tex))) return whole;
    return before && after ? `\n\n${mark(tex, true)}\n\n` : mark(tex, true);
  });
  // A text with no maths is given back as it was, its `\$` too.
  return { md: maths.length === 0 ? source : md, maths, key };
}
