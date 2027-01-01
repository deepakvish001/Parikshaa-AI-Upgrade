import { copyFile, mkdtemp, readdir, readFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { PGlite } from "@electric-sql/pglite";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { MIGRATIONS_DIR, migrate, pendingMigrations } from "./migrate.js";
import { pgliteExecutor, type SqlExecutor, type TransactionSettings } from "./sql.js";

/**
 * Migration 0082: the picture library, the published uses, the trash, the blocklist and the two serving functions
 * (plan P11; F3-media.md §3.4 with F3-A1, A2, A7, A11; lane 2H of docs/learn/launch/STAGING-FINISH.md).
 */

const FILE = "0082_learn_media.sql";
const SHA = (n: number) => n.toString(16).padStart(64, "0");

let db: PGlite;
let sql: SqlExecutor;

beforeEach(async () => {
  db = new PGlite();
  sql = pgliteExecutor(db);
});

afterEach(async () => {
  await db.close();
});

const scope = (org: string, actor: string, learner = ""): TransactionSettings => ({ "parikshaa.org_id": org, "parikshaa.actor": actor, "parikshaa.attempt_id": "", "parikshaa.learner_id": learner });

/** Every migration but 0082 applied, as on staging, which has 0081, 0088, 0089 and 0090 already. */
async function withoutIt(): Promise<string> {
  const all = (await readdir(MIGRATIONS_DIR)).filter((f) => f.endsWith(".sql")).sort();
  const dir = await mkdtemp(join(tmpdir(), "parikshaa-0082-"));
  // 0168 writes one of its functions again, so it comes after it wherever they are applied.
  for (const f of all.filter((f) => f !== FILE && f !== "0168_content_takedowns.sql")) await copyFile(join(MIGRATIONS_DIR, f), join(dir, f));
  await migrate(sql, dir);
  return dir;
}

/** A live site: a public problem, a lesson whose quiz problem is p-quiz, an unpublished problem, another organisation. */
const seed = () =>
  sql.exec(`
    INSERT INTO organisations (id, name) VALUES ('org-a', 'A'), ('org-b', 'B');
    INSERT INTO practice_problems (org_id, id, slug, title, question, difficulty, published) VALUES
      ('org-a', 'p-1', 'grid-walk', 'Grid walk', '{"kind": "code"}', 'easy', true),
      ('org-a', 'p-quiz', 'call-stack-q1', 'Quiz', '{"kind": "mcq"}', 'easy', true),
      ('org-a', 'p-draft', 'not-yet', 'Not yet', '{"kind": "code"}', 'easy', false),
      ('org-b', 'p-1', 'their-grid', 'Theirs', '{"kind": "code"}', 'easy', true);
    INSERT INTO prep_lessons (org_id, id, slug, title, body) VALUES ('org-a', 'l-1', 'call-stack', 'The call stack', '[[img:frames]]');
    INSERT INTO content_uploads (org_id, id, bundle_id, bundle_version, title, file_name, bytes, created_by_id, created_by_name)
      VALUES ('org-a', 'u-1', 's1', 1, 'S1', 's1.zip', 10, 'staff-1', 'Asha');
    INSERT INTO content_items (org_id, namespace, slug, type, title, version, hash, item, upload_id, lesson_id, children)
      VALUES ('org-a', 'lesson', 'call-stack', 'lesson', 'The call stack', 1, '${SHA(9)}', '{}', 'u-1', 'l-1', '{"call-stack-q1": "p-quiz"}');
  `);

const picture = (org: string, n: number, extra = "") =>
  sql.query(
    `INSERT INTO content_media (org_id, sha256, source_sha256, pipeline, mime, width, height, bytes, inline_bytes, name, created_by_id, created_by_name${extra === "" ? "" : ", blocked_at"})
     VALUES ($1, $2, $3, 1, 'image/webp', 100, 100, 3, '\\x010203', 'grid.png', 'staff-1', 'Asha'${extra === "" ? "" : ", now()"})`,
    [org, SHA(n), SHA(n + 100)],
  );

const use = (org: string, id: string, owner: "problem" | "lesson", ownerId: string, n: number, lock: string, tier = "public") =>
  sql.query(
    `INSERT INTO content_media_uses (org_id, id, ${owner === "lesson" ? "lesson_id" : "problem_id"}, ref_key, sha256, locked_with, tier, alt, item_slug, item_version)
     VALUES ($1, $2, $3, 'grid', $4, $5, $6, '{"en": "A five by five grid with a path drawn on it."}', 'grid-walk', 1)`,
    [org, id, ownerId, SHA(n), lock, tier],
  );

const open = async (n: number) => (await sql.query<{ sha256: string }>(`SELECT sha256 FROM content_media_open($1)`, [SHA(n)])).map((r) => r.sha256);
const signed = async (n: number) => (await sql.query<{ sha256: string }>(`SELECT sha256 FROM content_media_signed($1)`, [SHA(n)])).map((r) => r.sha256);

describe("migration 0082_learn_media", () => {
  it("applies after 0081 and 0088-0090, as staging takes it: new empty tables, two columns with defaults, the live rows as they were", async () => {
    const dir = await withoutIt();
    const done = (await sql.query<{ name: string }>(`SELECT name FROM schema_migrations`)).map((r) => r.name);
    expect(done).toEqual(expect.arrayContaining(["0081_content_visuals.sql", "0088_content_import.sql", "0089_content_deferrals.sql", "0090_content_seo.sql"]));
    await seed();
    const items = `SELECT org_id, namespace, slug, version, hash FROM content_items ORDER BY slug`;
    const before = await sql.query(items);

    await copyFile(join(MIGRATIONS_DIR, FILE), join(dir, FILE));
    expect(await pendingMigrations(sql, dir)).toEqual([FILE]);
    expect((await migrate(sql, dir)).applied).toEqual([FILE]);

    for (const t of ["content_media", "content_media_uses", "content_media_trash", "content_media_blocklist"]) {
      expect(await sql.query(`SELECT count(*)::int AS n FROM ${t}`)).toEqual([{ n: 0 }]);
    }
    expect(await sql.query(items)).toEqual(before);
    expect(await sql.query(`SELECT media FROM content_items`)).toEqual([{ media: [] }]);
    expect((await sql.query<{ lock_timeout: string }>(`SHOW lock_timeout`))[0]!.lock_timeout).toBe("0");
    // A draft's pictures are found through the GIN index (cleanup never takes a draft's).
    const indexes = await sql.query<{ indexname: string }>(`SELECT indexname FROM pg_indexes WHERE tablename = 'content_items' AND indexdef LIKE '%gin%'`);
    expect(indexes).toEqual([{ indexname: "content_items_media_idx" }]);
  });

  it("waits at most 5 s for any lock, before it creates anything", async () => {
    const text = await readFile(join(MIGRATIONS_DIR, FILE), "utf8");
    expect(text.indexOf("SET LOCAL lock_timeout = '5s';")).toBeGreaterThanOrEqual(0);
    expect(text.indexOf("SET LOCAL lock_timeout = '5s';")).toBeLessThan(text.indexOf("CREATE TABLE content_media"));
  });

  it("serves openly only a published, public problem's statement picture: never a lesson's, a lesson quiz's, an editorial's, a premium, a draft, a hidden use or a blocked picture", async () => {
    await migrate(sql);
    await seed();
    for (let n = 1; n <= 9; n++) await picture("org-a", n, n === 8 ? "blocked" : "");
    await use("org-a", "u1", "problem", "p-1", 1, "statement");
    await use("org-a", "u2", "lesson", "l-1", 2, "lesson");
    await use("org-a", "u3", "problem", "p-quiz", 3, "statement"); // a lesson's quiz problem, written wrong: still not open
    await use("org-a", "u4", "problem", "p-draft", 4, "statement");
    await sql.query(`INSERT INTO content_media_uses (org_id, id, problem_id, ref_key, sha256, locked_with, tier, alt, item_slug, item_version)
                     VALUES ('org-a', 'u5', 'p-1', 'sol', $1, 'editorial', 'public', '{"en": "The path the editorial walks."}', 'grid-walk', 1)`, [SHA(5)]);
    await sql.query(`INSERT INTO content_media_uses (org_id, id, problem_id, ref_key, sha256, locked_with, tier, alt, item_slug, item_version)
                     VALUES ('org-a', 'u6', 'p-1', 'prem', $1, 'statement', 'premium', '{"en": "A premium figure in the statement."}', 'grid-walk', 1)`, [SHA(6)]);
    await sql.query(`INSERT INTO content_media_uses (org_id, id, problem_id, ref_key, sha256, locked_with, tier, alt, item_slug, item_version, hidden_at, hidden_by_id, hidden_by_name)
                     VALUES ('org-a', 'u7', 'p-1', 'hid', $1, 'statement', 'public', '{"en": "A figure staff hid from learners."}', 'grid-walk', 1, now(), 's', 'S')`, [SHA(7)]);
    await sql.query(`INSERT INTO content_media_uses (org_id, id, problem_id, ref_key, sha256, locked_with, tier, alt, item_slug, item_version)
                     VALUES ('org-a', 'u8', 'p-1', 'blk', $1, 'statement', 'public', '{"en": "A figure that was taken down."}', 'grid-walk', 1)`, [SHA(8)]);
    await sql.exec(`SET ROLE parikshaa_app`);

    expect(await open(1)).toEqual([SHA(1)]);
    for (const n of [2, 3, 4, 5, 6, 7, 8, 9]) expect(await open(n), `picture ${n}`).toEqual([]);
    // Signed: any picture not taken down.
    for (const n of [1, 2, 3, 4, 5, 6, 7, 9]) expect(await signed(n), `picture ${n}`).toEqual([SHA(n)]);
    expect(await signed(8)).toEqual([]);
    // Unpublishing the problem closes it.
    await sql.exec(`RESET ROLE; UPDATE practice_problems SET published = false WHERE id = 'p-1' AND org_id = 'org-a'; SET ROLE parikshaa_app`);
    expect(await open(1)).toEqual([]);
  });

  it("refuses a lesson's use locked by anything but the lesson, a row in two places, and an object key that is not the organisation and the hash", async () => {
    await migrate(sql);
    await seed();
    await picture("org-a", 1);
    await expect(use("org-a", "u1", "lesson", "l-1", 1, "statement")).rejects.toThrow(/content_media_uses_lock_of_owner/);
    await expect(
      sql.query(`INSERT INTO content_media (org_id, sha256, source_sha256, pipeline, mime, width, height, bytes, object_key, inline_bytes, name, created_by_id, created_by_name)
                 VALUES ('org-a', $1, $1, 1, 'image/webp', 10, 10, 3, $2, '\\x010203', 'x', 's', 'S')`, [SHA(2), `org-a/${SHA(2)}.webp`]),
    ).rejects.toThrow(/content_media_one_place/);
    await expect(
      sql.query(`INSERT INTO content_media (org_id, sha256, source_sha256, pipeline, mime, width, height, bytes, object_key, name, created_by_id, created_by_name)
                 VALUES ('org-a', $1, $1, 1, 'image/webp', 10, 10, 3, $2, 'x', 's', 'S')`, [SHA(3), `org-b/${SHA(3)}.webp`]),
    ).rejects.toThrow(/content_media_object_key_ok/);
    await expect(
      sql.query(`INSERT INTO content_media (org_id, sha256, source_sha256, pipeline, mime, width, height, bytes, inline_bytes, name, created_by_id, created_by_name)
                 VALUES ('org-a', $1, $1, 1, 'image/svg+xml', 10, 10, 3, '\\x010203', 'x', 's', 'S')`, [SHA(4)]),
    ).rejects.toThrow(/check constraint/);
    // A picture something shows cannot be deleted.
    await use("org-a", "u1", "problem", "p-1", 1, "statement");
    await expect(sql.query(`DELETE FROM content_media WHERE sha256 = $1`, [SHA(1)])).rejects.toThrow(/foreign key/);
  });

  it("is staff only, and only the app role may call the functions: not PUBLIC, anon, authenticated or service_role", async () => {
    await sql.exec(`
      CREATE ROLE anon NOLOGIN;
      CREATE ROLE authenticated NOLOGIN;
      CREATE ROLE service_role NOLOGIN BYPASSRLS;
      ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT ALL ON TABLES TO anon, authenticated, service_role;
      ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT EXECUTE ON FUNCTIONS TO anon, authenticated, service_role;
    `);
    await migrate(sql);
    for (const t of ["content_media", "content_media_uses", "content_media_trash", "content_media_blocklist"]) {
      expect(await sql.query(`SELECT relrowsecurity FROM pg_class WHERE relname = $1`, [t])).toEqual([{ relrowsecurity: true }]);
      const grantees = await sql.query<{ grantee: string }>(
        `SELECT DISTINCT grantee FROM information_schema.role_table_grants WHERE table_name = $1 AND grantee <> (SELECT tableowner FROM pg_tables WHERE tablename = $1) ORDER BY grantee`,
        [t],
      );
      expect(grantees, t).toEqual([{ grantee: "parikshaa_app" }]);
    }
    for (const fn of ["content_media_open(character, boolean)", "content_media_signed(character, boolean)", "question_media_by_hash(character)"]) {
      for (const role of ["public", "anon", "authenticated", "service_role"]) {
        const can = role === "public"
          ? await sql.query<{ ok: boolean }>(`SELECT EXISTS (SELECT 1 FROM pg_proc p, aclexplode(coalesce(p.proacl, acldefault('f', p.proowner))) a WHERE p.oid = $1::regprocedure AND a.grantee = 0 AND a.privilege_type = 'EXECUTE') AS ok`, [fn])
          : await sql.query<{ ok: boolean }>(`SELECT has_function_privilege($1, $2, 'EXECUTE') AS ok`, [role, fn]);
        expect(can, `${role} on ${fn}`).toEqual([{ ok: false }]);
      }
      expect(await sql.query(`SELECT has_function_privilege('parikshaa_app', $1, 'EXECUTE') AS ok`, [fn])).toEqual([{ ok: true }]);
    }
  });

  it("lets a learner read none of it; each organisation's staff read and write their own", async () => {
    await migrate(sql);
    await seed();
    await picture("org-a", 1);
    await picture("org-b", 2);
    await use("org-a", "u1", "problem", "p-1", 1, "statement");
    await sql.exec(`SET ROLE parikshaa_app`);
    const as = (settings: TransactionSettings | undefined, text: string) => sql.transaction((tx) => tx.query(text), settings);
    for (const learner of [scope("org-a", "learner"), scope("org-a", "learner", "learner-1"), undefined]) {
      expect(await as(learner, `SELECT sha256 FROM content_media`)).toEqual([]);
      expect(await as(learner, `SELECT id FROM content_media_uses`)).toEqual([]);
    }
    expect(await as(scope("org-a", "staff"), `SELECT sha256 FROM content_media`)).toEqual([{ sha256: SHA(1) }]);
    expect(await as(scope("org-b", "staff"), `SELECT sha256 FROM content_media`)).toEqual([{ sha256: SHA(2) }]);
    await expect(as(scope("org-b", "staff"), `INSERT INTO content_media_blocklist (org_id, source_sha256, blocked_by_id, blocked_by_name) VALUES ('org-a', '${SHA(5)}', 's', 'S')`)).rejects.toThrow(
      /row-level security/,
    );
  });

  it("stops serving an exam picture whose bytes were taken down as a Learn picture, as served or as uploaded", async () => {
    await migrate(sql);
    await seed();
    await sql.query(`INSERT INTO question_media (org_id, sha256, mime, bytes) VALUES ('org-a', $1, 'image/png', '\\x01'), ('org-a', $2, 'image/png', '\\x02'), ('org-a', $3, 'image/png', '\\x03')`, [SHA(1), SHA(2), SHA(3)]);
    await picture("org-a", 1, "blocked");
    await sql.query(`INSERT INTO content_media_blocklist (org_id, source_sha256, blocked_by_id, blocked_by_name) VALUES ('org-a', $1, 's', 'S')`, [SHA(2)]);
    await sql.exec(`SET ROLE parikshaa_app`);
    const byHash = async (n: number) => (await sql.query(`SELECT mime FROM question_media_by_hash($1)`, [SHA(n)])).length;
    expect([await byHash(1), await byHash(2), await byHash(3)]).toEqual([0, 0, 1]);
  });
});
