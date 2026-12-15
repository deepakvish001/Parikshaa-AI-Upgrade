import { PGlite } from "@electric-sql/pglite";
import type { OrgId } from "@parikshaa/core";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { LearnSettingsChanged, LearnSettingsStore } from "./learn-settings-store.js";
import { migrate } from "./migrate.js";
import { practiceLearner, practiceStaff } from "./practice-store.js";
import { pgliteExecutor, type SqlExecutor, type TransactionSettings } from "./sql.js";

/**
 * Migration 0097 and its store: Learn's settings, one per organisation, read in any of its scopes, written by staff.
 */

let db: PGlite;
let sql: SqlExecutor;
let store: LearnSettingsStore;
const A = "org-a" as OrgId;
const B = "org-b" as OrgId;

beforeEach(async () => {
  db = new PGlite();
  sql = pgliteExecutor(db);
  await migrate(sql);
  await sql.exec(`INSERT INTO organisations (id, name) VALUES ('org-a', 'A'), ('org-b', 'B');`);
  await db.exec("SET ROLE parikshaa_app");
  store = new LearnSettingsStore(sql);
});

afterEach(async () => {
  await db.close();
});

const scope = (org: string, actor: string): TransactionSettings => ({ "parikshaa.org_id": org, "parikshaa.actor": actor, "parikshaa.attempt_id": "", "parikshaa.learner_id": "" });

describe("migration 0097: Learn's settings", () => {
  it("has none until saved, then one per organisation, read by its learners and visitors alike", async () => {
    expect(await store.get(practiceStaff(A))).toBeNull();
    const saved = await store.save(A, { launch: false, freezesPerMonth: 3 }, "Asha");
    expect(saved).toMatchObject({ config: { launch: false, freezesPerMonth: 3 }, version: 1, updatedBy: "Asha" });
    expect(await store.get(practiceLearner(A, null))).toMatchObject({ config: { launch: false, freezesPerMonth: 3 }, version: 1 });
    expect(await store.get(practiceLearner(A, "l-1"))).toMatchObject({ version: 1 });
    // Another organisation sees nothing of it.
    expect(await store.get(practiceStaff(B))).toBeNull();
    expect(await store.get(practiceLearner(B, null))).toBeNull();
  });

  it("bumps the version on every save and refuses a save made from an older read", async () => {
    await store.save(A, { launch: true }, "Asha", 0);
    const second = await store.save(A, { launch: false }, "Ravi", 1);
    expect(second.version).toBe(2);
    expect(second.updatedBy).toBe("Ravi");
    await expect(store.save(A, { launch: true }, "Asha", 1)).rejects.toBeInstanceOf(LearnSettingsChanged);
    expect((await store.get(practiceStaff(A)))?.config).toEqual({ launch: false });
  });

  it("refuses the second of two first saves that both read none saved, rather than saving it as version 2", async () => {
    // PGlite has one connection, so the race is staged inside the save: right after the save reads "none saved yet"
    // (version 0, which `FOR UPDATE` cannot lock), another editor's first save lands.
    let raced = false;
    const racing: SqlExecutor = {
      ...sql,
      query: (text, params) => sql.query(text, params),
      exec: (text) => sql.exec(text),
      transaction: (fn, settings) =>
        sql.transaction(
          (tx) =>
            fn({
              ...tx,
              exec: (text) => tx.exec(text),
              transaction: tx.transaction.bind(tx),
              query: async <Row,>(text: string, params?: readonly unknown[]) => {
                const rows = await tx.query<Row>(text, params);
                if (!raced && text.startsWith("SELECT version")) {
                  raced = true;
                  await tx.query(`INSERT INTO learn_settings (org_id, config, version, updated_by) VALUES ('org-a', '{"launch":false}'::jsonb, 1, 'Ravi')`);
                }
                return rows;
              },
            }),
          settings,
        ),
    };
    const save = new LearnSettingsStore(racing).save(A, { launch: true }, "Asha", 0);
    await expect(save).rejects.toBeInstanceOf(LearnSettingsChanged);
    await expect(save).rejects.toMatchObject({ current: 1 });
    // Without a version (an unconditional save) the same race still saves, as the next version.
    raced = false;
    await db.exec("RESET ROLE; DELETE FROM learn_settings; SET ROLE parikshaa_app");
    expect(await new LearnSettingsStore(racing).save(A, { launch: true }, "Asha")).toMatchObject({ version: 2, updatedBy: "Asha" });
  });

  it("lets only the organisation's staff write, and only an object", async () => {
    const write = (org: string, actor: string, value = "{}") => sql.transaction((tx) => tx.query(`INSERT INTO learn_settings (org_id, config, updated_by) VALUES ('org-a', $1::jsonb, 'x')`, [value]), scope(org, actor));
    await expect(write("org-a", "learner")).rejects.toThrow();
    await expect(write("org-b", "staff")).rejects.toThrow();
    await expect(write("org-a", "staff", "[]")).rejects.toThrow();
    await write("org-a", "staff");
    // A learner cannot change it either.
    await sql.transaction((tx) => tx.query(`UPDATE learn_settings SET config = '{"launch":false}'::jsonb WHERE org_id = 'org-a'`), scope("org-a", "learner"));
    expect((await store.get(practiceStaff(A)))?.config).toEqual({});
  });
});
