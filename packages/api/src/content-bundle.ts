import { createHash } from "node:crypto";
import { posix } from "node:path";
import { Ajv2020, type ErrorObject, type ValidateFunction } from "ajv/dist/2020.js";
import { Unzip, UnzipInflate } from "fflate";
import { CONTENT_TYPES, type ContentType, type GateProblem } from "@parikshaa/store";
import { CURRICULA } from "./content/curricula.js";
import { CONTENT_SCHEMAS } from "./content/schemas.js";
import { isProject2, schemaFileOf } from "./content/schema-file.js";
import { shortPath, tooMuch } from "./content-limits.js";
import { pushInSteps } from "./unzip-steps.js";
import { linkProblems } from "./content-text.js";
import type { ManifestTrack } from "./content/types.js";

/**
 * Reading a content bundle (docs/content/CONTENT-FORMAT.md §3, tracker plan
 * row 141 part B): one JSON file with every item inline, or a ZIP of a folder
 * with `manifest.json` at its root and one item per `*.json` below it, where
 * any string may be `{"$file": "relative/path"}`.
 *
 * A bundle is untrusted. The ZIP is read as a stream and every inflated byte
 * counted, so one that lies about its sizes stops at the limit instead of
 * filling the memory; a path that climbs out of the bundle (`..`, an absolute
 * path), two entries with one name (which ZIP readers resolve differently), or
 * a name with a control or text-direction character (which can make a report
 * show one name for another) refuses the whole file. Items are checked against
 * the format's JSON Schemas (gate 1) here; what they mean (gate 2) is
 * `content-rules.ts`. The offline validator (`scripts/content-validate.mjs`)
 * runs this same code from `packages/api/dist/` (plan P02a, D15).
 */

const MIB = 1024 * 1024;

export const BUNDLE_LIMITS = {
  /** The file as uploaded. */
  fileBytes: 20 * MIB,
  /** Everything in a ZIP, inflated. */
  inflatedBytes: 60 * MIB,
  /** Files in a ZIP. */
  entries: 2000,
  /** What `$file` fields put in the items, counted once for each field. */
  filledChars: 60 * MIB,
  /** Items in one bundle uploaded in the console. The repository's import has a limit of its own (content-import.ts). */
  items: 600,
} as const;

export class BundleRefused extends Error {
  constructor(
    readonly code: "too_large" | "unreadable" | "invalid",
    message: string,
  ) {
    super(message);
    this.name = "BundleRefused";
  }
}

export interface BundleItem {
  /** Where it came from: a path in the ZIP, or `items[n]` in a single file. */
  readonly file: string;
  readonly item: unknown;
  /** What went wrong reading it (a `$file` that is missing, or outside the bundle). */
  readonly problems: readonly GateProblem[];
  /**
   * Each `$file` the item was read from: the field it filled
   * (`translations.hi-Latn.editorial`) and the path as written. Gate 2 warns
   * when a file's name says the other language (L13, content-text.ts).
   */
  readonly sources?: readonly FileSource[];
}

/** A field filled from a `$file`: where in the item, and the path the item gave. */
export interface FileSource {
  readonly at: string;
  readonly file: string;
}

export interface Bundle {
  /** The manifest document's `manifest`, as given; null when there is none. */
  readonly manifest: unknown;
  readonly items: readonly BundleItem[];
  /** What is wrong with the bundle as a whole: its manifest, a file that is not JSON. */
  readonly problems: readonly GateProblem[];
  /**
   * The ZIP's other files (not JSON, not hidden, below the bundle's root), by
   * their path below the root: the pictures gate 2 and intake read (F3 §3.3),
   * and the Markdown and code `$file` pointed at. Empty for a single-file bundle.
   */
  readonly assets: ReadonlyMap<string, Uint8Array>;
}

/**
 * The first character in a file name that a bundle may not have: a C0 or C1
 * control character (and DEL), or one that changes the direction text is shown
 * in (U+202A–U+202E, U+2066–U+2069), so a name cannot look like another one in
 * a report. Null when the name is fine. The offline validator holds a folder's
 * file names to the same rule.
 */
