#!/usr/bin/env node
/**
 * Choice questions in a compact text form, one file a topic, made into mcq@1 items (docs/content/SESSION-BRIEF-MCQ.md; topics:
 * docs/content/curriculum/mcq-tracks.json).
 *
 *   node scripts/content-mcq.mjs card <topic>...              what a topic must cover
 *   node scripts/content-mcq.mjs build <file or folder>...    content/incoming/mcq/<topic>.txt, <topic>-2.txt, ... into content/launch
 *   node scripts/content-mcq.mjs blind <file or folder>...    the questions without their keys, for a second person to answer (stdout, JSON)
 *   node scripts/content-mcq.mjs marks <file> <answers.json>  {"<slug>": "<the option's text, or the number>"} against the keys
 *   node scripts/content-mcq.mjs manifest <APTITUDE|CORECS>   the folder's manifest.json
 *   node scripts/content-mcq.mjs status                       how many questions each topic has
 *
 * A question with a number for an answer (HLD Problems, docs/content/SESSION-BRIEF-HLD.md) has, in place of `--- options`, the keys
 * `answer:`, `tolerance:` (a number, or a share of the answer as `5%`), `unit:` and `unit_hg:`, a solver, and `--- mistakes`: the numbers
 * people get wrong and why. The build holds each of them outside the tolerance and lists them under the explanation.
 *
 * A passage is written once, with the first question that has it; the others of the file only name it (`passage: <id>`).
 *
 * The writer always gives the right option first; the build puts it in a place that comes from the slug, so that the four
 * places are used evenly and no writer's habit shows.
 */
