/**
 * The markers Learn content's Markdown holds (plan D8; docs/learn/launch/F2-dryrun.md §3.5, F3-media.md §3.1):
 * `[[visual:<id>]]` names one of the item's dry runs, `[[img:<key>]]` one of its pictures, and `[[code-tabs]]` the
 * place an editorial's reference code goes. A marker inside code (a fenced block or an inline span) is literal text,
 * as the brand Markdown and the content gates read it.
 *
 * A page that draws visuals and pictures asks for them (`embeds=1`) and gets the markers. Everything else (the old
 * practice pages, Sahayak, the library, quiz explanations, console previews) gets the text from `withMarkerAlt`: each
 * visual or picture marker as its alt text, escaped, so no client ever shows a raw marker (VF17, VS17).
 *
 * Pure, so it is exported from `browser.ts` as well as `index.ts`.
 */
import type { TextLanguage } from "./text-language.js";

/** A dry run's id as a marker names it: lowercase letters, digits and hyphens (what the brand Markdown draws). */
export const VISUAL_ID = /^[a-z0-9-]{1,80}$/;
/** A picture's key as a marker names it (F3 §3.1, `media[].key`). */
export const IMG_KEY = /^[a-z0-9-]{1,40}$/;

/** Each `[[visual:<id>]]`, the id captured. Global: for `replace` and `matchAll`, never `test` or `exec`. */
export const VISUAL_MARKER = /\[\[visual:([a-z0-9-]{1,80})\]\]/g;
/** Each `[[img:<key>]]`, the key captured. Global, as VISUAL_MARKER. */
export const IMG_MARKER = /\[\[img:([a-z0-9-]{1,40})\]\]/g;
/** Each `[[code-tabs]]`. Global, as VISUAL_MARKER. */
export const CODE_TABS_MARKER = /\[\[code-tabs\]\]/g;

/**
 * Anything shaped like a marker: a visual or picture marker whatever its name holds (up to the closing brackets, on
 * one line), so one whose name breaks the rules is still found, and turned into nothing rather than shown raw.
 */
const ANY_MARKER = /\[\[(?:(visual|img):([^[\]\n]*)|code-tabs)\]\]/g;

/**
 * A piece of Markdown, in order: text, or one marker. `text` is the piece as written, so the pieces joined give the
 * Markdown back. A marker's `id` or `key` is its name as written; a name that breaks VISUAL_ID or IMG_KEY names
 * nothing.
 */
export type MarkerPart =
  | { readonly kind: "text"; readonly text: string }
  | { readonly kind: "visual"; readonly id: string; readonly text: string }
  | { readonly kind: "img"; readonly key: string; readonly text: string }
  | { readonly kind: "code-tabs"; readonly text: string };

/** A fence's opening or closing line: up to three spaces, then three or more backticks or tildes. */
const FENCE = /^ {0,3}(`{3,}|~{3,})/;

/**
 * Inline code spans in `md[start, end)`, one paragraph: a run of backticks opens a span that the next run of the same
 * length closes; a run that nothing closes is literal. In time linear in the text: each length's runs are walked once.
 */
function codeSpans(md: string, start: number, end: number, out: [number, number][]): void {
  const runs: { readonly at: number; readonly n: number }[] = [];
  for (let i = start; i < end; ) {
    if (md[i] !== "`") {
      i++;
      continue;
    }
    let j = i;
    while (j < end && md[j] === "`") j++;
    runs.push({ at: i, n: j - i });
    i = j;
  }
  const byLength = new Map<number, number[]>();
  runs.forEach((r, i) => {
    const same = byLength.get(r.n);
    if (same === undefined) byLength.set(r.n, [i]);
    else same.push(i);
  });
  const next = new Map<number, number>();
  for (let r = 0; r < runs.length; ) {
    const { at, n } = runs[r]!;
    const same = byLength.get(n)!;
    let p = next.get(n) ?? 0;
    while (p < same.length && same[p]! <= r) p++;
    next.set(n, p);
    if (p === same.length) {
      r++;
      continue;
    }
    const close = same[p]!;
    out.push([at, runs[close]!.at + n]);
    r = close + 1;
  }
}

/**
 * Where the Markdown's code is, as [start, end) offsets in order: fenced blocks (``` or ~~~, to the end when never
 * closed, as CommonMark reads one), and inline spans within a paragraph (never across a blank line or a fence).
 */
function codeRanges(md: string): [number, number][] {
  const ranges: [number, number][] = [];
  let fence: { readonly mark: string; readonly start: number } | null = null;
  let paragraph = -1;
  const endParagraph = (end: number) => {
    if (paragraph !== -1) codeSpans(md, paragraph, end, ranges);
    paragraph = -1;
  };
  let at = 0;
  for (const line of md.split("\n")) {
    const end = at + line.length;
    const open = FENCE.exec(line);
    if (fence !== null) {
      if (open !== null && open[1]![0] === fence.mark[0] && open[1]!.length >= fence.mark.length && line.trim() === open[1]) {
        ranges.push([fence.start, end]);
        fence = null;
      }
    } else if (open !== null) {
      endParagraph(at);
      fence = { mark: open[1]!, start: at };
    } else if (line.trim() === "") endParagraph(at);
    else if (paragraph === -1) paragraph = at;
    at = end + 1;
  }
  if (fence !== null) ranges.push([fence.start, md.length]);
  endParagraph(md.length);
  return ranges;
}

