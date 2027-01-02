import { mkdtemp } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import type Anthropic from "@anthropic-ai/sdk";
import type { PGlite } from "@electric-sql/pglite";
import type { FastifyInstance } from "fastify";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { execute, type CodeRunner } from "@parikshaa/runner";
import { pgliteExecutor, PracticeStore } from "@parikshaa/store";
import { scoreboard, streaks } from "./practice.js";
import { addOrganisation, addStaff, bearer, enrolTotp, freshDatabase, signIn, wire } from "./testing/harness.js";

/**
 * Practice sites (ROADMAP §15), through the HTTP API: an institution publishes
 * problems from its bank at /practice/<slug>, learners sign up and solve them,
 * alone or in contests. Code runs in the real runner. Runs as `parikshaa_app`,
 * so row-level security is live.
 */

const isRoot = process.getuid?.() === 0;
let workRoot: string;
const runner: CodeRunner = {
  run: (request) => execute(request, { workRoot, slot: isRoot ? { uid: 61080, gid: 61080 } : null }),
};

const LEARNER_PASSWORD = "a long enough password";

const MCQ = { kind: "mcq", stem: "Which sort is stable?", maxScore: 1, rubric: [], options: ["quicksort", "mergesort", "heapsort"], correctIndex: 1 };
const SUM = {
  kind: "code",
  stem: "Sum of two\n\nRead two integers and print their sum.",
  maxScore: 10,
  rubric: [],
  language: "python",
  languages: ["python"],
  tests: [
    { id: "sample", input: "2 3\n", expected: "5\n", hidden: false, weight: 1 },
    { id: "big", input: "4000000000 4000000000\n", expected: "8000000000\n", hidden: true, weight: 1 },
  ],
  limits: { timeMs: 3000 },
};
const ESSAY = { kind: "short", stem: "Explain recursion.", maxScore: 5, rubric: [{ id: "c1", description: "Names the base case", weight: 1 }], expectedPoints: ["base case"] };

const PYTHON_SUM = "a, b = map(int, input().split())\nprint(a + b)\n";
const HARDCODED = "print(5)\n";

let db: PGlite;
let app: FastifyInstance;
let owner: string;
let author: string;
let viewer: string;
let otherOwner: string;
const bank: Record<string, string> = {};

beforeEach(async () => {
  workRoot = await mkdtemp(join(tmpdir(), "api-practice-"));
  db = await freshDatabase();
  let identity;
  ({ app, identity } = await wire(pgliteExecutor(db), { client: {} as unknown as Anthropic, runner }));
  const org = await addOrganisation(identity, "org-a", "NIT Trichy");
  const other = await addOrganisation(identity, "org-b", "Elsewhere");
  await addStaff(identity, org, "owner@nit.test", "owner", "Ravi Kumar");
  await addStaff(identity, org, "author@nit.test", "author");
  await addStaff(identity, org, "viewer@nit.test", "viewer");
  await addStaff(identity, other, "owner@else.test", "owner");
  await db.exec(`SET ROLE parikshaa_app`);
  [owner, author, viewer, otherOwner] = (await Promise.all(["owner@nit.test", "author@nit.test", "viewer@nit.test", "owner@else.test"].map((e) => signIn(app, e)))) as [
    string,
    string,
    string,
    string,
  ];
  // Publishing Learn content needs two-step sign-in (D32).
  for (const token of [owner, otherOwner]) await enrolTotp(app, token);
  for (const [name, question, difficulty] of [
    ["mcq", MCQ, "easy"],
    ["sum", SUM, "medium"],
    ["essay", ESSAY, "hard"],
  ] as const) {
    const res = await call("POST", owner, "/bank", { question, difficulty, tags: [name === "sum" ? "math" : "sorting"] });
    expect(res.statusCode, res.payload).toBe(201);
    bank[name] = res.json().id;
  }
});

afterEach(async () => {
  await app.close();
  await db.close();
});

function call(method: "GET" | "POST" | "PUT" | "PATCH" | "DELETE", token: string | null, url: string, payload?: object) {
  const headers = token === null ? {} : bearer(token);
  return payload === undefined ? app.inject({ method, url, headers }) : app.inject({ method, url, headers, payload });
}

async function openSite(slug = "nit-practice") {
  const res = await call("PUT", owner, "/practice-admin/site", { slug, title: "NIT Practice", welcome: "Solve **daily**.", open: true });
  expect(res.statusCode, res.payload).toBe(200);
}

/** Publishing shows a problem to learners: the owner, with two-step sign-in (P06); an author writes drafts only. */
async function publish(name: string, extra: object = {}) {
  const res = await call("POST", owner, "/practice-admin/problems", { bankQuestionId: bank[name], ...extra });
  expect(res.statusCode, res.payload).toBe(201);
  return res.json() as { id: string; slug: string };
}

async function signUp(email = "asha@example.com", name = "Asha") {
  const res = await call("POST", null, "/practice/nit-practice/signup", { name, email, password: LEARNER_PASSWORD });
  expect(res.statusCode, res.payload).toBe(201);
  return res.json().token as string;
}

const submit = (token: string, slug: string, answer: string, extra: object = {}) =>
  call("POST", token, `/practice/nit-practice/problems/${slug}/submit`, { answer, ...extra });

