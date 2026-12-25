#!/usr/bin/env node
// Writes content/launch/PLANS/manifest.json from docs/content/curriculum/study-plans.json: the study plans
// (docs/content/STUDY-PLANS.md). Each plan is a track of its own, `plan-<slug>`, that holds no problem of its own: its
// modules reuse problems the site has already. scripts/learn-launch-course.mjs writes their sheets of the catalog.
// It checks what no gate sees: every problem exists in content/launch, is not reserved for a timed test, and stands
// once in its plan.
//
//   node scripts/study-plans.mjs [--check]     --check: write nothing, fail when the manifest is not this script's

import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const LAUNCH = join(ROOT, "content", "launch");
const FILE = join(LAUNCH, "PLANS", "manifest.json");
const { plans } = JSON.parse(readFileSync(join(ROOT, "docs", "content", "curriculum", "study-plans.json"), "utf8"));

/** Every code problem of the launch content, and whether it is kept for a timed test. */
export function launchProblems() {
  const all = new Map();
  for (const stage of readdirSync(LAUNCH))
    for (const chapter of existsSync(join(LAUNCH, stage, "manifest.json")) ? readdirSync(join(LAUNCH, stage)) : []) {
      const dir = join(LAUNCH, stage, chapter, "problems");
      if (existsSync(dir)) for (const slug of readdirSync(dir)) if (existsSync(join(dir, slug, "item.json"))) all.set(slug, JSON.parse(readFileSync(join(dir, slug, "item.json"), "utf8")).reserved === true);
    }
  return all;
}

const known = launchProblems();
const wrong = [];
for (const p of plans) {
  const seen = new Set();
  for (const slug of p.modules.flatMap((m) => m.problems)) {
    if (!known.has(slug)) wrong.push(`${p.slug}: ${slug} is not in content/launch`);
    else if (known.get(slug)) wrong.push(`${p.slug}: ${slug} is reserved for a timed test`);
    if (seen.has(slug)) wrong.push(`${p.slug}: ${slug} twice`);
    seen.add(slug);
  }
}
if (wrong.length > 0) {
  console.error(wrong.join("\n"));
  process.exit(1);
}

const manifest = {
  schema: "parikshaa.content/bundle@1",
  manifest: {
    bundle_id: "study-plans",
    version: 1,
    title: "Study plans",
    author: { name: "Parikshaa content team", team: "Learn" },
    created_on: "2026-12-25",
    generated_with: "scripts/study-plans.mjs, from docs/content/curriculum/study-plans.json.",
    licence: { owner: "Parikshaa", terms: "All rights reserved. Written for Parikshaa; not for reuse outside it." },
    originality: {
      statement: "Every item is our own: a study plan is an order of our own problems, chosen by us, and holds no text or problem of any other site or book.",
      checks: ["scripts/study-plans.mjs (every problem is ours, open and once in its plan)"],
    },
    text_language: "en",
    languages: ["en", "hi-Latn"],
    tracks: plans.map((p) => ({
      slug: `plan-${p.slug}`,
      title: p.title,
      description: p.line,
      modules: p.modules.map((m) => m.title),
      reuse: p.modules.map((m) => ({ module: m.title, problems: m.problems })),
      translations: { "hi-Latn": { title: p.title_hg, description: p.line_hg, modules: p.modules.map((m) => m.title_hg) } },
    })),
  },
};
const text = `${JSON.stringify(manifest, null, 2)}\n`;
const now = existsSync(FILE) ? readFileSync(FILE, "utf8") : "";
if (process.argv.includes("--check")) {
  if (now !== text) {
    console.error("content/launch/PLANS/manifest.json is not what scripts/study-plans.mjs writes: run it");
    process.exit(1);
  }
} else {
  mkdirSync(dirname(FILE), { recursive: true });
  writeFileSync(FILE, text);
}
console.log(`${plans.length} study plans, ${plans.reduce((n, p) => n + p.modules.reduce((k, m) => k + m.problems.length, 0), 0)} places`);
