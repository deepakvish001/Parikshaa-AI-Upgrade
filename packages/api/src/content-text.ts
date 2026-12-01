import { isTextLanguage, TEXT_LANGUAGES, type TextLanguage } from "@parikshaa/core";
import type { ContentType } from "@parikshaa/store";
import { CONTENT_SCHEMAS } from "./content/schemas.js";
import { checkAptitudeHeadings, checkEditorial, countWords, DUPLICATE_AT, jaccard, LESSON_MIN_WORDS, lessonWords, mainText, shingles, type RuleContext, type RuleReport, type TextIndex } from "./content-rules.js";

/**
 * Gate 2's `language` rules, L1–L15 (CONTENT-FORMAT v1.1 §2h;
 * docs/learn/launch/F1-bilingual.md §3.3, §3.6, amendments F1-A1..A3; plan
 * P02b, P03, D16, D17, D18). The offline validator calls these same functions,
 * from `packages/api/dist/`.
 *
 * An item's own fields are in its base language (`text_language`); the other
 * language sits in `translations[lang]`, under the same keys and nesting. Which
 * keys hold learner text is read from the type's `$defs/text` in the content
 * schemas (`CONTENT_SCHEMAS`), at run time: one list, the schema's.
 *
 * - L1 the languages: `REQUIRED_TEXT_LANGUAGES` ∪ the manifest's `languages` ∪
 *   the published version's, for the Learn types only (F1-A1); a later version
 *   of a live item may miss a language the live one lacked, with a warning,
 *   unless its base text changed by more than 20% (F1-A2). An item in one
 *   language says so in a warning while nothing requires the other (F1 §3.6).
 * - L2 never a translation in the base language.
 * - L3 the same text: every text path the item has, at every depth, is in each
 *   translation; nothing the item lacks; arrays matched by the key the schema's
 *   `x-match` names (id, group, name, option, file or media, key, term), else
 *   by position with the same count.
 * - L4 the same structure: fenced code byte-equal; the same `[[code-tabs]]`,
 *   `[[visual:id]]`, `[[img:key]]` markers and `{{placeholders}}`; as many `##`
 *   and `###` headings, `> **Note:**` callouts and tables; an editorial or an
 *   aptitude explanation with its own language's headings.
 * - L5 the same tokens: numbers, inline `code` and web addresses; an error where
 *   they decide the answer (statement, formats, constraints, statement rules,
 *   hints, stem, options, quiz), a warning elsewhere.
 * - L6 about as long: a warning outside 75%–160% of the item's words, an error
 *   under 50% ("cut short"), for a field of 20 words or more.
 * - L7 the length targets in each language: an editorial's, a lesson's 800.
 * - L8 not a copy: prose (the words outside code, 12 word 3-grams or more) at
 *   85% or more the same as the item's is "not translated", an error.
 * - L9 Hinglish in Latin script.
 * - L10 Hinglish reads as Hinglish; L11 English is simple: warnings.
 * - L12 banned phrases and problem sites, in every language (content-rules.ts
 *   `checkCommon`, over the whole item).
 * - L13 a `$file` named for the other language (`*.hg.md`, `*.en.md`): a warning.
 * - L14 the duplicate check in each language: `mainTexts()`, used by the
 *   upload (content-uploads.ts) and the validator.
 * - L15 every Markdown link in learner text, in every language, goes to a host
 *   in `LINK_HOSTS`.
 */

/** The language codes, from `@parikshaa/core` (text-language.ts, plan D12): one list for the API, the web and the console. */
export { TEXT_LANGUAGES };

/**
 * The languages every Learn item must have, base and translations, whatever
 * its manifest says (F1 §3.6, plan D17, D18). Empty until the launch rules go
 * on (P43, owner's yes): until then a bundle asks for both with
 * `manifest.languages`. A manifest only adds to it.
 */
export const REQUIRED_TEXT_LANGUAGES: readonly TextLanguage[] = [];

/**
 * The hosts a Markdown link in learner text may go to (F1-A3, plan O35; the
 * owner may add to it). Any other is an error.
 */
