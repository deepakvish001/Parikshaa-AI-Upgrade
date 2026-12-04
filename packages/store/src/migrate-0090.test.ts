import { copyFile, mkdtemp, readdir, readFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { PGlite } from "@electric-sql/pglite";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { MIGRATIONS_DIR, migrate, pendingMigrations } from "./migrate.js";
import { pgliteExecutor, type SqlExecutor, type TransactionSettings } from "./sql.js";

/**
 * Migration 0090: a published problem's and lesson's search fields (`seo`, tracker 142w; CONTENT-FORMAT §2j; lane 2A
 * of docs/learn/launch/STAGING-FINISH.md).
 */

const FILE = "0090_content_seo.sql";

let db: PGlite;
let sql: SqlExecutor;

beforeEach(async () => {
  db = new PGlite();
  sql = pgliteExecutor(db);
});

afterEach(async () => {
  await db.close();
});

/** Every migration but 0090 applied, as on staging, which has 0079, 0081, 0088 and 0089 already. */
async function withoutIt(): Promise<string> {
  const all = (await readdir(MIGRATIONS_DIR)).filter((f) => f.endsWith(".sql")).sort();
  const dir = await mkdtemp(join(tmpdir(), "parikshaa-0090-"));
  for (const f of all.filter((f) => f !== FILE)) await copyFile(join(MIGRATIONS_DIR, f), join(dir, f));
  await migrate(sql, dir);
  return dir;
}

const seed = () =>
  sql.exec(`
    INSERT INTO organisations (id, name) VALUES ('org-a', 'A'), ('org-b', 'B');
    INSERT INTO practice_problems (org_id, id, slug, title, question, difficulty, editorial, published) VALUES
      ('org-a', 'p-1', 'two-pointers', 'Two pointers', '{"kind": "code"}', 'easy', 'Walk it.', true),
      ('org-a', 'p-hidden', 'not-yet', 'Not yet', '{"kind": "code"}', 'easy', '', false),
      ('org-b', 'p-1', 'their-problem', 'Theirs', '{"kind": "code"}', 'easy', '', true);
    INSERT INTO prep_lessons (org_id, id, slug, title, body) VALUES ('org-a', 'l-1', 'call-stack', 'The call stack', 'Body.');
  `);

const SEO = {
  title: "Two pointers: walk a sorted array from both ends",
  description: "Learn the two pointers pattern on a sorted array: move the left or the right end by what the sum says, and solve pair problems in one pass in C++ and Java.",
  keywords: ["two pointers", "sorted array", "pair sum", "c++ two pointers"],
};

const scope = (org: string, actor: string, learner = ""): TransactionSettings => ({ "parikshaa.org_id": org, "parikshaa.actor": actor, "parikshaa.attempt_id": "", "parikshaa.learner_id": learner });

const filenodes = async () =>
  Object.fromEntries(
    await Promise.all(["practice_problems", "prep_lessons"].map(async (t) => [t, (await sql.query<{ n: number }>(`SELECT pg_relation_filenode($1) AS n`, [t]))[0]!.n] as const)),
  );

describe("migration 0090_content_seo", () => {
  it("applies after 0089, as staging takes it: a NULL seo on every problem and lesson, no table written again, nothing else changed", async () => {
    const dir = await withoutIt();
    await seed();
    const before = await filenodes();
    const problems = await sql.query(`SELECT * FROM practice_problems ORDER BY org_id, id`);
    const lessons = await sql.query(`SELECT * FROM prep_lessons ORDER BY org_id, id`);

    await copyFile(join(MIGRATIONS_DIR, FILE), join(dir, FILE));
    expect(await pendingMigrations(sql, dir)).toEqual([FILE]);
    expect((await migrate(sql, dir)).applied).toEqual([FILE]);

    expect(await filenodes()).toEqual(before);
    expect(await sql.query(`SELECT * FROM practice_problems ORDER BY org_id, id`)).toEqual(problems.map((p) => ({ ...(p as object), seo: null })));
    expect(await sql.query(`SELECT * FROM prep_lessons ORDER BY org_id, id`)).toEqual(lessons.map((l) => ({ ...(l as object), seo: null })));
    // Its lock timeout was its own (SET LOCAL): the session after it waits for locks as before.
    expect((await sql.query<{ lock_timeout: string }>(`SHOW lock_timeout`))[0]!.lock_timeout).toBe("0");
  });

  it("waits at most 5 s for any lock, and takes both tables in one statement, before it changes them", async () => {
    const text = await readFile(join(MIGRATIONS_DIR, FILE), "utf8");
    const at = (s: string) => {
      const i = text.indexOf(s);
      expect(i, s).toBeGreaterThanOrEqual(0);
      return i;
    };
    expect(at("SET LOCAL lock_timeout = '5s';")).toBeLessThan(at("LOCK TABLE practice_problems, prep_lessons IN ACCESS EXCLUSIVE MODE;"));
    expect(at("LOCK TABLE practice_problems, prep_lessons")).toBeLessThan(at("ALTER TABLE practice_problems"));
  });

  it("holds the shape the store writes: an object of title, description and keywords, at most 4 KB, or NULL", async () => {
    await migrate(sql);
    await seed();
    const set = (table: string, value: unknown) => sql.query(`UPDATE ${table} SET seo = $1::jsonb WHERE org_id = 'org-a' AND id = $2`, [value === null ? null : JSON.stringify(value), table === "prep_lessons" ? "l-1" : "p-1"]);
    for (const table of ["practice_problems", "prep_lessons"]) {
      await set(table, SEO);
      await set(table, null);
      await expect(set(table, { ...SEO, canonical: "https://example.com" }), table).rejects.toThrow(/seo_ok/);
      await expect(set(table, ["two pointers"]), table).rejects.toThrow(/seo_ok/);
      await expect(set(table, "Two pointers"), table).rejects.toThrow(/seo_ok/);
      await expect(set(table, { ...SEO, description: "x".repeat(5000) }), table).rejects.toThrow(/seo_ok/);
    }
  });

  it("lets a learner read a published problem's and lesson's seo, of their own site only, and write none", async () => {
    await migrate(sql);
    await seed();
    await sql.query(`UPDATE practice_problems SET seo = $1::jsonb WHERE org_id = 'org-a' AND id IN ('p-1', 'p-hidden')`, [JSON.stringify(SEO)]);
    await sql.query(`UPDATE prep_lessons SET seo = $1::jsonb`, [JSON.stringify(SEO)]);
    await sql.exec(`SET ROLE parikshaa_app`);
    const as = (settings: TransactionSettings, text: string) => sql.transaction((tx) => tx.query(text), settings);
    for (const learner of [scope("org-a", "learner"), scope("org-a", "learner", "learner-1")]) {
      expect(await as(learner, `SELECT id, seo FROM practice_problems ORDER BY id`)).toEqual([{ id: "p-1", seo: SEO }]);
      expect(await as(learner, `SELECT id, seo FROM prep_lessons`)).toEqual([{ id: "l-1", seo: SEO }]);
      expect(await as(learner, `UPDATE practice_problems SET seo = NULL RETURNING id`)).toEqual([]);
    }
    expect(await as(scope("org-b", "learner"), `SELECT id, seo FROM practice_problems`)).toEqual([{ id: "p-1", seo: null }]);
  });
});
