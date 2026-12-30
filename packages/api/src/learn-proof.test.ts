import { mkdtemp } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import type Anthropic from "@anthropic-ai/sdk";
import type { PGlite } from "@electric-sql/pglite";
import type { FastifyInstance } from "fastify";
import { afterAll, beforeAll, beforeEach, describe, expect, it } from "vitest";
import { DEFAULT_LEARN_CONFIG, type CodeQuestion, type OrgId, type Proof, type ProofCheckView, type ProofPage, type ProofStanding, type ShownCodeQuestion } from "@parikshaa/core";
import { execute, RunnerUnavailable, type CodeRunner, type RunRequest } from "@parikshaa/runner";
import { learnScoped, LedgerStore, pgliteExecutor, PracticeStore, practiceStaff, readLearnerData, staffScope } from "@parikshaa/store";
import type { LearnLanes } from "./learn-lanes.js";
import { recheckDays } from "./learn-proof.js";
import { addOrganisation, addStaff, bearer, enrolTotp, freshDatabase, signIn, wire } from "./testing/harness.js";

/** "Verified" and the Pramaan Score over the HTTP API, as `parikshaa_app`, with programs that really run. */

type Check = ProofCheckView<ShownCodeQuestion>;
const DAY = 86_400_000;
const S = "/practice/nit-practice";
const P = `${S}/proof`;
const GOOD = "n = int(input())\ntotal = 0\nfor i in range(1, n + 1):\n    total += i * i\nprint(total)\n";
const START = Date.parse("2026-12-20T10:00:00Z");
let clock = START;
/** The judge turns every question's program away; and what it was sent since `sent` was emptied. */
let away = false;
let sent: RunRequest[] = [];

let db: PGlite;
let app: FastifyInstance;
let lanes: LearnLanes;
let org: OrgId;
let owner = "";
let me = "";
let myId = "";
let people = 0;
const problem: Record<string, string> = {};

const call = (method: string, url: string, who: string | null = me, body?: object) =>
  app.inject({ method: method as "GET", url, remoteAddress: `10.1.0.${people + 1}`, headers: who === null ? {} : bearer(who), ...(body === undefined ? {} : { payload: body }) });
async function ok<A = never>(method: string, url: string, body?: object, who: string | null = me): Promise<A> {
  const res = await call(method, url, who, body);
  expect(res.statusCode, `${method} ${url}: ${res.payload}`).toBeLessThan(300);
  return (res.payload === "" || res.statusCode === 204 ? null : res.json()) as A;
}
async function no(status: number, error: string, method: string, url: string, body?: object, who: string | null = me): Promise<void> {
  const res = await call(method, url, who, body);
  expect([res.statusCode, (res.json() as { error: string }).error], `${method} ${url}: ${res.payload}`).toEqual([status, error]);
}
async function feature(on: boolean): Promise<void> {
  const { version } = await ok<{ version: number }>("GET", "/practice-admin/learn-config", undefined, owner);
  await ok("PUT", "/practice-admin/learn-config", { version, config: { ...DEFAULT_LEARN_CONFIG, features: { ...DEFAULT_LEARN_CONFIG.features, verified: on } } }, owner);
}

const question = (languages: readonly string[], samples: readonly string[]): CodeQuestion =>
  ({ id: "q", kind: "code", stem: "Squares", maxScore: 100, rubric: [], language: languages[0], languages, tests: [...samples.map((input, i) => ({ id: `s${i}`, input, expected: String(squares(Number(input))), hidden: false, weight: 1 })), { id: "h", input: "77", expected: String(squares(77)), hidden: true, weight: 1 }] }) as unknown as CodeQuestion;
const squares = (n: number) => (n * (n + 1) * (2 * n + 1)) / 6;

