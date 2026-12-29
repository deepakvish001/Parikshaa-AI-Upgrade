import { readFile } from "node:fs/promises";
import { PGlite } from "@electric-sql/pglite";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { TEST_LEVEL_POLICIES, attemptId, candidateId, examId, orgId, type Exam } from "@parikshaa/core";
import { HireLearnStore } from "./hire-learn-store.js";
import { LedgerStore, candidateScope, staffScope } from "./ledger-store.js";
import { migrate } from "./migrate.js";
import { pgliteExecutor, type SqlExecutor } from "./sql.js";

/** What a job's round asks of an attempt (0133), and which applications a Learn record is shown with (0134): who may read and write each. */

const A = orgId("org-a");
const T = "2026-12-20T06:00:00Z";
let db: PGlite;
let sql: SqlExecutor;
const as = (settings: Record<string, string>, query: string) => sql.transaction((tx) => tx.query(query), { "parikshaa.org_id": "", "parikshaa.attempt_id": "", "parikshaa.candidate_id": "", ...settings });
const staff = (org: string) => ({ "parikshaa.org_id": org, "parikshaa.actor": "staff" });
const applicant = (id: string) => ({ "parikshaa.actor": "applicant", "parikshaa.candidate_id": id });

beforeEach(async () => {
  db = new PGlite();
  sql = pgliteExecutor(db);
  await migrate(sql);
  await db.exec(`INSERT INTO organisations (id, name) VALUES ('org-a', 'A'), ('org-b', 'B')`);
});
afterEach(() => db.close());

describe("what a round asks of an attempt", () => {
  const exam = { id: examId("x"), title: "X", questions: [], policy: { durationMs: 1, allowRevision: true, vivaTriggerRatio: 0.5 } } as unknown as Exam;
  const [one, two] = [attemptId("one"), attemptId("two")];

  it("is laid over the exam for that attempt alone, told to its own page, and fixed once it starts", async () => {
    await db.exec(`INSERT INTO exams (org_id, id, title, definition) VALUES ('org-a', 'x', 'X', '${JSON.stringify(exam)}'); SET ROLE parikshaa_app;`);
    const store = new LedgerStore(sql);
    for (const id of [one, two]) await store.ensureAttempt(staffScope(A), id, exam.id, candidateId("c"));
    await store.setRoundRules(staffScope(A), one, { level: "strict", aiRule: "off", aiPhotos: true });
    expect((await store.loadExamFor(candidateScope(A, one), exam.id, one))!.policy).toMatchObject({ proctoring: TEST_LEVEL_POLICIES.strict, round: { level: "strict", aiRule: "off", aiPhotos: true } });
    // Another attempt at the exam, and the exam itself, are as they were.
    expect(await store.loadExamFor(staffScope(A), exam.id, two)).toEqual(exam);
    expect(await store.loadExam(staffScope(A), exam.id)).toEqual(exam);
    // Another candidate's page is told nothing of it, and no page may write one.
    expect(await store.roundRules(candidateScope(A, two), one)).toBeNull();
    await expect(store.setRoundRules(candidateScope(A, two), two, { level: null, aiRule: "allowed", aiPhotos: false })).rejects.toThrow(/row-level security/);
    expect(await as(staff("org-b"), `SELECT * FROM hire_attempt_rules`)).toEqual([]);
    await store.append(staffScope(A), one, { type: "attempt_started", attemptId: one, examId: exam.id, candidateId: candidateId("c"), questionIds: [] });
    await store.setRoundRules(staffScope(A), one, { level: "secure", aiRule: null, aiPhotos: false });
    expect((await store.roundRules(staffScope(A), one))!.level).toBe("strict");
  });

  it("holds a level and its settings together, and no word on photos without a level", async () => {
    await db.exec(`INSERT INTO exams (org_id, id, title, definition) VALUES ('org-a', 'x', 'X', '{}'); INSERT INTO attempts (org_id, id, exam_id, candidate_id) VALUES ('org-a', 'one', 'x', 'c')`);
    for (const values of [`'strict', NULL, false`, `NULL, '{}', false`, `NULL, NULL, true`, `'extreme', '{}', false`]) {
      await expect(db.exec(`INSERT INTO hire_attempt_rules (org_id, attempt_id, level, policy, ai_photos) VALUES ('org-a', 'one', ${values})`), values).rejects.toThrow(/check constraint/);
    }
  });
});

