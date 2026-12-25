#!/usr/bin/env node
// Writes content/launch/COMPANIES/manifest.json: the company-style mocks (docs/content/STUDY-PLANS.md), from
// docs/content/curriculum/company-mocks.json and the slots files their sessions wrote
// (docs/content/curriculum/slots/mocks-<company>-*.json; `content-compact.mjs slots`). One track, `company-mocks`, a
// module per company and no problem placed in it: its problems are reserved and met only in a mock. Each mock is a
// practice contest (`kind: "contest"`). A company whose slots are not all written is left out, and named.
//
//   node scripts/company-mocks.mjs [--check]     --check: write nothing, fail when something is missing or stale

import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const HOME = join(ROOT, "content", "launch", "COMPANIES");
const FILE = join(HOME, "manifest.json");
const SLOTS = join(ROOT, "docs", "content", "curriculum", "slots");
const json = (file) => JSON.parse(readFileSync(file, "utf8"));
const { companies } = json(join(ROOT, "docs", "content", "curriculum", "company-mocks.json"));

const wrong = [];
const used = new Map();
const ready = companies.flatMap((c) => {
  const slugs = new Map();
  for (const f of readdirSync(SLOTS).filter((x) => new RegExp(`^mocks-${c.slug}-\\d+-\\d+\\.json$`).test(x))) for (const [n, x] of Object.entries(json(join(SLOTS, f)))) slugs.set(Number(n), x.slug);
  const slots = c.tests.flatMap((t) => t.slots.map((s) => ({ ...s, test: t.id })));
  const missing = slots.map((_, i) => i + 1).filter((n) => !slugs.has(n));
  if (missing.length > 0) return wrong.push(`${c.slug}: no problem at slot ${missing.join(", ")}`), [];
  slots.forEach((s, i) => {
    const slug = slugs.get(i + 1);
    const file = join(HOME, c.slug, "problems", slug, "item.json");
    if (!existsSync(file)) return wrong.push(`${c.slug}: ${slug} has no folder`);
    const item = json(file);
    if (item.reserved !== true) wrong.push(`${slug}: not reserved`);
    if (item.level !== s.level) wrong.push(`${slug}: ${item.level}, its slot asks for ${s.level}`);
    if (used.has(slug)) wrong.push(`${slug}: in ${used.get(slug)} and in ${s.test}`);
    used.set(slug, s.test);
  });
  const tests = c.tests.map((t) => ({ ...t, sets: [slots.flatMap((s, i) => (s.test === t.id ? [slugs.get(i + 1)] : []))] }));
  return [{ ...c, tests }];
});

const tests = ready.flatMap((c) => c.tests.map((t) => ({ ...t, company: c.name })));
const manifest = {
  schema: "parikshaa.content/bundle@1",
  manifest: {
    bundle_id: "company-mocks",
    version: 1,
    title: "Company-style mock assessments",
    author: { name: "Parikshaa content team", team: "Learn" },
    created_on: "2026-12-25",
    generated_with: "Written by an AI coding assistant in the compact form (docs/content/COMPACT-PROBLEM.md), checked with scripts/content-validate.mjs on the runner; for the owner's review.",
    licence: { owner: "Parikshaa", terms: "All rights reserved. Written for Parikshaa; not for reuse outside it." },
    originality: {
      statement: "Every item is our own: stories, statements, numbers, tests, solutions and editorials were written for Parikshaa. A mock follows the shape of a company's round as it is widely described; none of its problems is that company's, and Parikshaa is not connected with any of them.",
      checks: ["scripts/content-validate.mjs (schema, languages, runner, duplicate check)", "read through by the writer"],
    },
    text_language: "en",
    languages: ["en", "hi-Latn"],
    tracks: [
      {
        slug: "company-mocks",
        title: "Company-style mock assessments",
        description: "Timed practice in the shape of companies' hiring rounds, with our own problems.",
        modules: ready.map((c) => c.name),
        checkpoints: tests.map((t) => ({ id: t.id, title: t.title, after_module: t.company, kind: "contest", minutes: t.minutes, pass_percent: t.pass_percent, sets: t.sets })),
        translations: {
          "hi-Latn": {
            title: "Company jaise mock assessment",
            description: "Companies ke hiring round jaisi timed practice, hamare apne sawaalon ke saath.",
            modules: ready.map((c) => c.name),
            checkpoints: tests.map((t) => ({ id: t.id, title: t.title_hg })),
          },
        },
      },
    ],
  },
};
const text = `${JSON.stringify(manifest, null, 2)}\n`;
const check = process.argv.includes("--check");
if (check && (!existsSync(FILE) || readFileSync(FILE, "utf8") !== text)) wrong.push("content/launch/COMPANIES/manifest.json is not what scripts/company-mocks.mjs writes: run it");
if (!check && ready.length > 0) {
  mkdirSync(HOME, { recursive: true });
  writeFileSync(FILE, text);
}
if (wrong.length > 0) console.error(wrong.join("\n"));
console.log(`${ready.length} of ${companies.length} companies, ${tests.length} mocks, ${used.size} problems`);
process.exit(check && wrong.length > 0 ? 1 : 0);
