import type Anthropic from "@anthropic-ai/sdk";
import type { PGlite } from "@electric-sql/pglite";
import type { FastifyInstance } from "fastify";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { orgId, questionId, type CodeQuestion } from "@parikshaa/core";
import type { CodeRunner, RunRequest } from "@parikshaa/runner";
import { pgliteExecutor, PracticeStore, PrepStore, type IdentityStore, type SqlExecutor } from "@parikshaa/store";
import { OWN_CODE_LIMITS } from "./practice.js";
import { lessonCodeLanguages } from "./prep.js";
import { addOrganisation, addStaff, bearer, enrolTotp, freshDatabase, signIn, wire } from "./testing/harness.js";

/**
 * A lesson's code, run as the learner has it (`POST /practice/:site/lessons/:lesson/run`, lane 2C of STAGING-FINISH),
 * through the HTTP API as `parikshaa_app`: signed in only; in a language the lesson's code is in; behind the lesson's
 * lock; 2 s and 256 MB; the same rate as a problem's Run, from one bucket; nothing recorded, and nothing of any
 * problem's tests near it. The runner is a stand-in that records what it was sent.
 */

const ORG = orgId("org-a");
const L = "/practice/learn";
const PASSWORD = "a long enough password";

const CPP = "#include <iostream>\nint main() { int n; std::cin >> n; std::cout << n * 2 << \"\\n\"; }\n";
const JAVA = "public class Main { public static void main(String[] a) { System.out.println(2); } }\n";
const LOOPS = `## Doubling\n\nRead n and print twice n.\n\n\`\`\`cpp\n${CPP}\`\`\`\n\n\`\`\`java\n${JAVA}\`\`\`\n\nA fragment, not a program:\n\n\`\`\`python no-check\nprint(n * 2)\n\`\`\`\n\n\`\`\`text\n7 -> 14\n\`\`\`\n`;

/** A problem with a hidden test, on the same site: no run of a lesson's code ever carries it. */
const sum: CodeQuestion = {
  id: questionId("q-sum"),
  kind: "code",
  stem: "Print the sum.",
  maxScore: 1,
  rubric: [],
  language: "python",
  tests: [
    { id: "sample", input: "2 3\n", expected: "5\n", hidden: false, weight: 1 },
    { id: "hidden", input: "HIDDEN-INPUT-40 2\n", expected: "42\n", hidden: true, weight: 1 },
  ],
};

const sent: RunRequest[] = [];
const runner: CodeRunner = {
  run: async (request) => {
    sent.push(request);
    if (request.source.includes("does not compile")) return { compiled: false, compileOutput: "main.cpp:1: error: expected ';'" };
    return {
      compiled: true,
      tests: request.tests.map((t) => ({ id: t.id, status: request.source.includes("forever") ? "time_limit" : "wrong_answer", timeMs: 4, memoryKb: 900, stdout: `${t.input.trim()}-doubled\n`, stderr: "" })),
    };
  },
};

let db: PGlite;
let sql: SqlExecutor;
let app: FastifyInstance;
let owner: string;
let asha: string;

const run = (slug: string, payload: object, token: string | null = asha) =>
  app.inject({ method: "POST", url: `${L}/lessons/${slug}/run`, headers: token === null ? {} : bearer(token), payload });

