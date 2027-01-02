import type Anthropic from "@anthropic-ai/sdk";
import type { PGlite } from "@electric-sql/pglite";
import type { FastifyInstance } from "fastify";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { DEVICE_HEADER, attemptId as toAttemptId, paperOf, resolvePaper, type Exam, type McqQuestion } from "@parikshaa/core";
import type { CodeRunner } from "@parikshaa/runner";
import { ContestStore, PracticeStore, pgliteExecutor, staffScope, type IdentityStore } from "@parikshaa/store";
import { CONTEST_MCQ_SEED } from "./content/contest-mcqs.js";
import type { AttemptClaims } from "./auth.js";
import { ContestMcqService, mcqQuestionsCsv, mcqResultsCsv } from "./contest-mcq.js";
import type { ExamService } from "./service.js";
import { learnerMcqResult } from "./contest-mcq-result.js";
import { withMcqTables } from "./contest-wiring.js";
import { addOrganisation, addStaff, bearer, enrolTotp, freshDatabase, signIn, wire } from "./testing/harness.js";

/**
 * MCQs in a proctored contest (lane CB): written in the wizard or copied from a practice MCQ, a contest of MCQs alone
 * scheduled, each attempt shown its own order, answers checked and recorded, marks never told while it runs, and staff
 * reading everyone's marks (JSON and CSV). Runs as `parikshaa_app`, so row-level security is live.
 */

const START = Date.parse("2026-12-22T10:00:00Z");
const END = Date.parse("2026-12-22T11:00:00Z");
let now = START - 2 * 60 * 60_000;
const SITE = "/practice/class-quiz";
const runner: CodeRunner = { run: async () => ({ compiled: true, tests: [] }) };

