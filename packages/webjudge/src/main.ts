import { spawnSync } from "node:child_process";
import { mkdir } from "node:fs/promises";
import { encodeProject, encodeWebFiles, isNextSource, type ServerCheck, type WebCheck } from "@parikshaa/core";
import { buildRunnerServer, explainSelfTest, sandboxSelfTest, type SandboxOptions } from "@parikshaa/runner";
import { chromiumPath } from "./browser.js";
import { webJudge } from "./judge.js";
import { nextInstalled, nextRoom } from "./next.js";
import { nextJudge } from "./next-judge.js";
import { sandboxStage } from "./server/sandbox.js";
import { localStage, type Stage } from "./server/stage.js";

/**
 * Start the web judge, by the code runner's own rules (packages/runner/src/main.ts): `RUNNER_ISOLATION` says where it
 * runs, `gvisor` in production (checked, with root to drop from, the sandbox tried, and one page judged before it
 * serves) or `unsafe-none` on a developer's machine. It speaks the runner's protocol and takes the language `web`.
 *
 * `JUDGE_SERVERS=on` lets it run projects with a server side too (docs/content/SERVER-PROBLEM.md): off unless set, and tried
 * at start. If that try fails, pages are judged as before and servers are refused; its log says why.
 *
 * `RUNNER_SLOTS` is how many browsers run at once: one unless set, since each may take a few hundred megabytes.
 */
const fail = (message: string): never => {
  process.stderr.write(`${message}\n`);
  process.exit(1);
};

const isolation = process.env["RUNNER_ISOLATION"];
const token = process.env["RUNNER_TOKEN"] ?? fail("RUNNER_TOKEN is not set");
if (token.length < 32) fail("RUNNER_TOKEN must be at least 32 characters");
const isRoot = process.getuid?.() === 0;
if (isolation === "gvisor") {
  const log = spawnSync("dmesg", { encoding: "utf8" });
  if (!`${log.stdout}${log.stderr}`.includes("gVisor")) fail("RUNNER_ISOLATION=gvisor, but this is not running under gVisor. Run the container with runtime: runsc.");
  if (!isRoot) fail("The web judge needs root inside its sandbox, to drop each browser to its own uid.");
} else if (isolation === "unsafe-none") {
  process.stderr.write("WARNING: RUNNER_ISOLATION=unsafe-none. Learners' pages run without a kernel boundary. Never use this with real learners.\n");
} else fail('RUNNER_ISOLATION must be "gvisor" (production) or "unsafe-none" (development only).');

const count = Number(process.env["RUNNER_SLOTS"] || "1");
if (!Number.isInteger(count) || count < 1 || count > 16) fail("RUNNER_SLOTS must be a whole number from 1 to 16");
const firstUid = isolation === "unsafe-none" ? Number(process.env["RUNNER_FIRST_UID"] || "62000") : 62000;
const slots = isRoot ? Array.from({ length: count }, (_, i) => ({ uid: firstUid + i, gid: firstUid + i })) : [];
const workRoot = process.env["RUNNER_WORKDIR"] ?? "/tmp/parikshaa-web";
await mkdir(workRoot, { recursive: true, mode: 0o711 });

if (isolation === "gvisor") {
  const result = await sandboxSelfTest(slots[0]!, workRoot);
  if (!result.ok) fail(explainSelfTest(result, slots[0]!, workRoot));
}

