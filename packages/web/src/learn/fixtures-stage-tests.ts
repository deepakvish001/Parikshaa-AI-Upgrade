import type { StageTestAttemptView, StageTestList, StageTestProblem, StageTestResult, StageTestRow } from "@parikshaa/core/browser";
import type { Problem } from "../practice/client.ts";
import type { FakeApi } from "./fake-api.tsx";
import { PROBLEM_EXTRAS } from "./fixtures-tp1.ts";

/** Stage tests' answers in the tests' fake API (P44, P45). A site has none unless a test asks for them: `stageTests(api)`. */

const iso = (at: number) => new Date(at).toISOString();
export const ATTEMPT = "a1000000-0000-4000-8000-000000000001";
export const NEXT_ATTEMPT = "a2000000-0000-4000-8000-000000000002";

export const TEST_ROW: StageTestRow = {
  id: "s0-first",
  kind: "test",
  title: "First programs, on the clock",
  textLanguage: "en",
  afterModule: "Getting started",
  minutes: 45,
  problems: 3,
  passPercent: 60,
  need: 2,
  sets: 2,
  attempts: 0,
  passed: false,
  best: null,
  last: null,
};

/** A practice contest: one set, so every try has the same problems. */
export const CONTEST_ROW: StageTestRow = { ...TEST_ROW, id: "contest-s3-1", kind: "contest", title: "Practice contest S3, round 1", minutes: 90, sets: 1 };

export const SET_ONE: readonly StageTestProblem[] = [
  { slug: "kept-sum", title: "Sum of the kept marks", difficulty: "easy", kind: "code", status: null, tries: 0, verdict: null, solvedAfter: null, checking: false },
  { slug: "kept-gate", title: "Which gate opens", difficulty: "easy", kind: "mcq", status: null, tries: 0, verdict: null, solvedAfter: null, checking: false },
  { slug: "kept-last", title: "The last bus", difficulty: "medium", kind: "code", status: null, tries: 0, verdict: null, solvedAfter: null, checking: false },
];
export const SET_TWO: readonly StageTestProblem[] = SET_ONE.map((p) => ({ ...p, slug: p.slug.replace("kept", "again"), title: `${p.title}, again` }));

export const MISSED: StageTestResult = {
  solved: 1,
  total: 3,
  passed: false,
  finishedAt: "2026-12-20T10:20:00.000Z",
  endedBy: "learner",
  usedSeconds: 20 * 60,
  repair: [
    {
      lesson: { slug: "loops", title: "Loops that stop" },
      module: "Making decisions",
      problems: [
        { slug: "two-sum", title: "Two sum", difficulty: "easy", status: "attempted" },
        { slug: "count-down", title: "Count down", difficulty: "easy", status: null },
      ],
    },
    { lesson: null, module: "Warm up", problems: [] },
  ],
};
export const PASSED: StageTestResult = { ...MISSED, solved: 2, passed: true, repair: [] };

/** A problem as an attempt serves it: bare while the test runs, whole once it is over. */
export const testProblem = (slug: string, title: string, over: boolean): Problem => ({
  ...PROBLEM_EXTRAS,
  slug,
  title,
  status: null,
  solvedBy: 0,
  acceptance: null,
  isPotd: false,
  companies: over ? (PROBLEM_EXTRAS.companies ?? []) : [],
  tags: over ? PROBLEM_EXTRAS.tags : [],
  ...(over
    ? { editorial: "## Problem\n\nAdd them up.\n\n## Writing the solution\n\n```cpp\nint main() {}\n```\n", editorialLocked: false }
    : { editorial: null, editorialLocked: true, hints: [], doubts: [], facts: [], followUps: [], approaches: [], video: null, similar: [], predict: null }),
});

export interface StageTestServer {
  row: StageTestRow;
  /** The attempts by id; the one whose `result` is null runs. */
  attempts: Record<string, StageTestAttemptView>;
  /** How far the server's clock is ahead of this device's. */
  ahead: number;
}

/**
 * The stage tests' routes on a fake site with one test of two sets at the end of S0, as the server keeps them: one
 * attempt at a time, the first set and then the next, over when its time is up or it is finished. `row`: another test, or
 * a contest, in its place.
 */
