#!/usr/bin/env node
/**
 * INPUT packets for the content prompts (owner's ask, 8 Dec 2026; docs/learn/launch/CONTENT-PROMPTS.md). The rest of
 * Learn's content is written by another AI that cannot see this repository: the owner pastes a job prompt and an
 * INPUT. This prints, or writes one file per item, the INPUT for the jobs whose input is content we have already:
 *
 *   node scripts/content-prompt-inputs.mjs editorial (--slug <slug> | --chapter <slug> | --stage S<n>)... [--all] [--out <dir>]
 *       P1: one packet per S0-S5 DSA problem whose editorial is not `long` yet (--all: every one): its statement,
 *       formats, constraints, samples, hints, approaches, dry-run visual, related slugs (each with its stage, level
 *       and title), the C++ starter, the Python, C++ and Java references the editorial explains, the Hinglish words
 *       the item uses, and its editorial now
 *   node scripts/content-prompt-inputs.mjs markers [--out <dir>]
 *       P4: one packet per item of CONTENT-TODO.md's Kaam 3 (the trace harness's list) but P4's own worked example
 *       (PACK_EXAMPLES: Claude applies that patch itself): its message, version, each step's marked lines in the
 *       three references (and which kind of fix that is), the visual and its Hinglish, and the references with line
 *       numbers
 *   node scripts/content-prompt-inputs.mjs lesson (--chapter <slug> | --stage S<n>)... [--thin] [--out <dir>]
 *       P2: one packet per S0-S5 lesson (--thin: only those under 2,500 words): its brief (content-briefs.mjs) and the
 *       lesson now, written back in the writer kit's Markdown (lesson.md and quiz.md)
 *
 * --out <dir> writes `<dir>/<stage>/<chapter>/<slug>.txt` (editorial), `<dir>/markers/<slug>.txt` and
 * `<dir>/<stage>/<chapter>.txt` (lesson); without it everything is printed, packets one after another. Nothing in the
 * repository changes. Exit code 0 on success, 2 on a usage error.
 */
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { brief, chapters, readIfThere, slidesTable } from "./content-briefs.mjs";
import { LONG_TARGETS } from "./content-editorial-depth.mjs";

const ROOT = fileURLToPath(new URL("..", import.meta.url));
const LAUNCH = join(ROOT, "content", "launch");
const TODO = join(ROOT, "docs", "learn", "launch", "CONTENT-TODO.md");
/** The stages with content. */
export const STAGES = Object.freeze(["S0", "S1", "S2", "S3", "S4", "S5"]);
/** What a lesson of S0-S5 aims at (STAGING-FINISH §6.1; content-briefs.mjs LESSON_WORDS). */
export const THIN_WORDS = 2500;
/** A long editorial's depth by level (EDITORIAL-STYLE §6; content-editorial-depth.mjs DEPTH). */
const DEPTH_WORDS = {
  L0: "3 worked examples, 1 wrong turn, 1 solved variant (a proof sketch is optional)",
  L1: "4 worked examples, 2 wrong turns, 1 solved variant, a proof sketch",
  L2: "4 worked examples, 2 wrong turns, 2 solved variants, a proof sketch",
  L3: "5 worked examples, 3 wrong turns, 2 solved variants, a proof sketch",
  L4: "5 worked examples, 3 wrong turns, 2 solved variants, a proof sketch",
};
const REFS = Object.freeze(["python", "cpp", "java"]);
/**
 * Kaam 3 items whose fix is a worked example of prompt P4 in CONTENT-PROMPTS.md: the outside AI would only copy it, so
 * no packet is made and Claude applies the example's patch itself (scripts/content-marker-patch.mjs).
 */
