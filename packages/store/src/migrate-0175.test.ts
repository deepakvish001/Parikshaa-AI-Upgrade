import { copyFile, mkdtemp, readdir } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { PGlite } from "@electric-sql/pglite";
import { afterAll, beforeAll, expect, it } from "vitest";
import { MIGRATIONS_DIR, migrate } from "./migrate.js";
import { pgliteExecutor, type SqlExecutor } from "./sql.js";

/** Migration 0175 over practice sites open before it: each whose tutor is on goes on answering, with a ceiling under its organisation's budget. */
let db: PGlite;
let sql: SqlExecutor;

beforeAll(async () => {
  db = new PGlite();
  sql = pgliteExecutor(db);
  const dir = await mkdtemp(join(tmpdir(), "parikshaa-0175-"));
  for (const f of (await readdir(MIGRATIONS_DIR)).filter((name) => name.endsWith(".sql") && name < "0175").sort()) await copyFile(join(MIGRATIONS_DIR, f), join(dir, f));
  await migrate(sql, dir);
  const site = async (id: string, budgetUsd: number | null, settings?: { tutor: boolean; credits: number }) => {
    await sql.query(`INSERT INTO organisations (id, name, monthly_spend_cap_micro_usd) VALUES ($1, $1, $2)`, [id, budgetUsd === null ? null : budgetUsd * 1_000_000]);
    await sql.query(`INSERT INTO practice_sites (org_id, slug, title) VALUES ($1, $1, $1)`, [id]);
    if (settings !== undefined) await sql.query(`INSERT INTO prep_settings (org_id, tutor_enabled, monthly_credits) VALUES ($1, $2, $3)`, [id, settings.tutor, settings.credits]);
  };
  await site("no-budget", null);
  await site("big-budget", 400, { tutor: true, credits: 7 });
  await site("small-budget", 50);
  await site("nothing", 0);
  await site("tutor-off", 50, { tutor: false, credits: 100 });
  await site("busy", null);
  await site("busy-small", 50);
  await sql.query(`INSERT INTO organisations (id, name) VALUES ('no-site', 'x')`);
  const spent = (org: string, route: string, usd: number, at: string) =>
    sql.query(
      `INSERT INTO model_usage (id, org_id, route, model, speed, input_tokens, output_tokens, cache_read_tokens, cache_write_5m_tokens, cache_write_1h_tokens, cost_micro_usd, at)
       VALUES (gen_random_uuid()::text, $1, $2, 'm', 'standard', 0, 0, 0, 0, 0, $3, $4)`,
      [org, route, usd * 1_000_000, at],
    );
  for (const org of ["busy", "busy-small"]) {
    await spent(org, "tutor", 20, "2026-11-03T00:00:00Z");
    await spent(org, "tutor", 21.123456, "2026-11-20T00:00:00Z");
    await spent(org, "tutor", 30, "2026-12-01T00:00:00Z");
    await spent(org, "grade", 300, "2026-11-20T00:00:00Z");
  }
  await migrate(sql);
}, 90_000);
afterAll(() => db.close());

it("gives each site with the tutor on a ceiling its budget can bear, and one with it off none", async () => {
  const rows = await sql.query<{ org_id: string; usd: number | null; tutor_enabled: boolean; monthly_credits: number }>(
    `SELECT org_id, tutor_ceiling_micro_usd::float8 / 1000000 AS usd, tutor_enabled, monthly_credits FROM prep_settings ORDER BY org_id`,
  );
  expect(Object.fromEntries(rows.map((r) => [r.org_id, r.usd]))).toEqual({
    "big-budget": 25,
    busy: 41.13,
    "busy-small": 25,
    "no-budget": 25,
    nothing: 0.01,
    "small-budget": 12.5,
    "tutor-off": null,
  });
  // What the site had set stays; one that had set nothing has the defaults it lived by.
  expect(rows.find((r) => r.org_id === "big-budget")).toMatchObject({ tutor_enabled: true, monthly_credits: 7 });
  expect(rows.find((r) => r.org_id === "no-budget")).toMatchObject({ tutor_enabled: true, monthly_credits: 100 });
  await expect(sql.query(`UPDATE prep_settings SET tutor_ceiling_micro_usd = 0`)).rejects.toThrow(/check/);
});
