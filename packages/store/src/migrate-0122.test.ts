import { copyFile, mkdtemp, readdir } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { PGlite } from "@electric-sql/pglite";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { LAUNCH_CATALOG } from "@parikshaa/core";
import { MIGRATIONS_DIR, migrate } from "./migrate.js";
import { pgliteExecutor, type SqlExecutor } from "./sql.js";

/** Migration 0122: Machine Learning and AI in the catalogs copied before the built-in one had it. */
let db: PGlite;
let sql: SqlExecutor;
const ML = LAUNCH_CATALOG.nodes.filter((n) => n.kind === "course" && /^ml-m\d+$/.test(n.slug ?? ""));

const mlOf = (org: string) =>
  sql.query<{ id: string; slug: string; position: number; title: string; subtitle: string; translations: object; meta: object; source: object; published: boolean }>(
    `SELECT id, slug, position, title, subtitle, translations, meta, source, published FROM learn_catalog_nodes WHERE org_id = $1 AND slug LIKE 'ml-m%' ORDER BY position`,
    [org],
  );

beforeAll(async () => {
  db = new PGlite();
  sql = pgliteExecutor(db);
  const dir = await mkdtemp(join(tmpdir(), "parikshaa-0122-"));
  for (const f of (await readdir(MIGRATIONS_DIR)).filter((name) => name.endsWith(".sql") && name < "0122").sort()) await copyFile(join(MIGRATIONS_DIR, f), join(dir, f));
  await migrate(sql, dir);
  await sql.exec(`INSERT INTO organisations (id, name) VALUES ('org-a', 'A'), ('org-b', 'B'), ('org-c', 'C'), ('org-d', 'D');
    INSERT INTO learn_catalog_nodes (org_id, id, kind, slug, position, title, source, published, updated_by) VALUES
      ('org-a', 'course-cpp', 'course', 'cpp', 3, 'C++', '{"type": "track", "track": "dsa-cp"}', true, 'Ravi'),
      ('org-b', 'course-cpp', 'course', 'cpp', 0, 'C++', '{"type": "track", "track": "dsa-cp"}', true, 'Ravi'),
      ('org-b', 'ours', 'course', 'ml-m0', 1, 'Our own ML', NULL, false, 'Ravi'),
      ('org-c', 'own', 'course', 'chemistry', 0, 'Chemistry', NULL, true, 'Ravi');`);
  await migrate(sql);
}, 120_000);
afterAll(() => db.close());

describe("migration 0122", () => {
  it("adds the fifteen courses after a site's last one, as the built-in catalog has them", async () => {
    expect(ML).toHaveLength(15);
    expect(await mlOf("org-a")).toEqual(ML.map((n, i) => ({ id: n.id, slug: n.slug, position: 4 + i, title: n.title, subtitle: n.subtitle, translations: n.translations, meta: n.meta, source: n.source, published: true })));
  });

  it("leaves a course staff put at one of the addresses as it is", async () => {
    const rows = await mlOf("org-b");
    expect(rows).toHaveLength(15);
    expect(rows[0]).toMatchObject({ id: "ours", title: "Our own ML", published: false });
  });

  it("gives nothing to a catalog that is not a copy of ours, nor to a site without one", async () => {
    expect(await mlOf("org-c")).toEqual([]);
    expect(await mlOf("org-d")).toEqual([]);
  });
});
