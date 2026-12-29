import { copyFile, mkdtemp, readdir } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { PGlite } from "@electric-sql/pglite";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { orgId } from "@parikshaa/core";
import { staffScope } from "./ledger-store.js";
import { MIGRATIONS_DIR, migrate } from "./migrate.js";
import { QuestionBank } from "./question-bank.js";
import { pgliteExecutor, type SqlExecutor } from "./sql.js";

/** Migration 0139 over a bank and exams there already: where each question came from, and how often it was used. */
let db: PGlite;
let sql: SqlExecutor;

beforeAll(async () => {
  db = new PGlite();
  sql = pgliteExecutor(db);
  const dir = await mkdtemp(join(tmpdir(), "parikshaa-0139-"));
  for (const f of (await readdir(MIGRATIONS_DIR)).filter((name) => name.endsWith(".sql") && name < "0139").sort()) await copyFile(join(MIGRATIONS_DIR, f), join(dir, f));
  await migrate(sql, dir);
  const q = (id: string) => ({ id, kind: "mcq", stem: id, maxScore: 1, rubric: [], options: ["a", "b"], correctIndex: 0 });
  await sql.exec(`
    INSERT INTO organisations (id, name) VALUES ('org-a', 'A'), ('org-b', 'B');
    INSERT INTO bank_questions (org_id, id, question, tags) VALUES
      ('org-a', 'q1', '${JSON.stringify(q("q1"))}', '{}'), ('org-a', 'q2', '${JSON.stringify(q("q2"))}', '{os,library:cs-1}'),
      ('org-a', 'q3', '${JSON.stringify(q("q3"))}', '{starter,dsa}'), ('org-b', 'q1', '${JSON.stringify(q("q1"))}', '{}');
    INSERT INTO exams (org_id, id, title, definition, created_at) VALUES
      ('org-a', 'e1', 'One', '${JSON.stringify({ questions: [q("q1"), q("other")], sections: [{ id: "s", pick: 1, pool: [q("q2"), q("q3")] }] })}', '2026-10-01T00:00:00Z'),
      ('org-a', 'e2', 'Two', '${JSON.stringify({ questions: [q("q1")] })}', '2026-11-01T00:00:00Z');
    INSERT INTO attempts (org_id, id, exam_id, candidate_id) VALUES ('org-a', 'a1', 'e1', 'c1'), ('org-a', 'a2', 'e1', 'c2');
  `);
  for (const [attempt, ids] of [["a1", ["q1", "other", "q2"]], ["a2", ["q1", "other", "q3"]]] as const) {
    await sql.query(
      `INSERT INTO exam_ledger (org_id, attempt_id, seq, ts, event_type, event, preimage, prev_hash, hash) VALUES ('org-a', $1, 0, $2, 'attempt_started', $3, 'x', $4, $5)`,
      [attempt, Date.parse("2026-12-01T10:00:00Z"), JSON.stringify({ type: "attempt_started", questionIds: ids }), "0".repeat(64), (attempt === "a1" ? "1" : "2").repeat(64)],
    );
  }
  await migrate(sql);
  await db.exec("SET ROLE parikshaa_app");
}, 90_000);
afterAll(() => db.close());

describe("migration 0139", () => {
  it("says where the bank's questions came from, and counts the exams and people of before", async () => {
    const bank = new QuestionBank(sql);
    const of = async (org: string) => (await bank.every(staffScope(orgId(org)))).map((e) => [e.id, e.source, e.uses, e.seen, e.lastUsedAt]).sort();
    expect(await of("org-a")).toEqual([
      ["q1", "manual", 2, 2, "2026-12-01T10:00:00.000Z"],
      ["q2", "library", 1, 1, "2026-12-01T10:00:00.000Z"],
      ["q3", "starter", 1, 1, "2026-12-01T10:00:00.000Z"],
    ]);
    expect(await of("org-b")).toEqual([["q1", "manual", 0, 0, null]]);
  });

  it("lets nothing the AI wrote into the bank without a person's name", async () => {
    await expect(
      sql.transaction((tx) => tx.query(`INSERT INTO bank_questions (org_id, id, question, source) VALUES ('org-a', 'x', '{}', 'ai')`), { "parikshaa.org_id": "org-a", "parikshaa.actor": "staff" }),
    ).rejects.toThrow(/bank_questions_ai_approved/);
  });
});
