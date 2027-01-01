import { createHash } from "node:crypto";
import { posix } from "node:path";
import type { ContentType } from "@parikshaa/store";
import { bracketMarkers, imageInLine, withoutFences } from "./linear-text.js";
import type { ManifestTrack, McqItem, MediaRef } from "./content/types.js";
import { bundlePictureProblems, inspectPicture } from "./content-media-inspect.js";
import { placementTierProblem } from "./content-publish-rules.js";
import type { RuleContext, RuleReport } from "./content-rules.js";

/**
 * Gate 2's rules on pictures an item refers to (docs/content/CONTENT-FORMAT.md
 * §11, §12; docs/learn/launch/F3-media.md §3.3 M1–M12 with F3-A1, A7, A10;
 * plan P02a, P02b, P05, D17; lane 2H of STAGING-FINISH.md). The offline
 * validator calls this same function, from `packages/api/dist/`, and both hand
 * it the bundle's files (`context.assets`), which the picture checks read.
 *
 * `collectMedia` lists an item's pictures (`media[]` by key, an MCQ's
 * `images[]` by place) with the file each resolves to in the bundle and the
 * most open place a marker shows it in (F3 §3.5: the statement, the
 * editorial, or a lesson), and every `[[img:<key>]]` with the field it sits
 * in. Then:
 *
 * - M1 a `file` is in the bundle, inside its root, not hidden; M2–M5 its bytes
 *   are a still PNG, JPEG, WebP or GIF of a sane size and shape, read from the
 *   header (content-media-inspect.ts). Their level is `PICTURE_FILES_FAIL`.
 * - M7 alt and caption, in the base and every translation: 15–300 characters
 *   (a caption 2–300), not the file's name, no `[[`, no `](`, no web address,
 *   no backtick; an alt the same in two languages is a warning; an option
 *   picture's alt that says correct, right, answer, sahi, galat or wrong is a
 *   warning the reviewer must clear (F3-A10). A translation's missing alt is
 *   the language rules' (L1, L3 in content-text.ts), not repeated here.
 * - M8 every marker names a key of `media`; no `![…](…)` anywhere.
 * - M9 a picture no marker shows: a warning.
 * - M11 one picture under two keys: a warning.
 * - M12 a lesson with pictures whose tier disagrees with its place in a track
 *   of the manifest (F3-A1): an error, once the caller passes `tracks`.
 * - M10 and M2b need the site's library: `libraryProblems` (the upload's, P18).
 *
 * Whether an item with pictures may publish is content-publish-rules.ts's
 * (`V11_PUBLISH_READY.media`): since P20b (lane 3A) it may.
 */

/**
 * Whether a picture file's own problems (M1–M5: not in the bundle, not a
 * picture, cut short, too big, animated, too long and thin) fail the item.
 * Errors since the upload stores pictures (P18, lane 3A): an item is never
 * kept with a picture the worker could not encode. (An MCQ's `images` pass
 * since then too: the rule that refused them, `MCQ_IMAGES_PASS`, is gone.)
 */
export const PICTURE_FILES_FAIL = true;

/** What gate 2's picture rules may read besides `RuleContext`: the manifest's tracks, for M12. */
export interface MediaRuleContext extends RuleContext {
  readonly tracks?: readonly ManifestTrack[];
}

/** Keys whose strings are code, tests or data, never Markdown: a `[[img:…]]` there is not a marker. */
const NOT_MARKDOWN = new Set([
  "schema",
  "slug",
  "src",
  "starters",
  "starter",
  "solution",
  "solutions",
  "solver",
  "source",
  "generators",
  "validator",
  "checker",
  "schema_sql",
  "rows_sql",
  "reference",
  "alternatives",
  "wrong",
  "gen",
  "input",
  "expected",
  "stdin",
  "expected_output",
  "content",
  "files",
  "solution_files",
  "media",
  "images",
  "translations",
  "authoring",
  "tags",
  "variants",
  "placement",
]);

