import { PGlite } from "@electric-sql/pglite";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { PROOF_MIN, proofScore, type OrgId } from "@parikshaa/core";
import { learnScoped } from "./learn-catalog-store.js";
import { LEARN_PROOF_DATA, LearnProofStore } from "./learn-proof-store.js";
import { migrate } from "./migrate.js";
import { practiceLearner, practiceStaff } from "./practice-store.js";
import { pgliteExecutor, type SqlExecutor } from "./sql.js";

/** Verified solves and the Pramaan Score's rows (0126), as `parikshaa_app`. Each test has a learner of its own. */
const A = "org-a" as OrgId;
const B = "org-b" as OrgId;
const HASH = "a".repeat(64);
const T0 = Date.UTC(2026, 11, 28, 10);
const at = (minutes: number) => new Date(T0 + minutes * 60_000);
const SOLVE = { topic: "Graphs", level: "hard" as const, recheckAt: at(60 * 24 * 10) };
let db: PGlite;
let sql: SqlExecutor;
let store: LearnProofStore;

async function raw(text: string): Promise<Record<string, unknown>[]> {
  await db.exec(`RESET ROLE; SET session_replication_role = replica`);
  try {
    return (await db.query<Record<string, unknown>>(text)).rows;
  } finally {
    await db.exec(`SET session_replication_role = DEFAULT; SET ROLE parikshaa_app`);
  }
}

beforeAll(async () => {
  db = new PGlite();
  sql = pgliteExecutor(db);
  await migrate(sql);
  const learners = Array.from({ length: 12 }, (_, i) => `('org-a', 'l-${i}', 'l${i}@example.com', 'Learner ${i}', 'x')`).join(", ");
  await sql.exec(`
    INSERT INTO organisations (id, name) VALUES ('org-a', 'A'), ('org-b', 'B');
    INSERT INTO learners (org_id, id, email, name, password_hash) VALUES ${learners};
    INSERT INTO practice_problems (org_id, id, slug, title, question, difficulty, tags, position, published) VALUES
      ('org-a', 'p-1', 'bridges', 'Find the bridges', '{"kind": "code"}', 'hard', '{}', 1, true), ('org-a', 'p-2', 'sum', 'Sum', '{"kind": "code"}', 'easy', '{}', 2, true);
    INSERT INTO practice_submissions (org_id, id, learner_id, problem_id, language, answer, status, created_at) VALUES
      ('org-a', 's-1', 'l-1', 'p-1', 'python', 'old', 'passed', '2026-12-28T08:00:00Z'), ('org-a', 's-2', 'l-1', 'p-1', 'python', 'new', 'passed', '2026-12-28T09:00:00Z'),
      ('org-a', 's-3', 'l-1', 'p-1', 'c', 'later', 'passed', '2026-12-28T09:30:00Z'), ('org-a', 's-4', 'l-1', 'p-1', 'python', 'wrong', 'wrong_answer', '2026-12-28T09:40:00Z');`);
  await db.exec(`SET ROLE parikshaa_app`);
  store = new LearnProofStore(sql);
}, 120_000);
afterAll(() => db.close());

const draft = (problemId = "p-1", kind: "verify" | "recheck" = "verify") => ({ problemId, submissionId: "s-2", language: "python", source: "new", kind });
/** A set of questions asked, made, opened and answered. */
async function sit(learner: string, minute: number, passed: boolean, options: { readonly problem?: string; readonly kind?: "verify" | "recheck"; readonly level?: "easy" | "hard" } = {}) {
  const { id } = await store.begin(A, learner, draft(options.problem, options.kind), at(minute));
  expect(await store.made(A, id, [{ kind: "output", answer: ["1"] }], at(minute))).toBe(true);
  expect(await store.open(A, learner, id, at(minute), at(minute + 6))).toMatchObject({ state: "open" });
  return store.finish(A, learner, id, { passed, answers: [["1"]], right: passed ? 1 : 0, at: at(minute + 1) }, { ...SOLVE, level: options.level ?? "hard" });
}

