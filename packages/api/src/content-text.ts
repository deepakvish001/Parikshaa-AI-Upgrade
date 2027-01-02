import { isTextLanguage, TEXT_LANGUAGES, type TextLanguage } from "@parikshaa/core";
import type { ContentType } from "@parikshaa/store";
import { bracketMarkers } from "./linear-text.js";
import { CONTENT_SCHEMAS } from "./content/schemas.js";
import { isProject2, schemaFileOf } from "./content/schema-file.js";
import { inlineLinks, renderedMarkdown, type RenderedLink } from "./content-markdown.js";
import { checkAptitudeHeadings, checkEditorial, checkWebEditorial, countWords, DUPLICATE_AT, jaccard, LESSON_MIN_WORDS, lessonWords, mainText, shingles, type RuleContext, type RuleReport, type TextIndex } from "./content-rules.js";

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
 * - L6 about as long: a warning outside 75%–160% of the item's words, for a
 *   field of 20 words or more; an error under 50% ("cut short"), for a field of
 *   8 words or more (a statement rule, a hint).
 * - L7 the length targets in each language: an editorial's, a lesson's 800.
 * - L8 not a copy: prose (the words outside code, 12 word 3-grams or more) at
 *   85% or more the same as the item's is "not translated", an error. Not a
 *   field the translation's `keep_base` names (`KEEP_BASE`): one kept in the
 *   item's language on purpose (an English contest statement in the Hinglish
 *   chapter that teaches reading one, DSA-CP §5d). Such a field is left out
 *   (L3 does not ask for it) or is the item's text exactly, is not read as that
 *   language (L10, L11), and Learn shows the item's own text for it.
 *   `keep_base` names only the fields its type's schema lists (`keepable`: the
 *   text the learner is asked to read, never a title, hint, editorial,
 *   explanation or revision card), and only ones the item has text at.
 * - L9 Hinglish in Latin script.
 * - L10 Hinglish reads as Hinglish; L11 English is simple: warnings.
 * - L12 banned phrases and problem sites, in every language (content-rules.ts
 *   `checkCommon`, over the whole item).
 * - L13 a `$file` named for the other language (`*.hg.md`, `*.en.md`): a warning.
 * - L14 the duplicate check in each language: `mainTexts()`, used by the
 *   upload (content-uploads.ts) and the validator.
 * - L15 every Markdown link in learner text, in every language, goes to a host
 *   in `LINK_HOSTS`, the host a browser goes to; the links are read as Learn's
 *   renderer reads them (content-markdown.ts), a visual's data included.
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
export const LEARN_TYPES: readonly ContentType[] = ["dsa-problem", "sql-problem", "web-problem", "mcq", "lesson"];

/**
 * A translation's list of the text fields it keeps in the item's language on
 * purpose (`common.schema.json#/$defs/keep_base`, CONTENT-FORMAT §2h): each one
 * of the fields its type's schema lists (`keepable`), a nested one by its path
 * (`statement_rules.no_answer`). Not itself text: the walk leaves it out.
 */
export const KEEP_BASE = "keep_base";

const NAMES: Readonly<Record<string, string>> = { en: "English", "hi-Latn": "Hinglish" };
/** A language's name for a message: English, Hinglish. */
export const languageName = (lang: string): string => NAMES[lang] ?? lang;

/** Top-level keys whose numbers, code and addresses decide an answer: a difference there is an error. */
const STRICT = new Set(["statement", "input_format", "output_format", "constraints", "statement_rules", "hints", "stem", "options", "quiz"]);
/**
 * Top-level keys that are mostly notation, not prose: left out of how a
 * language reads (L10, L11). Not of L8: the words around their code are prose
 * like any other, and a field that is all code has too few to compare.
 */
const NOTATION = new Set(["constraints", "input_format", "output_format"]);
/** Keys a free-form array's elements (a visual's data) may be matched by. */
const MATCH_KEYS = ["id", "group", "name", "option", "file", "media", "key", "term"];
/** Under this, F1-A2's "the base text changed by more than 20%" (`textKept`). */
const CHANGED_BELOW = 0.8;
/** L6: a field this long or longer is held to the 75%–160% range (a warning). */
const LENGTH_MIN_WORDS = 20;
/** L6: a field this long or longer is cut short under half the item's words (an error): a statement rule or a hint too. */
const CUT_SHORT_MIN_WORDS = 8;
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
  /**
   * Learner text (`common.schema.json#/$defs/text`). `optional`: a translation
   * may leave it out, and the item's shows (a dry run's layer label, often a
   * variable's name).
   */
  | { readonly kind: "text"; readonly optional?: true }
  /** A matching key or other value that is the same in every language (an id, a group, an option number). */
  | { readonly kind: "key" }
  /** An object the schema leaves open (a visual's `data` outside `VISUAL_TEXT`): compared as it comes. */
  | { readonly kind: "free" }
  /**
   * `visual`: a visual's text (`text_visual`), whose `data` is read by the
   * visual's kind (`VISUAL_TEXT`). `open`: keys it does not name are compared as
   * they come (inside a visual's data).
   */
  | { readonly kind: "object"; readonly props: ReadonlyMap<string, TextNode>; readonly visual?: true; readonly open?: true }
  /** `match`: the keys the schema's `x-match` names, else null (by position). */
  | { readonly kind: "array"; readonly items: TextNode; readonly match: readonly string[] | null }
  /** An object whose every key holds the same thing (a dry run's steps, by step id). */
  | { readonly kind: "map"; readonly items: TextNode };