/** Markdown image syntax: never a picture here (it invites hotlinks and tracking pixels; F3 §3.1). */
const hasMdImage = (md: string) => md.includes("](") && md.split("\n").some(imageInLine);
/** Markdown with its code (fences, then inline spans) blanked out: a marker in code is literal text. */
const withoutCode = (md: string) => withoutFences(md).replace(/`[^`\n]*`/g, " ");

/** Every learner string of the item outside code, with where it is; the translations' too when asked. */
function markdownStrings(item: unknown, withTranslations: boolean): { readonly text: string; readonly at: string }[] {
  const out: { text: string; at: string }[] = [];
  const walk = (value: unknown, at: string, top: boolean) => {
    if (typeof value === "string") out.push({ text: withoutCode(value), at });
    else if (Array.isArray(value)) value.forEach((v, i) => walk(v, `${at}[${i}]`, false));
    else if (typeof value === "object" && value !== null) {
      for (const [k, v] of Object.entries(value)) {
        if (top && withTranslations && k === "translations" && typeof v === "object" && v !== null) {
          for (const [lang, t] of Object.entries(v)) walk(t, `translations.${lang}`, false);
          continue;
        }
        if (!NOT_MARKDOWN.has(k)) walk(v, at === "" ? k : `${at}.${k}`, false);
      }
    }
  };
  walk(item, "", true);
  return out;
}

/** Every `[[img:key]]` in the item's Markdown, with where it is (translations mirror the base's markers, content-text.ts). */
export function imgMarkers(item: unknown): { readonly key: string; readonly at: string }[] {
  const out: { key: string; at: string }[] = [];
  for (const { text, at } of markdownStrings(item, false)) for (const { inner } of bracketMarkers(text, "img:")) out.push({ key: inner, at });
  return out;
}

/** Which lock opens a picture (F3 §3.5, F3-A1, A2): a problem's statement or editorial, or a lesson. */
export type MediaPlace = "statement" | "editorial" | "lesson";

/**
 * The fields a learner reads before solving, by type (F3 §3.5): a picture in one opens with the statement. Every other
 * field (editorial, approaches, explanation, shortcut, distractors' mistakes, the revision card, related, visuals and
 * any field added later) opens with the editorial, the more closed lock: an allow-list, so a new field never leaks.
 * A hint is served before solving, so its pictures are the statement's, as its text is (SQL's too).
 */
const STATEMENT_FIELDS: Partial<Record<ContentType, ReadonlySet<string>>> = {
  "dsa-problem": new Set(["statement", "input_format", "output_format", "constraints", "hints", "test_plan"]),
  "sql-problem": new Set(["stem", "hints"]),
  "web-problem": new Set(["statement", "hints"]),
  mcq: new Set(["stem", "passage", "options", "images"]),
};

/**
 * Where a marker at `at` shows its picture: a lesson's anywhere (its quiz and tasks take its lock, F3-A2); a problem's
 * per `STATEMENT_FIELDS`. A DSA test's explanation is the statement's only in the samples group, the one learners see;
 * give `item` to tell, else every test counts as hidden.
 */
export function placeOf(type: ContentType, at: string, item?: unknown): MediaPlace {
  if (type === "lesson") return "lesson";
  const top = /^[a-z_]+/.exec(at)?.[0] ?? "";
  if (!(STATEMENT_FIELDS[type]?.has(top) ?? false)) return "editorial";
  if (top === "test_plan") {
    const group = /^test_plan\[(\d+)\]/.exec(at)?.[1];
    const plan = isObject(item) && Array.isArray(item.test_plan) ? item.test_plan : [];
    const entry = group === undefined ? undefined : plan[Number(group)];
    return isObject(entry) && entry.group === "samples" && entry.hidden !== true ? "statement" : "editorial";
  }
  return "statement";
}

const OPEN_FIRST: readonly MediaPlace[] = ["statement", "editorial", "lesson"];

/** One picture the item refers to. */
export interface MediaEntry {
  /** How a message names it: `media[opt-b]` or `images[0]`. */
  readonly label: string;
  readonly list: "media" | "images";
  readonly index: number;
  /** `media[]`'s key; an MCQ image's is `stem-<n>` (its use's key, F3 §3.4). */
  readonly key: string;
  /** As written, and where it is in the bundle (relative to the item's JSON file). */
  readonly file?: string;
  readonly path?: string;
  /** A library picture's hash. */
  readonly media?: string;
  readonly alt: string;
  readonly caption?: string;
  /** The translations' alt and caption, by language. */
  readonly translations: Readonly<Record<string, { readonly alt?: string; readonly caption?: string }>>;
  /** The most open place a marker shows it (an MCQ image: the statement); null when no marker does. */
  readonly place: MediaPlace | null;
  /** Shown as (part of) an answer option: its alt must not give the answer away. */
  readonly option: boolean;
}

export interface CollectedMedia {
  readonly entries: readonly MediaEntry[];
  readonly markers: readonly { readonly key: string; readonly at: string; readonly place: MediaPlace }[];
}

const isObject = (v: unknown): v is Record<string, unknown> => typeof v === "object" && v !== null && !Array.isArray(v);
const str = (v: unknown) => (typeof v === "string" ? v : undefined);

/** A language code as items key their translations. */
const LANG_CODE = /^[a-z]{2,3}(?:-[A-Za-z0-9]{1,8}){0,3}$/;

/** Where an item's picture `file` is in its bundle: relative to the item's JSON file, as `$file` is read (content-bundle.ts `pictureFilePath`). */
const resolve = (itemFile: string, file: string) => posix.normalize(posix.join(posix.dirname(itemFile), file));

/** Every picture the item names, with its file and its place; and every marker. */
export function collectMedia(type: ContentType, item: unknown, context: RuleContext = {}): CollectedMedia {
  const markers = imgMarkers(item).map((m) => ({ ...m, place: placeOf(type, m.at, item) }));
  if (!isObject(item)) return { entries: [], markers };
  const translations = isObject(item.translations) ? item.translations : {};
  const option = (at: string) => /(^|\.)options\[\d+\]$/.test(at);
  const entries: MediaEntry[] = [];
  const add = (list: "media" | "images", index: number, key: string, e: Record<string, unknown>, place: MediaPlace | null, isOption: boolean, match: (t: Record<string, unknown>) => boolean) => {
    const file = str(e.file);
    // Language codes come from the item's JSON: keyed in a Map, and only a code (`hi`, `hg`, `pt-BR`) is kept, so a key
    // such as `__proto__` cannot reach an object's prototype.
    const byLang = new Map<string, { alt?: string; caption?: string }>();
    for (const [lang, t] of Object.entries(translations)) {
      if (!LANG_CODE.test(lang)) continue;
      const mirror = isObject(t) && Array.isArray(t[list]) ? (t[list] as unknown[]).find((x) => isObject(x) && match(x)) : undefined;
      if (isObject(mirror)) {
        const alt = str(mirror.alt);
        const caption = str(mirror.caption);
        byLang.set(lang, { ...(alt === undefined ? {} : { alt }), ...(caption === undefined ? {} : { caption }) });
      }
    }
    const tr: Record<string, { alt?: string; caption?: string }> = Object.fromEntries(byLang);
    const media = str(e.media);
    const caption = str(e.caption);
    entries.push({
      label: list === "media" ? `media[${key}]` : `images[${index}]`,
      list,
      index,
      key,
      ...(file === undefined ? {} : { file, path: resolve(context.file ?? "", file) }),
      ...(media === undefined ? {} : { media }),
      alt: str(e.alt) ?? "",
      ...(caption === undefined ? {} : { caption }),
      translations: tr,
      place,
      option: isOption,
    });
  };
  const marked = new Map<string, (typeof markers)[number][]>();
  for (const m of markers) marked.set(m.key, [...(marked.get(m.key) ?? []), m]);
  for (const [i, e] of (Array.isArray(item.media) ? item.media : []).entries()) {
    if (!isObject(e) || typeof e.key !== "string") continue;
    const key = e.key;
    const at = marked.get(key) ?? [];
    const place = OPEN_FIRST.find((p) => at.some((m) => m.place === p)) ?? null;
    add("media", i, key, e, place, at.some((m) => option(m.at)), (t) => t.key === key);
  }
  if (type === "mcq") {
    for (const [i, e] of (Array.isArray(item.images) ? item.images : []).entries()) {
      if (!isObject(e)) continue;
      add("images", i, `stem-${i + 1}`, e, "statement", false, (t) => (e.file !== undefined ? t.file === e.file : t.media === e.media));
    }
  }
  return { entries, markers };
}

/**
 * A web address, an error: a scheme, `www.`, or a lowercase name, a common domain and a path (`site.in/page`).
 * A bare `name.in`, `.io`, `.co` or `.dev` is not one: our alts name Java's `java.io` and judge files like `t.in`
 * ("box.In it" is a missing space, not an address).
 */
const URL_LIKE = /\b[Hh][Tt][Tt][Pp][Ss]?:\/\/|\b[Ww][Ww][Ww]\.|\b[a-z0-9-]+\.(com|org|net|in|io|dev|co)\/[\w-]/;
/** A bare `name.com`, `.org` or `.net` may be a web address, a warning; one a dot or `*` follows (`java.net.URL`, `java.net.*`) is a package. */
const BARE_DOMAIN = /\b[a-z0-9-]+\.(com|org|net)\b(?![.*]\S)/;
/** Words that would tell the answer (F3-A10), in English or Hinglish. "right" as a side or a corner is a direction, not a verdict. */
const ANSWER_WORDS = /\b(correct|incorrect|answers?|sahi|galat|wrong)\b|(?<!\b(?:top|bottom|upper|lower|the|to)\s)\bright\b(?!\s+(?:corner|side|half|edge|hand|end|angle|of|column|row))/i;

/** M7's checks on one text: what is wrong with it, or null. */
function textProblem(text: string, kind: "alt" | "caption", file: string | undefined): string | null {
  const [min, max] = kind === "alt" ? [15, 300] : [2, 300];
  if (text.trim().length < min || text.length > max) return `${min}–${max} characters (it is ${text.trim().length})`;
  if (text.includes("[[")) return "a marker ([[…]]): say what the picture shows in words";
  if (text.includes("](")) return "a link: alt and caption are plain words";
  if (URL_LIKE.test(text)) return "a web address: alt and caption are plain words";
  if (text.includes("`")) return "a backtick: alt and caption are plain words";
  if (kind === "alt" && file !== undefined) {
    const name = posix.basename(file).toLowerCase();
    const said = text.trim().toLowerCase();
    if (said === name || said === name.replace(/\.[a-z]+$/, "")) return "the file's name: say what the picture shows";
  }
  return null;
}

