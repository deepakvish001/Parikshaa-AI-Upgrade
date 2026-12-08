#!/usr/bin/env node
/**
 * A writer's lesson folder as a `lesson@1` item (tracker 142w; owner decision 11; STAGING-FINISH.md §4 lane 2G;
 * docs/content/CONTENT-FORMAT.md §7a; docs/content/INTAKE.md). The writer writes in the writer kit's Markdown
 * (docs/content/WRITER-GUIDE.md, docs/content/templates/): this reads it back as the item the upload takes.
 *
 *   node scripts/content-from-docs.mjs <chapter folder> [--out <dir>] [--base <item.json> | --no-base] [--root <dir>]
 *
 *   --out <dir>    write the item there in the repo's layout (item.json, one Markdown file per section and language,
 *                  images/); without it the item is printed as one JSON document, every text inline
 *   --base <file>  take the fields a writer does not write (placement, tags, course, difficulty, prerequisites, next,
 *                  tier, hands-on tasks, version) from this item; by default from the lesson now at
 *                  <root>/<stage>/<chapter>/lesson/item.json, when there is one
 *   --no-base      take them from the curriculum's defaults (a new chapter): no placement, version 1
 *   --root <dir>   the launch content (default content/launch)
 *
 * The folder holds `lesson.md` and `quiz.md` (and `images/`), and may hold the Hinglish edition as `lesson.hg.md` and
 * `quiz.hg.md`: the same file with the same sections, programs, slides and pictures, its words in Hinglish; it becomes
 * `translations["hi-Latn"]`. What becomes what (CONTENT-FORMAT §7a):
 *
 * - front matter `slug`, `title`, `stage`, `chapter`, `outcomes` (each "can ..."), and optionally `author` and the
 *   search fields `seo_title`, `seo_description`, `seo_keywords` (the brief's SEO block, English only);
 * - `## [kind] Heading`: a section; its text up to the next one is the body (`###` inside stays);
 * - ` ```cpp run ` / ` ```java run ` blocks, then ` ```input ` and ` ```output `: the section's `code`, in the order
 *   written, each captioned by the `###` heading above it and its language; out of the body; at most 6 a section;
 * - `> [!STEPS]`, a sentence and a slides table: the section's `visual`, a `dry-run` frames@1 doc (the sentence is its
 *   alt; parseSlidesTable in scripts/content-briefs.mjs reads the table); out of the body; one a section;
 * - `> [!STEPS]` with a numbered list: step cards, kept in the body as they are;
 * - `![alt](images/x.webp "caption")` alone in its paragraph: a `media` entry (key `x`) and `[[img:x]]` in its place;
 * - `**Q:**` / `**A:**` paragraphs (the colon needed) in the `interview` section: its `qa`, out of the body; in another
 *   section such a paragraph stays as text (with a warning);
 * - `**Card front:**` / `**Card back:**` (in `summary`): the `revision_card`, out of the body;
 * - quiz.md `## 1. stem`, 4 options `- [ ]` / `- [x]`, `**Why:** ...`: the `quiz`;
 * - `<!-- keep visual -->` in a section: it keeps the visual the lesson shows there now (a table, a dry run with its
 *   marks), as it is; a slides table that walks the same steps with the same values as a dry run the lesson has keeps
 *   that dry run's marks, pointers and check (the writer's words go in). A visual with more than a slides table can
 *   show that neither keeps is a fault ("it would be lost"), unless the section has a new walk or a Markdown table;
 * - `<!-- ... -->` outside code: removed;
 * - Windows line ends ("\r\n", a Word or Docs export) are read as "\n".
 *
 * A picture is checked by its bytes: PNG, JPEG or WebP (never SVG), at most 2 MB, at least 1600 px wide (WRITER-GUIDE
 * §8). The gates (scripts/content-validate.mjs, scripts/content-intake.mjs) check the rest. Exit code 0 when the
 * folder converts, 1 when it has a fault (each named with its file and line), 2 on a usage error.
 */
import { copyFileSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { basename, dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { chapters, parseSlidesTable, readIfThere, slidesTable } from "./content-briefs.mjs";

const ROOT = fileURLToPath(new URL("..", import.meta.url));
const LAUNCH = join(ROOT, "content", "launch");
const CURRICULUM = join(ROOT, "docs", "content", "curriculum", "dsa-cp.json");
export const LESSON_SCHEMA = "parikshaa.content/lesson@1";
export const FRAMES_SCHEMA = "parikshaa.visual/frames@1";
/** The section kinds a lesson has (lesson.schema.json). */
export const KINDS = Object.freeze(["why", "concept", "example", "misconception", "interview", "summary", "note"]);
/** At most this many code blocks a section (lesson.schema.json: 3 programs in C++ and Java). */
export const CODE_PER_SECTION = 6;
/** A picture's limits (WRITER-GUIDE §8). */
export const PICTURE_MAX_BYTES = 2 * 1024 * 1024;
export const PICTURE_MIN_WIDTH = 1600;
/** The words a minute a learner reads, for `est_minutes`. */
const WORDS_A_MINUTE = 170;
/** A `run` block's language as the runner names it, and as a caption says it. */
const RUN_LANGS = Object.freeze({ cpp: "cpp", "c++": "cpp", java: "java", python: "python", py: "python", c: "c", javascript: "javascript", js: "javascript" });
const LANG_NAMES = Object.freeze({ cpp: "C++", java: "Java", python: "Python", c: "C", javascript: "JavaScript" });
/** A layer's label when the slides table names none (the S0-S5 lessons' own). */
const LAYER_LABELS = Object.freeze({ vars: "variables", array: "array", stack: "stack", queue: "queue", grid: "grid", output: "output" });
const DEFAULT_ORIGINALITY = "Written for Parikshaa by our writers: our own text, examples, programs, pictures and quick check; nothing copied from another site, book or course.";

/** A fault in a writer's folder: the file and line it is on, in words a writer can act on. */
export class DocsError extends Error {}

// ---------------------------------------------------------------------------------------------------------------
// Front matter: the few YAML forms the writer kit uses.

const unquote = (v) => {
  const t = v.trim();
  if (t.startsWith('"') && t.endsWith('"') && t.length >= 2) {
    try {
      return JSON.parse(t);
    } catch {
      return t.slice(1, -1);
    }
  }
  if (t.startsWith("'") && t.endsWith("'") && t.length >= 2) return t.slice(1, -1).replace(/''/g, "'");
  return t;
};
/** `[a, "b, c"]` as its items: commas inside quotes stay. */
const inlineList = (v) => {
  const inner = v.trim().slice(1, -1);
  const out = [];
  let cur = "";
  let quote = null;
  for (const c of inner) {
    if (quote !== null) {
      cur += c;
      if (c === quote) quote = null;
    } else if (c === '"' || c === "'") {
      quote = c;
      cur += c;
    } else if (c === ",") {
      out.push(cur);
      cur = "";
    } else cur += c;
  }
  if (cur.trim() !== "") out.push(cur);
  return out.map(unquote).filter((x) => x !== "");
};

/** Text with a byte-order mark gone and Windows ("\r\n") or old Mac ("\r") line ends as "\n". */
export const toLf = (text) => text.replace(/^\ufeff/, "").replace(/\r\n?/g, "\n");

/**
 * A Markdown file's front matter (`---` lines at its top) and the rest. Keys with a scalar (`key: value`, quoted or
 * not), an inline list (`key: [a, b]`) or a list on the lines below (`  - item`). `bodyLine` is the 1-based line the
 * rest starts on.
 * @returns {{ data: Record<string, string | string[]>, body: string, bodyLine: number }}
 */
export function frontMatter(md, file = "lesson.md") {
  // Windows line ends (a Word or Docs export) read as plain ones: the repo always gets "\n".
  const lines = toLf(md).split("\n");
  if (lines[0]?.trim() !== "---") return { data: {}, body: lines.join("\n"), bodyLine: 1 };
  const end = lines.findIndex((l, i) => i > 0 && l.trim() === "---");
  if (end === -1) throw new DocsError(`${file}: the front matter that opens on line 1 has no closing "---" line`);
  const data = {};
  let list = null;
  for (let i = 1; i < end; i++) {
    const line = lines[i];
    if (line.trim() === "" || line.trim().startsWith("#")) continue;
    const item = /^\s+-\s+(.*)$/.exec(line) ?? /^-\s+(.*)$/.exec(line);
    if (item !== null && list !== null) {
      data[list].push(unquote(item[1]));
      continue;
    }
    const pair = /^([A-Za-z_][A-Za-z0-9_-]*):\s*(.*)$/.exec(line);
    if (pair === null) throw new DocsError(`${file} line ${i + 1}: "${line.trim()}" is not "key: value" (front matter)`);
    const [, key, value] = pair;
    if (value.trim() === "") {
      data[key] = [];
      list = key;
    } else {
      data[key] = value.trim().startsWith("[") && value.trim().endsWith("]") ? inlineList(value) : unquote(value);
      list = null;
    }
  }
  return { data, body: lines.slice(end + 1).join("\n"), bodyLine: end + 2 };
}

// ---------------------------------------------------------------------------------------------------------------
// Blocks: fenced code, quotes and paragraphs, with their lines.

const FENCE_OPEN = /^ {0,3}(`{3,}|~{3,})(.*)$/;

/**
 * The text without its `<!-- ... -->` comments outside code: each line keeps its place (a line a comment filled
 * becomes empty), so line numbers stay true.
 */
export function withoutComments(text) {
  const lines = text.split("\n");
  let fence = null;
  let comment = false;
  return lines
    .map((line) => {
      if (!comment) {
        if (fence !== null) {
          if (new RegExp(`^ {0,3}${fence[0] === "`" ? "`" : "~"}{${fence.length},}\\s*$`).test(line)) fence = null;
          return line;
        }
        const open = FENCE_OPEN.exec(line);
        if (open !== null && !(open[1][0] === "`" && open[2].includes("`"))) {
          fence = open[1];
          return line;
        }
      }
      let out = "";
      let rest = line;
      for (;;) {
        if (comment) {
          const end = rest.indexOf("-->");
          if (end === -1) return out;
          comment = false;
          rest = rest.slice(end + 3);
        } else {
          const start = rest.indexOf("<!--");
          if (start === -1) return out + rest;
          out += rest.slice(0, start);
          comment = true;
          rest = rest.slice(start + 4);
        }
      }
    })
    .map((l, i) => (l !== lines[i] && l.trim() === "" ? "" : l))
    .join("\n");
}

/**
 * A section's lines as blocks: `fence` (with its info string and its content), `quote` (a run of `>` lines) and `para`
 * (a run of other lines), each with the file line it starts on. Blank lines part them.
 */
function toBlocks(lines, firstLine, file) {
  const out = [];
  let i = 0;
  while (i < lines.length) {
    const line = lines[i];
    const at = firstLine + i;
    if (line.trim() === "") {
      i++;
      continue;
    }
    const open = FENCE_OPEN.exec(line);
    if (open !== null && !(open[1][0] === "`" && open[2].includes("`"))) {
      const close = new RegExp(`^ {0,3}${open[1][0] === "`" ? "`" : "~"}{${open[1].length},}\\s*$`);
      let j = i + 1;
      while (j < lines.length && !close.test(lines[j])) j++;
      if (j === lines.length) throw new DocsError(`${file} line ${at}: the code block that opens here is never closed (a line of ${open[1]})`);
      const [lang = "", ...rest] = open[2].trim().split(/\s+/);
      out.push({ type: "fence", at, lang: lang.toLowerCase(), info: rest.join(" "), content: lines.slice(i + 1, j).join("\n"), raw: lines.slice(i, j + 1).join("\n") });
      i = j + 1;
      continue;
    }
    if (/^ {0,3}>/.test(line)) {
      let j = i;
      while (j < lines.length && /^ {0,3}>/.test(lines[j])) j++;
      out.push({ type: "quote", at, lines: lines.slice(i, j), raw: lines.slice(i, j).join("\n") });
      i = j;
      continue;
    }
    let j = i;
    while (j < lines.length && lines[j].trim() !== "" && !/^ {0,3}>/.test(lines[j])) {
      const o = FENCE_OPEN.exec(lines[j]);
      if (o !== null && !(o[1][0] === "`" && o[2].includes("`"))) break;
      j++;
    }
    out.push({ type: "para", at, lines: lines.slice(i, j), raw: lines.slice(i, j).join("\n") });
    i = j;
  }
  return out;
}

const IMAGE = /^!\[([^\]]*)\]\(\s*(\S+?)(?:\s+"([^"]*)")?\s*\)$/;
const INLINE_IMAGE = /!\[[^\]]*\]\([^)]*\)/;
/** A picture's key from its file name: `images/Number Line.webp` → `number-line`. */
export const pictureKey = (path) =>
  basename(path)
    .replace(/\.[A-Za-z0-9]+$/, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 40)
    .replace(/-+$/, "");
const withNewline = (s) => (s === "" || s.endsWith("\n") ? s : `${s}\n`);
/** `**Label:**` or `**Label**:` at a paragraph's start: the colon is needed (`**Q** is the rectangle` is text). */
const LABELLED = (label) => new RegExp(`^\\*\\*${label}(?::\\*\\*|\\*\\*:)\\s*`, "i");
const Q = LABELLED("Q");
const A = LABELLED("A");
const FRONT = LABELLED("Card front");
const BACK = LABELLED("Card back");

/**
 * One section's text read into its parts.
 * @returns {{ body: string, code: object[], slides: object | null, pictures: { key: string, file: string, alt: string, caption?: string }[], qa: { q: string, a: string }[], card: { front?: string, back?: string }, warnings: string[] }}
 */
function readSection(section, file) {
  const blocks = toBlocks(section.lines, section.line + 1, file);
  const kept = [];
  const code = [];
  const pictures = [];
  const qa = [];
  const card = {};
  const warnings = [];
  let slides = null;
  let heading = section.heading;
  let pending = [];
  let input = null;
  const where = (b) => `${file} line ${b.at}`;
  for (const b of blocks) {
    if (b.type === "para") {
      for (const l of b.lines) {
        const h = /^ {0,3}#{3,6}\s+(.+?)\s*#*\s*$/.exec(l);
        if (h !== null) heading = h[1].trim();
      }
      const text = b.raw.trim();
      const image = IMAGE.exec(text);
      if (image !== null) {
        const [, alt, path, caption] = image;
        if (!/^images\/[^/]+$/.test(path)) throw new DocsError(`${where(b)}: the picture "${path}" is not in images/ (write images/<file>)`);
        const key = pictureKey(path);
        if (key === "") throw new DocsError(`${where(b)}: the picture "${path}" needs a file name with letters or digits`);
        const same = pictures.find((p) => p.key === key);
        if (same !== undefined && same.file !== path) throw new DocsError(`${where(b)}: two pictures, ${same.file} and ${path}, have the same name; give each its own`);
        if (same === undefined) pictures.push({ key, file: path, alt: alt.trim(), ...(caption === undefined || caption.trim() === "" ? {} : { caption: caption.trim() }) });
        kept.push(`[[img:${key}]]`);
        continue;
      }
      if (INLINE_IMAGE.test(text)) throw new DocsError(`${where(b)}: put the picture alone in its paragraph: ![alt](images/file.webp "caption")`);
      if ((Q.test(text) || A.test(text)) && section.kind !== "interview") {
        // Questions and answers are the [interview] section's; elsewhere the paragraph is text, as written.
        warnings.push(`${where(b)}: a **${Q.test(text) ? "Q" : "A"}:** paragraph outside the [interview] section stays as text; an interview question goes in [interview]`);
        kept.push(b.raw);
        continue;
      }
      if (Q.test(text)) {
        qa.push({ q: text.replace(Q, "").trim(), a: "" });
        continue;
      }
      if (A.test(text)) {
        const last = qa[qa.length - 1];
        if (last === undefined || last.a !== "") throw new DocsError(`${where(b)}: an **A:** with no **Q:** before it`);
        last.a = text.replace(A, "").trim();
        continue;
      }
      if (FRONT.test(text)) {
        card.front = text.replace(FRONT, "").trim();
        continue;
      }
      if (BACK.test(text)) {
        card.back = text.replace(BACK, "").trim();
        continue;
      }
      kept.push(b.raw);
      continue;
    }
    if (b.type === "quote") {
      const first = b.lines.find((l) => l.replace(/^ {0,3}>\s?/, "").trim() !== "");
      const isSteps = first !== undefined && /^\[!STEPS\]\s*$/i.test(first.replace(/^ {0,3}>\s?/, "").trim());
      if (isSteps && b.lines.some((l) => /^ {0,3}>\s*\|/.test(l))) {
        if (slides !== null) throw new DocsError(`${where(b)}: a second slides table in this section; one a section (put the second walk in another section)`);
        let parsed;
        try {
          parsed = parseSlidesTable(b.lines.join("\n"));
        } catch (e) {
          throw new DocsError(`${where(b)}: the slides table: ${e.message}`);
        }
        if (parsed.frames.length < 2) throw new DocsError(`${where(b)}: the slides table has ${parsed.frames.length} step; a walk has 5 to 12`);
        if (parsed.frames.length < 5 || parsed.frames.length > 12) warnings.push(`${where(b)}: the slides table has ${parsed.frames.length} steps; the guide asks for 5 to 12`);
        slides = { ...parsed, at: b.at };
        continue;
      }
      kept.push(b.raw);
      continue;
    }
    // A fenced block.
    const run = b.info === "run" ? RUN_LANGS[b.lang] : undefined;
    if (b.info === "run" && run === undefined) throw new DocsError(`${where(b)}: "${b.lang} run": a program runs in C++, Java, Python, C or JavaScript`);
    if (run !== undefined) {
      if (b.content.trim() === "") throw new DocsError(`${where(b)}: an empty program`);
      pending.push({ lang: run, src: withNewline(b.content), caption: `${heading}, ${LANG_NAMES[run]}`, at: b.at });
      continue;
    }
    if (b.lang === "input" && b.info === "") {
      if (pending.length === 0) throw new DocsError(`${where(b)}: an \`\`\`input block with no \`run\` program before it`);
      input = withNewline(b.content);
      continue;
    }
    if (b.lang === "output" && b.info === "") {
      if (pending.length === 0) throw new DocsError(`${where(b)}: an \`\`\`output block with no \`run\` program before it`);
      const langs = pending.map((p) => p.lang);
      if (langs.includes("cpp") !== langs.includes("java")) warnings.push(`${where(b)}: the example has ${langs.includes("cpp") ? "C++ but no Java" : "Java but no C++"}; the guide asks for both`);
      for (const p of pending) code.push({ lang: p.lang, src: p.src, runnable: true, ...(input === null ? {} : { stdin: input }), expected_output: withNewline(b.content), caption: p.caption });
      pending = [];
      input = null;
      continue;
    }
    kept.push(b.raw);
  }
  if (pending.length > 0) throw new DocsError(`${file} line ${pending[0].at}: the program here has no \`\`\`output block after it (what it prints)`);
  if (code.length > CODE_PER_SECTION) throw new DocsError(`${file} line ${section.line}: the section "${section.heading}" has ${code.length} code blocks; at most ${CODE_PER_SECTION} (3 programs in C++ and Java): put the next example in another [example] section`);
  for (const x of qa) if (x.a === "") throw new DocsError(`${file}: the question "${x.q}" has no **A:** after it`);
  return { body: kept.join("\n\n").trim(), code, slides, pictures, qa, card, warnings };
}

