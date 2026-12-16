import { PGlite } from "@electric-sql/pglite";
import { afterAll, beforeAll, beforeEach, describe, expect, it } from "vitest";
import { orgId } from "@parikshaa/core";
import { staffScope } from "./ledger-store.js";
import { migrate } from "./migrate.js";
import { practiceLearner } from "./practice-store.js";
import { AppealExists, ERASED_APPEAL, IntegrityStore, MAX_EVIDENCE, mergeEvidence, type CaseDraft } from "./integrity-store.js";
import { pgliteExecutor, type SqlExecutor } from "./sql.js";

/**
 * Integrity cases, appeals and similarity pairs (docs/learn/CONTEST.md §5.10, §5.11, §7.5, §12.1; lane C1c), as the
 * application's role: rounds, a dispute sending a case back open, a learner seeing only countersigned cases, an appeal
 * after the deadline, finality only once told, a decided case never changing, and erasure leaving cases unnamed.
 */

const ORG = orgId("org-a");
const S = staffScope(ORG);
const HASH = "a".repeat(64);
const T0 = new Date("2026-12-20T10:00:00Z");
const at = (minutes: number) => new Date(T0.getTime() + minutes * 60_000);

let db: PGlite;
let sql: SqlExecutor;
let store: IntegrityStore;

beforeAll(async () => {
  db = new PGlite();
  sql = pgliteExecutor(db);
  await migrate(sql);
  await db.exec(`
    INSERT INTO organisations (id, name) VALUES ('org-a', 'A'), ('org-b', 'B');
    INSERT INTO exams (org_id, id, title, definition) VALUES ('org-a', 'exam-1', 'Contest exam', '{}');
    INSERT INTO attempts (org_id, id, exam_id, candidate_id) VALUES
      ('org-a', 'att-1', 'exam-1', 'learner:l-1'), ('org-a', 'att-2', 'exam-1', 'learner:l-2'), ('org-a', 'att-3', 'exam-1', 'learner:l-3');
    INSERT INTO learners (id, org_id, email, name, password_hash) VALUES
      ('l-1', 'org-a', 'one@college.edu.in', 'One', 'x'), ('l-2', 'org-a', 'two@college.edu.in', 'Two', 'x'), ('l-3', 'org-a', 'three@college.edu.in', 'Three', 'x');
    INSERT INTO exam_contests (org_id, id, exam_id, slug, title, state, starts_at, ends_at, preset, created_by)
      VALUES ('org-a', 'ct-1', 'exam-1', 'december-cup', 'December Cup', 'ended', '2026-12-20T10:00:00Z', '2026-12-20T12:00:00Z', 'strict', 'u-owner');
    INSERT INTO contest_registrations (org_id, id, contest_id, learner_id, display_name, adult_declared, rules_version, eligibility_basis, invitation_id, attempt_id)
      VALUES ('org-a', 'reg-000001', 'ct-1', 'l-1', 'Coder One', true, '${HASH}', 'open', 'inv-1', 'att-1'),
             ('org-a', 'reg-000002', 'ct-1', 'l-2', 'Coder Two', true, '${HASH}', 'open', 'inv-2', 'att-2'),
             ('org-a', 'reg-000003', 'ct-1', 'l-3', 'Coder Three', true, '${HASH}', 'open', 'inv-3', 'att-3');
    INSERT INTO contest_submissions (org_id, id, contest_id, attempt_id, letter, question_id, at, language, code_sha256, verdict, judged_at)
      VALUES ('org-a', 'sub-a', 'ct-1', 'att-1', 'A', 'q_A', '2026-12-20T10:30:00Z', 'cpp', '${HASH}', 'accepted', '2026-12-20T10:30:05Z'),
             ('org-a', 'sub-b', 'ct-1', 'att-2', 'A', 'q_A', '2026-12-20T10:40:00Z', 'cpp', '${HASH}', 'accepted', '2026-12-20T10:40:05Z'),
             ('org-a', 'sub-c', 'ct-1', 'att-3', 'A', 'q_A', '2026-12-20T10:50:00Z', 'cpp', '${HASH}', 'wrong_answer', '2026-12-20T10:50:05Z');
    INSERT INTO proctor_events (org_id, attempt_id, id, kind, at) VALUES
      ('org-a', 'att-1', 'ev-1', 'tab_hidden', '2026-12-20T10:10:00Z'),
      ('org-a', 'att-1', 'ev-2', 'tab_hidden', '2026-12-20T10:20:00Z'),
      ('org-a', 'att-1', 'ev-3', 'copy', '2026-12-20T10:21:00Z');
    INSERT INTO proctor_media (org_id, attempt_id, id, kind, taken_at, sha256, sealed) VALUES
      ('org-a', 'att-1', 'm-near', 'snapshot', '2026-12-20T10:11:00Z', '${HASH}', '\\x00'),
      ('org-a', 'att-1', 'm-far', 'snapshot', '2026-12-20T10:15:00Z', '${HASH}', '\\x00'),
      ('org-a', 'att-1', 'm-selfie', 'selfie', '2026-12-20T09:40:00Z', '${"b".repeat(64)}', '\\x00'),
      ('org-a', 'att-2', 'm-selfie-2', 'selfie', '2026-12-20T09:41:00Z', '${"b".repeat(64)}', '\\x00');
    INSERT INTO proctor_event_counts (org_id, attempt_id, kind, n, away_ms, open_since, first_at, last_at) VALUES
      ('org-a', 'att-1', 'tab_hidden', 2, 4000, NULL, '2026-12-20T10:10:00Z', '2026-12-20T10:20:00Z'),
      ('org-a', 'att-1', 'no_face', 1, 0, '2026-12-20T10:30:00Z', '2026-12-20T10:30:00Z', '2026-12-20T10:30:00Z');
  `);
  await db.exec(`SET ROLE parikshaa_app`);
  store = new IntegrityStore(sql);
}, 120_000); // every migration on a fresh PGlite: slow when the machine is shared

