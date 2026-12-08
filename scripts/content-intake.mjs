#!/usr/bin/env node
/**
 * Intake: what a writer hands in, checked and put in the repo's content (tracker 142w; STAGING-FINISH.md §4 lane 2G
 * and §6.3 G1-G6; docs/content/INTAKE.md).
 *
 *   node scripts/content-intake.mjs <delivery folder>... [--root content/launch] [--dry-run] [--json]
 *
 *   --root <dir>  the launch content the items are in (default content/launch); each stage folder has its manifest
 *   --dry-run     check everything, write nothing
 *   --json        print the report as JSON
 *
 * A delivery folder is one item's folder, or a folder of them, each named by its slug:
 *
 * - a DSA editorial: `<problem slug>/editorial.md` and, for the Hinglish, `editorial.hg.md`. editorial.md may start
 *   with front matter holding the search fields (`seo_title`, `seo_description`, `seo_keywords`, as in a brief's SEO
 *   block). Nothing else: the statement, tests, solutions and visuals change only through the full validator.
 * - a lesson: `<chapter slug>/lesson.md`, `quiz.md`, `images/`, and the Hinglish `lesson.hg.md` and `quiz.hg.md`:
 *   the writer kit (docs/content/WRITER-GUIDE.md), made into the item by scripts/content-from-docs.mjs. It replaces
 *   the chapter's lesson; the fields a writer does not write (placement, tags, hands-on tasks ...) stay as they are.
 *
 * Each item is made in a scratch copy of its folder and goes through the gates there; only when every item passes is
 * anything written (all or nothing), and never with --dry-run:
 *
 *   G1  scripts/content-validate.mjs --no-run on the item, in a bundle with its stage's manifest: the upload's gates 1
 *       and 2 (schema, rules, every language the manifest asks for, the long editorial's length by level).
 *   G2  `version` is the item's + 1 when anything changed (unchanged: the same version, nothing written); a DSA
 *       editorial is `editorial_length {form: "long", target_words}` at its level's target (owner decision 11:
 *       content-editorial-depth.mjs LONG_TARGETS).
 *   G3  the diff guard: a problem changes only its editorials, `seo`, `version` and `editorial_length`; a lesson only
 *       what a writer writes (title, outcomes, sections, quiz, revision card, pictures, search fields, Hinglish) and
 *       what follows from it (`version`, `est_minutes`, `authoring`). A file the delivery may not hold is refused. A
 *       lesson whose programs or slides changed is marked "needs a run": gate 8 runs its programs on the runner
 *       (`node scripts/content-validate.mjs <item folder>`, in the Docker sandbox), which intake does not. A visual
 *       the lesson shows now with more than a slides table can hold (a `table`, a dry run's marks, pointers or check)
 *       that the writer's lesson neither keeps (`<!-- keep visual -->`, or the same walk) nor replaces is refused: it
 *       would be lost. A picture counts by its bytes: one redrawn under the same name is a change.
 *   G4  depth (scripts/content-editorial-depth.mjs --strict) on each language of a DSA editorial: a depth miss is an
 *       error; from 85% of the target up to it stays a warning, as at the gate.
 *   G5  worked examples: every ```text block that starts `Input:` and has an `Output:` line is run through the item's
 *       solutions/reference.py (python3, 5 s) and must print that output (docs/content/INTAKE.md §4).
 *   G6  scripts/content-launch-dupes.mjs over the content with the new items in place: one slug and one title per
 *       item across the stages and the starter packs.
 *
 * Exit code 0 when every item passes (and, without --dry-run, is written), 1 when one fails (nothing written), 2 on
 * a usage or setup error (no build: run "npm run build" first; G1 and G6 use packages/api/dist).
 */