const FREE: TextNode = { kind: "free" };
const TEXT: TextNode = { kind: "text" };
const LABEL: TextNode = { kind: "text", optional: true };
const open = (props: Record<string, TextNode>): TextNode => ({ kind: "object", props: new Map(Object.entries(props)), open: true });
const list = (items: TextNode, match: readonly string[] | null = null): TextNode => ({ kind: "array", items, match });

/**
 * The text keys of a visual's `data`, by its kind (F1 §3.2, F2 §3.2): what a
 * translation's `data` holds, at the same paths, and what is read as text in
 * every language (L3, L9–L11, L15). The rest of `data` is the same in every
 * language; its strings are still read for links (L15), as Learn shows them
 * (a legacy dry run's steps and variables become a table in the published
 * editorial, a `frames@1` one's captions a numbered list: visualText).
 * A dry run's text: a legacy frame's `note`, `frames@1`'s frame `caption` and
 * layer `label` (layers by id), `trace@1`'s step and end `caption` and view
 * `label` (views by id). A caption or a note is in every translation; a label
 * (a layer's, a view's, a diagram's) is there when it says something other
 * than the item's (F2 §3.2: `prefix` stays `prefix`).
 */
export const VISUAL_TEXT: Readonly<Record<string, TextNode>> = {
  "dry-run": open({
    frames: list(open({ note: TEXT, caption: TEXT })),
    layers: list(open({ label: LABEL }), ["id"]),
    steps: { kind: "map", items: open({ caption: TEXT }) },
    end: open({ caption: TEXT }),
    view: list(open({ label: LABEL }), ["id"]),
  }),
  table: open({ headers: list(TEXT), rows: list(list(TEXT)) }),
  mermaid: open({ source: TEXT }),
  timeline: open({ events: list(open({ label: TEXT })) }),
  array: open({ labels: list(LABEL), caption: TEXT }),
  grid: open({ labels: list(LABEL), caption: TEXT }),
  tree: open({ labels: list(LABEL), caption: TEXT }),
  graph: open({ labels: list(LABEL), caption: TEXT }),
};

/** The node a key of an object node is read with: a visual's data by the visual's kind. */
function propNode(node: Extract<TextNode, { kind: "object" }>, key: string, base: unknown): TextNode {
  if (node.visual === true && key === "data") return (isObject(base) && typeof base.kind === "string" ? VISUAL_TEXT[base.kind] : undefined) ?? open({});
  return node.props.get(key) ?? FREE;
}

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
    if (ref === "common.schema.json#/$defs/text" || (file === "common.schema.json" && ref === "#/$defs/text")) return TEXT;
    const target = refTarget(file, ref);
    if (target === null) return FREE;
    const node = textNode(target.file, target.schema, depth + 1);
    // A visual's text: its data is read by its kind.
    return target.file === "common.schema.json" && ref.endsWith("#/$defs/text_visual") && node.kind === "object" ? { ...node, visual: true } : node;
  }
  if (schema.type === "array") return { kind: "array", items: isObject(schema.items) ? textNode(file, schema.items, depth + 1) : FREE, match: matchKeys(schema["x-match"]) };
  if (isObject(schema.properties)) {
    return { kind: "object", props: new Map(Object.entries(schema.properties).map(([k, v]) => [k, isObject(v) ? textNode(file, v, depth + 1) : FREE])) };
  }
  return schema.type === "object" ? FREE : { kind: "key" };
}

const trees = new Map<string, TextNode | null>();
/** The types Learn shows, and the form of a project it does (content/schema-file.ts). */
const isLearn = (type: ContentType, item: unknown): boolean => LEARN_TYPES.includes(type) || type === "lab" || isProject2(item);

/** The type's `$defs/text` from the content schemas, as a tree: the single list of text keys (F1 §3.3). Null for a type without one. */
function textTree(type: ContentType, item?: unknown): Extract<TextNode, { kind: "object" }> | null {
  const file = schemaFileOf(type, item);
  if (!trees.has(file)) {
    const text = (CONTENT_SCHEMAS[file] as { $defs?: { text?: unknown } } | undefined)?.$defs?.text;
    const node = isObject(text) ? textNode(file, text) : null;
    // `keep_base` is a list of the translation's own, not text the item has.
    trees.set(file, node?.kind === "object" ? { ...node, props: new Map([...node.props].filter(([k]) => k !== KEEP_BASE)) } : node);
  }
  const tree = trees.get(file) ?? null;
  return tree?.kind === "object" ? tree : null;
}

