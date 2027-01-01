import type { PGlite } from "@electric-sql/pglite";
import type { FastifyInstance } from "fastify";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { pgliteExecutor } from "@parikshaa/store";
import type { CodeRunner } from "@parikshaa/runner";
import { fakeModel } from "./fake-model.js";
import { MAX_SUBMITS_PER_QUESTION } from "./service.js";
import { addOrganisation, addStaff, bearer, freshDatabase, signIn, wire } from "./testing/harness.js";

/**
 * An attempt's record is append-only, and one event out of place makes all of it unreadable for good: to the candidate,
 * to who marks it, and to the exam's live view. So what may no longer be written is refused under the attempt's lock,
 * whoever asks and however many ask at once. And what one attempt may ask of the judge has an end.
 */

let db: PGlite;
let app: FastifyInstance;
let owner: string;
let runs: number;

const mcq = (id: string) => ({ id, kind: "mcq", stem: `Pick ${id}.`, maxScore: 2, rubric: [], options: ["a", "b"], correctIndex: 1 });
const call = (method: "GET" | "POST" | "PUT", token: string, url: string, payload?: object) => app.inject({ method, url, headers: bearer(token), ...(payload === undefined ? {} : { payload }) });

/** Passes every test, and counts how often it is asked. */
const runner: CodeRunner = {
  run: async (request) => {
    runs++;
    return { compiled: true, compileOutput: "", tests: request.tests.map((t) => ({ id: t.id, status: "passed" as const, stdout: t.expected, stderr: "", timeMs: 1, memoryKb: 1 })) };
  },
};

beforeEach(async () => {
  runs = 0;
  db = await freshDatabase();
  const wiring = await wire(pgliteExecutor(db), { client: fakeModel({ latencyMs: 5 }).client, runner });
  app = wiring.app;
  const org = await addOrganisation(wiring.identity, "org-a", "Acme");
  await addStaff(wiring.identity, org, "owner@acme.test", "owner");
  await db.exec(`SET ROLE parikshaa_app`);
  owner = await signIn(app, "owner@acme.test");
});

afterEach(async () => {
  await app.close();
  await db.close();
});

async function sit(questions: readonly object[], policy: object = {}): Promise<{ readonly id: string; readonly token: string }> {
  const saved = await call("POST", owner, "/exams", { id: "round", title: "Round", questions, policy: { durationMs: 3_600_000, allowRevision: true, vivaTriggerRatio: 0.5, ...policy } });
  expect(saved.statusCode, saved.payload).toBe(201);
  const started = (await call("POST", owner, "/exams/round/attempts", { candidateId: "c1" })).json();
  return { id: started.attemptId, token: started.token };
}
const answer = (token: string, questionId: string, text: string) => call("POST", token, "/attempts/me/answers", { questionId, answer: text });
/** The record still reads: to who marks it, and in the live view. */
const reads = async (id: string) => {
  const review = await call("GET", owner, `/attempts/${id}/review`);
  expect(review.statusCode, review.payload).toBe(200);
  expect((await call("GET", owner, "/exams/round/live")).statusCode).toBe(200);
  return review.json();
};

describe("an exam with one answer to each question", () => {
  it("refuses a second answer, and takes the same one sent twice as one", async () => {
    const { id, token } = await sit([mcq("q1")], { allowRevision: false });
    expect((await answer(token, "q1", "1")).statusCode).toBe(202);
    expect((await answer(token, "q1", "1")).statusCode).toBe(202);
    const second = await answer(token, "q1", "0");
    expect([second.statusCode, second.json().error]).toEqual([409, "invalid_state"]);
    expect((await reads(id)).state).toBe("in_progress");
  });

  it("keeps one of two different answers that come together", async () => {
    const { id, token } = await sit([mcq("q1")], { allowRevision: false });
    const both = await Promise.all([answer(token, "q1", "1"), answer(token, "q1", "0")]);
    expect(both.map((r) => r.statusCode).sort()).toEqual([202, 409]);
    await reads(id);
  });

  it("commits a draft once when two requests hand the attempt in at once", async () => {
    const { id, token } = await sit([mcq("q1"), mcq("q2")], { allowRevision: false });
    for (const q of ["q1", "q2"]) expect((await call("PUT", token, `/attempts/me/drafts/${q}`, { answer: "1" })).statusCode).toBeLessThan(300);
    const both = await Promise.all([call("POST", token, "/attempts/me/submit"), call("POST", token, "/attempts/me/submit")]);
    expect(both.some((r) => r.statusCode === 200), both.map((r) => r.payload).join()).toBe(true);
    expect((await reads(id)).state).toBe("submitted");
  });
});