/** The pictures the item refers to, once its type's own rules have run. */
export function mediaRefProblems(type: ContentType, item: unknown, r: RuleReport, context: MediaRuleContext = {}, options: { readonly filesFail?: boolean } = {}): void {
  const media = ((item as { media?: readonly MediaRef[] }).media ?? []) as readonly MediaRef[];
  const keys = new Set<string>();
  for (const m of media) {
    if (keys.has(m.key)) r.errors.push(`media: the key ${m.key} twice (each picture has its own key)`);
    keys.add(m.key);
  }
  // M8: every marker names a picture of the item.
  const named = new Set<string>();
  for (const { key, at } of imgMarkers(item)) {
    if (named.has(`${at}\u0000${key}`)) continue;
    named.add(`${at}\u0000${key}`);
    if (!keys.has(key)) r.errors.push(`${at}: [[img:${key}]] names no picture in media${keys.size === 0 ? " (the item has none)" : ` (its keys: ${[...keys].join(", ")})`}`);
  }
  // M8: no Markdown image anywhere a learner reads, in any language.
  for (const { text, at } of markdownStrings(item, true)) {
    if (hasMdImage(text)) r.errors.push(`${at}: ![…](…) is not how a picture is shown: put it in media and write [[img:<key>]]`);
  }

  const { entries } = collectMedia(type, item, context);
  const filesFail = options.filesFail ?? PICTURE_FILES_FAIL;
  const fileProblem = (message: string) => (filesFail ? r.errors : r.warnings).push(message);
  const bytesSha = new Map<string, string>();
  for (const e of entries) {
    // M1–M5: only where the caller has the bundle's files (an upload, the validator).
    if (e.file !== undefined && e.path !== undefined && context.assets !== undefined) {
      const where = `${e.label}: ${e.file}`;
      if (e.path === ".." || e.path.startsWith("../") || e.path.startsWith("/")) fileProblem(`${where} is outside the bundle`);
      else if (e.path.split("/").some((s) => s.startsWith(".") || s === "__MACOSX")) fileProblem(`${where} is a hidden file`);
      else {
        const bytes = context.assets.get(e.path);
        if (bytes === undefined) fileProblem(`${where} not found in the bundle`);
        else {
          const found = inspectPicture(bytes);
          if (!found.ok) fileProblem(`${where} ${found.message}`);
          bytesSha.set(e.label, found.header?.sha256 ?? createHash("sha256").update(bytes).digest("hex"));
        }
      }
    }
    // M7: alt and caption, base and translations.
    const texts: { readonly where: string; readonly text: string; readonly kind: "alt" | "caption" }[] = [
      { where: e.label, text: e.alt, kind: "alt" },
      ...(e.caption === undefined ? [] : [{ where: e.label, text: e.caption, kind: "caption" as const }]),
      ...Object.entries(e.translations).flatMap(([lang, t]) => [
        ...(t.alt === undefined ? [] : [{ where: `translations.${lang}.${e.label}`, text: t.alt, kind: "alt" as const }]),
        ...(t.caption === undefined ? [] : [{ where: `translations.${lang}.${e.label}`, text: t.caption, kind: "caption" as const }]),
      ]),
    ];
    for (const t of texts) {
      const problem = textProblem(t.text, t.kind, e.file);
      if (problem !== null) r.errors.push(`${t.where}.${t.kind}: ${problem}`);
      else if (BARE_DOMAIN.test(t.text)) r.warnings.push(`${t.where}.${t.kind}: may be a web address (${BARE_DOMAIN.exec(t.text)![0]}); a learner cannot follow it, so say what it is in words`);
    }
    for (const [lang, t] of Object.entries(e.translations)) {
      if (t.alt !== undefined && t.alt.trim() !== "" && t.alt.trim() === e.alt.trim()) {
        r.warnings.push(`translations.${lang}.${e.label}.alt: the same as the item's own; write it in ${lang === "hi-Latn" ? "Hinglish" : lang}`);
      }
    }
    if (e.option) {
      for (const t of texts) {
        const word = t.kind === "alt" ? ANSWER_WORDS.exec(t.text) : null;
        if (word !== null) r.warnings.push(`${t.where}.alt: an option's picture whose alt may give the answer away ("${word[0]}"); say what it shows, not whether it is right (the reviewer clears this)`);
      }
    }
    // M9
    if (e.list === "media" && e.place === null) r.warnings.push(`${e.label} is not used: no [[img:${e.key}]] shows it, so learners never see it`);
  }
  // M11: one picture under two keys (the same file, library picture or bytes).
  const seen = new Map<string, string>();
  for (const e of entries) {
    const bytes = bytesSha.get(e.label);
    for (const id of [e.path === undefined ? null : `file:${e.path}`, e.media === undefined ? null : `media:${e.media}`, bytes === undefined ? null : `bytes:${bytes}`]) {
      if (id === null) continue;
      const first = seen.get(id);
      if (first !== undefined && first !== e.label) {
        r.warnings.push(`${first} and ${e.label} are the same picture: keep one key and show it twice`);
        break;
      }
      seen.set(id, e.label);
    }
  }
  // M12 (F3-A1): a lesson with pictures sits where its tier says.
  if (type === "lesson" && entries.length > 0 && context.tracks !== undefined) {
    const problem = placementTierProblem(item, context.tracks);
    if (problem !== null) r.errors.push(`placement: ${problem} (its pictures follow the lesson's lock)`);
  }
}