const chromium = chromiumPath();
const wanted = process.env["JUDGE_SERVERS"] || "off";
if (wanted !== "on" && wanted !== "off") fail("JUDGE_SERVERS is on or off");
/** On a developer's machine they run without a sandbox, as everything there does. */
const stage: ((options: SandboxOptions) => Promise<Stage>) | undefined = isolation === "unsafe-none" ? () => localStage(workRoot) : wanted === "on" && (await serversWork()) ? sandboxStage : undefined;
const own = webJudge(() => chromium, stage);
// Next.js on a developer's machine alone, for our own content: its judge for learners is a container of its own.
const next = isolation === "unsafe-none" && nextInstalled() ? nextJudge(chromium, (o) => localStage(o.workRoot, nextRoom())) : null;
const judge: typeof own = (request, options) => {
  if (!isNextSource(request.source)) return own(request, options);
  if (next === null) throw new Error("This judge does not take Next.js projects");
  return next(request, options);
};
/** One small server started, asked and restarted in the sandbox with a package of ours, and one with a database of its own. */
async function serversWork(): Promise<boolean> {
  // It holds 90 MB, which it may: a judge that cannot tell a program's own memory from Node's (110 MB) would stop it, and learners' with it.
  const project = { "server.js": 'import express from "express";\nglobalThis.held = Buffer.alloc(9e7, 1);\nexpress().get("/", (req, res) => res.json({ uid: process.getuid() })).listen(process.env.PORT);\n' };
  const check: ServerCheck = { title: { en: "Self-test", hg: "Self-test" }, steps: [{ do: "wait", ms: 300 }, { do: "request", path: "/" }, { expect: "json", is: { uid: slots[0]!.uid } }, { do: "restart" }, { do: "request", path: "/" }, { expect: "status", is: 200 }] };
  const began = Date.now();
  try {
    const source = encodeProject(project, { runs: "server", start: "node server.js", packages: ["express"] });
    const tried = await webJudge(() => chromium, sandboxStage)({ language: "web", source, tests: [{ id: "self", input: JSON.stringify(check), expected: "" }] }, { workRoot, slot: slots[0]! });
    if (!tried.compiled || tried.tests[0]?.status !== "passed") throw new Error(JSON.stringify(tried).slice(0, 2000));
    const kept = {
      "server.js": 'import express from "express";\nimport { MongoClient } from "mongodb";\nconst db = (await new MongoClient(process.env.MONGO_URL).connect()).db();\nexpress().post("/", async (req, res) => { await db.collection("notes").insertOne({ n: 2 }); res.json(await db.collection("notes").countDocuments()); }).listen(process.env.PORT);\n',
    };
    const asked: ServerCheck = { title: check.title, steps: [{ do: "request", method: "POST", path: "/" }, { expect: "json", is: 2 }, { expect: "db", in: "notes", find: { n: 2 }, count: 1 }] };
    const withDb = await webJudge(() => chromium, sandboxStage)(
      { language: "web", source: encodeProject(kept, { runs: "server", start: "node server.js", packages: ["express", "mongodb"], seed: { notes: [{ n: 1 }] } }), tests: [{ id: "self", input: JSON.stringify(asked), expected: "" }] },
      { workRoot, slot: slots[0]! },
    );
    if (!withDb.compiled || withDb.tests[0]?.status !== "passed") throw new Error(`with a database: ${JSON.stringify(withDb).slice(0, 2000)}`);
    // Projects may be in Python (docs/content/PROJECT.md): the standard library's server, with a row kept in SQLite.
    const python = {
      "server.py": 'import os, sqlite3\nfrom http.server import BaseHTTPRequestHandler, HTTPServer\ndb = sqlite3.connect("n.db")\ndb.execute("CREATE TABLE IF NOT EXISTS n (n)")\nclass H(BaseHTTPRequestHandler):\n    def do_GET(self):\n        db.execute("INSERT INTO n VALUES (1)"); db.commit()\n        self.send_response(200); self.end_headers(); self.wfile.write(str(db.execute("SELECT count(*) FROM n").fetchone()[0]).encode())\nHTTPServer(("", int(os.environ["PORT"])), H).serve_forever()\n',
    };
    const twice: ServerCheck = { title: check.title, steps: [{ do: "request", path: "/" }, { do: "restart" }, { do: "request", path: "/" }, { expect: "body", is: "2" }] };
    const inPython = await webJudge(() => chromium, sandboxStage)({ language: "web", source: encodeProject(python, { runs: "server", start: "python3 server.py", packages: [] }), tests: [{ id: "self", input: JSON.stringify(twice), expected: "" }] }, { workRoot, slot: slots[0]! });
    if (!inPython.compiled || inPython.tests[0]?.status !== "passed") throw new Error(`in Python: ${JSON.stringify(inPython).slice(0, 2000)}`);
    process.stdout.write(`server self-test passed: a server was started, asked and restarted, one kept a note in a database of its own, and one in Python a row, in ${Date.now() - began} ms\n`);
    return true;
  } catch (error) {
    process.stderr.write(`WARNING: the server self-test failed, so this judge runs no servers (pages are judged as before): ${error instanceof Error ? error.message : String(error)}\n`);
    return false;
  }
}

// One page judged before anything is served: a judge whose browser cannot start would answer /health and fail every learner.
const check: WebCheck = {
  title: { en: "Self-test", hg: "Self-test" },
  steps: [
    { do: "click", on: { role: "button", name: "Go" } },
    { expect: "text", on: { css: "p" }, is: "went" },
  ],
};
const page = '<!doctype html><button onclick="document.querySelector(\'p\').textContent=\'went\'">Go</button><p></p>';
const began = Date.now();
const tried = await judge({ language: "web", source: encodeWebFiles({ "index.html": page }), tests: [{ id: "self", input: JSON.stringify(check), expected: "" }] }, { workRoot, slot: slots[0] ?? null }).catch((error: unknown) =>
  fail(`The browser self-test failed: ${error instanceof Error ? error.message : String(error)}`),
);
if (!tried.compiled || tried.tests[0]?.status !== "passed") fail(`The browser self-test failed: ${JSON.stringify(tried)}`);
process.stdout.write(`browser self-test passed: a page was opened, clicked and read in ${Date.now() - began} ms\n`);

const app = buildRunnerServer({ token, workRoot, slots, run: judge, languages: ["web"], maxQueue: 50, about: { servers: stage !== undefined } });
const port = Number(process.env["PORT"] ?? "4100");
await app.listen({ port, host: "0.0.0.0" });
process.stdout.write(`web judge listening on :${port} with ${Math.max(slots.length, 1)} browser(s), servers ${stage === undefined ? "off" : "on"}, isolation=${isolation}\n`);