describe("the questions", () => {
  it("are about the latest accepted code, in a language that can be asked about", async () => {
    expect(await store.accepted(A, "l-1", "p-1", { languages: ["python", "cpp"] })).toEqual({ id: "s-2", language: "python", answer: "new" });
    expect(await store.accepted(A, "l-1", "p-1", { languages: ["python"], submissionId: "s-1" })).toMatchObject({ answer: "old" });
    expect(await store.accepted(A, "l-1", "p-1", { languages: ["python"], submissionId: "s-4" })).toBeNull();
    expect(await store.accepted(A, "l-2", "p-1", { languages: ["python"] })).toBeNull();
  });

  it("are one set at a time, seen once, answered once", async () => {
    const [a, b] = await Promise.all([store.begin(A, "l-2", draft(), at(0)), store.begin(A, "l-2", draft(), at(0))]);
    expect(b.id).toBe(a.id);
    // Not seen yet: asking about another problem gives it up.
    const c = await store.begin(A, "l-2", draft("p-2"), at(1));
    expect(c.id).not.toBe(a.id);
    expect(await store.check(A, "l-2", a.id)).toBeNull();
    expect(await store.made(A, a.id, [{}], at(1))).toBe(false);
    expect(await store.open(A, "l-2", c.id, at(1), at(7))).toBeNull(); // Not made yet.
    await store.made(A, c.id, [{ kind: "output" }], at(1));
    expect(await store.open(A, "l-2", c.id, at(2), at(8))).toMatchObject({ state: "open", endsAt: at(8).toISOString() });
    expect(await store.open(A, "l-2", c.id, at(3), at(9))).toBeNull();
    // Being answered: another start finds it.
    expect((await store.begin(A, "l-2", draft(), at(3))).id).toBe(c.id);
    const both = await Promise.all([true, false].map((passed) => store.finish(A, "l-2", c.id, { passed, answers: [], right: 0, at: at(4) }, SOLVE)));
    expect(both.filter((x) => x !== null)).toHaveLength(1);
    expect(await store.live(A, "l-2")).toBeNull();
    expect(await store.lastOn(A, "l-2", "p-2")).toMatchObject({ id: c.id });
    // What was asked, for the next set to ask something else: of this problem and this learner alone, and only once it is over.
    expect(await store.askedOn(A, "l-2", "p-2")).toEqual([[{ kind: "output" }]]);
    expect([await store.askedOn(A, "l-2", "p-1"), await store.askedOn(A, "l-1", "p-2"), await store.askedOn(B, "l-2", "p-2")]).toEqual([[], [], []]);
    const next = await store.begin(A, "l-2", draft("p-2"), at(5));
    await store.made(A, next.id, [{ kind: "value" }], at(5));
    await store.open(A, "l-2", next.id, at(5), at(9));
    expect(await store.askedOn(A, "l-2", "p-2")).toHaveLength(1);
    await store.finish(A, "l-2", next.id, { passed: false, answers: [], right: 0, at: at(6) }, SOLVE);
    expect(await store.askedOn(A, "l-2", "p-2")).toEqual([[{ kind: "value" }], [{ kind: "output" }]]);
  });

  it("hold their answers where no learner can read them", async () => {
    await store.begin(A, "l-3", draft(), at(0));
    const count = (scope: Parameters<typeof learnScoped>[1]) => learnScoped(sql, scope, async (tx) => Number((await tx.query<{ n: string }>(`SELECT count(*) AS n FROM learn_proof_checks WHERE learner_id = 'l-3'`))[0]!.n));
    expect([await count(practiceStaff(A)), await count(practiceLearner(A, "l-3")), await count(practiceStaff(B))]).toEqual([1, 0, 0]);
  });

  it("left behind are found: waiting too long, or out of time", async () => {
    const waiting = await store.begin(A, "l-4", draft(), at(100));
    expect((await store.leftBehind(A, at(200), at(101))).map((c) => c.id)).toContain(waiting.id);
    expect((await store.leftBehind(A, at(200), at(99))).map((c) => c.id)).not.toContain(waiting.id);
    await store.made(A, waiting.id, [{}], at(101));
    await store.open(A, "l-4", waiting.id, at(101), at(107));
    expect((await store.leftBehind(A, at(106), at(0))).map((c) => c.id)).not.toContain(waiting.id);
    expect(await store.leftBehind(A, at(108), at(0))).toContainEqual(expect.objectContaining({ id: waiting.id, learnerId: "l-4" }));
  });
});

