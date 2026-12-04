#!/usr/bin/env node
/**
 * Lesson briefs for the owner's writers (tracker 142w; owner decision 11, 3 Dec 2026; STAGING-FINISH.md §6.3). A
 * writer gets one brief per chapter and writes that chapter's lesson in English, in the writer kit's Markdown
 * (docs/content/WRITER-GUIDE.md, docs/content/templates/). DSA editorials are not in a brief: Claude writes those.
 *
 *   node scripts/content-briefs.mjs --chapter dohraao-decisions   write docs/content/briefs/S1/dohraao-decisions.md
 *   node scripts/content-briefs.mjs --stage S2                    every chapter of a stage
 *   node scripts/content-briefs.mjs --all                         every chapter of S0-S5 (120)
 *   node scripts/content-briefs.mjs --check                       exit 1 if a brief in docs/content/briefs differs from
 *                                                                 what the data gives now (its angle kept)
 *   --stdout                                                      print instead of writing
 *
 * A brief is made from data: the chapter in docs/content/curriculum/dsa-cp.json (its module, reading sections and
 * target, worked examples, quiz count, dry run, C++ and Java notes) and the lesson and problems already in
 * content/launch/S<n>/<chapter>/ (the English headings and kinds of its sections, its outcomes, its dry-run steps, its
 * code, its quiz, the problems that come after it). The one part a person writes is the angle, between the lines
 * `<!-- angle:start -->` and `<!-- angle:end -->`: what is special about this chapter, the pictures to draw, the
 * examples to use; and they may improve the SEO draft between `<!-- seo:start -->` and `<!-- seo:end -->`. A refresh
 * keeps both as they are and rewrites the rest; a brief without an angle says so at the top. Briefs are in simple English (STAGING-FINISH §7, decision 11): the curriculum's own words are Hinglish, so the
 * generator takes the English it can from the lesson, and quotes the curriculum's notes as they are.
 *
 * Exit code 0 on success, 1 when --check finds a difference, 2 on a usage error.
 */
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = fileURLToPath(new URL("..", import.meta.url));
const CURRICULUM = join(ROOT, "docs", "content", "curriculum", "dsa-cp.json");
const LAUNCH = join(ROOT, "content", "launch");
const BRIEFS = join(ROOT, "docs", "content", "briefs");
/** The stages the launch content covers: their chapters get briefs now (S6-S12 come later, tracker 142w). */
export const STAGES = Object.freeze(["S0", "S1", "S2", "S3", "S4", "S5"]);
/** Every S0-S5 lesson is at least this long (STAGING-FINISH §6.1: max(reading target, 2,500)). */
export const LESSON_WORDS = 2500;
/** A section holds at most this many programs, each in C++ and Java: the schema's 6 code blocks (lesson.schema.json). */
export const PROGRAMS_PER_SECTION = 3;
/** A quick check has this many questions at least and at most (owner decision 11: 3-5). */
export const QUIZ_MIN = 3;
export const QUIZ_MAX = 5;
/** How much of the words a section of each kind takes, before rounding. */
const KIND_WEIGHT = { why: 0.5, concept: 1, example: 2, note: 0.7, misconception: 1, interview: 1, summary: 0.5 };
const ANGLE_START = "<!-- angle:start -->";
const ANGLE_END = "<!-- angle:end -->";
const SEO_START = "<!-- seo:start -->";
const SEO_END = "<!-- seo:end -->";
const NO_ANGLE = "_Not written yet. Claude writes the angle before this brief goes to a writer: what is special about this chapter, the examples to use, the pictures to draw and the slides to show._";

/** What each kind of section is for, in a writer's words (WRITER-GUIDE §4). */
const KIND_WHAT = {
  why: "Where this shows up: a contest, an interview, real code. 2-4 short paragraphs. No story about yourself.",
  concept: "One idea, explained simply, with a small example. Bold the one line to remember.",
  example: "Worked examples: the problem, the thinking, the C++ and Java program, what it prints.",
  note: "A short list the learner keeps: traps, differences, rules. Callouts welcome.",
  misconception: "\"Many learners think X. Actually Y, because Z.\" Each one with a tiny example that shows it.",
  interview: "Questions an interviewer asks, each with the answer a strong candidate gives (2-5 sentences).",
  summary: "The cheat sheet: 5-8 bullets, then the revision card (a question and a 3-line answer).",
};

const read = (path) => JSON.parse(readFileSync(path, "utf8"));
/** Whether a file system error says the file is not there: no such file, or a file where its folder would be. */
const absent = (error) => error !== null && typeof error === "object" && (error.code === "ENOENT" || error.code === "ENOTDIR");
/**
 * A file's text, or null when there is no such file: read once, so nothing can change it between a check and the read
 * (no `existsSync` first; CodeQL js/file-system-race, PR #137).
 */
export function readIfThere(path) {
  try {
    return readFileSync(path, "utf8");
  } catch (error) {
    if (absent(error)) return null;
    throw error;
  }
}
const readJsonIfThere = (path) => {
  const json = readIfThere(path);
  return json === null ? null : JSON.parse(json);
};
const text = (value, dir) => {
  if (typeof value === "string") return value;
  if (value !== null && typeof value === "object" && typeof value.$file === "string") return readIfThere(resolve(dir, value.$file)) ?? "";
  return "";
};
const countWords = (md) =>
  md
    .replace(/```[\s\S]*?```/g, " ")
    .split(/\s+/)
    .filter((w) => /[A-Za-z0-9]/.test(w)).length;