export const LINK_HOSTS: readonly string[] = ["cppreference.com", "en.cppreference.com", "docs.oracle.com", "docs.python.org", "developer.mozilla.org", "www.postgresql.org", "cp-algorithms.com"];

/** The types Learn shows: only they carry translations (F1-A1). */
export const LEARN_TYPES: readonly ContentType[] = ["dsa-problem", "sql-problem", "mcq", "lesson"];

const NAMES: Readonly<Record<string, string>> = { en: "English", "hi-Latn": "Hinglish" };
/** A language's name for a message: English, Hinglish. */
export const languageName = (lang: string): string => NAMES[lang] ?? lang;

/** Top-level keys whose numbers, code and addresses decide an answer: a difference there is an error. */
const STRICT = new Set(["statement", "input_format", "output_format", "constraints", "statement_rules", "hints", "stem", "options", "quiz"]);
/** Top-level keys that are mostly notation, not prose. */
const NOTATION = new Set(["constraints", "input_format", "output_format"]);
/** Keys a free-form array's elements (a visual's data) may be matched by. */
const MATCH_KEYS = ["id", "group", "name", "option", "file", "media", "key", "term"];
/** At or under this, F1-A2's "the base text changed by more than 20%". */
const CHANGED_BELOW = 0.8;
/** L6: a field this long or longer is held to the length ratio. */
const LENGTH_MIN_WORDS = 20;
const CUT_SHORT = 0.5;
const LENGTH_RANGE = [0.75, 1.6] as const;
/** L8: under this many word 3-grams, two texts are too short to call one a copy of the other. */
const COPY_MIN_SHINGLES = 12;
const COPY_AT = 0.85;
/** L10, L11: the common Hindi function words. */
const HINDI_WORDS = new Set(["hai", "hain", "ka", "ki", "ke", "ko", "se", "me", "mein", "aur", "nahi", "kya", "toh", "ye", "wo", "karo", "karte", "hota", "lekin", "agar", "jab", "tab", "pehle", "phir", "sabse"]);
/** Of those, the ones English has too: not counted against English text. */
const ENGLISH_TOO = new Set(["me", "tab"]);
const HINGLISH_AT_LEAST = 0.08;
const ENGLISH_HINDI_BELOW = 0.03;
const PROSE_MIN_WORDS = 40;
const SENTENCE_MAX_WORDS = 20;
/** A field with fewer sentences than this is not held to the average. */
const SENTENCES_MIN = 3;
/** L11: words simple English does without, and what to say instead. */
const HARD_WORDS: Readonly<Record<string, string>> = {
  utilize: "use",
  utilise: "use",
  utilization: "use",
  facilitate: "help",
  commence: "start",
  subsequently: "then",
  aforementioned: "this, or name it",
  whereby: "where, or by which",
  plethora: "many",
  paradigm: "pattern, or way",
};

const isObject = (value: unknown): value is Record<string, unknown> => typeof value === "object" && value !== null && !Array.isArray(value);

// --- the text schema --------------------------------------------------------------------------------

/** What a node of a type's `$defs/text` is, for the walk. */
type TextNode =
  /** Learner text (`common.schema.json#/$defs/text`). */
  | { readonly kind: "text" }
  /** A matching key or other value that is the same in every language (an id, a group, an option number). */
  | { readonly kind: "key" }
  /** An object the schema leaves open (a visual's `data`): compared as it comes. */
  | { readonly kind: "free" }
  | { readonly kind: "object"; readonly props: ReadonlyMap<string, TextNode> }
  /** `match`: the keys the schema's `x-match` names, else null (by position). */
  | { readonly kind: "array"; readonly items: TextNode; readonly match: readonly string[] | null };

const FREE: TextNode = { kind: "free" };

/** A schema's `x-match`: one key, or a list of keys. */
const matchKeys = (value: unknown): readonly string[] | null =>
  typeof value === "string" ? [value] : Array.isArray(value) && value.length > 0 && value.every((k) => typeof k === "string") ? (value as string[]) : null;

function refTarget(file: string, ref: string): { readonly file: string; readonly schema: Record<string, unknown> } | null {
  const [name, pointer = ""] = ref.split("#");
  const target = name === "" || name === undefined ? file : name;
  let node: unknown = CONTENT_SCHEMAS[target];
  for (const part of pointer.split("/").filter(Boolean)) node = isObject(node) ? node[part] : undefined;
  return isObject(node) ? { file: target, schema: node } : null;
}