describe("the score", () => {
  it("rises for a Verified solve, falls for its re-check not passed, and comes back when it is Verified again", async () => {
    expect((await sit("l-5", 0, false))!.change).toBeNull(); // Not passed: still Solved, and no row.
    expect(await store.history(A, "l-5")).toEqual([]);
    expect((await sit("l-5", 10, true))!.change).toMatchObject({ change: 9, before: 300, after: 309, cause: "verified" });
    expect(await store.solves(A, "l-5")).toMatchObject([{ problemId: "p-1", topic: "Graphs", state: "verified", recheckAt: SOLVE.recheckAt.toISOString(), rechecked: false }]);
    // Verified already: another pass moves nothing it is made of.
    expect((await sit("l-5", 20, true))!.change).toMatchObject({ change: 0 });
    expect((await sit("l-5", 30, false, { kind: "recheck" }))!.change).toMatchObject({ change: -9, after: 300, cause: "recheck_failed" });
    expect(await store.solves(A, "l-5")).toMatchObject([{ state: "lapsed", recheckAt: null }]);
    expect((await sit("l-5", 40, true))!.change).toMatchObject({ change: 9, after: 309 });
    expect((await sit("l-5", 50, true, { kind: "recheck" }))!.change).toMatchObject({ change: 2, after: 311, cause: "recheck_passed" });
    expect((await store.solves(A, "l-5"))[0]).toMatchObject({ rechecked: true, recheckAt: null });
    const rows = await store.history(A, "l-5");
    expect(rows.map((r) => r.seq)).toEqual([1, 2, 3, 4, 5]);
    expect(rows[0]!.ref).toEqual({ kind: "problem", id: "p-1", slug: "bridges", title: "Find the bridges" });
    const solves = (await store.solves(A, "l-5")).map((s) => ({ topic: s.topic, level: s.level, rechecked: s.rechecked }));
    expect(PROOF_MIN + rows.reduce((sum, r) => sum + r.change, 0)).toBe(proofScore({ solves, contests: [] }).score);
  });

  it("keeps a history nobody can change: not a row, not its order, not a fall without its cause", async () => {
    await sit("l-6", 0, true);
    const run = (text: string) => learnScoped(sql, practiceStaff(A), (tx) => tx.query(text));
    const insert = (seq: number, change: number, before: number, cause: string) =>
      run(`INSERT INTO learn_proof_history (org_id, learner_id, seq, at, change, before, after, cause, ref_kind, ref_id, ref_slug, ref_title) VALUES ('org-a', 'l-6', ${seq}, now(), ${change}, ${before}, ${before + change}, '${cause}', 'problem', 'p-1', 'x', 'x')`);
    await expect(run(`UPDATE learn_proof_history SET change = 100 WHERE learner_id = 'l-6'`)).rejects.toThrow();
    await expect(run(`DELETE FROM learn_proof_history WHERE learner_id = 'l-6'`)).rejects.toThrow(/append-only/);
    await expect(insert(3, 1, 309, "verified")).rejects.toThrow(/does not follow/);
    await expect(insert(2, 1, 400, "verified")).rejects.toThrow(/does not follow/);
    await expect(insert(2, -1, 309, "verified")).rejects.toThrow();
    await expect(insert(2, 592, 309, "contest")).rejects.toThrow();
    await expect(insert(2, -10, 309, "recheck_failed")).rejects.toThrow();
    await insert(2, -9, 309, "recheck_failed");
    expect(await store.history(A, "l-6")).toHaveLength(2);
  });

  it("loses no change of two that come together", async () => {
    await Promise.all([sit("l-7", 0, true), sit("l-8", 0, true, { problem: "p-2", level: "easy" })]);
    expect((await store.history(A, "l-7")).at(-1)!.after).toBe(309);
    expect((await store.history(A, "l-8")).at(-1)!.after).toBe(302);
  });
});