describe("a practice site", () => {
  it("is found at its address only while open", async () => {
    expect((await call("GET", null, "/practice/nit-practice")).statusCode).toBe(404);
    await call("PUT", owner, "/practice-admin/site", { slug: "nit-practice", title: "NIT Practice", welcome: "", open: false });
    expect((await call("GET", null, "/practice/nit-practice")).statusCode).toBe(404);
    await openSite();
    expect((await call("GET", null, "/practice/nit-practice")).json()).toEqual({ slug: "nit-practice", title: "NIT Practice", welcome: "Solve **daily**." });
    // Another organisation cannot take the address.
    const taken = await call("PUT", otherOwner, "/practice-admin/site", { slug: "nit-practice", title: "Mine", welcome: "", open: true });
    expect(taken.statusCode).toBe(409);
  });

  it("keeps its address while the server's front page is at it", async () => {
    await openSite("front");
    vi.stubEnv("ROOT_SITE", "front");
    const save = (slug: string, title = "NIT Practice") => call("PUT", owner, "/practice-admin/site", { slug, title, welcome: "", open: true });
    expect((await save("elsewhere")).statusCode).toBe(422);
    expect((await save("front", "NIT")).statusCode).toBe(200);
    vi.stubEnv("ROOT_SITE", "");
    expect((await save("elsewhere")).statusCode).toBe(200);
    vi.unstubAllEnvs();
  });

  it("is run by its owner: an author cannot open it, a viewer cannot publish", async () => {
    expect((await call("PUT", author, "/practice-admin/site", { slug: "nit-practice", title: "x", welcome: "", open: true })).statusCode).toBe(403);
    expect((await call("POST", viewer, "/practice-admin/problems", { bankQuestionId: bank.mcq })).statusCode).toBe(403);
    expect((await call("GET", null, "/practice-admin/problems")).statusCode).toBe(401);
  });
});

describe("publishing", () => {
  beforeEach(() => openSite());

  it("copies a bank question under an address of its own; a short answer cannot be practised", async () => {
    const mcq = await publish("mcq", { editorial: "Merge sort never swaps equal keys." });
    expect(mcq.slug).toBe("which-sort-is-stable");
    const sum = await publish("sum");
    expect(sum.slug).toBe("sum-of-two");

    const essay = await call("POST", owner, "/practice-admin/problems", { bankQuestionId: bank.essay });
    expect(essay.statusCode).toBe(422);
    expect(essay.json().error).toBe("not_practicable");

    const list = (await call("GET", author, "/practice-admin/problems")).json().problems;
    expect(list.map((p: { slug: string; difficulty: string }) => [p.slug, p.difficulty])).toEqual([
      ["which-sort-is-stable", "easy"],
      ["sum-of-two", "medium"],
    ]);
    // Staff see the key; another organisation sees nothing.
    expect(list[0].question.correctIndex).toBe(1);
    expect((await call("GET", otherOwner, "/practice-admin/problems")).json().problems).toEqual([]);
  });

  it("can be edited and hidden from learners", async () => {
    const mcq = await publish("mcq");
    const patched = await call("PATCH", owner, `/practice-admin/problems/${mcq.id}`, { title: "Stable sorting", slug: "stable-sort", published: false, tags: ["sorting", "basics"] });
    expect(patched.statusCode, patched.payload).toBe(200);
    expect(patched.json()).toMatchObject({ slug: "stable-sort", title: "Stable sorting", published: false });
    expect((await call("GET", null, "/practice/nit-practice/problems")).json().problems).toEqual([]);
    expect((await call("GET", null, "/practice/nit-practice/problems/stable-sort")).statusCode).toBe(404);
  });
});

