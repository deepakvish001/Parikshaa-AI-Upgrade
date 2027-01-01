import type { ContentType } from "@parikshaa/store";
import { bracketMarkers } from "./linear-text.js";
import type { ContentFile, DesignItem, DsaItem, LabItem, LessonItem, McqItem, Project2Item, ProjectItem, SqlItem, WebItem } from "./content/types.js";
import { encodeWebFiles, familyOf, LAB_RESERVED, LAB_TRACKS, labKitProblems, nextCheckProblems, projectKitProblems, projectLanguagesOf, projectText, projectWords, runsPython, serverCheckProblems, runOf, webCheckProblems, webFilesProblems, webSetupProblems, type WebFiles } from "@parikshaa/core";
import { extrasRules } from "./content-extras.js";
import { isProject2 } from "./content/schema-file.js";
import { starterRules } from "./content-starters.js";
import { mediaRefProblems } from "./content-media-refs.js";
import { textProblems } from "./content-text.js";
import { editorialVisualMarkers, visualProblems } from "./content-visual-rules.js";

/**
 * Gate 2 of a content upload (docs/content/CONTENT-FORMAT.md §11): what an
 * item means, once its schema has passed: slugs, difficulty and level, test
 * groups and totals, a reference in every language, the editorial's headings
 * and markers, MCQ keys, rubric weights. And gate 11, duplicates: within the
 * bundle and against what the site has already.
 *
 * The offline validator, `scripts/content-validate.mjs`, runs these same
 * functions from `packages/api/dist/` (plan P02a, D15), so an item that passes
 * there passes here. The rules on visuals are in `content-visual-rules.ts`, on
 * pictures in `content-media-refs.ts`, on each language's text in
 * `content-text.ts`: `ruleProblems()` calls them, and a new rule is written
 * once, in the module it belongs to.
 *
 * Every message is for the author: it says what is wrong and, where it can,
 * what to do.
 */

export interface RuleReport {
  readonly errors: string[];
  readonly warnings: string[];
}

/** What gate 2 may read besides the item itself. */
export interface RuleContext {
  /**
   * The bundle's other files (pictures, Markdown, code) by their path below
   * its root, as `readBundle()` gives them; empty for a single-file bundle.
   * The picture rules read them (F3 §3.3, plan P05).
   */
  readonly assets?: ReadonlyMap<string, Uint8Array>;
  /** Where the item sits in the bundle (`dsa/two-sum/item.json`), for paths relative to it. */
  readonly file?: string;
  /** The bundle manifest's `languages` (v1.1): every Learn item has them all, base and translations (content-text.ts). */
  readonly languages?: readonly string[];
  /**
   * The slug's published version, when the site has one (the upload only; the
   * offline validator cannot see the site): which languages it had and how
   * like its base text this item's is. A later version may then miss a
   * language the live one lacked, with a warning, unless the text changed by
   * more than 20% (F1-A2, content-text.ts).
   */
  readonly published?: PublishedText;
  /** The `$file`s the item was read from (`BundleItem.sources`): a file named for the other language is a warning (L13). */
  readonly sources?: readonly { readonly at: string; readonly file: string }[];
}

/** What gate 2 knows of a slug's published version (`RuleContext.published`). */
export interface PublishedText {
  readonly version: number;
  /**
   * Its languages, base and translations; null when the store no longer has
   * that version's item (a newer draft sits on it) and so cannot say. Until
   * the languages are stored with each version (P09), the kept draft's
   * (`draft`) stand in for them.
   */
  readonly languages: readonly string[] | null;
  /** The newer draft kept over it, when there is one: its version and languages, base first. */
  readonly draft?: { readonly version: number; readonly languages: readonly string[] };
  /**
   * How much of its base text, as Learn shows it, this item's keeps, word by
   * word in order (0–1, content-text.ts `textKept`): one word changed in a
   * short MCQ stem is still well over 0.8.
   */
  readonly similarity: number;
}

const LANGS = ["c", "cpp", "java", "python", "javascript"] as const;
const LLD_LANGS = ["cpp", "java", "javascript", "python"] as const;
/** Libraries whose import takes most of a second: a problem about one has fewer tests, each with several cases. */
const SLOW_START = ["numpy", "pandas"];
const PROBLEM_SITES =
  /(leetcode\.com|geeksforgeeks\.org|interviewbit\.com|hackerrank\.com|codeforces\.com|codechef\.com|hackerearth\.com|indiabix\.com|takeuforward\.org|naukri\.com\/code360|codingninjas\.com|spoj\.com|atcoder\.jp|algoexpert\.io|educative\.io|neetcode\.io)/i;
const CLICHES = ["delve", "tapestry", "in today's fast-paced", "it's worth noting", "it is worth noting", "as an ai", "embark on", "unlock the power", "game-changer", "seamlessly", "in the realm of"];
const EDITORIAL_HEADINGS: Record<string, readonly string[]> = {
  en: ["Problem", "Understand The Problem", "Coming Up With The Solution", "Writing The Solution", "Testing / Reflection"],
  "hi-Latn": ["Samasya", "Samasya samjho", "Hal tak pahuncho", "Code likho", "Jaancho aur seekho"],
};
const APTITUDE_HEADINGS: Record<string, readonly string[]> = { en: ["Understand", "Plan", "Solve", "Check"], "hi-Latn": ["Samjho", "Plan", "Hal", "Jaancho"] };
/**
 * An L0 problem's editorial (DSA-CP §5d, §16 #15; plan P03): one approach, the
 * optimal one, under this `###` heading in step 2 instead of the brute → optimal
 * journey. The brute and optimal headings are still taken. A `standard` L0
 * editorial needs only 800 words (`L0_EDITORIAL_WORDS`); a `long` one is held to
 * its level's target (`LONG_EDITORIAL_WORDS`).
 */
export const L0_EDITORIAL_HEADING: Readonly<Record<string, string>> = { en: "Direct approach", "hi-Latn": "Seedha tareeka" };
/** A `standard` L0 editorial's word target: lower than the item's own `target_words`, this one holds. */
export const L0_EDITORIAL_WORDS = 800;
/**
 * A `long` DSA editorial's word target by the problem's level (owner decision 11,
 * 3 Dec 2026; tracker 142w): the length grows with the problem's depth, never
 * with filler. Higher than the item's own `target_words`, this one holds, in
 * each language; the gate fails below 85% of it (2,550 · 4,675 · 8,075 · 9,350),
 * words counted outside code blocks.
 */
export const LONG_EDITORIAL_WORDS: Readonly<Record<string, number>> = { L0: 3000, L1: 5500, L2: 9500, L3: 11000, L4: 11000 };
/**
 * Whether a lesson's hands-on task must have at least 8 tests with 2 or more
 * each of samples, minimal, boundary and edge and 1 hidden (plan D17, D20, VF29):
 * a warning until the samples have them (P07 turns it on).
 */