/** What the site's library says of a picture an item names by hash (`media: <sha>`), for M10. */
export interface LibraryPicture {
  readonly retired: boolean;
  readonly blocked: boolean;
}

/**
 * M10 and M2b, which need the site: a library picture (`media: <sha>`) must
 * be there, not retired and not taken down; a file whose bytes were taken
 * down (its source hash on the blocklist) cannot come back. `library` gives
 * what the library has by hash; `blockedSources` the source hashes on the
 * organisation's blocklist; `sources` each entry's file hash, by label (the
 * upload hashes them at intake). For the upload's intake (P18), with
 * `ContentMediaStore.get` and `blockedSource`.
 */
export function libraryProblems(entries: readonly MediaEntry[], library: ReadonlyMap<string, LibraryPicture>, blockedSources: ReadonlySet<string>, sources: ReadonlyMap<string, string> = new Map()): string[] {
  const problems: string[] = [];
  for (const e of entries) {
    if (e.media !== undefined) {
      const found = library.get(e.media);
      if (found === undefined) problems.push(`${e.label}: no picture with that hash in the library; include the file`);
      else if (found.blocked) problems.push(`${e.label}: this picture was taken down`);
      else if (found.retired) problems.push(`${e.label}: this picture was retired from the library; include a new file`);
    }
    const source = sources.get(e.label);
    if (source !== undefined && blockedSources.has(source)) problems.push(`${e.label}: ${e.file ?? "this picture"} was taken down; it cannot be used again`);
  }
  return problems;
}