import { spawnSync } from "node:child_process";
import { cpSync, existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, statSync, symlinkSync, unlinkSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { basename, dirname, join, relative, resolve, sep } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { readIfThere } from "./content-briefs.mjs";
import { checkItem, knownSlugs, LONG_TARGETS } from "./content-editorial-depth.mjs";
import { convert, DocsError, frontMatter, layout } from "./content-from-docs.mjs";
import { findDuplicates } from "./content-launch-dupes.mjs";
import { SetupError, validate } from "./content-validate.mjs";

const ROOT = fileURLToPath(new URL("..", import.meta.url));
const LAUNCH = join(ROOT, "content", "launch");
const PACKS_BUILT = join(ROOT, "packages", "api", "dist", "starter-packs.js");
/** How long a reference may take on one worked example (STAGING-FINISH §6.2 item 4). */
export const EXAMPLE_SECONDS = 5;
/** The files a DSA editorial delivery holds. */
export const PROBLEM_FILES = Object.freeze(["editorial.md", "editorial.hg.md"]);
/** The files a lesson delivery holds (and its pictures in images/). */
export const LESSON_FILES = Object.freeze(["lesson.md", "quiz.md", "lesson.hg.md", "quiz.hg.md"]);
/** What a lesson delivery may change (G3), besides what follows from it. */
const LESSON_FIELDS = new Set(["title", "outcomes", "sections", "quiz", "revision_card", "media", "seo", "translations", "version", "est_minutes", "authoring"]);
const PROBLEM_FIELDS = new Set(["editorial", "seo", "version", "editorial_length"]);
const HG = "hi-Latn";

/** A value with every object's keys in order: two values the same but for key order read the same. */
const canonical = (v) => (Array.isArray(v) ? v.map(canonical) : v !== null && typeof v === "object" ? Object.fromEntries(Object.keys(v).sort().map((k) => [k, canonical(v[k])])) : v);
const same = (a, b) => JSON.stringify(canonical(a)) === JSON.stringify(canonical(b));
const withNewline = (s) => (s.endsWith("\n") ? s : `${s}\n`);
const readJson = (file) => JSON.parse(readFileSync(file, "utf8"));
/** A value with every `{ $file }` read in, relative to `dir`: what the item says, wherever its text is kept. */
export function resolved(value, dir) {
  if (Array.isArray(value)) return value.map((v) => resolved(v, dir));
  if (value !== null && typeof value === "object") {
    if (typeof value.$file === "string" && Object.keys(value).length === 1) return readIfThere(resolve(dir, value.$file));
    return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, resolved(v, dir)]));
  }
  return value;
}
/** Every file under a folder, as paths relative to it with "/" (hidden files left out). */
function filesUnder(dir, at = "") {
  const out = [];
  let entries = [];
  try {
    entries = readdirSync(join(dir, at), { withFileTypes: true });
  } catch {
    return out;
  }
  for (const e of entries.sort((a, b) => a.name.localeCompare(b.name))) {
    if (e.name.startsWith(".")) continue;
    const rel = at === "" ? e.name : `${at}/${e.name}`;
    if (e.isDirectory()) out.push(...filesUnder(dir, rel));
    else out.push(rel);
  }
  return out;
}

// ---------------------------------------------------------------------------------------------------------------
// Where things are.

/**
 * Every item of the launch content: problems by slug, lessons by chapter slug, each with its stage, chapter, folder
 * and item.json.
 */
export function contentIndex(root) {
  const problems = new Map();
  const lessons = new Map();
  for (const stage of readdirSync(root, { withFileTypes: true })) {
    if (!stage.isDirectory() || stage.name.startsWith(".")) continue;
    for (const chapter of readdirSync(join(root, stage.name), { withFileTypes: true })) {
      if (!chapter.isDirectory() || chapter.name.startsWith(".")) continue;
      const cdir = join(root, stage.name, chapter.name);
      const lesson = join(cdir, "lesson", "item.json");
      if (existsSync(lesson)) lessons.set(chapter.name, { stage: stage.name, chapter: chapter.name, dir: dirname(lesson), file: lesson });
      let names = [];
      try {
        names = readdirSync(join(cdir, "problems"), { withFileTypes: true });
      } catch {
        continue;
      }
      for (const p of names) {
        const file = join(cdir, "problems", p.name, "item.json");
        if (p.isDirectory() && existsSync(file)) problems.set(p.name, { stage: stage.name, chapter: chapter.name, dir: dirname(file), file });
      }
    }
  }
  return { problems, lessons };
}

/** The deliveries in a folder: itself when it holds an editorial.md or a lesson.md, else each sub-folder. */
export function deliveries(path) {
  const kindOf = (dir) => (existsSync(join(dir, "lesson.md")) ? "lesson" : existsSync(join(dir, "editorial.md")) ? "problem" : null);
  const own = kindOf(path);
  if (own !== null) return { found: [{ kind: own, dir: path, slug: basename(path) }], stray: [] };
  const found = [];
  const stray = [];
  for (const e of readdirSync(path, { withFileTypes: true }).sort((a, b) => a.name.localeCompare(b.name))) {
    if (e.name.startsWith(".")) continue;
    const dir = join(path, e.name);
    const kind = e.isDirectory() ? kindOf(dir) : null;
    if (kind === null) stray.push(e.name);
    else found.push({ kind, dir, slug: e.name });
  }
  return { found, stray };
}

// ---------------------------------------------------------------------------------------------------------------
// Making each item in its scratch folder.

