#!/usr/bin/env node
// Which question of ours each question of the waiting packs comes nearest to in what it is about (docs/hire/lanes/L7.md).
// The likeness check in the tests compares wording, and misses the same question asked in other words. This one gives
// rare words more weight, options and code among them, and looks through Learn's content (content/), the Library, and the
// packs beside one another. It proves nothing: a person reads the pairs it prints and decides. Run it before filing a pack.
//
//   npm run build && node scripts/library-near.mjs [--from 0.3] [pack or id ...]

import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { builtInLibrary } from "../packages/api/dist/library-content.js";
import { packDrafts, WAITING_PACKS } from "../packages/api/dist/library-packs.js";

const args = process.argv.slice(2);
const from = args.includes("--from") ? Number(args[args.indexOf("--from") + 1]) : 0.3;
const only = args.filter((a, i) => a !== "--from" && args[i - 1] !== "--from");

/** What a question says, and all it says, its options too. */
const texts = new Map();
const inEnglish = (v) => (typeof v === "string" ? v : typeof v?.en === "string" ? v.en : "");
function gather(value) {
  if (value === null || typeof value !== "object") return;
  if (Array.isArray(value)) return value.forEach(gather);
  for (const key of ["question", "stem", "prompt", "statement"]) {
    const text = inEnglish(value[key]);
    if (text.length < 15) continue;
    const options = Array.isArray(value.options) ? value.options.map((o) => inEnglish(o) || inEnglish(o?.text)).join(" ") : "";
    if (options !== "" || !texts.has(text)) texts.set(text, `${text} ${options}`);
  }
  Object.values(value).forEach(gather);
}
function read(folder) {
  for (const entry of readdirSync(folder, { withFileTypes: true })) {
    const path = join(folder, entry.name);
    if (entry.isDirectory()) read(path);
    else if (entry.name.endsWith(".json")) {
      try {
        gather(JSON.parse(readFileSync(path, "utf8")));
      } catch {
        // Not JSON after all: nothing of it to compare.
      }
    }
  }
}
read(fileURLToPath(new URL("../content/", import.meta.url)));
const whole = (q) => `${q.question.stem} ${(q.question.options ?? []).join(" ")}`;
for (const q of builtInLibrary()) texts.set(q.question.stem, whole(q));

const words = (text) => new Set(text.toLowerCase().match(/[\p{L}_][\p{L}\p{N}_]*|\p{N}+/gu) ?? []);
const waiting = WAITING_PACKS.flatMap((pack) => packDrafts(pack).map((q) => ({ pack: pack.name, id: q.id, stem: q.question.stem, words: words(whole(q)) })));
const all = [...[...texts].map(([stem, text]) => ({ stem, words: words(text) })), ...waiting];
const seenIn = new Map();
for (const t of all) for (const w of t.words) seenIn.set(w, (seenIn.get(w) ?? 0) + 1);
const weight = (w) => Math.log(all.length / seenIn.get(w)) ** 2;
const size = (set) => Math.sqrt([...set].reduce((n, w) => n + weight(w), 0));
for (const t of all) t.size = size(t.words);

const chosen = waiting.filter((q) => only.length === 0 || only.includes(q.pack) || only.includes(q.id));
let shown = 0;
for (const q of chosen) {
  let best = { score: 0, stem: "" };
  for (const t of all) {
    // Within a pack questions share their phrasing ("Choose the word that…"); there a reader sees both.
    if (t.pack === q.pack) continue;
    let shared = 0;
    for (const w of q.words) if (t.words.has(w)) shared += weight(w);
    const score = shared / (q.size * t.size || 1);
    if (score > best.score) best = { score, stem: t.stem };
  }
  if (best.score < from) continue;
  shown++;
  console.log(`${best.score.toFixed(2)} ${q.id}\n     ${best.stem.slice(0, 260).replace(/\s+/g, " ")}`);
}
console.log(`${shown} of ${chosen.length} are at ${from} or more, against ${texts.size} texts and the other packs. Read each pair.`);