/**
 * The bundle's limits on its pictures together (O12, F3-A8: at most 300 pictures, 18 MB and 600 megapixels), over the
 * files every item names, each resolved from its item's JSON file as `collectMedia` does. One call per bundle, beside
 * the per-item rules: for the upload's intake and the offline validator (`items` as `readBundle` gives them).
 */
export function bundleMediaProblems(items: Iterable<{ readonly type: ContentType; readonly item: unknown; readonly file: string }>, assets: ReadonlyMap<string, Uint8Array>): string[] {
  const paths: string[] = [];
  for (const { type, item, file } of items) for (const e of collectMedia(type, item, { file }).entries) if (e.path !== undefined) paths.push(e.path);
  return bundlePictureProblems(assets, paths);
}

/**
 * The chapter folder an item of a stage folder is in, for the picture limits of the repository's import: the path
 * before its `lessons/` or `problems/` folder (`<chapter>/lessons/<slug>/item.json` → `<chapter>`), or "" for an item
 * outside one (a chapter folder of its own, a single-file bundle). The limits (`bundleMediaProblems`) are a console
 * upload's, sized for one ZIP (F3-A8); the import reads a whole stage folder (content-import.ts), so it is held to them
 * a chapter at a time, as the console takes a stage (one ZIP a chapter folder), and a chapter over them fails alone.
 */