/** The comment that keeps a section's visual as the lesson shows it now (CONTENT-FORMAT §7a). */
export const KEEP_VISUAL = /<!--\s*keep visual\s*-->/i;

/**
 * A lesson.md read into its front matter and sections (`withoutComments` first). Each section: kind, heading, line
 * and its parts (readSection).
 */
export function parseLesson(md, file = "lesson.md") {
  const fm = frontMatter(md, file);
  const written = fm.body.split("\n");
  const lines = withoutComments(fm.body).split("\n");
  const sections = [];
  let fence = null;
  for (const [i, line] of lines.entries()) {
    const at = fm.bodyLine + i;
    // `<!-- keep visual -->` (a comment, so gone from the text): the section keeps the visual the lesson shows now.
    if (line !== written[i] && KEEP_VISUAL.test(written[i])) {
      if (sections.length === 0) throw new DocsError(`${file} line ${at}: <!-- keep visual --> before the first "## [kind] Heading"; put it in the section whose visual it keeps`);
      sections[sections.length - 1].keepVisual = true;
    }
    if (fence !== null) {
      sections[sections.length - 1]?.lines.push(line);
      if (fence.test(line)) fence = null;
      continue;
    }
    const open = FENCE_OPEN.exec(line);
    if (open !== null && !(open[1][0] === "`" && open[2].includes("`"))) fence = new RegExp(`^ {0,3}${open[1][0] === "`" ? "`" : "~"}{${open[1].length},}\\s*$`);
    const head = /^##\s+\[([^\]]*)\]\s*(.*?)\s*#*\s*$/.exec(line);
    if (fence === null && head !== null) {
      const kind = head[1].trim().toLowerCase();
      if (!KINDS.includes(kind)) throw new DocsError(`${file} line ${at}: [${head[1]}] is not a kind of section; the kinds are ${KINDS.join(", ")}`);
      if (head[2] === "") throw new DocsError(`${file} line ${at}: the section needs a heading after [${kind}]`);
      sections.push({ kind, heading: head[2], line: at, lines: [] });
      continue;
    }
    if (fence === null && /^##\s/.test(line)) throw new DocsError(`${file} line ${at}: "${line.trim()}": a section starts "## [kind] Heading"`);
    if (sections.length === 0) {
      if (line.trim() !== "") throw new DocsError(`${file} line ${at}: text before the first "## [kind] Heading"`);
      continue;
    }
    sections[sections.length - 1].lines.push(line);
  }
  if (sections.length === 0) throw new DocsError(`${file}: no section; each starts "## [kind] Heading"`);
  return { front: fm.data, sections: sections.map((s) => ({ kind: s.kind, heading: s.heading, line: s.line, keepVisual: s.keepVisual === true, ...readSection(s, file) })) };
}

/**
 * A quiz.md read into its questions: `## N. stem` (and any lines under it before the options), 2-6 options
 * `- [ ]` / `- [x]` with exactly one `[x]`, then `**Why:** explanation`.
 * @returns {{ quiz: { stem: string, options: string[], correct: number, explanation: string }[], warnings: string[] }}
 */
export function parseQuiz(md, file = "quiz.md") {
  const lines = withoutComments(frontMatter(md, file).body).split("\n");
  const questions = [];
  let fence = null;
  for (const [i, line] of lines.entries()) {
    const at = i + 1;
    if (fence === null) {
      const open = FENCE_OPEN.exec(line);
      if (open !== null && !(open[1][0] === "`" && open[2].includes("`"))) fence = new RegExp(`^ {0,3}${open[1][0] === "`" ? "`" : "~"}{${open[1].length},}\\s*$`);
      else {
        const head = /^##\s+(\d+)[.)]\s+(.+?)\s*$/.exec(line);
        if (head !== null) {
          questions.push({ n: Number(head[1]), stem: head[2], at, lines: [] });
          continue;
        }
        if (/^##?\s/.test(line)) throw new DocsError(`${file} line ${at}: "${line.trim()}": a question starts "## 1. The question"`);
        if (questions.length === 0) {
          if (line.trim() !== "") throw new DocsError(`${file} line ${at}: text before the first "## 1. ..." question`);
          continue;
        }
      }
    } else if (fence.test(line)) fence = null;
    questions[questions.length - 1]?.lines.push({ line, at, code: fence !== null || FENCE_OPEN.test(line) });
  }
  const warnings = [];
  const quiz = questions.map((q, n) => {
    const where = `${file} question ${n + 1} (line ${q.at})`;
    if (q.n !== n + 1) warnings.push(`${where}: numbered ${q.n}; the questions go 1, 2, 3 ...`);
    const stem = [];
    const options = [];
    let correct = -1;
    const why = [];
    let part = "stem";
    for (const { line, code } of q.lines) {
      const option = code ? null : /^\s*[-*]\s+\[( |x|X)\]\s+(.*?)\s*$/.exec(line);
      if (option !== null && part !== "why") {
        part = "options";
        if (option[1] !== " ") {
          if (correct !== -1) throw new DocsError(`${where}: two options are marked [x]; mark exactly one`);
          correct = options.length;
        }
        options.push(option[2]);
        continue;
      }
      if (!code && LABELLED("Why").test(line.trim())) {
        part = "why";
        why.push(line.trim().replace(LABELLED("Why"), ""));
        continue;
      }
      if (part === "options" && line.trim() !== "") throw new DocsError(`${where}: "${line.trim()}" comes after the options; the "why" starts **Why:**`);
      (part === "why" ? why : stem).push(line);
    }
    if (options.length < 2 || options.length > 6) throw new DocsError(`${where}: ${options.length} options; a question has 4 (2 to 6), each "- [ ] ..."`);
    if (options.length !== 4) warnings.push(`${where}: ${options.length} options; the guide asks for 4`);
    if (correct === -1) throw new DocsError(`${where}: no option is marked [x]; mark the right one`);
    if (new Set(options).size !== options.length) throw new DocsError(`${where}: two options are the same`);
    const explanation = why.join("\n").trim();
    if (explanation === "") throw new DocsError(`${where}: no **Why:** after the options`);
    const extra = stem.join("\n").trim();
    return { stem: extra === "" ? q.stem : `${q.stem}\n\n${extra}`, options, correct, explanation };
  });
  if (quiz.length === 0) throw new DocsError(`${file}: no question; each starts "## 1. The question"`);
  return { quiz, warnings };
}

// ---------------------------------------------------------------------------------------------------------------
// Pictures: checked by their bytes.

/**
 * A picture's format and size from its first bytes: PNG, JPEG or WebP; null for anything else (SVG, GIF, HTML ...).
 * @returns {{ format: "png" | "jpeg" | "webp", width: number | null, height: number | null } | null}
 */
export function pictureInfo(bytes) {
  const b = bytes;
  if (b.length >= 24 && b[0] === 0x89 && b[1] === 0x50 && b[2] === 0x4e && b[3] === 0x47 && b[4] === 0x0d && b[5] === 0x0a && b[6] === 0x1a && b[7] === 0x0a) {
    const ihdr = b[12] === 0x49 && b[13] === 0x48 && b[14] === 0x44 && b[15] === 0x52;
    const u32 = (i) => ((b[i] << 24) | (b[i + 1] << 16) | (b[i + 2] << 8) | b[i + 3]) >>> 0;
    return { format: "png", width: ihdr ? u32(16) : null, height: ihdr ? u32(20) : null };
  }
  if (b.length >= 4 && b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff) {
    let i = 2;
    while (i + 9 < b.length) {
      if (b[i] !== 0xff) return { format: "jpeg", width: null, height: null };
      const marker = b[i + 1];
      if (marker === 0xff) {
        i++;
        continue;
      }
      const length = (b[i + 2] << 8) | b[i + 3];
      if (marker >= 0xc0 && marker <= 0xcf && marker !== 0xc4 && marker !== 0xc8 && marker !== 0xcc) return { format: "jpeg", height: (b[i + 5] << 8) | b[i + 6], width: (b[i + 7] << 8) | b[i + 8] };
      i += 2 + length;
    }
    return { format: "jpeg", width: null, height: null };
  }
  const ascii = (i, n) => String.fromCharCode(...b.subarray(i, i + n));
  if (b.length >= 30 && ascii(0, 4) === "RIFF" && ascii(8, 4) === "WEBP") {
    const chunk = ascii(12, 4);
    if (chunk === "VP8 ") return { format: "webp", width: (b[26] | (b[27] << 8)) & 0x3fff, height: (b[28] | (b[29] << 8)) & 0x3fff };
    if (chunk === "VP8L") {
      const bits = b[21] | (b[22] << 8) | (b[23] << 16) | (b[24] << 24);
      return { format: "webp", width: (bits & 0x3fff) + 1, height: ((bits >>> 14) & 0x3fff) + 1 };
    }
    if (chunk === "VP8X") return { format: "webp", width: (b[24] | (b[25] << 8) | (b[26] << 16)) + 1, height: (b[27] | (b[28] << 8) | (b[29] << 16)) + 1 };
    return { format: "webp", width: null, height: null };
  }
  return null;
}

/** What is wrong with a picture's bytes for a lesson (WRITER-GUIDE §8), or [] when nothing is. */
export function pictureProblems(bytes, name) {
  const info = pictureInfo(bytes);
  if (info === null) return [`${name} is not a PNG, JPEG or WebP picture (SVG, GIF and other files are not taken)`];
  const out = [];
  if (bytes.length > PICTURE_MAX_BYTES) out.push(`${name} is ${(bytes.length / 1024 / 1024).toFixed(1)} MB; a picture is at most 2 MB`);
  if (info.width !== null && info.width < PICTURE_MIN_WIDTH) out.push(`${name} is ${info.width} px wide; a picture is at least ${PICTURE_MIN_WIDTH} px wide`);
  if (info.width === null) out.push(`${name}: its width cannot be read from the file`);
  return out;
}

// ---------------------------------------------------------------------------------------------------------------
// The item.

const words = (md) =>
  md
    .replace(/```[\s\S]*?```/g, " ")
    .split(/\s+/)
    .filter((w) => /[A-Za-z0-9]/.test(w)).length;
/** "make a table" → "can make a table"; one that starts "can" stays. */
export const asOutcome = (o) => (/^can\s/i.test(o.trim()) ? o.trim() : `can ${o.trim().charAt(0).toLowerCase()}${o.trim().slice(1)}`);
/** A value with its `$file` parts read in (a carried field, when the item is written somewhere else). */
function inlined(value, dir) {
  if (Array.isArray(value)) return value.map((v) => inlined(v, dir));
  if (value !== null && typeof value === "object") {
    if (typeof value.$file === "string" && Object.keys(value).length === 1) return readFileSync(resolve(dir, value.$file), "utf8");
    return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, inlined(v, dir)]));
  }
  return value;
}
/** The id of the slides of a lesson's n-th section. */
const slidesId = (n) => `s${String(n).padStart(2, "0")}-slides`;
/** A slides table as the section's frames@1 visual. */
function slidesVisual(slides, n) {
  return {
    id: slidesId(n),
    kind: "dry-run",
    alt: slides.alt,
    data: {
      schema: FRAMES_SCHEMA,
      layers: slides.layers.map((l) => ({ id: l.id, layer: l.layer, label: l.label ?? LAYER_LABELS[l.layer] })),
      frames: slides.frames,
    },
  };
}
const asList = (v) => (Array.isArray(v) ? v : typeof v === "string" && v !== "" ? [v] : []);

