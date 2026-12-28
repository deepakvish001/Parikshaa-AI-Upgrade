#!/usr/bin/env node
/**
 * Finds problems whose tolerance is one step of the last decimal their answer is printed with, and widens it to two.
 *
 *   node scripts/content-tolerance.mjs <folder>...          list them; exit 1 if there is one
 *   node scripts/content-tolerance.mjs --write <folder>...  set each to two steps of that last decimal
 *
 * Two right programs may round one number apart (0.123456 and 0.123457): the difference is a whole step, and in floating
 * point a hair more, so a tolerance of 0.000001 beside `%.6f` refuses a right answer. Two steps never do, and are
 * still far below any wrong formula.
 *
 * A tolerance far below that step says something else: the answer is exact as printed (0.000001 beside `%.2f`). It stays:
 * two steps there would be 0.02, and the judge's tolerance is relative too, so 2% of a wrong answer would pass.
 */
import { existsSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

/** The tolerance an item should have: its own unless it is one step of the finest decimal printed. `program` is what prints the answer. */
export function toleranceFor(tolerance, program) {
  const decimals = [...program.matchAll(/(?:%|:)\s*\.(\d+)f/g)].map((m) => Number(m[1]));
  if (decimals.length === 0) return tolerance;
  const step = 10 ** -Math.max(...decimals);
  return tolerance > step * 0.5 && tolerance < step * 1.5 ? Number((2 * step).toPrecision(1)) : tolerance;
}

const items = (path) =>
  readdirSync(path, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? items(join(path, e.name)) : e.name === "item.json" ? [join(path, e.name)] : []));

function main(argv) {
  const write = argv.includes("--write");
  let found = 0;
  for (const file of argv.filter((a) => a !== "--write").flatMap((p) => items(resolve(p)))) {
    const text = readFileSync(file, "utf8");
    const { checker, slug } = JSON.parse(text);
    const reference = join(dirname(file), "solutions", "reference.py");
    if (checker?.kind !== "numbers" || !existsSync(reference)) continue;
    const want = toleranceFor(checker.tolerance, readFileSync(reference, "utf8"));
    if (want === checker.tolerance) continue;
    found++;
    if (!write) console.log(`${slug}: ${checker.tolerance} should be ${want}`);
    else writeFileSync(file, text.replace(/("checker": \{\s*"kind": "numbers",\s*"tolerance": )[^\s}]+/, (_, head) => head + want));
  }
  console.log(`${found} ${write ? "widened" : "too narrow"}`);
  if (found > 0 && !write) process.exitCode = 1;
}

if (process.argv[1] !== undefined && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) main(process.argv.slice(2));