describe("MCQs in a proctored contest", () => {
  let db: PGlite;
  let app: FastifyInstance;
  let identity: IdentityStore;
  let owner = "";
  let learnerA = "";
  let learnerB = "";
  let contestId = "";
  let practiceMcq = "";
  let publishedMcq = "";
  let sources: () => Promise<ReadonlySet<string>>;
  const tokens: Record<string, { token: string; device: string }> = {};

  const call = (method: string, url: string, token: string | null, body?: object, device?: string) =>
    app.inject({ method: method as "GET", url, headers: { ...(token === null ? {} : bearer(token)), ...(device === undefined ? {} : { [DEVICE_HEADER]: device }) }, ...(body === undefined ? {} : { payload: body }) });
  const ok = async <T = Record<string, unknown>>(method: string, url: string, token: string | null, body?: object, status = 200, device?: string): Promise<T> => {
    const res = await call(method, url, token, body, device);
    expect(res.statusCode, `${method} ${url} ${res.payload}`).toBe(status);
    return (res.payload === "" ? null : res.json()) as T;
  };
  const refused = async (method: string, url: string, token: string | null, body: object | undefined, status: number, error: string, device?: string) => {
    const res = await call(method, url, token, body, device);
    expect(res.statusCode, `${method} ${url} ${res.payload}`).toBe(status);
    expect(res.json()).toMatchObject({ error });
  };

  beforeAll(async () => {
    db = await freshDatabase();
    const sql = pgliteExecutor(db);
    ({ app, identity } = await wire(sql, { client: {} as unknown as Anthropic, runner, now: () => now }));
    const org = await addOrganisation(identity, "org-q", "Class College");
    await addStaff(identity, org, "owner@class.test", "owner");
    await db.exec(`UPDATE organisations SET integrity_min_reviewers = 1 WHERE id = 'org-q'`);
    await db.exec(`SET ROLE parikshaa_app`);
    owner = await signIn(app, "owner@class.test");
    await enrolTotp(app, owner, now);
    await ok("PUT", "/practice-admin/site", owner, { slug: "class-quiz", title: "Class Quiz", welcome: "", open: true });
    await ok("PUT", "/privacy", owner, { controllerName: "Class College", grievanceName: "Grievance Officer", grievanceEmail: "grievance@class.test", purpose: "To run tests fairly.", retentionDays: 365 });
    learnerA = (await ok<{ token: string }>("POST", `${SITE}/signup`, null, { name: "Asha", email: "asha@example.com", password: "a long enough password" }, 201)).token;
    learnerB = (await ok<{ token: string }>("POST", `${SITE}/signup`, null, { name: "Bala", email: "bala@example.com", password: "a long enough password" }, 201)).token;
    await db.exec(`RESET ROLE`);
    await db.exec(`UPDATE learners SET email_verified_at = now()`);
    await db.exec(`SET ROLE parikshaa_app`);
    const practice = new PracticeStore(sql);
    sources = () => new ContestStore(sql).liveSourceProblems(staffScope(org));
    const mcq = (id: string): McqQuestion => ({ id: id as never, kind: "mcq", stem: `Pick B in ${id}.`, options: ["A", "B", "C"], correctIndex: 1, maxScore: 2, rubric: [] });
    practiceMcq = (await practice.addProblem(org, { slug: "pick-b", title: "Pick B", question: mcq("pick-b"), difficulty: "easy", tags: [], editorial: "", fromBank: null, position: 0, published: false })).id;
    publishedMcq = (await practice.addProblem(org, { slug: "pick-b-public", title: "Pick B public", question: mcq("pick-b-public"), difficulty: "easy", tags: [], editorial: "", fromBank: null, position: 1, published: true })).id;
  });

  afterAll(async () => {
    await app.close();
    await db.close();
  });

  it("is set up in the wizard: written, copied from practice, refused when wrong, and schedulable with MCQs alone", async () => {
    const draft = await ok<{ id: string; checklist: { item: string; ok: boolean }[] }>(
      "POST",
      "/contests",
      owner,
      { slug: "class-quiz-1", title: "Class quiz 1", startsAt: new Date(START).toISOString(), endsAt: new Date(END).toISOString(), preset: "standard", languages: ["python"] },
      201,
    );
    contestId = draft.id;
    expect(draft.checklist.find((c) => c.item === "problems")?.ok).toBe(false);

    const bank = await ok<{ questions: { id: string; published: boolean }[] }>("GET", "/contests/mcq-bank", owner);
    expect(bank.questions.map((q) => [q.id, q.published])).toEqual([
      [practiceMcq, false],
      [publishedMcq, true],
    ]);
    // A rated contest refuses a published practice MCQ, and a draft with a problem is refused with its words.
    await refused("PUT", `/contests/${contestId}/mcqs`, owner, { mcqs: [{ problemId: publishedMcq }] }, 409, "problem_public");
    // Private, but asked in a published set: learners have seen it all the same.
    await db.exec(`RESET ROLE`);
    await db.exec(`INSERT INTO learn_sets (org_id, id, kind, after_lesson, title, published, updated_by) VALUES ('org-q', 'set-1', 'topic_quiz', 'seen', 'Seen', true, 'u-1');
      INSERT INTO learn_set_items (org_id, set_id, position, problem_id) VALUES ('org-q', 'set-1', 0, '${practiceMcq}')`);
    await db.exec(`SET ROLE parikshaa_app`);
    expect((await ok<{ questions: { published: boolean }[] }>("GET", "/contests/mcq-bank", owner)).questions.map((q) => q.published)).toEqual([true, true]);
    await refused("PUT", `/contests/${contestId}/mcqs`, owner, { mcqs: [{ problemId: practiceMcq }] }, 409, "problem_public");
    await db.exec(`RESET ROLE`);
    await db.exec(`DELETE FROM learn_sets WHERE id = 'set-1'`);
    await db.exec(`SET ROLE parikshaa_app`);
    const bad = await call("PUT", `/contests/${contestId}/mcqs`, owner, { mcqs: [{ draft: { stem: "Q", options: ["a", "b"], correct: [0, 1], points: 2, partialCredit: false, multiple: false } }] });
    expect(bad.statusCode).toBe(422);
    expect(bad.json()).toMatchObject({ error: "invalid_mcq", message: "Question 1: Several right options: let the candidate choose several." });

    const set = await ok<{ mcqs: { id: string; stem: string; correct: number[]; multiple: boolean }[]; locked: boolean }>("PUT", `/contests/${contestId}/mcqs`, owner, {
      mcqs: [
        { draft: CONTEST_MCQ_SEED[0] },
        { draft: { stem: "Which are stable sorts?", options: ["Merge sort", "Heap sort", "Insertion sort"], correct: [0, 2], points: 4, negativeMarks: 1, partialCredit: true } },
        { problemId: practiceMcq, points: 3 },
      ],
    });
    expect(set.locked).toBe(false);
    expect(set.mcqs).toHaveLength(3);
    expect(set.mcqs[1]).toMatchObject({ correct: [0, 2], multiple: true });
    expect(set.mcqs[2]).toMatchObject({ stem: "Pick B in pick-b.", correct: [1] });
    for (const m of set.mcqs) expect(m.id).toMatch(/^q_[A-Za-z0-9_-]{22}$/);
    // The saved list echoes what was sent, so it goes back as JSON, never as a page.
    const echoed = await call("PUT", `/contests/${contestId}/mcqs`, owner, { mcqs: set.mcqs.map((m) => ({ id: m.id })) });
    expect(echoed.statusCode).toBe(200);
    expect(echoed.headers["content-type"]).toBe("application/json; charset=utf-8");
    // Kept by id, in a new order: the ids stay.
    const reordered = await ok<{ mcqs: { id: string }[] }>("PUT", `/contests/${contestId}/mcqs`, owner, { mcqs: [set.mcqs[2], set.mcqs[0], set.mcqs[1]].map((m) => ({ id: m!.id })) });
    expect(reordered.mcqs.map((m) => m.id)).toEqual([set.mcqs[2]!.id, set.mcqs[0]!.id, set.mcqs[1]!.id]);

    // Published since it was copied, or asked in a set: a rated contest says so and is not scheduled, as with a problem.
    const secret = async () => (await ok<{ checklist: { item: string; ok: boolean; message: string }[] }>("GET", `/contests/${contestId}`, owner)).checklist.find((c) => c.item === "problems_private")!;
    const asOwner = (text: string) => db.exec(`RESET ROLE; ${text}; SET ROLE parikshaa_app`);
    expect((await secret()).ok).toBe(true);
    await asOwner(`UPDATE practice_problems SET published = true WHERE id = '${practiceMcq}'`);
    expect(await secret()).toMatchObject({ ok: false, message: expect.stringMatching(/^question 1 /) });
    await refused("POST", `/contests/${contestId}/schedule`, owner, undefined, 409, "problem_public");
    await asOwner(`UPDATE practice_problems SET published = false WHERE id = '${practiceMcq}'`);
    await asOwner(`INSERT INTO learn_sets (org_id, id, kind, after_lesson, title, published, updated_by) VALUES ('org-q', 'set-2', 'topic_quiz', 'seen', 'Seen', true, 'u-1');
      INSERT INTO learn_set_items (org_id, set_id, position, problem_id) VALUES ('org-q', 'set-2', 0, '${practiceMcq}')`);
    expect((await secret()).ok).toBe(false);
    await asOwner(`DELETE FROM learn_sets WHERE id = 'set-2'`);

    const view = await ok<{ checklist: { item: string; ok: boolean; message: string }[] }>("GET", `/contests/${contestId}`, owner);
    expect(view.checklist.find((c) => c.item === "problems")).toMatchObject({ ok: true, message: "0 problem(s), 3 MCQ(s)" });
    expect(await ok<{ state: string }>("POST", `/contests/${contestId}/schedule`, owner)).toMatchObject({ state: "scheduled" });
  });

  it("holds the question a copy was made from in practice only while the contest is live", async () => {
    expect([...(await sources())]).toEqual([]);
    const state = async (to: string) => {
      await db.exec(`RESET ROLE`);
      await db.exec(`UPDATE exam_contests SET state = '${to}' WHERE id = '${contestId}'`);
      await db.exec(`SET ROLE parikshaa_app`);
    };
    await state("live");
    expect([...(await sources())]).toEqual([practiceMcq]);
    await state("scheduled");
  });

  it("shows each attempt its own order only from the start, records checked answers, and keeps the marks back", async () => {
    for (const [who, token] of [
      ["asha", learnerA],
      ["bala", learnerB],
    ] as const) {
      const brief = await ok<{ rulesVersion: string }>("GET", `${SITE}/proctored-contests/class-quiz-1`, token);
      await ok("POST", `${SITE}/proctored-contests/class-quiz-1/registration`, token, { displayName: who, adult: true, rulesVersion: brief.rulesVersion }, 201);
    }
    now = START - 10 * 60_000;
    // The lobby has opened: the questions are fixed.
    await refused("PUT", `/contests/${contestId}/mcqs`, owner, { mcqs: [] }, 409, "problems_locked");
    for (const [who, token] of [
      ["asha", learnerA],
      ["bala", learnerB],
    ] as const) {
      const device = `device-${who}`;
      const asking = await call("POST", `${SITE}/proctored-contests/class-quiz-1/enter`, token, { deviceId: device, camera: false });
      const notice = (asking.json() as { notice: { version: number; hash: string } }).notice;
      const entered = await ok<{ attemptToken: string }>("POST", `${SITE}/proctored-contests/class-quiz-1/enter`, token, { deviceId: device, camera: false, consent: { noticeVersion: notice.version, noticeHash: notice.hash } });
      tokens[who] = { token: entered.attemptToken, device };
    }
    const asha = tokens["asha"]!;
    expect(await ok("GET", "/attempts/me/contest/mcqs", asha.token, undefined, 200, asha.device)).toMatchObject({ started: false, mcqs: [], maxScore: 2 + 3 + 4 });
    // Nor by the result's page: it opens at the start, and shows no question while the contest runs.
    await refused("GET", `${SITE}/proctored-contests/class-quiz-1/result`, learnerB, undefined, 403, "contest_not_started");

    now = START + 60_000;
    expect(await ok("GET", `${SITE}/proctored-contests/class-quiz-1/result`, learnerB)).toMatchObject({ mcq: { questions: 3, items: [] } });
    type Sheet = { started: boolean; score: number | null; mcqs: { id: string; number: number; stem: string; options: { index: number; text: string }[]; multiple: boolean; answer: string; review: unknown }[] };
    const sheet = await ok<Sheet>("GET", "/attempts/me/contest/mcqs", asha.token, undefined, 200, asha.device);
    expect(sheet.started).toBe(true);
    expect(sheet.mcqs.map((m) => m.number)).toEqual([1, 2, 3]);
    // Standard does not shuffle: the attempt's paper keeps the contest's order.
    const staffList = await ok<{ mcqs: { id: string }[] }>("GET", `/contests/${contestId}/mcqs`, owner);
    expect(sheet.mcqs.map((m) => m.id)).toEqual(staffList.mcqs.map((m) => m.id));
    expect(sheet.mcqs.every((m) => m.review === null && m.answer === "")).toBe(true);
    // Nothing of the key in what the page is given.
    expect(JSON.stringify(sheet)).not.toMatch(/correct/);
    const again = await ok<Sheet>("GET", "/attempts/me/contest/mcqs", asha.token, undefined, 200, asha.device);
    expect(again.mcqs.map((m) => [m.id, m.options.map((o) => o.index)])).toEqual(sheet.mcqs.map((m) => [m.id, m.options.map((o) => o.index)]));

    const byStem = (s: Sheet, text: string) => s.mcqs.find((m) => m.stem.includes(text))!;
    const pick = byStem(sheet, "Pick B");
    const stable = byStem(sheet, "stable sorts");
    await refused("PUT", `/attempts/me/contest/mcqs/${pick.id}`, asha.token, { answer: "0,1" }, 422, "invalid_answer", asha.device);
    await refused("PUT", "/attempts/me/contest/mcqs/q_notarealquestionidxxxx", asha.token, { answer: "0" }, 404, "unknown_question", asha.device);
    expect(await ok("PUT", `/attempts/me/contest/mcqs/${pick.id}`, asha.token, { answer: "1" }, 200, asha.device)).toEqual({ answer: "1" });
    expect(await ok("PUT", `/attempts/me/contest/mcqs/${stable.id}`, asha.token, { answer: "2,0" }, 200, asha.device)).toEqual({ answer: "0,2" });
    const after = await ok<Sheet>("GET", "/attempts/me/contest/mcqs", asha.token, undefined, 200, asha.device);
    expect(byStem(after, "Pick B").answer).toBe("1");
    expect(after.score).toBeNull();

    const bala = tokens["bala"]!;
    const balaSheet = await ok<Sheet>("GET", "/attempts/me/contest/mcqs", bala.token, undefined, 200, bala.device);
    await ok("PUT", `/attempts/me/contest/mcqs/${byStem(balaSheet, "stable sorts").id}`, bala.token, { answer: "1" }, 200, bala.device);
  });

  it("gives staff everyone's marks, best first, and a CSV safe for a spreadsheet", async () => {
    const results = await ok<{ maxScore: number; questions: number; rows: { displayName: string; score: number; answered: number; right: number }[] }>("GET", `/contests/${contestId}/mcq-results`, owner);
    expect(results).toMatchObject({ maxScore: 9, questions: 3 });
    expect(results.rows.map((r) => [r.displayName, r.score, r.answered, r.right])).toEqual([
      ["asha", 7, 2, 2],
      ["bala", -1, 1, 0],
    ]);
    const csv = await call("GET", `/contests/${contestId}/mcq-results.csv`, owner);
    expect(csv.statusCode, csv.payload).toBe(200);
    expect(csv.headers["content-type"]).toMatch(/text\/csv/);
    const lines = csv.payload.replace(/^﻿/, "").trim().split("\n");
    expect(lines[0]).toBe("rank,display_name,name,email,mcq_score,answered,right,set_aside,q1,q2,q3");
    expect(lines[1]).toBe('1,"asha","Asha","asha@example.com",7,2,2,"","B","","A+C"');
  });

  it("shows a candidate their MCQs on their result: how many answered, the key and marks only once published", async () => {
    now = END + 5 * 60_000;
    type Result = { mcq: { questions: number; maxScore: number; answered: number; score: number | null; items: { chosen: number[]; correct: number[] | null; score: number | null }[] } | null };
    const result = await ok<Result>("GET", `${SITE}/proctored-contests/class-quiz-1/result`, learnerA);
    expect(result.mcq).toMatchObject({ questions: 3, maxScore: 9, answered: 2, score: null });
    expect(result.mcq!.items.every((i) => i.correct === null && i.score === null)).toBe(true);
    expect(result.mcq!.items.map((i) => i.chosen)).toEqual([[1], [], [0, 2]]);
  });
});

