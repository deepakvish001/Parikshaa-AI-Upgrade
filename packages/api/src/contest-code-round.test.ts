import { afterAll, beforeAll, beforeEach, describe, expect, it } from "vitest";
import { attemptId as toAttemptId, type CodeQuestion } from "@parikshaa/core";
import { RunnerUnavailable, type CodeRunner } from "@parikshaa/runner";
import type { CodeQuestionAsk, MadeCodeQuestion } from "./code-questions.js";
import { contestWorld, WORLD_SITE, type ContestWorld } from "./testing/contest-world.js";

/**
 * Two questions on a candidate's own accepted code, once they have finished (docs/learn/PROOF-BUILD.md, P3): made behind
 * the request, opened once, timed, answered once; told nothing of the result until the contest's results are out; read
 * by a reviewer, and moving neither a score nor a case.
 */

const START = Date.parse("2027-03-01T10:00:00Z");
const END = START + 60 * 60_000;
const NAMES = ["Asha", "Bala", "Chitra", "Dev", "Esha"];

const runner: CodeRunner = {
  run: async (request) => ({ compiled: true, tests: request.tests.map((t) => ({ id: t.id, status: request.source.includes("wrong") ? ("wrong_answer" as const) : ("passed" as const), timeMs: 5, memoryKb: 900, stdout: "", stderr: "" })) }),
};
const question = (slug: string): CodeQuestion => ({
  id: slug as never, kind: "code", stem: `Solve ${slug}.`, maxScore: 100, rubric: [], language: "python", languages: ["python", "c"],
  tests: [{ id: "s1", input: "1 2", expected: "3", hidden: false, weight: 1 }, { id: "h2", input: "SECRET", expected: "SECRET", hidden: true, weight: 1 }],
});

interface RoundView {
  readonly state: string;
  readonly closesAt: string | null;
  readonly dueAt: string | null;
  readonly minutes: number;
  readonly asked: readonly { readonly letter: string; readonly source: string; readonly question: object; readonly review: { readonly right: boolean; readonly given: readonly string[]; readonly answer: readonly string[] } | null }[];
}