/** The lesson now in the launch content for a chapter, or null. */
export function launchLesson(stage, chapter, root = LAUNCH) {
  if (typeof stage !== "string" || typeof chapter !== "string") return null;
  const file = join(root, stage, chapter, "lesson", "item.json");
  const json = readIfThere(file);
  return json === null ? null : { item: JSON.parse(json), file };
}

/**
 * A writer's chapter folder as a lesson@1 item, every text inline.
 * @param {string} dir the folder (lesson.md, quiz.md, images/, maybe lesson.hg.md and quiz.hg.md)
 * @param {{ base?: { item: object, file: string } | null, root?: string, curriculum?: object }} options `base`: the
 *   item to take the writer-less fields from (undefined: the launch lesson of the chapter, when there is one)
 * @returns {{ item: object, pictures: { key: string, path: string }[], warnings: string[], base: string | null }}
 */
export function convert(dir, options = {}) {
  const read = (name) => readIfThere(join(dir, name));
  const lessonMd = read("lesson.md");
  if (lessonMd === null) throw new DocsError(`${dir}: no lesson.md in the folder`);
  const quizMd = read("quiz.md");
  if (quizMd === null) throw new DocsError(`${dir}: no quiz.md in the folder`);
  const en = parseLesson(lessonMd, "lesson.md");
  const quiz = parseQuiz(quizMd, "quiz.md");
  const warnings = [...en.sections.flatMap((s) => s.warnings), ...quiz.warnings];
  const fm = en.front;
  for (const key of ["slug", "title", "stage", "chapter"]) if (typeof fm[key] !== "string" || fm[key] === "") throw new DocsError(`lesson.md: the front matter needs "${key}"`);
  if (fm.slug !== fm.chapter) throw new DocsError(`lesson.md: slug "${fm.slug}" and chapter "${fm.chapter}" differ; a chapter's lesson has the chapter's slug`);
  const outcomes = asList(fm.outcomes);
  if (outcomes.length < 2 || outcomes.length > 6) throw new DocsError(`lesson.md: ${outcomes.length} outcomes in the front matter; 2 to 6`);
  const base = options.base === undefined ? launchLesson(fm.stage, fm.chapter, options.root ?? LAUNCH) : options.base;
  if (base !== null && base.item.slug !== fm.slug) throw new DocsError(`lesson.md: slug "${fm.slug}", but the lesson it replaces is "${base.item.slug}"`);

  // Pictures: each file once, checked by its bytes.
  const pictures = [];
  const media = [];
  for (const s of en.sections) {
    for (const p of s.pictures) {
      if (media.some((m) => m.key === p.key)) {
        if (media.find((m) => m.key === p.key).file !== p.file) throw new DocsError(`lesson.md: two pictures have the key ${p.key}; give each file its own name`);
        continue;
      }
      let bytes;
      try {
        bytes = readFileSync(join(dir, p.file));
      } catch {
        throw new DocsError(`lesson.md: the picture ${p.file} is not in the folder`);
      }
      const problems = pictureProblems(bytes, p.file);
      if (problems.length > 0) throw new DocsError(`lesson.md: ${problems.join("; ")}`);
      pictures.push({ key: p.key, path: join(dir, p.file), file: p.file });
      media.push({ key: p.key, file: p.file, alt: p.alt, ...(p.caption === undefined ? {} : { caption: p.caption }) });
    }
  }
  let imagesOnDisk = [];
  try {
    imagesOnDisk = readdirSync(join(dir, "images"));
  } catch {
    // No images folder: the lesson then has no pictures, which the gates name.
  }
  for (const f of imagesOnDisk) if (!media.some((m) => m.file === `images/${f}`)) warnings.push(`images/${f} is in the folder but the lesson does not show it`);

  const sections = en.sections.map((s, i) => {
    if (s.body === "") throw new DocsError(`lesson.md line ${s.line}: the section "${s.heading}" has no text of its own${s.kind === "interview" ? ": write a line before the first **Q:**" : ""}`);
    if ((s.card.front !== undefined || s.card.back !== undefined) && s.kind !== "summary") throw new DocsError(`lesson.md line ${s.line}: the card front and back go at the end of the [summary] section`);
    return {
      kind: s.kind,
      heading: s.heading,
      body: s.body,
      ...(s.code.length > 0 ? { code: s.code } : {}),
      ...(s.slides !== null ? { visual: slidesVisual(s.slides, i + 1) } : {}),
      ...(s.qa.length > 0 ? { qa: s.qa } : {}),
    };
  });
  const summary = en.sections.find((s) => s.kind === "summary");
  if (summary?.card.front === undefined || summary?.card.back === undefined) throw new DocsError("lesson.md: the [summary] section ends with **Card front:** and **Card back:**");
  const total = words(sections.map((s) => [s.body, ...(s.qa ?? []).flatMap((x) => [x.q, x.a])].join("\n\n")).join("\n\n"));

  const b = base?.item;
  const bdir = base === null ? null : dirname(base.file);
  const carried = (key) => (b?.[key] === undefined ? {} : { [key]: inlined(b[key], bdir) });
  const curriculum = options.curriculum ?? (() => {
    const json = readIfThere(CURRICULUM);
    return json === null ? null : JSON.parse(json);
  })();
  const entry = curriculum === null ? undefined : chapters(curriculum).find((e) => e.chapter.slug === fm.chapter);
  if (base === null && entry === undefined) warnings.push(`the chapter "${fm.chapter}" is not in the curriculum: no placement`);
  const seo = {};
  if (fm.seo_title !== undefined || fm.seo_description !== undefined || fm.seo_keywords !== undefined) {
    seo.seo = { title: String(fm.seo_title ?? ""), description: String(fm.seo_description ?? ""), keywords: asList(fm.seo_keywords) };
  }
  const item = {
    schema: LESSON_SCHEMA,
    slug: fm.slug,
    version: b?.version ?? 1,
    title: fm.title,
    tier: b?.tier ?? "public",
    text_language: "en",
    course: b?.course ?? "dsa",
    difficulty: b?.difficulty ?? "easy",
    tags: b?.tags ?? { topics: [fm.chapter.slice(0, 41).replace(/-+$/, "")], extra: [fm.stage.toLowerCase()] },
    authoring: {
      author: typeof fm.author === "string" && fm.author.length >= 2 ? fm.author : "Parikshaa writers",
      generated_with: "human",
      originality: DEFAULT_ORIGINALITY,
      review: { state: "draft" },
    },
    ...(b?.placement !== undefined ? { placement: b.placement } : {}),
    est_minutes: Math.min(120, Math.max(3, Math.ceil(total / WORDS_A_MINUTE))),
    ...(b !== undefined ? carried("prerequisites") : entry?.chapter.prereqs !== undefined ? { prerequisites: entry.chapter.prereqs } : {}),
    outcomes: outcomes.map(asOutcome),
    sections,
    quiz: quiz.quiz,
    ...carried("hands_on"),
    revision_card: { front: summary.card.front, back: summary.card.back },
    ...carried("next"),
    ...carried("video_url"),
    ...carried("glossary"),
    ...(media.length > 0 ? { media } : {}),
    ...seo,
  };

  // The Hinglish edition: the same lesson, its words in Hinglish.
  const hgLesson = read("lesson.hg.md");
  const hgQuiz = read("quiz.hg.md");
  const kept = b?.translations?.["hi-Latn"];
  const keptParts = kept === undefined ? {} : Object.fromEntries(["hands_on", "glossary"].filter((k) => kept[k] !== undefined).map((k) => [k, inlined(kept[k], bdir)]));
  if ((hgLesson === null) !== (hgQuiz === null)) throw new DocsError(`${hgLesson === null ? "quiz.hg.md" : "lesson.hg.md"} without ${hgLesson === null ? "lesson.hg.md" : "quiz.hg.md"}: the Hinglish edition is both files`);
  if (hgLesson !== null) {
    item.translations = { "hi-Latn": { ...hinglish(item, parseLesson(hgLesson, "lesson.hg.md"), parseQuiz(hgQuiz, "quiz.hg.md"), warnings), ...keptParts } };
  } else if (Object.keys(keptParts).length > 0) item.translations = { "hi-Latn": keptParts };
  const lost = carryVisuals(item, en.sections, b === undefined ? null : inlined(b, bdir), warnings);
  return { item, pictures, warnings, lost, base: base?.file ?? null };
}

