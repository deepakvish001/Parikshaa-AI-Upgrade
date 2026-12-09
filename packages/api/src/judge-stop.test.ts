import { mkdtemp } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import type Anthropic from "@anthropic-ai/sdk";
import type { PGlite } from "@electric-sql/pglite";
import type { FastifyInstance } from "fastify";
import { afterEach, beforeAll, beforeEach, describe, expect, it } from "vitest";
import { orgId, questionId, type CodeQuestion } from "@parikshaa/core";
import { execute, type CodeRunner, type RunRequest, type RunResult } from "@parikshaa/runner";
import { pgliteExecutor, PracticeStore } from "@parikshaa/store";
import { SUBMIT_STOP, SUBMIT_WALL_MS } from "./practice.js";
import { addOrganisation, addStaff, bearer, enrolTotp, freshDatabase, signIn, wire } from "./testing/harness.js";

/**
 * The practice judge's Submit stops at the first failing test (runner `StopRule`, practice.ts SUBMIT_STOP): staging's
 * T3 got a 502, not a verdict, for an endless loop over S3 passbook-commands' 39 tests (each run to its time limit, the
 * request outlived the proxy in front of the API; LEARN-HANDOFF §5, 8 Dec 2026). Here the runner is the real one, in
 * process (inside the sandbox when the suite has root), so "quickly" is measured, not assumed. A stand-in runner then
 * checks the verdict a stop for the wall budget gives, and that Run (the examples) and an exam still run every test.
 * Runs as `parikshaa_app`.
 */

const ORG = orgId("org-a");
const L = "/practice/learn";
const PASSWORD = "a long enough password";
/** As many tests as passbook-commands has, the first two shown; each one's limit short, so the old way is still slow. */
const TESTS = Array.from({ length: 39 }, (_, i) => ({ id: `t${i + 1}`, input: `${i} ${i + 1}\n`, expected: `${2 * i + 1}\n`, hidden: i >= 2, weight: 1 }));
const LIMIT_MS = 400;

const sum: CodeQuestion = {
  id: questionId("sum"),
  kind: "code",
  stem: "Read two integers and print their sum.",
  maxScore: 10,
  rubric: [],
  language: "python",
  languages: ["python"],
  tests: TESTS,
  limits: { timeMs: LIMIT_MS, memoryMb: 256 },
};

const ENDLESS = "while True:\n    pass\n";
const RIGHT = "a, b = map(int, input().split())\nprint(a + b)\n";
/** Right on every test but the fourth, where it prints one too many. */
const WRONG_AT_4 = "a, b = map(int, input().split())\nprint(a + b + (1 if a == 3 else 0))\n";

const isRoot = process.getuid?.() === 0;
let workRoot: string;
/** What the runner was sent, and what it gave back. */
const sent: RunRequest[] = [];
const got: RunResult[] = [];
let stand: ((request: RunRequest) => Promise<RunResult>) | null = null;
const runner: CodeRunner = {
  run: async (request) => {
    sent.push(request);
    const result = await (stand ?? ((r: RunRequest) => execute(r, { workRoot, slot: isRoot ? { uid: 61052, gid: 61052 } : null })))(request);
    got.push(result);
    return result;
  },
};

let db: PGlite;
let app: FastifyInstance;
let owner: string;
let asha: string;

beforeAll(async () => {
  workRoot = await mkdtemp(join(tmpdir(), "judge-stop-"));
});

beforeEach(async () => {
  sent.length = 0;
  got.length = 0;
  stand = null;
  db = await freshDatabase();
  const sql = pgliteExecutor(db);
  let identity;
  ({ app, identity } = await wire(sql, { client: {} as unknown as Anthropic, runner }));
  const org = await addOrganisation(identity, "org-a", "Parikshaa");
  await addStaff(identity, org, "owner@parikshaa.test", "owner", "Asha Rao");
  await db.exec(`SET ROLE parikshaa_app`);
  owner = await signIn(app, "owner@parikshaa.test");
  await enrolTotp(app, owner);
  const site = await app.inject({ method: "PUT", url: "/practice-admin/site", headers: bearer(owner), payload: { slug: "learn", title: "Parikshaa Learn", welcome: "", open: true } });
  expect(site.statusCode, site.payload).toBe(200);
  await new PracticeStore(pgliteExecutor(db)).addProblem(ORG, { slug: "sum", title: "Sum", question: sum, difficulty: "easy", tags: [], editorial: "", hint: "", fromBank: null, position: 1, published: true });
  const signup = await app.inject({ method: "POST", url: `${L}/signup`, payload: { name: "Asha", email: "asha@example.com", password: PASSWORD } });
  expect(signup.statusCode, signup.payload).toBe(201);
  asha = signup.json().token;
});

afterEach(async () => {
  await app.close();
  await db.close();
});