describe("an appeal", () => {
  it("is of a re-check not passed, once, and a person's yes gives back what was lost in a row of its own", async () => {
    await sit("l-9", 0, true);
    await sit("l-9", 10, false, { kind: "recheck" });
    expect(await store.appeal(A, "l-9", 1, "This row did not take anything away.", at(20))).toBeNull();
    expect(await store.appeal(A, "l-9", 2, "The page froze before I could answer it.", at(20))).toBe(true);
    expect(await store.appeal(A, "l-9", 2, "The page froze before I could answer it.", at(21))).toBe(false);
    const [waiting] = await store.appeals(A, true);
    expect(waiting).toMatchObject({ learnerName: "Learner 9", row: { seq: 2, change: -9 }, outcome: null });
    expect(await store.answerAppeal(A, waiting!.id, { upheld: true, reason: "The site was down then.", by: "Olivia", at: at(30), recheckAt: at(9000) })).toEqual({ learnerId: "l-9" });
    expect(await store.answerAppeal(A, waiting!.id, { upheld: false, reason: "Again", by: "Olivia", at: at(31), recheckAt: at(9000) })).toBeNull();
    const rows = await store.history(A, "l-9");
    expect(rows.map((r) => [r.cause, r.change, r.after])).toEqual([["verified", 9, 309], ["recheck_failed", -9, 300], ["appeal_upheld", 9, 309]]);
    expect(rows[1]!.appeal).toMatchObject({ outcome: "upheld", reason: "The site was down then." });
    expect((await store.solves(A, "l-9"))[0]).toMatchObject({ state: "verified", recheckAt: at(9000).toISOString() });
    expect(await store.appeals(A, false)).toHaveLength(1);
    expect(await store.appeals(B, false)).toEqual([]);
  });
});

describe("a proctored contest", () => {
  const contest = async (n: number, over: { readonly state?: string; readonly rated?: boolean; readonly proctoring?: string } = {}) => {
    await raw(`INSERT INTO exams (org_id, id, title, definition) VALUES ('org-a', 'exam-${n}', 'Cup', '{"policy": {"proctoring": ${over.proctoring ?? '{"fullscreen": {"enforce": true}, "snapshotEverySeconds": null}'}}}')`);
    await raw(`INSERT INTO attempts (org_id, id, exam_id, candidate_id) VALUES ('org-a', 'att-${n}', 'exam-${n}', 'learner:l-10')`);
    await raw(`INSERT INTO exam_contests (org_id, id, exam_id, slug, title, state, rated, starts_at, ends_at, preset, created_by, results_published_at) VALUES ('org-a', 'ct-${n}', 'exam-${n}', 'cup-${n}', 'Cup ${n}', '${over.state ?? "published"}', ${over.rated ?? true}, '2026-12-2${n}T10:00:00Z', '2026-12-2${n}T12:00:00Z', 'strict', 'u-1', '2026-12-2${n}T18:00:00Z')`);
    await raw(`INSERT INTO exam_contest_problems (org_id, contest_id, letter, question_id, source_problem_id, points, position) VALUES ('org-a', 'ct-${n}', 'A', 'q_${"A".repeat(22)}', 'p-1', 100, 0), ('org-a', 'ct-${n}', 'B', 'q_${"B".repeat(22)}', NULL, 100, 1)`);
    await raw(`INSERT INTO contest_registrations (org_id, id, contest_id, learner_id, display_name, adult_declared, rules_version, eligibility_basis, invitation_id, attempt_id) VALUES ('org-a', 'reg-${n}', 'ct-${n}', 'l-10', 'Coder ${n}', true, '${HASH}', 'open', 'inv-${n}', 'att-${n}')`);
    const sub = (id: string, letter: string, verdict: string, voided = false) => `('org-a', '${id}-${n}', 'ct-${n}', 'att-${n}', '${letter}', 'q', '2026-12-20T10:30:00Z', 'cpp', '${HASH}', '${verdict}', '2026-12-20T10:30:05Z', ${voided ? "now(), 'u-1'" : "NULL, NULL"})`;
    await raw(`INSERT INTO contest_submissions (org_id, id, contest_id, attempt_id, letter, question_id, at, language, code_sha256, verdict, judged_at, voided_at, voided_by) VALUES ${[sub("a", "A", "accepted"), sub("b", "A", "accepted"), sub("c", "B", "accepted"), sub("d", "C", "accepted", true), sub("e", "D", "wrong_answer")].join(", ")}`);
  };
  const openCase = (n: number) =>
    raw(`INSERT INTO integrity_cases (org_id, id, contest_id, exam_id, attempt_id, learner_id, kind, severity, origin, summary, evidence_until) VALUES ('org-a', 'case-${n}', 'ct-${n}', 'exam-${n}', 'att-${n}', 'l-10', 'paste_outside', 'high', 'rule', 'Something was seen', '2027-06-01T00:00:00Z')`);
  const last = async () => {
    await store.settleContests(A, "l-10", at(0));
    return (await store.history(A, "l-10")).map((r) => [r.ref.id, r.cause, r.change, r.after]);
  };

  it("counts once its results are out and no case is open; a confirmed one takes it back, and an overturned one gives it again", async () => {
    await contest(1);
    await contest(2, { state: "reviewing" });
    await contest(3, { rated: false });
    await contest(4, { proctoring: `{"fullscreen": {"enforce": false}, "snapshotEverySeconds": null}` });
    await contest(5);
    await openCase(5);
    // One hard problem and one of a level nobody says (medium): 35 + 20.
    expect(await last()).toEqual([["ct-1", "contest", 55, 355]]);
    expect(await last()).toHaveLength(1); // Looked at again: nothing new.
    // The case was cleared.
    await raw(`UPDATE integrity_cases SET state = 'cleared', decided_at = now(), decided_by = 'u-1' WHERE id = 'case-5'`);
    expect((await last()).at(-1)).toEqual(["ct-5", "contest", 55, 410]);

    // A case opened on a contest that counted: seen by a rule alone, then by one person, it moves nothing.
    await openCase(1);
    expect(await last()).toHaveLength(2);
    await raw(`UPDATE integrity_cases SET state = 'confirmed', decided_at = now(), decided_by = 'u-1' WHERE id = 'case-1'`);
    expect(await last()).toHaveLength(2);
    // Countersigned, told, and the days to appeal over.
    await raw(`UPDATE integrity_cases SET countersigned_at = now(), countersigned_by = 'u-2', notified_at = '2026-12-20T00:00:00Z', appeal_deadline = '2026-12-27T00:00:00Z', final_at = '2026-12-27T00:00:00Z' WHERE id = 'case-1'`);
    expect((await last()).at(-1)).toEqual(["ct-1", "case_confirmed", -55, 355]);
    expect(await store.contests(A, "l-10")).toMatchObject([{ contestId: "ct-1", setAside: true }, { contestId: "ct-5", setAside: false }]);
    // A late appeal: nothing until it is heard; overturned, the points are back.
    await raw(`UPDATE integrity_cases SET state = 'appealed', final_at = NULL WHERE id = 'case-1'`);
    expect(await last()).toHaveLength(3);
    await raw(`UPDATE integrity_cases SET state = 'overturned', final_at = now() WHERE id = 'case-1'`);
    expect((await last()).at(-1)).toEqual(["ct-1", "case_overturned", 55, 410]);
    expect(await store.contestLearners(A, new Date("2026-12-01T00:00:00Z"))).toEqual(["l-10"]);
    expect(await store.contestLearners(B, new Date("2026-12-01T00:00:00Z"))).toEqual([]);
  });
});