describe("learner accounts", () => {
  beforeEach(() => openSite());

  it("sign up, sign in, and are told nothing about which part of a sign-in failed", async () => {
    const short = await call("POST", null, "/practice/nit-practice/signup", { name: "Asha", email: "asha@example.com", password: "short" });
    expect(short.statusCode).toBe(422);
    const token = await signUp();
    expect((await call("GET", token, "/practice/nit-practice/me")).json()).toMatchObject({ name: "Asha", email: "asha@example.com" });

    const again = await call("POST", null, "/practice/nit-practice/signup", { name: "Asha 2", email: "ASHA@example.com", password: LEARNER_PASSWORD });
    expect(again.statusCode).toBe(409);

    const wrong = await call("POST", null, "/practice/nit-practice/signin", { email: "asha@example.com", password: "not the password at all" });
    const nobody = await call("POST", null, "/practice/nit-practice/signin", { email: "nobody@example.com", password: LEARNER_PASSWORD });
    expect([wrong.statusCode, nobody.statusCode]).toEqual([401, 401]);
    expect(wrong.json()).toEqual(nobody.json());

    const signedIn = await call("POST", null, "/practice/nit-practice/signin", { email: "asha@example.com", password: LEARNER_PASSWORD });
    expect(signedIn.statusCode).toBe(200);
    const second = signedIn.json().token as string;
    expect(second.startsWith("pl_")).toBe(true);

    await call("POST", second, "/practice/nit-practice/signout");
    expect((await call("GET", second, "/practice/nit-practice/me")).statusCode).toBe(401);
    expect((await call("GET", token, "/practice/nit-practice/me")).statusCode).toBe(200);
  });

  it("are refused sign-in for a while after repeated failures, and sign-up from one address is limited", async () => {
    await signUp();
    const wrong = () => call("POST", null, "/practice/nit-practice/signin", { email: "asha@example.com", password: "not the password at all" });
    for (let i = 0; i < 10; i++) expect((await wrong()).statusCode).toBe(401);
    expect((await wrong()).statusCode).toBe(429);
    // The right password too, from that address, for now.
    expect((await call("POST", null, "/practice/nit-practice/signin", { email: "asha@example.com", password: LEARNER_PASSWORD })).statusCode).toBe(429);
    // However the address is written: it is one account.
    for (const email of [" asha@example.com", "\t ASHA@example.com ", "Asha@Example.com"]) expect((await call("POST", null, "/practice/nit-practice/signin", { email, password: LEARNER_PASSWORD })).statusCode, email).toBe(429);

    const codes: number[] = [];
    for (let i = 0; i < 21; i++) {
      codes.push((await call("POST", null, "/practice/nit-practice/signup", { name: "Bot", email: `bot${i}@example.com`, password: "short" })).statusCode);
    }
    expect(codes.slice(0, 19).every((c) => c === 422)).toBe(true);
    expect(codes.at(-1)).toBe(429);
  });

  it("belong to one site: a token from another does not work here, nor does a staff token", async () => {
    await call("PUT", otherOwner, "/practice-admin/site", { slug: "else-practice", title: "Else", welcome: "", open: true });
    const elsewhere = await call("POST", null, "/practice/else-practice/signup", { name: "Asha", email: "asha@example.com", password: LEARNER_PASSWORD });
    expect(elsewhere.statusCode).toBe(201);
    expect((await call("GET", elsewhere.json().token, "/practice/nit-practice/me")).statusCode).toBe(401);
    expect((await call("GET", owner, "/practice/nit-practice/me")).statusCode).toBe(401);
  });

  it("can delete their account: sign-in ends, and what they solved still counts", async () => {
    const mcq = await publish("mcq");
    const token = await signUp();
    await submit(token, mcq.slug, "1");

    expect((await call("DELETE", token, "/practice/nit-practice/me")).statusCode).toBe(200);
    expect((await call("GET", token, "/practice/nit-practice/me")).statusCode).toBe(401);
    expect((await call("POST", null, "/practice/nit-practice/signin", { email: "asha@example.com", password: LEARNER_PASSWORD })).statusCode).toBe(401);
    // Their submission still counts toward the problem's numbers.
    expect((await call("GET", null, "/practice/nit-practice/problems")).json().problems[0]).toMatchObject({ solvedBy: 1, acceptance: 1 });
    // The address is free again.
    await signUp();
  });
});

