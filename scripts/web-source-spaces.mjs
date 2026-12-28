/**
 * Which `source` checks of web problems the rule of 28 Dec 2026 changes: spaces at the ends of `has` and `lacks` count
 * (`" as "` is no longer found in "last"), and `@ts-` is looked for in comments too. For each such step it runs the old
 * rule and the new one over the item's starter, reference and wrong solutions, and says where the answers differ.
 *
 *   node scripts/web-source-spaces.mjs [content/launch/W0 …]     (default: every W folder)
 *
 * Exit 1 when an answer differs: read that check again.
 */
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const LAUNCH = resolve(dirname(fileURLToPath(import.meta.url)), "..", "content", "launch");
const given = process.argv.slice(2);
const roots = given.length > 0 ? given.map((r) => resolve(r)) : readdirSync(LAUNCH).filter((d) => /^W\d+$/.test(d)).map((d) => join(LAUNCH, d));

const bare = (path, text) => {
  if (/\.(html|svg)$/.test(path)) return text.replace(/<!--[\s\S]*?-->/g, " ");
  const block = text.replace(/\/\*[\s\S]*?\*\//g, " ");
  return /\.(js|jsx|ts|tsx)$/.test(path) ? block.replace(/(^|[^:"'`\\])\/\/[^\n]*/g, "$1") : block;
};
const flat = (t) => t.replace(/\s+/g, " ").toLowerCase();
const was = (path, text, what) => flat(bare(path, text)).trim().includes(flat(what).trim());
const is = (path, text, what) => flat(/@ts-/.test(what) ? text : bare(path, text)).includes(flat(what));

let steps = 0;
let differ = 0;
for (const root of roots) {
  if (!existsSync(root)) throw new Error(`${root} is not there`);
  for (const file of readdirSync(root, { recursive: true, encoding: "utf8" }).filter((p) => p.endsWith("item.json")).sort()) {
    const at = join(root, file);
    const item = JSON.parse(readFileSync(at, "utf8"));
    if (item.schema !== "parikshaa.content/web-problem@1") continue;
    const read = (list) => Object.fromEntries((list ?? []).map((f) => [f.path, typeof f.content === "string" ? f.content : readFileSync(join(dirname(at), f.content.$file), "utf8")]));
    const starter = read(item.setup.files);
    const reference = { ...starter, ...read(item.reference) };
    const versions = [["starter", starter], ["reference", reference], ...item.wrong.map((w) => [`wrong ${w.id}`, { ...reference, ...read(w.files) }])];
    for (const check of item.checks) {
      for (const step of check.steps.filter((s) => s.expect === "source")) {
        for (const key of ["has", "lacks"]) {
          const what = step[key];
          if (what === undefined || (what === what.trim() && !/@ts-/.test(what))) continue;
          steps++;
          const off = versions.filter(([, files]) => files[step.file] !== undefined && was(step.file, files[step.file], what) !== is(step.file, files[step.file], what)).map(([name]) => name);
          if (off.length > 0) differ++;
          console.log(`${off.length > 0 ? "DIFFERS" : "same   "} ${item.slug} / ${check.id}: ${step.file} ${key} ${JSON.stringify(what)}${off.length > 0 ? ` (${off.join(", ")})` : ""}`);
        }
      }
    }
  }
}
console.log(`${steps} steps with a space at an end or @ts-, ${differ} with another answer now`);
process.exit(differ > 0 ? 1 : 0);
