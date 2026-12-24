import { copyFile, mkdtemp, readdir } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { PGlite } from "@electric-sql/pglite";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import type { OrgId } from "@parikshaa/core";
import { MIGRATIONS_DIR, migrate } from "./migrate.js";
import { practiceLearner } from "./practice-store.js";
import { PrepStore } from "./prep-store.js";
import { pgliteExecutor, type SqlExecutor, type TransactionSettings } from "./sql.js";

/**
 * Migration 0115 (row 147, lane C) over a database with papers handed in and sprint quizzes taken: their questions
 * count as shown, once each, and one of a paper still open does not. Then who may read and write the rows.
 */
const ORG = "org-a" as OrgId;
let db: PGlite;
let sql: SqlExecutor;
const as = (actor: string, learner = "", org: string = ORG): TransactionSettings => ({ "parikshaa.org_id": org, "parikshaa.actor": actor, "parikshaa.attempt_id": "", "parikshaa.learner_id": learner });
const run = <T extends object>(q: string, s: TransactionSettings, params: unknown[] = []) => sql.transaction((tx) => tx.query<T>(q, params), s);
const ALL = `SELECT learner_id || ' ' || problem_id AS row, shown_at FROM learn_answers_shown ORDER BY 1`;

beforeAll(async () => {
  db = new PGlite();
  sql = pgliteExecutor(db);
  const dir = await mkdtemp(join(tmpdir(), "parikshaa-0115-"));
  for (const f of (await readdir(MIGRATIONS_DIR)).filter((name) => name.endsWith(".sql") && name < "0115").sort()) await copyFile(join(MIGRATIONS_DIR, f), join(dir, f));
  await migrate(sql, dir);
  await sql.exec(`
    INSERT INTO organisations (id, name) VALUES ('org-a', 'A'), ('org-b', 'B');
    INSERT INTO learners (org_id, id, email, name, password_hash) VALUES ('org-a', 'l-1', 'one@example.com', 'One', 'x'), ('org-a', 'l-2', 'two@example.com', 'Two', 'x');
    INSERT INTO practice_problems (org_id, id, slug, title, question, difficulty)
      SELECT 'org-a', 'p-' || n, 'p-' || n, 'P', '{"kind": "mcq"}', 'easy' FROM generate_series(1, 5) n;
    INSERT INTO learn_sets (org_id, id, kind, after_lesson, title, updated_by) VALUES ('org-a', 's-1', 'module_quiz', 'queues', 'Quiz', 'Ravi');
    INSERT INTO learn_set_attempts (org_id, id, set_id, learner_id, paper, started_at, submitted_at, score, max_score, marked) VALUES
      ('org-a', 'a-1', 's-1', 'l-1', '[{"problemId": "p-1", "marks": 1, "negative": 0}, {"problemId": "p-2", "marks": 1, "negative": 0}]', '2026-12-01T10:00:00Z', '2026-12-01T10:10:00Z', 0, 2, '[]'),
      ('org-a', 'a-2', 's-1', 'l-1', '[{"problemId": "p-1", "marks": 1, "negative": 0}, {"problemId": "p-gone", "marks": 1, "negative": 0}]', '2026-12-02T10:00:00Z', '2026-12-02T10:10:00Z', 0, 2, '[]'),
      ('org-a', 'a-3', 's-1', 'l-2', '[{"problemId": "p-3", "marks": 1, "negative": 0}]', '2026-12-02T10:00:00Z', NULL, NULL, NULL, NULL);
    INSERT INTO prep_plans (org_id, id, learner_id, mode, name, level, starts_on, deadline, daily_minutes) VALUES ('org-a', 'plan', 'l-2', 'sprints', 'Plan', 'beginner', '2026-12-01', '2027-01-30', 60);
    INSERT INTO prep_sprint_quizzes (org_id, id, learner_id, plan_id, sprint, score, total, results) VALUES ('org-a', 'q-1', 'l-2', 'plan', 1, 1, 2, '{"p-4": true, "p-5": false}');
  `);
  await migrate(sql);
  await db.exec("SET ROLE parikshaa_app");
}, 60_000);
afterAll(() => db.close());

describe("migration 0115: which questions a learner was told the answer of", () => {
  it("starts from the papers handed in and the sprint quizzes taken, each question once", async () => {
    const rows = await run<{ row: string; shown_at: Date }>(ALL, as("staff"));
    expect(rows.map((r) => r.row)).toEqual(["l-1 p-1", "l-1 p-2", "l-2 p-4", "l-2 p-5"]);
    expect(new Date(rows[0]!.shown_at).toISOString()).toBe("2026-12-01T10:10:00.000Z");
  });

  it("is the learner's own to read and add to, and nobody's to take back", async () => {
    expect((await run<{ row: string }>(ALL, as("learner", "l-1"))).map((r) => r.row)).toEqual(["l-1 p-1", "l-1 p-2"]);
    expect(await run(ALL, as("learner"))).toEqual([]);
    expect(await run(ALL, as("staff", "", "org-b"))).toEqual([]);
    expect(await run(`DELETE FROM learn_answers_shown RETURNING problem_id`, as("learner", "l-1"))).toEqual([]);
    await expect(run(`INSERT INTO learn_answers_shown (org_id, learner_id, problem_id) VALUES ('org-a', 'l-2', 'p-1')`, as("learner", "l-1"))).rejects.toThrow(/row-level security/);
  });

  it("is kept once a question, and known for one learner's one question", async () => {
    const store = new PrepStore(sql);
    const at = new Date("2026-12-24T10:00:00Z");
    const [one, two] = [practiceLearner(ORG, "l-1"), practiceLearner(ORG, "l-2")];
    await Promise.all([store.answersShown(one, ["p-3", "p-1", "p-3"], at), store.answersShown(one, ["p-1", "p-3"], at), store.answersShown(two, [], at)]);
    expect((await run<{ row: string }>(ALL, as("learner", "l-1"))).map((r) => r.row)).toEqual(["l-1 p-1", "l-1 p-2", "l-1 p-3"]);
    expect([(await store.tries(ORG, "l-1", "p-3")).shown, (await store.tries(ORG, "l-2", "p-3")).shown, (await store.tries(ORG, "l-1", "p-4")).shown]).toEqual([true, false, false]);
  });
});