/**
 * Markdown source as one cell of a GFM table: each `|` written `\|` (GFM: "including inside other inline spans") and
 * nothing else touched. A backslash stays as it is: a cell is Markdown, not plain text (code's `\\` is two backslashes),
 * and cmark-gfm takes `\|` as a pipe with any backslash before it left alone, so doubling it, as CodeQL's
 * js/incomplete-sanitization asks, would change what the cell says (packages/api/src/content-publish.ts pipesEscaped).
 */
export const pipesEscaped = (markdown) => markdown.split("|").join("\\|");
const cell = (s) => pipesEscaped(String(s ?? "")).replace(/\s*\n\s*/g, " ").trim();
const thousands = (n) => n.toLocaleString("en-US");

/** Every chapter of the curriculum with its stage and module, in order. */
export function chapters(curriculum = read(CURRICULUM)) {
  const out = [];
  for (const stage of curriculum.levels) {
    for (const module of stage.modules) {
      for (const chapter of module.chapters) out.push({ stage: stage.id, module, chapter });
    }
  }
  return out;
}

/** The lesson and problems already written for a chapter (content/launch/S<n>/<chapter>/), or null parts. */
export function launchContent(stage, slug, root = LAUNCH) {
  const dir = join(root, stage, slug);
  const lessonFile = join(dir, "lesson", "item.json");
  const lesson = readJsonIfThere(lessonFile);
  const lessonDir = dirname(lessonFile);
  const problems = [];
  const problemsDir = join(dir, "problems");
  let names = [];
  try {
    names = readdirSync(problemsDir).sort();
  } catch (error) {
    if (!absent(error)) throw error;
  }
  for (const name of names) {
    const item = readJsonIfThere(join(problemsDir, name, "item.json"));
    if (item === null) continue;
    problems.push({ slug: item.slug, title: item.title, level: item.level, position: item.placement?.[0]?.position ?? 0 });
  }
  problems.sort((a, b) => a.position - b.position || a.slug.localeCompare(b.slug));
  return { lesson, lessonDir, problems };
}

/** The words each section gets, by its kind, adding up to about `total` (each a multiple of 50, at least 100). */
export function sectionWords(kinds, total) {
  const weights = kinds.map((k) => KIND_WEIGHT[k] ?? 1);
  const sum = weights.reduce((a, b) => a + b, 0);
  return weights.map((w) => Math.max(100, Math.round((total * w) / sum / 50) * 50));
}

/** A slides table's column for each frames@1 layer (WRITER-GUIDE §6, CONTENT-FORMAT §7a), in the table's order. */
export const SLIDE_COLUMNS = Object.freeze({ vars: "Variables", array: "Array", stack: "Stack", queue: "Queue", grid: "Grid", output: "Output" });
/** What a layer's frame may mark that a slides table cannot show: named under the table. */
const UNSHOWN = Object.freeze({ done: "cells marked done", muted: "pale cells", compare: "cells compared", pointers: "named pointers" });

const valueText = (v) => (typeof v === "string" ? v : JSON.stringify(v));
const activeSet = (active) => new Set(Array.isArray(active) ? active : active === undefined || active === null ? [] : [active]);
/** Text in backticks, as a slides table keeps a value its separators would split or trim (WRITER-GUIDE §6). */
const ticked = (t) => (t.includes("`") ? t : `\`${t}\``);
/** A cell of a list, in backticks when a comma, a bracket, a quote, spaces at its ends or stars would change it. */
const cellLiteral = (t) => (t === "" || t !== t.trim() || splitTop(t).length !== 1 || !closed(t) || /^\*.*\*$|^_.*_$|^`.*`$/.test(t) ? ticked(t) : t);
/** An output line or a variable's value, in backticks when spaces at its ends (or "; " in a value) would be lost. */
const lineLiteral = (t, sep) => (t !== "" && (t !== t.trim() || (sep !== undefined && sep.test(t)) || /<br/i.test(t) || /^`.*`$/.test(t)) ? ticked(t) : t);
/** A row of cells as `[a, *b*, c]`: the cells looked at (`active`) in stars, those on the `path` (a grid's) in `_`. */
const cellsText = (cells, on, path = new Set()) =>
  `[${cells
    .map((x, i) => {
      const lit = cellLiteral(valueText(x));
      const t = path.has(i) ? `_${lit}_` : lit;
      return on.has(i) ? `*${t}*` : t;
    })
    .join(", ")}]`;

