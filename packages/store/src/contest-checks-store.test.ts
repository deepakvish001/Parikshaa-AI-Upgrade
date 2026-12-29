import { PGlite } from "@electric-sql/pglite";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { orgId } from "@parikshaa/core";
import { ContestChecksStore, OWN_TESTS_STALE_MS, OWN_TESTS_TRIES, type ContestPaper } from "./contest-checks-store.js";
import { ContestStore, type ContestSettings } from "./contest-store.js";
import { staffScope } from "./ledger-store.js";
import { migrate } from "./migrate.js";
import { practiceLearner } from "./practice-store.js";
import { pgliteExecutor, type SqlExecutor } from "./sql.js";

/** A contest's own checks (migration 0127; docs/learn/PROOF-BUILD.md, P3). Runs as `parikshaa_app`, row-level security live. */

const A = orgId("org-a");
const B = orgId("org-b");
const staff = staffScope(A);
const NOW = new Date("2026-12-20T08:00:00Z");
const later = (ms: number) => new Date(NOW.getTime() + ms);
const Q1 = `q_${"a".repeat(22)}`;
const Q2 = `q_${"b".repeat(22)}`;
let db: PGlite;
let sql: SqlExecutor;
let contests: ContestStore;
let checks: ContestChecksStore;

const SETTINGS: ContestSettings = {
  title: "Cup", description: "", visibility: "listed", rated: true, registrationOpensAt: null, registrationClosesAt: null, lobbyMinutes: 30,
  startsAt: "2026-12-20T10:00:00.000Z", endsAt: "2026-12-20T12:00:00.000Z", lateEntryMinutes: 15, scoring: "icpc", penaltyMinutes: 20, wrongPenaltyPoints: 0,
  freezeMinutes: 0, results: "after_review", feedback: "first_failure", maxSubmitsPerProblem: 50, languages: ["python"], preset: "strict", eligibility: { kind: "open" },
  capacity: null, adultsOnly: false, appealDays: 7, mediaKeepDays: 90, identityReviewTop: 100,
};
const ON = { order: true, watermark: true, hiddenNumbers: true, codeQuestions: true };
const paper = (attemptId: string, mark: string | null): Omit<ContestPaper, "madeAt"> => ({ attemptId, mark, letters: ["B", "A"], examples: { A: [1, 0] }, sets: { A: 2 } });

beforeAll(async () => {
  db = new PGlite();
  sql = pgliteExecutor(db);
  await migrate(sql);
  await sql.exec(`
    INSERT INTO organisations (id, name) VALUES ('org-a', 'A'), ('org-b', 'B');
    INSERT INTO exams (org_id, id, title, definition) VALUES ('org-a', 'exam-1', 'C', '{}'), ('org-a', 'exam-2', 'D', '{}');
    INSERT INTO attempts (org_id, id, exam_id, candidate_id) VALUES ('org-a', 'att-1', 'exam-1', 'l:1'), ('org-a', 'att-2', 'exam-1', 'l:2'), ('org-a', 'att-3', 'exam-1', 'l:3');
  `);
  await db.exec(`SET ROLE parikshaa_app`);
  contests = new ContestStore(sql);
  checks = new ContestChecksStore(sql);
  await contests.create(staff, { ...SETTINGS, checks: ON, id: "c-1", examId: "exam-1", slug: "cup", createdBy: "u" });
  await contests.create(staff, { ...SETTINGS, id: "c-2", examId: "exam-2", slug: "plain", createdBy: "u" });
  for (const [contest, letter, questionId, position] of [["c-1", "A", Q1, 0], ["c-1", "B", Q2, 1], ["c-2", "A", Q1, 0]] as const) {
    await contests.putProblem(staff, contest, { letter, questionId, sourceProblemId: null, sourceStamp: null, points: 100, groups: [], checkedAt: null, textHiLatn: null, position });
  }
}, 120_000);
afterAll(() => db.close());

describe("a contest's switches", () => {
  it("are kept with it, and a contest without them reads as it always did", async () => {
    expect((await contests.get(staff, "c-1"))?.checks).toEqual(ON);
    const plain = (await contests.get(staff, "c-2"))!;
    expect("checks" in plain).toBe(false);
    const on = await contests.update(staff, "c-2", plain.updatedAt, { checks: { ...ON, hiddenNumbers: false } });
    expect(on.checks).toMatchObject({ order: true, hiddenNumbers: false });
    const off = await contests.update(staff, "c-2", on.updatedAt, { checks: { order: false, watermark: false, hiddenNumbers: false, codeQuestions: false } });
    expect("checks" in off).toBe(false);
  });
});

describe("what an attempt is given", () => {
  it("is dealt once and never changes; a code another candidate has is not given again", async () => {
    expect(await checks.paper(staff, "att-1")).toBeNull();
    const dealt = await checks.deal(staff, "c-1", paper("att-1", "K7MQX4"));
    expect(dealt).toMatchObject({ mark: "K7MQX4", letters: ["B", "A"], examples: { A: [1, 0] }, sets: { A: 2 } });
    expect(await checks.deal(staff, "c-1", { ...paper("att-1", "AAAAAA"), letters: ["A", "B"] })).toEqual(dealt);
    expect(await checks.deal(staff, "c-1", paper("att-2", "K7MQX4"))).toBeNull();
    expect(await checks.deal(staff, "c-1", paper("att-2", "K7MQX9"))).toMatchObject({ mark: "K7MQX9" });
    expect([...(await checks.papers(staff, "c-1")).keys()].sort()).toEqual(["att-1", "att-2"]);
    await expect(sql.transaction((tx) => tx.query(`UPDATE contest_papers SET mark = 'AAAAAA'`), { "parikshaa.org_id": "org-a", "parikshaa.actor": "staff" })).rejects.toThrow(/permission denied/);
  });

  it("is staff's to read: neither a learner's scope nor another organisation's sees a row", async () => {
    for (const table of ["contest_papers", "contest_own_tests", "contest_own_test_sets", "contest_code_rounds"]) {
      const asLearner = await sql.transaction((tx) => tx.query(`SELECT 1 FROM ${table}`), { "parikshaa.org_id": "org-a", "parikshaa.actor": practiceLearner(A, "l-1").actor, "parikshaa.learner_id": "l-1" });
      expect(asLearner, table).toEqual([]);
    }
    expect(await checks.paper(staffScope(B), "att-1")).toBeNull();
  });
});

