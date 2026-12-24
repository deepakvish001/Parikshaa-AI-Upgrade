#!/usr/bin/env node
/**
 * Checks a file of aptitude topics, cheat sheets, sets, mocks and lesson quizzes before it is brought in from the
 * console (TP7; docs/content/CONTENT-FORMAT.md section 14): its shape, its maths, its tables, what is named twice.
 * The same code as the console's "Bring in a file" (packages/api/src/learn-tools-kit.ts), which also checks that its
 * questions and lessons are on the site.
 *
 *   npm run build && node scripts/practice-tools-validate.mjs content/practice-tools/*.json
 *   node scripts/practice-tools-validate.mjs --schema    write docs/content/practice-tools/practice-tools.schema.json
 */
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const { kitProblems, kitSchema } = await import(join(ROOT, "packages/api/dist/learn-tools-kit.js")).catch(() => {
  console.error("Build first: npm run build");
  process.exit(2);
});
const args = process.argv.slice(2);
if (args.includes("--schema")) {
  writeFileSync(join(ROOT, "docs/content/practice-tools/practice-tools.schema.json"), kitSchema());
  process.exit(0);
}
if (args.length === 0) {
  console.error("Name one file or more");
  process.exit(2);
}
let bad = 0;
for (const file of args) {
  let problems;
  try {
    problems = kitProblems(JSON.parse(readFileSync(file, "utf8")));
  } catch (error) {
    problems = [error instanceof SyntaxError ? `not JSON: ${error.message}` : String(error)];
  }
  if (problems.length > 0) bad++;
  console.log(`${problems.length === 0 ? "PASS" : "FAIL"} ${file}`);
  for (const p of problems) console.log(`  ${p}`);
}
process.exit(bad === 0 ? 0 : 1);