export const HANDS_ON_TESTS_REQUIRED = false;
const HANDS_ON_GROUPS = ["samples", "minimal", "boundary", "edge"] as const;
const HANDS_ON_MIN_TESTS = 8;
const HANDS_ON_MIN_PER_GROUP = 2;
/** A lesson's words in any language: its sections' bodies and their questions and answers (the 800-word floor). */
export const LESSON_MIN_WORDS = 800;
const MIN_TESTS: Record<string, number> = { L0: 15, L1: 20, L2: 30, L3: 40, L4: 50 };
const LEVEL_DIFFICULTY: Record<string, string> = { L0: "easy", L1: "easy", L2: "medium", L3: "hard", L4: "hard" };
const BRUTE_GROUPS = ["samples", "minimal", "edge", "random_small", "output_edge"];

const stripCode = (md: string) => md.replace(/```[\s\S]*?```/g, " ");
export const countWords = (md: string) =>
  stripCode(md)
    .split(/\s+/)
    .filter((w) => /[A-Za-z0-9]/.test(w)).length;
const headings = (md: string, level: number) =>
  stripCode(md)
    .split("\n")
    .filter((l) => l.startsWith(`${"#".repeat(level)} `))
    .map((l) => l.slice(level + 1).trim());
const same = (a: readonly string[], b: readonly string[]) => a.length === b.length && a.every((x, i) => x === b[i]);

/** Whether the brute solution is held to a test group (CONTENT-FORMAT §4). */
export const bruteHeldTo = (group: { readonly group: string; readonly brute?: boolean }) => group.brute ?? BRUTE_GROUPS.includes(group.group);

export interface EditorialOptions {
  readonly needCodeTabs?: boolean;
  readonly visuals?: readonly { id: string }[];
  /**
   * The problem's level: an L0 editorial may take the one-approach shape, and a `standard` one needs only 800 words
   * (`L0_EDITORIAL_*`); a `long` DSA editorial is held to its level's target (`LONG_EDITORIAL_WORDS`).
   */
  readonly level?: string | undefined;
  /** A DSA editorial: step 2 walks from `### Brute force` to `### Optimal` (or, at L0, has the one direct approach). */
  readonly approaches?: boolean;
}

/**
 * The word target the gate holds an editorial to, in every language, and how a
 * report names it: a `standard` L0 editorial the lower of its own target and 800;
 * a `long` DSA editorial (`approaches`) the higher of its own target and its
 * level's (`LONG_EDITORIAL_WORDS`); any other its own target.
 */
export function editorialTarget(length: { readonly form: string; readonly target_words: number }, options: EditorialOptions = {}): { readonly target: number; readonly named: string } {
  const own = length.target_words;
  if (length.form === "standard" && options.level === "L0" && own > L0_EDITORIAL_WORDS) return { target: L0_EDITORIAL_WORDS, named: `the L0 target ${L0_EDITORIAL_WORDS}` };
  const level = length.form === "long" && options.approaches === true && options.level !== undefined ? LONG_EDITORIAL_WORDS[options.level] : undefined;
  if (level !== undefined && level > own) return { target: level, named: `the ${options.level} long target ${level}` };
  return { target: own, named: `the target ${own}` };
}

/** Each marker that is replaced by what it names stands once: publishing writes the code, or the dry run, out in full at each. */
function markersOnce(md: string, r: RuleReport): void {
  const seen = new Set<string>();
  for (const [marker] of md.matchAll(/\[\[(?:code-tabs|visual:[a-z0-9-]{1,40})\]\]/g)) {
    if (seen.has(marker) && !r.errors.includes(`editorial: ${marker} more than once`)) r.errors.push(`editorial: ${marker} more than once`);
    seen.add(marker);
  }
}

/** An editorial's headings, callouts, markers and length, in the language `lang` (the translations' too, content-text.ts). */
export function checkEditorial(md: string, length: { form: string; target_words: number } | undefined, lang: string, r: RuleReport, options: EditorialOptions = {}) {
  const want = EDITORIAL_HEADINGS[lang] ?? EDITORIAL_HEADINGS.en!;
  const l0 = options.level === "L0";
  const h2 = headings(md, 2);
  if (!same(h2, want)) r.errors.push(`editorial: ## headings must be exactly ${want.map((h) => `"${h}"`).join(", ")} in order; found ${h2.map((h) => `"${h}"`).join(", ") || "none"}`);
  const long = length?.form === "long";
  const notes = (md.match(/^> \*\*Note:\*\*/gm) ?? []).length;
  if (notes < (long ? 3 : 1)) r.errors.push(`editorial: ${notes} "> **Note:**" callouts, need at least ${long ? 3 : 1}`);
  const why = (md.match(/Why this example\?|Kyun ye example\?/g) ?? []).length;
  if (why < (long ? 3 : 1)) r.errors.push(`editorial: "Why this example?" appears ${why} times, need at least ${long ? 3 : 1}`);
  if ((options.needCodeTabs ?? true) && !md.includes("[[code-tabs]]")) r.errors.push("editorial: [[code-tabs]] missing (where the reference code goes)");
  markersOnce(md, r);
  editorialVisualMarkers(md, options.visuals ?? [], r);
  if (options.approaches === true) {
    const step2 = headings(`## ${md.split(/^## /m)[3] ?? ""}`, 3);
    const direct = L0_EDITORIAL_HEADING[lang] ?? L0_EDITORIAL_HEADING.en!;
    if (!(l0 && step2.some((x) => x.startsWith(direct)))) {
      for (const h of ["Brute force", "Optimal"]) {
        if (!step2.some((x) => x.startsWith(h))) r.errors.push(`editorial: "### ${h}" missing in step 2${l0 ? ` (an L0 editorial may have one "### ${direct}" instead)` : ""}`);
      }
    }
  }
  const words = countWords(md);
  if (length !== undefined) {
    const { target, named } = editorialTarget(length, options);
    if (words < 0.85 * target) r.errors.push(`editorial: ${words} words, below 85% of ${named}`);
    else if (words < target) r.warnings.push(`editorial: ${words} words, under ${named}`);
  }
  if (!/time complexity/i.test(md) && !/samay/i.test(md)) r.errors.push("editorial: no time complexity in Testing / Reflection");
}

/** An aptitude explanation's `###` headings in the language `lang` (the translations' too, content-text.ts). */
export function checkAptitudeHeadings(md: string, lang: string, r: RuleReport): void {
  const want = APTITUDE_HEADINGS[lang] ?? APTITUDE_HEADINGS.en!;
  const h3 = headings(md, 3);
  if (!same(h3, want)) r.errors.push(`explanation: ### headings must be ${want.join(", ")}; found ${h3.join(", ") || "none"}`);
}

