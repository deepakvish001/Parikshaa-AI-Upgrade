import { copyFile, mkdtemp, readdir } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { PGlite } from "@electric-sql/pglite";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import type { OrgId } from "@parikshaa/core";
import { LearnPlannerStore, type LearnerScope } from "./learn-planner-store.js";
import { MIGRATIONS_DIR, migrate } from "./migrate.js";
import { practiceLearner } from "./practice-store.js";
import { pgliteExecutor, type SqlExecutor, type TransactionSettings } from "./sql.js";

/** Migration 0120 (several plans a learner) over a database with a plan running and one set aside: both stay as they were. */
const ORG = "org-a" as OrgId;
let db: PGlite;
let sql: SqlExecutor;
const as = (actor: string, learner = "", org: string = ORG): TransactionSettings => ({ "parikshaa.org_id": org, "parikshaa.actor": actor, "parikshaa.attempt_id": "", "parikshaa.learner_id": learner });
const run = <T extends object>(q: string, s: TransactionSettings, params: unknown[] = []) => sql.transaction((tx) => tx.query<T>(q, params), s);
const one = practiceLearner(ORG, "l-1") as LearnerScope;

beforeAll(async () => {
  db = new PGlite();
  sql = pgliteExecutor(db);
  const dir = await mkdtemp(join(tmpdir(), "parikshaa-0120-"));
  for (const f of (await readdir(MIGRATIONS_DIR)).filter((name) => name.endsWith(".sql") && name < "0120").sort()) await copyFile(join(MIGRATIONS_DIR, f), join(dir, f));
  await migrate(sql, dir);
  await sql.exec(`
    INSERT INTO organisations (id, name) VALUES ('org-a', 'A'), ('org-b', 'B');
    INSERT INTO learners (org_id, id, email, name, password_hash) VALUES ('org-a', 'l-1', 'one@example.com', 'One', 'x'), ('org-a', 'l-2', 'two@example.com', 'Two', 'x');
    INSERT INTO prep_plans (org_id, id, learner_id, mode, name, level, starts_on, deadline, daily_minutes, weekend_minutes, off_days, status) VALUES
      ('org-a', 'now', 'l-1', 'sprints', 'Campus', 'beginner', '2026-12-07', '2027-01-30', 60, 120, '{3}', 'active'),
      ('org-a', 'aside', 'l-1', 'sprints', 'Stopped', 'beginner', '2026-11-01', '2026-12-30', 60, NULL, '{}', 'archived');
    INSERT INTO prep_tasks (org_id, id, plan_id, learner_id, day, sprint, position, kind, title, est_minutes) VALUES ('org-a', 't-1', 'now', 'l-1', '2026-12-08', 1, 0, 'custom', 'Read', 30);
  `);
  await migrate(sql);
  await db.exec("SET ROLE parikshaa_app");
}, 60_000);
afterAll(() => db.close());

describe("migration 0120: several plans a learner", () => {
  it("leaves the running plan running, its week as it was, and what was set aside out of the list", async () => {
    const store = new LearnPlannerStore(sql);
    expect(await store.plan(one)).toMatchObject({ id: "now", dailyMinutes: 60, weekendMinutes: 120, offDays: [3], dayMinutes: null, spans: [] });
    expect((await store.plans(one, "2026-12-27")).map((p) => [p.id, p.open, p.missed])).toEqual([["now", true, 1]]);
    expect(await store.open(one, "aside")).toBe(false);
    expect(await store.history(one)).toEqual([]);
  });

  it("keeps one plan open a learner, and refuses a week without any time", async () => {
    await expect(run(`UPDATE prep_plans SET status = 'active' WHERE id = 'aside'`, as("learner", "l-1"))).rejects.toThrow(/prep_plans_active_idx/);
    await expect(run(`UPDATE prep_plans SET kept = true WHERE id = 'now'`, as("learner", "l-1"))).rejects.toThrow(/prep_plans_kept_ok/);
    for (const days of ["{0,0,0,0,0,0,0}", "{60,60}", "{60,60,60,60,60,60,721}"]) await expect(run(`UPDATE prep_plans SET day_minutes = $1::int[] WHERE id = 'now'`, as("learner", "l-1"), [days]), days).rejects.toThrow(/day_minutes_ok/);
  });

  it("holds a plan's history as the learner's own", async () => {
    const add = `INSERT INTO learn_plan_changes (org_id, id, plan_id, learner_id, n, kind, moved, last_day_was, last_day) VALUES ('org-a', 'c-1', 'now', 'l-1', 1, 'off', 1, '2027-01-01', '2027-01-02')`;
    await expect(run(add, as("learner", "l-2"))).rejects.toThrow(/row-level security/);
    await run(add, as("learner", "l-1"));
    expect(await run(`SELECT id FROM learn_plan_changes`, as("learner", "l-2"))).toEqual([]);
    expect(await run(`SELECT id FROM learn_plan_changes`, as("staff", "", "org-b"))).toEqual([]);
    expect(await run(`SELECT id FROM learn_plan_changes`, as("learner", "l-1"))).toEqual([{ id: "c-1" }]);
    // Nothing is kept of how it stood before, so there is no way back.
    expect(await new LearnPlannerStore(sql).undo(one, "c-1")).toBe(false);
  });
});
