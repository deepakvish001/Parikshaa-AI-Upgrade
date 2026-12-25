#!/usr/bin/env node
// Puts the study plan `interview-patterns` (Coding interview patterns, tracker 160) into
// docs/content/curriculum/study-plans.json, from docs/content/curriculum/interview-patterns.json: a module per pattern,
// the problems we had and the new ones written for it (by chapter and number in content/launch/CLASSICS), easy to hard.
// A new one that is not written yet is left out and counted. Then run study-plans.mjs and learn-launch-course.mjs.
//
//   node scripts/interview-patterns.mjs

import { existsSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const CURRICULUM = join(ROOT, "docs", "content", "curriculum");
const LAUNCH = join(ROOT, "content", "launch");
const json = (file) => JSON.parse(readFileSync(file, "utf8"));

/** Every open problem's level and rating; and the pattern chapters' problems by chapter and number. */
const items = new Map();
const written = new Map();
const tracks = json(join(CURRICULUM, "language-tracks.json"));
const base = new Map(tracks.tracks.filter((t) => t.folder === "CLASSICS").flatMap((t) => t.modules.flatMap((m) => m.chapters.map((c, at) => [c.slug, at * 100]))));
for (const stage of readdirSync(LAUNCH))
  for (const chapter of existsSync(join(LAUNCH, stage, "manifest.json")) ? readdirSync(join(LAUNCH, stage)) : []) {
    const dir = join(LAUNCH, stage, chapter, "problems");
    if (!existsSync(dir)) continue;
    for (const slug of readdirSync(dir)) {
      const file = join(dir, slug, "item.json");
      if (!existsSync(file)) continue;
      const d = json(file);
      items.set(slug, [Number(String(d.level ?? "L1").slice(1)), d.rating ?? { easy: 1000, medium: 1400, hard: 1800 }[d.difficulty]]);
      if (stage === "CLASSICS") written.set(`${chapter}/${d.placement[0].position - base.get(chapter)}`, slug);
    }
  }

const { patterns } = json(join(CURRICULUM, "interview-patterns.json"));
let missing = 0;
const modules = patterns.map((p) => {
  const fresh = p.new.flatMap((n) => written.get(`${n.chapter}/${n.n}`) ?? (missing++, []));
  const order = (slug) => items.get(slug) ?? [9, 0];
  const problems = [...p.problems, ...fresh].map((slug, i) => ({ slug, i })).sort((a, b) => order(a.slug)[0] - order(b.slug)[0] || order(a.slug)[1] - order(b.slug)[1] || a.i - b.i);
  return { title: p.title, title_hg: p.title_hg, problems: problems.map((x) => x.slug) };
});
const file = join(CURRICULUM, "study-plans.json");
const doc = json(file);
const total = modules.reduce((n, m) => n + m.problems.length, 0);
const plan = {
  slug: "interview-patterns",
  group: "plan-interview",
  codeLang: null,
  title: "Coding interview patterns",
  title_hg: "Coding interview patterns",
  line: `${patterns.length} patterns, ${total} problems: every way an interview asks each one.`,
  line_hg: `${patterns.length} patterns, ${total} sawaal: interview har pattern ko jitne tareeke se poochta hai.`,
  tone: "ai",
  motif: "grid",
  label: "Patterns",
  modules,
};
const at = doc.plans.findIndex((p) => p.slug === plan.slug);
if (at >= 0) doc.plans[at] = plan;
else doc.plans.splice(2, 0, plan);
writeFileSync(file, JSON.stringify(doc, null, 1));
console.log(`${patterns.length} patterns, ${total} problems${missing === 0 ? "" : `, ${missing} not written yet`}`);
