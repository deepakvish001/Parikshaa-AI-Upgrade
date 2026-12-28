import { spawnSync } from "node:child_process";
import { mkdir } from "node:fs/promises";
import { encodeWebFiles, isNextSource, type WebCheck } from "@parikshaa/core";
import { buildRunnerServer, explainSelfTest, sandboxSelfTest } from "@parikshaa/runner";
import { chromiumPath } from "./browser.js";
import { webJudge } from "./judge.js";
import { nextInstalled, nextRoom } from "./next.js";
import { nextJudge } from "./next-judge.js";
import { localStage } from "./server/stage.js";

/**
 * Start the web judge, by the code runner's own rules (packages/runner/src/main.ts): `RUNNER_ISOLATION` says where it
 * runs, `gvisor` in production (checked, with root to drop from, the sandbox tried, and one page judged before it
 * serves) or `unsafe-none` on a developer's machine. It speaks the runner's protocol and takes the language `web`.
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
const own = webJudge(() => chromium, isolation === "unsafe-none" ? () => localStage(workRoot) : undefined);
// Next.js on a developer's machine alone, for our own content: its judge for learners is a container of its own.
const next = isolation === "unsafe-none" && nextInstalled() ? nextJudge(chromium, (o) => localStage(o.workRoot, nextRoom())) : null;
const judge: typeof own = (request, options) => {
  if (!isNextSource(request.source)) return own(request, options);
  if (next === null) throw new Error("This judge does not take Next.js projects");
  return next(request, options);
};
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

const app = buildRunnerServer({ token, workRoot, slots, run: judge, languages: ["web"], maxQueue: 50 });
const port = Number(process.env["PORT"] ?? "4100");
await app.listen({ port, host: "0.0.0.0" });
process.stdout.write(`web judge listening on :${port} with ${Math.max(slots.length, 1)} browser(s), isolation=${isolation}\n`);
