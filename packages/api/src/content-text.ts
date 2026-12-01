import { isTextLanguage, TEXT_LANGUAGES, type TextLanguage } from "@parikshaa/core";
import type { ContentType } from "@parikshaa/store";
import { CONTENT_SCHEMAS } from "./content/schemas.js";
import { checkEditorial, jaccard, shingles, type RuleContext, type RuleReport } from "./content-rules.js";

/**
 * Gate 2's rules on an item's text in each language (CONTENT-FORMAT v1.1 §2h;
 * docs/learn/launch/F1-bilingual.md §3.2, §3.3; plan P02b, D15, D17). The
 * offline validator calls these same functions, from `packages/api/dist/`.
 *
 * An item's own fields are in its base language (`text_language`); the other
 * language sits in `translations[lang]`, under the same keys and nesting. The
 * rules here hold the mirror where that is cheap to check:
 *
 * - the languages: none in the base language, and every language the
 *   bundle's manifest asks for (`manifest.languages`) present (L1, L2);
 * - the same keys: a translation has nothing the item lacks, and every text
 *   key of the type's `$defs/text` the item has (L3);
 * - the same arrays: matched by the key the schema's `x-match` names (id,
 *   group, name, option, key, term; an MCQ's images by file or media), or by
 *   an `id`-like key both sides carry, else by position with the same length
 *   (L3);
 * - code and digits equal: fenced code byte-equal, the same `[[code-tabs]]`,
 *   `[[visual:id]]`, `[[img:key]]` markers and `{{placeholders}}`, and the same
 *   numbers (an error where the numbers decide the answer: statement, formats,
 *   constraints, statement rules, hints, stem, options, quiz; a warning
 *   elsewhere) (L4, L5);
 * - Hinglish in Latin script (L9), a warning for prose that is a copy of the
 *   item's (L8), and a DSA or SQL editorial with the translation language's own
 *   headings (L4, via `checkEditorial`);
 * - a glossary (v1.1, plan D20) with each term once, so that its translation
 *   can be matched by term.
 *
 * Not here yet (P03): word-count parity, simple-English and Hinglish word
 * lists, link hosts (L15), the duplicate check per language (L14), swapped
 * `$file` names (L13), and the rule for a later version of a live item with
 * fewer languages (F1-A2).
 */

/** The language codes, from `@parikshaa/core` (text-language.ts, plan D12): one list for the API, the web and the console. */
export { TEXT_LANGUAGES };

/** The types Learn shows: only they carry translations (F1-A1). */
const LEARN_TYPES: readonly ContentType[] = ["dsa-problem", "sql-problem", "mcq", "lesson"];

/** Top-level keys whose numbers decide an answer: a different number there is an error. */
const STRICT_NUMBERS = new Set(["statement", "input_format", "output_format", "constraints", "statement_rules", "hints", "stem", "options", "quiz"]);
/** Top-level keys that are mostly notation, so the same text in both languages is expected. */
const NOTATION = new Set(["constraints", "input_format", "output_format"]);
/** Keys an array's elements may be matched by when the schema names none for it. */
const MATCH_KEYS = ["id", "group", "name", "option", "file", "media", "key", "term"];

const isObject = (value: unknown): value is Record<string, unknown> => typeof value === "object" && value !== null && !Array.isArray(value);

interface TextSchema {
  readonly keys: readonly string[];
  /**
   * Top-level arrays matched by a key: approaches by name, visuals by id,
   * pictures by key… An MCQ's images by either of two (file or media): each
   * entry is matched by the first of them it has.
   */
  readonly match: ReadonlyMap<string, readonly string[]>;
}

/** A schema's `x-match`: one key, or a list of keys. */
const matchKeys = (value: unknown): readonly string[] | null =>
  typeof value === "string" ? [value] : Array.isArray(value) && value.length > 0 && value.every((k) => typeof k === "string") ? (value as string[]) : null;

const schemas = new Map<ContentType, TextSchema | null>();