/** What a slides table shows of a dry run (its layers and each step's values, not the words): two walks the same here are one walk. */
function walkKey(visual) {
  let p;
  try {
    const table = slidesTable(visual);
    if (table === null) return null;
    p = parseSlidesTable(table);
  } catch {
    return null; // A dry run no slides table can show: no walk is the same as it.
  }
  return JSON.stringify({ layers: p.layers.map((l) => l.layer), frames: p.frames.map((f) => p.layers.map((l) => f.state[l.id] ?? null)) });
}
/** What the page shows of a visual that a slides table cannot (CONTENT-FORMAT §7a): [] when a table shows all of it. */
export function beyondTable(visual) {
  if (visual?.kind === "table") return ["a table"];
  const data = visual?.data;
  if (visual?.kind !== "dry-run" || data?.schema !== FRAMES_SCHEMA) return [`a ${visual?.kind ?? "visual"}`];
  const out = [];
  for (const l of data.layers ?? []) if (!Object.hasOwn(LAYER_LABELS, l.layer)) out.push(`a ${l.layer} layer`);
  const marks = { done: "cells marked done", muted: "pale cells", compare: "cells compared", pointers: "named pointers" };
  for (const f of data.frames ?? []) {
    for (const st of Object.values(f.state ?? {})) for (const [k, what] of Object.entries(marks)) if (st?.[k] !== undefined && (!Array.isArray(st[k]) || st[k].length > 0)) out.push(what);
  }
  if (data.check !== undefined) out.push("its check");
  return [...new Set(out)];
}