const submit = (source: string) => app.inject({ method: "POST", url: `${L}/problems/sum/submit`, headers: bearer(asha), payload: { answer: source, language: "python" } });

describe("a practice Submit on the real runner", () => {
  it("answers an endless loop over 39 tests with a time limit at once: one test run, the rest never started", async () => {
    const started = Date.now();
    const res = await submit(ENDLESS);
    const took = Date.now() - started;
    expect(res.statusCode, res.payload).toBe(200);
    const verdict = res.json();
    expect(verdict).toMatchObject({ status: "time_limit", passed: 0, total: 39, stopped: "failures" });
    expect(verdict.cases).toHaveLength(1);
    expect(verdict.cases[0]).toMatchObject({ number: 1, visible: true, status: "time_limit", input: "0 1\n" });
    // The runner was asked to stop, ran one test, and said why it stopped.
    expect(sent[0]!.stop).toEqual(SUBMIT_STOP);
    expect(got[0]).toMatchObject({ compiled: true, stopped: "failures" });
    expect(got[0]!.compiled && got[0]!.tests.map((t) => t.status)).toEqual(["time_limit"]);
    // One limit, not 39 of them (39 × 400 ms = 15.6 s and each one's start): well inside the proxy's time, under load too.
    expect(took).toBeLessThan(10_000);
    // Recorded as the learner sees it.
    const mine = await app.inject({ method: "GET", url: `${L}/problems/sum/submissions`, headers: bearer(asha) });
    expect(mine.json().submissions[0]).toMatchObject({ status: "time_limit", passed: 0, total: 39 });
  }, 30_000);

  it("stops at the first wrong answer and names it; a right answer runs every test", async () => {
    const wrong = (await submit(WRONG_AT_4)).json();
    expect(wrong).toMatchObject({ status: "wrong_answer", passed: 3, total: 39, stopped: "failures" });
    expect(wrong.cases.map((c: { status: string }) => c.status)).toEqual(["passed", "passed", "passed", "wrong_answer"]);
    // A hidden test's content never leaves, stopped or not.
    expect(wrong.cases[3]).toMatchObject({ number: 4, visible: false, input: null, stdout: null, stderr: null });
    expect(got[0]).toMatchObject({ stopped: "failures" });

    const right = (await submit(RIGHT)).json();
    expect(right).toMatchObject({ status: "passed", passed: 39, total: 39, stopped: null });
    expect(right.cases).toHaveLength(39);
    expect(got[1]!.compiled && "stopped" in got[1]!).toBe(false);
  }, 60_000);
});

describe("a Submit the wall budget stops", () => {
  it("is a time limit at the first test not run, each before it passed, and says why: in the verdict, and in the test where it is shown", async () => {
    // The runner ran the first test and then found the submission's budget spent (each test passed inside its limit).
    stand = async (request) => ({ compiled: true, tests: [{ id: request.tests[0]!.id, status: "passed", timeMs: 390, memoryKb: 900, stdout: "1\n", stderr: "" }], stopped: "wall" });
    const verdict = (await submit(RIGHT)).json();
    expect(verdict).toMatchObject({ status: "time_limit", passed: 1, total: 39, stopped: "wall" });
    expect(verdict.cases).toHaveLength(2);
    expect(verdict.cases[1]).toMatchObject({ number: 2, visible: true, status: "time_limit", timeMs: 0, input: "1 2\n", expectedOutput: "3\n", stdout: "" });
    expect(verdict.cases[1].stderr).toContain(`${SUBMIT_WALL_MS / 1000} s the judge gives one submission`);
    // Past the shown tests, the test's content (and so the note) is not shown; the verdict's `stopped` still says why.
    stand = async (request) => ({ compiled: true, tests: request.tests.slice(0, 5).map((t) => ({ id: t.id, status: "passed" as const, timeMs: 390, memoryKb: 900, stdout: t.expected, stderr: "" })), stopped: "wall" });
    const hidden = (await submit(RIGHT)).json();
    expect(hidden).toMatchObject({ status: "time_limit", passed: 5, total: 39, stopped: "wall" });
    expect(hidden.cases[5]).toMatchObject({ number: 6, visible: false, status: "time_limit", input: null, stderr: null });
  });

  it("leaves Run on the examples unstopped, every example run", async () => {
    stand = async (request) => ({ compiled: true, tests: request.tests.map((t) => ({ id: t.id, status: "time_limit" as const, timeMs: LIMIT_MS, memoryKb: 900, stdout: "", stderr: "" })) });
    const ran = await app.inject({ method: "POST", url: `${L}/problems/sum/run`, headers: bearer(asha), payload: { language: "python", source: ENDLESS } });
    expect(ran.statusCode, ran.payload).toBe(200);
    expect(sent[0]!.stop).toBeUndefined();
    expect(ran.json().results).toHaveLength(2);
  });
});