afterAll(async () => {
  await db.close();
});

/** A query as the database's owner, past row-level security, to look at what the store wrote. */
async function raw<Row>(text: string): Promise<Row[]> {
  await db.exec(`RESET ROLE`);
  try {
    return (await db.query<Row>(text)).rows;
  } finally {
    await db.exec(`SET ROLE parikshaa_app`);
  }
}

let n = 0;
const draft = (over: Partial<CaseDraft> = {}): CaseDraft => ({
  id: `case-${++n}`,
  contestId: "ct-1",
  examId: "exam-1",
  attemptId: "att-1",
  learnerId: "l-1",
  kind: "tab_switches",
  severity: "warn",
  origin: "rule",
  rule: "tab_switches>5",
  summary: "Left the tab or the window 6 times",
  evidence: [{ type: "event", id: "ev-1", at: "2026-12-20T10:10:00.000Z" }],
  evidenceUntil: new Date("2027-06-18T12:00:00Z"),
  openedBy: null,
  at: at(30),
  ...over,
});

/** A case confirmed and countersigned, to be told. */
async function countersigned(over: Partial<CaseDraft> = {}) {
  const { record } = await store.open(S, draft(over));
  await store.decide(S, record.id, "confirm", "u-1", "Six switches in twenty minutes, each to another tab.", at(200));
  return (await store.countersign(S, record.id, "u-2", true, "Agreed.", at(210)))!;
}

