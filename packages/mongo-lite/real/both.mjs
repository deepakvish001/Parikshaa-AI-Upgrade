#!/usr/bin/env node
import { spawn } from "node:child_process";
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { dirname, join, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";

// Judges problems with a database twice, once on ours and once on real MongoDB, and tells what differs: "VERDICT" when a check
// passes on one only, "answers" when only a body or a program's output is another. The second is often an order that MongoDB
// does not promise, or requests at the same moment.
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

/** What no two runs share: ids and tokens made on the way, times, ports, the judge's folders. */
const plain = (line) =>
  line.replace(/\b(?!0{12})[0-9a-f]{24}\b/g, "<id>").replace(/\b\d{4}-\d\d-\d\dT[\d:.]+Z/g, "<time>").replace(/eyJ[\w-]+\.[\w-]+\.[\w-]+/g, "<token>").replace(/\b[0-9a-f-]{36}\b/g, "<uuid>")
    .replace(/(127\.0\.0\.1|localhost):\d+/g, "<here>").replace(/, \d+ ms$/, "").replace(/ in \d+ ms$/, "")
    .replace(/(parikshaa-[\w-]+\/[a-z]+-)\w{6}\b/g, "$1<dir>")
    .replace(/\bboth_[0-9a-f]{12}\b/g, "app").replace(/Timestamp\(\{[^}]*\}\)/g, "<timestamp>").replace(/\b(?=\w*[A-F])(?=\w*\d)[0-9A-F]{8}\b/g, "<id>").trimEnd();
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

/** The words of a line, in no order: `$group`, `$addToSet` and a tie in a sort promise none. */
const words = (lines) => lines.map((l) => l.split(/[,[\]{}]+/).sort().join()).sort().join("\n");
const VERDICT = /^ {2}(--|ok|FAIL) /;
/** What a check, or a solution as a whole, came to. */
const verdict = (lines) => lines.filter((l) => VERDICT.test(l)).map((l) => l.replace(/ fails \d+ .*$/, " fails"));

async function compare(item) {
  const [ours, real] = await Promise.all([judge(item, false), judge(item, true)]);
  const [a, b] = [parts(ours.out), parts(real.out)];
  const verdicts = [];
  const answers = [];
  for (const k of new Set([...a.keys(), ...b.keys()])) {
    const [x, y] = [a.get(k) ?? [], b.get(k) ?? []];
    if (x.join("\n") === y.join("\n")) continue;
    const only = (p, q, most) => p.filter((l) => !q.includes(l)).slice(0, most).map((l) => l.trim().slice(0, 400));
    const say = (most) => [...only(x, y, most).map((l) => `      ours ${l}`), ...only(y, x, most).map((l) => `      real ${l}`)];
    if (verdict(x).join("\n") !== verdict(y).join("\n")) verdicts.push(`    ${k}`, ...say(8));
    else if (k !== "summary") answers.push(...(words(x) === words(y) ? [`    ${k}: only the order`] : [`    ${k}`, ...say(1)]));
  }
  const failing = [ours.code !== 0 && "ours", real.code !== 0 && "the real one"].filter(Boolean);
  return { verdicts, answers, failing };
}

let verdictsDiffer = 0;
let answersDiffer = 0;
const again = [];
function tell(item, { verdicts, answers, failing }) {
  const how = verdicts.length ? "VERDICT" : answers.length ? "answers" : "same   ";
  if (verdicts.length) verdictsDiffer++;
  else if (answers.length) answersDiffer++;
  console.log(`${how} ${relative(root, item)}${failing.length ? ` (check-cli FAILS on ${failing.join(" and ")})` : ""}`);
  for (const l of [...verdicts, ...answers]) console.log(l);
}
const queue = [...items];
const work = async () => {
  for (let item = queue.shift(); item; item = queue.shift()) {
    const r = await compare(item);
    if (r.verdicts.length || r.failing.length) again.push(item);
    else tell(item, r);
  }
};
await Promise.all([work(), work()]);
// A busy machine changes a verdict too: those are judged once more, alone.
for (const item of again) tell(item, await compare(item));
console.log(`${items.length} problems: ${items.length - verdictsDiffer - answersDiffer} the same, ${answersDiffer} with the same verdicts but other answers, ${verdictsDiffer} with another verdict`);
process.exit(verdictsDiffer ? 1 : 0);