beforeEach(async () => {
  sent.length = 0;
  db = await freshDatabase();
  sql = pgliteExecutor(db);
  let identity: IdentityStore;
  ({ app, identity } = await wire(sql, { client: {} as unknown as Anthropic, runner }));
  const org = await addOrganisation(identity, "org-a", "Parikshaa");
  await addStaff(identity, org, "owner@parikshaa.test", "owner", "Asha Rao");
  await db.exec(`SET ROLE parikshaa_app`);
  owner = await signIn(app, "owner@parikshaa.test");
  await enrolTotp(app, owner);
  const site = await app.inject({ method: "PUT", url: "/practice-admin/site", headers: bearer(owner), payload: { slug: "learn", title: "Parikshaa Learn", welcome: "", open: true } });
  expect(site.statusCode, site.payload).toBe(200);
  const practice = new PracticeStore(sql);
  const prep = new PrepStore(sql);
  const problem = await practice.addProblem(ORG, { slug: "sum", title: "Sum", question: sum, difficulty: "easy", tags: [], editorial: "", hint: "", fromBank: null, position: 1, published: true });
  const loops = await prep.saveLesson(ORG, null, { slug: "loops", title: "Loops", body: LOOPS, videoUrl: "", estMinutes: 10, published: true });
  const words = await prep.saveLesson(ORG, null, { slug: "words", title: "Words", body: "No code here.\n\n```text\njust text\n```\n", videoUrl: "", estMinutes: 5, published: true });
  const heaps = await prep.saveLesson(ORG, null, { slug: "heaps", title: "Heaps", body: LOOPS, videoUrl: "", estMinutes: 20, published: true });
  await prep.saveLesson(ORG, null, { slug: "draft", title: "Draft", body: LOOPS, videoUrl: "", estMinutes: 20, published: false });
  await prep.saveTrack(ORG, null, {
    slug: "dsa",
    title: "DSA",
    description: "",
    position: 0,
    published: true,
    modules: [
      { title: "Basics", items: [{ lessonId: loops!.id }, { lessonId: words!.id }, { problemId: problem.id }] },
      { title: "Heaps", items: [{ lessonId: heaps!.id }] },
    ],
  });
  // Plus on, one free module: the Heaps lesson needs Plus.
  const plus = await app.inject({ method: "PUT", url: "/practice-admin/plus", headers: bearer(owner), payload: { plusEnabled: true, freeModules: 1 } });
  expect(plus.statusCode, plus.payload).toBe(200);
  const signup = await app.inject({ method: "POST", url: `${L}/signup`, payload: { name: "Asha", email: "asha@example.com", password: PASSWORD } });
  expect(signup.statusCode, signup.payload).toBe(201);
  asha = signup.json().token;
});

afterEach(async () => {
  await app.close();
  await db.close();
});

describe("a lesson's code languages", () => {
  it("are those of its fenced programs the runner has: not a no-check fragment, not text or SQL", () => {
    expect(lessonCodeLanguages(LOOPS)).toEqual(["cpp", "java"]);
    expect(lessonCodeLanguages("```c++\nint main(){}\n```\n```py\nprint(1)\n```\n```js\n1\n```\n```c\nint main(){}\n```")).toEqual(["cpp", "python", "javascript", "c"]);
    expect(lessonCodeLanguages("```sql\nSELECT 1;\n```\n```text\nx\n```\nNo fence.")).toEqual([]);
  });
});