describe("IntegrityStore: cases", () => {
  beforeEach(async () => {
    await db.exec(`RESET ROLE`);
    await db.exec(`DELETE FROM integrity_appeals; DELETE FROM integrity_cases; DELETE FROM contest_similarity;
                   UPDATE contest_submissions SET voided_at = NULL, voided_by = NULL, void_reason = NULL;`);
    await db.exec(`SET ROLE parikshaa_app`);
  });

  it("adds evidence to the open case of a kind, and raises a warn to high with its rule", async () => {
    const first = await store.open(S, draft());
    expect(first.opened).toBe(true);
    expect(first.record).toMatchObject({ state: "open", round: 1, severity: "warn", rule: "tab_switches>5", openedBy: null });

    const again = await store.open(S, draft({ evidence: [{ type: "event", id: "ev-1", at: "2026-12-20T10:10:00.000Z" }] }));
    expect(again).toMatchObject({ opened: false, record: { id: first.record.id } });

    const high = await store.open(
      S,
      draft({ severity: "high", rule: "tab_switches>15", summary: "Left the tab or the window 16 times", evidence: [{ type: "event", id: "ev-2", at: "2026-12-20T10:20:00.000Z" }] }),
    );
    expect(high.opened).toBe(false);
    expect(high.record).toMatchObject({ id: first.record.id, severity: "high", rule: "tab_switches>15", summary: "Left the tab or the window 16 times" });
    expect(high.record.evidence.map((e) => e.id)).toEqual(["ev-1", "ev-2"]);

    // A warn finding later does not lower it.
    const lower = await store.open(S, draft({ severity: "warn", evidence: [{ type: "event", id: "ev-3", at: "2026-12-20T10:21:00.000Z" }] }));
    expect(lower.record).toMatchObject({ severity: "high", rule: "tab_switches>15" });
    expect(await store.cases(S, { contestId: "ct-1" })).toHaveLength(1);
  });

  it("never changes a decided case: new evidence opens the next round, nothing new opens nothing", async () => {
    const { record } = await store.open(S, draft());
    const cleared = await store.decide(S, record.id, "clear", "u-1", "One quick look at the clock, nothing more.", at(40));
    expect(cleared).toMatchObject({ state: "cleared", decidedBy: "u-1" });

    expect(await store.open(S, draft())).toMatchObject({ opened: false, record: { id: record.id, state: "cleared" } });

    const next = await store.open(S, draft({ severity: "high", evidence: [{ type: "event", id: "ev-2", at: "2026-12-20T10:20:00.000Z" }] }));
    expect(next.opened).toBe(true);
    expect(next.record).toMatchObject({ round: 2, state: "open", severity: "high" });
    expect((await store.get(S, record.id))!.evidence.map((e) => e.id)).toEqual(["ev-1"]);
    // A decision is taken once.
    expect(await store.decide(S, record.id, "confirm", "u-2", "Changed my mind after all of this time.", at(60))).toBeNull();
  });

  it("a person opening a kind already decided opens a new round", async () => {
    const { record } = await store.open(S, draft({ kind: "manual", origin: "person", severity: "warn", rule: null, openedBy: "u-inv", evidence: [] }));
    await store.decide(S, record.id, "clear", "u-1", "Seen and spoken to, a misunderstanding.", at(40));
    const next = await store.open(S, draft({ kind: "manual", origin: "person", severity: "warn", rule: null, openedBy: "u-inv", evidence: [] }));
    expect(next).toMatchObject({ opened: true, record: { round: 2 } });
  });

  it("a countersigner who disagrees sends the case back open, the decision kept in its history", async () => {
    const { record } = await store.open(S, draft());
    await store.decide(S, record.id, "confirm", "u-1", "Six switches in twenty minutes, each to another tab.", at(200));
    const disputed = await store.countersign(S, record.id, "u-2", false, "The switches were to the clock widget.", at(210));
    expect(disputed).toMatchObject({ state: "open", decidedAt: null, decidedBy: null, countersignedAt: null });
    expect(disputed!.history).toEqual([
      {
        decidedBy: "u-1",
        decidedAt: at(200).toISOString(),
        outcome: "confirmed",
        reason: "Six switches in twenty minutes, each to another tab.",
        disputedBy: "u-2",
        disputedAt: at(210).toISOString(),
        disputeReason: "The switches were to the clock widget.",
      },
    ]);
    // Only a confirmed case waits for a countersign.
    expect(await store.countersign(S, record.id, "u-3", true, "Agreed.", at(220))).toBeNull();
    await store.decide(S, record.id, "confirm", "u-3", "Looked again: the tabs were a search engine.", at(230));
    const signed = await store.countersign(S, record.id, "u-2", true, "Agreed this time.", at(240));
    expect(signed).toMatchObject({ state: "confirmed", decidedBy: "u-3", countersignedBy: "u-2" });
    expect(signed!.history).toHaveLength(1);
  });

  it("keeps notices nobody can be sent out of the queue, and gives one up at once when nobody can get it", async () => {
    const gone = await countersigned({ attemptId: "att-2", learnerId: "l-2" });
    await store.forgetLearner(S, "l-2");
    const tried = await countersigned({ kind: "voice" });
    expect(await store.notifyFailed(S, tried.id)).toBe(1);
    const fresh = await countersigned({ kind: "devtools" });
    // The erased learner's case is not in it at all; fewer tries first.
    expect((await store.unnotified(S, 10)).map((c) => c.id)).toEqual([fresh.id, tried.id]);
    expect(gone.id).not.toBe(fresh.id);
    expect(await store.notifyGaveUp(S, fresh.id)).toBe(true);
    expect(await store.notifyGaveUp(S, fresh.id)).toBe(false);
    expect((await store.unnotified(S, 10)).map((c) => c.id)).toEqual([tried.id]);
    expect(await store.get(S, fresh.id)).toMatchObject({ notifyTries: 3, notifiedAt: null });
  });

  it("is told once, its appeal days counted from then; final only once told and the deadline passed with no appeal", async () => {
    const c = await countersigned();
    expect(await store.unnotified(S, 10)).toEqual([expect.objectContaining({ id: c.id })]);
    expect(await store.finalise(S, at(100_000))).toBe(0);

    expect(await store.notifyFailed(S, c.id)).toBe(1);
    expect(await store.notifyFailed(S, c.id)).toBe(2);
    expect(await store.notifyFailed(S, c.id)).toBe(3);
    expect(await store.unnotified(S, 10)).toEqual([]);

    const told = await store.markNotified(S, c.id, at(300), 7);
    expect(told).toMatchObject({ notifiedAt: at(300).toISOString(), appealDeadline: new Date(at(300).getTime() + 7 * 86_400_000).toISOString() });
    expect(await store.markNotified(S, c.id, at(400), 7)).toBeNull();

    expect(await store.finalise(S, at(301))).toBe(0);
    expect(await store.finalise(S, new Date(at(300).getTime() + 7 * 86_400_000))).toBe(1);
    expect(await store.get(S, c.id)).toMatchObject({ state: "confirmed", finalAt: new Date(at(300).getTime() + 7 * 86_400_000).toISOString() });
  });

  it("clears by the system an open case its evidence outlived", async () => {
    const { record } = await store.open(S, draft({ evidenceUntil: at(60) }));
    expect(await store.expireOpen(S, at(59))).toBe(0);
    expect(await store.expireOpen(S, at(60))).toBe(1);
    expect(await store.get(S, record.id)).toMatchObject({ state: "cleared", decidedBy: "system" });
  });
});

