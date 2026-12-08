import type Anthropic from "@anthropic-ai/sdk";
import type { PGlite } from "@electric-sql/pglite";
import type { FastifyInstance } from "fastify";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { orgId, questionId, type CodeQuestion } from "@parikshaa/core";
import type { CodeRunner, RunRequest } from "@parikshaa/runner";
import { pgliteExecutor, PracticeStore } from "@parikshaa/store";
import { addOrganisation, addStaff, bearer, enrolTotp, freshDatabase, signIn, wire } from "./testing/harness.js";

/**
 * Each language's own time limit, through the judge (plan P35g): a question with `timeMsByLanguage` runs a C++ answer
 * with C++'s time and a Python one with Python's, on a practice problem and on an exam alike. The runner is a stand-in
 * that records what it was sent, whose request holds `timeMs` and `memoryMb` alone. Staff read the per-language times
 * back as saved, and a learner or candidate sees them (P35u). Runs as `parikshaa_app`.
 */

const ORG = orgId("org-a");
const L = "/practice/learn";
const PASSWORD = "a long enough password";
const LIMITS = { timeMs: 3000, memoryMb: 256, timeMsByLanguage: { cpp: 1000, python: 3000 } };

const CPP = "#include <iostream>\nint main() { int a, b; std::cin >> a >> b; std::cout << a + b << \"\\n\"; }\n";
const PYTHON = "a, b = map(int, input().split())\nprint(a + b)\n";

const sum: CodeQuestion = {
  id: questionId("sum"),
  kind: "code",
  stem: "Read two integers and print their sum.",
  maxScore: 10,
  rubric: [],
  language: "cpp",
  languages: ["cpp", "python"],
  tests: [
    { id: "sample", input: "2 3\n", expected: "5\n", hidden: false, weight: 1 },
    { id: "big", input: "4000000000 4000000000\n", expected: "8000000000\n", hidden: true, weight: 1 },
  ],
  limits: LIMITS,
};

const sent: RunRequest[] = [];
const runner: CodeRunner = {
  run: async (request) => {
    sent.push(request);
    return { compiled: true, tests: request.tests.map((t) => ({ id: t.id, status: "passed" as const, timeMs: 4, memoryKb: 900, stdout: t.expected, stderr: "" })) };
  },
};

let db: PGlite;
let app: FastifyInstance;
let owner: string;

beforeEach(async () => {
  sent.length = 0;
  db = await freshDatabase();
  const sql = pgliteExecutor(db);
  let identity;
  ({ app, identity } = await wire(sql, { client: {} as unknown as Anthropic, runner }));
  const org = await addOrganisation(identity, "org-a", "Parikshaa");
  await addStaff(identity, org, "owner@parikshaa.test", "owner", "Asha Rao");
  await db.exec(`SET ROLE parikshaa_app`);
  owner = await signIn(app, "owner@parikshaa.test");
});

afterEach(async () => {
  await app.close();
  await db.close();
});

/** The limits of every request the runner was sent, in order. */
const sentLimits = () => sent.map((r) => r.limits);

describe("a practice problem's judge", () => {
  let asha: string;

  beforeEach(async () => {
    await enrolTotp(app, owner);
    const site = await app.inject({ method: "PUT", url: "/practice-admin/site", headers: bearer(owner), payload: { slug: "learn", title: "Parikshaa Learn", welcome: "", open: true } });
    expect(site.statusCode, site.payload).toBe(200);
    await new PracticeStore(pgliteExecutor(db)).addProblem(ORG, { slug: "sum", title: "Sum", question: sum, difficulty: "easy", tags: [], editorial: "", hint: "", fromBank: null, position: 1, published: true });
    const signup = await app.inject({ method: "POST", url: `${L}/signup`, payload: { name: "Asha", email: "asha@example.com", password: PASSWORD } });
    expect(signup.statusCode, signup.payload).toBe(201);
    asha = signup.json().token;
  });

  it("runs and submits C++ with C++'s time and Python with Python's", async () => {
    for (const [language, source] of [
      ["cpp", CPP],
      ["python", PYTHON],
    ] as const) {
      const ran = await app.inject({ method: "POST", url: `${L}/problems/sum/run`, headers: bearer(asha), payload: { language, source } });
      expect(ran.statusCode, ran.payload).toBe(200);
      const submitted = await app.inject({ method: "POST", url: `${L}/problems/sum/submit`, headers: bearer(asha), payload: { answer: source, language } });
      expect(submitted.statusCode, submitted.payload).toBe(200);
    }
    expect(sent.map((r) => r.language)).toEqual(["cpp", "cpp", "python", "python"]);
    expect(sentLimits()).toEqual([
      { timeMs: 1000, memoryMb: 256 },
      { timeMs: 1000, memoryMb: 256 },
      { timeMs: 3000, memoryMb: 256 },
      { timeMs: 3000, memoryMb: 256 },
    ]);
  });

  it("shows the learner each language's time, and staff read it back as saved", async () => {
    const problem = await app.inject({ method: "GET", url: `${L}/problems/sum`, headers: bearer(asha) });
    expect(problem.statusCode, problem.payload).toBe(200);
    expect(problem.json().question.limits).toEqual(LIMITS);
    const staff = await app.inject({ method: "GET", url: "/practice-admin/problems", headers: bearer(owner) });
    expect(staff.statusCode, staff.payload).toBe(200);
    expect(staff.json().problems[0].question.limits).toEqual(LIMITS);
  });
});

describe("an exam's judge", () => {
  const exam = {
    id: "coding-round",
    title: "Coding round",
    questions: [{ ...sum, id: "sum" }],
    policy: { durationMs: 3_600_000, allowRevision: true, vivaTriggerRatio: 0.8 },
  };

  it("runs C++ with C++'s time and Python with Python's, as the exam was saved", async () => {
    const saved = await app.inject({ method: "POST", url: "/exams", headers: bearer(owner), payload: exam });
    expect(saved.statusCode, saved.payload).toBe(201);
    const started = await app.inject({ method: "POST", url: "/exams/coding-round/attempts", headers: bearer(owner), payload: { candidateId: "cand-1" } });
    expect(started.statusCode, started.payload).toBe(201);
    const token = started.json().token as string;

    const shown = await app.inject({ method: "GET", url: "/attempts/me", headers: bearer(token) });
    expect(shown.json().exam.questions[0].limits).toEqual(LIMITS);

    for (const [language, source] of [
      ["cpp", CPP],
      ["python", PYTHON],
    ] as const) {
      const ran = await app.inject({ method: "POST", url: "/attempts/me/run", headers: bearer(token), payload: { questionId: "sum", language, source } });
      expect(ran.statusCode, ran.payload).toBe(200);
    }
    expect(sent.map((r) => r.language)).toEqual(["cpp", "python"]);
    expect(sentLimits()).toEqual([
      { timeMs: 1000, memoryMb: 256 },
      { timeMs: 3000, memoryMb: 256 },
    ]);
  });
});