/** A DSA editorial delivery made into its item, in `work` (a copy of the item's folder). */
function makeProblem(d, at, work, r) {
  const base = readJson(at.file);
  const level = String(base.level ?? "L2");
  for (const f of filesUnder(d.dir)) if (!PROBLEM_FILES.includes(f)) r.gates.G3.push(`${f}: a DSA editorial delivery holds only ${PROBLEM_FILES.join(" and ")}; the rest of the problem changes through the full validator`);
  const en = frontMatter(readFileSync(join(d.dir, "editorial.md"), "utf8"), "editorial.md");
  const hgText = readIfThere(join(d.dir, "editorial.hg.md"));
  const hg = hgText === null ? null : frontMatter(hgText, "editorial.hg.md");
  if (hg !== null && Object.keys(hg.data).length > 0) r.gates.G3.push("editorial.hg.md: no front matter in the Hinglish: the search fields are English only, in editorial.md");
  const fm = en.data;
  if (fm.slug !== undefined && fm.slug !== d.slug) r.gates.G3.push(`editorial.md: slug "${fm.slug}" in the front matter, but the folder is ${d.slug}`);
  for (const k of Object.keys(fm)) if (!["slug", "seo_title", "seo_description", "seo_keywords"].includes(k)) r.gates.G3.push(`editorial.md: "${k}" in the front matter; it holds only slug and seo_title, seo_description, seo_keywords`);
  const body = (b) => withNewline(b.replace(/^(?:[ \t]*\n)+/, ""));
  const item = structuredClone(base);
  item.editorial = { $file: "editorial.md" };
  const files = new Map([["editorial.md", body(en.body)]]);
  if (hg !== null) {
    if (item.translations?.[HG] === undefined) r.gates.G3.push(`editorial.hg.md: the problem has no Hinglish edition to put it in (translations["${HG}"])`);
    else {
      item.translations[HG].editorial = { $file: "editorial.hg.md" };
      files.set("editorial.hg.md", body(hg.body));
    }
  }
  if (fm.seo_title !== undefined || fm.seo_description !== undefined || fm.seo_keywords !== undefined) {
    item.seo = { title: String(fm.seo_title ?? ""), description: String(fm.seo_description ?? ""), keywords: Array.isArray(fm.seo_keywords) ? fm.seo_keywords : [fm.seo_keywords].filter(Boolean) };
  }
  item.editorial_length = { form: "long", target_words: LONG_TARGETS[level] ?? LONG_TARGETS.L2 };
  const was = resolved(base, at.dir);
  const now = { editorial: files.get("editorial.md"), hg: files.get("editorial.hg.md") ?? was.translations?.[HG]?.editorial, seo: item.seo, length: item.editorial_length };
  r.changed = !same(now, { editorial: was.editorial, hg: was.translations?.[HG]?.editorial, seo: was.seo, length: was.editorial_length });
  item.version = r.changed ? base.version + 1 : base.version;
  for (const [name, text] of files) writeFileSync(join(work, name), text);
  writeFileSync(join(work, "item.json"), `${JSON.stringify(item, null, 2)}\n`);
  r.version = { from: base.version, to: item.version };
  r.level = level;
  return { base: was, item: resolved(item, work) };
}

