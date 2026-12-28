import { copyFile, mkdtemp, readdir, readFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { PGlite } from "@electric-sql/pglite";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { MIGRATIONS_DIR, migrate, pendingMigrations } from "./migrate.js";
import { pgliteExecutor, type SqlExecutor, type TransactionSettings } from "./sql.js";

/**
 * Migration 0081: the live visuals of published problems and lessons, staff only (plan P12; F2-dryrun.md §3.5,
 * F2-A1; lane 1F of docs/learn/launch/STAGING-FINISH.md).
 */

const FILE = "0081_content_visuals.sql";

let db: PGlite;
let sql: SqlExecutor;

beforeEach(async () => {
  db = new PGlite();
  sql = pgliteExecutor(db);
});

afterEach(async () => {
  await db.close();
});

/** Every migration but 0081 (and 0121, which alters its table) applied, as on staging, which has 0079, 0088 and 0089 already. */
async function withoutIt(): Promise<string> {
  const all = (await readdir(MIGRATIONS_DIR)).filter((f) => f.endsWith(".sql")).sort();
  const dir = await mkdtemp(join(tmpdir(), "parikshaa-0081-"));
  for (const f of all.filter((f) => f !== FILE && !f.startsWith("0121"))) await copyFile(join(MIGRATIONS_DIR, f), join(dir, f));
  await migrate(sql, dir);
  return dir;
}

/** A live site: two organisations, published and hidden problems, a lesson. */
const seed = () =>
  sql.exec(`
    INSERT INTO organisations (id, name) VALUES ('org-a', 'A'), ('org-b', 'B');
    INSERT INTO practice_problems (org_id, id, slug, title, question, difficulty, editorial, published) VALUES
      ('org-a', 'p-1', 'two-pointers', 'Two pointers', '{"kind": "code"}', 'easy', 'Walk it: [[visual:walk]]', true),
      ('org-a', 'p-hidden', 'not-yet', 'Not yet', '{"kind": "code"}', 'easy', '', false),
      ('org-b', 'p-1', 'their-problem', 'Theirs', '{"kind": "code"}', 'easy', '[[visual:walk]]', true);
    INSERT INTO prep_lessons (org_id, id, slug, title, body) VALUES ('org-a', 'l-1', 'call-stack', 'The call stack', '[[visual:fib-stack]]');
  `);

const scope = (org: string, actor: string, learner = ""): TransactionSettings => ({ "parikshaa.org_id": org, "parikshaa.actor": actor, "parikshaa.attempt_id": "", "parikshaa.learner_id": learner });

const filenodes = async () =>
  Object.fromEntries(
    await Promise.all(["practice_problems", "prep_lessons"].map(async (t) => [t, (await sql.query<{ n: number }>(`SELECT pg_relation_filenode($1) AS n`, [t]))[0]!.n] as const)),
  );

describe("migration 0081_content_visuals", () => {
  it("applies after 0079, 0088 and 0089, as staging takes it: a new empty table, and the live problems and lessons as they were", async () => {
    const dir = await withoutIt();
    const done = (await sql.query<{ name: string }>(`SELECT name FROM schema_migrations`)).map((r) => r.name);
    expect(done).toEqual(expect.arrayContaining(["0079_text_languages.sql", "0088_content_import.sql", "0089_content_deferrals.sql"]));
    expect(done).not.toContain(FILE);
    await seed();
    const before = await filenodes();
    const live = `SELECT org_id, id, editorial, published FROM practice_problems ORDER BY org_id, id`;
    const problems = await sql.query(live);

    await copyFile(join(MIGRATIONS_DIR, FILE), join(dir, FILE));
    expect(await pendingMigrations(sql, dir)).toEqual([FILE]);
    expect((await migrate(sql, dir)).applied).toEqual([FILE]);

    // 0 rows: publishing writes them (plan P20a / lane 3A), from content_items.built.
    expect(await sql.query(`SELECT count(*)::int AS n FROM content_visuals`)).toEqual([{ n: 0 }]);
    // The tables it refers to are neither written again nor changed.
    expect(await filenodes()).toEqual(before);
    expect(await sql.query(live)).toEqual(problems);
    // Its lock timeout was its own (SET LOCAL): the session after it waits for locks as before.
    expect((await sql.query<{ lock_timeout: string }>(`SHOW lock_timeout`))[0]!.lock_timeout).toBe("0");
    // The owner's column and key find a row by an index (the two UNIQUEs), as the publish and the learner routes look.
    const indexes = await sql.query<{ indexdef: string }>(`SELECT indexdef FROM pg_indexes WHERE tablename = 'content_visuals' ORDER BY indexname`);
    expect(indexes.map((i) => i.indexdef.replace(/^.* USING btree /, "")).sort()).toEqual(["(org_id, id)", "(org_id, lesson_id, visual_key)", "(org_id, problem_id, visual_key)"]);
  });

  it("waits at most 5 s for any lock, before it creates anything", async () => {
    const text = await readFile(join(MIGRATIONS_DIR, FILE), "utf8");
    const at = (s: string) => {
      const i = text.indexOf(s);
      expect(i, s).toBeGreaterThanOrEqual(0);
      return i;
    };
    expect(at("SET LOCAL lock_timeout = '5s';")).toBeLessThan(at("CREATE TABLE content_visuals"));
  });

  it("is staff only: row-level security with the tenant and staff policies, no learner policy, and only the app role granted", async () => {
    // Supabase's API roles, as a project has them before our first migration (migrate.test.ts).
    await sql.exec(`
      CREATE ROLE anon NOLOGIN;
      CREATE ROLE authenticated NOLOGIN;
      CREATE ROLE service_role NOLOGIN BYPASSRLS;
      ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT ALL ON TABLES TO anon, authenticated, service_role;
    `);
    await migrate(sql);

    expect(await sql.query(`SELECT relrowsecurity FROM pg_class WHERE relname = 'content_visuals'`)).toEqual([{ relrowsecurity: true }]);
    expect(await sql.query(`SELECT policyname, permissive, cmd, roles::text AS roles FROM pg_policies WHERE tablename = 'content_visuals' ORDER BY policyname`)).toEqual([
      { policyname: "content_visuals_staff", permissive: "PERMISSIVE", cmd: "ALL", roles: "{public}" },
      { policyname: "tenant_isolation", permissive: "RESTRICTIVE", cmd: "ALL", roles: "{public}" },
    ]);
    const grants = await sql.query<{ grantee: string; privilege_type: string }>(
      `SELECT grantee, privilege_type FROM information_schema.role_table_grants
        WHERE table_name = 'content_visuals' AND grantee <> (SELECT tableowner FROM pg_tables WHERE tablename = 'content_visuals')
        ORDER BY grantee, privilege_type`,
    );
    expect(grants).toEqual(["DELETE", "INSERT", "SELECT", "UPDATE"].map((privilege_type) => ({ grantee: "parikshaa_app", privilege_type })));
  });

  it("lets a learner read none of it, a published problem's included; each organisation's staff read their own", async () => {
    await migrate(sql);
    await seed();
    const row = (org: string, id: string, owner: string, key: string, lock: string) =>
      sql.query(
        `INSERT INTO content_visuals (org_id, id, ${owner === "lesson" ? "lesson_id" : "problem_id"}, visual_key, locked_with, kind, source, alt, size, doc, hash, bytes, frames, item_slug, item_version)
         VALUES ($1, $2, $3, $4, $5, 'dry-run', 'trace', '{"en": "The walk, one step at a time"}', '{"w": 640, "h": 360}', '{"frames": []}', $6, 14, 5, 'two-pointers', 1)`,
        [org, id, owner === "lesson" ? "l-1" : "p-1", key, lock, "a".repeat(64)],
      );
    await row("org-a", "v-1", "problem", "walk", "editorial");
    await row("org-a", "v-2", "lesson", "fib-stack", "lesson");
    await row("org-b", "v-3", "problem", "walk", "editorial");
    await sql.exec(`SET ROLE parikshaa_app`);
    const as = (settings: TransactionSettings | undefined, text: string) => sql.transaction((tx) => tx.query(text), settings);
    const visuals = `SELECT org_id, id FROM content_visuals ORDER BY org_id, id`;

    // A learner, signed in or not, reads the published problem and lesson, and none of their visuals.
    for (const learner of [scope("org-a", "learner"), scope("org-a", "learner", "learner-1")]) {
      expect(await as(learner, `SELECT id FROM practice_problems ORDER BY id`)).toEqual([{ id: "p-1" }]);
      expect(await as(learner, `SELECT id FROM prep_lessons`)).toEqual([{ id: "l-1" }]);
      expect(await as(learner, visuals)).toEqual([]);
      expect(await as(learner, `DELETE FROM content_visuals RETURNING id`)).toEqual([]);
    }
    // No scope at all, or another actor: none.
    expect(await as(undefined, visuals)).toEqual([]);
    expect(await as(scope("org-a", "applicant"), visuals)).toEqual([]);
    // Staff read their own organisation's only.
    expect(await as(scope("org-a", "staff"), visuals)).toEqual([
      { org_id: "org-a", id: "v-1" },
      { org_id: "org-a", id: "v-2" },
    ]);
    expect(await as(scope("org-b", "staff"), visuals)).toEqual([{ org_id: "org-b", id: "v-3" }]);
    // And write their own only.
    await expect(
      as(
        scope("org-b", "staff"),
        `INSERT INTO content_visuals (org_id, id, problem_id, visual_key, locked_with, kind, source, alt, size, doc, hash, bytes, frames, item_slug, item_version)
         VALUES ('org-a', 'v-9', 'p-1', 'other', 'editorial', 'dry-run', 'trace', '{"en": "x"}', '{"w": 1, "h": 1}', '{}', '${"b".repeat(64)}', 2, 1, 'two-pointers', 1)`,
      ),
    ).rejects.toThrow(/row-level security/);
  });
});
