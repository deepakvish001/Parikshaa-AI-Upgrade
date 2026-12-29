#!/usr/bin/env node
// For a company that starts with nothing: which of the role library's tests Parikshaa's own Library can fill, and what
// is missing (Hire, docs/hire/lanes/L7.md). It matches questions to sections as a job's test does (api job-test.ts).
//
//   npm run build && node scripts/library-gaps.mjs            # the subjects that are short, then each role, as Markdown
//   node scripts/library-gaps.mjs --waiting                   # as it would be with the packs that wait for the owner

import { fits } from "../packages/api/dist/job-test.js";
import { builtInLibrary } from "../packages/api/dist/library-content.js";
import { packDrafts, WAITING_PACKS } from "../packages/api/dist/library-packs.js";
import { ROLES } from "../packages/api/dist/roles.js";

const library = [...builtInLibrary(), ...(process.argv.includes("--waiting") ? WAITING_PACKS.flatMap(packDrafts) : [])];
const subjects = new Map();
const roles = ROLES.map((role) => {
  const used = new Set();
  const sections = role.sections.map((s) => {
    const matching = library.filter((e) => !used.has(e.id) && fits(e, s));
    // A pool carries one mark value: the commonest.
    const marks = new Map();
    for (const e of matching) marks.set(e.question.maxScore, (marks.get(e.question.maxScore) ?? 0) + 1);
    const common = [...marks].sort((a, b) => b[1] - a[1] || a[0] - b[0])[0]?.[0];
    const pool = matching.filter((e) => e.question.maxScore === common).slice(0, s.count * 3);
    for (const e of pool) used.add(e.id);
    const has = Math.min(pool.length, s.count);
    if (has < s.count) {
      const known = subjects.get(s.title) ?? { has: Infinity, needs: 0, roles: [] };
      subjects.set(s.title, { has: Math.min(known.has, has), needs: Math.max(known.needs, s.count), roles: [...known.roles, role.title] });
    }
    return { title: s.title, has, needs: s.count };
  });
  const sum = (key) => sections.reduce((n, s) => n + s[key], 0);
  return { title: role.title, has: sum("has"), needs: sum("needs"), short: sections.filter((s) => s.has < s.needs) };
});

const full = roles.filter((r) => r.short.length === 0);
const tests = roles.filter((r) => r.short.length > 0);
const missing = [...subjects.values()].reduce((n, s) => n + s.needs - s.has, 0);
console.log(`${library.length} questions in the Library. ${full.length} of ${roles.length} roles are filled: ${full.map((r) => r.title).join(", ")}.`);
console.log(`${subjects.size} subjects are short, by ${missing} questions for one paper each; twice a section's number lets papers differ.\n`);
console.log("| Subject | Has | Needs | Roles |\n|---|---|---|---|");
for (const [title, s] of [...subjects].sort((a, b) => b[1].roles.length - a[1].roles.length || b[1].needs - a[1].needs)) console.log(`| ${title} | ${s.has} | ${s.needs} | ${s.roles.length > 3 ? `${s.roles.length}: ${s.roles.slice(0, 3).join(", ")}…` : s.roles.join(", ")} |`);
console.log("\n| Role | Has | Needs | Short of |\n|---|---|---|---|");
for (const r of tests.sort((a, b) => a.has / a.needs - b.has / b.needs)) console.log(`| ${r.title} | ${r.has} | ${r.needs} | ${r.short.map((s) => `${s.title} ${s.has}/${s.needs}`).join(", ")} |`);