/**
 * The paths `keep_base` may name: every key of the type's text that holds one
 * text, reached through objects only (`statement`, `statement_rules.no_answer`,
 * `revision_card.front`), never a list, an entry of one or a visual's data.
 */
function singleTextPaths(node: Extract<TextNode, { kind: "object" }>, at = ""): string[] {
  if (node.visual === true || node.open === true) return [];
  return [...node.props].flatMap(([k, child]) => {
    const path = at === "" ? k : `${at}.${k}`;
    if (child.kind === "text") return child.optional === true ? [] : [path];
    return child.kind === "object" ? singleTextPaths(child, path) : [];
  });
}

/**
 * The fields a translation of the type may keep in the item's language: the
 * enum of its `$defs/text` `keep_base` items (CONTENT-FORMAT §2h), each one
 * text field of the type (`singleTextPaths`). Only the text a learner is asked
 * to read: a DSA problem's statement, formats, constraints and statement
 * rules, an SQL problem's stem, an MCQ's stem and passage. Never a title, a
 * hint, an editorial, an explanation or a revision card: a translation that
 * kept them would skip most of the language gate. None for a lesson.
 */
export function keepable(type: ContentType, item?: unknown): readonly string[] {
  const tree = textTree(type, item);
  if (tree === null) return [];
  const props = (CONTENT_SCHEMAS[schemaFileOf(type, item)] as { $defs?: { text?: { properties?: Record<string, unknown> } } } | undefined)?.$defs?.text?.properties;
  const keep = props?.[KEEP_BASE];
  const listed = isObject(keep) && isObject(keep.items) && Array.isArray(keep.items.enum) ? keep.items.enum.filter((k): k is string => typeof k === "string") : [];
  const single = singleTextPaths(tree);
  return listed.filter((k) => single.includes(k));
}

/** The value at a dotted path of objects, or undefined. */
function valueAt(value: unknown, path: string): unknown {
  let v = value;
  for (const k of path.split(".")) v = isObject(v) ? v[k] : undefined;
  return v;
}

/**
 * The fields a translation keeps in the item's language (`keep_base`), the
 * ones it may name: a field its type may keep (`keepable`) that the item has
 * text at. What else it names is an error (an unknown key, a list, a title or
 * an editorial, a field the item has no text at), in `r` when given; so is a
 * kept field whose text differs from the item's (the walk, L3).
 */
function keptPaths(type: ContentType, item: Record<string, unknown>, text: Record<string, unknown>, at: string, r?: RuleReport): ReadonlySet<string> {
  const listed = text[KEEP_BASE];
  const tree = textTree(type, item);
  if (listed === undefined || tree === null) return new Set();
  const where = `${at}.${KEEP_BASE}`;
  if (!Array.isArray(listed)) {
    r?.errors.push(`${where}: a list of the text fields kept in the item's language`);
    return new Set();
  }
  const allowed = keepable(type, item);
  const kept = new Set<string>();
  for (const path of listed) {
    if (typeof path !== "string") continue;
    if (!allowed.includes(path)) {
      r?.errors.push(
        allowed.length === 0
          ? `${where}: ${type} keeps no field in the item's language; translate every field`
          : `${where}: "${path}" may not be kept in the item's language; ${type} keeps only ${allowed.join(", ")} (the text the learner is asked to read)`,
      );
    } else if (kept.has(path)) r?.errors.push(`${where}: "${path}" twice`);
    else {
      const value = valueAt(item, path);
      if (typeof value !== "string" || value.trim() === "") r?.errors.push(`${where}: the item has no text at ${path} to keep`);
      else kept.add(path);
    }
  }
  return kept;
}

/**
 * Each translation's fields kept in the item's language on purpose
 * (`keep_base`), the valid ones in the order given: what the validator prints
 * as a note, and what Learn shows in the item's own text in that language.
 */
export function keptInBase(type: ContentType, item: unknown): readonly { readonly lang: string; readonly fields: readonly string[] }[] {
  if (!isObject(item) || !isLearn(type, item) || !isObject(item.translations)) return [];
  const out: { lang: string; fields: string[] }[] = [];
  for (const [lang, text] of Object.entries(item.translations)) {
    if (!isObject(text)) continue;
    const fields = [...keptPaths(type, item, text, `translations.${lang}`)];
    if (fields.length > 0) out.push({ lang, fields });
  }
  return out;
}