describe("hidden numbers", () => {
  const at = { orgId: "org-a", contestId: "c-1", questionId: Q1 };
  const MEASURED = { bytes: 10, baseBytes: 10, times: [{ language: "python", baseMs: 20, ms: 22 }] };
  const TESTS = { tests: [{ id: "h1", input: "1", expected: "2", hidden: true, weight: 1 }] };

  it("are taken up problem by problem, kept while wanted, and one worker's alone", async () => {
    const first = await checks.claimOwnTests("org-a", "w-1", 3, NOW);
    expect(first).toMatchObject({ contestId: "c-1", questionId: Q1, wanted: 3 });
    expect((await checks.claimOwnTests("org-a", "w-2", 3, NOW))?.questionId).toBe(Q2);
    expect(await checks.claimOwnTests("org-a", "w-3", 3, NOW)).toBeNull();
    expect(await checks.claimOwnTests("org-b", "w-3", 3, NOW)).toBeNull();
    expect(await checks.beatOwnTests(at, "w-1", NOW)).toBe(true);
    expect(await checks.beatOwnTests(at, "w-2", NOW)).toBe(false);
    expect(await checks.addOwnSet(at, "w-1", 1, TESTS, MEASURED, NOW)).toBe(true);
    expect(await checks.addOwnSet(at, "w-2", 2, TESTS, MEASURED, NOW)).toBe(false);
    // From the lobby's opening nothing more is made, and nothing made is kept.
    expect(await checks.beatOwnTests(at, "w-1", later(90 * 60_000))).toBe(false);
    expect(await checks.addOwnSet(at, "w-1", 2, TESTS, MEASURED, later(90 * 60_000))).toBe(false);
    await checks.finishOwnTests(at, "w-1", "Two sets came out unlike", NOW);
    expect((await checks.ownTests(staff, "c-1")).get(Q1)).toMatchObject({ state: "ready", sets: [1], reason: "Two sets came out unlike" });
    expect(await checks.ownSet(staff, "c-1", Q1, 1)).toEqual(TESTS);
    expect(await checks.ownSet(staff, "c-1", Q1, 2)).toBeNull();
    expect((await checks.measures(staff, "c-1")).get(Q1)?.get(1)).toEqual(MEASURED);
  });

  it("are taken up again when their worker goes silent, a few times, then left", async () => {
    let at2 = NOW.getTime();
    for (let i = 2; i <= OWN_TESTS_TRIES; i++) {
      at2 += OWN_TESTS_STALE_MS + 1000;
      expect((await checks.claimOwnTests("org-a", `again-${i}`, 3, new Date(at2)))?.questionId).toBe(Q2);
    }
    at2 += OWN_TESTS_STALE_MS + 1000;
    expect(await checks.claimOwnTests("org-a", "last", 3, new Date(at2))).toBeNull();
    expect((await checks.ownTests(staff, "c-1")).get(Q2)).toMatchObject({ state: "none", sets: [], reason: expect.stringContaining("again and again") });
  });
});

describe("questions about one's own code", () => {
  it("are begun once, opened once, and closed once", async () => {
    const stale = later(-120_000);
    expect(await checks.beginRound(staff, "c-1", "att-1", NOW, stale)).toBe(true);
    expect(await checks.beginRound(staff, "c-1", "att-1", NOW, stale)).toBe(false);
    // Making them broke off: they may ask again at once.
    await checks.dropRound(staff, "att-1", NOW, { retry: true });
    expect(await checks.beginRound(staff, "c-1", "att-1", NOW, stale)).toBe(true);
    expect(await checks.openRound(staff, "att-1", NOW, later(300_000))).toBeNull();
    expect(await checks.readyRound(staff, "att-1", { letters: ["A"], asked: 2, sealed: "sealed" })).toBe(true);
    expect(await checks.readyRound(staff, "att-1", { letters: ["B"], asked: 1, sealed: "other" })).toBe(false);
    expect(await checks.openRound(staff, "att-1", NOW, later(300_000))).toMatchObject({ state: "open", asked: 2, correct: null, letters: ["A"] });
    // Opened again: the clock that began stays.
    expect(await checks.openRound(staff, "att-1", later(200_000), later(900_000))).toBeNull();
    expect(await checks.beginRound(staff, "c-1", "att-1", later(600_000), later(500_000))).toBe(false);
    expect(await checks.closeRound(staff, "att-1", { state: "answered", correct: 1, sealed: "sealed-2", at: later(60_000) })).toMatchObject({ state: "answered", correct: 1 });
    expect(await checks.closeRound(staff, "att-1", { state: "answered", correct: 2, sealed: "x", at: later(60_000) })).toBeNull();
    expect(await checks.closeRound(staff, "att-1", { state: "expired", at: later(400_000) })).toBeNull();
    await checks.beginRound(staff, "c-1", "att-2", NOW, stale);
    await checks.dropRound(staff, "att-2", NOW, { retry: false });
    expect((await checks.rounds(staff, "c-1")).get("att-2")?.state).toBe("none");
  });
});
