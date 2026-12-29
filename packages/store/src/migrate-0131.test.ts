import { copyFile, mkdtemp, readdir } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { PGlite } from "@electric-sql/pglite";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { LAUNCH_CATALOG } from "@parikshaa/core";
import { MIGRATIONS_DIR, migrate } from "./migrate.js";
import { pgliteExecutor, type SqlExecutor } from "./sql.js";

/** Migration 0131: the "FDE 100" study plan in the catalogs copied before the built-in one had it. */
let db: PGlite;
let sql: SqlExecutor;

const sheetOf = (org: string) =>
  sql.query<{ id: string; position: number; title: string; subtitle: string; translations: object; meta: object; source: object; published: boolean }>(
    `SELECT id, position, title, subtitle, translations, meta, source, published FROM learn_catalog_nodes WHERE org_id = $1 AND kind = 'sheet' AND slug = 'fde-100'`,
    [org],
  );

beforeAll(async () => {
  db = new PGlite();
  sql = pgliteExecutor(db);
  const dir = await mkdtemp(join(tmpdir(), "parikshaa-0131-"));
  for (const f of (await readdir(MIGRATIONS_DIR)).filter((name) => name.endsWith(".sql") && name < "0131").sort()) await copyFile(join(MIGRATIONS_DIR, f), join(dir, f));
  await migrate(sql, dir);
  await sql.exec(`INSERT INTO organisations (id, name) VALUES ('org-a', 'A'), ('org-b', 'B'), ('org-c', 'C'), ('org-d', 'D');
    INSERT INTO learn_catalog_nodes (org_id, id, kind, slug, position, title, source, published, updated_by) VALUES
      ('org-a', 'sheet-plan-sql-50', 'sheet', 'sql-50', 6, 'SQL 50', '{"type": "track", "track": "plan-sql-50"}', true, 'Ravi'),
      ('org-b', 'sheet-plan-sql-50', 'sheet', 'sql-50', 0, 'SQL 50', '{"type": "track", "track": "plan-sql-50"}', true, 'Ravi'),
      ('org-b', 'ours', 'sheet', 'fde-100', 1, 'Our own FDE list', NULL, false, 'Ravi'),
      ('org-c', 'own', 'sheet', 'chemistry', 0, 'Chemistry', NULL, true, 'Ravi');`);
  await migrate(sql);
}, 120_000);
afterAll(() => db.close());

describe("migration 0131", () => {
  it("adds the study plan after a site's last sheet, as the built-in catalog has it", async () => {
    const n = LAUNCH_CATALOG.nodes.find((x) => x.kind === "sheet" && x.slug === "fde-100")!;
    expect(await sheetOf("org-a")).toEqual([{ id: n.id, position: 7, title: n.title, subtitle: n.subtitle, translations: n.translations, meta: n.meta, source: n.source, published: true }]);
  });

  it("leaves a sheet staff put at its address as it is", async () => {
    expect(await sheetOf("org-b")).toMatchObject([{ id: "ours", title: "Our own FDE list", published: false }]);
  });

  it("gives nothing to a catalog that is not a copy of ours, nor to a site without one", async () => {
    expect(await sheetOf("org-c")).toEqual([]);
    expect(await sheetOf("org-d")).toEqual([]);
  });
});
