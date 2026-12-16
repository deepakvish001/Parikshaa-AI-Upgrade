#!/usr/bin/env node
/**
 * Kaam 3's dry-run marker patches (prompt P4 of docs/learn/launch/CONTENT-PROMPTS.md; the list is in
 * docs/learn/launch/CONTENT-TODO.md). An outside AI that cannot see the repository writes one
 * `markers/<slug>/patch.json` per item; this checks each patch, applies it to a scratch copy of its item, runs the
 * trace harness and the validator there, and with --write puts the patched item into the content folder.
 *
 *   node scripts/content-marker-patch.mjs <folder> [--write] [--unsafe-local] [--root content/launch]
 *
 * <folder> is a delivery's `markers/` folder (or the delivery folder that holds it), or one patch.json.
 *
 * A patch is exactly { slug, version, visuals, hi_visuals, line_edits }. It passes when:
 * - its slug is an S0-S5 problem of the content folder and its version is the item's version + 1;
 * - "visuals" and "hi_visuals" are the item's whole new `visuals` and `translations["hi-Latn"].visuals`, with the
 *   same visual ids in the same order as the item has now;
 * - each line edit is exactly { file, line, before, after }: a Python, C++ or Java reference of the item, a line that
 *   reads `before` now, and an `after` that differs from it only in its trailing `# viz:` or `// viz:` marker (renamed,
 *   or removed with the spaces before it), one edit a line;
 * - on a scratch copy with the patch applied, the trace harness (packages/api/dist/content-visuals-cli.js: run
 *   "npm run build" first) builds the item's dry runs, and the validator (scripts/content-validate.mjs --no-run)
 *   passes it.
 * --unsafe-local runs the trace's Python here (the visuals CLI's flag), without it the runner at CONTENT_RUNNER_URL or
 * RUNNER_URL. --write writes item.json and the edited references of each patch that passed; nothing else changes.
 *
 * Exit code 0 when every patch passed (and, with --write, was written), 1 when one failed, 2 on a usage error.
 */