import { createHash } from "node:crypto";
import { spawnSync } from "node:child_process";
import { existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { basename, dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const CURRICULUM = JSON.parse(readFileSync(join(ROOT, "docs", "content", "curriculum", "mcq-tracks.json"), "utf8"));
const LANGUAGE = JSON.parse(readFileSync(join(ROOT, "docs", "content", "curriculum", "language-tracks.json"), "utf8"));
const EN = { understand: "Understand", plan: "Plan", solve: "Solve", check: "Check" };
const HG = { understand: "Samjho", plan: "Plan", solve: "Hal", check: "Jaancho" };
const STEPS = Object.keys(EN);
const PARTS = new Set(["stem", "stem_hg", "options", "options_hg", "mistakes", "why", "why_hg", "solver", "card", "card_hg", "shortcut", "shortcut_hg", "passage", "passage_hg", ...STEPS, ...STEPS.map((s) => `${s}_hg`)]);

class McqError extends Error {}
const bad = (message) => {
  throw new McqError(message);
};

/** A topic by its slug: its section, track and place. */
export function topic(slug) {
  for (const track of CURRICULUM.tracks)
    for (const section of track.sections)
      for (const t of section.topics) if (t.slug === slug) return { ...t, section: t.section ?? section.id, prefix: section.prefix, folder: track.folder, track };
  // A chapter of choice questions in a language track (FDE, LLD and HLD Problems): its questions stand in the track, in order.
  for (const track of LANGUAGE.tracks)
    for (const module of track.modules)
      for (const [at, c] of (module.chapters ?? []).entries())
        if (c.slug === slug && c.language === "mcq")
          return { slug, title: c.title, title_hg: c.title_hg, questions: c.problems, cover: c.cover.join("; "), section: { lld: "cs-lld", hld: "sd-hld" }[track.family] ?? track.family, prefix: track.prefix, folder: join(track.folder, c.slug, "problems"), track, module: module.title, base: at * 100 };
  return bad(`no topic ${slug} in mcq-tracks.json, and no chapter of choice questions of that name in language-tracks.json`);
}

const sources = (path) =>
  statSync(path).isDirectory()
    ? readdirSync(path)
        .filter((f) => f.endsWith(".txt"))
        .sort()
        .map((f) => join(path, f))
    : [path];
const topicOf = (file) => topic(basename(file, ".txt").replace(/-\d+$/, ""));

/** A brief written once in a file, for every question that names it. */
function shared(questions) {
  const all = new Map();
  for (const q of questions) {
    const id = q.keys.passage;
    if (id === undefined) continue;
    const own = { passage: q.parts.passage, passage_hg: q.parts.passage_hg };
    if (own.passage !== undefined) {
      if (all.has(id)) bad(`question ${q.at}: the passage ${id} is written twice; the later questions only name it`);
      all.set(id, own);
    } else if (all.has(id)) for (const [k, v] of Object.entries(all.get(id))) if (v !== undefined) q.parts[k] = v;
  }
  return questions;
}

/** The questions of a file: `=== q`, its `key: value` lines, then `--- part` blocks. */
export function parse(text) {
  const questions = text
    .replace(/\r\n/g, "\n")
    .split(/^=== q\s*$/m)
    .slice(1)
    .map((body, i) => {
      const [head, ...blocks] = body.split(/^--- /m);
      const q = { at: i + 1, keys: {}, parts: {} };
      for (const row of head.split("\n").filter((r) => r.trim() !== "")) {
        const m = /^([a-z_]+): ?(.*)$/.exec(row) ?? bad(`question ${i + 1}: "${row.slice(0, 60)}" is not "key: value"`);
        q.keys[m[1]] = m[2].trim();
      }
      for (const b of blocks) {
        const end = b.indexOf("\n");
        const name = (end < 0 ? b : b.slice(0, end)).trim();
        if (!PARTS.has(name)) bad(`question ${i + 1}: "--- ${name}" is not a part`);
        if (name in q.parts) bad(`question ${i + 1}: "--- ${name}" twice`);
        q.parts[name] = end < 0 ? "" : b.slice(end + 1).trim();
      }
      return q;
    });
  return shared(questions);
}

const NUMBER = /^-?\d+(\.\d+)?$/;
const WRONG = { en: "**If you got another number**", hg: "**Agar tumhara number alag aaya**" };
/** A number as a person writes it: 1,200 and 0.75. */
const said = (n) => n.toLocaleString("en-US", { maximumFractionDigits: 6 });

/** A question whose answer is a number: the key, how far off is still right, and the mistakes, all of them outside it. */
function numeric(q, say) {
  const k = q.keys;
  if (!NUMBER.test(k.answer)) say(`answer: "${k.answer}" is not a plain number (no commas, no unit)`);
  if (!k.unit) say('no "unit:": what the number counts ("requests per second")');
  if (!k.unit_hg) say('no "unit_hg:": the unit in Hinglish (the same words when they are English terms)');
  if (!q.parts.solver) say("no solver: every question with a number has one");
  const answer = Number(k.answer);
  const share = /^(\d+(?:\.\d+)?)%$/.exec(k.tolerance ?? "");
  if (share === null && !/^\d+(\.\d+)?$/.test(k.tolerance ?? "")) say('tolerance: a number, or a share of the answer ("5%")');
  const tolerance = share === null ? Number(k.tolerance) : Number(((Math.abs(answer) * Number(share[1])) / 100).toPrecision(6));
  const rows = (q.parts.mistakes ?? "").split("\n").filter((r) => r.trim() !== "");
  if (rows.length < 2 || rows.length > 4) say(`${rows.length} mistakes; 2 to 4, "- <number> :: the mistake :: the mistake in Hinglish"`);
  const mistakes = rows.map((r) => {
    const [n, en, hg] = r.replace(/^- /, "").split(" :: ").map((x) => x.trim());
    if (!NUMBER.test(n) || !en || !hg) say(`mistakes: "${r.slice(0, 60)}" is not "- <number> :: the mistake :: the mistake in Hinglish"`);
    if (Math.abs(Number(n) - answer) <= tolerance * 1.000001) say(`the mistake ${n} is within the tolerance (${answer} ± ${tolerance}): it would be marked right`);
    return { n: Number(n), en, hg };
  });
  const list = (lang) => `\n\n${WRONG[lang]}\n\n${mistakes.map((m) => `- ${said(m.n)}: ${m[lang]}`).join("\n")}`;
  return { answer, tolerance, unit: k.unit, unitHg: k.unit_hg, list };
}

const spread = (slug, n) => createHash("sha256").update(slug).digest()[0] % n;
const front = (text, where) => {
  const m = /^([\s\S]+?)\s*::\s*([\s\S]+)$/.exec(text) ?? bad(`${where}: "front :: back"`);
  return { front: m[1].trim(), back: m[2].trim() };
};

const SETUPS = {
  c: ["main.c", ["gcc", "-std=c17", "-O2", "-Wall", "-o", "main", "main.c"], ["./main"]],
  cpp: ["main.cpp", ["g++", "-std=c++17", "-O2", "-Wall", "-o", "main", "main.cpp"], ["./main"]],
  java: ["Main.java", ["javac", "Main.java"], ["java", "Main"]],
  python: ["main.py", null, ["python3", "-I", "main.py"]],
  javascript: ["main.js", null, ["node", "main.js"]],
};
const plain = (text) => text.replace(/`/g, "").replace(/\s+/g, " ").trim();

/** The program in the stem's first fence, run: the right option is what it prints (its lines joined by a space), or says that it does not compile. */
function ran(stem, lang, right, say) {
  const [file, compile, run] = SETUPS[lang] ?? say(`run: ${lang} is not one of ${Object.keys(SETUPS).join(", ")}`);
  const source = /```[a-z+]*\n([\s\S]*?)\n```/.exec(stem)?.[1] ?? say("run: the stem has no fenced program");
  const dir = mkdtempSync(join(tmpdir(), "mcq-"));
  try {
    writeFileSync(join(dir, file), source);
    const go = ([cmd, ...args]) => spawnSync(cmd, args, { cwd: dir, encoding: "utf8", timeout: 20_000 });
    const made = compile === null ? null : go(compile);
    if (made !== null && made.status !== 0) {
      if (!/compil/i.test(right)) say(`the program does not compile: ${made.stderr.split("\n")[0]}`);
      return;
    }
    const r = go(run);
    if (plain(r.stdout) !== plain(right)) say(`the program prints "${plain(r.stdout).slice(0, 80)}"${r.status === 0 ? "" : ` and ends with ${r.status}`}, the right option is "${right}"`);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}

/** One question as its item. */
export function item(q, t) {
  const k = q.keys;
  const p = q.parts;
  const at = `question ${q.at} (${k.slug ?? "no slug"})`;
  const say = (m) => bad(`${at}: ${m}`);
  for (const key of ["slug", "title", "title_hg", "level", "time", "patterns"]) if (!k[key]) say(`no "${key}:"`);
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(k.slug) || !k.slug.startsWith(t.prefix) || k.slug.length > 80) say(`the slug starts with ${t.prefix}, small letters and hyphens, at most 80`);
  if (!["easy", "medium", "hard"].includes(k.level)) say("level is easy, medium or hard");
  if (!p.stem) say("no stem");
  const verbal = t.section === "aptitude-verbal";
  const aptitude = t.section.startsWith("aptitude-");
  if (!verbal && !p.stem_hg) say("no stem_hg");
  const num = k.answer === undefined ? null : numeric(q, say);
  if (num !== null && p.options !== undefined) say("options and an answer: keep one");
  // Options: the right one first ("* text"), then the wrong ones ("- text :: the mistake :: the mistake in Hinglish").
  const rows = (p.options ?? "").split("\n").filter((r) => r.trim() !== "");
  if (num === null && (rows.length < 4 || rows.length > 5)) say(`${rows.length} options; 4 or 5, a line each`);
  if (num === null && (!rows[0].startsWith("* ") || rows.slice(1).some((r) => !r.startsWith("- ")))) say('options: the first line is the right one, "* text"; the others "- text :: mistake :: mistake in Hinglish"');
  const given = rows.map((r, i) => {
    const [text, mistake, hg] = r.slice(2).split(" :: ").map((x) => x.trim());
    if (i > 0 && (!mistake || !hg)) say(`option "${text}": say the mistake that leads to it, in English and in Hinglish`);
    return { text, mistake, hg, right: i === 0 };
  });
  if (new Set(given.map((o) => o.text.toLowerCase())).size !== given.length) say("two options are the same");
  if (given.some((o) => /\b(all|none|both|any) of (the )?(above|these)|^option [a-e]\b/i.test(o.text))) say('no "all of these", "none of these", "both A and B": options move');
  const textsHg = p.options_hg === undefined ? null : p.options_hg.split("\n").filter((r) => r.trim() !== "").map((r) => r.replace(/^[*-] /, "").trim());
  if (t.section === "sd-hld" && num === null && textsHg === null && given.some((o) => /[a-z]{3,}(\s+[a-z]+){2,}/i.test(o.text.replace(/`[^`]*`/g, "")))) say('no "--- options_hg": a line for each option, in the same order');
  if (textsHg !== null && textsHg.length !== given.length) say("options_hg: a line for each option, in the same order");
  const lengths = given.map((o) => o.text.length);
  if (lengths[0] > 40 && lengths[0] > 1.6 * Math.max(...lengths.slice(1))) say("the right option is much longer than the others: it gives itself away");
  const correct = num === null ? spread(k.slug, given.length) : 0;
  const order = given.slice(1);
  if (num === null) order.splice(correct, 0, given[0]);
  const hgOf = (o) => (textsHg === null ? o.text : textsHg[given.indexOf(o)]);
  const lettered = /\b(option|choice) ?\(?[A-E1-5]\)?\b/i;
  const explain = (words, suffix) => {
    if (!aptitude) return p[`why${suffix}`] ?? say(`no "--- why${suffix}"`);
    return STEPS.map((s) => `### ${words[s]}\n${p[`${s}${suffix}`] ?? say(`no "--- ${s}${suffix}"`)}`).join("\n\n");
  };
  const explanation = `${explain(EN, "")}${num?.list("en") ?? ""}`;
  const explanationHg = `${explain(HG, "_hg")}${num?.list("hg") ?? ""}`;
  if (lettered.test(explanation) || lettered.test(explanationHg)) say("the explanation names an option by a letter or number: options move, quote its text");
  const computed = ["aptitude-quant"].includes(t.section);
  if (computed && !p.solver) say("no solver: every quant question has one");
  if (p.solver) {
    const r = spawnSync("python3", ["-I", "-c", p.solver], { input: "{}", encoding: "utf8", timeout: 10_000 });
    let answer;
    try {
      answer = JSON.parse(r.stdout.trim().split("\n").pop()).answer;
    } catch {
      say(`the solver prints no answer: ${(r.stderr || r.stdout).trim().split("\n").pop()}`);
    }
    if (num !== null) {
      if (typeof answer !== "number") say(`the solver's answer is ${JSON.stringify(answer)}, not a number`);
      // The key may be rounded, but it stays well inside what a learner may type.
      if (Math.abs(answer - num.answer) > Math.max(num.tolerance / 4, 1e-9)) say(`the solver says ${answer}, the key is ${num.answer} ± ${num.tolerance}`);
    } else if (String(answer).trim() !== given[0].text) say(`the solver says "${answer}", the right option is "${given[0].text}"`);
  }
  if (k.run) ran(p.stem, k.run, given[0].text, say);
  else if (/-output-/.test(t.slug)) say('no "run: <c|cpp|java|python|javascript>": the build runs the program and holds the right option to what it prints');
  if (!p.card || !p.card_hg) say('no "--- card" or "--- card_hg" ("front :: back")');
  if ((p.passage === undefined) !== (k.passage === undefined)) say('a passage has "passage: <id>" and, once in the file, "--- passage" (its first line the title)');
  if (t.section === "sd-hld" && p.passage !== undefined && p.passage_hg === undefined) say('no "--- passage_hg"');
  if (t.section === "sd-hld" && !k.topics) say('no "topics:": one to three plain topics ("caching, sharding")');
  const passage = (text) => {
    const [title, ...rest] = text.split("\n");
    return { id: k.passage, title: title.trim(), text: rest.join("\n").trim() };
  };
  const wrong = (key) => order.flatMap((o, i) => (o.right ? [] : [{ option: i, mistake: o[key] }]));
  const kept = [...(p.stem_hg ? [] : ["stem"]), ...(p.passage && !p.passage_hg ? ["passage.title", "passage.text"] : [])];
  const topics = () => {
    if (t.module === undefined) return [t.slug];
    if (t.track.family === "hld") return ["system-design", ...k.topics.split(",").map((x) => x.trim())];
    return [t.track.family === "lld" ? "design-patterns" : t.track.folder === "F0" ? "customer-work" : "cases"];
  };
  return {
    schema: "parikshaa.content/mcq@1",
    slug: k.slug,
    version: 1,
    title: k.title,
    tier: "public",
    text_language: "en",
    difficulty: k.level,
    section: t.section,
    topic: t.slug,
    tags: { topics: topics(), patterns: k.patterns.split(",").map((x) => x.trim()) },
    authoring: { author: "Parikshaa content team", generated_with: "ai+human", originality: "Written for Parikshaa: own numbers, story and explanation; no text from any question bank.", review: { state: "self-checked" } },
    ...(t.module === undefined ? {} : { placement: [{ track: t.track.slug, module: t.module, position: t.base + q.at }] }),
    kind: num === null ? "mcq" : "numeric",
    ...(p.passage ? { passage: passage(p.passage) } : {}),
    stem: p.stem,
    ...(num === null ? { options: order.map((o) => o.text), correct } : { answer: num.answer, tolerance: num.tolerance, unit: num.unit }),
    explanation,
    ...(num === null ? { distractors: wrong("mistake") } : {}),
    ...(p.shortcut ? { shortcut: p.shortcut } : {}),
    time_target_sec: Number(k.time),
    ...(p.solver ? { solver: `${p.solver}\n` } : {}),
    revision_card: front(p.card, `${at}: card`),
    translations: {
      "hi-Latn": {
        title: k.title_hg,
        ...(kept.length > 0 ? { keep_base: kept } : {}),
        ...(p.stem_hg ? { stem: p.stem_hg } : { stem: p.stem }),
        ...(p.passage ? { passage: passage(p.passage_hg ?? p.passage) } : {}),
        ...(num === null ? { options: order.map(hgOf) } : { unit: num.unitHg }),
        explanation: explanationHg,
        ...(num === null ? { distractors: wrong("hg") } : {}),
        ...(p.shortcut ? { shortcut: p.shortcut_hg ?? say('no "--- shortcut_hg"') } : {}),
        revision_card: front(p.card_hg, `${at}: card_hg`),
      },
    },
  };
}