function textNode(file: string, schema: Record<string, unknown>, depth = 0): TextNode {
  if (depth > 24) return FREE;
  if (typeof schema.$ref === "string") {
    const ref = schema.$ref;
    if (ref === "common.schema.json#/$defs/text" || (file === "common.schema.json" && ref === "#/$defs/text")) return { kind: "text" };
    const target = refTarget(file, ref);
    return target === null ? FREE : textNode(target.file, target.schema, depth + 1);
  }
  if (schema.type === "array") return { kind: "array", items: isObject(schema.items) ? textNode(file, schema.items, depth + 1) : FREE, match: matchKeys(schema["x-match"]) };
  if (isObject(schema.properties)) {
    return { kind: "object", props: new Map(Object.entries(schema.properties).map(([k, v]) => [k, isObject(v) ? textNode(file, v, depth + 1) : FREE])) };
  }
  return schema.type === "object" ? FREE : { kind: "key" };
}

const trees = new Map<ContentType, TextNode | null>();

/** The type's `$defs/text` from the content schemas, as a tree: the single list of text keys (F1 §3.3). Null for a type without one. */
function textTree(type: ContentType): Extract<TextNode, { kind: "object" }> | null {
  if (!trees.has(type)) {
    const file = `${type}.schema.json`;
    const text = (CONTENT_SCHEMAS[file] as { $defs?: { text?: unknown } } | undefined)?.$defs?.text;
    trees.set(type, isObject(text) ? textNode(file, text) : null);
  }
  const tree = trees.get(type) ?? null;
  return tree?.kind === "object" ? tree : null;
}

/** Whether a value has learner text under a node: what a translation must then have too (L3). */
function hasText(node: TextNode, value: unknown): boolean {
  if (node.kind === "text") return typeof value === "string" && value.trim() !== "";
  if (node.kind === "object") return isObject(value) && [...node.props].some(([k, child]) => hasText(child, value[k]));
  if (node.kind === "array") return Array.isArray(value) && value.some((v) => hasText(node.items, v));
  return false;
}

// --- Markdown pieces --------------------------------------------------------------------------------

const FENCE = /```[\s\S]*?```/g;
const fenced = (md: string) => md.match(FENCE) ?? [];
const outsideCode = (md: string) => md.replace(FENCE, " ");
const INLINE_CODE = /`[^`\n]+`/g;
const inlineCode = (md: string) => outsideCode(md).match(INLINE_CODE) ?? [];
/** The text a learner reads as words: no fenced code, no inline code. */
const proseOf = (md: string) => outsideCode(md).replace(INLINE_CODE, " ");
const sorted = (xs: readonly string[]) => [...xs].sort().join("\u0000");
const markers = (md: string) => [...(md.match(/\[\[(?:code-tabs|visual:[^\]]*|img:[^\]]*)\]\]/g) ?? []), ...(md.match(/\{\{[a-z][a-z0-9_]*\}\}/g) ?? [])];
const numbers = (md: string) => outsideCode(md).match(/\d+/g) ?? [];
const urls = (md: string) => outsideCode(md).match(/\bhttps?:\/\/[^\s)\]>"'`]+/gi) ?? [];
const STRUCTURE: readonly [string, RegExp][] = [
  ['"##" headings', /^## /gm],
  ['"###" headings', /^### /gm],
  ['"> **Note:**" callouts', /^> \*\*Note:\*\*/gm],
  ["tables", /^\|.*\|[ \t]*\n\|[ \t:|-]+\|[ \t]*$/gm],
];
const countOf = (md: string, re: RegExp) => (outsideCode(md).match(re) ?? []).length;
const DEVANAGARI = /[ऀ-ॿ]/;
/** A Markdown link, outside code: `[label](target)`, as the brand's renderer reads one. */
const LINK = /\[([^\]\n]+)\]\(([^)\s]+)\)/g;
const words = (md: string) =>
  proseOf(md)
    .toLowerCase()
    .split(/[^a-z]+/)
    .filter(Boolean);