export function chapterOf(file: string): string {
  const parts = file.split("/");
  const at = parts.findIndex((p) => p === "lessons" || p === "problems");
  return at <= 0 ? "" : parts.slice(0, at).join("/");
}

/**
 * `bundleMediaProblems` a chapter at a time (`chapterOf`): each chapter over the limits, with what is over. The
 * repository's import fails that chapter's items; the offline validator reports them on its items.
 */
export function chapterMediaProblems<T extends { readonly type: ContentType; readonly item: unknown; readonly file: string }>(
  items: readonly T[],
  assets: ReadonlyMap<string, Uint8Array>,
): { readonly chapter: string; readonly items: readonly T[]; readonly problems: readonly string[] }[] {
  const chapters = new Map<string, T[]>();
  for (const it of items) chapters.set(chapterOf(it.file), [...(chapters.get(chapterOf(it.file)) ?? []), it]);
  return [...chapters].flatMap(([chapter, list]) => {
    const problems = bundleMediaProblems(list, assets);
    return problems.length === 0 ? [] : [{ chapter, items: list, problems: problems.map((m) => `${chapter === "" ? "the folder" : `the chapter ${chapter}`}: ${m}`) }];
  });
}

/**
 * The most bytes of picture files one repository import keeps for its worker phase (content_upload_files, 0096), all
 * written in its intake's one transaction: about seven chapters at the console's limit. A stage with more new
 * pictures goes in from the console, a chapter at a time.
 */
export const REPO_IMPORT_MAX_PICTURE_BYTES = 128 * 1024 * 1024;

/** The bytes of the distinct picture files the items name, each once (by its content), as an import would keep them. */
export function pictureFileBytes(items: Iterable<{ readonly type: ContentType; readonly item: unknown; readonly file: string }>, assets: ReadonlyMap<string, Uint8Array>): number {
  const seen = new Map<string, number>();
  for (const { type, item, file } of items) {
    for (const e of collectMedia(type, item, { file }).entries) {
      const bytes = e.path === undefined ? undefined : assets.get(e.path);
      if (bytes !== undefined) seen.set(createHash("sha256").update(bytes).digest("hex"), bytes.length);
    }
  }
  return [...seen.values()].reduce((a, b) => a + b, 0);
}