export function manifest(folder) {
  const track = CURRICULUM.tracks.find((t) => t.folder === folder) ?? bad(`no folder ${folder} in mcq-tracks.json`);
  return {
    schema: "parikshaa.content/bundle@1",
    manifest: {
      bundle_id: track.slug,
      version: 1,
      title: track.title,
      author: { name: "Parikshaa content team", team: "Learn" },
      created_on: "2026-12-25",
      generated_with: "Written by an AI coding assistant in a compact form (docs/content/SESSION-BRIEF-MCQ.md), answered again without the key, and checked with scripts/content-validate.mjs; for the owner's review.",
      licence: { owner: "Parikshaa", terms: "All rights reserved. Written for Parikshaa; not for reuse outside it." },
      originality: {
        statement: "Every question is our own: numbers, stories, passages, options and explanations were written for Parikshaa. Classic ideas are used, never another site's, book's or company's text.",
        checks: ["scripts/content-validate.mjs (schema, languages, solver, duplicate check)", "answered by a second reader without the key"],
      },
      text_language: "en",
      languages: ["en", "hi-Latn"],
      tracks: [],
    },
  };
}

function main([command, ...rest]) {
  if (command === "card") {
    for (const slug of rest) {
      const t = topic(slug);
      console.log(`${t.slug} (${t.section}): ${t.title} / ${t.title_hg}\n  ${t.questions} questions, slugs start with ${t.prefix}; levels about 30% easy, 45% medium, 25% hard, in that order\n  cover: ${t.cover}`);
    }
    return 0;
  }
  if (command === "manifest") {
    const file = join(ROOT, "content", "launch", rest[0], "manifest.json");
    mkdirSync(dirname(file), { recursive: true });
    writeFileSync(file, `${JSON.stringify(manifest(rest[0]), null, 2)}\n`);
    console.log(`wrote ${file}`);
    return 0;
  }
  if (command === "status") {
    let have = 0;
    let want = 0;
    for (const track of CURRICULUM.tracks)
      for (const s of track.sections)
        for (const t of s.topics) {
          const dir = join(ROOT, "content", "launch", track.folder, t.slug);
          const n = existsSync(dir) ? readdirSync(dir).filter((d) => existsSync(join(dir, d, "item.json"))).length : 0;
          have += n;
          want += t.questions;
          if (n !== t.questions) console.log(`${s.id} ${t.slug} ${n}/${t.questions}`);
        }
    console.log(`${have} of ${want}`);
    return 0;
  }
  if (command === "blind") {
    const out = rest.flatMap((x) => sources(resolve(x))).flatMap((file) => {
      const t = topicOf(file);
      return parse(readFileSync(file, "utf8")).map((q) => {
        const i = item(q, t);
        return { slug: i.slug, ...(i.passage ? { passage: i.passage.text } : {}), stem: i.stem, ...(i.kind === "numeric" ? { unit: i.unit, note: "answer with a number" } : { options: i.options }) };
      });
    });
    console.log(JSON.stringify(out, null, 1));
    return 0;
  }
  if (command === "marks") {
    const answers = JSON.parse(readFileSync(rest[1], "utf8"));
    let wrong = 0;
    for (const file of sources(resolve(rest[0])))
      for (const q of parse(readFileSync(file, "utf8"))) {
        const i = item(q, topicOf(file));
        if (i.kind === "numeric") {
          const typed = Number(String(answers[i.slug] ?? "").replace(/,/g, "") || Number.NaN);
          if (Math.abs(typed - i.answer) <= i.tolerance) continue;
          wrong++;
          console.log(`${i.slug}: key ${i.answer} ± ${i.tolerance} ${i.unit}, the second reader "${answers[i.slug] ?? "nothing"}"`);
          continue;
        }
        if (answers[i.slug] === i.options[i.correct]) continue;
        wrong++;
        console.log(`${i.slug}: key "${i.options[i.correct]}", the second reader "${answers[i.slug] ?? "nothing"}"`);
      }
    console.log(`${wrong} to settle`);
    return 0;
  }
  if (command !== "build") bad("usage: content-mcq.mjs card <topic>... | build <file>... | blind <file>... | marks <file> <answers.json> | manifest <folder> | status");
  let failed = 0;
  let made = 0;
  for (const file of rest.flatMap((x) => sources(resolve(x)))) {
    const t = topicOf(file);
    for (const q of parse(readFileSync(file, "utf8")))
      try {
        const it = item(q, t);
        const dir = join(ROOT, "content", "launch", t.folder, ...(t.module === undefined ? [t.slug] : []), it.slug);
        mkdirSync(dir, { recursive: true });
        writeFileSync(join(dir, "item.json"), `${JSON.stringify(it, null, 2)}\n`);
        made++;
      } catch (e) {
        if (!(e instanceof McqError)) throw e;
        failed++;
        console.error(`${basename(file)}: ${e.message}`);
      }
  }
  console.log(`${made} built${failed === 0 ? "" : `, ${failed} not`}`);
  return failed === 0 ? 0 : 1;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  try {
    process.exitCode = main(process.argv.slice(2));
  } catch (e) {
    if (!(e instanceof McqError)) throw e;
    console.error(e.message);
    process.exitCode = 1;
  }
}
