import { copyFile, mkdtemp, readdir } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { PGlite } from "@electric-sql/pglite";
import { afterAll, beforeAll, expect, it } from "vitest";
import { MIGRATIONS_DIR, migrate } from "./migrate.js";
import { pgliteExecutor, type SqlExecutor } from "./sql.js";

/** Migration 0147 over applicants marked before it: only a person's marks count, and what the AI wished to ask is no sign. */
let db: PGlite;
let sql: SqlExecutor;
const CONCERN = { code: "ai_interview_concern", severity: "warn", source: "ai", detail: "Did not say why" };
const PASTE = { code: "ai_paste", severity: "warn", source: "pattern", detail: "Pasted" };

beforeAll(async () => {
  db = new PGlite();
  sql = pgliteExecutor(db);
  const dir = await mkdtemp(join(tmpdir(), "parikshaa-0147-"));
  for (const f of (await readdir(MIGRATIONS_DIR)).filter((name) => name.endsWith(".sql") && name < "0147").sort()) await copyFile(join(MIGRATIONS_DIR, f), join(dir, f));
  await migrate(sql, dir);
  await sql.exec(`SET session_replication_role = replica`);
  const result = (id: string, score: number, detail: object) =>
    sql.query(`INSERT INTO hire_round_results (org_id, application_id, round_id, status, score, detail) VALUES ('o', $1, 'r', 'done', $2, $3)`, [id, score, JSON.stringify(detail)]);
  await result("ai", 70, { rating: 3.5, ratedBy: "ai" });
  await result("person", 80, { rating: 4, ratedBy: "person" });
  await result("test", 60, { graded: true });
  const signs = (id: string, level: string, reasons: object[]) =>
    sql.query(`INSERT INTO hire_integrity (org_id, application_id, computed_at, level, score, reasons, coverage) VALUES ('o', $1, now(), $2, 80, $3, '{"ai_interview":"flagged","typing":"passed"}')`, [id, level, JSON.stringify(reasons)]);
  await signs("only", "review", [CONCERN]);
  await signs("more", "review", [CONCERN, PASTE]);
  await signs("said", "high", [{ ...CONCERN, confirmedBy: "Nisha" }]);
  await signs("none", "review", [PASTE]);
  await sql.exec(`SET session_replication_role = DEFAULT`);
  await migrate(sql);
}, 90_000);
afterAll(() => db.close());

it("takes the AI's own marks out of the score, and leaves a person's and a test's", async () => {
  expect(await sql.query(`SELECT application_id, score::float8 AS score, detail->>'rating' AS rating FROM hire_round_results ORDER BY application_id`)).toEqual([
    { application_id: "ai", score: null, rating: "3.5" },
    { application_id: "person", score: 80, rating: "4" },
    { application_id: "test", score: 60, rating: null },
  ]);
});

it("drops a concern nobody confirmed, and has whoever has no sign left checked afresh", async () => {
  const rows = await sql.query<{ id: string; level: string; score: number | null; reasons: { code: string }[]; checked: boolean }>(
    `SELECT application_id AS id, level, score::float8 AS score, reasons, coverage ? 'ai_interview' AS checked FROM hire_integrity ORDER BY application_id`,
  );
  expect(rows.map((r) => [r.id, r.level, r.score, r.reasons.map((x) => x.code), r.checked])).toEqual([
    ["more", "review", 80, ["ai_paste"], false],
    ["none", "review", 80, ["ai_paste"], true],
    ["only", "not_checked", null, [], false],
    ["said", "high", 80, ["ai_interview_concern"], false],
  ]);
});