/** The Markdown as text and markers, in order; a marker inside code stays in the text around it. */
export function splitMarkers(md: string): MarkerPart[] {
  const parts: MarkerPart[] = [];
  if (!md.includes("[[")) return md === "" ? parts : [{ kind: "text", text: md }];
  const code = codeRanges(md);
  let c = 0;
  let last = 0;
  for (const m of md.matchAll(ANY_MARKER)) {
    const at = m.index;
    while (c < code.length && code[c]![1] <= at) c++;
    // A marker holds no backtick and no line end, so it is in code whole or not at all.
    if (c < code.length && code[c]![0] <= at) continue;
    if (at > last) parts.push({ kind: "text", text: md.slice(last, at) });
    const text = m[0];
    parts.push(m[1] === "visual" ? { kind: "visual", id: m[2]!, text } : m[1] === "img" ? { kind: "img", key: m[2]!, text } : { kind: "code-tabs", text });
    last = at + text.length;
  }
  if (last < md.length) parts.push({ kind: "text", text: md.slice(last) });
  return parts;
}

/**
 * The characters escaped in alt text spliced into Markdown: plan D8's ``\ ` * _ [ ] ( ) < > # ! |`` but the backslash,
 * exactly the ones the brand Markdown (`ESCAPABLE` in packages/brand/src/markdown.tsx) reads after a backslash as text.
 */
const MARKDOWN_SPECIAL = /[`*_[\]()<>#!|]/g;

/**
 * Plain text as Markdown that the brand Markdown draws as that text: on one line (each run of white space one space,
 * none at either end), each of `` ` * _ [ ] ( ) < > # ! | `` behind a backslash (plan D8, VS17), so an alt can open
 * no emphasis, link, marker, heading, quote, table cell or code, and shows no backslash it did not have.
 *
 * A backslash stays one backslash, unlike D8's `\\`: the brand Markdown reads a backslash before anything but those
 * characters as itself (lessons about escape sequences write `\\` and `\"` and mean them), so `a\*` is written `a\\*`
 * and drawn `a\*`. A text that ends in a backslash gets a space after it, so it escapes nothing that follows it; a
 * paragraph's or a cell's end drops that space.
 */
export const markdownEscaped = (text: string): string => {
  const escaped = text.replace(/\s+/g, " ").trim().replace(MARKDOWN_SPECIAL, "\\$&");
  return escaped.endsWith("\\") ? `${escaped} ` : escaped;
};

/** An alt text: one string, or one for each language it has. */
export type MarkerAlt = string | Readonly<Partial<Record<TextLanguage, string>>>;

/** What `withMarkerAlt` reads markers by: the item's visuals (by `key`, or by `id` as content names them) and pictures. */
export interface MarkerSources {
  readonly visuals: readonly (({ readonly key: string } | { readonly id: string }) & { readonly alt: MarkerAlt })[];
  readonly media?: readonly { readonly key: string; readonly alt: MarkerAlt }[];
}

/** An alt in `lang`: that language's, else English, else whichever there is; "" when none has words. */
function altIn(alt: MarkerAlt, lang: TextLanguage): string {
  if (typeof alt === "string") return alt;
  return [alt[lang], alt.en, alt["hi-Latn"]].find((a): a is string => typeof a === "string" && a.trim() !== "") ?? "";
}

/** Each name's alt, the first given for a name winning. */
function altsByName(list: readonly { readonly name: string; readonly alt: MarkerAlt }[]): Map<string, MarkerAlt> {
  const out = new Map<string, MarkerAlt>();
  for (const { name, alt } of list) if (!out.has(name)) out.set(name, alt);
  return out;
}

/**
 * The Markdown as a reader without the player or the pictures gets it (plan D8, D9; F2-A13): each `[[visual:<id>]]`
 * and `[[img:<key>]]` outside code replaced by that visual's or picture's alt in `lang` (else English, else the
 * other), escaped (`markdownEscaped`). A marker alone in its paragraph becomes a paragraph of its alt; one inside
 * text (an option, a table cell), its alt in that place. A marker that names no visual or picture given, or whose
 * name breaks the rules, becomes nothing: never a raw marker. `[[code-tabs]]` and everything else stay as written.
 */
export function withMarkerAlt(md: string, sources: MarkerSources, lang: TextLanguage): string {
  if (!md.includes("[[")) return md;
  const visuals = altsByName(sources.visuals.map((v) => ({ name: "key" in v ? v.key : v.id, alt: v.alt })));
  const media = altsByName((sources.media ?? []).map((m) => ({ name: m.key, alt: m.alt })));
  const spliced = (alt: MarkerAlt | undefined) => (alt === undefined ? "" : markdownEscaped(altIn(alt, lang)));
  return splitMarkers(md)
    .map((part) => {
      if (part.kind === "visual") return spliced(VISUAL_ID.test(part.id) ? visuals.get(part.id) : undefined);
      if (part.kind === "img") return spliced(IMG_KEY.test(part.key) ? media.get(part.key) : undefined);
      return part.text;
    })
    .join("");
}