import { spawnSync } from "node:child_process";
import { cpSync, existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { basename, dirname, join, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { launchIndex } from "./content-prompt-inputs.mjs";

const ROOT = fileURLToPath(new URL("..", import.meta.url));
const LAUNCH = join(ROOT, "content", "launch");
const VISUALS_CLI = join(ROOT, "packages", "api", "dist", "content-visuals-cli.js");
const VALIDATE = join(ROOT, "scripts", "content-validate.mjs");
/** A patch's keys, all required, no others (P4's OUTPUT). */
export const PATCH_KEYS = Object.freeze(["slug", "version", "visuals", "hi_visuals", "line_edits"]);
const EDIT_KEYS = Object.freeze(["file", "line", "before", "after"]);
/** A dry-run marker at the end of a reference line (content-visuals.ts CODE_MARKER), with the spaces before it. */
const MARKER = /[ \t]*(?:\/\/|#) viz: [a-z0-9_-]+[ \t]*$/;
const REFERENCE_LANGS = Object.freeze(["python", "cpp", "java"]);

const isObject = (v) => v !== null && typeof v === "object" && !Array.isArray(v);
const sameKeys = (o, keys) => isObject(o) && Object.keys(o).length === keys.length && keys.every((k) => Object.hasOwn(o, k));
const ids = (list) => (Array.isArray(list) ? list.map((v) => (isObject(v) ? v.id : undefined)) : []);
/** A line without its trailing carriage return. */
const bare = (line) => (line.endsWith("\r") ? line.slice(0, -1) : line);

/** The item's Python, C++ and Java reference files (`$file` paths relative to item.json). */
export function referenceFiles(item) {
  return (item.solutions ?? []).filter((s) => s.role === "reference" && REFERENCE_LANGS.includes(s.lang) && typeof s.src?.$file === "string").map((s) => s.src.$file);
}

/**
 * What is wrong with a patch for an item, or [] when nothing is. `sources` maps each reference file (as item.json
 * names it) to its text now.
 */
export function checkPatch(patch, item, sources) {
  const problems = [];
  if (!sameKeys(patch, PATCH_KEYS)) {
    const keys = isObject(patch) ? Object.keys(patch) : [];
    const extra = keys.filter((k) => !PATCH_KEYS.includes(k));
    const missing = PATCH_KEYS.filter((k) => !keys.includes(k));
    problems.push(`the patch has exactly the keys ${PATCH_KEYS.join(", ")}${missing.length > 0 ? `; missing: ${missing.join(", ")}` : ""}${extra.length > 0 ? `; not allowed: ${extra.join(", ")}` : ""}`);
    if (!isObject(patch)) return problems;
  }
  if (patch.slug !== item.slug) problems.push(`slug "${patch.slug}" is not the item's "${item.slug}"`);
  if (patch.version !== item.version + 1) problems.push(`version ${JSON.stringify(patch.version)}: the item is version ${item.version}, so the patch says ${item.version + 1}`);
  const now = ids(item.visuals);
  if (!Array.isArray(patch.visuals) || JSON.stringify(ids(patch.visuals)) !== JSON.stringify(now)) {
    problems.push(`visuals: the item's whole visuals array, with the ids ${now.join(", ") || "(none)"} in this order`);
  }
  const hiNow = ids(item.translations?.["hi-Latn"]?.visuals);
  if (!Array.isArray(patch.hi_visuals) || JSON.stringify(ids(patch.hi_visuals)) !== JSON.stringify(hiNow)) {
    problems.push(`hi_visuals: the item's whole translations["hi-Latn"].visuals array, with the ids ${hiNow.join(", ") || "(none)"} in this order`);
  }
  if (!Array.isArray(patch.line_edits)) {
    problems.push("line_edits: a list (empty when no line changes)");
    return problems;
  }
  const seen = new Set();
  patch.line_edits.forEach((e, i) => {
    const at = `line_edits[${i}]`;
    if (!sameKeys(e, EDIT_KEYS)) {
      problems.push(`${at}: exactly the keys ${EDIT_KEYS.join(", ")}`);
      return;
    }
    if (!Object.hasOwn(sources, e.file)) {
      problems.push(`${at}: file "${e.file}" is not a Python, C++ or Java reference of the item (${Object.keys(sources).join(", ")})`);
      return;
    }
    const lines = sources[e.file].split("\n");
    if (!Number.isInteger(e.line) || e.line < 1 || e.line > lines.length) {
      problems.push(`${at}: line ${JSON.stringify(e.line)} is not a line of ${e.file} (1 to ${lines.length})`);
      return;
    }
    if (seen.has(`${e.file}:${e.line}`)) problems.push(`${at}: ${e.file} line ${e.line} is edited twice`);
    seen.add(`${e.file}:${e.line}`);
    if (typeof e.before !== "string" || typeof e.after !== "string") {
      problems.push(`${at}: before and after are the whole lines, as strings`);
      return;
    }
    const current = bare(lines[e.line - 1]);
    if (e.before !== current) problems.push(`${at}: ${e.file} line ${e.line} reads ${JSON.stringify(current)}, not "before" ${JSON.stringify(e.before)}`);
    if (e.after === e.before) problems.push(`${at}: after is the same as before`);
    if (e.after.replace(MARKER, "").trimEnd() !== e.before.replace(MARKER, "").trimEnd()) problems.push(`${at}: after changes more than the line's viz marker (the code stays exactly as it is)`);
    if (e.after !== e.after.trimEnd()) problems.push(`${at}: after ends with spaces: a line whose marker goes ends where its code ends`);
  });
  return problems;
}

/** The item and its reference files with a (checked) patch applied. */
export function applyPatch(patch, item, sources) {
  const next = structuredClone(item);
  next.version = patch.version;
  next.visuals = patch.visuals;
  next.translations = { ...(next.translations ?? {}) };
  next.translations["hi-Latn"] = { ...(next.translations["hi-Latn"] ?? {}), visuals: patch.hi_visuals };
  const files = {};
  for (const e of patch.line_edits) {
    const lines = (files[e.file] ?? sources[e.file]).split("\n");
    const cr = lines[e.line - 1].endsWith("\r") ? "\r" : "";
    lines[e.line - 1] = `${e.after}${cr}`;
    files[e.file] = lines.join("\n");
  }
  return { item: next, files };
}

/** item.json's text as the content keeps it: two spaces, and the old file's last newline. */
const itemText = (item, old) => `${JSON.stringify(item, null, 2)}${old.endsWith("\n") ? "\n" : ""}`;

/** Every patch.json under a folder (a delivery, its markers/ folder, or one file). */
export function patchFiles(path) {
  if (statSync(path).isFile()) return [path];
  const out = [];
  const walk = (dir) => {
    for (const entry of readdirSync(dir, { withFileTypes: true }).sort((a, b) => a.name.localeCompare(b.name))) {
      const full = join(dir, entry.name);
      if (entry.isDirectory()) walk(full);
      else if (entry.name === "patch.json") out.push(full);
    }
  };
  walk(path);
  return out;
}

/** The trace harness and the validator on a scratch copy of the patched item: [] when both pass, else what failed. */
function gates(entry, root, applied, options) {
  const scratch = mkdtempSync(join(tmpdir(), "marker-patch-"));
  try {
    const stageDir = join(scratch, entry.stage);
    const problemDir = join(stageDir, entry.chapter, "problems", basename(dirname(entry.file)));
    mkdirSync(dirname(problemDir), { recursive: true });
    cpSync(join(root, entry.stage, "manifest.json"), join(stageDir, "manifest.json"));
    cpSync(dirname(entry.file), problemDir, { recursive: true });
    writeFileSync(join(problemDir, "item.json"), `${JSON.stringify(applied.item, null, 2)}\n`);
    for (const [file, text] of Object.entries(applied.files)) writeFileSync(join(problemDir, file), text);
    const report = join(scratch, "visuals.json");
    const visuals = spawnSync(process.execPath, [VISUALS_CLI, "--folder", stageDir, "--slug", applied.item.slug, "--json", report, ...(options.unsafeLocal ? ["--unsafe-local"] : [])], { encoding: "utf8" });
    const problems = [];
    let frames = null;
    let warnings = [];
    if (visuals.status === 0) {
      const got = JSON.parse(readFileSync(report, "utf8")).items?.find((x) => x.slug === applied.item.slug);
      frames = Array.isArray(got?.frames) ? got.frames.join(" + ") : null;
      warnings = got?.warnings ?? [];
    } else {
      const all = `${visuals.stdout}\n${visuals.stderr}`.split("\n");
      const named = all.filter((l) => /^\s+visual /.test(l));
      const lines = named.length > 0 ? named : all.filter((l) => /^FAIL |error|usage/i.test(l));
      problems.push(`trace harness: ${[...new Set(lines.map((l) => l.trim()))].join(" / ") || `exit ${visuals.status}`}`);
    }
    const validate = spawnSync(process.execPath, [VALIDATE, problemDir, "--no-run"], { encoding: "utf8" });
    if (validate.status !== 0) {
      const lines = validate.stdout.split("\n").filter((l) => /^\s+error:|^FAIL /.test(l));
      problems.push(`validator: ${lines.map((l) => l.trim()).join(" / ") || `exit ${validate.status}`}`);
    }
    return { problems, frames, warnings };
  } finally {
    rmSync(scratch, { recursive: true, force: true });
  }
}

/**
 * The command; returns the exit code. `options` (for tests): `out`/`err` for what it prints.
 */
export function main(argv, options = {}) {
  const out = options.out ?? ((s) => process.stdout.write(s));
  const err = options.err ?? ((s) => process.stderr.write(s));
  const usage = (message) => {
    err(`${message}\nusage: node scripts/content-marker-patch.mjs <delivery>/markers [--write] [--unsafe-local] [--root content/launch]\n`);
    return 2;
  };
  let target = null;
  let write = false;
  let unsafeLocal = false;
  let root = LAUNCH;
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === "--write") write = true;
    else if (a === "--unsafe-local") unsafeLocal = true;
    else if (a === "--root") {
      const v = argv[++i];
      if (v === undefined) return usage("--root needs a folder");
      root = resolve(v);
    } else if (a.startsWith("--")) return usage(`unknown argument ${a}`);
    else if (target === null) target = resolve(a);
    else return usage(`one folder, not ${a} too`);
  }
  if (target === null) return usage("say which folder holds the patches");
  if (!existsSync(target)) return usage(`${target} does not exist`);
  if (!existsSync(VISUALS_CLI)) return usage(`no ${relative(process.cwd(), VISUALS_CLI)}: run "npm run build" first`);
  const files = patchFiles(target);
  if (files.length === 0) return usage(`no patch.json under ${relative(process.cwd(), target) || "."}`);
  const index = launchIndex(root);
  let failed = 0;
  for (const file of files) {
    const where = relative(process.cwd(), file);
    let patch;
    try {
      patch = JSON.parse(readFileSync(file, "utf8"));
    } catch (e) {
      out(`FAIL ${where}: not JSON (${e.message})\n`);
      failed++;
      continue;
    }
    const entry = index.problems.get(patch?.slug);
    if (entry === undefined) {
      out(`FAIL ${where}: no S0-S5 problem "${patch?.slug}" in ${relative(process.cwd(), root) || "."}\n`);
      failed++;
      continue;
    }
    const dir = dirname(entry.file);
    const oldText = readFileSync(entry.file, "utf8");
    const item = JSON.parse(oldText);
    const sources = Object.fromEntries(referenceFiles(item).map((f) => [f, readFileSync(join(dir, f), "utf8")]));
    const problems = checkPatch(patch, item, sources);
    if (problems.length > 0) {
      out(`FAIL ${patch.slug}\n${problems.map((p) => `  ${p}\n`).join("")}`);
      failed++;
      continue;
    }
    const applied = applyPatch(patch, item, sources);
    const result = gates(entry, root, applied, { unsafeLocal });
    if (result.problems.length > 0) {
      out(`FAIL ${patch.slug} v${item.version} -> v${patch.version}\n${result.problems.map((p) => `  ${p}\n`).join("")}`);
      failed++;
      continue;
    }
    if (write) {
      writeFileSync(entry.file, itemText(applied.item, oldText));
      for (const [f, text] of Object.entries(applied.files)) writeFileSync(join(dir, f), text);
    }
    out(`PASS ${patch.slug} v${item.version} -> v${patch.version}: ${result.frames ?? "?"} frames, ${patch.line_edits.length} line edit${patch.line_edits.length === 1 ? "" : "s"}${write ? " (written)" : ""}\n`);
    for (const w of result.warnings) out(`  warning: ${w}\n`);
  }
  out(`${files.length - failed}/${files.length} patches pass${write ? "" : " (a check only: --write puts them into the content)"}\n`);
  return failed === 0 ? 0 : 1;
}

if (process.argv[1] !== undefined && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) process.exitCode = main(process.argv.slice(2));