describe("IntegrityStore: a learner's cases and appeals", () => {
  beforeEach(async () => {
    await db.exec(`RESET ROLE`);
    await db.exec(`DELETE FROM integrity_appeals; DELETE FROM integrity_cases;`);
    await db.exec(`SET ROLE parikshaa_app`);
  });

  it("shows a learner only their own countersigned cases, never an open, confirmed-only or cleared one", async () => {
    const open = await store.open(S, draft({ kind: "voice" }));
    const confirmedOnly = await store.open(S, draft({ kind: "devtools" }));
    await store.decide(S, confirmedOnly.record.id, "confirm", "u-1", "Developer tools open for ten minutes.", at(200));
    const cleared = await store.open(S, draft({ kind: "typing" }));
    await store.decide(S, cleared.record.id, "clear", "u-1", "A snippet from their own earlier answer.", at(200));
    const theirs = await countersigned();
    const others = await countersigned({ attemptId: "att-2", learnerId: "l-2" });

    const mine = await store.forLearner(practiceLearner(ORG, "l-1"));
    expect(mine.map((c) => c.id)).toEqual([theirs.id]);
    expect(mine[0]!.contest).toEqual({ slug: "december-cup", title: "December Cup" });
    expect(await store.learnerCase(practiceLearner(ORG, "l-1"), others.id)).toBeNull();
    expect(await store.learnerCase(practiceLearner(ORG, "l-1"), open.record.id)).toBeNull();
    expect(await store.forLearner(practiceLearner(orgId("org-b"), "l-1"))).toEqual([]);
  });

  it("files an appeal once, late too; a third person upholds or overturns it, and it is final", async () => {
    const c = await countersigned();
    await store.markNotified(S, c.id, at(300), 7);
    const late = new Date(at(300).getTime() + 8 * 86_400_000);
    await store.finalise(S, late);
    expect((await store.get(S, c.id))!.finalAt).not.toBeNull();

    const appeal = await store.fileAppeal(practiceLearner(ORG, "l-1"), { id: "ap-1", caseId: c.id, body: "I was looking up the clock, not another tab: here is why.", late: true }, late);
    expect(appeal).toMatchObject({ caseId: c.id, learnerId: "l-1", late: true, outcome: null });
    // A late appeal is heard before anything is public: the case is no longer final.
    expect(await store.get(S, c.id)).toMatchObject({ state: "appealed", finalAt: null });
    await expect(store.fileAppeal(practiceLearner(ORG, "l-1"), { id: "ap-2", caseId: c.id, body: "And once more, the same reasons as before.", late: true }, late)).rejects.toBeInstanceOf(
      AppealExists,
    );
    expect(await store.appeal(practiceLearner(ORG, "l-1"), c.id)).toMatchObject({ id: "ap-1" });

    const decided = await store.decideAppeal(S, c.id, "u-3", "overturned", "The clock widget explains every switch on the timeline.", at(20_000));
    expect(decided).toMatchObject({ state: "overturned", finalAt: at(20_000).toISOString() });
    expect(await store.appeal(S, c.id)).toMatchObject({ outcome: "overturned", decidedBy: "u-3" });
    expect(await store.decideAppeal(S, c.id, "u-3", "upheld", "Second thoughts on this, which are not allowed.", at(20_001))).toBeNull();
  });

  it("refuses a learner an appeal of a case that is not theirs", async () => {
    const c = await countersigned({ attemptId: "att-2", learnerId: "l-2" });
    await store.markNotified(S, c.id, at(300), 7);
    await expect(store.fileAppeal(practiceLearner(ORG, "l-1"), { id: "ap-x", caseId: c.id, body: "Not mine, but I would like to appeal it.", late: false }, at(301))).rejects.toThrow();
  });

  it("an appeal filed but not marked on its case is marked by finalise, never made final", async () => {
    const c = await countersigned();
    await store.markNotified(S, c.id, at(300), 7);
    await db.exec(`RESET ROLE`);
    await db.exec(`INSERT INTO integrity_appeals (org_id, id, case_id, learner_id, body, filed_at) VALUES ('org-a', 'ap-9', '${c.id}', 'l-1', 'Filed while the server went down.', now())`);
    await db.exec(`SET ROLE parikshaa_app`);
    expect(await store.finalise(S, new Date(at(300).getTime() + 30 * 86_400_000))).toBe(0);
    expect(await store.get(S, c.id)).toMatchObject({ state: "appealed", finalAt: null });
  });

  it("erasure leaves a learner's cases with the organisation, unnamed, and their appeal's words gone", async () => {
    const c = await countersigned();
    await store.markNotified(S, c.id, at(300), 7);
    await store.fileAppeal(practiceLearner(ORG, "l-1"), { id: "ap-3", caseId: c.id, body: "My own words about what happened that day.", late: false }, at(301));
    expect(await store.forgetLearner(S, "l-1")).toBe(2);
    expect(await store.get(S, c.id)).toMatchObject({ learnerId: null, state: "appealed" });
    expect(await store.appeal(S, c.id)).toMatchObject({ body: ERASED_APPEAL });
    expect(await store.forgetLearner(S, "l-1")).toBe(0);
  });
});