describe("running a lesson's code", () => {
  it("runs the learner's program on their input, with 2 s and 256 MB, and records nothing", async () => {
    const res = await run("loops", { language: "cpp", source: CPP, input: "7\n" });
    expect(res.statusCode, res.payload).toBe(200);
    expect(res.json()).toEqual({
      compiled: true,
      results: [{ input: "7\n", expectedOutput: null, status: "ran", stdout: "7-doubled\n", result: null, stderr: "", timeMs: 4, memoryKb: 900, checkerMessage: null }],
    });
    expect(sent).toHaveLength(1);
    expect(sent[0]).toMatchObject({ language: "cpp", source: CPP, tests: [{ id: "own", input: "7\n", expected: "" }], checker: { kind: "exact" }, limits: OWN_CODE_LIMITS });
    expect(OWN_CODE_LIMITS).toEqual({ timeMs: 2000, memoryMb: 256 });
    // Java too; no input is an empty one.
    const java = await run("loops", { language: "java", source: JAVA });
    expect(java.statusCode, java.payload).toBe(200);
    expect(sent[1]!.tests).toEqual([{ id: "own", input: "", expected: "" }]);
    // A program that runs out of time says so; one that does not compile gives the compiler's words.
    expect((await run("loops", { language: "cpp", source: "int main() { for(;;); } // forever" })).json().results[0].status).toBe("time_limit");
    expect((await run("loops", { language: "cpp", source: "int main() { does not compile }" })).json()).toEqual({ compiled: false, compileOutput: "main.cpp:1: error: expected ';'" });
    // Nothing recorded: no submission, no progress.
    const progress = await app.inject({ method: "GET", url: `${L}/progress`, headers: bearer(asha) });
    expect(progress.json()).toMatchObject({ solved: { total: 0 }, activeDays: 0, recent: [] });
    await db.exec(`RESET ROLE`);
    expect(await sql.query(`SELECT count(*)::int AS n FROM practice_submissions`)).toEqual([{ n: 0 }]);
    await db.exec(`SET ROLE parikshaa_app`);
  });

  it("never carries a problem's test: the one input is the learner's own", async () => {
    await run("loops", { language: "cpp", source: CPP, input: "sum\n" });
    const all = JSON.stringify(sent);
    expect(all).not.toContain("HIDDEN-INPUT");
    expect(all).not.toContain("2 3");
    expect(sent.every((r) => r.tests.length === 1 && r.tests[0]!.id === "own")).toBe(true);
  });

  it("is for a signed-in learner only", async () => {
    const res = await run("loops", { language: "cpp", source: CPP }, null);
    expect(res.statusCode).toBe(401);
    expect(res.json()).toMatchObject({ error: "sign_in_required" });
    expect(sent).toHaveLength(0);
  });

  it("runs only in a language the lesson's code is in, and only a lesson with code", async () => {
    const python = await run("loops", { language: "python", source: "print(1)" });
    expect(python.statusCode).toBe(409);
    expect(python.json()).toMatchObject({ error: "language_not_offered", message: "This code runs in cpp or java" });
    expect((await run("loops", { language: "sql", source: "SELECT 1" })).statusCode).toBe(409);
    const none = await run("words", { language: "cpp", source: CPP });
    expect(none.statusCode).toBe(422);
    expect(none.json()).toMatchObject({ error: "not_practicable" });
    expect(sent).toHaveLength(0);
  });

  it("holds the lesson's lock: not a lesson learners see, nor one that needs Plus", async () => {
    expect((await run("no-such-lesson", { language: "cpp", source: CPP })).statusCode).toBe(404);
    expect((await run("draft", { language: "cpp", source: CPP })).statusCode).toBe(404);
    const paid = await run("heaps", { language: "cpp", source: CPP });
    expect(paid.statusCode).toBe(402);
    expect(paid.json()).toMatchObject({ error: "plus_required" });
    expect(sent).toHaveLength(0);
  });

  it("refuses a body it cannot take", async () => {
    expect((await run("loops", { language: "cpp" })).statusCode).toBe(400);
    expect((await run("loops", { language: "cpp", source: "x".repeat(256 * 1024 + 1) })).statusCode).toBe(400);
    expect((await run("loops", { language: "", source: CPP })).statusCode).toBe(400);
  });

  it("shares the problem Run's rate: one bucket for both, per learner", async () => {
    // 20 at once, then one every 2 seconds.
    for (let i = 0; i < 10; i++) expect((await run("loops", { language: "cpp", source: CPP })).statusCode).toBe(200);
    for (let i = 0; i < 10; i++) {
      const problem = await app.inject({ method: "POST", url: `${L}/problems/sum/run`, headers: bearer(asha), payload: { language: "python", source: "print(5)" } });
      expect(problem.statusCode, problem.payload).toBe(200);
    }
    // A bucket of its own would have 10 left; the shared one is spent (a slow machine refills one or two meanwhile).
    let more = 0;
    let refused = await run("loops", { language: "cpp", source: CPP });
    while (refused.statusCode === 200 && more < 3) {
      more++;
      refused = await run("loops", { language: "cpp", source: CPP });
    }
    expect(refused.statusCode).toBe(429);
    expect(refused.json()).toMatchObject({ error: "too_many_runs" });
    // Another learner has a bucket of their own.
    const signup = await app.inject({ method: "POST", url: `${L}/signup`, payload: { name: "Ravi", email: "ravi@example.com", password: PASSWORD } });
    expect((await run("loops", { language: "cpp", source: CPP }, signup.json().token)).statusCode).toBe(200);
  });
});