/** L15: what is wrong with a link's target, or null when it goes to an allowed host. */
function linkProblem(target: string): string | null {
  const web = /^(?:https?:)?\/\/([^/?#:\s]+)/i.exec(target);
  if (web !== null) {
    const host = web[1]!.toLowerCase();
    return LINK_HOSTS.includes(host) ? null : `link to ${host} is not on the allowed list (${LINK_HOSTS.join(", ")})`;
  }
  return `link to "${target.slice(0, 80)}" is not on the allowed list: a link is a web address on ${LINK_HOSTS.join(", ")}`;
}

// --- one translation against the item --------------------------------------------------------------

/** A piece of learner text: where it is, its top-level key, and (in a translation) the item's text it mirrors. */
interface Leaf {
  readonly at: string;
  readonly top: string;
  readonly text: string;
}

interface Walk {
  readonly lang: string;
  readonly report: RuleReport;
  /** The text found, for the rules on a language as a whole (L9–L11, L15) and its word count. */
  readonly leaves: Leaf[];
}

function compareText(base: string, text: string, at: string, top: string, w: Walk): void {
  const { errors, warnings } = w.report;
  const strict = STRICT.has(top);
  const loose = (message: string) => (strict ? errors : warnings).push(message);
  if (base.trim() !== "" && text.trim() === "") errors.push(`${at}: empty, and the item has text there`);
  if (sorted(fenced(base)) !== sorted(fenced(text))) errors.push(`${at}: the code blocks differ from the item's (code is never translated; the same blocks, byte for byte)`);
  if (sorted(markers(base)) !== sorted(markers(text))) errors.push(`${at}: the [[...]] markers or {{placeholders}} differ from the item's`);
  if (sorted(numbers(base)) !== sorted(numbers(text))) loose(`${at}: the numbers differ from the item's (write numbers as digits in both languages)`);
  if (sorted(inlineCode(base)) !== sorted(inlineCode(text))) loose(`${at}: the \`code\` spans differ from the item's (code is never translated, in backticks too)`);
  if (sorted(urls(base)) !== sorted(urls(text))) loose(`${at}: the web addresses differ from the item's`);
  for (const [what, re] of STRUCTURE) {
    const want = countOf(base, re);
    const got = countOf(text, re);
    if (want !== got) errors.push(`${at}: ${got} ${what}, the item has ${want} (the same structure in both languages)`);
  }
  const wb = countWords(base);
  const wt = countWords(text);
  if (wb >= LENGTH_MIN_WORDS && text.trim() !== "") {
    const ratio = wt / wb;
    if (ratio < CUT_SHORT) errors.push(`${at}: ${wt} words, the item has ${wb}: it looks cut short`);
    else if (ratio < LENGTH_RANGE[0] || ratio > LENGTH_RANGE[1]) warnings.push(`${at}: ${wt} words against the item's ${wb} (${Math.round(ratio * 100)}%): check it says the same, no less and no more`);
  }
  if (w.lang === "hi-Latn" && DEVANAGARI.test(text)) errors.push(`${at}: Hinglish is written in Latin script, not Devanagari`);
  // L8 on the words around the code: a hint or an option that is all code, and notation, are rightly the same in both.
  const a = shingles(proseOf(base));
  const b = shingles(proseOf(text));
  if (!NOTATION.has(top) && a.size >= COPY_MIN_SHINGLES && b.size >= COPY_MIN_SHINGLES && jaccard(a, b) >= COPY_AT) errors.push(`${at}: not translated: ${Math.round(jaccard(a, b) * 100)}% the same words as the item's text`);
}

/** A value under an open node (a visual's data), as it comes: text compared as text, arrays by an id-like key or by position. */
function compareFree(base: unknown, text: unknown, at: string, top: string, w: Walk): void {
  if (typeof text === "string") {
    if (typeof base !== "string") w.report.errors.push(`${at}: the item has no text here`);
    else compareText(base, text, at, top, w);
  } else if (Array.isArray(text)) {
    if (!Array.isArray(base)) {
      w.report.errors.push(`${at}: the item has no list here`);
      return;
    }
    const by = MATCH_KEYS.find((k) => text.length > 0 && text.every((t) => isObject(t) && (typeof t[k] === "string" || typeof t[k] === "number")) && base.some((b) => isObject(b) && k in b));
    if (by === undefined) {
      if (base.length !== text.length) w.report.errors.push(`${at}: ${text.length} entries, the item has ${base.length} (the same count, in the same order)`);
      else text.forEach((t, i) => compareFree(base[i], t, `${at}[${i}]`, top, w));
      return;
    }
    for (const [i, t] of text.entries()) {
      const id = (t as Record<string, unknown>)[by];
      const match = base.find((b) => isObject(b) && b[by] === id);
      if (match === undefined) w.report.errors.push(`${at}[${i}]: the item has no entry with ${by} ${String(id)}`);
      else compareFree(match, t, `${at}[${by}=${String(id)}]`, top, w);
    }
  } else if (isObject(text)) {
    if (!isObject(base)) {
      w.report.errors.push(`${at}: the item has nothing here`);
      return;
    }
    for (const [k, v] of Object.entries(text)) {
      if (!(k in base)) w.report.errors.push(`${at}.${k}: the item has no ${k}`);
      else compareFree(base[k], v, `${at}.${k}`, top, w);
    }
  } else if (text !== base) w.report.errors.push(`${at}: only text is translated; this differs from the item's value`);
}

/** A translation's value against the item's, under a node of the text schema. `top`: the top-level key it is under. */
function walk(node: TextNode, base: unknown, text: unknown, at: string, top: string, w: Walk): void {
  const { errors } = w.report;
  if (node.kind === "free") {
    compareFree(base, text, at, top, w);
    return;
  }
  if (node.kind === "key") {
    if (text !== base) errors.push(`${at}: only text is translated; this differs from the item's value`);
    return;
  }
  if (node.kind === "text") {
    if (typeof text !== "string") return;
    if (typeof base !== "string") errors.push(`${at}: the item has no text here`);
    else {
      compareText(base, text, at, top, w);
      w.leaves.push({ at, top, text });
    }
    return;
  }
  if (node.kind === "object") {
    if (!isObject(text)) return;
    if (!isObject(base)) {
      errors.push(`${at}: the item has nothing here`);
      return;
    }
    const root = top === "";
    for (const [k, v] of Object.entries(text)) {
      if (!(k in base)) errors.push(`${at}.${k}: the item has no ${k}`);
      else walk(node.props.get(k) ?? FREE, base[k], v, `${at}.${k}`, root ? k : top, w);
    }
    for (const [k, child] of node.props) if (!(k in text) && hasText(child, base[k])) errors.push(`${at}.${k} missing`);
    return;
  }
  if (!Array.isArray(text)) return;
  if (!Array.isArray(base)) {
    errors.push(`${at}: the item has no list here`);
    return;
  }
  const by = node.match;
  if (by === null) {
    if (base.length !== text.length) errors.push(`${at}: ${text.length} entries, the item has ${base.length} (the same count, in the same order)`);
    else text.forEach((t, i) => walk(node.items, base[i], t, `${at}[${i}]`, top, w));
    return;
  }
  // By the matching key: the first of `by` an entry has (an MCQ's images by file or media).
  const keyOf = (v: unknown) => (isObject(v) ? by.find((k) => v[k] !== undefined) : undefined);
  const seen = new Set<string>();
  for (const [i, t] of text.entries()) {
    const k = keyOf(t);
    if (k === undefined) {
      errors.push(`${at}[${i}]: no ${by.join(" or ")}, which these entries are matched by`);
      continue;
    }
    const id = (t as Record<string, unknown>)[k];
    const seenKey = `${k}\u0000${String(id)}`;
    if (seen.has(seenKey)) errors.push(`${at}: ${k} ${String(id)} twice`);
    seen.add(seenKey);
    const match = base.find((b) => isObject(b) && b[k] === id);
    if (match === undefined) errors.push(`${at}[${i}]: the item has no entry with ${k} ${String(id)}`);
    else walk(node.items, match, t, `${at}[${k}=${String(id)}]`, top, w);
  }
  for (const b of base) {
    const k = keyOf(b);
    if (k === undefined) continue;
    const id = (b as Record<string, unknown>)[k];
    if (!seen.has(`${k}\u0000${String(id)}`) && hasText(node.items, b)) errors.push(`${at}[${k}=${String(id)}] missing`);
  }
}

/** The learner text of the item's own fields, by the text schema: what L9–L11 and L15 read in the base language. */
function baseLeaves(node: TextNode, value: unknown, at: string, top: string, out: Leaf[]): void {
  if (node.kind === "text") {
    if (typeof value === "string") out.push({ at, top, text: value });
  } else if (node.kind === "object") {
    if (!isObject(value)) return;
    for (const [k, child] of node.props) if (k in value) baseLeaves(child, value[k], at === "" ? k : `${at}.${k}`, top === "" ? k : top, out);
  } else if (node.kind === "array" && Array.isArray(value)) value.forEach((v, i) => baseLeaves(node.items, v, `${at}[${i}]`, top, out));
}

// --- a language as a whole ----------------------------------------------------------------------------

/** L9–L11, L15 on one language's text: `label` names it in the messages. */
function languageProblems(lang: string, leaves: readonly Leaf[], label: string, r: RuleReport): void {
  for (const leaf of leaves) {
    for (const [, , target] of proseOf(leaf.text).matchAll(LINK)) {
      const problem = linkProblem(target!);
      if (problem !== null) r.errors.push(`${leaf.at}: ${problem}`);
    }
  }
  const prose = leaves.filter((l) => !NOTATION.has(l.top));
  const all = prose.flatMap((l) => words(l.text));
  if (all.length < PROSE_MIN_WORDS) return;
  const hindi = all.filter((x) => HINDI_WORDS.has(x)).length;
  if (lang === "hi-Latn") {
    const share = hindi / all.length;
    if (share < HINGLISH_AT_LEAST) r.warnings.push(`${label}: ${Math.round(share * 100)}% of its words are common Hindi words (hai, ka, ki, ke, ko, se, aur…); Hinglish has ${HINGLISH_AT_LEAST * 100}% or more: is it written in Hinglish?`);
    return;
  }
  if (lang !== "en") return;
  const share = all.filter((x) => HINDI_WORDS.has(x) && !ENGLISH_TOO.has(x)).length / all.length;
  if (share >= ENGLISH_HINDI_BELOW) r.warnings.push(`${label}: ${Math.round(share * 100)}% of its words are Hindi (hai, ka, ki, aur…): is it simple English?`);
  // Sentence length, field by field (a heading, a table row, a list item each end one).
  for (const l of prose) {
    const lengths = outsideCode(l.text)
      .replace(INLINE_CODE, "x")
      .split("\n")
      .filter((line) => !/^\s*(#|\|)/.test(line))
      .join("\n")
      .split(/(?<=[.!?])\s+|\n\s*\n|\n(?=\s*[-*\d])/)
      .map((s) => s.split(/\s+/).filter((x) => /[A-Za-z0-9]/.test(x)).length)
      .filter((n) => n > 0);
    const mean = lengths.reduce((n, x) => n + x, 0) / Math.max(1, lengths.length);
    if (lengths.length >= SENTENCES_MIN && mean > SENTENCE_MAX_WORDS) r.warnings.push(`${l.at}: sentences have ${Math.round(mean)} words on average; simple English keeps them to ${SENTENCE_MAX_WORDS} or fewer`);
  }
  const hard = [...new Set(all.filter((x) => Object.hasOwn(HARD_WORDS, x)))];
  if (hard.length > 0) r.warnings.push(`${label}: hard words for a second-year student: ${hard.map((x) => `"${x}" (say ${HARD_WORDS[x]})`).join(", ")}`);
}

/** L13: the language a file's name says (`editorial.hg.md`, `statement.en.md`), or null. */
const fileLanguage = (file: string): string | null => (/\.(?:hg|hi-latn)\.[a-z0-9]+$/i.test(file) ? "hi-Latn" : /\.en\.[a-z0-9]+$/i.test(file) ? "en" : null);

/** L1: the languages the item needs, against what it has, the manifest's and the published version's. */
function requiredLanguages(learn: boolean, base: TextLanguage, have: ReadonlySet<string>, context: RuleContext, r: RuleReport): void {
  const manifest = context.languages ?? [];
  const published = learn ? context.published : undefined;
  const needed = [...new Set([...(learn ? REQUIRED_TEXT_LANGUAGES : []), ...manifest, ...(published?.languages ?? [])])];
  for (const lang of needed) {
    if (have.has(lang)) continue;
    const at = `translations.${lang} missing`;
    if (!learn) r.warnings.push(`not on Learn: language not required (${lang})`);
    else if (published?.languages?.includes(lang) === true) r.errors.push(`${at}: the live version ${published.version} has ${languageName(lang)}; keep it in every later version`);
    else if (published !== undefined && published.similarity >= CHANGED_BELOW) {
      r.warnings.push(`${at}: add ${languageName(lang)} in the next version (the live version ${published.version} has none, and this one changes its text by less than 20%)`);
    } else if (published !== undefined) {
      r.errors.push(`${at}: the text changed by more than 20% since the live version ${published.version}, so this version needs ${languageName(lang)} too`);
    } else if (manifest.includes(lang)) r.errors.push(`${at}: this bundle's manifest asks for ${manifest.join(" and ")}`);
    else r.errors.push(`${at}: Learn needs ${needed.map(languageName).join(" and ")} in every item`);
  }
  if (learn && have.size === 1 && needed.every((l) => l === base)) r.warnings.push(`only ${languageName(base)}: Learn shows ${languageName(base)} to every learner`);
}

/** The item's text, once its type's own rules and the visual and picture rules have run. */
export function textProblems(type: ContentType, item: unknown, r: RuleReport, context: RuleContext = {}): void {
  if (!isObject(item)) return;
  // v1.1 (D20): a glossary's translation is matched by term, so each term once.
  if (Array.isArray(item.glossary)) {
    const terms = new Set<string>();
    for (const g of item.glossary as { term?: unknown }[]) {
      if (typeof g?.term !== "string") continue;
      const term = g.term.trim().toLowerCase();
      if (terms.has(term)) r.errors.push(`glossary: the term "${g.term}" twice`);
      terms.add(term);
    }
  }
  const base: TextLanguage = isTextLanguage(item.text_language) ? item.text_language : "en";
  const translations = isObject(item.translations) ? item.translations : {};
  const learn = LEARN_TYPES.includes(type);
  const have = new Set<string>([base, ...Object.keys(translations).filter((l) => l !== base)]);
  requiredLanguages(learn, base, have, context, r);
  const tree = textTree(type);
  if (tree === null) return;
  const counts: string[] = [];
  // The base language: script, links and how it reads (L9–L11, L15).
  const own: Leaf[] = [];
  baseLeaves(tree, item, "", "", own);
  if (base === "hi-Latn") for (const l of own) if (DEVANAGARI.test(l.text)) r.errors.push(`${l.at}: Hinglish is written in Latin script, not Devanagari`);
  languageProblems(base, own, `the item's ${languageName(base)}`, r);
  counts.push(`${base} ${own.reduce((n, l) => n + countWords(l.text), 0)} words`);
  for (const [lang, text] of Object.entries(translations)) {
    const at = `translations.${lang}`;
    // L2: never the base language (the schema allows only en and hi-Latn).
    if (lang === base) {
      r.errors.push(`${at}: the item is written in ${base} already; a translation is in the other language`);
      continue;
    }
    if (!isObject(text)) continue;
    // L3–L9, field by field.
    const w: Walk = { lang, report: r, leaves: [] };
    walk(tree, item, text, at, "", w);
    languageProblems(lang, w.leaves, at, r);
    counts.push(`${lang} ${w.leaves.reduce((n, l) => n + countWords(l.text), 0)} words`);
    // L4, L7: an editorial with this language's headings, callouts, markers and length.
    const under = (mine: RuleReport) => {
      r.errors.push(...mine.errors.map((e) => `${at}.${e}`));
      r.warnings.push(...mine.warnings.map((e) => `${at}.${e}`));
    };
    if ((type === "dsa-problem" || type === "sql-problem") && typeof text.editorial === "string") {
      const mine: RuleReport = { errors: [], warnings: [] };
      const length = item.editorial_length as { form: string; target_words: number } | undefined;
      const level = typeof item.level === "string" ? item.level : undefined;
      checkEditorial(text.editorial, length, lang, mine, { visuals: Array.isArray(item.visuals) ? (item.visuals as { id: string }[]) : [], level, approaches: type === "dsa-problem" });
      under(mine);
    }
    if (type === "mcq" && typeof item.section === "string" && item.section.startsWith("aptitude-") && typeof text.explanation === "string") {
      const mine: RuleReport = { errors: [], warnings: [] };
      checkAptitudeHeadings(text.explanation, lang, mine);
      under(mine);
    }
    if (type === "lesson" && Array.isArray(text.sections)) {
      const n = lessonWords(text.sections as { body?: unknown; qa?: { q?: unknown; a?: unknown }[] }[]);
      if (n < LESSON_MIN_WORDS) r.errors.push(`${at}.sections: ${n} words, a lesson needs at least ${LESSON_MIN_WORDS} in each language`);
    }
  }
  // L13: a file named for the other language.
  for (const s of context.sources ?? []) {
    const named = fileLanguage(s.file);
    const lang = s.at.startsWith("translations.") ? s.at.split(".")[1]! : base;
    if (named !== null && named !== lang) r.warnings.push(`${s.at}: ${s.file} is named for ${languageName(named)} but holds the ${languageName(lang)} text: are two files swapped?`);
  }
  // The report's languages, with their words (F1 §3.3), when there are two.
  if (learn && counts.length > 1) r.warnings.push(`languages: ${counts.join(", ")}`);
}

/**
 * L14: what the duplicate check compares, in each language the item has: its
 * own title and statement, stem or lesson body, and each translation's.
 */
export function mainTexts(type: ContentType, item: unknown): readonly { readonly lang: string; readonly base: boolean; readonly text: string }[] {
  if (!isObject(item)) return [];
  const base = isTextLanguage(item.text_language) ? item.text_language : "en";
  const out = [{ lang: base as string, base: true, text: mainText(item) }];
  if (LEARN_TYPES.includes(type) && isObject(item.translations)) {
    for (const [lang, text] of Object.entries(item.translations)) if (lang !== base && isObject(text)) out.push({ lang, base: false, text: mainText(text) });
  }
  return out;
}

/** One language's text of an item, for gate 11 (`duplicateProblems`). */
export interface LanguageDoc {
  readonly lang: string;
  /** The item's own text (false: a translation's). */
  readonly base: boolean;
  readonly shingles: ReadonlySet<string>;
}

/** The item's texts in each language, as gate 11 compares them (L14). */
export const languageDocs = (type: ContentType, item: unknown): readonly LanguageDoc[] => mainTexts(type, item).map((t) => ({ lang: t.lang, base: t.base, shingles: shingles(t.text) }));

/** How a translation's text is named in the index: "the site's problem two-sum in Hinglish". */
export const inLanguage = (label: string, lang: string): string => `${label} in ${languageName(lang)}`;

/**
 * Gate 11 for one item, in each of its languages (L14): each text against the
 * index (the rest of the bundle, and what the site has), then the item's texts
 * added to it. A text is compared with every other item's, in any language, so
 * a translated copy is caught as readily as an English one; never with its own
 * item's (`key`).
 */
export function duplicateProblems(index: TextIndex, docs: readonly LanguageDoc[], key: string, label: string): RuleReport {
  const r: RuleReport = { errors: [], warnings: [] };
  const named = docs.map((d) => ({ doc: { label: d.base ? label : inLanguage(label, d.lang), key, shingles: d.shingles }, at: d.base ? "" : `translations.${d.lang}: ` }));
  for (const { doc, at } of named) {
    const close = index.closest(doc);
    if (close === null) continue;
    const share = `${Math.round(close.similarity * 100)}%`;
    if (close.similarity >= DUPLICATE_AT) r.errors.push(`${at}the text is ${share} the same as ${close.label}: a copy is not taken`);
    else r.warnings.push(`${at}the text is ${share} like ${close.label}: check it is not a duplicate`);
  }
  for (const { doc } of named) index.add(doc);
  return r;
}
