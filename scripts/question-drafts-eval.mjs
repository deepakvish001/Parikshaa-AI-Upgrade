#!/usr/bin/env node
// How many of the AI's drafted questions are right, by a person's reading (Hire H6, docs/hire/lanes/L7.md).
// The tests use a fake model, so they say nothing about this. It asks a running server, which must have a key
// (and a runner, for code): the drafts, the checks and the cost are the server's own.
//
//   STAFF_TOKEN=<a signed-in author's session token> \
//     node scripts/question-drafts-eval.mjs write drafts.json --url http://localhost:3000
//   (a person opens drafts.json and sets each "verdict": "right", "wrong" or "unclear", with a "note")
//   node scripts/question-drafts-eval.mjs score drafts.json
//
// Options for write: --count 5 (per ask), --kinds mcq,numeric,code. Use a test organisation: the drafts stay in its
// list, waiting. The person should answer each question before looking at its answer.

import { existsSync, readFileSync, writeFileSync } from "node:fs";

const [command, file, ...rest] = process.argv.slice(2);
const option = (name, otherwise) => (rest.includes(`--${name}`) ? rest[rest.indexOf(`--${name}`) + 1] : otherwise);
const stop = (message) => {
  console.error(message);
  process.exit(2);
};
if (file === undefined || !["write", "score"].includes(command)) stop("Usage: question-drafts-eval.mjs write <file.json> --url <server> [--count 5] [--kinds mcq,numeric,code]\n       question-drafts-eval.mjs score <file.json>");

const TOPICS = [
  { topic: "Database indexes", skills: ["PostgreSQL"], difficulty: "medium" },
  { topic: "Queues", skills: ["Safe retries"], difficulty: "hard" },
  { topic: "Percentages and ratios", skills: ["Aptitude"], difficulty: "easy" },
];
const VERDICTS = ["right", "wrong", "unclear"];
/** The server writes this many asks of one organisation at a time. */
const AT_ONCE = 3;
const PATIENCE_MS = 10 * 60_000;

async function write() {
  if (existsSync(file)) stop(`${file} is there already, and a person's verdicts may be in it. Give another name.`);
  const url = option("url", "").replace(/\/$/, "");
  const token = process.env.STAFF_TOKEN;
  if (url === "" || !token) stop("Give --url and STAFF_TOKEN: nothing was asked.");
  const count = Math.min(5, Math.max(1, Number(option("count", "5")) || 5));
  const kinds = option("kinds", "mcq,numeric,code").split(",");
  const call = async (method, path, body) => {
    const res = await fetch(`${url}${path}`, { method, headers: { authorization: `Bearer ${token}`, ...(body === undefined ? {} : { "content-type": "application/json" }) }, ...(body === undefined ? {} : { body: JSON.stringify(body) }) });
    const answer = await res.json();
    if (!res.ok) stop(`${method} ${path}: ${res.status} ${answer.message ?? answer.error}`);
    return answer;
  };
  const waiting = kinds.flatMap((kind) => TOPICS.map((t) => ({ ...t, kind, count })));
  const finished = [];
  while (waiting.length > 0) {
    const ids = new Set();
    for (const ask of waiting.splice(0, AT_ONCE)) ids.add((await call("POST", "/bank/drafts", ask)).id);
    for (const until = Date.now() + PATIENCE_MS; ids.size > 0; ) {
      if (Date.now() > until) stop("The server has not finished in ten minutes: is its worker on (DELIVERY_WORKER)?");
      await new Promise((r) => setTimeout(r, Number(option("every", "3000"))));
      for (const a of (await call("GET", "/bank/drafts")).asks) {
        if (!ids.has(a.id) || (a.status !== "done" && a.status !== "failed")) continue;
        ids.delete(a.id);
        finished.push(a);
        console.log(`${a.asked.topic} (${a.asked.kind}): ${a.status === "failed" ? `failed, ${a.reason}` : `${a.written} written, dropped ${JSON.stringify(a.dropped)}`}`);
      }
    }
  }
  const mine = new Set(finished.map((a) => a.id));
  const drafts = (await call("GET", "/bank/drafts")).drafts
    .filter((d) => mine.has(d.askId))
    .map(({ question: q, ...d }) => ({
      verdict: "",
      note: "",
      topic: d.topic,
      difficulty: d.difficulty,
      kind: q.kind,
      question: q.stem,
      ...(q.kind === "mcq" ? { options: q.options, answer: q.options[q.correctIndex] } : q.kind === "numeric" ? { answer: q.expected, tolerance: q.tolerance } : { constraints: q.constraints, tests: q.tests, answer: d.reference?.source }),
      explanation: d.explanation,
    }));
  const total = (key) => finished.reduce((n, a) => n + a.dropped[key], 0);
  const dropped = { failedAsks: finished.filter((a) => a.status === "failed").length, invalid: total("invalid"), alike: total("alike"), reference: total("reference") };
  writeFileSync(file, `${JSON.stringify({ at: new Date().toISOString(), dropped, drafts }, null, 2)}\n`, { flag: "wx" }); // Never over a file that came meanwhile.
  console.log(`${drafts.length} drafts in ${file}. Now a person reads them.`);
}

function score() {
  const { drafts, dropped } = JSON.parse(readFileSync(file, "utf8"));
  const line = (name, list) => {
    const [right, wrong, unclear] = VERDICTS.map((v) => list.filter((d) => d.verdict === v).length);
    const read = right + wrong + unclear;
    console.log(`${name.padEnd(28)} ${read === 0 ? "nobody has read these" : `${right} of ${read} right (${Math.round((100 * right) / read)}%), ${wrong} wrong, ${unclear} unclear`}`);
  };
  line("All", drafts);
  for (const key of ["kind", "topic", "difficulty"]) for (const value of new Set(drafts.map((d) => d[key]))) line(`  ${value}`, drafts.filter((d) => d[key] === value));
  const unread = drafts.filter((d) => !VERDICTS.includes(d.verdict)).length;
  if (unread > 0) console.log(`${unread} of ${drafts.length} not read yet: they are in none of these numbers.`);
  console.log(`Dropped by the server before anyone read them: ${JSON.stringify(dropped)}`);
}

if (command === "write") await write();
else score();