/** A lesson delivery made into its item, in `work` (a copy of the lesson's folder). */
function makeLesson(d, at, work, r) {
  const raw = readJson(at.file);
  for (const f of filesUnder(d.dir)) if (!LESSON_FILES.includes(f) && !/^images\/[^/]+$/.test(f)) r.gates.G3.push(`${f}: a lesson delivery holds ${LESSON_FILES.join(", ")} and images/ only`);
  const result = convert(d.dir, { base: { item: raw, file: at.file } });
  r.warnings.push(...result.warnings);
  r.gates.G3.push(...result.lost);
  const fm = frontMatter(readFileSync(join(d.dir, "lesson.md"), "utf8")).data;
  if (fm.stage !== at.stage) r.gates.G3.push(`lesson.md: stage ${fm.stage} in the front matter, but the chapter ${d.slug} is in ${at.stage}`);
  const was = resolved(raw, at.dir);
  const item = result.item;
  // What the writer wrote, its texts without the spaces and newlines at their ends (a section's file ends with one).
  const ends = (v) => (typeof v === "string" ? v.trimEnd() : Array.isArray(v) ? v.map(ends) : v !== null && typeof v === "object" ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, ends(x)])) : v);
  const writerPart = (x) => ends(Object.fromEntries(Object.entries(x).filter(([k]) => !["version", "est_minutes", "authoring"].includes(k))));
  // A picture is its bytes: one redrawn under the same name is a change the item's text does not show.
  const bytesOf = (file) => {
    try {
      return readFileSync(file);
    } catch (error) {
      if (error?.code === "ENOENT") return null;
      throw error;
    }
  };
  const redrawn = result.pictures.filter((p) => !(bytesOf(join(at.dir, ...p.file.split("/")))?.equals(readFileSync(p.path)) ?? false));
  r.changed = !same(writerPart(item), writerPart(was)) || redrawn.length > 0;
  item.version = r.changed ? raw.version + 1 : raw.version;
  r.version = { from: raw.version, to: item.version };
  // The section files the old item used go; the new ones come in (hands-on and other files stay).
  for (const f of sectionFiles(raw)) rmSync(join(work, f), { force: true });
  const { json, files } = layout(item);
  // What the old item kept in files (a hands-on task's code, ...) stays in those files.
  for (const k of ["hands_on", "glossary"]) if (raw[k] !== undefined) json[k] = raw[k];
  const keptHg = raw.translations?.[HG];
  if (json.translations?.[HG] !== undefined && keptHg !== undefined) for (const k of ["hands_on", "glossary"]) if (keptHg[k] !== undefined) json.translations[HG][k] = keptHg[k];
  for (const [name, text] of files) writeFileSync(join(work, name), text);
  // The pictures are the writer's now: the old lesson's that it does not show go.
  const shown = new Set(result.pictures.map((p) => p.file));
  for (const f of filesUnder(work)) if (f.startsWith("images/") && !shown.has(f)) rmSync(join(work, ...f.split("/")), { force: true });
  for (const p of result.pictures) {
    mkdirSync(join(work, dirname(p.file)), { recursive: true });
    cpSync(p.path, join(work, p.file));
  }
  writeFileSync(join(work, "item.json"), `${JSON.stringify(json, null, 2)}\n`);
  // Gate 8 runs a lesson's programs on the runner; intake does not run a writer's code.
  const programs = (x) => (x.sections ?? []).map((s) => (s.code ?? []).map((c) => [c.lang, c.src, c.stdin, c.expected_output]));
  const slides = (x) => (x.sections ?? []).map((s) => s.visual?.data ?? null);
  r.needsRun = !same(programs(item), programs(was)) || !same(slides(item), slides(was));
  return { base: was, item: resolved(json, work) };
}

/** The section body files (`$file`) an item's sections use, in every language. */
function sectionFiles(item) {
  const out = [];
  const add = (sections) => {
    for (const s of sections ?? []) if (typeof s?.body?.$file === "string") out.push(s.body.$file);
  };
  add(item.sections);
  for (const t of Object.values(item.translations ?? {})) add(t?.sections);
  return out;
}

// ---------------------------------------------------------------------------------------------------------------
// The gates.

/** G3: the fields that changed beyond what a delivery may change. */
function diffGuard(kind, base, item, r) {
  const allowed = kind === "lesson" ? LESSON_FIELDS : PROBLEM_FIELDS;
  for (const key of new Set([...Object.keys(base), ...Object.keys(item)])) {
    if (allowed.has(key) || (kind === "problem" && key === "translations") || same(base[key], item[key])) continue;
    r.gates.G3.push(`${key} changed: a ${kind === "lesson" ? "lesson" : "DSA editorial"} delivery does not change it`);
  }
  if (kind === "problem") {
    const strip = (t) => Object.fromEntries(Object.entries(t ?? {}).filter(([k]) => k !== "editorial"));
    for (const lang of new Set([...Object.keys(base.translations ?? {}), ...Object.keys(item.translations ?? {})])) {
      if (!same(strip(base.translations?.[lang]), strip(item.translations?.[lang]))) r.gates.G3.push(`translations.${lang} changed beyond its editorial`);
    }
  }
}

/**
 * The worked examples an editorial shows in the checked form (docs/content/INTAKE.md §4), in a ```text (or a plain
 * ```) block:
 *
 * - labelled: the block starts `Input:`; the input is on the lines below the label (or after it on its line), up to
 *   an `Output:` line, and the output after that; more pairs may follow, each starting `Input:`. A value on the
 *   label's own line (`Output: 5`) may go on over the lines below it, indented to line up under it;
 * - side by side: the block starts `Input   Output` (2 spaces or more between), the input in the left column and the
 *   output in the right; a row whose input runs up to the output column (less than 2 spaces) cannot be split for
 *   sure, and the block is skipped.
 *
 * `<TAB>` is a tab. An input in quotes after `Input:` is shown, not fed, and an example with a line "..." or a
 * `<placeholder like this>` stands for its data: those are skipped too. `inline`: the output's lines may have lost
 * their leading spaces to the layout, so G5 compares them without.
 * @returns {{ examples: { line: number, input: string, output: string, inline: boolean }[], skipped: number }}
 */