/** The type's `$defs/text` from the content schemas: the single list of text keys (F1 §3.3). */
function textSchema(type: ContentType): TextSchema | null {
  if (schemas.has(type)) return schemas.get(type)!;
  const defs = (CONTENT_SCHEMAS[`${type}.schema.json`] as { $defs?: { text?: { properties?: Record<string, { "x-match"?: unknown }> } } } | undefined)?.$defs;
  const props = defs?.text?.properties;
  const found =
    props === undefined
      ? null
      : {
          keys: Object.keys(props),
          match: new Map(
            Object.entries(props).flatMap(([k, v]) => {
              const keys = matchKeys(v["x-match"]);
              return keys === null ? [] : [[k, keys] as [string, readonly string[]]];
            }),
          ),
        };
  schemas.set(type, found);
  return found;
}

const fenced = (md: string) => md.match(/```[\s\S]*?```/g) ?? [];
const outsideCode = (md: string) => md.replace(/```[\s\S]*?```/g, " ");
const sorted = (xs: readonly string[]) => [...xs].sort().join("\u0000");
const markers = (md: string) => [...(md.match(/\[\[(?:code-tabs|visual:[^\]]*|img:[^\]]*)\]\]/g) ?? []), ...(md.match(/\{\{[a-z][a-z0-9_]*\}\}/g) ?? [])];
const numbers = (md: string) => outsideCode(md).match(/\d+/g) ?? [];
const DEVANAGARI = /[ऀ-ॿ]/;
/** Under this many word 3-grams, two texts are too short to call one a copy of the other. */
const COPY_MIN_SHINGLES = 12;
const COPY_AT = 0.85;

interface Walk {
  readonly lang: string;
  readonly report: RuleReport;
  /** The top-level key the walk is under: whether its numbers are strict. */
  readonly strict: boolean;
  /** Whether the text is prose (not constraints or formats, which are mostly notation): a copy of the item's is then flagged. */
  readonly prose: boolean;
}

function compareText(base: string, text: string, at: string, w: Walk): void {
  const { errors, warnings } = w.report;
  if (base.trim() !== "" && text.trim() === "") errors.push(`${at}: empty, and the item has text there`);
  if (sorted(fenced(base)) !== sorted(fenced(text))) errors.push(`${at}: the code blocks differ from the item's (code is never translated; the same blocks, byte for byte)`);
  if (sorted(markers(base)) !== sorted(markers(text))) errors.push(`${at}: the [[...]] markers or {{placeholders}} differ from the item's`);
  if (sorted(numbers(base)) !== sorted(numbers(text))) {
    const message = `${at}: the numbers differ from the item's (write numbers as digits in both languages)`;
    if (w.strict) errors.push(message);
    else warnings.push(message);
  }
  if (w.lang === "hi-Latn" && DEVANAGARI.test(text)) errors.push(`${at}: Hinglish is written in Latin script, not Devanagari`);
  // A warning: a hint that is all code, or a formula, is rightly the same in both.
  const a = shingles(outsideCode(base));
  const b = shingles(outsideCode(text));
  if (w.prose && a.size >= COPY_MIN_SHINGLES && b.size >= COPY_MIN_SHINGLES && jaccard(a, b) >= COPY_AT) warnings.push(`${at}: the same as the item's text: is it translated?`);
}