describe("solving", () => {
  let mcq: { slug: string };
  let sum: { slug: string };
  let token: string;

  beforeEach(async () => {
    await openSite();
    mcq = await publish("mcq", { editorial: "Merge sort never swaps equal keys." });
    sum = await publish("sum", { editorial: "Python integers do not overflow." });
    token = await signUp();
  });

  it("serves a problem without its answer key or hidden tests, to anyone", async () => {
    const list = await call("GET", null, "/practice/nit-practice/problems");
    expect(list.json().problems.map((p: { slug: string; status: null }) => [p.slug, p.status])).toEqual([
      [mcq.slug, null],
      [sum.slug, null],
    ]);
    const res = await call("GET", null, `/practice/nit-practice/problems/${sum.slug}`);
    expect(res.statusCode).toBe(200);
    expect(res.json()).toMatchObject({ title: "Sum of two", difficulty: "medium", editorial: null, editorialLocked: true, status: null });
    expect(res.json().question.samples).toEqual([expect.objectContaining({ input: "2 3\n", output: "5\n" })]);
    for (const leak of ["4000000000", "8000000000", "hidden", "weight", "Python integers"]) expect(res.payload).not.toContain(leak);
    expect((await call("GET", null, `/practice/nit-practice/problems/${mcq.slug}`)).payload).not.toContain("correctIndex");
  });

  it("needs a signed-in learner to run or submit", async () => {
    expect((await submit(owner, mcq.slug, "1")).statusCode).toBe(401);
    expect((await call("POST", null, `/practice/nit-practice/problems/${sum.slug}/run`, { language: "python", source: PYTHON_SUM })).statusCode).toBe(401);
  });

  it("judges a choice, opens the editorial after three wrong tries, and counts the first solve once", async () => {
    for (let i = 0; i < 2; i++) expect((await submit(token, mcq.slug, "0")).json()).toMatchObject({ status: "wrong_answer", firstSolve: false });
    expect((await call("GET", token, `/practice/nit-practice/problems/${mcq.slug}`)).json()).toMatchObject({ editorial: null, status: "attempted" });
    await submit(token, mcq.slug, "2");
    expect((await call("GET", token, `/practice/nit-practice/problems/${mcq.slug}`)).json().editorial).toBe("Merge sort never swaps equal keys.");

    expect((await submit(token, mcq.slug, "1")).json()).toMatchObject({ status: "passed", firstSolve: true });
    expect((await submit(token, mcq.slug, "1")).json()).toMatchObject({ status: "passed", firstSolve: false });
    const mine = (await call("GET", token, `/practice/nit-practice/problems/${mcq.slug}/submissions`)).json().submissions;
    expect(mine.map((s: { status: string }) => s.status)).toEqual(["passed", "passed", "wrong_answer", "wrong_answer", "wrong_answer"]);
    // Another learner sees none of them.
    const ravi = await signUp("ravi@example.com", "Ravi");
    expect((await call("GET", ravi, `/practice/nit-practice/problems/${mcq.slug}/submissions`)).json().submissions).toEqual([]);
  });

  it("reads no answer's text to open a problem, and takes so many answers a day", async () => {
    await submit(token, mcq.slug, "0");
    const reads = vi.spyOn(PracticeStore.prototype, "submissions");
    expect((await call("GET", token, `/practice/nit-practice/problems/${mcq.slug}`)).json().status).toBe("attempted");
    expect(reads.mock.calls.map(([, filter]) => filter?.bare)).toEqual([true]);
    reads.mockRestore();

    await db.exec(`RESET ROLE; INSERT INTO practice_submissions (org_id, id, learner_id, problem_id, answer, status, passed, total, created_at)
      SELECT org_id, 'old-' || n, learner_id, problem_id, '0', 'wrong_answer', 0, 1, now() - interval '1 hour' FROM practice_submissions, generate_series(1, 999) n; SET ROLE parikshaa_app`);
    const over = await submit(token, mcq.slug, "1");
    expect([over.statusCode, over.json().error]).toEqual([409, "limit_reached"]);
    await db.exec(`RESET ROLE; UPDATE practice_submissions SET created_at = now() - interval '25 hours' WHERE id LIKE 'old-%'; SET ROLE parikshaa_app`);
    expect((await submit(token, mcq.slug, "1")).json().status).toBe("passed");
  });

  it("runs code on the examples or the learner's own input, recording nothing", async () => {
    const onSamples = await call("POST", token, `/practice/nit-practice/problems/${sum.slug}/run`, { language: "python", source: PYTHON_SUM });
    expect(onSamples.statusCode, onSamples.payload).toBe(200);
    expect(onSamples.json()).toMatchObject({ compiled: true, results: [{ status: "passed", stdout: "5\n", expectedOutput: "5\n" }] });

    const own = await call("POST", token, `/practice/nit-practice/problems/${sum.slug}/run`, { language: "python", source: PYTHON_SUM, input: "10 20\n" });
    expect(own.json()).toMatchObject({ compiled: true, results: [{ status: "ran", stdout: "30\n", expectedOutput: null }] });

    const cpp = await call("POST", token, `/practice/nit-practice/problems/${sum.slug}/run`, { language: "cpp", source: "int main(){}" });
    expect(cpp.statusCode).toBe(409);
    expect((await call("GET", token, `/practice/nit-practice/problems/${sum.slug}/submissions`)).json().submissions).toEqual([]);
  });

  it("judges code on every test, and tells of a hidden one only its verdict", async () => {
    const wrong = await submit(token, sum.slug, HARDCODED, { language: "python" });
    expect(wrong.statusCode, wrong.payload).toBe(200);
    expect(wrong.json()).toMatchObject({
      status: "wrong_answer",
      passed: 1,
      total: 2,
      cases: [
        { number: 1, visible: true, status: "passed", input: "2 3\n" },
        { number: 2, visible: false, status: "wrong_answer", input: null, expectedOutput: null, stdout: null },
      ],
    });
    expect(wrong.payload).not.toContain("4000000000");
    // What the hidden test took is told once every test has passed: until then the shown one's alone, kept so too.
    const took = (v: { timeMs: number | null; memoryKb: number | null; cases: { timeMs: number | null; memoryKb: number | null }[] }) => v.cases.map((c) => [typeof c.timeMs, typeof c.memoryKb]);
    expect(took(wrong.json())[1]).toEqual(["object", "object"]);
    expect([wrong.json().timeMs, wrong.json().memoryKb]).toEqual([wrong.json().cases[0].timeMs, wrong.json().cases[0].memoryKb]);
    const [kept] = (await call("GET", token, `/practice/nit-practice/problems/${sum.slug}/submissions`)).json().submissions;
    expect([kept.timeMs, kept.memoryKb]).toEqual([wrong.json().timeMs, wrong.json().memoryKb]);

    const right = await submit(token, sum.slug, PYTHON_SUM, { language: "python" });
    expect(right.json()).toMatchObject({ status: "passed", passed: 2, total: 2, firstSolve: true });
    expect(took(right.json()).map(([ms]) => ms)).toEqual(["number", "number"]);
    const [latest] = (await call("GET", token, `/practice/nit-practice/problems/${sum.slug}/submissions`)).json().submissions;
    expect(latest).toMatchObject({ language: "python", answer: PYTHON_SUM, status: "passed", inContest: false });
    expect((await call("GET", token, `/practice/nit-practice/problems/${sum.slug}`)).json().editorial).toBe("Python integers do not overflow.");
  });

  it("adds up to progress and a streak, and names nobody on a board", async () => {
    const ravi = await signUp("ravi@example.com", "Ravi");
    // One quiz question right keeps a day here (five by default: learn-badges.test.ts).
    expect((await call("PUT", owner, "/practice-admin/engagement/rules", { rules: { lesson: true, revision: true, quizRight: 1, lateDayOff: true, minAccountDays: 14, addressKeepDays: 30, rewardsNote: "" }, version: 0 })).statusCode).toBe(200);
    await submit(token, mcq.slug, "1");
    await submit(ravi, mcq.slug, "1");
    await submit(ravi, sum.slug, PYTHON_SUM, { language: "python" });

    const progress = (await call("GET", token, "/practice/nit-practice/progress")).json();
    expect(progress).toMatchObject({
      solved: { easy: 1, medium: 0, hard: 0, total: 1 },
      available: { easy: 1, medium: 1, hard: 0, total: 2 },
      streak: 1,
      activeDays: 1,
      rank: null,
      recent: [{ slug: mcq.slug }],
    });
    // By subject (TP1 #27): the multiple choice apart from the code.
    const none = { easy: 0, medium: 0, hard: 0, total: 0 };
    expect(progress.bySubject).toEqual({
      dsa: { solved: none, available: { ...none, medium: 1, total: 1 } },
      sql: { solved: none, available: none },
      mcq: { solved: { ...none, easy: 1, total: 1 }, available: { ...none, easy: 1, total: 1 } },
      ml: { solved: none, available: none },
      web: { solved: none, available: none },
      fde: { solved: none, available: none },
      lld: { solved: none, available: none },
      hld: { solved: none, available: none },
    });
    expect((await call("GET", null, "/practice/nit-practice/problems")).json().problems[0]).toMatchObject({ solvedBy: 2, acceptance: 1, status: null });
    expect((await call("GET", token, "/practice/nit-practice/problems")).json().problems.map((p: { status: string }) => p.status)).toEqual(["solved", null]);

    // The boards that listed everyone's name are closed: signed in or not (TP2-PLAN.md §8.4).
    for (const who of [null, token]) {
      expect((await call("GET", who, "/practice/nit-practice/leaderboard")).json()).toEqual({ leaders: [], closed: true });
      expect((await call("GET", who, "/practice/nit-practice/rating")).json()).toMatchObject({ board: [], closed: true });
    }
  });
});