describe("IntegrityStore: similarity pairs", () => {
  beforeEach(async () => {
    await db.exec(`RESET ROLE`);
    await db.exec(`DELETE FROM contest_similarity; UPDATE contest_submissions SET voided_at = NULL, voided_by = NULL, void_reason = NULL;`);
    await db.exec(`SET ROLE parikshaa_app`);
  });

  it("keeps pairs found, a decided one keeping its decision; a void decision voids the submissions with it", async () => {
    expect(await store.upsertPairs(S, "ct-1", [{ letter: "A", a: "sub-a", b: "sub-b", similarity: 0.91234, shared: 30, kind: "copy" }], at(130))).toBe(1);
    expect(await store.upsertPairs(S, "ct-1", [{ letter: "A", a: "sub-a", b: "sub-b", similarity: 0.95, shared: 32, kind: "copy" }], at(140))).toBe(0);
    expect(await store.pair(S, "ct-1", "sub-a", "sub-b")).toMatchObject({ similarity: 0.95, shared: 32, decision: "pending" });
    expect(await store.pendingPairs(S, "ct-1")).toBe(1);

    expect(await store.decidePair(S, "ct-1", "sub-a", "sub-b", "void_both", "u-1", "Same code, line for line.", at(150))).toBe(true);
    expect(await store.decidePair(S, "ct-1", "sub-a", "sub-b", "cleared", "u-1", "Second thoughts.", at(151))).toBe(false);
    expect(await store.pendingPairs(S, "ct-1")).toBe(0);
    const voided = await raw<{ id: string; voided_by: string | null }>(`SELECT id, voided_by FROM contest_submissions ORDER BY id`);
    expect(voided).toEqual([
      { id: "sub-a", voided_by: "u-1" },
      { id: "sub-b", voided_by: "u-1" },
      { id: "sub-c", voided_by: null },
    ]);
    expect((await store.similarityInputs(S, "ct-1")).map((s) => s.id)).toEqual(["sub-c"]);

    // Found again: the decision stays, and so does its measure.
    expect(await store.upsertPairs(S, "ct-1", [{ letter: "A", a: "sub-a", b: "sub-b", similarity: 0.5, shared: 9, kind: "copy" }], at(160))).toBe(0);
    expect(await store.similarity(S, "ct-1")).toEqual([expect.objectContaining({ decision: "void_both", similarity: 0.95, decidedBy: "u-1" })]);
    expect(await store.similarity(S, "ct-1", { decision: "pending" })).toEqual([]);
  });

  it("names each side of a pair by the name its entrant chose", async () => {
    const sides = await store.sides(S, "ct-1", ["sub-a", "sub-c"]);
    expect(sides.get("sub-a")).toMatchObject({ attemptId: "att-1", displayName: "Coder One", verdict: "accepted", afterEnd: false });
    expect(sides.get("sub-c")).toMatchObject({ attemptId: "att-3", displayName: "Coder Three", verdict: "wrong_answer" });
  });
});