beforeAll(async () => {
  const options = { workRoot: await mkdtemp(join(tmpdir(), "proof-")), slot: null };
  const runner: CodeRunner = {
    run: async (request) => {
      sent.push(request);
      if (away && request.stop?.timeLimits === 1) throw new RunnerUnavailable("away");
      return execute(request, options);
    },
  };
  db = await freshDatabase();
  const wired = await wire(pgliteExecutor(db), { client: {} as unknown as Anthropic, runner });
  ({ app, learnLanes: lanes } = wired);
  (lanes.base as { now: () => number }).now = () => clock;
  org = await addOrganisation(wired.identity, "org-a", "NIT");
  await addStaff(wired.identity, org, "owner@nit.test", "owner");
  await addStaff(wired.identity, org, "author@nit.test", "author");
  await db.exec(`SET ROLE parikshaa_app`);
  owner = await signIn(app, "owner@nit.test");
  await enrolTotp(app, owner);
  await ok("PUT", "/practice-admin/site", { slug: "nit-practice", title: "NIT", welcome: "", open: true }, owner);
  const store = new PracticeStore(pgliteExecutor(db));
  const add = async (slug: string, q: CodeQuestion, difficulty: "easy" | "medium" | "hard", tags: readonly string[]) => {
    const p = await store.addProblem(org, { slug, title: slug, question: q, difficulty, tags: [...tags], editorial: "", hint: "", fromBank: null, position: 0, published: true });
    problem[slug] = p.id;
  };
  await add("squares", question(["python", "cpp"], ["3", "5"]), "medium", ["math"]);
  await add("cubes", question(["python"], ["4", "6"]), "easy", ["graphs"]);
  await add("roots", question(["python"], ["4", "6"]), "easy", ["dp"]);
  await add("bones", question(["python"], ["4", "6"]), "easy", ["heap"]);
  await add("shell", question(["c"], ["2"]), "easy", []);
  await feature(true);
}, 90_000);
afterAll(async () => {
  await app.close();
  await db.close();
});
beforeEach(async () => {
  clock = START;
  away = false;
  sent = [];
  const made = await ok<{ token: string; learner: { id: string } }>("POST", `${S}/signup`, { name: "Asha", email: `asha${++people}@example.com`, password: "a long enough password" }, null);
  me = made.token;
  myId = made.learner.id;
});

const submit = (slug: string, source = GOOD, language = "python") => ok<{ status: string }>("POST", `${S}/problems/${slug}/submit`, { answer: source, language });
const standing = (slug: string) => ok<ProofStanding>("GET", `${P}/problems/${slug}`);
/** Ask, wait for the judge, and open. */
async function open(slug: string): Promise<Check> {
  const asked = await ok<Check>("POST", `${P}/problems/${slug}`);
  await lanes.proof.settle();
  return ok<Check>("POST", `${P}/checks/${asked.id}/open`);
}
/** What the server kept as the answers: as a learner who knows their code would say. */
async function rightAnswers(id: string): Promise<string[][]> {
  return ((await lanes.proof.store.check(org, myId, id))!.questions as { answer: string[] }[]).map((q) => q.answer);
}
const answer = (id: string, answers: readonly (readonly string[])[]) => ok<Check>("POST", `${P}/checks/${id}/answers`, { answers });
async function verify(slug: string): Promise<Check> {
  await submit(slug);
  const check = await open(slug);
  return answer(check.id, await rightAnswers(check.id));
}

