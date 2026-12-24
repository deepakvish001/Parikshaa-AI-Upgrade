import { PGlite } from "@electric-sql/pglite";
import type { OrgId } from "@parikshaa/core";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { EXPORT_TABLES } from "./learn-export-store.js";
import { learnerDataParts } from "./learner-data.js";
import { migrate } from "./migrate.js";
import { pgliteExecutor, type SqlExecutor } from "./sql.js";

/** Every lane together: no Learn table may name a learner without a part that erases it and one that reads it for their download. */

let db: PGlite;
let sql: SqlExecutor;
const A = "org-a" as OrgId;

/** Tables no part reads for the download, and why. */
const NOT_READ: Readonly<Record<string, string>> = {
  learn_whats_new_seen: "which windows were shown: the site's own bookkeeping",
};

/** TP1's two (0097, 0098): `eraseLearner` deletes them itself, and the download's older list has them. */
const OLDER = ["learn_announcement_dismissals", "learn_reactions"];

beforeAll(async () => {
  db = new PGlite();
  sql = pgliteExecutor(db);
  await migrate(sql);
  await sql.exec(`INSERT INTO organisations (id, name) VALUES ('org-a', 'A')`);
}, 120_000);
afterAll(() => db.close());

/** The statements a part runs, each really run, for a learner with no rows. */
async function statements(run: (tx: SqlExecutor) => Promise<unknown>): Promise<string> {
  const seen: string[] = [];
  await sql.transaction(
    async (tx) => {
      const watched: SqlExecutor = Object.create(tx, {
        query: { value: (text: string, params?: readonly unknown[]) => (seen.push(text), tx.query(text, params as never)) },
      }) as SqlExecutor;
      await run(watched);
    },
    { "parikshaa.org_id": "org-a", "parikshaa.actor": "staff", "parikshaa.attempt_id": "", "parikshaa.learner_id": "" },
  );
  return seen.join("\n");
}

describe("a learner's data over every lane", () => {
  it("is erased from, and read for the download from, every learn_ table that names a learner", async () => {
    const tables = (
      await sql.query<{ table_name: string }>(
        `SELECT DISTINCT c.table_name FROM information_schema.columns c JOIN pg_tables t ON t.tablename = c.table_name AND t.schemaname = 'public'
          WHERE c.table_schema = 'public' AND c.column_name ~ '(^|_)learner_id$' AND c.table_name LIKE 'learn\\_%' ORDER BY 1`,
      )
    )
      .map((t) => t.table_name)
      .filter((t) => !OLDER.includes(t));
    expect(OLDER.filter((t) => !EXPORT_TABLES.some((e) => e.table === t))).toEqual([]);
    expect(tables.length).toBeGreaterThan(10);
    const erased = await statements(async (tx) => {
      for (const part of learnerDataParts()) await part.erase(tx, A, "l-none");
    });
    const read = await statements(async (tx) => {
      for (const part of learnerDataParts()) await part.read(tx, A, "l-none");
    });
    const named = (text: string, table: string) => new RegExp(`\\b${table}\\b`).test(text);
    // A table whose rows go with the row they hang from (ON DELETE CASCADE) is deleted with it.
    const cascades = await sql.query<{ child: string; parent: string }>(`SELECT conrelid::regclass::text AS child, confrelid::regclass::text AS parent FROM pg_constraint WHERE contype = 'f' AND confdeltype = 'c'`);
    const goes = (t: string): boolean => new RegExp(`(DELETE FROM|UPDATE) ${t}\\b`).test(erased) || cascades.some((c) => c.child === t && new RegExp(`DELETE FROM ${c.parent}\\b`).test(erased));
    expect(tables.filter((t) => !goes(t))).toEqual([]);
    expect(tables.filter((t) => !named(read, t) && !(t in NOT_READ))).toEqual([]);
    expect(new Set(learnerDataParts().map((p) => p.key)).size).toBe(learnerDataParts().length);
  });
});