/** A lesson's words, as the 800-word floor counts them: its sections' bodies and their questions and answers. */
export const lessonWords = (sections: readonly { readonly body?: unknown; readonly qa?: readonly { readonly q?: unknown; readonly a?: unknown }[] }[]): number =>
  countWords(sections.map((s) => `${String(s.body ?? "")} ${(s.qa ?? []).map((x) => `${String(x.q ?? "")} ${String(x.a ?? "")}`).join(" ")}`).join("\n"));

/**
 * What a hands-on task's tests lack (plan VF29): at least 8, with 2 or more of
 * each of samples, minimal, boundary and edge, and 1 hidden. Null when nothing.
 */
export function handsOnShortfall(tests: readonly { readonly group?: string; readonly hidden: boolean }[]): string | null {
  const count = (g: string) => tests.filter((t) => t.group === g).length;
  const short = HANDS_ON_GROUPS.filter((g) => count(g) < HANDS_ON_MIN_PER_GROUP).map((g) => `${g} ${count(g)}/${HANDS_ON_MIN_PER_GROUP}`);
  if (tests.length >= HANDS_ON_MIN_TESTS && short.length === 0 && tests.some((t) => t.hidden)) return null;
  const lacks = [...(tests.length < HANDS_ON_MIN_TESTS ? [`${tests.length}/${HANDS_ON_MIN_TESTS} tests`] : []), ...short, ...(tests.some((t) => t.hidden) ? [] : ["no hidden test"])];
  return `a task needs at least ${HANDS_ON_MIN_TESTS} tests, ${HANDS_ON_MIN_PER_GROUP} or more each of ${HANDS_ON_GROUPS.join(", ")} (its "group"), and 1 hidden; it has ${lacks.join(", ")}`;
}

/**
 * The callouts Learn draws, by the name in a quote's first line `> [!NAME]`, in
 * any case (STAGING-FINISH §3, CONTENT-FORMAT §2d; brand `markdown.tsx`). A quote
 * that opens with any other name shows as a plain quote, marker and all.
 */
export const CALLOUT_NAMES: readonly string[] = ["NOTE", "TIP", "WARNING", "SUMMARY", "STEPS", "INTERVIEW"];
/** Fields that hold code or a test's data, not Markdown: their lines are never read as callouts. */
const CODE_FIELDS = new Set(["src", "starter", "solution", "stdin", "expected_output", "input", "expected", "output", "content"]);
const CALLOUT_LINE = /^ {0,3}(?:> ?)+\[!([A-Za-z]+)\]/;
const visualMarker = (line: string): string | undefined => bracketMarkers(line, "visual:")[0]?.marker;

/** Each line of a Markdown text outside its fenced code blocks (``` or ~~~). */
function proseLines(md: string): string[] {
  const out: string[] = [];
  let fence: string | null = null;
  for (const line of md.split("\n")) {
    const open = /^ {0,3}(`{3,}|~{3,})/.exec(line);
    if (fence !== null) {
      if (open !== null && open[1]![0] === fence[0] && open[1]!.length >= fence.length && line.trim() === open[1]) fence = null;
    } else if (open !== null) fence = open[1]!;
    else out.push(line);
  }
  return out;
}

/**
 * Every Markdown text of an item, in every language, with its path
 * (`editorial`, `translations.hi-Latn.sections[2].body`): each string that is
 * not code or a test's data.
 */
function markdownTexts(value: unknown, at: string, out: { readonly at: string; readonly text: string }[], depth = 0): void {
  if (depth > 32) return;
  if (typeof value === "string") {
    if (value.includes("\n") || value.includes("[")) out.push({ at, text: value });
  } else if (Array.isArray(value)) value.forEach((v, i) => markdownTexts(v, `${at}[${i}]`, out, depth + 1));
  else if (typeof value === "object" && value !== null) {
    for (const [k, v] of Object.entries(value)) if (!CODE_FIELDS.has(k)) markdownTexts(v, at === "" ? k : `${at}.${k}`, out, depth + 1);
  }
}

/**
 * The rich-format rules on any Markdown text (CONTENT-FORMAT §2d, §7a): a
 * quote that opens with a `[!NAME]` Learn does not draw is a warning (it
 * shows as a plain quote); in a lesson, a `[[visual:...]]` in a section's
 * body is an error, since a lesson section's one visual (`sections[].visual`)
 * is drawn at the section's end and a marker would show as it is.
 */
function checkMarkdown(type: ContentType, item: Record<string, unknown>, r: RuleReport): void {
  const texts: { readonly at: string; readonly text: string }[] = [];
  markdownTexts(item, "", texts);
  for (const { at, text } of texts) {
    const lines = proseLines(text);
    const unknown = new Set<string>();
    for (const line of lines) {
      const name = CALLOUT_LINE.exec(line)?.[1];
      if (name !== undefined && !CALLOUT_NAMES.includes(name.toUpperCase())) unknown.add(name);
    }
    for (const name of unknown) r.warnings.push(`${at}: [!${name}] is not a callout Learn draws (${CALLOUT_NAMES.join(", ")}): it shows as a plain quote`);
    if (type === "lesson" && /(?:^|\.)sections\[\d+\]\.body$/.test(at)) {
      const marker = lines.map((l) => visualMarker(l.replace(/`[^`]*`/g, ""))).find((m) => m !== undefined);
      if (marker !== undefined) r.errors.push(`${at}: ${marker} is not drawn in a lesson: a section's one visual is its \`visual\`, shown at the section's end; take the marker out`);
    }
  }
}

function checkCommon(item: Record<string, unknown>, r: RuleReport) {
  const text = JSON.stringify(item);
  const site = PROBLEM_SITES.exec(text);
  if (site !== null) r.errors.push(`links to another problem site (${site[1]}): use our own slugs in related`);
  const lower = text.toLowerCase();
  for (const c of CLICHES) if (lower.includes(c)) r.errors.push(`banned phrase "${c}" (EDITORIAL-STYLE section 6)`);
  const level = item.level as string | undefined;
  if (level !== undefined && item.difficulty !== undefined && LEVEL_DIFFICULTY[level] !== item.difficulty) r.errors.push(`level ${level} goes with difficulty ${LEVEL_DIFFICULTY[level]}, not ${String(item.difficulty)}`);
  const variants = item.variants as { params: { name: string }[]; sets: Record<string, unknown>[] } | undefined;
  if (variants !== undefined) {
    const names = variants.params.map((p) => p.name);
    variants.sets.forEach((set, i) => {
      if (!same(Object.keys(set).sort(), [...names].sort())) r.errors.push(`variants.sets[${i}] must give exactly ${names.join(", ")}`);
    });
    for (const n of names) if (!text.includes(`{{${n}}}`)) r.warnings.push(`variant parameter ${n} is never used as {{${n}}}`);
  }
  if (typeof item.seo === "object" && item.seo !== null) checkSeo(item.seo as SeoFields, r);
}