/** A translated array against the item's: by the matching key (the first of `keys` an entry has), else by position. */
function compareArray(base: readonly unknown[], text: readonly unknown[], at: string, w: Walk, keys: readonly string[] | undefined): void {
  const guessed = MATCH_KEYS.find((k) => text.length > 0 && text.every((t) => isObject(t) && (typeof t[k] === "string" || typeof t[k] === "number")) && base.some((b) => isObject(b) && k in b));
  const by = keys ?? (guessed === undefined ? undefined : [guessed]);
  if (by === undefined) {
    if (base.length !== text.length) {
      w.report.errors.push(`${at}: ${text.length} entries, the item has ${base.length} (the same count, in the same order)`);
      return;
    }
    text.forEach((t, i) => compare(base[i], t, `${at}[${i}]`, w));
    return;
  }
  const seen = new Set<string>();
  for (const [i, t] of text.entries()) {
    const k = isObject(t) ? by.find((x) => t[x] !== undefined) : undefined;
    const id = k === undefined ? undefined : (t as Record<string, unknown>)[k];
    if (k === undefined || id === undefined) {
      w.report.errors.push(`${at}[${i}]: no ${by.join(" or ")}, which these entries are matched by`);
      continue;
    }
    const seenKey = `${k}\u0000${String(id)}`;
    if (seen.has(seenKey)) w.report.errors.push(`${at}: ${k} ${String(id)} twice`);
    seen.add(seenKey);
    const match = base.find((b) => isObject(b) && b[k] === id);
    if (match === undefined) w.report.errors.push(`${at}[${i}]: the item has no entry with ${k} ${String(id)}`);
    else compare(match, t, `${at}[${k}=${String(id)}]`, w);
  }
}

function compare(base: unknown, text: unknown, at: string, w: Walk, key?: readonly string[]): void {
  if (typeof text === "string") {
    if (typeof base !== "string") w.report.errors.push(`${at}: the item has no text here`);
    else compareText(base, text, at, w);
  } else if (Array.isArray(text)) {
    if (!Array.isArray(base)) w.report.errors.push(`${at}: the item has no list here`);
    else compareArray(base, text, at, w, key);
  } else if (isObject(text)) {
    if (!isObject(base)) {
      w.report.errors.push(`${at}: the item has nothing here`);
      return;
    }
    for (const [k, v] of Object.entries(text)) {
      if (!(k in base)) w.report.errors.push(`${at}.${k}: the item has no ${k}`);
      else compare(base[k], v, `${at}.${k}`, w);
    }
  } else if (text !== base) w.report.errors.push(`${at}: only text is translated; this differs from the item's value`);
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
  // L1: the languages the bundle asks for.
  const have = new Set([base, ...Object.keys(translations)]);
  for (const lang of context.languages ?? []) {
    if (have.has(lang)) continue;
    if (learn) r.errors.push(`translations.${lang} missing: this bundle's manifest asks for ${(context.languages ?? []).join(" and ")}`);
    else r.warnings.push(`not on Learn: language not required (${lang})`);
  }
  const schema = textSchema(type);
  for (const [lang, text] of Object.entries(translations)) {
    const at = `translations.${lang}`;
    // L2: never the base language (the schema allows only en and hi-Latn).
    if (lang === base) {
      r.errors.push(`${at}: the item is written in ${base} already; a translation is in the other language`);
      continue;
    }
    if (!isObject(text) || schema === null) continue;
    // L3: every text key the item has.
    for (const k of schema.keys) {
      const own = item[k];
      const present = typeof own === "string" ? own.trim() !== "" : Array.isArray(own) ? own.length > 0 : isObject(own);
      if (present && !(k in text)) r.errors.push(`${at}.${k} missing`);
    }
    for (const [k, v] of Object.entries(text)) {
      if (!(k in item)) {
        r.errors.push(`${at}.${k}: the item has no ${k}`);
        continue;
      }
      compare(item[k], v, `${at}.${k}`, { lang, report: r, strict: STRICT_NUMBERS.has(k), prose: !NOTATION.has(k) }, schema.match.get(k));
    }
    // L4: an editorial with this language's headings, callouts and markers.
    if ((type === "dsa-problem" || type === "sql-problem") && typeof text.editorial === "string") {
      const mine: RuleReport = { errors: [], warnings: [] };
      const length = item.editorial_length as { form: string; target_words: number } | undefined;
      checkEditorial(text.editorial, length, lang, mine, { visuals: Array.isArray(item.visuals) ? (item.visuals as { id: string }[]) : [] });
      r.errors.push(...mine.errors.map((e) => `${at}.${e}`));
      r.warnings.push(...mine.warnings.map((e) => `${at}.${e}`));
    }
  }
}