describe("questions on one's own code after a contest", () => {
  let w: ContestWorld;
  let id = "";
  let engine: (ask: CodeQuestionAsk) => Promise<readonly MadeCodeQuestion[]>;
  const asks: CodeQuestionAsk[] = [];
  const attempts: Record<string, { token: string; attemptId: string }> = {};
  const url = (name: string, tail = "", slug = "cup") => [`${WORLD_SITE}/proctored-contests/${slug}/code-questions${tail}`, w.learners[name]!] as const;
  /** As the page does: told it asks too fast, it waits and asks again. */
  const patient = async (method: string, at: string, token: string, body?: object) => {
    for (;;) {
      const res = await w.call(method, at, token, body);
      if (res.statusCode !== 429) return res;
      await new Promise((r) => setTimeout(r, 300));
    }
  };
  const view = async (name: string, tail = "", body?: object) => {
    const res = await patient(tail === "" ? "GET" : "POST", ...url(name, tail), body);
    expect(res.statusCode, res.payload).toBe(200);
    return res.json() as RoundView;
  };
  const refused = async (name: string, tail: string, body: object | undefined, status: number, error: string) => {
    const res = await patient("POST", ...url(name, tail), body);
    expect([res.statusCode, res.json()], res.payload).toMatchObject([status, { error }]);
  };
  const submit = (name: string, letter: string, source: string, language = "python") => w.ok("POST", "/attempts/me/contest/submit", attempts[name]!.token, { letter, language, source });
  const finish = (name: string) => w.ok("POST", "/attempts/me/submit", attempts[name]!.token);
  const settle = () => w.contests.codeRounds!.settle();

  beforeAll(async () => {
    w = await contestWorld({ runner, at: START - 3 * 60 * 60_000, learners: NAMES });
    w.contests.codeRounds!.useEngine({
      make: (ask) => {
        asks.push(ask);
        return engine(ask);
      },
    });
    await w.allowChecks(true);
    const make = async (slug: string, checks: object) => {
      const made = await w.ok<{ id: string }>("POST", "/contests", w.owner, { slug, title: slug, startsAt: new Date(START).toISOString(), endsAt: new Date(END).toISOString(), preset: "standard", rated: false, results: "after_review", languages: ["python", "c"], checks: { order: false, watermark: false, hiddenNumbers: false, codeQuestions: false, ...checks } }, 201);
      const problems = [];
      for (const letter of ["A", "B", "C"]) problems.push({ letter, points: 100, problemId: await w.addProblem(`${slug}-${letter.toLowerCase()}`, question(`${slug}-${letter}`)) });
      await w.ok("POST", `/contests/${made.id}/problems`, w.owner, { problems });
      await w.ok("POST", `/contests/${made.id}/schedule`, w.owner);
      return made.id;
    };
    id = await make("cup", { codeQuestions: true });
    await make("plain", {});
    w.clock.now = START - 60_000;
    for (const name of NAMES) attempts[name] = await w.enter(name, "cup");
    w.clock.now = START + 10 * 60_000;
  });
  afterAll(() => w.close());
  beforeEach(() => {
    asks.length = 0;
    engine = async (ask) => Array.from({ length: ask.count }, (_, i) => ({ kind: "output" as const, inputs: [`input ${i} of ${ask.source}`], line: null, change: null, variable: null, answer: [`says ${i}`] }));
  });

  it("are not there while the contest runs for them, and are told of in the rules and the notice", async () => {
    await submit("Asha", "A", "accepted A");
    expect(await view("Asha")).toMatchObject({ state: "finish_first", asked: [] });
    expect(await view("Asha", "/prepare")).toMatchObject({ state: "finish_first" });
    await refused("Asha", "/open", undefined, 409, "not_ready");
    expect(asks).toEqual([]);
    const brief = await w.ok<{ rules: string[]; notice: { contest: { lines: string[] } } }>("GET", `${WORLD_SITE}/proctored-contests/cup`, w.learners["Asha"]!);
    expect(brief.rules.join()).toMatch(/They change no score and no rank/);
    expect(brief.notice.contest.lines.join()).toMatch(/two short questions about your own accepted code/);
  });

  it("are made of two different accepted problems, by the last code accepted on each", async () => {
    await submit("Asha", "A", "wrong A");
    await submit("Asha", "A", "accepted A again");
    await submit("Asha", "B", "accepted B");
    await submit("Asha", "C", "wrong C");
    await finish("Asha");
    expect(await view("Asha", "/prepare")).toMatchObject({ state: "making" });
    await view("Asha", "/prepare");
    await settle();
    expect(asks.map((a) => [a.source, a.count]).sort()).toEqual([["accepted A again", 1], ["accepted B", 1]]);
    expect(await view("Asha")).toMatchObject({ state: "ready", minutes: 6, asked: [], closesAt: new Date(END + 60 * 60_000).toISOString() });
  });

  it("are shown once opened, on one clock, without their answers, and hold practice's programs meanwhile", async () => {
    const learner = (await w.asOwner<{ id: string }>(`SELECT id FROM learners WHERE email = 'asha@example.com'`))[0]!.id;
    expect(await w.contests.codeRounds!.asking(w.org, learner)).toBe(false);
    const open = await view("Asha", "/open");
    expect(open.state).toBe("open");
    expect(open.asked).toHaveLength(2);
    expect(new Set(open.asked.map((a) => a.letter))).toEqual(new Set(["A", "B"]));
    expect(open.asked.every((a) => a.review === null)).toBe(true);
    expect(JSON.stringify(open)).not.toContain("says");
    expect(open.dueAt).toBe(new Date(w.clock.now + 6 * 60_000).toISOString());
    expect(await w.contests.codeRounds!.asking(w.org, learner)).toBe(true);
    w.clock.now += 60_000;
    expect((await view("Asha", "/open")).dueAt).toBe(open.dueAt);
  });

  it("are answered once; the candidate is told only that the answers are in, and no score moves", async () => {
    const board = async () => (await w.ok<{ rows: object[] }>("GET", `/contests/${id}/board`, w.owner)).rows;
    const before = await board();
    await refused("Asha", "/answer", { answers: [["says 0"]] }, 422, "invalid");
    const done = await view("Asha", "/answer", { answers: [["says 0"], ["no idea"]] });
    expect(done).toMatchObject({ state: "done", asked: [] });
    expect(JSON.stringify(done)).not.toMatch(/right|correct/i);
    await refused("Asha", "/answer", { answers: [["says 0"], ["says 0"]] }, 409, "answered_already");
    await refused("Asha", "/open", undefined, 409, "not_ready");
    expect(await board()).toEqual(before);
    expect(await w.asOwner(`SELECT 1 FROM integrity_cases`)).toEqual([]);
    // Kept sealed: neither the code nor an answer stands in the row.
    const [row] = await w.asOwner<{ sealed: string }>(`SELECT * FROM contest_code_rounds WHERE attempt_id = $1`, [attempts["Asha"]!.attemptId]);
    expect(Buffer.from(row!.sealed, "base64").toString("latin1") + JSON.stringify(row)).not.toMatch(/accepted|no idea|says/);
  });

  it("are read by a reviewer, with the code and what it does", async () => {
    const own = await w.ok<{ questions: { state: string; correct: number; items: { letter: string; code: string; answer: string; expected: string; right: boolean }[] } }>("GET", `/contests/${id}/checks/candidates/${attempts["Asha"]!.attemptId}`, w.owner);
    expect(own.questions).toMatchObject({ state: "answered", correct: 1 });
    expect(own.questions.items.map((q) => [q.answer, q.right])).toEqual([["says 0", true], ["no idea", false]]);
    expect(own.questions.items.every((q) => q.expected === "says 0" && q.code.startsWith("accepted"))).toBe(true);
    const all = await w.ok<{ candidates: { displayName: string; questions: { state: string; asked: number; correct: number | null } }[] }>("GET", `/contests/${id}/checks`, w.owner);
    expect(all.candidates.find((c) => c.displayName === "Asha")!.questions).toMatchObject({ state: "answered", asked: 2, correct: 1 });
    expect(all.candidates.find((c) => c.displayName === "Bala")!.questions).toMatchObject({ state: "not_asked", correct: null });
  });

  it("go with the whole contest's download, as a table", async () => {
    const [table] = await w.contests.checks!.exportTables(w.org, id);
    const lines = new TextDecoder().decode(table!.data).trim().split("\r\n");
    expect(table!.path).toBe("checks.csv");
    expect(lines).toHaveLength(1 + NAMES.length);
    expect(lines.find((l) => l.includes("asha@example.com"))).toMatch(/"answered",2,1$/);
    expect(await w.contests.checks!.exportTables(w.org, "nothing")).toEqual([]);
  });

  it("ask two of the one accepted problem, wait for a busy judge, and close with their time", async () => {
    await submit("Bala", "B", "accepted by Bala");
    await finish("Bala");
    const works = engine;
    engine = async () => Promise.reject(new RunnerUnavailable("busy"));
    await view("Bala", "/prepare");
    await settle();
    expect(await view("Bala")).toMatchObject({ state: "making" });
    engine = works;
    await view("Bala", "/prepare");
    await settle();
    expect(asks.at(-1)).toMatchObject({ source: "accepted by Bala", count: 2 });
    await view("Bala", "/open");
    w.clock.now += 6 * 60_000 + 20_000;
    expect(await view("Bala")).toMatchObject({ state: "done", asked: [] });
    await refused("Bala", "/answer", { answers: [["says 0"], ["says 1"]] }, 409, "time_over");
    const own = await w.ok<{ questions: { state: string; correct: null; items: { answer: null }[] } }>("GET", `/contests/${id}/checks/candidates/${attempts["Bala"]!.attemptId}`, w.owner);
    expect(own.questions).toMatchObject({ state: "expired", correct: null });
    expect(own.questions.items.map((q) => q.answer)).toEqual([null, null]);
  });

  it("are none where nothing was accepted, or in a language they cannot be asked about, and that is no mark against anyone", async () => {
    await submit("Chitra", "A", "wrong");
    await finish("Chitra");
    await submit("Dev", "A", "accepted in C", "c");
    await finish("Dev");
    for (const name of ["Chitra", "Dev"]) {
      await view(name, "/prepare");
      await settle();
      expect(await view(name)).toMatchObject({ state: "none", asked: [] });
    }
    expect(asks).toEqual([]);
  });

  it("are neither offered an hour after the end, nor in a contest that asks none", async () => {
    await submit("Esha", "A", "accepted late");
    w.clock.now = END + 60_000;
    // Never pressed Finish: their time is up all the same.
    expect(await view("Esha")).toMatchObject({ state: "making" });
    w.clock.now = END + 61 * 60_000;
    expect(await view("Esha", "/prepare")).toMatchObject({ state: "closed" });
    expect(asks).toEqual([]);
    const plain = await patient("GET", ...url("Asha", "", "plain"));
    expect([plain.statusCode, plain.json()]).toMatchObject([404, { error: "not_entered" }]);
    const result = await w.ok<{ codeQuestions?: boolean }>("GET", `${WORLD_SITE}/proctored-contests/cup/result`, w.learners["Asha"]!);
    expect(result.codeQuestions).toBe(true);
  });

  it("are the candidate's to read once the results are out, and gone when their data is erased", async () => {
    await w.asOwner(`UPDATE exam_contests SET state = 'published' WHERE id = $1`, [id]);
    const mine = await view("Asha");
    expect(mine.state).toBe("done");
    expect(mine.asked.map((a) => a.review)).toEqual([
      { given: ["says 0"], answer: ["says 0"], right: true },
      { given: ["no idea"], answer: ["says 0"], right: false },
    ]);
    await w.asOwner(`UPDATE attempt_keys SET wrapped_key = NULL, erased_at = now() WHERE attempt_id = $1`, [attempts["Asha"]!.attemptId]);
    expect((await view("Asha")).asked).toEqual([]);
    const own = await w.ok<{ questions: { state: string; items: null } }>("GET", `/contests/${id}/checks/candidates/${toAttemptId(attempts["Asha"]!.attemptId)}`, w.owner);
    expect(own.questions).toMatchObject({ state: "answered", items: null });
  });
});