/** One layer's state in a frame, as its slides-table cell (WRITER-GUIDE §6); "" when the frame has none. */
function slideCell(layer, state) {
  if (state === undefined || state === null) return "";
  if (layer === "vars") return (state.vars ?? []).map((v) => `${v.name} = ${lineLiteral(valueText(v.v), /;\s/)}`).join("; ");
  if (layer === "output") return (state.lines ?? []).map((l) => lineLiteral(l)).join("<br>");
  if (layer === "grid") {
    const at = (rc) => (Array.isArray(rc) ? `${rc[0]},${rc[1]}` : "");
    const path = new Set((state.path ?? []).map(at));
    return (state.rows ?? [])
      .map((row, r) => {
        const cols = (set) => new Set(row.map((_, c) => c).filter((c) => set.has(`${r},${c}`)));
        return cellsText(row, cols(new Set([at(state.active)])), cols(path));
      })
      .join("<br>");
  }
  return cellsText(state.cells ?? state.items ?? [], activeSet(state.active));
}

/**
 * A frames@1 dry run as the writer kit's slides table (WRITER-GUIDE §6): Step, What happens, and a column per layer
 * (`Array: <label>` when a kind comes twice). What a table cannot show (cells marked done, pointers) is named under it.
 */
export function slidesTable(visual) {
  const data = visual?.data;
  if (data?.schema !== "parikshaa.visual/frames@1" || !Array.isArray(data.frames)) return null;
  const all = data.layers ?? [];
  const layers = all.filter((l) => Object.hasOwn(SLIDE_COLUMNS, l.layer));
  const twice = (kind) => layers.filter((l) => l.layer === kind).length > 1;
  const columns = ["Step", "What happens", ...layers.map((l) => (twice(l.layer) ? `${SLIDE_COLUMNS[l.layer]}: ${l.label ?? l.id}` : SLIDE_COLUMNS[l.layer]))];
  const rows = data.frames.map((f, i) => [String(i + 1), f.caption ?? "", ...layers.map((l) => slideCell(l.layer, f.state?.[l.id]))]);
  const left = [...new Set(all.filter((l) => !Object.hasOwn(SLIDE_COLUMNS, l.layer)).map((l) => `a ${l.layer}`))];
  for (const f of data.frames) for (const l of layers) for (const k of Object.keys(UNSHOWN)) if (f.state?.[l.id]?.[k] !== undefined && (!Array.isArray(f.state[l.id][k]) || f.state[l.id][k].length > 0)) left.push(UNSHOWN[k]);
  const unshown = [...new Set(left)];
  return [
    "> [!STEPS]",
    `> ${cell(visual.alt)}`,
    ">",
    `> | ${columns.map(cell).join(" | ")} |`,
    `> |${columns.map(() => "---").join("|")}|`,
    ...rows.map((r) => `> | ${r.map(cell).join(" | ")} |`),
    ...(unshown.length === 0 ? [] : ["", `The walk on the page now also shows ${unshown.join(", ")}, which a table cannot: say them in "What happens".`]),
  ].join("\n");
}