export function workedExamples(md) {
  const examples = [];
  let skipped = 0;
  const lines = md.split("\n");
  for (let i = 0; i < lines.length; i++) {
    const open = /^ {0,3}(`{3,}|~{3,})\s*(?:text)?\s*$/.exec(lines[i]);
    if (open === null) {
      const other = /^ {0,3}(`{3,}|~{3,})/.exec(lines[i]);
      if (other !== null) {
        const close = new RegExp(`^ {0,3}${other[1][0] === "`" ? "`" : "~"}{${other[1].length},}\\s*$`);
        let j = i + 1;
        while (j < lines.length && !close.test(lines[j])) j++;
        i = j;
      }
      continue;
    }
    const close = new RegExp(`^ {0,3}${open[1][0] === "`" ? "`" : "~"}{${open[1].length},}\\s*$`);
    let j = i + 1;
    while (j < lines.length && !close.test(lines[j])) j++;
    const body = lines.slice(i + 1, j);
    const line = i + 1;
    i = j;
    // Side by side: a head line "Input   Output", the input in the left column, the output in the right.
    const head = /^Input(\s{2,})Output\s*$/.exec(body[0] ?? "");
    if (head !== null) {
      const col = "Input".length + head[1].length;
      const rows = body.slice(1);
      // A row whose input runs up to the output column (less than 2 spaces between) cannot be split for sure.
      const gap = (l) => l.slice(0, col).length - l.slice(0, col).trimEnd().length + (l.slice(col).length - l.slice(col).trimStart().length);
      const ex = { line, input: tidy(rows.map((l) => l.slice(0, col)).join("\n")), output: tidy(rows.map((l) => l.slice(col)).join("\n")), inline: true };
      if (rows.some((l) => l.slice(0, col).trim() !== "" && l.slice(col).trim() !== "" && gap(l) < 2) || placeholder(ex)) skipped++;
      else examples.push(ex);
      continue;
    }
    if (!/^Input:/.test(body[0] ?? "")) continue;
    // One pair or more: each "Input:" up to its "Output:", that up to the next "Input:" (a blank line between pairs).
    const starts = body.flatMap((l, k) => (/^Input:/.test(l) ? [k] : []));
    starts.forEach((from, n) => {
      const to = starts[n + 1] ?? body.length;
      const outAt = body.findIndex((l, k) => k > from && k < to && /^Output:/.test(l));
      if (outAt === -1) return;
      const input = part(body, "Input", from, outAt);
      const output = part(body, "Output", outAt, to);
      if (/^["'“]/.test(body[from].replace(/^Input:\s*/, "")) || placeholder({ input: input.text, output: output.text })) {
        skipped++;
        return;
      }
      examples.push({ line: line + from + 1, input: input.text, output: output.text, inline: output.inline });
    });
  }
  return { examples, skipped };
}
/** Whether an example stands for its data instead of showing it: a line "..." or a `<words like this>` placeholder. */
const placeholder = ({ input, output }) => [input, output].some((t) => t.split("\n").some((l) => /^\s*(?:\.\.\.|…)\s*$/.test(l) || /<(?!TAB>)[A-Za-z][^<>\s]*\s[^<>]*>/.test(l)));
/** Text with each line's trailing spaces and the empty lines at its end gone. */
const tidy = (t) => t.split("\n").map((l) => l.trimEnd()).join("\n").replace(/\n+$/, "");
/**
 * A labelled part of a block, from its label's line up to `to`. A value on the label's own line (`Output: 5`) may go
 * on over the lines below it, indented to line up under it: they lose that indent, and the part is `inline` (its
 * lines' own leading spaces cannot be told from the indent). `<TAB>` is a tab.
 */
function part(body, label, at, to) {
  const m = new RegExp(`^${label}:(\\s*)(.*)$`).exec(body[at]);
  const rest = body.slice(at + 1, to);
  const inline = m[2].trim() !== "";
  const under = new RegExp(`^ {0,${label.length + 1 + m[1].length}}`);
  const lines = inline ? [m[2].trimEnd(), ...rest.map((l) => l.replace(under, ""))] : rest;
  return { text: tidy(lines.join("\n")).replace(/<TAB>/g, "\t"), inline };
}