describe("IntegrityStore: what a review reads", () => {
  it("reads the contest, its entrants, the counts and the evidence around an event", async () => {
    expect(await store.contest(S, "ct-1")).toMatchObject({ id: "ct-1", examId: "exam-1", slug: "december-cup", rated: true, appealDays: 7, endsAt: "2026-12-20T12:00:00.000Z" });
    expect(await store.contestOfExam(S, "exam-1")).toMatchObject({ id: "ct-1" });
    expect(await store.entrantOf(S, "att-2")).toMatchObject({ contestId: "ct-1", learnerId: "l-2", displayName: "Coder Two", registrationId: "reg-000002" });
    expect(await store.entrantOf(S, "att-none")).toBeNull();
    expect((await store.entrants(S, "ct-1")).map((e) => e.attemptId)).toEqual(["att-1", "att-2", "att-3"]);

    expect(await store.counts(S, "att-1")).toEqual({
      tab_hidden: { n: 2, awayMs: 4000, openSince: null },
      no_face: { n: 1, awayMs: 0, openSince: Date.parse("2026-12-20T10:30:00Z") },
    });

    const evidence = await store.ruleEvidence(S, "att-1", ["tab_hidden"], 2 * 60_000, 40);
    expect(evidence.map((e) => `${e.type}:${e.id}`).sort()).toEqual(["event:ev-1", "event:ev-2", "media:m-near"]);
    expect((await store.ruleEvidence(S, "att-1", [], 0, 40)).map((e) => e.id)).toEqual(["m-selfie"]);
    expect(await store.evidenceEvents(S, "att-1", ["ev-1", "ev-x"])).toEqual([{ id: "ev-1", kind: "tab_hidden", at: "2026-12-20T10:10:00.000Z", source: "page" }]);
    expect(await store.evidenceMedia(S, "att-1", ["m-near", "m-selfie-2"])).toEqual([{ id: "m-near", kind: "snapshot", takenAt: "2026-12-20T10:11:00.000Z" }]);
    expect(await store.neighbours(S, "ct-1", "att-1")).toMatchObject({ samePhoto: true, sameOrigin: false });
  });

  it("counts the people who may decide, and keeps the organisation's number of reviewers", async () => {
    await db.exec(`RESET ROLE`);
    await db.exec(`INSERT INTO staff_users (id, org_id, email, name, role, password_hash, totp_enabled_at) VALUES
      ('u-o', 'org-a', 'o@a.in', 'Owner', 'owner', 'x', now()), ('u-r', 'org-a', 'r@a.in', 'Rev', 'reviewer', 'x', NULL),
      ('u-i', 'org-a', 'i@a.in', 'Inv', 'invigilator', 'x', now())`);
    await db.exec(`SET ROLE parikshaa_app`);
    expect(await store.eligibleReviewers(ORG)).toBe(1);
    expect(await store.minReviewers(ORG)).toBe(3);
    await store.setMinReviewers(ORG, 1);
    expect(await store.minReviewers(ORG)).toBe(1);
    await store.setMinReviewers(ORG, 3);
  });

  it("erasure renames a learner's registrations and blanks a guardian's contact", async () => {
    await db.exec(`RESET ROLE`);
    await db.exec(`INSERT INTO contest_guardian_consents (org_id, id, registration_id, learner_id, channel, contact, guardian_name, code_hash, state)
                   VALUES ('org-a', 'g-1', 'reg-000003', 'l-3', 'email', 'parent@home.in', 'Parent', '${HASH}', 'pending')`);
    await db.exec(`SET ROLE parikshaa_app`);
    expect(await store.forgetRegistrations(S, "l-3", at(500))).toBe(2);
    const rows = await raw(`SELECT display_name FROM contest_registrations WHERE id = 'reg-000003'`);
    expect(rows).toEqual([{ display_name: "Deleted #reg-000003" }]);
    const guardian = await raw(`SELECT contact, guardian_name, code_hash, state FROM contest_guardian_consents WHERE id = 'g-1'`);
    expect(guardian).toEqual([{ contact: "", guardian_name: "", code_hash: null, state: "revoked" }]);
    expect(await store.forgetRegistrations(S, "l-3", at(501))).toBe(0);
  });
});