/** Where a list's text has its commas outside backticks, double quotes, brackets, parentheses and braces; and its depth at the end. */
function scan(text) {
  const commas = [];
  let depth = 0;
  let quoted = false;
  let code = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (c === "`" && !quoted) code = !code;
    else if (code) continue;
    else if (c === '"') quoted = !quoted;
    else if (quoted) continue;
    else if ("([{".includes(c)) depth++;
    else if (")]}".includes(c)) depth--;
    else if (c === "," && depth === 0) commas.push(i);
  }
  return { commas, closed: depth === 0 && !quoted && !code };
}
const closed = (text) => scan(text).closed;
/** A list's text split at its commas outside backticks, quotes and brackets (`[main, sumSq(3, 4)]` has 2 cells). */
function splitTop(text) {
  const out = [];
  let start = 0;
  for (const i of scan(text).commas) {
    out.push(text.slice(start, i).trim());
    start = i + 1;
  }
  out.push(text.slice(start).trim());
  return out;
}
/** A Variables cell's `name = value` pairs: split at each "; " outside backticks. */
function pairsOf(text) {
  const out = [];
  let code = false;
  let start = 0;
  for (let i = 0; i < text.length; i++) {
    if (text[i] === "`") code = !code;
    else if (!code && text[i] === ";" && /\s/.test(text[i + 1] ?? "")) {
      out.push(text.slice(start, i).trim());
      start = i + 1;
    }
  }
  out.push(text.slice(start).trim());
  return out;
}
/** A value as written: the text inside backticks as it is, else trimmed. */
const unticked = (t) => /^`([^`]*)`$/.exec(t.trim())?.[1] ?? t.trim();

/** `[a, *b*, c]` as its cells, those in stars `active` and (a grid's) those in `_` on the `path`. */
function readCells(text, where) {
  const m = /^\[(.*)\]$/.exec(text.trim());
  if (m === null) throw new Error(`${where}: "${text}" is not a list in square brackets, like [5, *3*, 5]`);
  if (m[1].trim() === "") return { cells: [], active: [], path: [] };
  const cells = [];
  const active = [];
  const path = [];
  splitTop(m[1]).forEach((raw, i) => {
    let t = raw;
    const star = /^\*(.+)\*$/.exec(t);
    if (star !== null) {
      active.push(i);
      t = star[1];
    }
    const line = /^_(.+)_$/.exec(t);
    if (line !== null) {
      path.push(i);
      t = line[1];
    }
    cells.push(unticked(t));
  });
  return { cells, active, path };
}

/**
 * A writer's slides table (WRITER-GUIDE §6) read back as a frames@1 doc: the reference the converter
 * (scripts/content-from-docs.mjs, wave 2) follows, CONTENT-FORMAT §7a. Values come back as text; an empty cell is a
 * layer the frame does not show. Throws on a table it cannot read, naming the row.
 * @returns {{ alt: string, layers: { id: string, layer: string, label?: string }[], frames: { step: string, caption: string, state: Record<string, object> }[] }}
 */
export function parseSlidesTable(md) {
  const lines = md.split("\n").map((l) => l.replace(/^\s*>\s?/, ""));
  if (!/^\[!STEPS\]\s*$/i.test(lines[0]?.trim() ?? "")) throw new Error("a slides table starts with > [!STEPS]");
  const tableAt = lines.findIndex((l) => l.trim().startsWith("|"));
  if (tableAt === -1) throw new Error("a slides table needs a table: | Step | What happens | ... |");
  const alt = lines.slice(1, tableAt).map((l) => l.trim()).filter(Boolean).join(" ");
  const row = (l) =>
    l
      .trim()
      .replace(/^\|/, "")
      .replace(/(?<!\\)\|$/, "")
      .split(/(?<!\\)\|/)
      .map((c) => c.trim().replace(/\\\|/g, "|"));
  const table = [];
  for (const l of lines.slice(tableAt)) {
    if (!l.trim().startsWith("|")) break;
    table.push(l);
  }
  const [head, , ...body] = table.map(row);
  const kinds = Object.fromEntries(Object.entries(SLIDE_COLUMNS).map(([k, v]) => [v.toLowerCase(), k]));
  if (head?.[0]?.toLowerCase() !== "step" || head?.[1]?.toLowerCase() !== "what happens") throw new Error('a slides table\'s first columns are "Step" and "What happens"');
  const seen = {};
  const layers = head.slice(2).map((h) => {
    const m = /^([A-Za-z]+)(?::\s*(.+))?$/.exec(h);
    const layer = m === null ? undefined : kinds[m[1].toLowerCase()];
    if (layer === undefined) throw new Error(`column "${h}": a slides table's columns are ${Object.values(SLIDE_COLUMNS).join(", ")} (or "Array: <name>" when there are two)`);
    seen[layer] = (seen[layer] ?? 0) + 1;
    return { id: seen[layer] === 1 ? layer : `${layer}-${seen[layer]}`, layer, ...(m[2] === undefined ? {} : { label: m[2] }) };
  });
  const frames = body.map((cells, n) => {
    const where = `row ${n + 1}`;
    const state = {};
    layers.forEach((l, i) => {
      const text = cells[i + 2] ?? "";
      if (text === "") return;
      if (l.layer === "vars") {
        state[l.id] = {
          vars: pairsOf(text).map((pair) => {
            const at = pair.indexOf(" = ");
            if (at === -1) throw new Error(`${where}: "${pair}" is not name = value (pairs are separated by "; ")`);
            return { name: pair.slice(0, at).trim(), v: unticked(pair.slice(at + 3)) };
          }),
        };
      } else if (l.layer === "output") state[l.id] = { lines: text.split(/<br\s*\/?>/i).map(unticked) };
      else if (l.layer === "grid") {
        const rows = text.split(/<br\s*\/?>/i).map((r) => readCells(r, where));
        const active = rows.flatMap((r, i) => r.active.map((c) => [i, c]));
        const path = rows.flatMap((r, i) => r.path.map((c) => [i, c]));
        state[l.id] = { rows: rows.map((r) => r.cells), ...(active.length > 0 ? { active: active[0] } : {}), ...(path.length > 0 ? { path } : {}) };
      } else {
        const { cells: values, active } = readCells(text, where);
        const key = l.layer === "array" ? "cells" : "items";
        state[l.id] = { [key]: values, ...(active.length === 0 ? {} : { active: active.length === 1 ? active[0] : active }) };
      }
    });
    return { step: cells[0] ?? String(n + 1), caption: cells[1] ?? "", state };
  });
  return { alt, layers, frames };
}

/** An outcome as the verb after "can" / "Learn to": "can make ..." → "make ...", "knows ..." → "know ...". */
export function outcomeVerb(outcome) {
  const o = outcome.trim().replace(/^can /, "");
  if (o === outcome.trim() || /^(?:does|has|is)\b/.test(o)) {
    const [first, ...rest] = o.split(" ");
    const base = { does: "do", has: "have", is: "be" }[first] ?? first.replace(/ies$/, "y").replace(/(ss|sh|ch|x|z)es$/, "$1").replace(/([^s])s$/, "$1");
    return [base, ...rest].join(" ");
  }
  return o;
}