describe("the MCQ part of a result, and the export's MCQ tables", () => {
  const q = (id: string, correct: number[], points: number): McqQuestion =>
    ({ id: id as never, kind: "mcq", stem: `=${id}`, options: ["x", "y", "z"], ...(correct.length > 1 ? { correctIndices: correct } : { correctIndex: correct[0]! }), maxScore: points, rubric: [] }) as McqQuestion;
  const exam = { questions: [q("a", [1], 2), q("b", [0, 2], 4)] } as unknown as Exam;

  it("gives the key and marks once published, and nothing for a contest without MCQs", () => {
    const answers = new Map([["a", "1"], ["b", "0"]]);
    expect(learnerMcqResult({ questions: [] } as unknown as Exam, answers, true)).toBeNull();
    const shown = learnerMcqResult(exam, answers, true)!;
    expect(shown).toMatchObject({ questions: 2, maxScore: 6, answered: 2, score: 2 });
    expect(shown.items.map((i) => [i.chosen, i.correct, i.score, i.multiple])).toEqual([
      [[1], [1], 2, false],
      [[0], [0, 2], 0, true],
    ]);
  });

  it("writes the questions with their key and the entrants' marks as spreadsheet-safe CSV, and adds them to the data export only", async () => {
    expect(mcqQuestionsCsv(exam.questions as McqQuestion[]).split("\n")[0]).toBe("question,stem,options,correct,points,negative_marks");
    expect(mcqQuestionsCsv(exam.questions as McqQuestion[])).toContain(`2,"'=b","A) x\nB) y\nC) z","A+C",4,0`);
    expect(mcqResultsCsv([{ attemptId: "t", displayName: "=x", name: "N\r＝y", email: "e@x.in", setAside: null, score: 2, answered: 1, right: 1, answers: ["1", ""] }], 2)).toBe(
      "rank,display_name,name,email,mcq_score,answered,right,set_aside,q1,q2\n1,\"'=x\",\"N\r＝y\",\"e@x.in\",2,1,1,\"\",\"B\",\"\"\n",
    );
    const base = { tables: async () => [{ path: "standings.csv", compress: true, size: 1, read: async () => new Uint8Array(1) }], candidate: async () => [] };
    const service = { exportTables: async () => [{ path: "mcqs.csv", data: new Uint8Array(2) }] } as unknown as ContestMcqService;
    const files = withMcqTables(base as unknown as Parameters<typeof withMcqTables>[0], () => service);
    expect((await files.tables("o" as never, "c", "data")).map((f) => f.path)).toEqual(["standings.csv", "mcqs.csv"]);
    expect((await files.tables("o" as never, "c", "code")).map((f) => f.path)).toEqual(["standings.csv"]);
    expect((await withMcqTables(base as unknown as Parameters<typeof withMcqTables>[0], () => undefined).tables("o" as never, "c", "everything")).map((f) => f.path)).toEqual(["standings.csv"]);
  });
});