describe("a learner's own", () => {
  it("goes with the account, history too, and is in the download without the answers of questions still open", async () => {
    await sit("l-11", 0, true);
    await sit("l-11", 10, false, { kind: "recheck" });
    await store.appeal(A, "l-11", 2, "The page froze before I could answer it.", at(20));
    await store.setCompanies(A, "l-11", true, at(20));
    expect([await store.companies(A, "l-11"), await store.companies(A, "l-1")]).toEqual([true, false]);
    const open = await store.begin(A, "l-11", draft("p-2"), at(30));
    await store.made(A, open.id, [{ kind: "output", answer: ["SECRET"] }], at(30));
    const read = () => learnScoped(sql, practiceStaff(A), (tx) => LEARN_PROOF_DATA.read(tx, A, "l-11"));
    const kept = await read();
    expect(kept).toMatchObject({ history: [{ change: 9 }, { change: -9 }], appeals: [{ seq: 2 }], settings: { companies: true } });
    expect(JSON.stringify(kept)).not.toContain("SECRET");
    await learnScoped(sql, practiceStaff(A), (tx) => LEARN_PROOF_DATA.erase(tx, A, "l-11"));
    expect(await read()).toBeNull();
    expect(await store.history(A, "l-9")).toHaveLength(3); // Nobody else's.
  });

  it("the signs of a second look are worked out, and change nothing", async () => {
    expect(await store.signals(A, "l-1", "s-2")).toEqual({ minutes: null, same: false });
  });
});