export const PACK_EXAMPLES = Object.freeze(["prime-check-flag"]);
/** A dry-run marker at the end of a reference line (content-visuals.ts CODE_MARKER). */
const CODE_MARKER = /(?:\/\/|#) viz: ([a-z0-9_-]+)[ \t]*$/;
const FENCE = { python: "python", cpp: "cpp", java: "java", c: "c", javascript: "javascript" };

const readJson = (path) => JSON.parse(readFileSync(path, "utf8"));
/** A value with every `{ $file }` read in, relative to `dir`. */
export function inlined(value, dir) {
  if (Array.isArray(value)) return value.map((v) => inlined(v, dir));
  if (value !== null && typeof value === "object") {
    if (typeof value.$file === "string" && Object.keys(value).length === 1) return readIfThere(resolve(dir, value.$file)) ?? "";
    return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, inlined(v, dir)]));
  }
  return value;
}
const countWords = (md) =>
  String(md ?? "")
    .replace(/```[\s\S]*?```/g, " ")
    .split(/\s+/)
    .filter((w) => /[A-Za-z0-9]/.test(w)).length;
/** A text with its trailing newlines trimmed to one. */
const block = (s) => `${String(s ?? "").replace(/\n+$/, "")}\n`;
/** A fenced block that holds `s` whatever fences `s` has inside. */
function fenced(lang, s) {
  const longest = Math.max(2, ...[...String(s).matchAll(/`{3,}/g)].map((m) => m[0].length));
  const f = "`".repeat(longest + 1);
  return `${f}${lang}\n${block(s)}${f}`;
}

/** Every S0-S5 problem and lesson: problems by slug, lessons by chapter. */
export function launchIndex(root = LAUNCH, stages = STAGES) {
  const problems = new Map();
  const lessons = new Map();
  for (const stage of stages) {
    let names = [];
    try {
      names = readdirSync(join(root, stage), { withFileTypes: true }).filter((d) => d.isDirectory()).map((d) => d.name).sort();
    } catch {
      continue;
    }
    for (const chapter of names) {
      const lessonFile = join(root, stage, chapter, "lesson", "item.json");
      if (readIfThere(lessonFile) !== null) lessons.set(chapter, { stage, chapter, file: lessonFile });
      let ps = [];
      try {
        ps = readdirSync(join(root, stage, chapter, "problems"), { withFileTypes: true }).filter((d) => d.isDirectory()).map((d) => d.name).sort();
      } catch {
        continue;
      }
      for (const slug of ps) {
        const file = join(root, stage, chapter, "problems", slug, "item.json");
        if (readIfThere(file) !== null) problems.set(slug, { stage, chapter, slug, file });
      }
    }
  }
  return { problems, lessons };
}

/** A reference solution's source by language, read in. */
const reference = (item, lang) => item.solutions.find((s) => s.role === "reference" && s.lang === lang)?.src ?? null;

// ---------------------------------------------------------------------------------------------------------------
// P1: a long editorial for a problem we have.

/**
 * The INPUT of prompt P1 for one problem. `known` gives the other problems by slug (`{ title, level, stage }`, or a
 * title alone), for the related line.
 */
export function editorialPacket(entry, known = new Map()) {
  const dir = dirname(entry.file);
  const raw = readJson(entry.file);
  const item = inlined(raw, dir);
  const hg = item.translations?.["hi-Latn"] ?? {};
  const target = LONG_TARGETS[item.level];
  const n = (x) => x.toLocaleString("en-US");
  const out = [];
  out.push(`INPUT FOR P1 (long editorial) · problem ${item.slug}`);
  out.push(`where: ${entry.stage} · chapter ${entry.chapter} · module "${item.placement?.[0]?.module ?? "?"}"`);
  out.push(`level: ${item.level} (${item.difficulty}) · version now: ${raw.version} (Claude raises it)`);
  out.push(`length: at least ${n(target)} words in English AND ${n(target)} in Hinglish, outside code blocks (the gate fails under ${n(Math.ceil(target * 0.85))} in either)`);
  out.push(`depth for ${item.level}: ${DEPTH_WORDS[item.level]}`);
  out.push(`step 2 headings: ${item.level === "L0" ? '"### Direct approach" (Hinglish "### Seedha tareeka"), or "### Brute force" then "### Optimal"' : '"### Brute force", "### Better" (only if there is one), "### Optimal" (the same English words in the Hinglish file)'}`);
  out.push(`title (en): ${item.title}`);
  out.push(`title (hi-Latn): ${hg.title ?? "(none)"}`);
  out.push(`checker: ${item.checker?.kind ?? "exact"}${item.checker?.kind === "numbers" ? ` (tolerance ${item.checker.tolerance})` : ""}`);
  out.push(`limits: time ms ${Object.entries(item.limits.time_ms).map(([l, t]) => `${l} ${t}`).join(" · ")}; memory ${item.limits.memory_mb} MB`);
  const visuals = item.visuals ?? [];
  out.push(`dry-run visual: ${visuals.map((v) => `${v.id} (put [[visual:${v.id}]] on a line of its own in Testing / Reflection)`).join("; ") || "none"}`);
  const related = item.related ?? [];
  const about = (s) => {
    const k = known.get(s);
    if (k === undefined) return s;
    if (typeof k === "string") return `${s} ("${k}")`;
    return `${s} (${k.stage}, ${k.level}: "${k.title}")`;
  };
  out.push(`related slugs (the only slugs allowed under "Related problems"; stage and level say which is easier): ${related.map(about).join(", ")}`);
  out.push("");
  out.push("== STATEMENT (en) ==");
  out.push(block(item.statement));
  out.push("== INPUT FORMAT (en) ==");
  out.push(block(item.input_format));
  out.push("== OUTPUT FORMAT (en) ==");
  out.push(block(item.output_format));
  out.push("== CONSTRAINTS (en) ==");
  out.push(block(item.constraints));
  out.push("== STATEMENT RULES ==");
  for (const [k, v] of Object.entries(item.statement_rules ?? {})) out.push(`- ${k}: ${v}`);
  out.push("");
  out.push("== SAMPLES (the visible tests; an example in the editorial's Problem step uses sample 1) ==");
  const samples = item.test_plan.filter((g) => g.group === "samples").flatMap((g) => g.tests ?? []);
  samples.forEach((t, i) => {
    out.push(`Sample ${i + 1} input:`);
    out.push(fenced("text", t.input));
    out.push(`Sample ${i + 1} expected output:`);
    out.push(fenced("text", t.expected ?? "(not stored: work it out from the Python reference)"));
    if (t.explanation) out.push(`Sample ${i + 1} explanation: ${t.explanation}`);
    out.push("");
  });
  out.push("== HINTS (the learner sees these before the editorial) ==");
  item.hints.forEach((h, i) => out.push(`${i + 1}. ${h}`));
  out.push("");
  out.push("== APPROACHES (the editorial's tabs; the editorial walks to them in this order) ==");
  for (const a of item.approaches) out.push(`- ${a.name}: time ${a.time}, space ${a.space}. ${a.summary}`);
  out.push("");
  for (const v of visuals) {
    out.push(`== DRY-RUN VISUAL ${v.id} (it is drawn from the Python reference on ${v.data?.input?.test ?? "its own input"}; do not change it) ==`);
    out.push(`alt: ${v.alt}`);
    for (const [id, s] of Object.entries(v.data?.steps ?? {})) out.push(`step ${id}: ${s.caption}`);
    out.push("");
  }
  const starter = item.starters?.cpp;
  out.push("== STARTER cpp (what the learner's editor opens with: the function it asks the learner to fill, or only main when the learner writes the whole program) ==");
  out.push(typeof starter === "string" && starter.trim() !== "" ? fenced("cpp", starter) : "(no C++ starter: the learner writes the whole program)");
  out.push("");
  for (const lang of REFS) {
    const src = reference(item, lang);
    if (src === null) continue;
    out.push(`== REFERENCE ${lang} (shown by [[code-tabs]]; explain this exact program, never change it; "viz:" comments are hidden on the page) ==`);
    out.push(fenced(FENCE[lang], src));
    out.push("");
  }
  out.push("== HINGLISH ALREADY ON THE PAGE (use the same words for the same things) ==");
  out.push(`statement (hi-Latn):\n${block(hg.statement ?? "(none)")}`);
  out.push(`input format (hi-Latn):\n${block(hg.input_format ?? "(none)")}`);
  out.push(`output format (hi-Latn):\n${block(hg.output_format ?? "(none)")}`);
  out.push("== THE EDITORIAL NOW (the short standard form; keep what is right, go much deeper, never copy a paragraph twice) ==");
  out.push(block(item.editorial));
  return out.join("\n");
}

// ---------------------------------------------------------------------------------------------------------------
// P4: the dry-run marker fixes (Kaam 3).

/** CONTENT-TODO.md's Kaam 3 list: each slug with the harness's message(s), in the file's order. */
export function markerList(todo = readIfThere(TODO) ?? "") {
  const out = new Map();
  for (const line of todo.split("\n")) {
    const m = /^([a-z0-9][a-z0-9-]*[a-z0-9]): (visual [a-z0-9-]+: .+)$/.exec(line.trim());
    if (m === null) continue;
    out.set(m[1], [...(out.get(m[1]) ?? []), m[2]]);
  }
  return out;
}
const numbered = (src) =>
  block(src)
    .replace(/\n$/, "")
    .split("\n")
    .map((l, i) => `${String(i + 1).padStart(3, " ")}| ${l}`)
    .join("\n");

/** Each step's 1-based marked lines in a reference's source. */
export function markedLines(src) {
  const out = new Map();
  String(src ?? "")
    .split("\n")
    .forEach((line, k) => {
      const m = CODE_MARKER.exec(line.endsWith("\r") ? line.slice(0, -1) : line);
      if (m !== null) out.set(m[1], [...(out.get(m[1]) ?? []), k + 1]);
    });
  return out;
}

/**
 * The marked lines of each step that is on more than one line of some reference, and the kind of fix P4 gives it:
 * "1" when the three references mark it on as many lines each (S-2, S-3 ... in all three), "1b" when the counts
 * differ (only the first marked line of each reference keeps its marker).
 */
export function markerSummary(sources) {
  const langs = Object.keys(sources);
  const marks = Object.fromEntries(langs.map((l) => [l, markedLines(sources[l])]));
  const steps = [...new Set(langs.flatMap((l) => [...marks[l].keys()]))];
  const out = [];
  for (const step of steps) {
    const counts = langs.map((l) => (marks[l].get(step) ?? []).length);
    if (!counts.some((c) => c > 1)) continue;
    const where = langs.map((l) => `${l} ${(marks[l].get(step) ?? []).join(", ") || "none"}`).join(" · ");
    const kind = new Set(counts).size === 1 ? "fix kind 1: the same number of lines in each reference" : "fix kind 1b: the references mark it on different numbers of lines";
    out.push(`- step ${step}: ${where} (${kind})`);
  }
  return out;
}

/** The INPUT of prompt P4 for one item of Kaam 3. */
export function markerPacket(entry, messages) {
  const dir = dirname(entry.file);
  const raw = readJson(entry.file);
  const out = [];
  out.push(`INPUT FOR P4 (dry-run marker fix) · problem ${raw.slug}`);
  out.push(`where: ${entry.stage} · chapter ${entry.chapter} · version now: ${raw.version} (the patch says ${raw.version + 1})`);
  out.push("what the trace harness says (it names one reference; the lines below cover all three):");
  for (const m of messages) out.push(`- ${m}`);
  const sync = new Set(["python", ...((raw.visuals ?? [])[0]?.data?.code_sync ?? ["cpp", "java", "python"])]);
  const refs = raw.solutions.filter((x) => x.role === "reference" && sync.has(x.lang));
  const sources = Object.fromEntries(REFS.flatMap((l) => {
    const s = refs.find((x) => x.lang === l);
    return s === undefined ? [] : [[l, inlined(s.src, dir)]];
  }));
  const summary = markerSummary(sources);
  out.push("the step markers on more than one line, in each reference (line numbers as in the numbered files below):");
  out.push(...(summary.length === 0 ? ["- none"] : summary));
  out.push("");
  out.push("== visuals (item.json, as it is now) ==");
  out.push(fenced("json", JSON.stringify(raw.visuals ?? [], null, 2)));
  out.push("");
  out.push('== translations["hi-Latn"].visuals (as it is now) ==');
  out.push(fenced("json", JSON.stringify(raw.translations?.["hi-Latn"]?.visuals ?? [], null, 2)));
  out.push("");
  for (const s of refs) {
    const file = s.src?.$file ?? `(inline ${s.lang} reference)`;
    out.push(`== ${file} (${s.lang} reference; "NNN| " is the line number, not part of the line) ==`);
    out.push(fenced("text", numbered(inlined(s.src, dir))));
    out.push("");
  }
  const samples = raw.test_plan.filter((g) => g.group === "samples").flatMap((g) => g.tests ?? []);
  if (samples.length > 0) {
    out.push("== the visible tests (a dry run may trace only these: samples-1, samples-2, ...) ==");
    samples.forEach((t, i) => {
      out.push(`samples-${i + 1} input:`);
      out.push(fenced("text", t.input));
    });
  }
  return out.join("\n");
}

// ---------------------------------------------------------------------------------------------------------------
// P2: a lesson we have, made longer.

/** A lesson item written back as the writer kit's lesson.md and quiz.md (WRITER-GUIDE), for the AI to rewrite. */
export function writerKit(item, chapter, stage) {
  const lesson = [];
  lesson.push("---");
  lesson.push(`slug: ${item.slug}`);
  lesson.push(`title: "${item.title.replace(/"/g, "'")}"`);
  lesson.push(`stage: ${stage}`);
  lesson.push(`chapter: ${chapter}`);
  lesson.push("outcomes:");
  for (const o of item.outcomes) lesson.push(`  - ${o.replace(/^can /, "")}`);
  lesson.push("---");
  lesson.push("");
  item.sections.forEach((s, i) => {
    lesson.push(`## [${s.kind}] ${s.heading}`);
    lesson.push("");
    lesson.push(block(s.body).replace(/\n$/, ""));
    lesson.push("");
    // A program and the next one with the same input and output (C++ then Java) share one input and output block,
    // as the writer kit writes a pair (WRITER-GUIDE §7).
    const code = s.code ?? [];
    const runs = (c) => c.runnable === true && c.expected_output !== undefined;
    for (let k = 0; k < code.length; k++) {
      const c = code[k];
      const next = code[k + 1];
      const pair = next !== undefined && runs(c) && runs(next) && (c.stdin ?? "") === (next.stdin ?? "") && c.expected_output === next.expected_output;
      for (const p of pair ? [c, next] : [c]) {
        if (p.caption) lesson.push(`<!-- program: ${p.caption} -->`);
        lesson.push(fenced(`${p.lang}${runs(p) ? " run" : ""}`, p.src));
      }
      if (runs(c)) {
        if (c.stdin !== undefined && c.stdin !== "") lesson.push(fenced("input", c.stdin));
        lesson.push(fenced("output", c.expected_output));
      }
      lesson.push("");
      if (pair) k++;
    }
    if (s.qa !== undefined) {
      for (const x of s.qa) {
        lesson.push(`**Q:** ${x.q}`);
        lesson.push("");
        lesson.push(`**A:** ${x.a}`);
        lesson.push("");
      }
    }
    if (s.visual !== undefined) {
      const table = s.visual.kind === "dry-run" ? slidesTable(s.visual) : null;
      if (table !== null) lesson.push(table.split("\n\nThe walk on the page now")[0]);
      else lesson.push(`<!-- keep visual -->\n<!-- section ${i + 1} shows a ${s.visual.kind} visual a slides table cannot write: "${String(s.visual.alt).replace(/-->/g, "")}". Keep this section's heading and the line above. -->`);
      lesson.push("");
    }
    if (s.kind === "summary") {
      lesson.push(`**Card front:** ${item.revision_card.front}`);
      lesson.push("");
      lesson.push(`**Card back:** ${item.revision_card.back}`);
      lesson.push("");
    }
  });
  const quiz = [];
  item.quiz.forEach((q, i) => {
    const [first, ...rest] = String(q.stem).split("\n");
    quiz.push(`## ${i + 1}. ${first}`);
    if (rest.join("\n").trim() !== "") quiz.push("", rest.join("\n").trim());
    quiz.push("");
    q.options.forEach((o, k) => quiz.push(`- [${k === q.correct ? "x" : " "}] ${o}`));
    quiz.push("");
    quiz.push(`**Why:** ${q.explanation}`);
    quiz.push("");
  });
  return { lesson: lesson.join("\n"), quiz: quiz.join("\n") };
}

/** A lesson's words now (its sections' bodies and Q/A), as the gate counts them. */
export function lessonWordsNow(item) {
  return countWords(item.sections.map((s) => `${s.body} ${(s.qa ?? []).map((x) => `${x.q} ${x.a}`).join(" ")}`).join("\n"));
}

/** The INPUT of prompt P2 for one lesson. */
export function lessonPacket(entry, curriculumEntry) {
  const dir = dirname(entry.file);
  const raw = readJson(entry.file);
  const item = inlined(raw, dir);
  const kit = writerKit(item, entry.chapter, entry.stage);
  const target = Math.max(curriculumEntry.chapter.reading?.target_words ?? 0, THIN_WORDS);
  const out = [];
  out.push(`INPUT FOR P2 (lesson rewrite) · chapter ${entry.chapter}`);
  out.push(`where: ${entry.stage} · version now: ${raw.version} (Claude raises it) · words now: ${lessonWordsNow(item).toLocaleString("en-US")} · target: about ${target.toLocaleString("en-US")} in English and as many in Hinglish`);
  out.push(`hands-on tasks, glossary, placement, tags and the lesson's slug stay as they are: you do not write them`);
  // Each quiz question is also a practice problem (`<lesson>-q<n>`) learners may have solved: a rewrite keeps the count.
  out.push(`quick check: exactly ${item.quiz.length} questions, as many as now (each is also a practice problem; the brief's smaller number is for new lessons)`);
  out.push("");
  out.push("== THE BRIEF (made from the curriculum and the lesson now; where it says the angle is not written, you write the angle yourself) ==");
  out.push(brief(curriculumEntry).replace(/> \[!WARNING\]\n> Draft: the angle is not written yet\. Do not send this brief to a writer until it is\.\n\n/, ""));
  out.push("== THE LESSON NOW, in the writer kit's form (lesson.md) ==");
  out.push(fenced("markdown", kit.lesson));
  out.push("");
  out.push("== THE QUICK CHECK NOW (quiz.md) ==");
  out.push(fenced("markdown", kit.quiz));
  return out.join("\n");
}

// ---------------------------------------------------------------------------------------------------------------

/**
 * The command; returns the exit code. `options` (for tests): `out`/`err` for what it prints, `root` for the launch
 * content, `todo` for CONTENT-TODO.md's text.
 */
export function main(argv, options = {}) {
  const out = options.out ?? ((s) => process.stdout.write(s));
  const err = options.err ?? ((s) => process.stderr.write(s));
  const usage = (message) => {
    err(
      `${message}\nusage: node scripts/content-prompt-inputs.mjs editorial (--slug <slug> | --chapter <slug> | --stage S0-S5)... [--all] [--out <dir>]\n` +
        "       node scripts/content-prompt-inputs.mjs markers [--out <dir>]\n" +
        "       node scripts/content-prompt-inputs.mjs lesson (--chapter <slug> | --stage S0-S5)... [--thin] [--out <dir>]\n",
    );
    return 2;
  };
  const [job, ...rest] = argv;
  if (!["editorial", "markers", "lesson"].includes(job ?? "")) return usage(`say which job: editorial, markers or lesson`);
  const root = options.root ?? LAUNCH;
  const index = launchIndex(root);
  const picks = { slugs: [], chapters: [], stages: [] };
  let all = false;
  let thin = false;
  let dirOut = null;
  for (let i = 0; i < rest.length; i++) {
    const a = rest[i];
    const value = () => {
      const v = rest[++i];
      if (v === undefined) throw new Error(`${a} needs a value`);
      return v;
    };
    try {
      if (a === "--slug" && job === "editorial") picks.slugs.push(value());
      else if (a === "--chapter" && job !== "markers") picks.chapters.push(value());
      else if (a === "--stage" && job !== "markers") {
        const s = value();
        if (!STAGES.includes(s)) return usage(`--stage takes ${STAGES.join(", ")}`);
        picks.stages.push(s);
      } else if (a === "--all" && job === "editorial") all = true;
      else if (a === "--thin" && job === "lesson") thin = true;
      else if (a === "--out") dirOut = resolve(value());
      else return usage(`unknown argument ${a}`);
    } catch (e) {
      return usage(e.message);
    }
  }
  const packets = [];
  if (job === "editorial") {
    if (picks.slugs.length + picks.chapters.length + picks.stages.length === 0) return usage("editorial: say which problems (--slug, --chapter or --stage)");
    for (const s of picks.slugs) if (!index.problems.has(s)) return usage(`--slug: no S0-S5 problem "${s}"`);
    for (const c of picks.chapters) if (![...index.problems.values()].some((p) => p.chapter === c)) return usage(`--chapter: no S0-S5 chapter "${c}" with problems`);
    const known = new Map(
      [...index.problems.values()].map((p) => {
        const j = readJson(p.file);
        return [p.slug, { title: j.title, level: j.level, stage: p.stage }];
      }),
    );
    for (const p of index.problems.values()) {
      if (!(picks.slugs.includes(p.slug) || picks.chapters.includes(p.chapter) || picks.stages.includes(p.stage))) continue;
      if (!all && !picks.slugs.includes(p.slug) && readJson(p.file).editorial_length?.form === "long") continue;
      packets.push({ path: join(p.stage, p.chapter, `${p.slug}.txt`), text: editorialPacket(p, known) });
    }
  } else if (job === "markers") {
    const list = markerList(options.todo ?? readIfThere(TODO) ?? "");
    for (const [slug, messages] of list) {
      if (PACK_EXAMPLES.includes(slug)) {
        err(`markers: ${slug} is P4's own worked example (CONTENT-PROMPTS.md): Claude applies that patch itself; no packet\n`);
        continue;
      }
      const p = index.problems.get(slug);
      if (p === undefined) {
        err(`markers: ${slug} is in CONTENT-TODO.md but not in the content; skipped\n`);
        continue;
      }
      packets.push({ path: join("markers", `${slug}.txt`), text: markerPacket(p, messages) });
    }
  } else {
    if (picks.chapters.length + picks.stages.length === 0) return usage("lesson: say which lessons (--chapter or --stage)");
    for (const c of picks.chapters) if (!index.lessons.has(c)) return usage(`--chapter: no S0-S5 lesson "${c}"`);
    const curriculum = new Map(chapters().map((e) => [e.chapter.slug, e]));
    for (const l of index.lessons.values()) {
      if (!(picks.chapters.includes(l.chapter) || picks.stages.includes(l.stage))) continue;
      if (thin && lessonWordsNow(inlined(readJson(l.file), dirname(l.file))) >= THIN_WORDS) continue;
      packets.push({ path: join(l.stage, `${l.chapter}.txt`), text: lessonPacket(l, curriculum.get(l.chapter)) });
    }
  }
  if (dirOut === null) {
    for (const p of packets) out(`${p.text}\n\n`);
  } else {
    for (const p of packets) {
      const file = join(dirOut, p.path);
      mkdirSync(dirname(file), { recursive: true });
      writeFileSync(file, `${p.text}\n`);
    }
    out(`wrote ${packets.length} packet${packets.length === 1 ? "" : "s"} under ${relative(process.cwd(), dirOut) || "."}\n`);
  }
  return 0;
}

if (process.argv[1] !== undefined && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) process.exitCode = main(process.argv.slice(2));