/** G5 on one DSA item: each language's worked examples through its Python reference. */
function checkExamples(item, dir, r) {
  const ref = (item.solutions ?? []).find((s) => s.role === "reference" && s.lang === "python");
  const src = ref === undefined ? null : typeof ref.src === "string" ? ref.src : null;
  const editions = [["en", item.editorial], ...Object.entries(item.translations ?? {}).map(([lang, t]) => [lang, t?.editorial])].filter(([, md]) => typeof md === "string");
  let checked = 0;
  let skipped = 0;
  const tokens = (item.checker?.kind ?? "exact") !== "exact";
  for (const [lang, md] of editions) {
    const found = workedExamples(md);
    skipped += found.skipped;
    if (found.examples.length === 0) continue;
    if (src === null) {
      r.gates.G5.push(`${lang}: worked examples to check, but the item has no Python reference`);
      continue;
    }
    const file = join(dir, "__intake_reference.py");
    writeFileSync(file, src);
    for (const ex of found.examples) {
      const run = spawnSync("python3", [file], { input: `${ex.input}\n`, encoding: "utf8", timeout: EXAMPLE_SECONDS * 1000, cwd: dir });
      checked++;
      if (run.error !== undefined) {
        r.gates.G5.push(run.error.code === "ENOENT" ? "python3 is not installed: worked examples cannot be checked" : `${lang} example at line ${ex.line}: ${run.error.code === "ETIMEDOUT" ? `the reference took over ${EXAMPLE_SECONDS} s` : run.error.message}`);
        if (run.error.code === "ENOENT") break;
        continue;
      }
      if (run.status !== 0) {
        r.gates.G5.push(`${lang} example at line ${ex.line}: the reference stopped with an error on this input (${(run.stderr || "").trim().split("\n").pop()})`);
        continue;
      }
      const got = tidy(run.stdout);
      const lead = (t) => (ex.inline ? t.split("\n").map((l) => l.trimStart()).join("\n") : t);
      const ok = tokens ? same(got.split(/\s+/).filter(Boolean), ex.output.split(/\s+/).filter(Boolean)) : lead(got) === lead(ex.output);
      if (!ok) r.gates.G5.push(`${lang} example at line ${ex.line}: the editorial says the output is ${JSON.stringify(ex.output)}, the reference prints ${JSON.stringify(got)}`);
    }
    rmSync(file, { force: true });
  }
  r.examples = { checked, skipped };
  if (checked === 0) r.notes.push(`G5: no worked example in the checked form (a \`\`\`text block that starts "Input:" or "Input   Output"), so none was run`);
}

/** The starter packs' addresses, from the API's build, for G6. */
async function starterPacks() {
  let built;
  try {
    built = await import(pathToFileURL(PACKS_BUILT).href);
  } catch (e) {
    throw new SetupError(`cannot read the starter packs from ${relative(ROOT, PACKS_BUILT)}: run "npm run build" first (${e.message.split("\n")[0]})`);
  }
  return [...built.PACKS, ...built.PENDING_PACKS].map((name) => ({ name, ...built.packAddresses(name) }));
}

/**
 * The launch content as G6 reads it, with the new items in place: a folder that mirrors `root`, each item.json a link
 * to the real one but the new items', which are their new copies.
 */
function overlay(root, replaced, into) {
  const walk = (rel) => {
    for (const e of readdirSync(join(root, rel), { withFileTypes: true })) {
      if (e.name.startsWith(".") || e.name === "tests" || e.name === "node_modules") continue;
      const r = rel === "" ? e.name : join(rel, e.name);
      if (e.isDirectory()) {
        mkdirSync(join(into, r), { recursive: true });
        walk(r);
      } else if (e.name === "item.json") {
        const real = join(root, r);
        const now = replaced.get(real);
        if (now === undefined) symlinkSync(real, join(into, r));
        else writeFileSync(join(into, r), readFileSync(now));
      }
    }
  };
  walk("");
}

// ---------------------------------------------------------------------------------------------------------------

/**
 * Takes deliveries in: makes each item, runs the gates, and writes when every item passes and `dryRun` is off.
 * @param {string[]} paths delivery folders
 * @param {{ root?: string, dryRun?: boolean, log?: (line: string) => void }} options
 */