/** Text for a search page: no code marks, bold or emphasis; `lower_bound` keeps its `_`. */
const plain = (x) =>
  x
    .replace(/[`*]/g, "")
    .replace(/(^|[\s(])_(\S(?:.*?\S)?)_(?=[\s).,:;!?]|$)/g, "$1$2")
    .replace(/\s+/g, " ")
    .trim();
/** Words a cut title may not end on. */
const DANGLING_WORDS = new Set(["and", "or", "the", "a", "an", "to", "from", "of", "with", "in", "for", "by", "on", "at", "vs", "versus"]);
const SPACE = /\s/;
const isDanglingMark = (c) => SPACE.test(c) || ":,;-–—".includes(c);
const isLetter = (c) => (c >= "a" && c <= "z") || (c >= "A" && c <= "Z");

/**
 * `t` without what a cut title may not end on: spaces and `:`, `,`, `;`, dashes, and a word of DANGLING_WORDS after a
 * space (any case), as many as it ends with. Read back from the end, in time linear in `t`: the pattern this was,
 * /(?:[\s:,;\-–—]+|\s+(?:and|...))+$/i, nests a run of spaces in a repeat and backtracks exponentially on a run of tabs
 * (CodeQL js/redos, PR #137).
 */
export function withoutDangling(t) {
  let end = t.length;
  for (;;) {
    let marks = end;
    while (marks > 0 && isDanglingMark(t[marks - 1])) marks--;
    let word = marks;
    while (word > 0 && isLetter(t[word - 1])) word--;
    if (word === marks || word === 0 || !SPACE.test(t[word - 1]) || !DANGLING_WORDS.has(t.slice(word, marks).toLowerCase())) return t.slice(0, marks);
    end = word;
  }
}

/**
 * A title cut to `max` characters at a clean place: the longest part that ends before a ", ", ": ", " - " or " ("
 * outside brackets and fits, else the last whole word that fits (before an unclosed bracket); never in the middle of
 * a word or a bracket, never on "and" or a comma.
 */
export function cutTitle(name, max = 60) {
  if (name.length <= max) return name;
  const clean = (t) => withoutDangling(t).trim();
  const depth = (i) => [...name.slice(0, i)].reduce((d, c) => d + (c === "(" || c === "[" ? 1 : c === ")" || c === "]" ? -1 : 0), 0);
  const cuts = [...name.matchAll(/, |: | - | – | \(/g)].map((m) => m.index).filter((i) => i <= max && depth(i) === 0);
  const part = cuts.length > 0 ? clean(name.slice(0, Math.max(...cuts))) : "";
  if (part.length >= 25) return part;
  const space = name.lastIndexOf(" ", max);
  let words = name.slice(0, space > 0 ? space : max);
  if (depth(words.length) > 0) words = words.slice(0, words.lastIndexOf(words.includes(" (") ? " (" : " ["));
  return clean(words);
}

/**
 * A first draft of the search fields (CONTENT-FORMAT §2j), from the lesson's title, outcomes and tags, inside the
 * limits where the data allows: the brief keeps a better one written over it.
 */
export function seoDraft(lesson, moduleTitle) {
  const name = plain(lesson.title);
  const title = name.length + " in C++ and Java".length <= 60 ? `${name} in C++ and Java` : cutTitle(name);
  const outcomes = (lesson.outcomes ?? []).map((o) => outcomeVerb(plain(o)).replace(/\.$/, ""));
  const list = (xs) => (xs.length <= 1 ? xs.join("") : `${xs.slice(0, -1).join(", ")} and ${xs[xs.length - 1]}`);
  const tries = [3, 2, 1].map((n) => `Learn to ${list(outcomes.slice(0, n))} in C++ and Java.`).filter((d) => d.length <= 155);
  const short = name.length <= 120 ? name : cutTitle(name, 120);
  let description = tries[0] ?? (short.endsWith("?") ? `${short} Learn it in C++ and Java.` : `${short}, in C++ and Java.`);
  if (description.length < 120) {
    // The first ending that fits and brings it to 120, else the first that fits.
    const endings = [" With worked examples, common mistakes and a quick check.", " With worked examples, common mistakes, interview questions and a quick check.", " With worked examples and a quick check.", " With worked examples."];
    const fits = endings.filter((m) => description.length + m.length <= 155);
    description += fits.find((m) => description.length + m.length >= 120) ?? fits[0] ?? "";
  }
  const keywords = [...new Set([...(lesson.tags?.topics ?? []), ...(lesson.tags?.patterns ?? [])].map((t) => t.replace(/-/g, " ")))].slice(0, 6);
  if (moduleTitle !== undefined && keywords.length < 4) keywords.push(moduleTitle.toLowerCase().replace(/[:,]/g, ""));
  keywords.push("c++ and java");
  return { title, description, keywords: [...new Set(keywords)].slice(0, 8) };
}

/** The SEO block of a brief, as YAML lines with each field's length. */
export function seoBlock(seo) {
  return [
    "```yaml",
    `seo_title: ${JSON.stringify(seo.title)}   # ${seo.title.length} characters (at most 60)`,
    `seo_description: ${JSON.stringify(seo.description)}   # ${seo.description.length} characters (120-155)`,
    `seo_keywords: ${JSON.stringify(seo.keywords)}   # ${seo.keywords.length} (4-8)`,
    "```",
  ].join("\n");
}

/** The text between two marker lines of a brief, or null. */
const between = (md, from, to) => {
  const start = md.indexOf(from);
  const end = md.indexOf(to);
  if (start === -1 || end === -1 || end < start) return null;
  const inside = md.slice(start + from.length, end).trim();
  return inside === "" ? null : inside;
};
/** The angle a brief file already has (between its markers), or null. */
export function angleOf(md) {
  const angle = between(md, ANGLE_START, ANGLE_END);
  return angle === NO_ANGLE ? null : angle;
}
/** The SEO block a brief file already has (between its markers), or null: a refresh keeps it. */
export const seoOf = (md) => between(md, SEO_START, SEO_END);