describe("from Submit to Verified", () => {
  it("asks about the learner's own code, tells no answer before they gave theirs, and moves the score", async () => {
    expect(await standing("squares")).toMatchObject({ status: "none", ask: null, wait: "not_solved" });
    await submit("squares");
    expect(await standing("squares")).toMatchObject({ status: "solved", ask: "verify", wait: null });

    const asked = await ok<Check>("POST", `${P}/problems/squares`);
    expect(asked).toMatchObject({ kind: "verify", state: "waiting", questions: [], code: null, result: null });
    await lanes.proof.settle();
    const ready = await ok<Check>("GET", `${P}/checks/${asked.id}`);
    expect(ready).toMatchObject({ state: "ready", questions: [], code: null });
    expect(ready.count).toBeGreaterThanOrEqual(2);

    const opened = await ok<Check>("POST", `${P}/checks/${asked.id}/open`);
    const answers = await rightAnswers(asked.id);
    expect(opened).toMatchObject({ state: "open", code: { language: "python", source: GOOD }, endsAt: new Date(START + ready.count * 3 * 60_000).toISOString(), result: null });
    expect(opened.questions).toHaveLength(ready.count);
    for (const q of opened.questions) expect(Object.keys(q).sort()).toEqual(["change", "inputs", "kind", "line", "variable"]);
    // The answer to an output is worked out here too: the sum of squares.
    for (const [i, q] of opened.questions.entries()) if (q.kind === "output") expect(answers[i]).toEqual(q.inputs.map((n) => String(squares(Number(n)))));

    const done = await answer(asked.id, answers);
    expect(done).toMatchObject({ state: "passed", result: { right: ready.count, need: 2, late: false, change: { change: 5, after: 305 }, retryAt: null } });
    expect(done.result!.answers.map((a) => a.answer)).toEqual(answers);
    expect(await standing("squares")).toEqual({ status: "verified", ask: null, wait: null, retryAt: null, check: null });

    const page = await ok<ProofPage>("GET", P);
    expect(page.proof).toMatchObject({ score: 305, practice: 5, proctored: 0, verified: { medium: 1, total: 1 }, graph: [{ day: "2026-12-20", score: 305 }], companies: false });
    expect(page.history).toMatchObject([{ seq: 1, change: 5, before: 300, after: 305, cause: "verified", about: { slug: "squares" }, appealable: false }]);
    expect(page.rechecks).toMatchObject([{ slug: "squares", due: false }]);
    expect(await lanes.proof.proofOf({ orgId: org, id: myId })).toEqual(page.proof);
    // Answered once: sent again, it stands as it ended.
    expect(await answer(asked.id, [["0"], ["0"], ["0"]])).toMatchObject({ state: "passed" });
    expect((await ok<ProofPage>("GET", P)).history).toHaveLength(1);
  }, 60_000);

  it("Submit answers before a question's program is even asked for, and a full judge only makes the questions wait", async () => {
    away = true;
    await submit("squares");
    expect(sent.every((r) => r.stop?.timeLimits !== 1)).toBe(true);
    const asked = await ok<Check>("POST", `${P}/problems/squares`);
    await lanes.proof.settle();
    expect(await ok<Check>("GET", `${P}/checks/${asked.id}`)).toMatchObject({ state: "waiting" });
    await lanes.proof.settle();
    expect(await submit("squares")).toMatchObject({ status: "passed" });
    // Not open yet: Run is open. The judge has room again: the next look makes them.
    expect((await call("POST", `${S}/problems/squares/run`, me, { source: GOOD, language: "python" })).statusCode).toBe(200);
    away = false;
    await ok("GET", `${P}/checks/${asked.id}`);
    await lanes.proof.settle();
    expect(await ok<Check>("GET", `${P}/checks/${asked.id}`)).toMatchObject({ state: "ready" });
  }, 60_000);

  it("not passed, the solve stays Solved, nothing is lost, and there are other questions a day later", async () => {
    await submit("squares");
    const first = await open("squares");
    const done = await answer(first.id, first.questions.map((q) => q.inputs.map(() => "nothing like it")));
    expect(done).toMatchObject({ state: "failed", result: { right: 0, change: null, retryAt: new Date(START + DAY).toISOString() } });
    expect(await standing("squares")).toMatchObject({ status: "solved", ask: null, wait: "later", retryAt: new Date(START + DAY).toISOString() });
    await no(409, "not_yet", "POST", `${P}/problems/squares`);
    expect(await ok<ProofPage>("GET", P)).toMatchObject({ proof: null, history: [], next: [{ slug: "squares" }] });
    clock += DAY;
    const second = await open("squares");
    expect(second.id).not.toBe(first.id);
    // Not one of them again: its answer was told.
    for (const q of second.questions) expect(first.questions).not.toContainEqual(q);
    expect(await answer(second.id, await rightAnswers(second.id))).toMatchObject({ state: "passed" });
  }, 60_000);

  it("holds the clock itself: too late is not passed, whatever comes", async () => {
    await submit("cubes");
    const check = await open("cubes");
    const answers = await rightAnswers(check.id);
    clock = Date.parse(check.endsAt!) + 11_000;
    expect(await answer(check.id, answers)).toMatchObject({ state: "failed", result: { late: true, right: 0 } });
  }, 60_000);

  it("keeps Run closed while they are open, and one set at a time", async () => {
    await submit("squares");
    await submit("cubes");
    const check = await open("squares");
    await no(409, "questions_open", "POST", `${S}/problems/squares/run`, { source: GOOD, language: "python", input: "9" });
    expect(await standing("cubes")).toMatchObject({ ask: null, wait: "other_open" });
    expect(await standing("squares")).toMatchObject({ check: check.id });
    // Asked for again, or opened again, it is the same set with the same clock.
    expect(await ok<Check>("POST", `${P}/problems/squares`)).toMatchObject({ id: check.id, endsAt: check.endsAt });
    clock += 60_000;
    expect(await ok<Check>("POST", `${P}/checks/${check.id}/open`)).toMatchObject({ endsAt: check.endsAt });
    await answer(check.id, [["1"]]);
    expect((await call("POST", `${S}/problems/squares/run`, me, { source: GOOD, language: "python", input: "9" })).statusCode).toBe(200);
    expect(await standing("cubes")).toMatchObject({ ask: "verify" });
  }, 60_000);

  it("says not yet for a language it does not ask about, and holds nothing against code it finds no question on", async () => {
    await db.exec(`RESET ROLE`);
    await db.query(`INSERT INTO practice_submissions (org_id, id, learner_id, problem_id, language, answer, status) VALUES ('org-a', $1, $2, $3, 'c', 'int main(){}', 'passed')`, [`c-${myId}`, myId, problem["shell"]]);
    await db.exec(`SET ROLE parikshaa_app`);
    expect(await standing("shell")).toMatchObject({ status: "solved", ask: null, wait: "not_yet" });

    await submit("cubes", "import random\nn = int(input())\nprint(n * (n + 1) * (2 * n + 1) // 6 if n in (4, 6, 77) else random.random())\n");
    const asked = await ok<Check>("POST", `${P}/problems/cubes`);
    await lanes.proof.settle();
    expect(await ok<Check>("GET", `${P}/checks/${asked.id}`)).toMatchObject({ state: "none", result: null });
    expect(await standing("cubes")).toMatchObject({ status: "solved", wait: "later" });
    await submit("cubes"); // Other code: asked about at once.
    expect(await standing("cubes")).toMatchObject({ ask: "verify" });
  }, 60_000);

  it("is each learner's own, needs an account, and is refused while the feature is off", async () => {
    await submit("squares");
    const check = await open("squares");
    const mine = me;
    const other = (await ok<{ token: string }>("POST", `${S}/signup`, { name: "Ravi", email: `ravi${++people}@example.com`, password: "a long enough password" }, null)).token;
    await no(404, "not_found", "GET", `${P}/checks/${check.id}`, undefined, other);
    await no(404, "not_found", "POST", `${P}/checks/${check.id}/answers`, { answers: [] }, other);
    await no(401, "sign_in_required", "GET", P, undefined, null);
    await feature(false);
    try {
      for (const [method, url] of [["GET", P], ["GET", `${P}/problems/squares`], ["POST", `${P}/problems/squares`], ["GET", `${P}/checks/${check.id}`]] as const) await no(403, "off", method, url, undefined, mine);
      expect(await lanes.proof.proofOf({ orgId: org, id: myId })).toBeNull();
      expect((await call("POST", `${S}/problems/squares/run`, mine, { source: GOOD, language: "python" })).statusCode).toBe(200);
    } finally {
      await feature(true);
    }
  }, 60_000);
});