export async function intake(paths, options = {}) {
  const root = resolve(options.root ?? LAUNCH);
  const log = options.log ?? (() => {});
  const index = contentIndex(root);
  const scratch = mkdtempSync(join(tmpdir(), "content-intake-"));
  const reports = [];
  const global = [];
  try {
    const found = [];
    for (const p of paths) {
      const full = resolve(p);
      let folder = false;
      try {
        folder = statSync(full).isDirectory();
      } catch {
        // Not there: said below.
      }
      if (!folder) throw new SetupError(`${p}: not a folder`);
      const d = deliveries(full);
      for (const s of d.stray) global.push(`${relative(process.cwd(), join(full, s)) || s}: not a delivery (a folder with an editorial.md or a lesson.md)`);
      found.push(...d.found);
    }
    if (found.length === 0) throw new SetupError("no delivery found: a folder with an editorial.md (a DSA editorial) or a lesson.md (a lesson)");
    const seen = new Set();
    for (const d of found) {
      const r = { kind: d.kind, slug: d.slug, delivery: d.dir, status: "FAIL", changed: false, gates: { G1: [], G2: [], G3: [], G4: [], G5: [], G6: [] }, warnings: [], notes: [] };
      reports.push(r);
      const key = `${d.kind}:${d.slug}`;
      if (seen.has(key)) {
        r.gates.G3.push(`delivered twice in this intake`);
        continue;
      }
      seen.add(key);
      const at = (d.kind === "lesson" ? index.lessons : index.problems).get(d.slug);
      if (at === undefined) {
        r.gates.G3.push(d.kind === "lesson" ? `no lesson for the chapter ${d.slug} under ${relative(process.cwd(), root) || root}: intake replaces a chapter's lesson; a new chapter's item is made with content-from-docs.mjs --out` : `no problem ${d.slug} under ${relative(process.cwd(), root) || root}: intake takes editorials for the problems the content has`);
        continue;
      }
      r.stage = at.stage;
      r.target = at.dir;
      const work = join(scratch, at.stage, relative(join(root, at.stage), at.dir));
      mkdirSync(dirname(work), { recursive: true });
      cpSync(at.dir, work, { recursive: true });
      try {
        const made = d.kind === "lesson" ? makeLesson(d, at, work, r) : makeProblem(d, at, work, r);
        r.work = work;
        r.item = made.item;
        diffGuard(d.kind, made.base, made.item, r);
        // G2.
        if (r.changed && r.version.to !== r.version.from + 1) r.gates.G2.push(`version ${r.version.to}; it must be ${r.version.from + 1}`);
        if (d.kind === "problem") {
          const want = { form: "long", target_words: LONG_TARGETS[r.level] ?? LONG_TARGETS.L2 };
          if (!same(made.item.editorial_length, want)) r.gates.G2.push(`editorial_length ${JSON.stringify(made.item.editorial_length)}; at ${r.level} it is ${JSON.stringify(want)}`);
        }
      } catch (e) {
        if (!(e instanceof DocsError)) throw e;
        r.gates.G3.push(e.message);
      }
    }
    // G1: each stage's new items as one bundle with the stage's manifest, as the upload reads them.
    const made = reports.filter((r) => r.work !== undefined);
    for (const stage of [...new Set(made.map((r) => r.stage))]) {
      const manifest = readIfThere(join(root, stage, "manifest.json"));
      if (manifest !== null) writeFileSync(join(scratch, stage, "manifest.json"), manifest);
      const lines = [];
      const result = await validate([join(scratch, stage)], { noRun: true, log: (l) => lines.push(l) });
      for (const g of result.global) for (const r of made.filter((x) => x.stage === stage)) r.gates.G1.push(g);
      for (const rep of result.reports) {
        const r = made.find((x) => x.stage === stage && join(scratch, stage, rep.path) === join(x.work, "item.json"));
        if (r === undefined) continue;
        r.gates.G1.push(...rep.errors);
        r.warnings.push(...rep.warnings.map((w) => `G1: ${w}`));
      }
      for (const l of lines) if (!/checkpoint|not declared|unless an earlier upload/.test(l)) log(l);
    }
    // G4 and G5: DSA editorials.
    // The repo's content as well, as the depth script reads it: a related slug may be in another stage.
    const known = knownSlugs([root, join(ROOT, "content")]);
    for (const r of made.filter((x) => x.kind === "problem")) {
      const depth = checkItem(join(r.work, "item.json"), { known });
      if (depth !== null) {
        r.gates.G4.push(...depth.errors, ...depth.languages.flatMap((l) => [...l.errors, ...l.notes].map((e) => `${l.lang}: ${e}`)));
        r.warnings.push(...depth.languages.flatMap((l) => l.warnings.map((w) => `G4 ${l.lang}: ${w}`)));
        r.words = Object.fromEntries(depth.languages.map((l) => [l.lang, l.words]));
      }
      checkExamples(r.item, r.work, r);
    }
    for (const r of made.filter((x) => x.kind === "lesson" && x.needsRun)) r.notes.push(`needs a run: its programs or slides changed; gate 8 runs them on the runner: node scripts/content-validate.mjs ${relative(process.cwd(), r.target) || r.target}`);
    // G6: one slug and one title per item, with the new items in place.
    if (made.length > 0) {
      const packs = await starterPacks();
      const mirror = join(scratch, ".overlay");
      mkdirSync(mirror);
      const replaced = new Map(made.map((r) => [join(r.target, "item.json"), join(r.work, "item.json")]));
      overlay(root, replaced, mirror);
      const dupes = findDuplicates(mirror, { packs });
      for (const c of dupes.clashes) {
        const mine = made.filter((r) => c.uses.some((u) => resolve(u.file) === join(mirror, relative(root, r.target), "item.json")));
        const text = `${c.kind} "${c.key}" is used ${c.uses.length} times: ${c.uses.map((u) => u.what).join("; ")}`;
        if (mine.length === 0) global.push(`G6 (not from this intake): ${text}`);
        for (const r of mine) r.gates.G6.push(text);
      }
    }
    for (const r of reports) {
      const failed = Object.values(r.gates).some((g) => g.length > 0);
      r.status = failed ? "FAIL" : r.changed ? "PASS" : "UNCHANGED";
    }
    const ok = reports.every((r) => r.status !== "FAIL") && !global.some((g) => !g.startsWith("G6 (not from this intake)"));
    const written = [];
    if (ok && !options.dryRun) {
      for (const r of reports.filter((x) => x.status === "PASS")) {
        rmSync(join(r.work, "__intake_reference.py"), { force: true });
        apply(r.work, r.target);
        written.push(r.target);
      }
    }
    return { reports, global, ok, written, root };
  } finally {
    rmSync(scratch, { recursive: true, force: true });
  }
}