/** The note for a translation's kept fields: "translations.hi-Latn keeps statement, … in English on purpose (keep_base) …". */
export function keptNote(item: unknown, kept: { readonly lang: string; readonly fields: readonly string[] }): string {
  const base = isObject(item) && isTextLanguage(item.text_language) ? item.text_language : "en";
  const them = kept.fields.length === 1 ? "it" : "them";
  return `translations.${kept.lang} keeps ${kept.fields.join(", ")} in ${languageName(base)} on purpose (keep_base): L8 (not translated) does not hold ${them}, and Learn shows the item's ${languageName(base)} text for ${them}`;
}

// --- an item in one language --------------------------------------------------------------------------

/**
 * A value as a learner reads it in a translation's language, under a node of the text schema: the translation's text
 * where it gives one, matched as the gate matches it (`walk`), else the item's. Only text comes from a translation,
 * and only where the item has text: a key, an id, a number (a table's number cell), code and a visual's data outside
 * its text keys are the item's whatever the translation holds there (the gate refuses such a translation; this never
 * reads it). `path`: from the translation's root through objects only, as `keep_base` names a field; null below a
 * list or inside a visual.
 */
function localized(node: TextNode, base: unknown, text: unknown, path: string | null, kept: ReadonlySet<string>): unknown {
  if (node.kind === "text") {
    if (typeof base !== "string" || typeof text !== "string" || (path !== null && kept.has(path))) return base;
    // An empty one gives none, and so does one whose code blocks, markers or {{placeholders}} are not the item's (the
    // gate refuses both, L3 and L4): the item's shows, never a blank, code of the translation's, or a solver's value
    // (an MCQ's answer, {{s}}) where the item's text has none. So this holds without the gate (review of H1).
    const same = sorted(fenced(text)) === sorted(fenced(base)) && sorted(markers(text)) === sorted(markers(base));
    return text.trim() !== "" && same ? text : base;
  }
  if (node.kind === "object") {
    if (!isObject(base) || !isObject(text)) return base;
    const below = (k: string) => (path === null || node.visual === true || node.open === true ? null : path === "" ? k : `${path}.${k}`);
    // The item's keys only: a key the item lacks is never added.
    return Object.fromEntries(Object.entries(base).map(([k, v]) => [k, localized(propNode(node, k, base), v, text[k], below(k), kept)]));
  }
  if (node.kind === "map") {
    if (!isObject(base) || !isObject(text)) return base;
    return Object.fromEntries(Object.entries(base).map(([k, v]) => [k, localized(node.items, v, text[k], null, kept)]));
  }
  if (node.kind === "array") {
    if (!Array.isArray(base) || !Array.isArray(text)) return base;
    const by = node.match;
    if (by === null) return base.map((b, i) => localized(node.items, b, text[i], null, kept));
    // By the matching key: the first of `by` the item's entry has (an MCQ's images by file or media).
    return base.map((b) => {
      const k = isObject(b) ? by.find((x) => b[x] !== undefined) : undefined;
      const match = k === undefined ? undefined : text.find((t) => isObject(t) && t[k] === (b as Record<string, unknown>)[k]);
      return localized(node.items, b, match, null, kept);
    });
  }
  return base;
}

/**
 * An item as a learner reads it in `lang` (F1 §3.5, plan P19): the item itself in its own language; in a language it
 * has a translation in, a copy with the translation's text in place of the item's, by the gate's walk of the type's
 * `$defs/text` (lists by the key `x-match` names, else by position: a lesson's quiz by position, its hands-on tasks by
 * id, a visual's captions and alt where the translation has them). A field the translation keeps in the item's
 * language (`keep_base`) and an optional label it leaves out show the item's text, as does a text with other code
 * blocks, markers or placeholders than the item's. Code, tests, keys, ids and numbers outside the text are always the
 * item's. The copy is in `lang` (`text_language`) with no `translations`: it is that language's item,
 * which `project()` publishes as it publishes any. Null when the item has no text in `lang`.
 */
export function localizeItem<T>(type: ContentType, item: T, lang: string): T | null {
  if (!isObject(item)) return null;
  const base = isTextLanguage(item.text_language) ? item.text_language : "en";
  if (lang === base) return item;
  const text = isObject(item.translations) ? item.translations[lang] : undefined;
  const tree = textTree(type, item);
  if (!isLearn(type, item) || !isTextLanguage(lang) || !isObject(text) || tree === null) return null;
  const { translations: _, ...own } = localized(tree, item, text, "", keptPaths(type, item, text, `translations.${lang}`)) as Record<string, unknown>;
  return { ...own, text_language: lang } as T;
}

/** Whether a translation must have text under a node at `path` (relative to it): not a field it keeps in the item's language. */
function wanted(node: TextNode, value: unknown, path: string, kept: ReadonlySet<string>): boolean {
  if (kept.has(path)) return false;
  if (node.kind === "object" && node.visual !== true && node.open !== true && isObject(value) && [...kept].some((k) => k.startsWith(`${path}.`))) {
    return [...node.props.keys()].some((k) => wanted(propNode(node, k, value), value[k], `${path}.${k}`, kept));
  }
  return hasText(node, value);
}

