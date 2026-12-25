import { copyFile, mkdtemp, readdir } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { PGlite } from "@electric-sql/pglite";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { LAUNCH_CATALOG, type OrgId } from "@parikshaa/core";
import { MIGRATIONS_DIR, migrate } from "./migrate.js";
import { practiceLearner } from "./practice-store.js";
import { PrepStore } from "./prep-store.js";
import { pgliteExecutor, type SqlExecutor } from "./sql.js";

/**
 * Migrations 0117 (stage S13 in the catalogs copied before the built-in one had it) and 0118 (each track item's place,
 * from its content), over a database that has both kinds of rows.
 */
let db: PGlite;
let sql: SqlExecutor;

/** The built-in catalog as it was before S13: without its sections, its end and its words. */
const before = JSON.parse(JSON.stringify(LAUNCH_CATALOG.nodes.filter((n) => !n.id.endsWith("-s13"))).replaceAll('"to":"S13"', '"to":"S12"').replaceAll("All 14 stages", "All 13 stages").replaceAll("Saare 14 stage", "Saare 13 stage").replaceAll("1300 to 2500", "1300 to 2200").replaceAll("1300 se 2500", "1300 se 2200")) as typeof LAUNCH_CATALOG.nodes;

const rows = async (org: string) =>
  (await sql.query<{ id: string; kind: string; parent_id: string | null; slug: string | null; position: number; text_language: string; title: string; subtitle: string; translations: object; source: object | null; published: boolean; version: number }>(
    `SELECT id, kind, parent_id, slug, position, text_language, title, subtitle, translations, source, published, version FROM learn_catalog_nodes WHERE org_id = $1 ORDER BY id`,
    [org],
  ));

beforeAll(async () => {
  db = new PGlite();
  sql = pgliteExecutor(db);
  const dir = await mkdtemp(join(tmpdir(), "parikshaa-0117-"));
  for (const f of (await readdir(MIGRATIONS_DIR)).filter((name) => name.endsWith(".sql") && name < "0117").sort()) await copyFile(join(MIGRATIONS_DIR, f), join(dir, f));
  await migrate(sql, dir);
  await sql.exec(`INSERT INTO organisations (id, name) VALUES ('org-a', 'A'), ('org-b', 'B'), ('org-c', 'C')`);
  for (const org of ["org-a", "org-b"]) {
    for (const n of before) {
      await sql.query(
        `INSERT INTO learn_catalog_nodes (org_id, id, kind, parent_id, slug, position, text_language, title, subtitle, body, translations, meta, source, published, updated_by) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, 'Ravi')`,
        [org, n.id, n.kind, n.parentId, n.slug, n.position, n.textLanguage, n.title, n.subtitle, n.body, JSON.stringify(n.translations), JSON.stringify(n.meta), n.source === null ? null : JSON.stringify(n.source), n.published],
      );
    }
  }
  // Site B's staff worded a course their own way, took CP in Java down to S11, hid S12 on the sheet and put a section after it.
  await sql.exec(`
    UPDATE learn_catalog_nodes SET subtitle = 'Our own words' WHERE org_id = 'org-b' AND id = 'course-track-cpp';
    UPDATE learn_catalog_nodes SET source = jsonb_set(source, '{to}', '"S11"') WHERE org_id = 'org-b' AND id = 'course-cp-java';
    UPDATE learn_catalog_nodes SET published = false WHERE org_id = 'org-b' AND id = 'sheet-dsa-cp-s12';
    INSERT INTO learn_catalog_nodes (org_id, id, kind, parent_id, position, title, updated_by) VALUES ('org-b', 'ours', 'section', 'sheet-dsa-cp', 13, 'Ours', 'Ravi');

    INSERT INTO content_uploads (org_id, id, bundle_id, bundle_version, title, file_name, bytes, created_by_id, created_by_name) VALUES ('org-c', 'up-1', 's6', 1, 'S6', 's6.json', 1, 'u-1', 'Uma');
    INSERT INTO practice_problems (org_id, id, slug, title, question, difficulty, published) SELECT 'org-c', 'p-' || n, 'p-' || n, 'P', '{"kind": "code"}', 'easy', true FROM generate_series(1, 3) n;
    INSERT INTO prep_lessons (org_id, id, slug, title, body, published) VALUES ('org-c', 'l-1', 'a-lesson', 'L', 'x', true);
    INSERT INTO prep_tracks (org_id, id, slug, title, published) VALUES ('org-c', 't-1', 'dsa-cp', 'DSA', true);
    INSERT INTO prep_modules (org_id, id, track_id, title, position) VALUES ('org-c', 'm-1', 't-1', 'Binary trees', 0), ('org-c', 'm-2', 't-1', 'By hand', 1);
    INSERT INTO prep_items (org_id, id, module_id, position, problem_id, lesson_id) VALUES
      ('org-c', 'i-1', 'm-1', 0, 'p-1', NULL), ('org-c', 'i-2', 'm-1', 1, 'p-2', NULL), ('org-c', 'i-3', 'm-1', 2, NULL, 'l-1'), ('org-c', 'i-4', 'm-2', 0, 'p-1', NULL), ('org-c', 'i-5', 'm-2', 1, 'p-3', NULL);
  `);
  const item = (slug: string, type: string, namespace: string, placement: unknown, where: { problem?: string; lesson?: string }) =>
    sql.query(
      `INSERT INTO content_items (org_id, namespace, slug, type, title, version, hash, item, upload_id, state, published_version, published_hash, problem_id, lesson_id, children)
       VALUES ('org-c', $1, $2, $3, $2, 1, $4, $5, 'up-1', 'published', 1, $4, $6, $7, '{}')`,
      [namespace, slug, type, "a".repeat(64), JSON.stringify({ placement }), where.problem ?? null, where.lesson ?? null],
    );
  await item("p-1", "dsa-problem", "problem", [{ track: "dsa-cp", module: "Binary trees", position: 3 }, { track: "other", module: "By hand", position: 9 }], { problem: "p-1" });
  await item("p-2", "dsa-problem", "problem", [{ track: "dsa-cp", module: "Binary trees", position: 104 }], { problem: "p-2" });
  await item("p-3", "dsa-problem", "problem", "not a list", { problem: "p-3" });
  await item("a-lesson", "lesson", "lesson", [{ track: "dsa-cp", module: "Binary trees", position: 200 }], { lesson: "l-1" });
  await migrate(sql);
}, 120_000);
afterAll(() => db.close());

