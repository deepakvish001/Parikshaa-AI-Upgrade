import { PGlite } from "@electric-sql/pglite";
import type { OrgId } from "@parikshaa/core";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { LearnerResetStore } from "./learner-reset-store.js";
import { migrate } from "./migrate.js";
import { PracticeStore } from "./practice-store.js";
import { PrepEngageStore } from "./prep-engage-store.js";
import { pgliteExecutor, type SqlExecutor } from "./sql.js";

/** Migration 0113 as the app's role: who may see a row, what ends a link, and that a reset leaves no sign-in behind. */

const A = "org-a" as OrgId;
const B = "org-b" as OrgId;
const T0 = new Date("2026-11-04T06:30:00Z");
const at = (min: number) => new Date(T0.getTime() + min * 60_000);
const HASH = "a".repeat(64);
let db: PGlite;
let sql: SqlExecutor;
let store: LearnerResetStore;

beforeAll(async () => {
  db = new PGlite();
  sql = pgliteExecutor(db);
  await migrate(sql);
  await sql.exec(`
    INSERT INTO organisations (id, name) VALUES ('org-a', 'A'), ('org-b', 'B');
    INSERT INTO learners (org_id, id, email, name, password_hash) VALUES ('org-a', 'l-1', 'One@example.com', 'One', 'old'), ('org-b', 'l-2', 'one@example.com', 'Two', 'old');
    SET ROLE parikshaa_app;`);
  let n = 0;
  store = new LearnerResetStore(sql, { newId: () => `r-${++n}` });
}, 120_000);
afterAll(() => db.close());

const seen = (org: string, actor: string, learner = "") =>
  sql.transaction((tx) => tx.query<{ id: string; ended_by: string | null }>(`SELECT id, ended_by FROM learn_password_resets ORDER BY id`), {
    "parikshaa.org_id": org,
    "parikshaa.actor": actor,
    "parikshaa.attempt_id": "",
    "parikshaa.learner_id": learner,
  });

describe("learn_password_resets", () => {
  it("is the server's alone, one organisation at a time, with one open link a learner", async () => {
    expect(await store.request(A, " one@EXAMPLE.com ", T0, at(-60), 2)).toBe(true);
    expect(await store.request(A, "two@example.com", T0, at(-60), 2)).toBe(false);
    expect(await seen("org-a", "staff")).toEqual([{ id: "r-1", ended_by: null }]);
    expect(await seen("org-b", "staff")).toEqual([]);
    expect(await seen("org-a", "learner", "l-1")).toEqual([]);
    expect(await seen("org-a", "candidate")).toEqual([]);

    expect(await store.request(A, "one@example.com", at(1), at(-59), 2)).toBe(true);
    expect((await seen("org-a", "staff")).map((r) => r.ended_by)).toEqual(["newer", null]);
    // At the hour's most: nothing is asked for, and the open link stays.
    expect(await store.request(A, "one@example.com", at(2), at(-58), 2)).toBe(false);
    expect((await seen("org-a", "staff")).map((r) => r.ended_by)).toEqual(["newer", null]);
    expect(await store.issue(A, "r-1", HASH, at(60))).toBe(false);
    expect(await store.issue(A, "r-2", HASH, at(60))).toBe(true);
  });

  it("past the most, lets one go once the last is far enough back", async () => {
    expect(await store.request(B, "one@example.com", T0, at(-60), 1, at(-30))).toBe(true);
    expect(await store.request(B, "one@example.com", at(29), at(-31), 1, at(-1))).toBe(false);
    expect(await store.request(B, "one@example.com", at(30), at(-30), 1, at(0))).toBe(true);
    expect((await seen("org-b", "staff")).map((r) => r.ended_by)).toEqual(["newer", null]);
  });

  it("opens in its own organisation, before its time, once", async () => {
    expect(await store.usable(B, HASH, at(3))).toBe(false);
    expect(await store.complete(B, HASH, "new", at(3))).toBeNull();
    expect(await store.usable(A, HASH, at(60))).toBe(false);
    expect(await store.complete(A, HASH, "new", at(60))).toBeNull();
    const learners = new PracticeStore(sql);
    await learners.createSession("l-1", "s-1", at(10_000));
    const push = (org: OrgId, learner: string) => new PrepEngageStore(sql).addPush({ orgId: org, actor: "staff" }, learner, { endpoint: `https://push.test/${learner}`, p256dh: "k", auth: "a" }, null);
    const pushes = (org: OrgId, learner: string) => new PrepEngageStore(sql).pushes({ orgId: org, actor: "staff" }, learner);
    await push(A, "l-1");
    await push(B, "l-2");
    expect(await store.complete(A, HASH, "new", at(3))).toMatchObject({ learner: { id: "l-1", emailVerified: true }, newlyVerified: true, ended: ["s-1"] });
    expect(await store.complete(A, HASH, "newer", at(4))).toBeNull();
    // The address was never confirmed: the browser that got this account's notices may be another person's.
    expect([(await pushes(A, "l-1")).length, (await pushes(B, "l-2")).length]).toEqual([0, 1]);
    // A sign-in that checked the old password just before the reset leaves no session.
    expect(await learners.createSession("l-1", "s-2", at(10_000), "old")).toBe(false);
    expect(await learners.learnerForSession("s-2", T0)).toBeNull();
    expect(await learners.createSession("l-1", "s-3", at(10_000), "new")).toBe(true);
    expect((await sql.query<{ password_hash: string }>(`SELECT password_hash FROM learners WHERE id = 'l-2'`))[0]!.password_hash).toBe("old");
  });
});