describe("a graded or voided attempt", () => {
  const probed = async () => {
    const sitting = await sit([mcq("q1"), mcq("q2")]);
    await answer(sitting.token, "q1", "1");
    await answer(sitting.token, "q2", "1");
    const { probe } = (await call("GET", sitting.token, "/attempts/me/probe?stream=0")).json();
    expect(probe).not.toBeNull();
    return { ...sitting, probe: probe.id as string };
  };

  it("takes no reply and no new follow-up once it is graded", async () => {
    const { id, token, probe } = await probed();
    await call("POST", token, "/attempts/me/submit");
    expect((await call("POST", owner, `/attempts/${id}/grade`)).statusCode).toBe(200);
    expect((await call("POST", token, `/attempts/me/probes/${probe}/reply`, { reply: "Late." })).statusCode).toBe(409);
    expect((await call("GET", token, "/attempts/me/probe?stream=0")).json()).toEqual({ probe: null });
    expect((await reads(id)).state).toBe("graded");
  });

  it("takes no verdict on a reply once it is set aside", async () => {
    const { id, token, probe } = await probed();
    expect((await call("POST", token, `/attempts/me/probes/${probe}/reply`, { reply: "Because it halves." })).statusCode).toBe(200);
    expect((await call("POST", owner, `/attempts/${id}/void`, { reason: "Sat by somebody else, as the camera shows." })).statusCode).toBe(200);
    expect((await call("POST", owner, `/attempts/${id}/assess/${probe}`)).statusCode).toBe(409);
    expect((await reads(id)).state).toBe("void");
  });

  it("is graded once when two people ask together, and set aside once", async () => {
    const { id, token } = await probed();
    await call("POST", token, "/attempts/me/submit");
    await Promise.all([call("POST", owner, `/attempts/${id}/grade`), call("POST", owner, `/attempts/${id}/grade`)]);
    expect((await reads(id)).state).toBe("graded");
    const reason = { reason: "Sat by somebody else, as the camera shows." };
    const both = await Promise.all([call("POST", owner, `/attempts/${id}/void`, reason), call("POST", owner, `/attempts/${id}/void`, reason)]);
    expect(both.map((r) => r.statusCode).sort()).toEqual([200, 409]);
    expect((await reads(id)).state).toBe("void");
  });
});

describe("a saved code answer", () => {
  const code = { id: "sum", kind: "code", stem: "Add.", maxScore: 1, rubric: [], language: "python", languages: ["python"], tests: [{ id: "t", input: "1", expected: "1", hidden: true, weight: 1 }] };

  it("is tested as often as Submit would be, counted together, and saved past that", async () => {
    const { token } = await sit([code]);
    const source = (n: number) => JSON.stringify({ language: "python", source: `print(${n})` });
    expect((await answer(token, "sum", source(0))).statusCode).toBe(202);
    // The same program again is not tested again.
    expect((await answer(token, "sum", source(0))).statusCode).toBe(202);
    expect(runs).toBe(1);
    for (let n = 1; n < MAX_SUBMITS_PER_QUESTION + 5; n++) expect((await answer(token, "sum", source(n))).statusCode).toBe(202);
    expect(runs).toBe(MAX_SUBMITS_PER_QUESTION);
    expect((await call("POST", token, "/attempts/me/code/submit", { questionId: "sum", language: "python", source: "print(99)" })).statusCode).toBe(429);
  }, 60_000);
});