describe("contests", () => {
  let mcq: { id: string; slug: string };
  let sum: { id: string; slug: string };

  beforeEach(async () => {
    await openSite();
    mcq = await publish("mcq", { editorial: "Merge sort." });
    sum = await publish("sum", { published: false });
  });

  const schedule = async (title: string, startsInMinutes: number, problemIds: string[]) => {
    const res = await call("POST", owner, "/practice-admin/contests", {
      title,
      description: "Two problems, one hour.",
      startsAt: new Date(Date.now() + startsInMinutes * 60_000).toISOString(),
      endsAt: new Date(Date.now() + (startsInMinutes + 60) * 60_000).toISOString(),
      problemIds,
    });
    expect(res.statusCode, res.payload).toBe(201);
    return res.json() as { slug: string };
  };

  it("names no problems before the start, and takes no submissions for it", async () => {
    const weekly = await schedule("Weekly 1", 30, [mcq.id, sum.id]);
    const token = await signUp();
    const view = (await call("GET", null, `/practice/nit-practice/contests/${weekly.slug}`)).json();
    expect(view).toMatchObject({ state: "upcoming", problems: [], scoreboard: [] });
    expect(JSON.stringify(view)).not.toContain("sum-of-two");
    expect((await submit(token, mcq.slug, "1", { contest: weekly.slug })).statusCode).toBe(403);
    expect((await call("GET", null, "/practice/nit-practice/contests")).json().contests).toEqual([expect.objectContaining({ slug: "weekly-1", state: "upcoming", problems: 2 })]);
  });

  it("opens its unpublished problems while it runs, shuts editorials, and ranks by ICPC rules", async () => {
    const weekly = await schedule("Weekly 1", -10, [mcq.id, sum.id]);
    const [asha, ravi] = [await signUp(), await signUp("ravi@example.com", "Ravi")];

    // The unpublished problem is reachable only through the contest.
    expect((await call("GET", asha, `/practice/nit-practice/problems/${sum.slug}`)).statusCode).toBe(404);
    const inContest = await call("GET", asha, `/practice/nit-practice/problems/${sum.slug}?contest=${weekly.slug}`);
    expect(inContest.statusCode).toBe(200);
    expect(inContest.json().contest).toMatchObject({ slug: weekly.slug });

    // Asha: A wrong once then right; B right. Ravi: A right only.
    await submit(asha, mcq.slug, "0", { contest: weekly.slug });
    for (let i = 0; i < 3; i++) await submit(asha, mcq.slug, "2", { contest: weekly.slug });
    // Three wrong tries, but the contest is running: the editorial stays shut.
    expect((await call("GET", asha, `/practice/nit-practice/problems/${mcq.slug}?contest=${weekly.slug}`)).json()).toMatchObject({ editorial: null, editorialLocked: true });
    await submit(asha, mcq.slug, "1", { contest: weekly.slug });
    expect((await submit(asha, sum.slug, PYTHON_SUM, { language: "python", contest: weekly.slug })).json().status).toBe("passed");
    await submit(ravi, mcq.slug, "1", { contest: weekly.slug });
    // Outside the contest, it does not count on the board.
    await submit(ravi, mcq.slug, "1");

    // Whoever looks at once waits for one read of it.
    const reads = vi.spyOn(PracticeStore.prototype, "contestSubmissions");
    await Promise.all(Array.from({ length: 5 }, () => call("GET", null, `/practice/nit-practice/contests/${weekly.slug}`)));
    expect(reads).toHaveBeenCalledTimes(1);
    reads.mockRestore();
    const view = (await call("GET", asha, `/practice/nit-practice/contests/${weekly.slug}`)).json();
    expect(view.state).toBe("running");
    expect(view.problems.map((p: { label: string; slug: string; status: string }) => [p.label, p.slug, p.status])).toEqual([
      ["A", mcq.slug, "solved"],
      ["B", sum.slug, "solved"],
    ]);
    expect(view.scoreboard.map((r: { rank: number; name: string; solved: number; you: boolean }) => [r.rank, r.name, r.solved, r.you])).toEqual([
      [1, "You", 2, true],
      [2, "Learner", 1, false],
    ]);
    expect(view.scoreboard[0].problems[0].wrong).toBe(4);
    // 4 wrong tries on A at 20 minutes each, plus about ten minutes to each solve.
    expect(view.scoreboard[0].penalty).toBeGreaterThanOrEqual(80 + 20);
    // A name is on the board only for a public profile, and then it is the username; no link, as this site keeps profiles closed.
    expect((await call("PUT", ravi, "/practice/nit-practice/profile", { username: "ravi-k", public: true })).statusCode).toBe(200);
    await submit(ravi, mcq.slug, "1", { contest: weekly.slug });
    expect((await call("GET", null, `/practice/nit-practice/contests/${weekly.slug}`)).json().scoreboard.map((r: { name: string; username: string | null }) => [r.name, r.username])).toEqual([
      ["Learner", null],
      ["ravi-k", null],
    ]);

    // The published problem, opened from the list while the contest runs: no way round its editorial (nor to its discussion: learn-social.test.ts).
    const meena = await signUp("meena@example.com", "Meena");
    for (let i = 0; i < 3; i++) await submit(meena, mcq.slug, "2");
    expect((await call("GET", meena, `/practice/nit-practice/problems/${mcq.slug}`)).json()).toMatchObject({ editorial: null, editorialLocked: true });
    const mine = (await call("GET", asha, `/practice/nit-practice/problems/${mcq.slug}/submissions?contest=${weekly.slug}`)).json().submissions;
    expect(mine.every((s: { inContest: boolean }) => s.inContest)).toBe(true);
  });

  it("are checked when scheduled", async () => {
    const bad = await call("POST", owner, "/practice-admin/contests", {
      title: "Backwards",
      description: "",
      startsAt: new Date(Date.now() + 60_000).toISOString(),
      endsAt: new Date(Date.now()).toISOString(),
      problemIds: [mcq.id],
    });
    expect(bad.statusCode).toBe(422);
    const foreign = await call("POST", owner, "/practice-admin/contests", {
      title: "Stranger",
      description: "",
      startsAt: new Date(Date.now()).toISOString(),
      endsAt: new Date(Date.now() + 60_000).toISOString(),
      problemIds: ["not-ours"],
    });
    expect(foreign.statusCode).toBe(422);
  });
});