export function unsafeNameChar(name: string): string | null {
  return name.match(UNSAFE_NAME)?.[0] ?? null;
}

const UNSAFE_NAME = /[\u0000-\u001f\u007f-\u009f\u202a-\u202e\u2066-\u2069]/gu;

/** A name for a report: every character `unsafeNameChar` refuses written as \uXXXX. */
export const shownName = (name: string): string => name.slice(0, 120).replace(UNSAFE_NAME, (c) => `\\u${c.charCodeAt(0).toString(16).padStart(4, "0")}`);

class FilledTooMuch extends Error {}

const BUNDLE_SCHEMA = "parikshaa.content/bundle@1";
const ITEM_SCHEMA = /^parikshaa\.content\/([a-z-]+)@1$/;

/** The content type an item's `schema` names, or null. */
export function contentTypeOf(item: unknown): ContentType | null {
  if (isProject2(item)) return "project";
  const schema = isObject(item) ? item.schema : undefined;
  const type = typeof schema === "string" ? (ITEM_SCHEMA.exec(schema)?.[1] ?? null) : null;
  return type !== null && (CONTENT_TYPES as readonly string[]).includes(type) ? (type as ContentType) : null;
}

const isObject = (value: unknown): value is Record<string, unknown> => typeof value === "object" && value !== null && !Array.isArray(value);

// --- reading ---------------------------------------------------------------------------------

/** A bundle from the bytes uploaded: a ZIP when it starts like one, else JSON. */
export function readBundle(bytes: Uint8Array): Bundle {
  if (bytes.length > BUNDLE_LIMITS.fileBytes) throw new BundleRefused("too_large", `The file is ${mib(bytes.length)}; a bundle may be at most ${mib(BUNDLE_LIMITS.fileBytes)}. Split it into smaller bundles.`);
  const zip = bytes.length >= 4 && bytes[0] === 0x50 && bytes[1] === 0x4b && (bytes[2] === 3 || bytes[2] === 5) && (bytes[3] === 4 || bytes[3] === 6);
  return zip ? zipBundle(bytes) : jsonBundle(bytes);
}

const mib = (bytes: number) => `${(bytes / MIB).toFixed(bytes < MIB ? 2 : 1)} MiB`;

function text(bytes: Uint8Array, what: string): string {
  try {
    return new TextDecoder("utf-8", { fatal: true }).decode(bytes).replace(/^﻿/, "");
  } catch {
    throw new BundleRefused("unreadable", `${what} is not UTF-8 text`);
  }
}

function jsonBundle(bytes: Uint8Array): Bundle {
  let doc: unknown;
  try {
    doc = JSON.parse(text(bytes, "The file"));
  } catch (error) {
    if (error instanceof BundleRefused) throw error;
    throw new BundleRefused("unreadable", `The file is neither a ZIP nor JSON (${(error as Error).message})`);
  }
  if (!isObject(doc) || doc.schema !== BUNDLE_SCHEMA) {
    throw new BundleRefused("invalid", `This is not a content bundle: a single-file bundle is {"schema": "${BUNDLE_SCHEMA}", "manifest": {...}, "items": [...]}`);
  }
  const items = Array.isArray(doc.items) ? doc.items : [];
  if (items.length > BUNDLE_LIMITS.items) throw new BundleRefused("too_large", `The bundle has ${items.length} items; at most ${BUNDLE_LIMITS.items} go in one upload`);
  const problems = manifestProblems(doc);
  return {
    manifest: doc.manifest ?? null,
    problems,
    assets: new Map(),
    items: items.map((item, i) => {
      const over = tooMuch(item);
      if (over !== null) return tooLargeItem(`items[${i}]`, item, over);
      const local = new FileProblems();
      const resolved = resolveFiles(item, (path, where) => {
        local.add(`${where}: $file ${shortPath(path)} needs a folder or ZIP bundle; a single JSON file has everything inline`);
        return "";
      });
      return { file: `items[${i}]`, item: resolved, problems: local.all() };
    }),
  };
}

