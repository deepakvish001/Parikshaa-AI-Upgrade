import { createHash } from "node:crypto";
import { posix } from "node:path";
import { Ajv2020, type ErrorObject, type ValidateFunction } from "ajv/dist/2020.js";
import { Unzip, UnzipInflate } from "fflate";
import { CONTENT_TYPES, type ContentType, type GateProblem } from "@parikshaa/store";
import { CONTENT_SCHEMAS } from "./content/schemas.js";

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
  /** Items in one bundle. */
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

const BUNDLE_SCHEMA = "parikshaa.content/bundle@1";
const ITEM_SCHEMA = /^parikshaa\.content\/([a-z-]+)@1$/;

/** The content type an item's `schema` names, or null. */
export function contentTypeOf(item: unknown): ContentType | null {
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
      const local: GateProblem[] = [];
      const resolved = resolveFiles(item, (path, where) => {
        local.push({ gate: "file", message: `${where}: $file ${path} needs a folder or ZIP bundle; a single JSON file has everything inline` });
        return "";
      });
      return { file: `items[${i}]`, item: resolved, problems: local };
    }),
  };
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
    reader.push(bytes, true);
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
 * same map, so a folder and its ZIP give the same bundle.
 */
export function filesBundle(files: ReadonlyMap<string, Uint8Array>): Bundle {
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
  for (const path of [...files.keys()].sort()) {
    if (path === top || !path.startsWith(root) || hidden(path) || !path.endsWith(".json")) continue;
    const doc = parse(path);
    if (!isObject(doc) || typeof doc.schema !== "string" || !doc.schema.startsWith("parikshaa.content/") || doc.schema === BUNDLE_SCHEMA) continue;
    if (items.length >= BUNDLE_LIMITS.items) throw new BundleRefused("too_large", `The bundle has more than ${BUNDLE_LIMITS.items} items; at most ${BUNDLE_LIMITS.items} go in one upload`);
    const local: GateProblem[] = [];
    const dir = posix.dirname(path);
    const resolved = resolveFiles(doc, (relative, where) => {
      const target = posix.normalize(posix.join(dir, relative));
      if (relative.startsWith("/") || target === ".." || target.startsWith("../") || !target.startsWith(root) || hidden(target)) {
        local.push({ gate: "file", message: `${where}: $file ${relative} is outside the bundle` });
        return "";
      }
      const found = files.get(target);
      if (found === undefined) {
        local.push({ gate: "file", message: `${where}: $file ${relative} not found` });
        return "";
      }
      try {
        return text(found, relative);
      } catch (error) {
        local.push({ gate: "file", message: `${where}: ${(error as Error).message}` });
        return "";
      }
    });
    items.push({ file: path.slice(root.length), item: resolved, problems: local });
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
    return Object.fromEntries(keys.map((k) => [k, resolveFiles(value[k], read, where === "" ? k : `${where}.${k}`)]));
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

/** SHA-256 of an item's canonical JSON, `$file` references resolved (CONTENT-FORMAT §2a). */
export const contentHash = (item: unknown): string => createHash("sha256").update(canonicalJson(item)).digest("hex");

// --- gate 1: the schemas ---------------------------------------------------------------------

let compiled: { readonly bundle: ValidateFunction; readonly types: ReadonlyMap<ContentType, ValidateFunction> } | null = null;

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
  compiled = { bundle: get("bundle.schema.json"), types: new Map(CONTENT_TYPES.map((t) => [t, get(`${t}.schema.json`)])) };
  return compiled;
}

const MAX_SCHEMA_MESSAGES = 15;

/** Ajv's errors in plain words, a path to each: `tags.topics: must have at least 1 item`. */
function messages(errors: readonly ErrorObject[] | null | undefined): string[] {
  const out: string[] = [];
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
    if (!out.includes(line)) out.push(line);
  }
  if (out.length > MAX_SCHEMA_MESSAGES) return [...out.slice(0, MAX_SCHEMA_MESSAGES), `… and ${out.length - MAX_SCHEMA_MESSAGES} more`];
  return out;
}

/** What the item's schema finds wrong with it; empty when it passes. */
export function schemaProblems(type: ContentType, item: unknown): string[] {
  const validate = validators().types.get(type)!;
  return validate(item) ? [] : messages(validate.errors);
}

/** What the bundle schema finds wrong with a manifest document (`{schema, manifest, items?}`). */
export function manifestProblems(doc: unknown): GateProblem[] {
  const validate = validators().bundle;
  if (!validate(doc)) return messages(validate.errors).map((message) => ({ gate: "manifest", message: `manifest: ${message}` }));
  // v1.1: a track's translations mirror it, in the other language (F1 §3.2).
  const manifest = (doc as { manifest: { text_language?: string; tracks?: { slug: string; modules: string[]; translations?: Record<string, { modules?: string[] }> }[] } }).manifest;
  const base = manifest.text_language ?? "en";
  const out: GateProblem[] = [];
  for (const t of manifest.tracks ?? []) {
    for (const [lang, text] of Object.entries(t.translations ?? {})) {
      if (lang === base) out.push({ gate: "manifest", message: `manifest: tracks ${t.slug}: translations.${lang} is the tracks' own language (text_language ${base})` });
      if (text.modules !== undefined && text.modules.length !== t.modules.length) {
        out.push({ gate: "manifest", message: `manifest: tracks ${t.slug}: translations.${lang}.modules has ${text.modules.length} titles, the track has ${t.modules.length} modules (the same count, in the same order)` });
      }
    }
  }
  return out;
}

/** The bundle manifest's `languages` (v1.1), for gate 2's language rules; empty when it gives none. */
export function manifestLanguages(manifest: unknown): readonly string[] {
  const languages = isObject(manifest) ? manifest.languages : undefined;
  return Array.isArray(languages) ? languages.filter((l): l is string => typeof l === "string") : [];
}