describe("a shared Learn record", () => {
  beforeEach(async () => {
    await db.exec(`
      INSERT INTO learners (id, org_id, email, name, password_hash) VALUES ('l-1', 'org-b', 'asha@example.com', 'Asha', '!');
      INSERT INTO candidate_accounts (id, email) VALUES ('c-1', 'asha@example.com'), ('c-2', 'ravi@example.com');
      INSERT INTO hire_jobs (org_id, id, title) VALUES ('org-a', 'j', 'Engineer');
      INSERT INTO hire_applications (org_id, id, job_id, candidate_id, ref, name, email, email_hash, email_canonical_hash, source, status) VALUES ('org-a', 'app', 'j', 'c-1', 'A1', 'Asha', 's', 'e', 'e', 'link', 'active');
      SET ROLE parikshaa_app;`);
  });

  it("is the candidate's to give and take, and its company's to read, never to add", async () => {
    const store = new HireLearnStore(sql);
    await store.share("c-1", A, "app", "l-1", new Date(T));
    expect(await store.sharedWith(A, "app")).toEqual({ candidateId: "c-1", learnerId: "l-1", email: "asha@example.com" });
    expect(await store.sharedWith(orgId("org-b"), "app")).toBeNull();
    expect(await as(staff("org-b"), `SELECT * FROM candidate_learn_shares`)).toEqual([]);
    expect(await as(applicant("c-2"), `SELECT * FROM candidate_learn_shares`)).toEqual([]);
    expect(await store.stop("c-2", "app")).toBe(0);
    await expect(as(applicant("c-2"), `INSERT INTO candidate_learn_shares (candidate_id, org_id, application_id, learner_id) VALUES ('c-1', 'org-a', 'app', 'l-1')`)).rejects.toThrow(/row-level security/);
    expect(await store.stop("c-1", null)).toBe(1);
    await expect(as(staff("org-a"), `INSERT INTO candidate_learn_shares (candidate_id, org_id, application_id, learner_id) VALUES ('c-1', 'org-a', 'app', 'l-1')`)).rejects.toThrow(/row-level security/);
    expect(await store.sharedWith(A, "app")).toBeNull();
  });

  it("is nothing to its company once the application is withdrawn, or is another candidate's", async () => {
    const store = new HireLearnStore(sql);
    // A row a stranger wrote for someone else's application shows nothing.
    await store.share("c-2", A, "app", "l-1", new Date(T));
    expect(await store.sharedWith(A, "app")).toBeNull();
    await store.stop("c-2", null);
    await store.share("c-1", A, "app", "l-1", new Date(T));
    await as(staff("org-a"), `UPDATE hire_applications SET status = 'withdrawn' WHERE id = 'app'`);
    expect(await store.sharedWith(A, "app")).toBeNull();
  });
});

describe("how to reach an applicant (0138)", () => {
  it("is taken out of the tests sent before, and stays with everyone an exam invited itself", async () => {
    await db.exec(`INSERT INTO exams (org_id, id, title, definition) VALUES ('org-a', 'x', 'X', '{}');
      INSERT INTO invitations (org_id, id, exam_id, candidate_ref, name, email, phone, opens_at, closes_at, source) VALUES
        ('org-a', 'job', 'x', 'A1', 'Asha', 'asha@example.com', '98', '${T}', '2026-12-30T06:00:00Z', '{"hire": "app"}'),
        ('org-a', 'exam', 'x', 'R1', 'Ravi', 'ravi@example.com', '97', '${T}', '2026-12-30T06:00:00Z', NULL);`);
    await db.exec(await readFile(new URL("../migrations/0138_hire_test_contact.sql", import.meta.url), "utf8"));
    expect(await sql.query(`SELECT id, name, email, phone FROM invitations ORDER BY id`)).toEqual([
      { id: "exam", name: "Ravi", email: "ravi@example.com", phone: "97" },
      { id: "job", name: "Asha", email: null, phone: null },
    ]);
  });
});