/**
 * A chapter's brief, as Markdown.
 * @param {{ stage: string, module: object, chapter: object }} entry a chapter of the curriculum
 * @param {{ angle?: string | null, seo?: string | null, root?: string }} options the angle and SEO block to keep; the
 *   launch content's folder
 */
export function brief(entry, options = {}) {
  const { stage, module, chapter } = entry;
  const { lesson, lessonDir, problems } = launchContent(stage, chapter.slug, options.root ?? LAUNCH);
  if (lesson === null) throw new Error(`${stage}/${chapter.slug}: no lesson in content/launch to brief from`);
  const angle = options.angle ?? null;
  const total = Math.max(chapter.reading?.target_words ?? 0, LESSON_WORDS);
  const quiz = Math.min(QUIZ_MAX, Math.max(QUIZ_MIN, chapter.quiz_mcq ?? QUIZ_MIN));
  // Worked examples, 3 programs (6 code blocks) to a section at most: more example sections when the lesson has too few.
  const worked = chapter.worked_examples ?? 0;
  const exampleSections = Math.max(1, Math.ceil(worked / PROGRAMS_PER_SECTION));
  const planned = lesson.sections.map((s) => ({ ...s, added: false }));
  const have = planned.filter((s) => s.kind === "example").length;
  if (exampleSections > have) {
    const kindsNow = planned.map((s) => s.kind);
    const last = kindsNow.lastIndexOf("example");
    const at = last >= 0 ? last + 1 : kindsNow.lastIndexOf("concept") + 1 || planned.length - 1;
    const extra = Array.from({ length: exampleSections - have }, (_, k) => ({ kind: "example", heading: `More worked examples${k > 0 ? ` (${k + 1})` : ""}`, body: "", added: true }));
    planned.splice(at, 0, ...extra);
  }
  const kinds = planned.map((s) => s.kind);
  const words = sectionWords(kinds, total);
  const sections = planned.map((s, i) => ({ ...s, words: words[i], now: s.added ? 0 : countWords(text(s.body, lessonDir)) }));
  const nowWords = sections.reduce((n, s) => n + s.now, 0);
  const dryRuns = lesson.sections.flatMap((s) => (s.visual?.kind === "dry-run" ? [s.visual] : []));
  const tables = lesson.sections.flatMap((s) => (s.visual?.kind === "table" ? [s.visual] : []));
  const code = lesson.sections.flatMap((s) => (s.code ?? []).map((c) => ({ ...c, section: s.heading })));
  const levels = Object.entries(chapter.problems ?? {}).filter(([, n]) => n > 0);
  const seo = seoDraft(lesson, module.title_en);
  const out = [];
  out.push(`# Lesson brief: ${lesson.title}`);
  out.push("");
  out.push(`<!-- Made by scripts/content-briefs.mjs from docs/content/curriculum/dsa-cp.json and content/launch/${stage}/${chapter.slug}/. Change only the angle (between the angle lines); run \`node scripts/content-briefs.mjs --chapter ${chapter.slug}\` to refresh the rest. -->`);
  out.push("");
  if (angle === null) out.push("> [!WARNING]\n> Draft: the angle is not written yet. Do not send this brief to a writer until it is.\n");
  out.push("For the writer: read [WRITER-GUIDE.md](../../WRITER-GUIDE.md) once, then copy [templates/lesson.md](../../templates/lesson.md)");
  out.push("and [templates/quiz.md](../../templates/quiz.md) into a folder named after the chapter, and write. Simple English. This brief");
  out.push("says what this lesson needs; the guide says how every lesson is written.");
  out.push("");
  out.push("| | |");
  out.push("|---|---|");
  out.push(`| Chapter | \`${chapter.slug}\` (its address: never changes) |`);
  out.push(`| Where | ${stage}, module "${module.title_en ?? module.title}", after: ${(chapter.prereqs ?? []).map((p) => `\`${p}\``).join(", ") || "nothing"} |`);
  out.push(`| Words | about ${thousands(total)} of lesson text (code not counted; the page now has ${thousands(nowWords)}) |`);
  out.push(`| Sections | ${sections.length}, in the order below |`);
  out.push(`| Slides | ${chapter.visual_dry_run === true ? `yes: at least 1 dry run as a \`[!STEPS]\` table (§ Slides)` : "only if a walk helps; not required"} |`);
  out.push(`| Pictures | at least 1 concept picture: WebP or PNG, 1600 px wide or more, alt text and a caption (§ Pictures) |`);
  out.push(`| Code | C++ and Java, the same program in both, each one whole and runnable; worked examples: ${worked} or more, at most ${PROGRAMS_PER_SECTION} programs (${PROGRAMS_PER_SECTION * 2} code blocks) in a section${exampleSections > 1 ? `, so over ${exampleSections} \`example\` sections` : ""} |`);
  out.push(`| Quick check | ${quiz} questions in \`quiz.md\` |`);
  out.push(`| Asked in interviews | ${chapter.interview ?? "medium"} |`);
  out.push(`| Hand in | a folder or zip \`${chapter.slug}/\` with \`lesson.md\`, \`quiz.md\` and \`images/\` |`);
  out.push("");
  out.push("## After this lesson the learner can");
  out.push("");
  for (const o of lesson.outcomes ?? []) out.push(`- ${outcomeVerb(o)}`);
  out.push("");
  out.push("## Angle");
  out.push("");
  out.push(ANGLE_START);
  out.push(angle ?? NO_ANGLE);
  out.push(ANGLE_END);
  out.push("");
  out.push("## Sections and words");
  out.push("");
  out.push("Keep this order and these kinds; you may make a heading clearer. Each section starts `## [kind] Heading`.");
  out.push("");
  out.push("| # | Kind | Heading | Words | What goes in it |");
  out.push("|---|---|---|---|---|");
  const added = `New: ${worked} worked examples need ${exampleSections} example sections (at most ${PROGRAMS_PER_SECTION} programs in one).`;
  sections.forEach((s, i) => out.push(`| ${i + 1} | \`${s.kind}\` | ${cell(s.heading)} | ${s.words} | ${cell(`${KIND_WHAT[s.kind] ?? ""}${s.added ? ` ${added}` : ""}`)} |`));
  out.push("");
  out.push("## Slides");
  out.push("");
  if (dryRuns.length === 0) out.push(chapter.visual_dry_run === true ? "This chapter needs a dry run: walk the main example step by step as a `[!STEPS]` table (WRITER-GUIDE §6)." : "Not required. Add one only where a walk through the steps helps.");
  else {
    out.push(`The lesson on the page now has ${dryRuns.length === 1 ? "this walk" : "these walks"}. Keep the idea and make it better: every step one`);
    out.push("short sentence, the values after the step, 5-12 steps. The sentence above the table says what the whole walk shows.");
    out.push("One slides table in a section: Learn shows it at the end of its section, after the text and the programs.");
    for (const v of dryRuns) {
      const table = slidesTable(v);
      if (table === null) continue;
      out.push("");
      out.push(table);
    }
  }
  if (tables.length > 0) {
    out.push("");
    out.push(`Tables on the page now: ${tables.map((t) => `"${cell(t.alt)}"`).join("; ")}. Write them as Markdown tables.`);
  }
  out.push("");
  out.push("## Pictures");
  out.push("");
  out.push("At least 1 concept picture, as the angle says: what it shows, its alt text (what someone who cannot see it needs to know) and");
  out.push("its caption. WebP or PNG, at least 1600 px wide, at most 2 MB, light background, no words inside the picture, no SVG.");
  out.push("A drawing of data (an array, a table of values, a step-by-step walk) is a table or slides, not a picture.");
  out.push("");
  out.push("## Code");
  out.push("");
  out.push("Every program whole (it compiles and runs as it is), C++ first and then the same program in Java, each block marked");
  out.push("```` ```cpp run ```` / ```` ```java run ```` with its input and output blocks after it (WRITER-GUIDE §7).");
  if (code.length > 0) {
    out.push("The lesson on the page now runs these; keep what is good:");
    out.push("");
    for (const c of code) out.push(`- ${c.lang}: ${cell(c.caption ?? `a program in "${c.section}"`)}`);
  }
  const notes = [chapter.cpp_notes ? `C++: ${chapter.cpp_notes}` : null, chapter.java_notes ? `Java: ${chapter.java_notes}` : null].filter((x) => x !== null);
  if (notes.length > 0) {
    out.push("");
    out.push("The curriculum's notes on the two languages (in Hinglish; the angle says them in English):");
    out.push("");
    for (const n of notes) out.push(`- ${cell(n)}`);
  }
  out.push("");
  out.push("## Quick check");
  out.push("");
  out.push(`${quiz} questions, 4 options each, one right; each with a one-line "why". Test understanding, not a sentence from the lesson.`);
  if ((lesson.quiz ?? []).length > 0) {
    out.push("The questions on the page now (you may use an idea, in your own words):");
    out.push("");
    for (const q of lesson.quiz) out.push(`- ${cell(q.stem).slice(0, 140)}`);
  }
  out.push("");
  out.push("## The problems after this lesson");
  out.push("");
  out.push(`The learner practises these next (${levels.map(([l, n]) => `${l}: ${n}`).join(", ") || "none"}). Claude writes them; do not write them. Your examples should`);
  out.push("prepare the learner for them without solving one.");
  out.push("");
  for (const p of problems) out.push(`- \`${p.slug}\` (${p.level}): ${cell(p.title)}`);
  out.push("");
  out.push("## SEO");
  out.push("");
  out.push("Claude sets the search fields when your lesson comes in (English only: CONTENT-FORMAT §2j). They are here so your title");
  out.push("and first paragraph say the same thing in plain words. Suggest a better title if one comes to you.");
  out.push("");
  out.push(SEO_START);
  out.push(options.seo ?? seoBlock(seo));
  out.push(SEO_END);
  out.push("");
  out.push("## Before you hand it in");
  out.push("");
  out.push(`- [ ] About ${thousands(total)} words; every section of the table, in order, with its \`[kind]\`.`);
  out.push("- [ ] Simple English: short sentences, one idea in each, everyday words, no story about yourself, no links to other problem sites.");
  out.push(`- [ ] ${chapter.visual_dry_run === true ? "A dry run as a `[!STEPS]` table; " : ""}a cheat sheet (\`[summary]\`) and an interview section with 2 or more questions.`);
  out.push("- [ ] Every program runs, in C++ and in Java, and prints what you wrote under it.");
  out.push(`- [ ] At most ${PROGRAMS_PER_SECTION} programs (${PROGRAMS_PER_SECTION * 2} code blocks) and 1 slides table in a section.`);
  out.push("- [ ] Every picture in `images/`, WebP or PNG, 1600 px wide or more, with alt text and a caption.");
  out.push(`- [ ] \`quiz.md\` with ${quiz} questions.`);
  out.push("");
  return out.join("\n");
}

