import { fileURLToPath } from "node:url";
import { assemble, hashPassword } from "@parikshaa/api";
import { FakeRazorpay, OutboxLog, fakeModel } from "@parikshaa/api/testing";
import { mkdirSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { execute, WebRoutedRunner, type CodeRunner } from "@parikshaa/runner";
import { connect } from "@parikshaa/store";
import { chromiumPath, localStage, webJudge } from "@parikshaa/webjudge";
import { appUrl, DATA_KEY, LEARN_AND_JOBS, OPERATORS, resetDatabase, SECRET } from "./database.js";
import { Mailbox, mailboxOf } from "./mailbox.js";

/**
 * The service as production runs it — `assemble`, a real Postgres as the
 * runtime role, the built clients — with a scripted model in place of the real
 * one, so a browser run costs nothing and says the same thing every time.
 *
 *   PORT                   default 4173
 *   E2E_RESET=0            keep the database instead of starting from nothing
 *   E2E_MODEL_LATENCY_MS   how long the fake model takes, default 300
 *   DATABASE_POOL_MAX      default 20
 *   E2E_RUNNER=local       run code questions in-process with no isolation —
 *                          for this machine's own tests and screenshots only
 *   E2E_RUNNER=simulated   run nothing, take E2E_RUNNER_MS (default 400) a program:
 *                          for the contest load run
 *   JUDGE_CONCURRENCY, JUDGE_QUEUE_MAX, JUDGE_WAIT_MS   the judge's queue, as in production
 *   E2E_CONTEST_SWEEP_MS   how often a proctored contest's sweep runs (main.ts: every 15 s), default 2000:
 *                          a browser test cannot wait 15 s for each step of a contest's clock; 0 for never
 */
const port = Number.parseInt(process.env["PORT"] ?? "4173", 10);
if (process.env["E2E_RESET"] !== "0") await resetDatabase(hashPassword);

// Code runs the way the runner service runs it, minus the kernel boundary:
// never with anyone else's code.
const runner: CodeRunner | undefined =
  process.env["E2E_RUNNER"] === "local"
    ? (() => {
        const workRoot = join(tmpdir(), "parikshaa-e2e-runs");
        mkdirSync(workRoot, { recursive: true });
        // Code Studio's Submit is judged as in production, in a Chromium of its own, outside the page under test.
        const judged: CodeRunner = { run: (request) => webJudge(chromiumPath, () => localStage(workRoot))(request, { workRoot, slot: null }) };
        return new WebRoutedRunner({ run: (request) => execute(request, { workRoot, slot: null }) }, judged);
      })()
    : process.env["E2E_RUNNER"] === "simulated"
      ? simulatedRunner(Number.parseInt(process.env["E2E_RUNNER_MS"] ?? "400", 10))
      : undefined;

/**
 * For the contest load run: a runner that takes about `ms` per program and
 * runs nothing — a program that says WRONG fails every test, any other passes
 * them. What a real runner can do at once is the judge's concurrency.
 */
function simulatedRunner(ms: number): CodeRunner {
  const pause = (n: number) => new Promise((r) => setTimeout(r, n));
  return {
    run: async (request) => {
      // A program that never ends (the proctored contest's load run, CONTEST.md §8.2 C6): each test it reaches takes
      // its whole time limit, as a real `sleep` would, until the request's stop rule ends the run (a contest's Submit
      // stops at its first failure, or two time limits, or its wall time); without one, every test.
      if (request.source.includes("SLEEP_FOREVER")) {
        const limit = request.limits?.timeMs ?? 2_000;
        const stop = request.stop;
        const reached =
          stop === undefined
            ? request.tests.length
            : Math.max(1, Math.min(request.tests.length, stop.afterFailures ?? Infinity, stop.timeLimits ?? 2, stop.wallMs === undefined ? Infinity : Math.ceil(stop.wallMs / limit)));
        await pause(limit * reached);
        const ran = request.tests.slice(0, reached).map((t) => ({ id: t.id, status: "time_limit" as const, timeMs: limit, memoryKb: 9000, stdout: "", stderr: "" }));
        return reached < request.tests.length ? { compiled: true, tests: ran, stopped: "failures", stoppedEarly: true } : { compiled: true, tests: ran };
      }
      await pause(ms * (0.5 + Math.random()));
      const wrong = request.source.includes("WRONG");
      return {
        compiled: true,
        tests: request.tests.map((t) => ({ id: t.id, status: wrong ? "wrong_answer" : "passed", timeMs: 12, memoryKb: 9000, stdout: wrong ? "0\n" : t.expected, stderr: "" })),
      };
    },
  };
}
const judgeNumber = (name: string) => (process.env[name] === undefined ? undefined : Number.parseInt(process.env[name]!, 10));

const sql = connect(appUrl, { max: Number.parseInt(process.env["DATABASE_POOL_MAX"] ?? "20", 10) });
const { app, worker, contests, questionDrafts, hireScreening, hireChecks, hireTests, hireInterviews, hireOffers } = assemble({
  sql,
  client: fakeModel({ latencyMs: Number.parseInt(process.env["E2E_MODEL_LATENCY_MS"] ?? "300", 10) }).client,
  // Sahayak's AI open, on the scripted model above, as the API's own harness has it: each Learn spec says through its
  // site's overview (`ai`) whether it plays the launch (coming soon) or a paid plan, and the API's own tests hold the
  // 403 coming_soon refusals. SAHAYAK=soon runs the stack as every real server is (sahayak.ts TUTOR_COMING_SOON).
  tutorSoon: process.env["SAHAYAK"] === "soon",
  // Sahayak in projects, on the same scripted model: a site has it once a spec turns its switch on.
  projectAgent: {},
  secret: SECRET,
  dataKey: DATA_KEY,
  // Razorpay without Razorpay: the browser suite's Checkout signs with the fake's key secret.
  gateway: new FakeRazorpay(),
  ...(runner === undefined ? {} : { runner }),
  judge: {
    ...(judgeNumber("JUDGE_CONCURRENCY") === undefined ? {} : { concurrency: judgeNumber("JUDGE_CONCURRENCY")! }),
    ...(judgeNumber("JUDGE_QUEUE_MAX") === undefined ? {} : { maxWaiting: judgeNumber("JUDGE_QUEUE_MAX")! }),
    ...(judgeNumber("JUDGE_WAIT_MS") === undefined ? {} : { waitMs: judgeNumber("JUDGE_WAIT_MS")! }),
  },
  supplier: { legalName: "Parikshaa Assessments Pvt Ltd", gstin: "29AAGCP4401A1ZW", address: "12 Residency Road, Bengaluru", sac: "998399" },
  publicUrl: process.env["PUBLIC_URL"] ?? `http://localhost:${port}`,
  // Email and WhatsApp set up, as a pilot's are; nothing leaves the machine
  // (and no worker runs but Hire's, below, so messages stay queued, as the Candidates tab shows).
  mailer: new Mailbox(mailboxOf(port)),
  // Hire's candidate pages say who hears complaints, and Parikshaa's operator says which companies are real.
  hireGrievance: { name: "Grievance Officer", email: "grievance@parikshaa.e2e.test" },
  operators: OPERATORS,
  // One person in Learn and Jobs (HIRE_LEARN_SITE).
  hireLearnSite: LEARN_AND_JOBS,
  whatsapp: new OutboxLog(),
  // A stand-in Lever on this machine, for the screenshots: only then may outbound calls reach localhost.
  ...(process.env["E2E_LEVER_URL"] === undefined ? {} : { atsBases: { lever: process.env["E2E_LEVER_URL"] }, http: { allowPrivate: true, timeoutMs: 5_000 } }),
  // Institutions may sign themselves up, as a pilot deployment lets them.
  signup: { trialCredits: 25, pricePaise: 4_900 },
  server: {
    // Every browser's tests sign up from this one address.
    signupLimit: { perSecond: 1, burst: 100 },
    // As if one proxy of ours stood in front (server.ts trustHops: only from this machine): a test whose page must
    // come from an address of its own says so with X-Forwarded-For (the practice sign-up's limit, 20 an address, is
    // fixed in practice-routes.ts and the whole suite signs up from here). Without the header, the socket's address.
    trustProxy: 1,
    // Firefox under Playwright now and then never finishes a new tab's first
    // navigation to a page sending Cross-Origin-Opener-Policy — each time a
    // different test, always that first goto, never in Chromium or WebKit.
    // The API's own tests hold the header to production.
    openerPolicy: false,
    clients: {
      web: fileURLToPath(new URL("../../web/dist", import.meta.url)),
      console: fileURLToPath(new URL("../../console/dist", import.meta.url)),
    },
    ...(process.env["LOG_LEVEL"] === undefined ? {} : { log: { level: process.env["LOG_LEVEL"] } }),
    ...(process.env["RATE_LIMITS"] === "off" ? { rateLimits: false as const } : {}),
  },
});
// Firefox keeps an idle connection for 115 seconds, and hands one left by an
// earlier test to the next; a server that hangs up first (Fastify's 72)
// can do it just as a page's request arrives, which then never answers.
app.server.keepAliveTimeout = 120_000;
// A proctored contest's clock and the server's own signals (main.ts runs the same tick): one process here, so no lock.
const sweepEvery = Number.parseInt(process.env["E2E_CONTEST_SWEEP_MS"] ?? "2000", 10);
const contestSweep = contests.sweep;
if (contestSweep !== undefined && sweepEvery > 0) {
  setInterval(() => {
    contestSweep.tick().catch((error: unknown) => process.stderr.write(`contest sweep failed: ${error instanceof Error ? error.message : String(error)}\n`));
  }, sweepEvery).unref();
}
// Questions drafted for a bank (main.ts ticks every 5 s): the scripted model writes them, and a browser test waits less.
setInterval(() => {
  questionDrafts.tick().catch((error: unknown) => process.stderr.write(`question drafts failed: ${error instanceof Error ? error.message : String(error)}\n`));
}, 1000).unref();
// Hire's own work (main.ts ticks every 5 s and every 5 minutes): its mails, the news of a test it waits for, the AI's readings
// and checks. Only Hire's messages are sent: every other spec's stay queued, as those specs expect.
let hiring = false;
setInterval(() => {
  if (hiring) return;
  hiring = true;
  void (async () => {
    const due = await sql.query<{ purpose: string }>(`SELECT DISTINCT purpose FROM outbox WHERE kind IN ('hire', 'webhook') AND status = 'pending' AND send_after <= now()`);
    if (due.length > 0) await worker.tick(25, due.map((d) => d.purpose));
    for (const part of [hireScreening, hireChecks, hireTests, hireInterviews, hireOffers]) await part.tick();
  })()
    .catch((error: unknown) => process.stderr.write(`hire failed: ${error instanceof Error ? error.message : String(error)}\n`))
    .finally(() => (hiring = false));
}, 1000).unref();
await app.listen({ port, host: "127.0.0.1" });
process.stdout.write(`e2e server on http://localhost:${port}\n`);

for (const signal of ["SIGINT", "SIGTERM"] as const) {
  process.once(signal, () => void app.close().then(() => sql.end()).then(() => process.exit(0)));
}