describe("the judge's queue", () => {
  it("runs a running contest's submissions before practice's, and says when it is full", async () => {
    // The runner holds each program until the test lets it finish.
    const started: string[] = [];
    const release = new Map<string, () => void>();
    const held: CodeRunner = {
      run: (request) =>
        new Promise((resolve) => {
          started.push(request.source.trim());
          release.set(request.source.trim(), () => resolve({ compiled: true, tests: [] }));
        }),
    };
    await app.close();
    ({ app } = await wire(pgliteExecutor(db), { client: {} as unknown as Anthropic, runner: held, judge: { concurrency: 1, maxWaiting: 2 } }));
    await openSite();
    const sum = await publish("sum");
    const res = await call("POST", owner, "/practice-admin/contests", {
      title: "Weekly 1",
      description: "",
      startsAt: new Date(Date.now() - 10 * 60_000).toISOString(),
      endsAt: new Date(Date.now() + 50 * 60_000).toISOString(),
      problemIds: [sum.id],
    });
    expect(res.statusCode, res.payload).toBe(201);
    const [asha, ravi, meena, kiran] = [await signUp(), await signUp("ravi@example.com", "Ravi"), await signUp("meena@example.com", "Meena"), await signUp("kiran@example.com", "Kiran")];
    const judge = async () => (await call("GET", viewer, "/practice-admin/judge")).json().judge;
    const until = async (check: (j: { running: number; waiting: { contest: number; practice: number } }) => boolean) => {
      for (let i = 0; i < 200 && !check(await judge()); i++) await new Promise((r) => setTimeout(r, 10));
    };

    const first = submit(asha, sum.slug, "print('practice-1')");
    await until((j) => j.running === 1);
    const second = submit(ravi, sum.slug, "print('practice-2')");
    await until((j) => j.waiting.practice === 1);
    const third = submit(meena, sum.slug, "print('contest-1')", { contest: "weekly-1" });
    await until((j) => j.waiting.contest === 1);
    expect(await judge()).toMatchObject({ concurrency: 1, running: 1, waiting: { contest: 1, practice: 1 } });

    // Full: turned away at once, with when to try again.
    const busy = await submit(kiran, sum.slug, "print('practice-3')");
    expect(busy.statusCode).toBe(503);
    expect(busy.headers["retry-after"]).toBe("30");
    expect(busy.json().error).toBe("judge_busy");

    release.get("print('practice-1')")!();
    await until((j) => j.waiting.contest === 0);
    release.get("print('contest-1')")!();
    await until((j) => j.waiting.practice === 0);
    release.get("print('practice-2')")!();
    for (const r of await Promise.all([first, second, third])) expect(r.statusCode, r.payload).toBe(200);
    expect(started).toEqual(["print('practice-1')", "print('contest-1')", "print('practice-2')"]);
    expect(await judge()).toMatchObject({ running: 0, served: { contest: 1, practice: 2 }, refused: 1 });
    expect((await call("GET", asha, "/practice-admin/judge")).statusCode).toBe(401);
  });
});

