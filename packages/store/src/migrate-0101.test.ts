import { cp, mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { PGlite } from "@electric-sql/pglite";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { migrate, MIGRATIONS_DIR } from "./migrate.js";
import { pgliteExecutor, type SqlExecutor, type TransactionSettings } from "./sql.js";

/** Migration 0101: streak days, badges, milestones, claims on the store's orders, "What's new", the desk roles (docs/learn/launch/tp2/TP2-PLAN.md §4.1). */
let db: PGlite;
let sql: SqlExecutor;
const scope = (actor: string, learner = "", org = "org-a"): TransactionSettings => ({ "parikshaa.org_id": org, "parikshaa.actor": actor, "parikshaa.attempt_id": "", "parikshaa.learner_id": learner });
const run = <T = Record<string, unknown>>(q: string, s: TransactionSettings = scope("staff")) => sql.transaction((tx) => tx.query<T>(q), s);
const refused = (q: string, s?: TransactionSettings) => expect(run(q, s), q).rejects.toThrow();

const BADGE = (id: string, rule = `{"type": "streak", "days": 3}`, more = "") => `INSERT INTO learn_badges (org_id, id, category, position, rule, title, line, art, tone, updated_by${more === "" ? "" : ", translations"}) VALUES ('org-a', '${id}', 'solving', 0, '${rule}', 'T', 'L', 'flame', 'pen', 'x'${more === "" ? "" : `, '${more}'`})`;
const MILESTONE = (id: string, set: string, value: string) => `INSERT INTO learn_milestones (org_id, id, days, title, updated_by, ${set}) VALUES ('org-a', '${id}', 3, 'T', 'x', ${value})`;

beforeEach(async () => {
  db = new PGlite();
  sql = pgliteExecutor(db);
  await migrate(sql);
  await sql.exec(`
    INSERT INTO organisations (id, name) VALUES ('org-a', 'A'), ('org-b', 'B');
    INSERT INTO learners (org_id, id, email, name, password_hash) VALUES ('org-a', 'l-1', 'one@example.com', 'One', 'x'), ('org-a', 'l-2', 'two@example.com', 'Two', 'x');
  `);
  await db.exec("SET ROLE parikshaa_app");
});
afterEach(() => db.close());

describe("migration 0101", () => {
  it("refuses a day, a badge, a milestone and an order that say two things", async () => {
    const day = (cols: string, values: string) => `INSERT INTO learn_streak_days (org_id, learner_id, day, ${cols}) VALUES ('org-a', 'l-1', '2026-10-05', ${values})`;
    await refused(day("kind", "'practice'"));
    await refused(day("kind, way", "'day_off', 'solve'"));
    await refused(day("kind", "'removed'"));
    await refused(day("kind, set_by", "'removed', 'Ravi'"));
    await run(day("kind, set_by, note", "'removed', 'Ravi', 'A script'"));

    await refused(BADGE("no-type", `{"days": 3}`));
    await refused(BADGE("a-list", `[]`));
    await refused(BADGE("Bad Id"));
    await refused(BADGE("german", undefined, `{"de": {"title": "x"}}`));
    await run(BADGE("one", undefined, `{"hi-Latn": {"title": "Ek", "line": "Pehla"}}`));
    await refused(`INSERT INTO learn_badge_awards (org_id, learner_id, badge_id, earned_at, source) VALUES ('org-a', 'l-1', 'one', now(), 'staff')`);
    await refused(`INSERT INTO learn_badge_awards (org_id, learner_id, badge_id, earned_at, source, reason) VALUES ('org-a', 'l-1', 'one', now(), 'rule', 'why')`);
    await refused(`INSERT INTO learn_badge_awards (org_id, learner_id, badge_id, earned_at, source, revoked_at) VALUES ('org-a', 'l-1', 'one', now(), 'rule', now())`);

    await refused(MILESTONE("nothing", "coins", "0"));
    await refused(MILESTONE("no-item", "coins, claim_days", "5, 30"));
    await run(MILESTONE("m-1", "days_off", "1"));

    // An item with no price is never on sale; the store's own keep their price.
    const item = (id: string, price: number, active: boolean) => `INSERT INTO prep_store_items (org_id, id, title, kind, price_coins, active) VALUES ('org-a', '${id}', 'Pen', 'digital', ${price}, ${active})`;
    await refused(item("free", 0, true));
    await run(item("i-1", 0, false));
    const order = (id: string, cols: string, values: string) => `INSERT INTO prep_store_orders (org_id, id, learner_id, item_id, title, price_coins, ${cols}) VALUES ('org-a', '${id}', 'l-1', 'i-1', 'Pen', 0, ${values})`;
    await refused(order("o-0", "source", "'milestone'"));
    await refused(order("o-0", "milestone_id", "'m-1'"));
    await refused(order("o-0", "refused", "true"));
    await refused(order("o-0", "approved_at", "now()"));
    await run(order("o-1", "source, milestone_id", "'milestone', 'm-1'"));
    // One live claim a milestone; one taken back may be made again.
    await refused(order("o-2", "source, milestone_id", "'milestone', 'm-1'"));
    await run(`UPDATE prep_store_orders SET status = 'cancelled' WHERE id = 'o-1'`);
    await run(order("o-2", "source, milestone_id", "'milestone', 'm-1'"));

    const pages = (slides: string) => `INSERT INTO learn_whats_new (org_id, id, name, slides, audience, updated_by) VALUES ('org-a', 'w', 'N', '${slides}', 'all', 'x')`;
    for (const bad of ["[]", "{}", "[1, 2, 3, 4]"]) await refused(pages(bad));
    await run(pages(`[{"title": "A"}]`));
  });

  it("lets a learner read their own rows only, and write none; another organisation nothing", async () => {
    await run(BADGE("one"));
    for (const l of ["l-1", "l-2"]) {
      await run(`INSERT INTO learn_streak_days (org_id, learner_id, day, kind, way) VALUES ('org-a', '${l}', '2026-10-05', 'practice', 'solve')`);
      await run(`INSERT INTO learn_streaks (org_id, learner_id, current, longest, last_kept_on, backfilled_at) VALUES ('org-a', '${l}', 1, 1, '2026-10-05', now())`);
      await run(`INSERT INTO learn_badge_awards (org_id, learner_id, badge_id, earned_at, source) VALUES ('org-a', '${l}', 'one', now(), 'rule')`);
    }
    for (const table of ["learn_streak_days", "learn_streaks", "learn_badge_awards"]) {
      expect(await run(`SELECT learner_id FROM ${table}`, scope("learner", "l-1")), table).toEqual([{ learner_id: "l-1" }]);
      expect(await run(`SELECT learner_id FROM ${table}`, scope("learner")), table).toEqual([]);
      expect(await run(`SELECT learner_id FROM ${table}`, scope("staff", "", "org-b")), table).toEqual([]);
      expect(await run(`DELETE FROM ${table} RETURNING learner_id`, scope("learner", "l-1")), table).toEqual([]);
    }
    await refused(`INSERT INTO learn_badge_awards (org_id, learner_id, badge_id, earned_at, source) VALUES ('org-a', 'l-1', 'one', now(), 'rule')`, scope("learner", "l-1"));
    await refused(`INSERT INTO learn_streak_days (org_id, learner_id, day, kind, way) VALUES ('org-a', 'l-1', '2026-10-06', 'practice', 'solve')`, scope("learner", "l-1"));
    expect(await run(`SELECT org_id FROM learn_engage_rules`, scope("learner", "l-1"))).toEqual([]);
  });

  it("still takes what an API from before it writes, and gives the desk roles to people only", async () => {
    await run(`INSERT INTO prep_freezes (org_id, learner_id, day) VALUES ('org-a', 'l-1', '2026-10-05')`, scope("learner", "l-1"));
    await run(`INSERT INTO prep_store_items (org_id, id, title, kind, price_coins, stock) VALUES ('org-a', 'i-1', 'Pen', 'digital', 5, 3)`);
    await run(`INSERT INTO prep_store_orders (org_id, id, learner_id, item_id, title, price_coins) VALUES ('org-a', 'o-1', 'l-1', 'i-1', 'Pen', 5)`);
    expect(await run(`UPDATE prep_store_orders SET status = 'fulfilled', closed_at = now() WHERE id = 'o-1' RETURNING source, refused`)).toEqual([{ source: "coins", refused: false }]);
    await db.exec("RESET ROLE");
    for (const role of ["finance", "moderator", "support"]) {
      await db.exec(`INSERT INTO staff_users (id, org_id, email, name, role, password_hash) VALUES ('${role}', 'org-a', '${role}@example.com', 'N', '${role}', 'x')`);
    }
    await expect(db.exec(`INSERT INTO staff_users (id, org_id, email, name, role, password_hash) VALUES ('z', 'org-a', 'z@example.com', 'N', 'king', 'x')`)).rejects.toThrow();
  });

  it("runs after later numbers that went first, on a site already in use, and leaves its rows as they were", async () => {
    const before = await mkdtemp(join(tmpdir(), "migrations-"));
    const used = new PGlite();
    try {
      await cp(MIGRATIONS_DIR, before, { recursive: true });
      // With it goes the one that changes a table of its own, which can only come after it.
      const own = ["0101_learn_badges.sql", "0165_streak_labs.sql"];
      for (const file of own) await rm(join(before, file));
      const old = pgliteExecutor(used);
      expect((await migrate(old, before)).applied.at(-1)! > "0101").toBe(true);
      await old.exec(`
        INSERT INTO organisations (id, name) VALUES ('org-a', 'A');
        INSERT INTO learners (org_id, id, email, name, password_hash) VALUES ('org-a', 'l-1', 'one@example.com', 'One', 'x');
        INSERT INTO practice_problems (org_id, id, slug, title, question, difficulty, position, published) VALUES ('org-a', 'p-1', 'p-1', 'P', '{"kind": "mcq"}', 'easy', 0, true);
        INSERT INTO prep_potd (org_id, day, problem_id) VALUES ('org-a', '2026-10-05', 'p-1');
        INSERT INTO prep_freezes (org_id, learner_id, day) VALUES ('org-a', 'l-1', '2026-10-06');
        INSERT INTO prep_store_items (org_id, id, title, kind, price_coins) VALUES ('org-a', 'i-1', 'Sticker', 'digital', 10);
        INSERT INTO prep_store_orders (org_id, id, learner_id, item_id, title, price_coins, status) VALUES ('org-a', 'o-1', 'l-1', 'i-1', 'Sticker', 10, 'placed');
      `);
      expect((await migrate(old)).applied).toEqual(own);
      // A day's problem set before is taken as it stands (set_at null); an older server's from now on has its time.
      expect(await old.query(`SELECT set_at FROM prep_potd`)).toEqual([{ set_at: null }]);
      await old.query(`INSERT INTO prep_potd (org_id, day, problem_id) VALUES ('org-a', '2026-10-07', 'p-1')`);
      expect(await old.query(`SELECT set_at IS NOT NULL AS timed FROM prep_potd WHERE day = '2026-10-07'`)).toEqual([{ timed: true }]);
      expect(await old.query(`SELECT extra FROM prep_freezes`)).toEqual([{ extra: false }]);
      expect(await old.query(`SELECT translations, version, position, active FROM prep_store_items`)).toEqual([{ translations: {}, version: 1, position: 0, active: true }]);
      expect(await old.query(`SELECT source, milestone_id, refused, approved_at FROM prep_store_orders`)).toEqual([{ source: "coins", milestone_id: null, refused: false, approved_at: null }]);
    } finally {
      await used.close();
      await rm(before, { recursive: true, force: true });
    }
  });
});