/** Where a chapter's brief lives. */
export const briefPath = (stage, slug, dir = BRIEFS) => join(dir, stage, `${slug}.md`);

/** The briefs index: every brief there is, and whether its angle is written. */
export function index(entries, dir = BRIEFS) {
  const rows = [];
  for (const e of entries) {
    const md = readIfThere(briefPath(e.stage, e.chapter.slug, dir));
    if (md === null) continue;
    const angle = angleOf(md);
    rows.push(`| ${e.stage} | [\`${e.chapter.slug}\`](${e.stage}/${e.chapter.slug}.md) | ${angle === null ? "draft (no angle)" : "ready"} |`);
  }
  return [
    "# Lesson briefs",
    "",
    "<!-- Made by scripts/content-briefs.mjs: run it again after adding a brief. -->",
    "",
    "One brief per chapter, for the owner's writers (tracker 142w; owner decision 11). How to write a lesson:",
    "[WRITER-GUIDE.md](../WRITER-GUIDE.md); the files to copy: [templates/](../templates/). DSA editorials have no brief: Claude",
    "writes them. Briefs are made from the curriculum and the content: `node scripts/content-briefs.mjs --chapter <slug>`.",
    "",
    "| Stage | Chapter | State |",
    "|---|---|---|",
    ...rows,
    "",
  ].join("\n");
}