describe("migration 0117: S13 in a site's own catalog", () => {
  it("makes a copy of the old built-in catalog the new one", async () => {
    const now = new Map((await rows("org-a")).map((r) => [r.id, r]));
    expect([...now.keys()].sort()).toEqual(LAUNCH_CATALOG.nodes.map((n) => n.id).sort());
    for (const n of LAUNCH_CATALOG.nodes) {
      const r = now.get(n.id)!;
      expect({ kind: r.kind, parentId: r.parent_id, position: r.position, title: r.title, subtitle: r.subtitle, translations: r.translations, source: r.source, published: r.published }, n.id).toEqual({
        kind: n.kind, parentId: n.parentId, position: n.position, title: n.title, subtitle: n.subtitle, translations: n.translations, source: n.source, published: n.published,
      });
    }
    // Only what changed has a new version, so a console page opened before it is told so.
    expect([now.get("course-dsa-cpp")!.version, now.get("course-cp-cpp-s9")!.version]).toEqual([1, 1]);
    expect(now.get("course-cp-cpp")!.version).toBeGreaterThan(1);
  });

  it("leaves what staff chose and wrote, and a site with no rows", async () => {
    const now = new Map((await rows("org-b")).map((r) => [r.id, r]));
    expect(now.get("course-track-cpp")).toMatchObject({ subtitle: "Our own words", source: { to: "S13" } });
    expect(now.get("course-cp-java")).toMatchObject({ source: { to: "S11" } });
    expect(now.has("course-cp-java-s13")).toBe(false);
    expect(now.get("sheet-dsa-cp-s13")).toMatchObject({ position: 13, published: false });
    expect(now.get("ours")).toMatchObject({ position: 14 });
    expect(await rows("org-c")).toEqual([]);
  });
});

describe("migration 0118: each track item's place", () => {
  it("is the position its content gives it in that module of that track, and none for an item put there by hand", async () => {
    await db.exec("SET ROLE parikshaa_app");
    const [track] = await new PrepStore(sql).tracks(practiceLearner("org-c" as OrgId, null), { withTranslations: true });
    expect(track!.modules.map((m) => m.items.map((i) => i.place))).toEqual([[3, 104, 200], [null, null]]);
  });
});