/** An item's file problems, the first few and how many more: one wrong field may be named a hundred thousand times. */
class FileProblems {
  readonly #first: GateProblem[] = [];
  #more = 0;

  add(message: string): void {
    if (this.#first.length < MAX_SCHEMA_MESSAGES) this.#first.push({ gate: "file", message });
    else this.#more++;
  }

  all(): readonly GateProblem[] {
    return this.#more === 0 ? this.#first : [...this.#first, { gate: "file", message: `… and ${this.#more} more` }];
  }
}

/** The gate an item over the limits fails (content-limits.ts): nothing else reads it. */
export const LIMITS_GATE = "limits";

/** An item too large to read, as its report names it: what says which one it is, and why it was not read. */
function tooLargeItem(file: string, item: unknown, why: string): BundleItem {
  const named = isObject(item) ? Object.fromEntries(["schema", "slug", "version", "title"].flatMap((k) => (typeof item[k] === "number" || (typeof item[k] === "string" && item[k].length <= 300) ? [[k, item[k]]] : []))) : {};
  return { file, item: named, problems: [{ gate: LIMITS_GATE, message: why }] };
}

/** Every file of a ZIP, inflated, by its path; refused past the limits. */
function unzip(bytes: Uint8Array): Map<string, Uint8Array> {
  const files = new Map<string, Uint8Array>();
  const names = new Set<string>();
  let entries = 0;
  let inflated = 0;
  let refused: BundleRefused | null = null;
  const reader = new Unzip();
  reader.register(UnzipInflate);
  reader.onfile = (file) => {
    if (refused !== null) return;
    entries++;
    if (entries > BUNDLE_LIMITS.entries) {
      refused = new BundleRefused("too_large", `The ZIP has more than ${BUNDLE_LIMITS.entries} files`);
      return;
    }
    const name = file.name;
    if (unsafeNameChar(name) !== null) {
      refused = new BundleRefused("invalid", `The ZIP has a file name with a control or text-direction character (${shownName(name)}): rename it`);
      return;
    }
    if (name.includes("\\") || name.startsWith("/") || /^[A-Za-z]:/.test(name) || name.split("/").includes("..")) {
      refused = new BundleRefused("invalid", `The ZIP has a file outside its folder (${name.slice(0, 120)}); no path may start with / or contain ..`);
      return;
    }
    if (names.has(name)) {
      refused = new BundleRefused("invalid", `The ZIP has two files named ${name.slice(0, 120)}: zip the folder again`);
      return;
    }
    names.add(name);
    if (name.endsWith("/")) return;
    const chunks: Uint8Array[] = [];
    file.ondata = (error, chunk, final) => {
      if (refused !== null) return;
      if (error !== null) {
        refused = new BundleRefused("unreadable", `The ZIP is damaged (${name.slice(0, 120)})`);
        return;
      }
      inflated += chunk.length;
      if (inflated > BUNDLE_LIMITS.inflatedBytes) {
        refused = new BundleRefused("too_large", `The ZIP holds more than ${mib(BUNDLE_LIMITS.inflatedBytes)} when unpacked`);
        file.terminate();
        return;
      }
      chunks.push(chunk);
      if (final) files.set(name, Buffer.concat(chunks));
    };
    file.start();
  };
  try {
    pushInSteps(reader, bytes, () => refused !== null);
  } catch {
    refused ??= new BundleRefused("unreadable", "The ZIP is damaged or uses a compression it cannot be read with");
  }
  if (refused !== null) throw refused;
  return files;
}

const hidden = (path: string) => path.split("/").some((segment) => segment.startsWith(".") || segment === "__MACOSX");

function zipBundle(bytes: Uint8Array): Bundle {
  return filesBundle(unzip(bytes));
}

/**
 * A bundle from its files, by path, as a ZIP holds them once inflated: the
 * manifest.json nearest the top is the root, every `*.json` below it with a
 * content schema an item, `$file` read relative to it, the rest assets. The
 * repository's content import (content-import.ts) reads a folder into the
 * same map, so a folder and its ZIP give the same bundle. `maxItems` is the
 * caller's limit: an upload's, unless it says otherwise.
 */
export function filesBundle(files: ReadonlyMap<string, Uint8Array>, maxItems: number = BUNDLE_LIMITS.items): Bundle {
  const manifests = [...files.keys()].filter((p) => !hidden(p) && posix.basename(p) === "manifest.json").sort((a, b) => a.split("/").length - b.split("/").length || a.localeCompare(b));
  const top = manifests[0];
  if (top === undefined) throw new BundleRefused("invalid", "The ZIP has no manifest.json: put it at the root of the bundle's folder");
  if (manifests[1] !== undefined && manifests[1].split("/").length === top.split("/").length) {
    throw new BundleRefused("invalid", `The ZIP has two manifest.json at the same level (${top}, ${manifests[1]}): one bundle per upload`);
  }
  const root = posix.dirname(top) === "." ? "" : `${posix.dirname(top)}/`;
  const problems: GateProblem[] = [];
  const parse = (path: string): unknown => {
    try {
      return JSON.parse(text(files.get(path)!, path.slice(root.length)));
    } catch (error) {
      problems.push({ gate: "file", message: `${path.slice(root.length)}: not JSON (${(error as Error).message})` });
      return undefined;
    }
  };
  const manifestDoc = parse(top);
  if (manifestDoc !== undefined) problems.push(...manifestProblems(manifestDoc));
  const items: BundleItem[] = [];
  // A file named by many `$file`s is read once, and what they put in the items together is counted: a small ZIP that
  // names one large file a thousand times would be a thousand copies of it.
  const read = new Map<string, string>();
  let filled = 0;
  for (const path of [...files.keys()].sort()) {
    if (path === top || !path.startsWith(root) || hidden(path) || !path.endsWith(".json")) continue;
    const doc = parse(path);
    if (!isObject(doc) || typeof doc.schema !== "string" || !doc.schema.startsWith("parikshaa.content/") || doc.schema === BUNDLE_SCHEMA) continue;
    if (items.length >= maxItems) throw new BundleRefused("too_large", `The bundle has more than ${maxItems} items; at most ${maxItems} go in one upload`);
    const over = tooMuch(doc);
    if (over !== null) {
      items.push(tooLargeItem(path.slice(root.length), doc, over));
      continue;
    }
    const local = new FileProblems();
    const sources: FileSource[] = [];
    const dir = posix.dirname(path);
    const resolved = resolveFiles(doc, (relative, where) => {
      sources.push({ at: where, file: relative });
      const target = posix.normalize(posix.join(dir, relative));
      if (relative.startsWith("/") || target === ".." || target.startsWith("../") || !target.startsWith(root) || hidden(target)) {
        local.add(`${where}: $file ${shortPath(relative)} is outside the bundle`);
        return "";
      }
      const found = files.get(target);
      if (found === undefined) {
        local.add(`${where}: $file ${shortPath(relative)} not found`);
        return "";
      }
      try {
        const words = read.get(target) ?? text(found, shortPath(relative));
        read.set(target, words);
        filled += words.length;
        if (filled > BUNDLE_LIMITS.filledChars) throw new FilledTooMuch();
        return words;
      } catch (error) {
        if (error instanceof FilledTooMuch) throw new BundleRefused("too_large", `The bundle's $file fields hold more than ${BUNDLE_LIMITS.filledChars / MIB} million characters together: split it into smaller bundles`);
        local.add(`${where}: ${(error as Error).message}`);
        return "";
      }
    });
    const large = tooMuch(resolved);
    items.push(large === null ? { file: path.slice(root.length), item: resolved, problems: local.all(), sources } : tooLargeItem(path.slice(root.length), doc, large));
  }
  const assets = new Map<string, Uint8Array>();
  for (const [path, data] of files) if (path.startsWith(root) && !hidden(path) && !path.endsWith(".json")) assets.set(path.slice(root.length), data);
  return { manifest: isObject(manifestDoc) ? (manifestDoc.manifest ?? null) : null, items, problems, assets };
}

/** Every `{"$file": path}` replaced by what `read` gives for it. */
function resolveFiles(value: unknown, read: (path: string, where: string) => string, where = ""): unknown {
  if (Array.isArray(value)) return value.map((v, i) => resolveFiles(v, read, `${where}[${i}]`));
  if (isObject(value)) {
    const keys = Object.keys(value);
    if (keys.length === 1 && keys[0] === "$file") {
      const path = value.$file;
      return typeof path === "string" ? read(path, where || "(item)") : value;
    }
    return Object.fromEntries(keys.map((k) => [k, resolveFiles(value[k], read, where === "" ? k : `${shortPath(where)}.${k}`)]));
  }
  return value;
}

// --- hashing ----------------------------------------------------------------------------------

/** JSON with every object's keys sorted and no spaces: the same content always gives the same text. */
export function canonicalJson(value: unknown): string {
  if (Array.isArray(value)) return `[${value.map(canonicalJson).join(",")}]`;
  if (isObject(value)) {
    return `{${Object.keys(value)
      .filter((k) => value[k] !== undefined)
      .sort()
      .map((k) => `${JSON.stringify(k)}:${canonicalJson(value[k])}`)
      .join(",")}}`;
  }
  return JSON.stringify(value) ?? "null";
}

const sha256 = (data: string | Uint8Array) => createHash("sha256").update(data).digest("hex");

/** Each bundle file's SHA-256, worked out once however many pictures name it. */
const hashes = new WeakMap<Uint8Array, string>();
function fileHash(bytes: Uint8Array): string {
  const known = hashes.get(bytes) ?? sha256(bytes);
  hashes.set(bytes, known);
  return known;
}

/** Where an item's picture `file` is in its bundle: relative to the item's JSON file, as `$file` is read. */
export const pictureFilePath = (itemFile: string, file: string): string => posix.normalize(posix.join(posix.dirname(itemFile), file));

/**
 * The item as its hash sees it: each `media[]` and `images[]` entry with a
 * `file` gets the SHA-256 of that file as uploaded (`source_sha256`, null when
 * the bundle has no such file), so a new picture under the same JSON is new
 * content (F3 §3.2, F3-A17). An item with no picture file is returned as it
 * is, so its hash is what it was before v1.1 (VF27).
 */
function withPictureHashes(item: unknown, pictures: { readonly assets: ReadonlyMap<string, Uint8Array>; readonly file: string } | undefined): unknown {
  if (!isObject(item)) return item;
  const hasFile = (list: unknown) => Array.isArray(list) && list.some((e) => isObject(e) && typeof e.file === "string");
  if (!hasFile(item.media) && !hasFile(item.images)) return item;
  const fold = (list: unknown) =>
    Array.isArray(list)
      ? list.map((e) => {
          if (!isObject(e) || typeof e.file !== "string") return e;
          const bytes = pictures?.assets.get(pictureFilePath(pictures.file, e.file));
          return { ...e, source_sha256: bytes === undefined ? null : fileHash(bytes) };
        })
      : list;
  return { ...item, ...(item.media === undefined ? {} : { media: fold(item.media) }), ...(item.images === undefined ? {} : { images: fold(item.images) }) };
}

/**
 * SHA-256 of an item's canonical JSON, `$file` references resolved
 * (CONTENT-FORMAT §2a). With the bundle's files (`pictures`: its assets and
 * where the item's JSON sits), each picture file's own SHA-256 is folded in,
 * only when the item has a `media[]` or `images[]` entry with a `file`.
 */
export const contentHash = (item: unknown, pictures?: { readonly assets: ReadonlyMap<string, Uint8Array>; readonly file: string }): string =>
  sha256(canonicalJson(withPictureHashes(item, pictures)));

// --- gate 1: the schemas ---------------------------------------------------------------------

let compiled: { readonly bundle: ValidateFunction; readonly of: (file: string) => ValidateFunction } | null = null;

function validators() {
  if (compiled !== null) return compiled;
  // strict off: the schemas carry notes for the importer (x-db, x-needs-platform) that are not keywords.
  const ajv = new Ajv2020({ allErrors: true, strict: false });
  for (const [name, schema] of Object.entries(CONTENT_SCHEMAS)) ajv.addSchema(schema, name);
  const get = (name: string) => {
    const fn = ajv.getSchema(name);
    if (fn === undefined) throw new Error(`The content schema ${name} is missing`);
    return fn;
  };
  compiled = { bundle: get("bundle.schema.json"), of: get };
  return compiled;
}

const MAX_SCHEMA_MESSAGES = 15;
/** What a manifest's own rules say of it, before the rest is only counted. */
const MAX_MANIFEST_MESSAGES = 100;

/** Ajv's errors in plain words, a path to each: `tags.topics: must have at least 1 item`. */
function messages(errors: readonly ErrorObject[] | null | undefined): string[] {
  const out = new Set<string>();
  for (const e of errors ?? []) {
    const at = e.instancePath === "" ? "(item)" : e.instancePath.slice(1).replace(/\/(\d+)(?=\/|$)/g, "[$1]").replace(/\//g, ".");
    const params = e.params as Record<string, unknown>;
    const message =
      e.keyword === "additionalProperties"
        ? `unknown field "${String(params.additionalProperty)}"`
        : e.keyword === "required"
          ? `missing "${String(params.missingProperty)}"`
          : e.keyword === "enum"
            ? `must be one of ${(params.allowedValues as unknown[]).map((v) => JSON.stringify(v)).join(", ")}`
            : e.keyword === "const"
              ? `must be ${JSON.stringify(params.allowedValue)}`
              : (e.message ?? e.keyword);
    const line = `${at}: ${message}`;
    out.add(line);
  }
  if (out.size > MAX_SCHEMA_MESSAGES) return [...[...out].slice(0, MAX_SCHEMA_MESSAGES), `… and ${out.size - MAX_SCHEMA_MESSAGES} more`];
  return [...out];
}

/** What the item's schema finds wrong with it; empty when it passes. */
export function schemaProblems(type: ContentType, item: unknown): string[] {
  const over = tooMuch(item);
  if (over !== null) return [over];
  const validate = validators().of(schemaFileOf(type, item));
  return validate(item) ? [] : messages(validate.errors);
}

/** What is too much of a manifest document beside its manifest, or null: each thing in it the schema refuses is an error of its own. */
function aroundManifest({ manifest: _, items, ...rest }: Record<string, unknown>): string | null {
  const listed = Array.isArray(items) ? items.length : 0;
  return listed > BUNDLE_LIMITS.items ? `${listed} items beside it; at most ${BUNDLE_LIMITS.items}` : tooMuch(rest);
}

/** What the bundle schema finds wrong with a manifest document (`{schema, manifest, items?}`). */
export function manifestProblems(doc: unknown): GateProblem[] {
  const over = isObject(doc) ? (tooMuch(doc.manifest) ?? aroundManifest(doc)) : null;
  if (over !== null) return [{ gate: "manifest", message: `manifest: ${over}` }];
  const validate = validators().bundle;
  if (!validate(doc)) return messages(validate.errors).map((message) => ({ gate: "manifest", message: `manifest: ${message}` }));
  // v1.1: a track's translations mirror it, in the other language (F1 §3.2).
  const manifest = (doc as { manifest: { text_language?: string; tracks?: ManifestTrack[] } }).manifest;
  const base = manifest.text_language ?? "en";
  const out: GateProblem[] = [];
  let more = 0;
  const problem = (t: ManifestTrack, message: string) => {
    if (out.length < MAX_MANIFEST_MESSAGES) out.push({ gate: "manifest", message: `manifest: tracks ${t.slug}: ${message}` });
    else more++;
  };
  const checkpointIds = new Map<string, string>();
  for (const t of manifest.tracks ?? []) {
    // L15: Learn's course page draws a track's description as Markdown, links and all.
    for (const p of linkProblems(t.description)) problem(t, `description: ${p}`);
    for (const [lang, text] of Object.entries(t.translations ?? {})) {
      if (text === undefined) continue;
      if (lang === base) problem(t, `translations.${lang} is the tracks' own language (text_language ${base})`);
      if (typeof text.description === "string") for (const p of linkProblems(text.description)) problem(t, `translations.${lang}.description: ${p}`);
      if (text.modules !== undefined && text.modules.length !== t.modules.length) {
        problem(t, `translations.${lang}.modules has ${text.modules.length} titles, the track has ${t.modules.length} modules (the same count, in the same order)`);
      }
      if (text.stages !== undefined && text.stages.length !== (t.stages ?? []).length) {
        problem(t, `translations.${lang}.stages has ${text.stages.length} titles, the track has ${(t.stages ?? []).length} stages (the same count, in the same order)`);
      }
      for (const c of text.checkpoints ?? []) if (!(t.checkpoints ?? []).some((x) => x.id === c.id)) problem(t, `translations.${lang}.checkpoints: the track has no checkpoint ${c.id}`);
    }
    // v1.1 (D20): stages and checkpoints name modules this track has (here, or in its curriculum).
    const known = knownModules(t);
    const elsewhere = CURRICULA[t.slug] === undefined ? "" : `, nor in the ${t.slug} curriculum`;
    // Each module's first stage (by index, so two stages with one title still count as two) and the name it had there.
    const staged = new Map<string, { readonly stage: number; readonly name: string }>();
    const stages = t.stages ?? [];
    const stageTitles = new Set<string>();
    for (const [i, s] of stages.entries()) {
      if (stageTitles.has(s.title)) problem(t, `stages[${i}]: the title "${s.title}" twice`);
      stageTitles.add(s.title);
      for (const m of s.modules) {
        const id = known.get(m);
        if (id === undefined) {
          problem(t, `stages[${i}] ("${s.title}"): the module "${m}" is not one of this track's modules here${elsewhere}`);
          continue;
        }
        const first = staged.get(id);
        if (first === undefined) staged.set(id, { stage: i, name: m });
        else if (first.stage !== i) problem(t, `stages[${i}] ("${s.title}"): the module "${m}" is in stage "${stages[first.stage]!.title}" too (a module is in one stage)`);
        else problem(t, `stages[${i}] ("${s.title}"): the module "${m}" is "${first.name}" again (a module once in its stage)`);
      }
    }
    const reused = new Set<string>();
    const lists = new Set<string>();
    for (const [i, u] of (t.reuse ?? []).entries()) {
      if (!t.modules.includes(u.module)) problem(t, `reuse[${i}]: the module "${u.module}" is not one of this track's modules here`);
      if (lists.has(u.module)) problem(t, `reuse[${i}]: the module "${u.module}" has a list already`);
      lists.add(u.module);
      for (const slug of u.problems) {
        if (reused.has(slug)) problem(t, `reuse[${i}]: ${slug} is in the track twice`);
        reused.add(slug);
      }
    }
    for (const [i, c] of (t.checkpoints ?? []).entries()) {
      const first = checkpointIds.get(c.id);
      if (first !== undefined) problem(t, `checkpoints[${i}]: the id ${c.id} is used twice (also in track ${first})`);
      checkpointIds.set(c.id, t.slug);
      if (!known.has(c.after_module)) problem(t, `checkpoints ${c.id}: after_module "${c.after_module}" is not one of this track's modules here${elsewhere}`);
      const sets = new Map<string, number>();
      for (const [n, set] of c.sets.entries()) {
        for (const slug of set) {
          const before = sets.get(slug);
          if (before !== undefined && before !== n) problem(t, `checkpoints ${c.id}: ${slug} is in set ${before + 1} and set ${n + 1} (a retake has other questions)`);
          else sets.set(slug, n);
        }
      }
    }
  }
  if (more > 0) out.push({ gate: "manifest", message: `manifest: … and ${more} more` });
  return out;
}

/**
 * The modules a stage or a checkpoint of this track may name, each to one
 * identity (so a module named two ways is still one module): the manifest's
 * own titles and their translations, and, for a curriculum track
 * (content/curricula.ts: dsa-cp), every module of the curriculum by its title
 * (Hinglish), its English title (`title_en`, the base-language title its
 * stage bundle gives it, F1 §3.2) or its slug. Stage bundles each list only
 * their own modules of a curriculum track, so a stage or checkpoint may name
 * another stage's module that way.
 */
export function knownModules(t: ManifestTrack): Map<string, string> {
  const known = new Map<string, string>();
  const curriculum = CURRICULA[t.slug]?.stages.flatMap((s) => s.modules) ?? [];
  const namesOf = (m: (typeof curriculum)[number]) => [m.title, ...(m.title_en === undefined ? [] : [m.title_en]), m.slug];
  const slugOfName = new Map(curriculum.flatMap((m) => namesOf(m).map((n) => [n, m.slug] as const)));
  for (const [i, title] of t.modules.entries()) {
    const names = [title, ...Object.values(t.translations ?? {}).map((x) => x?.modules?.[i])].filter((n): n is string => n !== undefined);
    const id = names.map((n) => slugOfName.get(n)).find((s) => s !== undefined) ?? `module:${title}`;
    for (const n of names) known.set(n, id);
  }
  for (const m of curriculum) for (const n of namesOf(m)) if (!known.has(n)) known.set(n, m.slug);
  return known;
}

/**
 * Every problem or MCQ slug the manifest's checkpoints name (v1.1, D20), with
 * where. Whether each is an item of the bundle or on the site is the
 * upload's to check (content-uploads.ts), which has the site; the offline
 * validator holds them to the bundle it was given and warns for the rest.
 */
export function checkpointSlugs(manifest: unknown): { readonly track: string; readonly checkpoint: string; readonly slug: string }[] {
  const tracks = isObject(manifest) && Array.isArray(manifest.tracks) ? (manifest.tracks as unknown[]) : [];
  const out: { track: string; checkpoint: string; slug: string }[] = [];
  // Each (track, checkpoint, slug) once, in one pass: an upload's manifest is walked inside its request.
  const seen = new Set<string>();
  for (const t of tracks) {
    if (!isObject(t) || typeof t.slug !== "string" || !Array.isArray(t.checkpoints)) continue;
    for (const c of t.checkpoints) {
      if (!isObject(c) || typeof c.id !== "string" || !Array.isArray(c.sets)) continue;
      for (const set of c.sets) {
        for (const slug of Array.isArray(set) ? set : []) {
          if (typeof slug !== "string") continue;
          const key = `${t.slug}\u0000${c.id}\u0000${slug}`;
          if (seen.has(key)) continue;
          seen.add(key);
          out.push({ track: t.slug, checkpoint: c.id, slug });
        }
      }
    }
  }
  return out;
}

/** The message for a checkpoint slug that names no problem: the upload's and the validator's words. */
export const unknownCheckpointSlug = (s: { readonly track: string; readonly checkpoint: string; readonly slug: string }, site: boolean): string =>
  `manifest: tracks ${s.track}: checkpoints ${s.checkpoint}: ${s.slug} is not a problem or MCQ of this bundle${site ? " or one uploaded to the site already" : ""}`;

/** The bundle manifest's `languages` (v1.1), for gate 2's language rules; empty when it gives none. */
export function manifestLanguages(manifest: unknown): readonly string[] {
  const languages = isObject(manifest) ? manifest.languages : undefined;
  return Array.isArray(languages) ? languages.filter((l): l is string => typeof l === "string") : [];
}