/** Whether a value has learner text under a node: what a translation must then have too (L3). */
function hasText(node: TextNode, value: unknown): boolean {
  if (node.kind === "text") return node.optional !== true && typeof value === "string" && value.trim() !== "";
  if (node.kind === "object") return isObject(value) && [...node.props.keys()].some((k) => hasText(propNode(node, k, value), value[k]));
  if (node.kind === "array") return Array.isArray(value) && value.some((v) => hasText(node.items, v));
  if (node.kind === "map") return isObject(value) && Object.values(value).some((v) => hasText(node.items, v));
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
/** `[[code-tabs]]`, `[[visual:…]]` and `[[img:…]]`, in the order they stand. */
const markersOf = (md: string) =>
  [...bracketMarkers(md, "code-tabs").filter((m) => m.inner === ""), ...bracketMarkers(md, "visual:"), ...bracketMarkers(md, "img:")].sort((a, b) => a.index - b.index).map((m) => m.marker);
const markers = (md: string) => [...markersOf(md), ...(md.match(/\{\{[a-z][a-z0-9_]*\}\}/g) ?? [])];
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
const words = (md: string) =>
  proseOf(md)
    .toLowerCase()
    .split(/[^a-z]+/)
    .filter(Boolean);

/**
 * L15: what is wrong with a link Learn draws, or null when it goes to an
 * allowed host. The host is the one a browser goes to (`new URL`), so a name
 * or password before it (`https://en.cppreference.com:x@example.org/`) is
 * refused, as is a target the page shows as text only (not http or https).
 */
function linkProblem(link: RenderedLink): string | null {
  const target = link.href.slice(0, 80);
  const onTheList = `a link is a web address on ${LINK_HOSTS.join(", ")}`;
  if (!link.drawn) return `link to "${target}" is not on the allowed list: ${onTheList}`;
  let url: URL;
  try {
    url = new URL(link.href);
  } catch {
    return `link to "${target}" is not a web address: ${onTheList}`;
  }
  const host = url.hostname.toLowerCase();
  if (url.username !== "" || url.password !== "") return `link to ${host} has a name or password before its host ("${target}"): ${onTheList}, written plainly`;
  return LINK_HOSTS.includes(host) ? null : `link to ${host} is not on the allowed list (${LINK_HOSTS.join(", ")})`;
}

// --- one translation against the item --------------------------------------------------------------

/**
 * A piece of learner text: where it is, its top-level key, and the text.
 * `data`: a string in a visual's data outside `VISUAL_TEXT` (a dry run's step
 * name or variable), read for links only (L15).
 */
interface Leaf {
  readonly at: string;
  readonly top: string;
  readonly text: string;
  readonly data?: true;
  /** A field the translation keeps in the item's language (`keep_base`): read for links, not as this language. */
  readonly kept?: true;
}

interface Walk {
  readonly lang: string;
  readonly report: RuleReport;
  /** The text found, for the rules on a language as a whole (L9–L11, L15) and its word count. */
  readonly leaves: Leaf[];
  /** The item's own language: the one a kept field is in. */
  readonly base: string;
  /** Where the translation is (`translations.hi-Latn`): paths in `kept` are below it. */
  readonly root: string;
  /** The fields it keeps in the item's language (`keep_base`), by path. */
  readonly kept: ReadonlySet<string>;
}

/** Whether `at` is a field the translation keeps in the item's language. */
const isKept = (w: Walk, at: string) => at.startsWith(`${w.root}.`) && w.kept.has(at.slice(w.root.length + 1));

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
  if (wb >= CUT_SHORT_MIN_WORDS && text.trim() !== "") {
    const ratio = wt / wb;
    if (ratio < CUT_SHORT) errors.push(`${at}: ${wt} words, the item has ${wb}: it looks cut short`);
    else if (wb >= LENGTH_MIN_WORDS && (ratio < LENGTH_RANGE[0] || ratio > LENGTH_RANGE[1])) warnings.push(`${at}: ${wt} words against the item's ${wb} (${Math.round(ratio * 100)}%): check it says the same, no less and no more`);
  }
  if (w.lang === "hi-Latn" && DEVANAGARI.test(text)) errors.push(`${at}: Hinglish is written in Latin script, not Devanagari`);
  // L8 on the words around the code: a hint, an option or a format line that is all code is rightly the same in both.
  const a = shingles(proseOf(base));
  const b = shingles(proseOf(text));
  if (a.size >= COPY_MIN_SHINGLES && b.size >= COPY_MIN_SHINGLES && jaccard(a, b) >= COPY_AT) errors.push(`${at}: not translated: ${Math.round(jaccard(a, b) * 100)}% the same words as the item's text`);
}

/** A list's entries by what each has under `key`: the first with it, as a search from the start finds. */
function firstBy(list: readonly unknown[], key: string): ReadonlyMap<unknown, unknown> {
  const out = new Map<unknown, unknown>();
  for (const entry of list) if (isObject(entry) && !out.has(entry[key])) out.set(entry[key], entry);
  return out;
}

