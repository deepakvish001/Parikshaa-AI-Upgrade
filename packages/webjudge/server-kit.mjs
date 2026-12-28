#!/usr/bin/env node
// The packages a learner's server may import (docs/learn/WEB-STUDIO.md, part three), by themselves: each named here with
// what it needs, at the versions of the lock file, in server-kit/node_modules. A learner's program sees this folder and
// never the judge's own modules. Made by `npm run build` and in the image; not in git.
import { cp, mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import { dirname, join, relative, sep } from "node:path";
import { fileURLToPath } from "node:url";

export const GIVEN = ["express", "zod", "jsonwebtoken", "cookie-parser"];

const here = dirname(fileURLToPath(import.meta.url));
const out = join(here, "server-kit");
const read = async (dir) => JSON.parse(await readFile(join(dir, "package.json"), "utf8"));

/** Where Node would find `name` from `dir`. */
const find = (name, dir) => {
  for (let at = dir; ; at = dirname(at)) {
    const place = join(at, "node_modules", name);
    if (existsSync(join(place, "package.json"))) return place;
    if (dirname(at) === at) throw new Error(`${name} is not installed (from ${dir})`);
  }
};

const taken = new Map();
/** Copied under the same `node_modules/…` path it has here, so one package's own version of another stays its own. */
const take = async (name, from) => {
  const place = find(name, from);
  const to = relative(here, place).split(sep).join("/").replace(/^(\.\.\/)*/, "");
  const was = taken.get(to);
  if (was === place) return;
  if (was !== undefined) throw new Error(`Two versions of ${name} want ${to}: ${was} and ${place}`);
  taken.set(to, place);
  const its = await read(place);
  for (const other of Object.keys(its.dependencies ?? {})) await take(other, place);
};
for (const name of GIVEN) await take(name, here);

const list = {};
await rm(out, { recursive: true, force: true });
await mkdir(out, { recursive: true });
for (const [to, place] of [...taken].sort(([a], [b]) => (a < b ? -1 : 1))) {
  await cp(place, join(out, to), { recursive: true, filter: (path) => !relative(place, path).split(sep).includes("node_modules") });
  if (GIVEN.includes(to.replace("node_modules/", ""))) list[to.replace("node_modules/", "")] = (await read(place)).version;
}
await writeFile(join(out, "given.json"), `${JSON.stringify(list, null, 2)}\n`);
process.stdout.write(`server kit: ${taken.size} packages for ${GIVEN.length} given\n`);