/**
 * The visuals of the lesson a writer's lesson replaces (`was`, every text inline), where the writer kit cannot write
 * them (a `table`, a dry run's marks, pointers and check): carried into `item`, or named as lost.
 *
 * - a section with `<!-- keep visual -->` keeps the visual of its section in `was` (the same heading, else the same
 *   place and kind), its Hinglish too;
 * - a slides table that walks the same steps with the same values as a dry run in `was` is that dry run: it keeps
 *   its marks, pointers, check and typed values, with the writer's sentence and "What happens";
 * - a visual of `was` with more than a table shows that is not carried: a warning when its section now has another
 *   walk (or, for a table, a Markdown table), else lost.
 * @returns {string[]} what would be lost, each in words a writer can act on (intake: G3)
 */
function carryVisuals(item, written, was, warnings) {
  const old = was?.sections ?? [];
  const oldHg = was?.translations?.["hi-Latn"]?.sections ?? [];
  const hg = item.translations?.["hi-Latn"]?.sections;
  const name = (h) => h.trim().toLowerCase();
  const carried = new Set();
  /** A carried visual's id: its own, but one named by its place (`s03-slides`) is named by its new place. */
  const idAt = (id, i) => (/^s\d{2}-slides$/.test(id) ? slidesId(i + 1) : id);
  /** The section of `was` that `item`'s section i stands in for, or -1. */
  const oldOf = (i) => {
    const s = item.sections[i];
    const byName = old.findIndex((o) => name(o.heading ?? "") === name(s.heading));
    if (byName !== -1) return byName;
    return old[i]?.kind === s.kind && !item.sections.some((x) => name(x.heading) === name(old[i].heading ?? "")) ? i : -1;
  };
  item.sections.forEach((s, i) => {
    const w = written[i];
    if (w.keepVisual) {
      if (s.visual !== undefined) throw new DocsError(`lesson.md line ${w.line}: the section "${s.heading}" has a slides table and <!-- keep visual -->; one or the other`);
      if (was === null) throw new DocsError(`lesson.md line ${w.line}: <!-- keep visual -->, but there is no lesson now to keep a visual from`);
      const k = oldOf(i);
      if (k === -1 || old[k].visual === undefined) throw new DocsError(`lesson.md line ${w.line}: <!-- keep visual -->, but the lesson now has no visual in a section "${s.heading}"${old[i]?.visual === undefined ? "" : ` (its section ${i + 1} is "${old[i].heading}")`}`);
      if (carried.has(k)) throw new DocsError(`lesson.md line ${w.line}: <!-- keep visual --> keeps the visual of "${old[k].heading}", which another section keeps already`);
      s.visual = { ...old[k].visual, id: idAt(old[k].visual.id, i) };
      if (hg?.[i] !== undefined && oldHg[k]?.visual !== undefined) hg[i].visual = { ...oldHg[k].visual, ...(oldHg[k].visual.id === undefined ? {} : { id: s.visual.id }) };
      carried.add(k);
      return;
    }
    if (s.visual?.kind !== "dry-run") return;
    const key = walkKey(s.visual);
    const same = key === null ? [] : old.flatMap((o, k) => (!carried.has(k) && o.visual?.kind === "dry-run" && walkKey(o.visual) === key ? [k] : []));
    if (same.length === 0) return;
    const k = same.includes(oldOf(i)) ? oldOf(i) : same[0];
    const kept = old[k].visual;
    s.visual = { ...kept, id: idAt(kept.id, i), alt: s.visual.alt, data: { ...kept.data, frames: kept.data.frames.map((f, n) => ({ ...f, caption: s.visual.data.frames[n].caption })) } };
    const h = hg?.[i]?.visual;
    if (h !== undefined) {
      const was = oldHg[k]?.visual;
      hg[i].visual = { ...(was?.id === undefined ? {} : { id: s.visual.id }), alt: h.alt, data: { ...(was?.data?.layers === undefined ? {} : { layers: was.data.layers }), frames: h.data.frames } };
    }
    carried.add(k);
  });
  const lost = [];
  old.forEach((o, k) => {
    if (o.visual === undefined || carried.has(k)) return;
    const beyond = beyondTable(o.visual);
    if (beyond.length === 0) return;
    const what = `the visual "${o.visual.id}" of the section "${o.heading}" shows ${beyond.join(", ")}`;
    const i = item.sections.findIndex((_, n) => oldOf(n) === k);
    const now = i === -1 ? undefined : item.sections[i];
    const markdownTable = now !== undefined && /^\s*\|.*\|\s*\n\s*\|[\s:|-]*-[\s:|-]*\|?\s*$/m.test(now.body);
    if (now?.visual !== undefined || (o.visual.kind === "table" && markdownTable)) {
      warnings.push(`${what}, which a slides table cannot; the section now has ${now.visual !== undefined ? "another walk, so that goes: mark it again in the editor" : "a Markdown table in its place"}`);
      return;
    }
    lost.push(`lesson.md: ${what} on the page now, which the writer kit cannot write: it would be lost. Put <!-- keep visual --> in ${i === -1 ? `a section headed "${o.heading}" (or the [${o.kind}] section ${k + 1})` : `the section "${now.heading}"`} to keep it as it is${o.visual.kind === "table" ? ", or write it as a Markdown table there" : ", or write its walk there as a slides table"}`);
  });
  return lost;
}