/**
 * A value under an open node (a visual's data outside `VISUAL_TEXT`), as it
 * comes: the same as the item's, text compared as text and read for links,
 * arrays by an id-like key or by position.
 */
function compareFree(base: unknown, text: unknown, at: string, top: string, w: Walk): void {
  if (typeof text === "string") {
    if (typeof base !== "string") w.report.errors.push(`${at}: the item has no text here`);
    else {
      compareText(base, text, at, top, w);
      w.leaves.push({ at, top, text, data: true });
    }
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
    const firsts = firstBy(base, by);
    for (const [i, t] of text.entries()) {
      const id = (t as Record<string, unknown>)[by];
      const match = firsts.get(id);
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
    if (typeof text !== "string") {
      // Not text in the item either (a table's number cell): the same value in every language.
      if (text !== base) errors.push(`${at}: only text is translated; this differs from the item's value`);
      return;
    }
    if (typeof base !== "string") errors.push(`${at}: the item has no text here`);
    else if (isKept(w, at)) {
      // Kept in the item's language (keep_base): Learn shows the item's text there, so a copy is that text exactly.
      if (text !== base) errors.push(`${at}: kept in ${languageName(w.base)} (keep_base), so it is the item's text exactly, or left out: Learn shows the item's text there, never this one`);
      w.leaves.push({ at, top, text, kept: true });
    } else {
      compareText(base, text, at, top, w);
      w.leaves.push({ at, top, text });
    }
    return;
  }
  if (node.kind === "object" || node.kind === "map") {
    // Inside a visual's data the schema says nothing of the shape: a value of another shape is compared as it comes.
    if (!isObject(text)) {
      if (node.kind === "object" && node.open === true) compareFree(base, text, at, top, w);
      return;
    }
    if (!isObject(base)) {
      errors.push(`${at}: the item has nothing here`);
      return;
    }
    const root = top === "";
    const child = (k: string) => (node.kind === "map" ? node.items : propNode(node, k, base));
    for (const [k, v] of Object.entries(text)) {
      // The translation's own list of the fields it keeps in the item's language: not text (keptPaths reads it).
      if (root && k === KEEP_BASE) continue;
      if (!(k in base)) errors.push(`${at}.${k}: the item has no ${k}`);
      else walk(child(k), base[k], v, `${at}.${k}`, root ? k : top, w);
    }
    // A field kept in the item's language may be left out: Learn shows the item's.
    const relative = (k: string) => `${at}.${k}`.slice(w.root.length + 1);
    for (const k of node.kind === "map" ? Object.keys(base) : node.props.keys()) if (!(k in text) && wanted(child(k), base[k], relative(k), w.kept)) errors.push(`${at}.${k} missing`);
    return;
  }
  if (!Array.isArray(text)) {
    compareFree(base, text, at, top, w);
    return;
  }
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
  const lists = new Map<string, ReadonlyMap<unknown, unknown>>();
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
    const firsts = lists.get(k) ?? firstBy(base, k);
    lists.set(k, firsts);
    const match = firsts.get(id);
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

/** Every string under a value, and each object's keys (a dry run's variable names head its table), as data leaves. */
function dataLeaves(value: unknown, at: string, top: string, out: Leaf[], depth = 0): void {
  if (depth > 32) return;
  if (typeof value === "string") out.push({ at, top, text: value, data: true });
  else if (Array.isArray(value)) value.forEach((v, i) => dataLeaves(v, `${at}[${i}]`, top, out, depth + 1));
  else if (isObject(value)) {
    for (const [k, v] of Object.entries(value)) {
      out.push({ at: `${at}.${k}`, top, text: k, data: true });
      dataLeaves(v, `${at}.${k}`, top, out, depth + 1);
    }
  }
}

/** The learner text of the item's own fields, by the text schema: what L9–L11 and L15 read in the base language. */
function baseLeaves(node: TextNode, value: unknown, at: string, top: string, out: Leaf[]): void {
  const path = (k: string) => (at === "" ? k : `${at}.${k}`);
  if (node.kind === "text") {
    if (typeof value === "string") out.push({ at, top, text: value });
  } else if (node.kind === "object") {
    if (!isObject(value)) {
      if (node.open === true) dataLeaves(value, at, top, out);
      return;
    }
    for (const k of node.props.keys()) if (k in value) baseLeaves(propNode(node, k, value), value[k], path(k), top === "" ? k : top, out);
    // Inside a visual's data, the rest is read for links.
    if (node.open === true) for (const [k, v] of Object.entries(value)) if (!node.props.has(k)) dataLeaves(v, path(k), top, out);
  } else if (node.kind === "map") {
    if (isObject(value)) for (const [k, v] of Object.entries(value)) baseLeaves(node.items, v, path(k), top, out);
  } else if (node.kind === "array") {
    if (Array.isArray(value)) value.forEach((v, i) => baseLeaves(node.items, v, `${at}[${i}]`, top, out));
  } else if (node.kind === "free") dataLeaves(value, at, top, out);
}

/**
 * L15 on one learner text outside an item (a track's description in a
 * manifest, which Learn's course page draws as Markdown): what is wrong with
 * each link Learn would draw, and each line that looks like a code block's or
 * a heading's start but shows as text.
 */
export function linkProblems(md: string): string[] {
  const shown = renderedMarkdown(md);
  return [...shown.links.flatMap((l) => linkProblem(l) ?? []), ...shown.stray.map(strayLine)];
}

/** A line that looks like a code block's or a heading's start but opens none: Learn's renderer draws it as plain text. */
const strayLine = (line: number) => `line ${line} shows as plain text on Learn's page: \`\`\` or ~~~ opens a code block only with a language name alone after it, and a # heading starts at the beginning of its line`;

// --- a language as a whole ----------------------------------------------------------------------------

/**
 * L9–L11, L15 on one language's text: `label` names it in the messages. Links
 * are read as Learn's renderer reads them (content-markdown.ts), a visual's
 * data as a table row of the published editorial; a line that looks like a
 * code block's or a heading's start but shows as text is named too.
 */
function languageProblems(lang: string, leaves: readonly Leaf[], label: string, r: RuleReport): void {
  for (const leaf of leaves) {
    const shown = leaf.data === true ? { links: inlineLinks(leaf.text.replace(/\n/g, " ")), stray: [] } : renderedMarkdown(leaf.text);
    for (const link of shown.links) {
      const problem = linkProblem(link);
      if (problem !== null) r.errors.push(`${leaf.at}: ${problem}`);
    }
    for (const line of shown.stray) r.errors.push(`${leaf.at}: ${strayLine(line)}`);
  }
  // A field kept in the item's language (keep_base) is not this language's prose.
  const prose = leaves.filter((l) => l.data !== true && l.kept !== true && !NOTATION.has(l.top));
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
    // To one decimal, as the message says it: 20.3 is over 20, 20.0 is not.
    const mean = Number((lengths.reduce((n, x) => n + x, 0) / Math.max(1, lengths.length)).toFixed(1));
    if (lengths.length >= SENTENCES_MIN && mean > SENTENCE_MAX_WORDS) r.warnings.push(`${l.at}: sentences have ${mean} words on average; simple English keeps them to ${SENTENCE_MAX_WORDS} or fewer`);
  }
  const hard = [...new Set(all.filter((x) => Object.hasOwn(HARD_WORDS, x)))];
  if (hard.length > 0) r.warnings.push(`${label}: hard words for a second-year student: ${hard.map((x) => `"${x}" (say ${HARD_WORDS[x]})`).join(", ")}`);
}

/** L13: the language a file's name says (`editorial.hg.md`, `statement.en.md`), or null. */
const fileLanguage = (file: string): string | null => (/\.(?:hg|hi-latn)\.[a-z0-9]+$/i.test(file) ? "hi-Latn" : /\.en\.[a-z0-9]+$/i.test(file) ? "en" : null);

/** The words a text is compared by, as `shingles` reads them: lower case, letters and digits. */
const plainWords = (text: string) =>
  text
    .toLowerCase()
    .replace(/[^a-z0-9 ]+/g, " ")
    .split(/\s+/)
    .filter(Boolean);

/** Changed words the measure below follows: far over 20% of any text we have, so more of them is a text rewritten. */
const MOST_EDITS = 10_000;

/**
 * F1-A2's measure of change: the share of the two texts' words that the other
 * keeps, in order (2 × their longest common run of words, in order, over all
 * their words; Myers' diff). One word changed in a 26-word MCQ stem keeps 96%;
 * a fifth of the words changed keeps 80%. Word 3-grams (`jaccard`) would score
 * that one word at 78% and block a typo fix, which F1-A2 never does. The diff
 * stops once more than 20% has changed, so a rewritten lesson costs no more
 * than that; and after MOST_EDITS words, so two very long texts do not cost
 * the square of their length.
 */

export function textKept(before: string, after: string): number {
  const a = plainWords(before);
  const b = plainWords(after);
  const total = a.length + b.length;
  if (total === 0) return 1;
  const limit = Math.min(total, Math.ceil(total * (1 - CHANGED_BELOW)) + 1);
  const most = Math.min(limit, MOST_EDITS);
  // One is longer by more than may change: that alone says it, and the diff would only count to it.
  if (Math.abs(a.length - b.length) > limit) return 1 - (limit + 1) / total;
  const offset = most + 1;
  const furthest = new Int32Array(2 * most + 3);
  for (let d = 0; d <= most; d++) {
    for (let k = -d; k <= d; k += 2) {
      let x = k === -d || (k !== d && furthest[offset + k - 1]! < furthest[offset + k + 1]!) ? furthest[offset + k + 1]! : furthest[offset + k - 1]! + 1;
      let y = x - k;
      while (x < a.length && y < b.length && a[x] === b[y]) {
        x++;
        y++;
      }
      furthest[offset + k] = x;
      if (x >= a.length && y >= b.length) return 1 - d / total;
    }
  }
  return 1 - (limit + 1) / total;
}

/**
 * L1: the languages the item needs, against what it has, the manifest's and
 * the published version's. When the store cannot say which languages the
 * published version has (a newer draft is kept over it: P09 stores each
 * version's), the kept draft's stand in for them: that draft was held to this
 * same rule against the live version, so it has at least the live one's, and
 * a later version keeps them (F1-A2: publishing must not take a language away).
 */
function requiredLanguages(learn: boolean, base: TextLanguage, have: ReadonlySet<string>, context: RuleContext, r: RuleReport): void {
  const manifest = context.languages ?? [];
  const published = learn ? context.published : undefined;
  const live = published?.languages ?? null;
  const draft = live === null ? published?.draft : undefined;
  const needed = [...new Set([...(learn ? REQUIRED_TEXT_LANGUAGES : []), ...manifest, ...(live ?? draft?.languages ?? [])])];
  for (const lang of needed) {
    if (have.has(lang)) continue;
    const at = `translations.${lang} missing`;
    const name = languageName(lang);
    if (!learn) r.warnings.push(`not on Learn: language not required (${lang})`);
    else if (published === undefined) {
      if (manifest.includes(lang)) r.errors.push(`${at}: this bundle's manifest asks for ${manifest.join(" and ")}`);
      else r.errors.push(`${at}: Learn needs ${needed.map(languageName).join(" and ")} in every item`);
    } else if (live?.includes(lang) === true) r.errors.push(`${at}: the live version ${published.version} has ${name}; keep it in every later version`);
    else if (draft?.languages.includes(lang) === true) {
      r.errors.push(`${at}: the kept version ${draft.version}, a draft over the live version ${published.version}, has ${name}; keep it in every later version (which languages the live version has is not stored, so this version must not drop one the draft has)`);
    } else {
      const none =
        live !== null
          ? `the live version ${published.version} has none`
          : draft !== undefined
            ? `the kept version ${draft.version}, a draft over the live version ${published.version}, has none`
            : `which languages the live version ${published.version} has is not known`;
      if (published.similarity >= CHANGED_BELOW) r.warnings.push(`${at}: add ${name} in the next version (${none}, and this one changes its text by less than 20%)`);
      else r.errors.push(`${at}: the text changed by more than 20% since the live version ${published.version}, so this version needs ${name} too`);
    }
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
  const learn = isLearn(type, item);
  const have = new Set<string>([base, ...Object.keys(translations).filter((l) => l !== base)]);
  requiredLanguages(learn, base, have, context, r);
  const tree = textTree(type, item);
  if (tree === null) return;
  const counts: string[] = [];
  // The base language: script, links and how it reads (L9–L11, L15).
  const own: Leaf[] = [];
  baseLeaves(tree, item, "", "", own);
  const textLeaves = (leaves: readonly Leaf[]) => leaves.filter((l) => l.data !== true);
  if (base === "hi-Latn") for (const l of textLeaves(own)) if (DEVANAGARI.test(l.text)) r.errors.push(`${l.at}: Hinglish is written in Latin script, not Devanagari`);
  languageProblems(base, own, `the item's ${languageName(base)}`, r);
  counts.push(`${base} ${textLeaves(own).reduce((n, l) => n + countWords(l.text), 0)} words`);
  for (const [lang, text] of Object.entries(translations)) {
    const at = `translations.${lang}`;
    // L2: never the base language (the schema allows only en and hi-Latn).
    if (lang === base) {
      r.errors.push(`${at}: the item is written in ${base} already; a translation is in the other language`);
      continue;
    }
    if (!isObject(text)) continue;
    // L3–L9, field by field; the fields kept in the item's language on purpose (keep_base) as the item's.
    const kept = keptPaths(type, item, text, at, r);
    const w: Walk = { lang, base, report: r, leaves: [], root: at, kept };
    walk(tree, item, text, at, "", w);
    languageProblems(lang, w.leaves, at, r);
    const keeps = kept.size === 0 ? "" : ` (${[...kept].join(", ")} kept in ${languageName(base)})`;
    counts.push(`${lang} ${textLeaves(w.leaves.filter((l) => l.kept !== true)).reduce((n, l) => n + countWords(l.text), 0)} words${keeps}`);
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
    if ((type === "web-problem" || isProject2(item)) && typeof text.editorial === "string") {
      const mine: RuleReport = { errors: [], warnings: [] };
      checkWebEditorial(text.editorial, mine);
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
  if (isLearn(type, item) && isObject(item.translations)) {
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