/** An item's search fields (CONTENT-FORMAT §2j), as the schema has already shaped them. */
interface SeoFields {
  readonly title?: unknown;
  readonly description?: unknown;
  readonly keywords?: unknown;
}
/** Common Hindi words: two of them in the search fields read as Hinglish (the language gate's L10 uses more). */
const HINGLISH_WORDS = new Set(["hai", "hain", "ka", "ki", "ke", "ko", "se", "aur", "mein", "kya", "kaise", "nahi", "karo", "seekho", "sawaal"]);

/**
 * The search fields (tracker 142w): the schema holds their lengths (title up to
 * 60 characters, description 120–155, 4–8 keywords); gate 2 holds them to plain
 * English, which is what a search page shows: no Devanagari, Markdown, markers or
 * links, and no keyword twice in another case. Hinglish words are a warning.
 */
function checkSeo(seo: SeoFields, r: RuleReport): void {
  const fields: [string, string][] = [];
  if (typeof seo.title === "string") fields.push(["seo.title", seo.title]);
  if (typeof seo.description === "string") fields.push(["seo.description", seo.description]);
  const keywords = Array.isArray(seo.keywords) ? seo.keywords.filter((k): k is string => typeof k === "string") : [];
  keywords.forEach((k, i) => fields.push([`seo.keywords[${i}]`, k]));
  for (const [at, value] of fields) {
    if (/[ऀ-ॿ]/.test(value)) r.errors.push(`${at}: search fields are in English (Latin script), not Devanagari`);
    if (/\[\[|\]\(|`|\*\*|<[a-z/]|https?:\/\/|www\./i.test(value)) r.errors.push(`${at}: plain text only (no Markdown, [[markers]], HTML or links)`);
  }
  const seen = new Map<string, number>();
  keywords.forEach((k, i) => {
    const key = k.trim().toLowerCase().replace(/\s+/g, " ");
    const first = seen.get(key);
    if (first !== undefined) r.errors.push(`seo.keywords[${i}]: "${k}" repeats seo.keywords[${first}]`);
    else seen.set(key, i);
  });
  const prose = fields.filter(([at]) => !at.startsWith("seo.keywords")).map(([, v]) => v).join(" ");
  const hindi = prose
    .toLowerCase()
    .split(/[^a-z]+/)
    .filter((w) => HINGLISH_WORDS.has(w));
  if (hindi.length >= 2) r.warnings.push(`seo: reads as Hinglish (${[...new Set(hindi)].join(", ")}): write the search fields in English`);
}

function dsa(item: DsaItem, r: RuleReport) {
  for (const lang of item.languages) {
    if (item.starters[lang] === undefined) r.errors.push(`starters: no ${lang} starter`);
    if (!item.solutions.some((s) => s.role === "reference" && s.lang === lang)) r.errors.push(`solutions: no ${lang} reference`);
    if (item.limits.time_ms[lang] === undefined) r.errors.push(`limits.time_ms: no ${lang}`);
  }
  if (!item.solutions.some((s) => s.role === "reference" && s.lang === "python")) r.errors.push("solutions: a Python reference is required (it makes the expected outputs)");
  // A second opinion on every small test: a brute, or, in a language track's problem, the Python reference beside the
  // track's own language (docs/content/SESSION-BRIEF-LANGUAGES.md). A course problem always has its brute.
  // An LLD problem is in four languages, C has no classes (docs/content/SESSION-BRIEF-LLD.md): its references hold each other.
  const lld = familyOf(item.slug) === "lld";
  const track = (item.languages.length === 1 || lld) && new Set(item.solutions.filter((s) => s.role === "reference").map((s) => s.lang)).size > 1;
  if (!track && !item.solutions.some((s) => s.role === "brute")) r.errors.push("solutions: no brute");
  // An HLD one is in Python, or in the same four (docs/content/SESSION-BRIEF-HLD-LANGS.md); its Python brute stays.
  const hld = familyOf(item.slug) === "hld";
  if ((lld || hld) && item.languages.length > 1) {
    if ([...item.languages].sort().join() !== LLD_LANGS.join()) r.errors.push(`languages: ${item.languages.join(", ")}; an ${hld ? "HLD" : "LLD"} problem is in ${LLD_LANGS.join(", ")}, or in one of them`);
  } else if (item.languages.length > 1 && (item.languages.length < LANGS.length || item.languages.includes("bash"))) r.errors.push(`languages: ${item.languages.length}; a problem is in all ${LANGS.length}, or in the one of its language track`);
  const wrong = item.solutions.filter((s) => s.role === "wrong");
  if (wrong.length < 2) r.errors.push(`solutions: ${wrong.length} wrong solutions, need at least 2`);
  for (const w of wrong) if (w.expect === undefined || w.why === undefined) r.errors.push("solutions: every wrong solution needs expect and why");
  // Threads in C++ take address space, and the judge limits it: at 256 MB a right answer cannot start its threads under gVisor (staging, 29 Dec 2026).
  if (item.languages.join() === "cpp" && item.tags.topics.includes("concurrency") && item.limits.memory_mb < 1024) r.errors.push(`limits.memory_mb: ${item.limits.memory_mb}; a C++ problem with threads needs 1024`);
  if (item.hints.length < 3) r.errors.push(`hints: ${item.hints.length}, need 3`);
  const names = new Set((item.generators ?? []).map((g) => g.name));
  const count: Record<string, number> = {};
  let total = 0;
  for (const [i, g] of item.test_plan.entries()) {
    const n = (g.tests?.length ?? 0) + (g.gen !== undefined ? (g.args?.length ?? 0) : 0);
    if (n === 0) r.errors.push(`test_plan[${i}] (${g.group}): no tests`);
    if (g.gen !== undefined && !names.has(g.gen)) r.errors.push(`test_plan[${i}]: generator ${g.gen} not defined`);
    if (g.gen === undefined && g.args !== undefined) r.errors.push(`test_plan[${i}]: args without gen`);
    if (g.group === "samples" && g.hidden) r.errors.push("test_plan: samples must have hidden false");
    if (g.group !== "samples" && !g.hidden) r.warnings.push(`test_plan: group ${g.group} is visible`);
    if (g.group === "samples") for (const t of g.tests ?? []) if (!t.explanation) r.errors.push("test_plan: every sample needs an explanation");
    for (const t of g.tests ?? []) if (t.input.length > 2048) r.warnings.push(`test_plan: a literal ${g.group} test is over 2 KB; use a generator`);
    count[g.group] = (count[g.group] ?? 0) + n;
    total += n;
  }
  // An FDE problem's tests are as few: each holds many cases, whole records and replies (docs/content/SESSION-BRIEF-FDE.md).
  // So are an LLD problem's, each a day of calls on the learner's objects, and an HLD one's, each a day of traffic.
  const slow = lld || hld || (item.languages.length === 1 && (item.tags.topics.some((t) => SLOW_START.includes(t)) || familyOf(item.slug) === "fde"));
  const need: Record<string, number> = slow ? { samples: 2, minimal: 1, boundary: 1, edge: 5, random_small: 5, random_large: 2, anti: 2 } : { samples: 2, minimal: 2, boundary: 2, edge: 5, random_small: item.level === "L0" ? 5 : 10, random_large: 3, anti: 1 };
  for (const [group, min] of Object.entries(need)) if ((count[group] ?? 0) < min) r.errors.push(`test_plan: ${count[group] ?? 0} ${group} tests, need at least ${min}`);
  const least = slow ? 18 : (MIN_TESTS[item.level] ?? 0);
  if (total < least) r.errors.push(`test_plan: ${total} tests in all, ${item.level} needs at least ${least}`);
  if (total > 400) r.errors.push(`test_plan: ${total} tests; at most 400 can be stored with a problem`);
  // An L0 problem may have the one optimal approach (L0_EDITORIAL_HEADING).
  for (const a of item.level === "L0" ? ["optimal"] : ["brute", "optimal"]) if (!item.approaches.some((x) => x.name === a)) r.errors.push(`approaches: no ${a}`);
  checkEditorial(item.editorial, item.editorial_length, item.text_language, r, { visuals: item.visuals ?? [], level: item.level, approaches: true });
  const levelTarget = item.editorial_length.form === "long" ? LONG_EDITORIAL_WORDS[item.level] : undefined;
  if (levelTarget !== undefined && item.editorial_length.target_words < levelTarget) {
    r.warnings.push(`editorial_length: target_words ${item.editorial_length.target_words} is under the ${item.level} long target ${levelTarget}, which the gate holds the editorial to: write ${levelTarget}`);
  }
}

function sql(item: SqlItem, r: RuleReport) {
  const purposes = new Set(item.datasets.map((d) => d.purpose));
  for (const p of ["sample", "empty", "many-rows"]) if (!purposes.has(p)) r.errors.push(`datasets: no ${p} dataset`);
  if ((/\bNULL\b/i.test(item.schema_sql) || !/NOT NULL/i.test(item.schema_sql)) && !purposes.has("null")) r.warnings.push("datasets: no null dataset (add one when a column can be NULL)");
  if ((item.order_matters || /rank|top|highest|lowest|first|latest/i.test(item.stem)) && !purposes.has("ties")) r.errors.push("datasets: no ties dataset, and the order or ranking matters");
  if (!item.datasets.some((d) => !d.hidden)) r.errors.push("datasets: none is shown (hidden false)");
  if (!item.datasets.some((d) => d.hidden)) r.errors.push("datasets: none is hidden");
  for (const d of item.datasets) if ((d.rows_sql === undefined) === (d.gen === undefined)) r.errors.push(`datasets ${d.id}: give rows_sql or gen, not both or neither`);
  if (new Set(item.datasets.map((d) => d.id)).size !== item.datasets.length) r.errors.push("datasets: ids repeat");
  if (/\b(RIGHT|FULL)\s+(OUTER\s+)?JOIN\b/i.test(item.reference)) r.errors.push("reference: RIGHT/FULL JOIN is not in older SQLite");
  checkEditorial(item.editorial, item.editorial_length, item.text_language, r);
}

/** A web problem's own files: the starter's, the reference's laid over them, and each wrong answer's laid over the reference. */
export function webVersions(item: Pick<WebItem, "setup" | "reference" | "wrong">): { readonly starter: WebFiles; readonly reference: WebFiles; readonly wrong: readonly { readonly id: string; readonly why: string; readonly files: WebFiles }[] } {
  const over = (base: WebFiles, files: readonly { readonly path: string; readonly content: string }[]): WebFiles => ({ ...base, ...Object.fromEntries(files.map((f) => [f.path, f.content])) });
  const starter = over({}, item.setup.files);
  const reference = over(starter, item.reference);
  return { starter, reference, wrong: item.wrong.map((w) => ({ id: w.id, why: w.why, files: over(reference, w.files) })) };
}

/** A web item's setup as the question keeps it (core `WebSetup`). */
export const webSetup = (item: Pick<WebItem, "setup">) => ({
  entry: item.setup.entry,
  allowNew: item.setup.allow_new,
  files: item.setup.files.map((f) => ({ path: f.path, content: f.content, ...(f.read_only === true ? { readOnly: true } : {}) })),
  ...(item.setup.runs === undefined ? {} : { runs: item.setup.runs }),
  ...(item.setup.start === undefined ? {} : { start: item.setup.start }),
  ...(item.setup.packages === undefined ? {} : { packages: item.setup.packages }),
  ...(item.setup.env === undefined ? {} : { env: item.setup.env }),
  ...(item.setup.seed === undefined ? {} : { seed: item.setup.seed }),
  ...(item.setup.cache_components === undefined ? {} : { cacheComponents: item.setup.cache_components }),
});

const WEB_EDITORIAL_WORDS = 120;
/** A web problem's editorial: how to build it, under headings of its own. */
export function checkWebEditorial(md: string, r: RuleReport): void {
  if (headings(md, 2).length < 2) r.errors.push("editorial: two or more ## headings");
  markersOnce(md, r);
  const words = countWords(md);
  if (words < WEB_EDITORIAL_WORDS) r.errors.push(`editorial: ${words} words, at least ${WEB_EDITORIAL_WORDS}`);
}

const WEB_VISIBLE_CHECKS = 3;
const WEB_HIDDEN_CHECKS = 2;

function web(item: WebItem, r: RuleReport) {
  for (const m of webSetupProblems(webSetup(item))) r.errors.push(`setup.${m}`);
  // Its address is its family: without the prefix it would stand among DSA Problems (core problem-families.ts).
  // An FDE problem may be a server too (docs/content/SESSION-BRIEF-FDE.md).
  if (!["web", "fde"].includes(familyOf(item.slug))) r.errors.push("slug: a web problem's starts with web- (or fde-)");
  // The web judge opens index.html.
  const runs = item.setup.runs;
  for (const k of runs === undefined ? (["start", "packages", "env", "seed"] as const) : runs === "next" ? (["start", "packages", "seed"] as const) : []) if (item.setup[k] !== undefined) r.errors.push(`setup.${k}: only for a server or a program`);
  if (runs !== "next" && item.setup.cache_components !== undefined) r.errors.push("setup.cache_components: only for next");
  // The Studio has no Python for a problem; a project does (docs/content/PROJECT.md).
  if (item.setup.start !== undefined && runsPython(item.setup.start)) r.errors.push("setup.start: Python is a project's, a web problem runs in Node");
  if (runs === undefined && item.setup.entry !== "index.html") r.errors.push("setup.entry: index.html");
  const start = new Map(item.setup.files.map((f) => [f.path, f]));
  const files = webVersions(item);
  const layer = (at: string, list: WebItem["reference"], whole: WebFiles) => {
    if (new Set(list.map((f) => f.path)).size !== list.length) r.errors.push(`${at}: a path repeats`);
    for (const f of list) {
      const own = start.get(f.path);
      if (own === undefined && !item.setup.allow_new) r.errors.push(`${at}: ${f.path} is not a file of the setup, and allow_new is false`);
      if (own?.read_only === true && own.content !== f.content) r.errors.push(`${at}: ${f.path} is read-only: a learner cannot change it`);
    }
    for (const m of webFilesProblems(whole, item.setup.runs)) r.errors.push(`${at}.${m}`);
  };
  layer("reference", item.reference, files.reference);
  item.wrong.forEach((w, i) => layer(`wrong ${w.id}`, w.files, files.wrong[i]!.files));
  const repeated = (ids: readonly string[]) => new Set(ids).size !== ids.length;
  if (repeated(item.wrong.map((w) => w.id))) r.errors.push("wrong: ids repeat");
  if (repeated(item.checks.map((c) => c.id))) r.errors.push("checks: ids repeat");
  const same = encodeWebFiles(files.reference);
  for (const w of files.wrong) if (encodeWebFiles(w.files) === same) r.errors.push(`wrong ${w.id}: the same files as the reference`);
  const shown = item.checks.filter((c) => !c.hidden).length;
  if (shown < WEB_VISIBLE_CHECKS) r.errors.push(`checks: ${shown} shown (hidden false), at least ${WEB_VISIBLE_CHECKS}`);
  if (item.checks.length - shown < WEB_HIDDEN_CHECKS) r.errors.push(`checks: ${item.checks.length - shown} hidden, at least ${WEB_HIDDEN_CHECKS}`);
  for (const c of item.checks) {
    const problems = runs === undefined ? webCheckProblems(webCheck(c)) : runs === "next" ? nextCheckProblems(webCheck(c)) : serverCheckProblems(webCheck(c), runs, item.setup.seed !== undefined);
    for (const m of problems) r.errors.push(`checks ${c.id}: ${m}`);
    if (problems.length > 0) continue;
    for (const [i, s] of c.steps.entries()) if ("expect" in s && s.expect === "source" && files.reference[s.file] === undefined) r.errors.push(`checks ${c.id}: step ${i + 1}: there is no file ${s.file}`);
  }
  checkWebEditorial(item.editorial, r);
}

/** An item's check as the judge and the Studio read it (core `WebCheck`, or `ServerCheck` for a server side): what a test's input holds. */
export const webCheck = ({ id: _id, hidden: _hidden, ...check }: WebItem["checks"][number]) => check;
/** How a web item's project runs on the judge; null for a page. */
export const webRun = (item: Pick<WebItem, "setup">) => runOf(webSetup(item));

function mcq(item: McqItem, r: RuleReport) {
  if (item.kind === "mcq") {
    if (item.options === undefined || item.correct === undefined) r.errors.push("an mcq needs options and correct");
    else if (item.correct >= item.options.length) r.errors.push("correct is past the last option");
    for (const d of item.distractors ?? []) if (d.option === item.correct || d.option >= (item.options?.length ?? 0)) r.errors.push(`distractors: option ${d.option} is not a wrong option`);
    if (item.options !== undefined && (item.distractors ?? []).length < item.options.length - 1) r.warnings.push("distractors: not every wrong option says which mistake leads to it");
  } else {
    if (item.answer === undefined) r.errors.push("a numeric question needs answer");
    // HLD Problems' numbers are worked out from what the statement gives: said in a unit, taken within a range, held by a solver.
    if (familyOf(item.slug) === "hld") for (const need of ["unit", "tolerance", "solver"] as const) if (item[need] === undefined) r.errors.push(`${need}: an HLD number question needs it`);
  }
  if (item.section.startsWith("aptitude-")) checkAptitudeHeadings(item.explanation, item.text_language, r);
  if ((item.section === "aptitude-quant" || item.variants !== undefined) && item.solver === undefined) r.errors.push("solver: required for quant items and for items with variants");
}

function lesson(item: LessonItem, r: RuleReport) {
  const kinds = new Set(item.sections.map((s) => s.kind));
  for (const k of ["why", "concept", "misconception", "interview", "summary"]) if (!kinds.has(k as never)) r.errors.push(`sections: no ${k} section`);
  if (item.sections[0]?.kind !== "why") r.errors.push("sections: the first section is the why");
  for (const s of item.sections) if (s.kind === "interview" && (s.qa?.length ?? 0) < 2) r.errors.push("sections: the interview section needs 2+ qa pairs");
  for (const [i, q] of item.quiz.entries()) if (q.correct >= q.options.length) r.errors.push(`quiz[${i}]: correct is past the last option`);
  const words = lessonWords(item.sections);
  if (words < LESSON_MIN_WORDS) r.errors.push(`sections: ${words} words, a lesson needs at least ${LESSON_MIN_WORDS} (1,200-2,500 is the aim)`);
  else if (words < 1200) r.warnings.push(`sections: ${words} words, under the 1,200 aim`);
  const runnable = item.sections.flatMap((s) => s.code ?? []).filter((c) => c.expected_output !== undefined);
  for (const c of runnable) if (![...LANGS, "sql"].includes(c.lang as never)) r.errors.push(`code (${c.lang}): expected_output given but the runner has no ${c.lang}`);
  if (item.course.startsWith("lang-")) {
    if (runnable.length === 0) r.errors.push("a language lesson needs runnable examples with expected_output");
    if ((item.hands_on ?? []).length === 0) r.errors.push("a language lesson needs a hands_on task");
  }
  for (const h of item.hands_on ?? []) {
    if (!h.tests.some((t) => t.hidden) || !h.tests.some((t) => !t.hidden)) r.errors.push(`hands_on ${h.id}: needs visible and hidden tests`);
    const short = handsOnShortfall(h.tests);
    if (short !== null) (HANDS_ON_TESTS_REQUIRED ? r.errors : r.warnings).push(`hands_on ${h.id}: ${short}`);
  }
  if (new Set((item.hands_on ?? []).map((h) => h.id)).size !== (item.hands_on ?? []).length) r.errors.push("hands_on: ids repeat");
}

function rubric(items: readonly { weight: number; checked_by: string }[], r: RuleReport) {
  const sum = items.reduce((n, x) => n + x.weight, 0);
  if (sum !== 100) r.errors.push(`rubric: weights sum to ${sum}, not 100`);
  const ai = items.filter((x) => x.checked_by === "ai-feedback").reduce((n, x) => n + x.weight, 0);
  if (ai > 20) r.errors.push(`rubric: ai-feedback weighs ${ai}, at most 20`);
}

function fileSet(files: readonly ContentFile[], solutionFiles: readonly ContentFile[], order: readonly string[], language: string, where: string, r: RuleReport) {
  const paths = new Set(files.map((f) => f.path));
  for (const f of solutionFiles) if (!paths.has(f.path)) r.errors.push(`${where}: solution file ${f.path} is not in files`);
  for (const p of order) if (!paths.has(p)) r.errors.push(`${where}: bundle_order names ${p}, which is not in files`);
  const code = ({ python: /\.py$/, javascript: /\.js$/, java: /\.java$/, c: /\.[ch]$/, cpp: /\.(cpp|cc|h|hpp)$/ } as Record<string, RegExp>)[language];
  for (const f of files) if (code?.test(f.path) === true && !order.includes(f.path)) r.errors.push(`${where}: ${f.path} is not in bundle_order`);
  if ((language === "python" || language === "javascript") && files.some((f) => f.path.includes("/"))) r.errors.push(`${where}: ${language} project files must sit at the top level`);
  if (language === "java") {
    for (const f of [...files, ...solutionFiles]) {
      if (/^[^\S\n\r\u2028\u2029]*package\s/m.test(f.content)) r.errors.push(`${where}: ${f.path} has a package line`);
      if (/^public\s+(?:final\s+|abstract\s+)*(?:class|interface|enum|record)\s+(?!Main\b)/m.test(f.content)) r.errors.push(`${where}: ${f.path}: only Main may be public`);
    }
  }
}

function project(item: ProjectItem, r: RuleReport) {
  rubric(item.rubric, r);
  fileSet(item.files, item.solution_files, item.bundle_order, item.language, "files", r);
  const milestones = new Set(item.milestones.map((m) => m.id));
  for (const t of item.tests) if (t.milestone !== undefined && !milestones.has(t.milestone)) r.errors.push(`tests ${t.id}: milestone ${t.milestone} does not exist`);
  if (!item.tests.some((t) => t.hidden) || !item.tests.some((t) => !t.hidden)) r.errors.push("tests: needs visible and hidden tests");
  if (new Set(item.tests.map((t) => t.id)).size !== item.tests.length) r.errors.push("tests: ids repeat");
}

/** The texts of a project that every language it can be written in shares, each with its place. */
const projectTexts = (item: Project2Item): readonly (readonly [string, string])[] => [
  ["summary", item.summary],
  ["brief", item.brief],
  ["readme", item.readme],
  ...item.hints.flatMap((h, i) => h.steps.map((s, k) => [`hints[${i}].steps[${k}]`, s] as const)),
  ...item.explain.flatMap((e, i) => [[`explain[${i}].q`, e.q] as const, [`explain[${i}].a`, e.a] as const]),
  ["editorial", item.editorial],
];

function project2(item: Project2Item, r: RuleReport) {
  r.errors.push(...projectKitProblems(item));
  if (!item.slug.startsWith("prj-")) r.errors.push("slug: a project's starts with prj-");
  if (headings(item.brief, 2).length < 2) r.errors.push("brief: two or more ## headings (background, task, what it tests)");
  if (headings(item.readme, 2).length < 2) r.errors.push("readme: two or more ## headings (what it must do, rules, what is given)");
  checkWebEditorial(item.editorial, r);
  // A name one language lacks would stand as {{name}} on the page; one nobody uses is a mistake somewhere.
  const used = new Set<string>();
  for (const [at, text] of projectTexts(item)) {
    for (const name of projectWords(text)) {
      used.add(name);
      for (const l of projectLanguagesOf(item)) if (item.languages[l]!.words[name] === undefined) r.errors.push(`${at}: {{${name}}} is not in languages.${l}.words`);
    }
  }
  for (const l of projectLanguagesOf(item)) {
    const side = item.languages[l]!;
    for (const name of Object.keys(side.words)) if (!used.has(name)) r.errors.push(`languages.${l}.words: no text says {{${name}}}`);
    // The one file to change is named, so nobody has to guess.
    const readme = projectText(item.readme, side.words);
    for (const f of side.files) if (f.read_only !== true && !readme.includes(f.path)) r.errors.push(`readme: it does not name ${f.path}, which the learner changes in ${l}`);
  }
  // What the texts give away before a run is over.
  const shown = `${item.brief}\n${item.readme}`;
  for (const g of item.groups) for (const c of g.checks) if (c.hidden && shown.includes(c.title.en)) r.errors.push(`checks ${c.id}: it is hidden, and its title stands in the brief or the readme`);
}

function lab(item: LabItem, r: RuleReport) {
  r.errors.push(...labKitProblems(item));
  if (!item.slug.startsWith("lab-")) r.errors.push("slug: a lab's starts with lab-");
  else if (LAB_RESERVED.includes(item.slug.slice("lab-".length))) r.errors.push(`slug: ${item.slug} is an address of the catalogue's own`);
  const track = LAB_TRACKS.find((t) => t.id === item.track);
  if (track === undefined) r.errors.push(`track: there is no ${item.track}; one of ${LAB_TRACKS.map((t) => t.id).join(", ")}`);
  else if (track.subject !== item.subject || track.level !== item.level) r.errors.push(`track: ${track.id} is ${track.subject} at ${track.level}, and this lab is ${item.subject} at ${item.level}`);
  // An answer in what is read before it: the learner is told what to find, not what it is.
  for (const a of item.activities) {
    if (a.kind === "number" && [a.ask, ...a.hints, a.nudge].some((t) => t.replaceAll(",", "").includes(String(a.answer)))) r.errors.push(`activities ${a.id}: its text says ${a.answer}`);
    if (a.kind === "choice" && [a.ask, ...a.hints, a.nudge].some((t) => t.includes(a.options[a.correct] ?? "\u0000"))) r.errors.push(`activities ${a.id}: its text says the right option`);
  }
}

function design(item: DesignItem, r: RuleReport) {
  rubric(item.rubric, r);
  if (item.diagram === undefined) r.errors.push("diagram: required");
  if (item.mode === "hld") {
    if ((item.estimates ?? []).length < 3) r.errors.push("estimates: an HLD case needs at least 3");
    if ((item.expected_components ?? []).length < 6) r.errors.push("expected_components: an HLD case needs at least 6");
    if ((item.deep_dives ?? []).length < 2) r.errors.push("deep_dives: an HLD case needs at least 2");
  } else {
    if (item.kata === undefined) r.errors.push("kata: an LLD case needs one");
    if ((item.entities ?? []).length < 3) r.errors.push("entities: an LLD case needs at least 3");
    if ((item.patterns ?? []).length < 1) r.errors.push("patterns: an LLD case names at least one, with why");
    for (const [i, impl] of (item.kata?.implementations ?? []).entries()) {
      fileSet(impl.files, impl.solution_files, impl.bundle_order, impl.language, `kata.implementations[${i}]`, r);
      if (item.kata?.change_request !== undefined && impl.change_files === undefined) r.errors.push(`kata.implementations[${i}]: change_files missing for the change request`);
    }
    const langs = (item.kata?.implementations ?? []).map((i) => i.language);
    if (new Set(langs).size !== langs.length) r.errors.push("kata: one implementation per language");
  }
  for (const [i, q] of item.concept_checks.entries()) if (q.correct >= q.options.length) r.errors.push(`concept_checks[${i}]: correct is past the last option`);
}

/**
 * Gate 2 for one item whose schema passed: the rules every item meets, its
 * type's own, then the visual, picture and language rules (in that order, so a
 * report reads the same online and offline).
 */
export function ruleProblems(type: ContentType, item: unknown, context: RuleContext = {}): RuleReport {
  const found = ruleGates(type, item, context);
  return { errors: found.errors.map((e) => e.message), warnings: [...found.warnings] };
}

/**
 * `ruleProblems` with each error's gate, as the upload's report names it
 * (plan D16): `language` for the language rules L1–L15 (content-text.ts),
 * `rules` for the rest.
 */
export function ruleGates(type: ContentType, item: unknown, context: RuleContext = {}): { readonly errors: readonly { readonly gate: "rules" | "language"; readonly message: string }[]; readonly warnings: readonly string[] } {
  const r: RuleReport = { errors: [], warnings: [] };
  checkCommon(item as Record<string, unknown>, r);
  checkMarkdown(type, item as Record<string, unknown>, r);
  if (type === "dsa-problem") {
    dsa(item as DsaItem, r);
    starterRules(item, r);
  } else if (type === "sql-problem") sql(item as SqlItem, r);
  else if (type === "web-problem") web(item as WebItem, r);
  else if (type === "mcq") mcq(item as McqItem, r);
  else if (type === "lesson") lesson(item as LessonItem, r);
  else if (isProject2(item)) project2(item as Project2Item, r);
  else if (type === "project") project(item as ProjectItem, r);
  else if (type === "lab") lab(item as LabItem, r);
  else design(item as DesignItem, r);
  // v1.2 (TP1 L4a): a problem's extras, as publishing projects them (content-extras.ts).
  extrasRules(type, item, r);
  visualProblems(type, item, r, context);
  mediaRefProblems(type, item, r, context);
  const language: RuleReport = { errors: [], warnings: [] };
  textProblems(type, item, language, context);
  return {
    errors: [...r.errors.map((message) => ({ gate: "rules" as const, message })), ...language.errors.map((message) => ({ gate: "language" as const, message }))],
    warnings: [...r.warnings, ...language.warnings],
  };
}

// --- gate 11: duplicates ------------------------------------------------------------------------

/** What an item says, for the duplicate check: its title and its statement, stem, scenario, brief or lesson body. */
export function mainText(item: Record<string, unknown>): string {
  const sections = Array.isArray(item.sections) ? (item.sections as { body?: unknown }[]).map((s) => String(s.body ?? "")).join("\n") : "";
  const body = item.statement ?? item.stem ?? item.scenario ?? item.brief ?? sections;
  return `${String(item.title ?? "")}\n${typeof body === "string" ? body : ""}`;
}

/** The text's word 3-grams: what two texts are compared by. */
export function shingles(text: string): ReadonlySet<string> {
  const words = text
    .toLowerCase()
    .replace(/[^a-z0-9 ]+/g, " ")
    .split(/\s+/)
    .filter(Boolean);
  const out = new Set<string>();
  for (let i = 0; i + 2 < words.length; i++) out.add(`${words[i]} ${words[i + 1]} ${words[i + 2]}`);
  return out;
}

/** Jaccard similarity of two shingle sets: shared over all, 0–1. */
export function jaccard(a: ReadonlySet<string>, b: ReadonlySet<string>): number {
  if (a.size === 0 || b.size === 0) return 0;
  let common = 0;
  for (const x of a) if (b.has(x)) common++;
  return common / (a.size + b.size - common);
}

/** At or above this, one text is taken to be a copy of another: the item fails. */
export const DUPLICATE_AT = 0.85;
/** At or above this (and below a copy), a reviewer should look: a warning. */
export const SIMILAR_AT = 0.6;
/** Too few shingles for the measure to mean anything. */
const MIN_SHINGLES = 12;

export interface TextDoc {
  /** How the report names it: "problem two-sum", "lesson tcp-handshake", "item 3 (apt-x)". */
  readonly label: string;
  /** Its own slug, never compared with itself (an earlier version of the same item). */
  readonly key: string;
  readonly shingles: ReadonlySet<string>;
}

/**
 * The texts a bundle is checked against, indexed by shingle, so each item is
 * compared only with documents that share a phrase with it.
 *
 * With `asked` (the shingles of every text that will be looked up), it keeps no other: the answers are the same, and
 * the site's 8,668 problems in two languages do not fill the memory at every stage of an import.
 */
export class TextIndex {
  readonly #docs: { readonly label: string; readonly key: string; readonly size: number }[] = [];
  readonly #by = new Map<string, number[]>();
  readonly #asked: ReadonlySet<string> | null;

  constructor(asked: ReadonlySet<string> | null = null) {
    this.#asked = asked;
  }

  add(doc: TextDoc): void {
    if (doc.shingles.size < MIN_SHINGLES) return;
    const n = this.#docs.push({ label: doc.label, key: doc.key, size: doc.shingles.size }) - 1;
    for (const s of doc.shingles) {
      if (this.#asked !== null && !this.#asked.has(s)) continue;
      const list = this.#by.get(s);
      if (list === undefined) this.#by.set(s, [n]);
      else list.push(n);
    }
  }

  /** The most similar document to `doc` above `SIMILAR_AT`, other than its own key. */
  closest(doc: TextDoc): { readonly label: string; readonly similarity: number } | null {
    if (doc.shingles.size < MIN_SHINGLES) return null;
    const shared = new Map<number, number>();
    for (const s of doc.shingles) for (const n of this.#by.get(s) ?? []) shared.set(n, (shared.get(n) ?? 0) + 1);
    let best: { label: string; similarity: number } | null = null;
    for (const [n, common] of shared) {
      const other = this.#docs[n]!;
      if (other.key === doc.key) continue;
      const similarity = common / (doc.shingles.size + other.size - common);
      if (similarity >= SIMILAR_AT && (best === null || similarity > best.similarity)) best = { label: other.label, similarity };
    }
    return best;
  }
}