describe("a site past 2000 problems (staging, 3 Dec 2026: 2,839 problems)", () => {
  it("lists, edits, schedules and compares every one, the last places included", async () => {
    await openSite();
    await db.exec(`RESET ROLE`);
    // 2,100 published choice questions at places 0 to 2099; the last stands where a list capped at 2,000 never reached.
    await db.query(
      `INSERT INTO practice_problems (org_id, id, slug, title, question, difficulty, position, published)
       SELECT 'org-a', 'bulk-' || g, 'bulk-' || g, 'Bulk question ' || g,
              jsonb_build_object('id', 'bulk-' || g, 'kind', 'mcq', 'stem', 'Which is ' || g || '?', 'maxScore', 1, 'rubric', '[]'::jsonb,
                                 'options', jsonb_build_array('this', 'that'), 'correctIndex', 1),
              'easy', g, true
         FROM generate_series(0, 2099) g`,
    );
    await db.exec(`SET ROLE parikshaa_app`);
    const late = { id: "bulk-2099", slug: "bulk-2099" };

    // Publishing from the bank goes after every problem there is, at an address of its own.
    const sum = await publish("sum");
    const staffList = (await call("GET", owner, "/practice-admin/problems")).json().problems as { id: string; position: number }[];
    expect(staffList).toHaveLength(2101);
    expect(staffList.find((p) => p.id === sum.id)!.position).toBe(2100);
    expect((await call("GET", null, "/practice/nit-practice/problems")).json().problems.map((p: { slug: string }) => p.slug)).toContain(late.slug);

    // Edited, hidden and shown again by its id.
    const edited = await call("PATCH", owner, `/practice-admin/problems/${late.id}`, { title: "The last question", published: false });
    expect(edited.statusCode, edited.payload).toBe(200);
    expect(edited.json()).toMatchObject({ id: late.id, title: "The last question", published: false, position: 2099 });
    expect((await call("PATCH", owner, `/practice-admin/problems/${late.id}`, { published: true })).statusCode).toBe(200);

    // A contest of it, and its view once it runs.
    const contest = await call("POST", owner, "/practice-admin/contests", {
      title: "Last one",
      description: "",
      startsAt: new Date(Date.now() - 60_000).toISOString(),
      endsAt: new Date(Date.now() + 3_600_000).toISOString(),
      problemIds: [late.id, sum.id],
    });
    expect(contest.statusCode, contest.payload).toBe(201);
    const view = (await call("GET", null, `/practice/nit-practice/contests/${contest.json().slug}`)).json();
    expect(view.problems.map((p: { label: string; slug: string }) => [p.label, p.slug])).toEqual([
      ["A", late.slug],
      ["B", sum.slug],
    ]);

    // A learner's progress counts it; staff compare answers to the code problem.
    const token = await signUp();
    expect((await submit(token, late.slug, "1")).json().status).toBe("passed");
    const progress = (await call("GET", token, "/practice/nit-practice/progress")).json();
    expect(progress).toMatchObject({ solved: { easy: 1, total: 1 }, available: { easy: 2100, medium: 1, total: 2101 }, recent: [{ slug: late.slug }] });
    const similar = await call("GET", owner, `/practice-admin/problems/${sum.id}/similarity`);
    expect(similar.statusCode, similar.payload).toBe(200);
    expect(similar.json()).toMatchObject({ problem: { id: sum.id }, compared: 0 });
  });
});