export function stageTests(api: FakeApi, { ahead = 0, result = MISSED, row = TEST_ROW }: { readonly ahead?: number; readonly result?: StageTestResult; readonly row?: StageTestRow } = {}): StageTestServer {
  const server: StageTestServer = { row, attempts: {}, ahead };
  const now = () => Date.now() + server.ahead;
  const base = "/practice/demo/stage-tests";
  const live = () => Object.values(server.attempts).find((a) => a.state === "running" && Date.parse(a.endsAt) > now());
  const view = (id: string): StageTestAttemptView => {
    const a = server.attempts[id]!;
    if (a.state === "running" && Date.parse(a.endsAt) <= now()) end(id, "clock");
    return { ...server.attempts[id]!, now: iso(now()) };
  };
  const end = (id: string, endedBy: "learner" | "clock") => {
    const a = server.attempts[id]!;
    if (a.state === "over") return;
    server.attempts[id] = { ...a, state: "over", result: { ...result, endedBy, ...(endedBy === "clock" ? { usedSeconds: a.minutes * 60 } : {}) } };
    const outcome = { attemptId: id, solved: result.solved, total: result.total, passed: result.passed, finishedAt: result.finishedAt };
    server.row = { ...server.row, attempts: server.row.attempts + 1, passed: result.passed, best: outcome, last: outcome };
  };
  const serve = (id: string) => {
    api.routes[`GET ${base}/attempts/${id}`] = () => ({ body: view(id) });
    api.routes[`POST ${base}/attempts/${id}/finish`] = () => {
      end(id, "learner");
      return { body: view(id) };
    };
    for (const p of server.attempts[id]!.problems) {
      const at = `${base}/attempts/${id}/problems/${p.slug}`;
      api.routes[`GET ${at}`] = () => ({ body: testProblem(p.slug, p.title, view(id).state === "over") });
      api.routes[`GET ${at}/submissions`] = () => ({ body: { submissions: [] } });
      api.routes[`POST ${at}/submit`] = () => {
        if (view(id).state === "over") return { status: 409, body: { error: "test_over" } };
        server.attempts[id] = { ...server.attempts[id]!, problems: server.attempts[id]!.problems.map((x) => (x.slug === p.slug ? { ...x, status: "solved" as const, tries: x.tries + 1, verdict: "passed", solvedAfter: 300 } : x)) };
        return { body: { status: "passed", passed: 2, total: 2, compileOutput: null, timeMs: 5, memoryKb: 100, cases: [], submissionId: "t1", firstSolve: true } };
      };
    }
  };
  api.routes[`GET ${base}`] = () => {
    const a = live();
    const only = [{ stage: "S0", title: "Getting started", track: "dsa-cp", stageTests: [server.row] }];
    const list: StageTestList = {
      stages: row.kind === "test" ? only : [],
      contests: row.kind === "contest" ? only : [],
      running: a === undefined ? null : { attemptId: a.id, testId: a.testId, kind: a.kind, title: a.title, startedAt: a.startedAt, endsAt: a.endsAt, now: iso(now()) },
    };
    return { body: list };
  };
  api.routes[`POST ${base}/${row.id}/start`] = () => {
    const a = live();
    if (a !== undefined) return { status: 200, body: view(a.id) };
    const second = server.attempts[ATTEMPT] !== undefined;
    const id = second ? NEXT_ATTEMPT : ATTEMPT;
    server.attempts[id] = {
      id,
      testId: row.id,
      kind: row.kind,
      title: row.title,
      textLanguage: "en",
      stage: "S0",
      track: "dsa-cp",
      state: "running",
      startedAt: iso(now()),
      endsAt: iso(now() + row.minutes * 60_000),
      now: iso(now()),
      minutes: row.minutes,
      passPercent: row.passPercent,
      need: row.need,
      set: second && row.sets > 1 ? 2 : 1,
      sets: row.sets,
      problems: second && row.sets > 1 ? SET_TWO : SET_ONE,
      result: null,
    };
    serve(id);
    return { status: 201, body: view(id) };
  };
  return server;
}