describe("the later re-check", () => {
  it("comes 7 to 30 days later, is one question, and passed makes the solve count more", async () => {
    await verify("squares");
    const [due] = (await ok<ProofPage>("GET", P)).rechecks;
    const days = (Date.parse(due!.dueAt) - START) / DAY;
    expect(days).toBeGreaterThanOrEqual(7);
    expect(days).toBeLessThanOrEqual(30);
    clock = Date.parse(due!.dueAt);
    expect(await standing("squares")).toMatchObject({ status: "verified", ask: "recheck" });
    const check = await open("squares");
    expect(check).toMatchObject({ kind: "recheck", count: 1, minutes: 3 });
    expect(await answer(check.id, await rightAnswers(check.id))).toMatchObject({ state: "passed", result: { need: 1, change: { change: 1, after: 306 } } });
    expect(await ok<ProofPage>("GET", P)).toMatchObject({ rechecks: [], proof: { score: 306 } });
    expect(await standing("squares")).toMatchObject({ status: "verified", ask: null });
  }, 60_000);

  it("not passed, the solve is Solved again and the score a little lower; an appeal is answered by a person", async () => {
    await verify("squares");
    clock += 31 * DAY;
    const check = await open("squares");
    expect(await answer(check.id, [["wrong"]])).toMatchObject({ state: "failed", result: { change: { change: -5, after: 300 } } });
    expect(await standing("squares")).toMatchObject({ status: "solved", wait: "later" });
    const page = await ok<ProofPage>("GET", P);
    expect(page.proof).toMatchObject({ score: 300, verified: { total: 0 } });
    expect(page.history.map((r) => [r.seq, r.cause, r.appealable])).toEqual([[2, "recheck_failed", true], [1, "verified", false]]);

    await no(404, "not_found", "POST", `${P}/history/1/appeal`, { body: "There is nothing lost in this row at all." });
    await ok("POST", `${P}/history/2/appeal`, { body: "My power went out before I could answer the question." });
    await no(409, "limit_reached", "POST", `${P}/history/2/appeal`, { body: "My power went out before I could answer the question." });

    const { appeals } = await ok<{ appeals: { id: string; learner: { id: string }; row: { change: number } }[] }>("GET", "/practice-admin/proof-appeals", undefined, owner);
    const mine = appeals.find((a) => a.learner.id === myId)!;
    expect(mine.row.change).toBe(-5);
    expect(await ok("GET", `/practice-admin/proof-appeals/${mine.id}`, undefined, owner)).toMatchObject({ check: { state: "failed", code: { source: GOOD }, result: { answers: [{ right: false, given: ["wrong"] }] } } });
    await no(403, "forbidden", "GET", "/practice-admin/proof-appeals", undefined, await signIn(app, "author@nit.test"));
    await ok("POST", `/practice-admin/proof-appeals/${mine.id}`, { upheld: true, reason: "There was an outage that evening." }, owner);
    await no(404, "not_found", "POST", `/practice-admin/proof-appeals/${mine.id}`, { upheld: false, reason: "Second thoughts" }, owner);
    const after = await ok<ProofPage>("GET", P);
    expect(after.proof).toMatchObject({ score: 305 });
    expect(after.history.map((r) => [r.cause, r.change])).toEqual([["appeal_upheld", 5], ["recheck_failed", -5], ["verified", 5]]);
    expect(after.history[1]!.appeal).toMatchObject({ outcome: "upheld", reason: "There was an outage that evening." });
    const audit = await new LedgerStore(lanes.base.sql).listAudit(staffScope(org), 200);
    expect(audit.filter((a) => a.action === "learn.proof_appeal_upheld")).toHaveLength(1);
  }, 60_000);

  it("three that are due come before a new solve is Verified", async () => {
    for (const slug of ["cubes", "roots", "bones"]) await verify(slug);
    await submit("squares");
    expect(await standing("squares")).toMatchObject({ ask: "verify" });
    clock += 31 * DAY;
    expect(await standing("squares")).toMatchObject({ ask: null, wait: "rechecks_first" });
    expect((await ok<ProofPage>("GET", P)).rechecks.filter((r) => r.due)).toHaveLength(3);
  }, 60_000);

  it("falls on any of its days, the first for a sooner second look", () => {
    expect([recheckDays(0, false), recheckDays(0.999999, false), recheckDays(0.7, true)]).toEqual([7, 30, 7]);
  });
});

