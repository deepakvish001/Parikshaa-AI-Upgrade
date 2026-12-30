import { spawnSync } from "node:child_process";
import { mkdir } from "node:fs/promises";
import { cpus } from "node:os";
import { measureRuntimes } from "./execute.js";
import { explainSelfTest, sandboxSelfTest } from "./selftest.js";
import { buildRunnerServer } from "./server.js";

/**
 * Start the runner — but only somewhere it is safe to.
 *
 * RUNNER_ISOLATION must say where it is running:
 *
 *   gvisor        the production setting. The runner checks that it really is
 *                 inside gVisor, that it has root to drop from, and that its
 *                 sandbox can run a program (selftest.ts), and refuses to start
 *                 otherwise: a runner that answers /health but fails every run
 *                 is worse than one that is plainly down.
 *   unsafe-none   for a developer's machine. Candidate code runs with the
 *                 runner's own privileges and network. It says so, loudly.
 *
 * `--self-test` tries the sandbox and stops, serving nothing: a deploy asks the
 * new image that before it takes the old runner down (scripts/setup-server.sh).
 *
 * There is no default. A runner that quietly executed untrusted code on a bare
 * host because a variable was forgotten is the failure this exists to prevent.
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
  // gVisor's kernel identifies itself in its boot log, which real kernels do not.
  const log = spawnSync("dmesg", { encoding: "utf8" });
  if (!`${log.stdout}${log.stderr}`.includes("gVisor")) {
    fail("RUNNER_ISOLATION=gvisor, but this is not running under gVisor. Run the container with runtime: runsc.");
  }
  if (!isRoot) fail("The runner needs root inside its sandbox, to drop each run to its own uid.");
} else if (isolation === "unsafe-none") {
  process.stderr.write(
    "WARNING: RUNNER_ISOLATION=unsafe-none. Candidate code runs without a kernel boundary. Never use this with real candidates.\n",
  );
} else {
  fail('RUNNER_ISOLATION must be "gvisor" (production) or "unsafe-none" (development only).');
}

const count = Number(process.env["RUNNER_SLOTS"] ?? Math.max(1, cpus().length));
// Cleaning a slot kills everything its uid owns, so two runners on one machine must not share uids: each kills the
// other's programs. Only a development machine has two (the content validator, run more than once at a time).
const firstUid = isolation === "unsafe-none" ? Number(process.env["RUNNER_FIRST_UID"] ?? 61000) : 61000;
if (!Number.isInteger(firstUid) || firstUid < 1000 || firstUid > 2 ** 31) fail("RUNNER_FIRST_UID must be a whole number from 1000");
const slots = isRoot ? Array.from({ length: count }, (_, i) => ({ uid: firstUid + i, gid: firstUid + i })) : [];
const workRoot = process.env["RUNNER_WORKDIR"] ?? "/tmp/parikshaa-runs";
await mkdir(workRoot, { recursive: true, mode: 0o711 });

if (isolation === "gvisor") {
  // One program through the very wrapper every run gets, from a directory of
  // its own under the work root as a compiled program runs, before anything is
  // served. If it cannot run, no run can (on staging, 1 Dec 2026: a missing
  // capability failed all 888 DSA problems of an import while /health said ok).
  // main.test.ts starts this file as root and checks it refuses.
  const slot = slots[0] ?? fail("RUNNER_SLOTS must be a whole number, at least 1: under gVisor every run drops to a slot's uid.");
  const result = await sandboxSelfTest(slot, workRoot);
  if (!result.ok) fail(explainSelfTest(result, slot, workRoot));
  process.stdout.write(
    `sandbox self-test passed: a program ran from uid ${slot.uid}'s own directory under ${workRoot}, in fresh namespaces, ` +
      "with no capabilities, no_new_privs, no way to make a user namespace, and nowhere to write but its own places\n",
  );
}

if (process.argv.includes("--self-test")) {
  if (isolation !== "gvisor") fail("--self-test tries the production sandbox: it needs RUNNER_ISOLATION=gvisor.");
  process.exit(0);
}

if (slots.length > 0) {
  const held = await measureRuntimes({ workRoot, slot: slots[0]! });
  process.stdout.write(`left out of the memory a run shows, its runtime's own files: ${Object.entries(held).map(([language, kb]) => `${language} ${Math.round(kb / 1024)} MB`).join(", ") || "none could be measured"}\n`);
}

// A way back, should one sandbox for all the tests of a submission ever judge otherwise than one for each.
const apart = process.env["RUNNER_APART"] === "on";
const app = buildRunnerServer({ token, workRoot, slots, apart });
const port = Number(process.env["PORT"] ?? "4000");
await app.listen({ port, host: "0.0.0.0" });
process.stdout.write(`runner listening on :${port} with ${Math.max(slots.length, 1)} slot(s), isolation=${isolation}${apart ? ", a sandbox for each test" : ""}\n`);