/** Makes `target` hold what `work` holds: changed files written, new ones added, the ones `work` lost removed. */
function apply(work, target) {
  const now = new Set(filesUnder(work));
  for (const f of filesUnder(target)) if (!now.has(f)) unlinkSync(join(target, ...f.split("/")));
  for (const f of now) {
    const to = join(target, ...f.split("/"));
    const bytes = readFileSync(join(work, ...f.split("/")));
    let before = null;
    try {
      before = readFileSync(to);
    } catch (error) {
      if (error?.code !== "ENOENT") throw error;
    }
    if (before !== null && before.equals(bytes)) continue;
    mkdirSync(dirname(to), { recursive: true });
    writeFileSync(to, bytes);
  }
}

function format({ reports, global, ok, written, root }, dryRun) {
  const lines = [];
  for (const g of global) lines.push(`${g.startsWith("G6 (not from") ? "warning" : "ERROR"} ${g}`);
  for (const r of reports) {
    const where = r.stage === undefined ? "" : ` ${r.stage}`;
    const version = r.version === undefined ? "" : r.changed ? ` v${r.version.from} -> v${r.version.to}` : ` v${r.version.from}`;
    const words = r.words === undefined ? "" : ` (${Object.entries(r.words).map(([l, n]) => `${l} ${n} words`).join(", ")})`;
    lines.push(`${r.status} ${r.kind} ${r.slug}${where}${version}${words}`);
    for (const [gate, problems] of Object.entries(r.gates)) for (const p of problems) lines.push(`  ${gate}: ${p}`);
    for (const n of r.notes) lines.push(`  note: ${n}`);
    for (const w of r.warnings) lines.push(`  warning: ${w}`);
  }
  const count = (s) => reports.filter((r) => r.status === s).length;
  lines.push("");
  lines.push(`${reports.length} deliveries: ${count("PASS")} pass, ${count("UNCHANGED")} unchanged, ${count("FAIL")} fail`);
  if (!ok) lines.push("Nothing written: fix what each gate names and take the folder in again.");
  else if (dryRun) lines.push("Dry run: nothing written.");
  else lines.push(written.length === 0 ? "Nothing to write." : `Wrote ${written.length} item${written.length === 1 ? "" : "s"} under ${relative(process.cwd(), root) || root}. Next: import the stage (docs/STAGING.md).`);
  return lines.join("\n");
}

const USAGE = "usage: node scripts/content-intake.mjs <delivery folder>... [--root content/launch] [--dry-run] [--json]";

/** The command: returns the exit code. */
export async function main(argv, out = (s) => process.stdout.write(s), err = (s) => process.stderr.write(s)) {
  const paths = [];
  const options = { dryRun: false, json: false };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === "--dry-run") options.dryRun = true;
    else if (a === "--json") options.json = true;
    else if (a === "--root") {
      options.root = argv[++i];
      if (options.root === undefined) {
        err(`--root needs a folder\n${USAGE}\n`);
        return 2;
      }
    } else if (a.startsWith("--")) {
      err(`unknown option ${a}\n${USAGE}\n`);
      return 2;
    } else paths.push(a);
  }
  if (paths.length === 0) {
    err(`${USAGE}\n`);
    return 2;
  }
  let result;
  try {
    result = await intake(paths, { ...options, log: (l) => err(`${l}\n`) });
  } catch (e) {
    if (e instanceof SetupError || e instanceof DocsError) {
      err(`${e.message}\n`);
      return 2;
    }
    throw e;
  }
  if (options.json) {
    const shown = result.reports.map(({ item: _item, work: _work, ...r }) => r);
    out(`${JSON.stringify({ ok: result.ok, dryRun: options.dryRun, global: result.global, written: result.written, reports: shown }, null, 2)}\n`);
  } else out(`${format(result, options.dryRun)}\n`);
  return result.ok ? 0 : 1;
}

if (process.argv[1] !== undefined && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) process.exitCode = await main(process.argv.slice(2));