describe("nobody has to be there", () => {
  it("the sweep makes what was left waiting and ends what ran out of time, and does it once", async () => {
    away = true;
    await submit("squares");
    const asked = await ok<Check>("POST", `${P}/problems/squares`);
    await lanes.proof.settle();
    away = false;
    clock += 10 * 60_000;
    await lanes.proof.sweep();
    expect((await lanes.proof.store.check(org, myId, asked.id))!.state).toBe("ready");
    await ok("POST", `${P}/checks/${asked.id}/open`);
    clock += 60 * 60_000;
    await lanes.proof.sweep();
    await lanes.proof.sweep();
    expect((await lanes.proof.store.check(org, myId, asked.id))!.state).toBe("failed");
  }, 60_000);

  it("a company sees nothing until the learner says yes, and all of it goes with the account", async () => {
    await verify("cubes");
    const proof = () => lanes.proof.proofOf({ orgId: org, id: myId }) as Promise<Proof>;
    expect((await proof()).companies).toBe(false);
    await ok("PUT", `${P}/companies`, { show: true });
    expect((await proof()).companies).toBe(true);
    const read = () => learnScoped(lanes.base.sql, practiceStaff(org), (tx) => readLearnerData(tx, org, myId));
    expect(await read()).toMatchObject({ proof: { history: [{ change: 2 }], settings: { companies: true } } });
    await new PracticeStore(lanes.base.sql).eraseLearner(org, myId);
    expect(await read()).not.toHaveProperty("proof");
  }, 60_000);
});