describe("discussion", () => {
  let mcq: { slug: string };
  let sum: { slug: string };

  beforeEach(async () => {
    await openSite();
    mcq = await publish("mcq");
    sum = await publish("sum");
  });

  it("is written by signed-in learners, answered by staff, and moderated", async () => {
    const token = await signUp();
    const talk = `/practice/nit-practice/problems/${sum.slug}/comments`;
    // Closed until staff open it, and for one whose address is not confirmed.
    expect((await call("GET", token, talk)).json()).toMatchObject({ error: "off" });
    const config = (await call("GET", owner, "/practice-admin/learn-config")).json();
    expect((await call("PUT", owner, "/practice-admin/learn-config", { config: { ...config.config, features: { ...config.config.features, discussion: true } }, version: config.version })).statusCode).toBe(200);
    expect((await call("POST", token, talk, { body: "hi" })).json()).toMatchObject({ error: "email_not_verified" });
    await db.exec(`RESET ROLE; UPDATE learners SET email_verified_at = now(); SET ROLE parikshaa_app`);
    expect((await call("POST", null, talk, { body: "hi" })).statusCode).toBe(401);
    const mine = await call("POST", token, talk, { body: "Can the sum be too large?" });
    expect(mine.statusCode, mine.payload).toBe(201);
    expect((await call("POST", token, talk, { body: "   " })).statusCode).toBe(422);

    const reply = await call("POST", owner, `/practice-admin/discussion/posts/${mine.json().id}/reply`, { body: "Look at the limits." });
    expect(reply.statusCode, reply.payload).toBe(201);

    expect((await call("GET", null, talk)).statusCode).toBe(401);
    const read = async () => (await call("GET", token, talk)).json().comments;
    expect((await read()).map((c: { authorName: string; fromStaff: boolean }) => [c.authorName, c.fromStaff])).toEqual([
      ["Learner 1", false],
      ["NIT Practice team", true],
    ]);

    const hide = (token: string) => call("POST", token, `/practice-admin/discussion/posts/${mine.json().id}/hide`, { reason: "Asked before." });
    expect((await hide(viewer)).statusCode).toBe(403);
    expect((await hide(owner)).statusCode).toBe(200);
    expect((await read()).map((c: { authorName: string }) => c.authorName)).toEqual(["NIT Practice team"]);
    const staffView = (await call("GET", owner, "/practice-admin/discussion?view=all")).json().posts;
    expect(staffView.find((c: { id: string }) => c.id === mine.json().id)).toMatchObject({ state: "hidden" });
    // Another organisation sees none of it.
    expect((await call("GET", otherOwner, "/practice-admin/discussion?view=all")).json().posts).toEqual([]);
  });

  it("lists learners for staff with what each has done", async () => {
    const token = await signUp();
    await submit(token, mcq.slug, "1");
    expect((await call("GET", owner, "/practice-admin/learners")).json().learners).toEqual([
      expect.objectContaining({ name: "Asha", email: "asha@example.com", solved: 1, submissions: 1 }),
    ]);
    expect((await call("GET", otherOwner, "/practice-admin/learners")).json().learners).toEqual([]);
  });
});

describe("streaks and scoreboards, by themselves", () => {
  it("count a streak that ends today or yesterday, in IST days", () => {
    const days = ["2026-09-18", "2026-09-19", "2026-09-21", "2026-09-22", "2026-09-23"].map((day) => ({ day, accepted: 1 }));
    expect(streaks(days, "2026-09-23")).toEqual({ current: 3, longest: 3 });
    expect(streaks(days, "2026-09-24")).toEqual({ current: 3, longest: 3 });
    expect(streaks(days, "2026-09-25")).toEqual({ current: 0, longest: 3 });
    // A day with submissions but nothing accepted breaks it.
    expect(streaks([...days.slice(0, 2), { day: "2026-09-20", accepted: 0 }, ...days.slice(2)], "2026-09-23")).toEqual({ current: 3, longest: 3 });
  });

  it("break ties on penalty, and count wrong tries only before the first solve", () => {
    const contest = {
      id: "c",
      orgId: "org-a",
      slug: "c",
      title: "C",
      description: "",
      startsAt: "2026-09-24T10:00:00.000Z",
      endsAt: "2026-09-24T12:00:00.000Z",
      problemIds: ["p1", "p2"],
      createdAt: "2026-09-24T09:00:00.000Z",
    };
    const at = (minutes: number) => new Date(Date.parse(contest.startsAt) + minutes * 60_000).toISOString();
    const sub = (learnerId: string, problemId: string, status: string, minutes: number) => ({
      id: `${learnerId}-${problemId}-${minutes}`,
      orgId: "org-a",
      learnerId,
      name: learnerId,
      problemId,
      contestId: "c",
      language: null,
      answer: "",
      status,
      passed: 0,
      total: 1,
      timeMs: null,
      memoryKb: null,
      createdAt: at(minutes),
    });
    const board = scoreboard(contest as never, [
      sub("a", "p1", "wrong_answer", 5),
      sub("a", "p1", "passed", 10),
      sub("a", "p1", "wrong_answer", 50),
      sub("b", "p1", "passed", 25),
      sub("c", "p2", "wrong_answer", 1),
    ] as never);
    expect(board.map((r) => [r.rank, r.name, r.solved, r.penalty])).toEqual([
      [1, "b", 1, 25],
      [2, "a", 1, 30],
      [3, "c", 0, 0],
    ]);
    expect(board[1]!.problems).toEqual([
      { minutes: 10, wrong: 1 },
      { minutes: null, wrong: 0 },
    ]);
  });
});