describe("the seed's MCQs", () => {
  it("are fifteen good drafts: four or more with code, three with a picture that is a real PNG", async () => {
    const { mcqDraftProblems } = await import("@parikshaa/core");
    const { CONTEST_MCQ_PICTURES } = await import("./content/contest-mcqs.js");
    expect(CONTEST_MCQ_SEED).toHaveLength(15);
    for (const draft of CONTEST_MCQ_SEED) expect(mcqDraftProblems(draft), draft.stem).toEqual([]);
    expect(CONTEST_MCQ_SEED.filter((d) => d.stem.includes("```")).length).toBeGreaterThanOrEqual(4);
    const pictured = Object.keys(CONTEST_MCQ_PICTURES).map(Number);
    expect(pictured).toHaveLength(3);
    for (const i of pictured) {
      expect(CONTEST_MCQ_SEED[i]!.stem).toContain("[[img:1]]");
      const png = CONTEST_MCQ_PICTURES[i]!.png();
      expect(png.subarray(1, 4).toString("ascii")).toBe("PNG");
      expect(png.length).toBeLessThan(20_000);
    }
  });
});

describe("the order an attempt sees the MCQs in (the paper its attempt_started entry records)", () => {
  const mcq = (id: string): McqQuestion => ({ id: id as never, kind: "mcq", stem: id, options: ["A", "B"], correctIndex: 0, maxScore: 1, rubric: [] });
  const code = { id: "code-1", kind: "code" } as unknown as Exam["questions"][number];
  const ids = ["m1", "m2", "m3", "m4", "m5", "m6", "m7", "m8"];
  const definition = (shuffle: boolean): Exam => ({ questions: [code, ...ids.map(mcq)], policy: { proctoring: { shuffle } } }) as unknown as Exam;
  /** The service over fakes that hand back what the real ExamService does: the attempt's recorded paper. */
  const sheetOf = async (exam: Exam, attempt: string) => {
    const recorded = resolvePaper(exam, toAttemptId(attempt));
    const service = new ContestMcqService({
      contests: { byExam: async () => ({ state: "running", title: "Quiz" }) } as unknown as ContestStore,
      exams: { contestAttempt: async () => ({ exam: paperOf(exam, recorded), started: true }), contestAnswers: async () => new Map() } as unknown as ExamService,
      practiceStore: {} as PracticeStore,
    });
    const sheet = await service.sheet({ orgId: "o", examId: "e", attemptId: attempt } as unknown as AttemptClaims);
    return { recorded: recorded.filter((id) => id !== "code-1"), shown: sheet.mcqs.map((m) => m.id as string), numbers: sheet.mcqs.map((m) => m.number) };
  };

  it("shows each attempt exactly the order its ledger records: its own when the contest shuffles, steady for one attempt", async () => {
    const asha = await sheetOf(definition(true), "attempt-asha");
    const bala = await sheetOf(definition(true), "attempt-bala");
    expect(asha.shown).toEqual(asha.recorded);
    expect(bala.shown).toEqual(bala.recorded);
    expect([...asha.shown].sort()).toEqual(ids);
    expect(bala.shown).not.toEqual(asha.shown);
    expect(asha.numbers).toEqual([1, 2, 3, 4, 5, 6, 7, 8]);
    expect((await sheetOf(definition(true), "attempt-asha")).shown).toEqual(asha.shown);
  });

  it("keeps the contest's order when the contest does not shuffle", async () => {
    expect((await sheetOf(definition(false), "attempt-asha")).shown).toEqual(ids);
    expect((await sheetOf(definition(false), "attempt-bala")).shown).toEqual(ids);
  });
});
