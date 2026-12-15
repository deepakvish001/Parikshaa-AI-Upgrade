import { PGlite } from "@electric-sql/pglite";
import { EMPTY_ANNOUNCEMENT, type AnnouncementDraft, type OrgId } from "@parikshaa/core";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { AnnouncementChanged, LearnAnnouncementStore } from "./learn-announcement-store.js";
import { migrate } from "./migrate.js";
import { PracticeStore, practiceLearner, practiceStaff } from "./practice-store.js";
import { pgliteExecutor, type SqlExecutor, type TransactionSettings } from "./sql.js";

/** Migration 0098 and its store: Learn's announcements, read in any scope, written by staff; a learner's own "closed". */

let db: PGlite;
let sql: SqlExecutor;
let store: LearnAnnouncementStore;
const A = "org-a" as OrgId;
const B = "org-b" as OrgId;
let n = 0;

const draft = (change: Partial<AnnouncementDraft> = {}): AnnouncementDraft => ({ ...EMPTY_ANNOUNCEMENT, text: { en: "Contest on Sunday", hg: "Sunday ko contest", hi: "" }, ...change });

beforeEach(async () => {
  db = new PGlite();
  sql = pgliteExecutor(db);
  await migrate(sql);
  await sql.exec(`
    INSERT INTO organisations (id, name) VALUES ('org-a', 'A'), ('org-b', 'B');
    INSERT INTO learners (id, org_id, email, name, password_hash) VALUES ('l-1', 'org-a', 'a@x.test', 'Asha', '!'), ('l-2', 'org-a', 'b@x.test', 'Bina', '!');
  `);
  await db.exec("SET ROLE parikshaa_app");
  n = 0;
  store = new LearnAnnouncementStore(sql, { newId: () => `an-${++n}` });
});

afterEach(async () => {
  await db.close();
});

const scope = (org: string, actor: string, learner = ""): TransactionSettings => ({ "parikshaa.org_id": org, "parikshaa.actor": actor, "parikshaa.attempt_id": "", "parikshaa.learner_id": learner });

describe("migration 0098: Learn's announcements", () => {
  it("keeps what staff write, read by the organisation's learners and visitors, and no one else's", async () => {
    const made = await store.create(A, draft({ link: { href: "/practice/nit/contests", label: { en: "Open", hg: "", hi: "" } }, startsAt: "2026-12-14T00:00:00.000Z" }), "Ravi");
    expect(made).toMatchObject({ id: "an-1", version: 1, updatedBy: "Ravi", text: { en: "Contest on Sunday" }, link: { href: "/practice/nit/contests" }, startsAt: "2026-12-14T00:00:00.000Z", endsAt: null });
    expect(await store.list(practiceLearner(A, null))).toHaveLength(1);
    expect(await store.list(practiceLearner(A, "l-1"))).toHaveLength(1);
    expect(await store.list(practiceStaff(B))).toEqual([]);
    expect(await store.count(A)).toBe(1);
    expect(made?.createdAt).toMatch(/^\d{4}-\d\d-\d\dT/);
  });

  it("writes none past the limit, counted in the same save, other organisations apart", async () => {
    expect(await store.create(A, draft(), "Ravi", 2)).not.toBeNull();
    const both = await Promise.all([store.create(A, draft(), "Ravi", 2), store.create(A, draft(), "Ravi", 2)]);
    expect(both.filter((a) => a !== null)).toHaveLength(1);
    expect(await store.count(A)).toBe(2);
    expect(await store.create(B, draft(), "Ravi", 2)).not.toBeNull();
  });

  it("gives only those on and not over as current", async () => {
    await store.create(A, draft(), "Ravi");
    await store.create(A, draft({ enabled: false }), "Ravi");
    await store.create(A, draft({ endsAt: "2026-12-15T00:00:00.000Z" }), "Ravi");
    await store.create(A, draft({ startsAt: "2026-12-20T00:00:00.000Z" }), "Ravi");
    expect((await store.current(practiceLearner(A, null), new Date("2026-12-15T10:00:00Z"))).map((a) => a.id)).toEqual(["an-1", "an-4"]);
  });

  it("updates from the version read, refuses an older one, and deletes", async () => {
    await store.create(A, draft(), "Ravi");
    const saved = await store.update(A, "an-1", draft({ audience: "signed_in" }), "Asha", 1);
    expect(saved?.before.audience).toBe("all");
    expect(saved?.after).toMatchObject({ audience: "signed_in", version: 2, updatedBy: "Asha" });
    expect(saved?.after.createdAt).toBe(saved?.before.createdAt);
    await expect(store.update(A, "an-1", draft(), "Ravi", 1)).rejects.toBeInstanceOf(AnnouncementChanged);
    expect(await store.update(A, "an-9", draft(), "Ravi", 1)).toBeNull();
    expect(await store.update(B, "an-1", draft(), "Ravi", 2)).toBeNull();
    expect(await store.remove(B, "an-1")).toBe(false);
    expect(await store.remove(A, "an-1")).toBe(true);
    expect(await store.list(practiceStaff(A))).toEqual([]);
  });

  it("keeps each learner's closed ones as theirs, gone with the announcement and with the learner", async () => {
    await store.create(A, draft(), "Ravi");
    await store.create(A, draft(), "Ravi");
    expect(await store.dismiss(A, "l-1", "an-1")).toBe(true);
    expect(await store.dismiss(A, "l-1", "an-1")).toBe(true);
    expect(await store.dismiss(A, "l-1", "nope")).toBe(false);
    expect([...(await store.dismissed(A, "l-1", ["an-1", "an-2"]))]).toEqual(["an-1"]);
    expect([...(await store.dismissed(A, "l-2", ["an-1", "an-2"]))]).toEqual([]);
    // Another learner cannot read or write the first one's.
    expect(await sql.transaction((tx) => tx.query(`SELECT * FROM learn_announcement_dismissals`), scope("org-a", "learner", "l-2"))).toEqual([]);
    await expect(
      sql.transaction((tx) => tx.query(`INSERT INTO learn_announcement_dismissals (org_id, announcement_id, learner_id) VALUES ('org-a', 'an-2', 'l-1')`), scope("org-a", "learner", "l-2")),
    ).rejects.toThrow();
    await new PracticeStore(sql).eraseLearner(A, "l-1");
    expect([...(await store.dismissed(A, "l-1", ["an-1"]))]).toEqual([]);
    await store.dismiss(A, "l-2", "an-2");
    await store.remove(A, "an-2");
    expect([...(await store.dismissed(A, "l-2", ["an-2"]))]).toEqual([]);
  });

  it("lets only the organisation's staff write announcements", async () => {
    const write = (org: string, actor: string) =>
      sql.transaction((tx) => tx.query(`INSERT INTO learn_announcements (org_id, id, text, audience, dismissible, enabled, updated_by) VALUES ('org-a', 'x', '{"en":"a"}', 'all', true, true, 'x')`), scope(org, actor));
    await expect(write("org-a", "learner")).rejects.toThrow();
    await expect(write("org-b", "staff")).rejects.toThrow();
    await write("org-a", "staff");
    await sql.transaction((tx) => tx.query(`DELETE FROM learn_announcements`), scope("org-a", "learner", "l-1"));
    expect(await store.list(practiceStaff(A))).toHaveLength(1);
    // An end before its start is refused by the table too.
    await expect(store.create(A, draft({ startsAt: "2026-12-20T00:00:00.000Z", endsAt: "2026-12-19T00:00:00.000Z" }), "Ravi")).rejects.toThrow();
  });
});