describe("IntegrityStore: when an erased learner's contest attempt may go", () => {
  beforeEach(async () => {
    await db.exec(`RESET ROLE`);
    await db.exec(`DELETE FROM integrity_appeals; DELETE FROM integrity_cases; DELETE FROM contest_similarity;
                   UPDATE exam_contests SET results_published_at = NULL, ends_at = '2026-12-20T12:00:00Z';
                   UPDATE learners SET erased_at = NULL;`);
    await db.exec(`SET ROLE parikshaa_app`);
  });

  const erasable = async (when: Date) => Object.fromEntries((await store.attemptsOfLearner(S, "l-2", when)).map((a) => [a.attemptId, a.erasable]));

  it("waits for the results, for every case and pair that rests on it, and never past 180 days after the contest", async () => {
    const now = at(600);
    expect(await erasable(now)).toEqual({ "att-2": false });
    await raw(`UPDATE exam_contests SET results_published_at = '2026-12-21T10:00:00Z'`);
    expect(await erasable(now)).toEqual({ "att-2": true });

    // A pending pair with one of its submissions; then an open case on another attempt naming one of them.
    await store.upsertPairs(S, "ct-1", [{ letter: "A", a: "sub-a", b: "sub-b", similarity: 0.9, shared: 20, kind: "copy" }], now);
    expect(await erasable(now)).toEqual({ "att-2": false });
    await store.decidePair(S, "ct-1", "sub-a", "sub-b", "case", "u-1", "Look at both.", now);
    const { record } = await store.open(S, draft({ kind: "similarity", severity: "high", origin: "similarity", evidence: [{ type: "submission", id: "sub-b", at: "2026-12-20T10:40:00.000Z" }] }));
    expect(await erasable(now)).toEqual({ "att-2": false });
    await store.decide(S, record.id, "clear", "u-1", "Both wrote the textbook answer.", now);
    expect(await erasable(now)).toEqual({ "att-2": true });

    // Its own case confirmed and not final: waits; 180 days after the contest, it goes whatever is left.
    await countersigned({ attemptId: "att-2", learnerId: "l-2", kind: "voice" });
    expect(await erasable(now)).toEqual({ "att-2": false });
    expect(await erasable(new Date(Date.parse("2026-12-20T12:00:00Z") + 180 * 86_400_000))).toEqual({ "att-2": true });
  });

  it("names an erased learner for the sweep only when there is something to do now", async () => {
    await raw(`UPDATE learners SET erased_at = now() WHERE id = 'l-2'`);
    await raw(`UPDATE contest_registrations SET display_name = 'Deleted #reg-000002' WHERE id = 'reg-000002'`);
    expect(await store.erasedLearners(S, 10, at(600))).toEqual([]);
    await raw(`UPDATE exam_contests SET results_published_at = '2026-12-21T10:00:00Z'`);
    expect(await store.erasedLearners(S, 10, at(600))).toEqual(["l-2"]);
    await raw(`UPDATE contest_registrations SET display_name = 'Coder Two' WHERE id = 'reg-000002'`);
  });
});

describe("mergeEvidence", () => {
  it("keeps each piece once, in time order, the first and the latest when there are too many", () => {
    const many = Array.from({ length: MAX_EVIDENCE + 50 }, (_, i) => ({ type: "event" as const, id: `e${i}`, at: new Date(T0.getTime() + i * 1000).toISOString() }));
    const merged = mergeEvidence(many.slice(0, 10), many);
    expect(merged).toHaveLength(MAX_EVIDENCE);
    expect(merged[0]!.id).toBe("e0");
    expect(merged.at(-1)!.id).toBe(`e${MAX_EVIDENCE + 49}`);
  });
});