/** A value with every object's keys in order: two values the same but for key order read the same. */
const canonical = (v) => (Array.isArray(v) ? v.map(canonical) : v !== null && typeof v === "object" ? Object.fromEntries(Object.keys(v).sort().map((k) => [k, canonical(v[k])])) : v);
const same = (a, b) => JSON.stringify(canonical(a)) === JSON.stringify(canonical(b));

/** The Hinglish edition as the item's `translations["hi-Latn"]`, held to the English: the same parts, shared code and data. */
function hinglish(item, hg, hgQuiz, warnings) {
  warnings.push(...hg.sections.flatMap((s) => s.warnings), ...hgQuiz.warnings);
  const file = "lesson.hg.md";
  if (hg.sections.length !== item.sections.length) throw new DocsError(`${file}: ${hg.sections.length} sections, the English has ${item.sections.length}; the Hinglish has the same sections`);
  const media = [];
  const sections = hg.sections.map((h, i) => {
    const e = item.sections[i];
    const where = `${file} line ${h.line}`;
    if (h.kind !== e.kind) throw new DocsError(`${where}: [${h.kind}], the English section ${i + 1} is [${e.kind}]`);
    if (h.body === "") throw new DocsError(`${where}: the section "${h.heading}" has no text of its own`);
    const code = e.code ?? [];
    if (h.code.length !== code.length || h.code.some((c, k) => c.lang !== code[k].lang || c.src !== code[k].src || c.stdin !== code[k].stdin || c.expected_output !== code[k].expected_output)) {
      throw new DocsError(`${where}: the programs, their input or their output differ from the English section's; a program is the same in both editions (only the words around it change)`);
    }
    if ((h.slides === null) !== (e.visual === undefined)) throw new DocsError(`${where}: ${h.slides === null ? "no slides table, the English has one" : "a slides table the English section does not have"}`);
    if (h.qa.length !== (e.qa ?? []).length) throw new DocsError(`${where}: ${h.qa.length} **Q:** / **A:** pairs, the English has ${(e.qa ?? []).length}`);
    for (const p of h.pictures) {
      const m = item.media?.find((x) => x.key === p.key);
      if (m === undefined || m.file !== p.file) throw new DocsError(`${where}: the picture ${p.file} is not one the English lesson shows; the pictures are the same in both editions`);
      if (!media.some((x) => x.key === p.key)) media.push({ key: p.key, alt: p.alt, ...(p.caption === undefined ? {} : { caption: p.caption }) });
    }
    const out = { heading: h.heading, body: h.body };
    if (code.length > 0) out.code = h.code.map((c) => ({ caption: c.caption }));
    if (h.slides !== null) {
      const frames = e.visual.data.frames;
      if (h.slides.frames.length !== frames.length || h.slides.frames.some((f, k) => !same(f.state, frames[k].state))) {
        throw new DocsError(`${file} line ${h.slides.at}: the slides table's steps or values differ from the English one; only "What happens" and the sentence change`);
      }
      const labelled = h.slides.layers.some((l) => l.label !== undefined);
      out.visual = {
        alt: h.slides.alt,
        data: { ...(labelled ? { layers: h.slides.layers.map((l) => ({ id: l.id, label: l.label ?? LAYER_LABELS[l.layer] })) } : {}), frames: h.slides.frames.map((f) => ({ caption: f.caption })) },
      };
    }
    if (h.qa.length > 0) out.qa = h.qa;
    return out;
  });
  const used = new Set(media.map((m) => m.key));
  for (const m of item.media ?? []) if (!used.has(m.key)) throw new DocsError(`${file}: the picture ${m.file} is not in the Hinglish lesson; the pictures are the same in both editions`);
  if (hgQuiz.quiz.length !== item.quiz.length) throw new DocsError(`quiz.hg.md: ${hgQuiz.quiz.length} questions, the English has ${item.quiz.length}`);
  hgQuiz.quiz.forEach((q, i) => {
    if (q.correct !== item.quiz[i].correct || q.options.length !== item.quiz[i].options.length) throw new DocsError(`quiz.hg.md question ${i + 1}: its options or its [x] differ from the English question's`);
  });
  const summary = hg.sections.find((s) => s.kind === "summary");
  if (summary?.card.front === undefined || summary?.card.back === undefined) throw new DocsError("lesson.hg.md: the [summary] section ends with **Card front:** and **Card back:**");
  const fm = hg.front;
  const outcomes = asList(fm.outcomes);
  if (outcomes.length !== item.outcomes.length) throw new DocsError(`lesson.hg.md: ${outcomes.length} outcomes, the English has ${item.outcomes.length}`);
  for (const key of ["slug", "chapter"]) if (fm[key] !== undefined && fm[key] !== item.slug) throw new DocsError(`lesson.hg.md: ${key} "${fm[key]}" is not the English lesson's (${item.slug})`);
  if (Object.keys(fm).some((k) => k.startsWith("seo_"))) throw new DocsError("lesson.hg.md: the search fields are English only: put them in lesson.md");
  return {
    ...(typeof fm.title === "string" && fm.title !== "" ? { title: fm.title } : {}),
    outcomes,
    sections,
    quiz: hgQuiz.quiz.map((q) => ({ stem: q.stem, options: q.options, explanation: q.explanation })),
    revision_card: { front: summary.card.front, back: summary.card.back },
    ...(media.length > 0 ? { media } : {}),
  };
}