/**
 * The command: writes (or checks) the briefs, returns the exit code. `options` (for tests): `out` and `err` for what
 * it prints, `dir` for the briefs folder, `root` for the launch content, `curriculum` for the curriculum.
 */
export function main(argv, options = {}) {
  const out = options.out ?? ((s) => process.stdout.write(s));
  const err = options.err ?? ((s) => process.stderr.write(s));
  const usage = (message) => {
    err(`${message}\nusage: node scripts/content-briefs.mjs (--chapter <slug> | --stage <S0-S5> | --all | --check) [--stdout]\n`);
    return 2;
  };
  const dir = options.dir ?? BRIEFS;
  const root = options.root ?? LAUNCH;
  const all = chapters(options.curriculum ?? read(CURRICULUM)).filter((e) => STAGES.includes(e.stage));
  let pick = null;
  let check = false;
  let stdout = false;
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === "--chapter") {
      const slug = argv[++i];
      const found = all.filter((e) => e.chapter.slug === slug);
      if (found.length === 0) return usage(`--chapter: no chapter "${slug}" in S0-S5 of the curriculum`);
      pick = [...(pick ?? []), ...found];
    } else if (a === "--stage") {
      const stage = argv[++i];
      if (!STAGES.includes(stage)) return usage(`--stage takes ${STAGES.join(", ")}`);
      pick = [...(pick ?? []), ...all.filter((e) => e.stage === stage)];
    } else if (a === "--all") pick = all;
    else if (a === "--check") check = true;
    else if (a === "--stdout") stdout = true;
    else return usage(`unknown argument ${a}`);
  }
  if (check) {
    const differ = [];
    for (const e of all) {
      const path = briefPath(e.stage, e.chapter.slug, dir);
      const now = readIfThere(path);
      if (now === null) continue;
      if (brief(e, { angle: angleOf(now), seo: seoOf(now), root }) !== now) differ.push(relative(ROOT, path));
    }
    const indexPath = join(dir, "README.md");
    const indexNow = readIfThere(indexPath);
    if (indexNow !== null && indexNow !== index(all, dir)) differ.push(relative(ROOT, indexPath));
    out(differ.length === 0 ? "every brief matches the curriculum and the content\n" : `out of date (run the generator for these): ${differ.join(", ")}\n`);
    return differ.length === 0 ? 0 : 1;
  }
  if (pick === null) return usage("say which briefs: --chapter <slug>, --stage <S0-S5> or --all");
  for (const e of pick) {
    const path = briefPath(e.stage, e.chapter.slug, dir);
    const before = readIfThere(path) ?? "";
    const md = brief(e, { angle: angleOf(before), seo: seoOf(before), root });
    if (stdout) out(md);
    else {
      mkdirSync(dirname(path), { recursive: true });
      writeFileSync(path, md);
      out(`wrote ${relative(ROOT, path)}\n`);
    }
  }
  if (!stdout) writeFileSync(join(dir, "README.md"), index(all, dir));
  return 0;
}

if (process.argv[1] !== undefined && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) process.exitCode = main(process.argv.slice(2));
