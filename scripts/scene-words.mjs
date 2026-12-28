#!/usr/bin/env node
/**
 * The Hinglish of the short names in ML problems' pictures (packages/core/src/scene.ts): axis names, readouts' names and
 * the words of a control. A writer gives them in English; docs/content/tools/scene-words.json says each in Hinglish.
 *
 *   node scripts/scene-words.mjs <folder>...          list the names the dictionary does not have; exit 1 if there is one
 *   node scripts/scene-words.mjs --write <folder>...  put the Hinglish into each item.json (a second run changes nothing)
 *   node scripts/scene-words.mjs --check              the dictionary itself: Latin letters, the same numbers, lengths
 *
 * A word that means another thing in one problem has its own line there: "ml-one-step-down-the-slope: right" (a side, where
 * "right" elsewhere is correct).
 *
 * content-compact.mjs does the same when it builds an item, so a rebuild keeps them. A name the writer gave in both
 * languages stays as it is; one that is the same in both (`loss`, `sigmoid`) stays a plain string, and is in the
 * dictionary so that the list does not name it. Nothing else of a scene changes, and the page's own guard checks each one.
 */
import { existsSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const FILE = join(dirname(fileURLToPath(import.meta.url)), "..", "docs", "content", "tools", "scene-words.json");
export const readWords = () => (existsSync(FILE) ? JSON.parse(readFileSync(FILE, "utf8")) : {});

/** Whether a name has a word to say in another language: not a number, a letter or a formula of single letters. */
export const hasWord = (name) => /[A-Za-z]{2}/.test(name);

const capital = (s) => s.charAt(0).toUpperCase() + s.slice(1);
/** A name in Hinglish, this problem's own first; undefined when the dictionary has it neither as written nor with its first letter small. */
export function inHinglish(name, words, slug = "") {
  const small = name.charAt(0).toLowerCase() + name.slice(1);
  for (const at of [`${slug}: `, ""]) {
    if (Object.hasOwn(words, at + name)) return words[at + name];
    if (small !== name && Object.hasOwn(words, at + small)) return capital(words[at + small]);
  }
  return undefined;
}

/** The scene with its names in both languages where the dictionary has them, and the names it does not have. */
export function withWords(doc, words, slug) {
  const missing = new Set();
  const both = (name) => {
    if (typeof name !== "string" || !hasWord(name)) return name;
    const hg = inHinglish(name, words, slug);
    if (hg === undefined) missing.add(name);
    return hg === undefined || hg === name ? name : { en: name, "hi-Latn": hg };
  };
  const axes = (p) => {
    if (p.type !== "plot") return p;
    const out = { ...p };
    for (const key of ["xLabel", "yLabel"]) if (p[key] !== undefined) out[key] = both(p[key]);
    return out;
  };
  return {
    doc: {
      ...doc,
      controls: doc.controls.map((c) => ({ ...c, values: c.values.map(both) })),
      scenes: doc.scenes.map((s) => ({ ...s, frames: s.frames.map((f) => ({ ...f, ...(f.readouts === undefined ? {} : { readouts: f.readouts.map((r) => ({ ...r, label: both(r.label) })) }), panels: f.panels.map(axes) })) })),
    },
    missing: [...missing],
  };
}

const digits = (s) => (s.match(/\d+(?:\.\d+)?/g) ?? []).join(" ");
/** What is wrong with a dictionary: one line each. */
export function wordProblems(words) {
  const out = [];
  for (const [key, hg] of Object.entries(words)) {
    const en = key.replace(/^ml-[a-z0-9-]+: /, "");
    if (typeof hg !== "string" || hg.trim() !== hg || hg === "") out.push(`"${en}": no Hinglish`);
    else if (/[\u0900-\u097f<>]/.test(hg)) out.push(`"${en}": "${hg}" is not in Latin letters`);
    else if (digits(en).split(" ").sort().join(" ") !== digits(hg).split(" ").sort().join(" ")) out.push(`"${en}": "${hg}" has other numbers`);
    else if (hg.length > 40) out.push(`"${en}": "${hg}" is longer than 40 letters`);
  }
  return out;
}

const items = (path) =>
  readdirSync(path, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? items(join(path, e.name)) : e.name === "item.json" ? [join(path, e.name)] : []));

async function main(argv) {
  const words = readWords();
  const wrong = wordProblems(words);
  if (wrong.length > 0) {
    console.error(wrong.join("\n"));
    return 1;
  }
  if (argv.includes("--check")) return void console.log(`${Object.keys(words).length} names`);
  const { guardScene } = await import("../packages/core/dist/scene.js");
  const write = argv.includes("--write");
  const missing = new Map();
  let changed = 0;
  let failed = 0;
  for (const file of argv.filter((a) => !a.startsWith("--")).flatMap((p) => items(resolve(p)))) {
    const text = readFileSync(file, "utf8");
    const item = JSON.parse(text);
    for (const v of item.visuals ?? []) {
      if (v.kind !== "scene") continue;
      const done = withWords(v.data, words, item.slug);
      for (const name of done.missing) missing.set(name, item.slug);
      const before = JSON.stringify(v.data);
      const after = JSON.stringify(done.doc);
      if (!write || before === after) continue;
      const checked = guardScene(done.doc);
      // The scene is one line of the file, as content-compact.mjs writes it: only that line changes. Another program may
      // have written its numbers another way (1.0), so the line is known by what it says.
      const lines = text.split("\n");
      const at = lines.flatMap((line, i) => {
        const m = /^(\s*"data": )(\{"schema": ?"parikshaa\.visual\/scene@.*\})(,?)$/.exec(line);
        return m !== null && JSON.stringify(JSON.parse(m[2])) === before ? [{ i, m }] : [];
      });
      if (!checked.ok || at.length !== 1) {
        failed++;
        console.error(`${item.slug}: ${checked.ok ? "its scene is not on one line as the build writes it" : checked.error}`);
        continue;
      }
      lines[at[0].i] = `${at[0].m[1]}${after}${at[0].m[3]}`;
      writeFileSync(file, lines.join("\n"));
      changed++;
    }
  }
  for (const [name, slug] of [...missing].sort(([a], [b]) => (a < b ? -1 : 1))) console.log(`${JSON.stringify(name)}  ${slug}`);
  console.log(`${missing.size} names without Hinglish${write ? `, ${changed} scenes changed` : ""}`);
  return missing.size + failed > 0 ? 1 : 0;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) process.exitCode = await main(process.argv.slice(2));