/**
 * The item in the repo's layout: item.json with each section body in its own file (`sNN-<kind>.md`, the Hinglish
 * `sNN-<kind>.hg.md`), the rest inline.
 * @returns {{ json: object, files: Map<string, string> }}
 */
export function layout(item) {
  const files = new Map();
  const name = (i, kind, hg) => `s${String(i + 1).padStart(2, "0")}-${kind}${hg ? ".hg" : ""}.md`;
  const json = structuredClone(item);
  json.sections = item.sections.map((s, i) => {
    files.set(name(i, s.kind, false), withNewline(s.body));
    return { ...s, body: { $file: name(i, s.kind, false) } };
  });
  const hg = item.translations?.["hi-Latn"];
  if (hg?.sections !== undefined) {
    json.translations["hi-Latn"].sections = hg.sections.map((s, i) => {
      files.set(name(i, item.sections[i].kind, true), withNewline(s.body));
      return { ...s, body: { $file: name(i, item.sections[i].kind, true) } };
    });
  }
  return { json, files };
}

/** Writes the item in the repo's layout into `out` (item.json, section files, images/). Returns the files written. */
export function writeLesson(result, out) {
  const { json, files } = layout(result.item);
  mkdirSync(out, { recursive: true });
  const written = [];
  for (const [name, body] of files) {
    writeFileSync(join(out, name), body);
    written.push(name);
  }
  for (const p of result.pictures) {
    mkdirSync(join(out, dirname(p.file)), { recursive: true });
    copyFileSync(p.path, join(out, p.file));
    written.push(p.file);
  }
  writeFileSync(join(out, "item.json"), `${JSON.stringify(json, null, 2)}\n`);
  written.push("item.json");
  return written;
}

const USAGE = "usage: node scripts/content-from-docs.mjs <chapter folder> [--out <dir>] [--base <item.json> | --no-base] [--root <dir>]";

/** The command: prints the item (or writes it with --out), returns the exit code. */
export function main(argv, out = (s) => process.stdout.write(s), err = (s) => process.stderr.write(s)) {
  let folder;
  const options = {};
  let to;
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    const value = () => {
      const v = argv[++i];
      if (v === undefined) throw new DocsError(`${a} needs a value`);
      return v;
    };
    try {
      if (a === "--out") to = resolve(value());
      else if (a === "--root") options.root = resolve(value());
      else if (a === "--no-base") options.base = null;
      else if (a === "--base") {
        const file = resolve(value());
        const json = readIfThere(file);
        if (json === null) throw new DocsError(`--base: ${file} is not there`);
        options.base = { item: JSON.parse(json), file };
      } else if (a.startsWith("--")) throw new DocsError(`unknown option ${a}`);
      else if (folder === undefined) folder = resolve(a);
      else throw new DocsError("give one chapter folder");
    } catch (e) {
      err(`${e.message}\n${USAGE}\n`);
      return 2;
    }
  }
  if (folder === undefined) {
    err(`${USAGE}\n`);
    return 2;
  }
  let result;
  try {
    result = convert(folder, options);
  } catch (e) {
    if (!(e instanceof DocsError)) throw e;
    err(`FAIL ${e.message}\n`);
    return 1;
  }
  for (const w of result.warnings) err(`warning: ${w}\n`);
  if (result.lost.length > 0) {
    for (const l of result.lost) err(`FAIL ${l}\n`);
    return 1;
  }
  if (to === undefined) out(`${JSON.stringify(result.item, null, 2)}\n`);
  else {
    const written = writeLesson(result, to);
    out(`wrote ${result.item.slug} (${result.item.sections.length} sections, ${result.item.quiz.length} questions${result.base === null ? "" : `, the rest from ${result.base}`}) to ${to}: ${written.join(", ")}\n`);
  }
  return 0;
}

if (process.argv[1] !== undefined && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) process.exitCode = main(process.argv.slice(2));
