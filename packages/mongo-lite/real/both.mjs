#!/usr/bin/env node
import { spawn } from "node:child_process";
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { dirname, join, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";

// Judges problems with a database twice, once on ours and once on real MongoDB, and tells what differs: a check's verdict, an
// answer's status or body, a program's output.
//   MONGO_REAL_URL=… node packages/mongo-lite/real/both.mjs <item folder, or a folder of them>…
// Needs `npm run build`, and a real server (real/mongod.sh starts one). It runs the problems' programs on this machine as you:
// only our own code.

const here = dirname(fileURLToPath(import.meta.url));
const root = resolve(here, "../../..");
if (!process.env.MONGO_REAL_URL) {
  console.error("MONGO_REAL_URL is not set: start a real MongoDB with packages/mongo-lite/real/mongod.sh");
  process.exit(2);
}
const items = [];
const look = (path) => {
  const file = join(path, "item.json");
  if (existsSync(file)) {
    if (JSON.parse(readFileSync(file, "utf8")).setup?.seed !== undefined) items.push(path);
  } else for (const n of readdirSync(path)) if (statSync(join(path, n)).isDirectory()) look(join(path, n));
};
for (const a of process.argv.slice(2)) look(resolve(a));
if (!items.length) {
  console.error("no problem with a seed there");
  process.exit(2);
}

const judge = (item, real) =>
  new Promise((done) => {
    const args = [...(real ? ["--import", join(here, "use-real.mjs")] : []), join(root, "packages/webjudge/dist/check-cli.js"), "--unsafe-local", "--verbose", item];
    const child = spawn(process.execPath, args, { cwd: root, stdio: ["ignore", "pipe", "pipe"] });
    let out = "";
    for (const s of [child.stdout, child.stderr]) s.on("data", (c) => (out += c));
    child.on("close", (code) => done({ code, out }));
  });

/** What no two runs share: ids and tokens made on the way, times, ports. */
const plain = (line) =>
  line.replace(/\b(?!0{12})[0-9a-f]{24}\b/g, "<id>").replace(/\b\d{4}-\d\d-\d\dT[\d:.]+Z/g, "<time>").replace(/eyJ[\w-]+\.[\w-]+\.[\w-]+/g, "<token>").replace(/\b[0-9a-f-]{36}\b/g, "<uuid>")
    .replace(/(127\.0\.0\.1|localhost):\d+/g, "<here>").replace(/, \d+ ms$/, "").replace(/ in \d+ ms$/, "").trimEnd();
/** Each check of each solution with what it said, by name: they are judged side by side, in no order. */
function parts(out) {
  const all = new Map();
  let at = "summary";
  for (const line of out.split("\n").map(plain)) {
    const head = /^ {2}--\s+(.*)$/.exec(line);
    if (head) at = head[1].replace(/: \S+$/, "");
    else if (/^ {2}(ok|FAIL) /.test(line)) at = "summary";
    all.set(at, [...(all.get(at) ?? []), line]);
  }
  return all;
}

let differ = 0;
const queue = [...items];
const work = async () => {
  for (let item = queue.shift(); item; item = queue.shift()) {
    const [ours, real] = await Promise.all([judge(item, false), judge(item, true)]);
    const [a, b] = [parts(ours.out), parts(real.out)];
    const lines = [];
    for (const k of new Set([...a.keys(), ...b.keys()])) {
      const [x, y] = [a.get(k) ?? [], b.get(k) ?? []];
      if (x.join("\n") === y.join("\n")) continue;
      const only = (p, q) => p.filter((l) => !q.includes(l)).slice(0, 6).map((l) => l.slice(0, 400));
      lines.push(`  ${k}`, ...only(x, y).map((l) => `    ours ${l.trim()}`), ...only(y, x).map((l) => `    real ${l.trim()}`));
    }
    const verdict = ours.code !== 0 || real.code !== 0 ? ` (check-cli: ours ${ours.code ? "FAILS" : "passes"}, real ${real.code ? "FAILS" : "passes"})` : "";
    console.log(`${lines.length ? "DIFFERS" : "same   "} ${relative(root, item)}${verdict}`);
    if (lines.length) {
      differ++;
      console.log(lines.join("\n"));
    }
  }
};
await Promise.all([work(), work()]);
console.log(`${items.length - differ} of ${items.length} the same on both`);
process.exit(differ ? 1 : 0);
