#!/usr/bin/env node
/**
 * Finds formulas a learner would see raw: every text of a problem (both languages) goes through the page's own finder
 * (packages/web/src/learn/maths-find.ts), and a `$` left outside code is one it did not take as maths.
 *
 *   node scripts/content-maths.mjs <folder>...    exit 1 if there is one
 *
 * What it refuses: a formula whose only command is `\,` or `\ ` (write `\cdot`), names of several letters outside
 * `\text{}`, one that ends in a sign. A price or a shell variable is no formula: put it in backticks.
 */
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { cutMaths } from "../packages/web/src/learn/maths-find.ts";

const items = (path) =>
  readdirSync(path, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? items(join(path, e.name)) : e.name === "item.json" ? [join(path, e.name)] : []));

/** Every string a learner reads: not the programs, tests or ids. */
function* texts(value, at, dir) {
  if (typeof value === "string") yield [at, value];
  else if (Array.isArray(value)) for (const [i, v] of value.entries()) yield* texts(v, `${at}[${i}]`, dir);
  else if (value !== null && typeof value === "object") {
    if (typeof value.$file === "string") {
      if (value.$file.endsWith(".md") && existsSync(join(dir, value.$file))) yield [value.$file, readFileSync(join(dir, value.$file), "utf8")];
      return;
    }
    for (const [k, v] of Object.entries(value)) if (!["solutions", "generators", "validator", "starters", "checker", "visuals", "authoring", "input", "expected", "args"].includes(k)) yield* texts(v, at === "" ? k : `${at}.${k}`, dir);
  }
}

let found = 0;
for (const file of process.argv.slice(2).flatMap((p) => items(resolve(p)))) {
  const item = JSON.parse(readFileSync(file, "utf8"));
  for (const [at, text] of texts(item, "", dirname(file))) {
    if (!text.includes("$")) continue;
    const left = cutMaths(text).md.replace(/```[\s\S]*?```|`[^`\n]*`/g, "");
    const raw = left.split("\n").filter((row) => row.includes("$"));
    for (const row of raw) {
      found++;
      console.log(`${item.slug} ${at}: ${row.trim().slice(0, 140)}`);
    }
  }
}
console.log(`${found} raw formulas`);
if (found > 0) process.exitCode = 1;
