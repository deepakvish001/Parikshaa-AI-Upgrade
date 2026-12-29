import { copyFile, mkdtemp, readdir, readFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { PGlite } from "@electric-sql/pglite";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { RESERVED_USERNAMES, type OrgId } from "@parikshaa/core";
import { MIGRATIONS_DIR, migrate } from "./migrate.js";
import { PracticeStore } from "./practice-store.js";
import { PrepCommunityStore, UsernameTaken, UsernameTooSoon } from "./prep-community-store.js";
import { pgliteExecutor, type SqlExecutor, type TransactionSettings } from "./sql.js";

/** Migration 0125 (one username for one person on every site) over a database where two sites have the same names. */
const A = "org-a" as OrgId;
const B = "org-b" as OrgId;
let db: PGlite;
let sql: SqlExecutor;
let store: PrepCommunityStore;
const staff = (org: string): TransactionSettings => ({ "parikshaa.org_id": org, "parikshaa.actor": "staff", "parikshaa.attempt_id": "", "parikshaa.learner_id": "" });
const DAY = 86_400_000;
const NOW = Date.parse("2026-12-29T06:00:00Z");
const save = (org: OrgId, learnerId: string, username: string, days = 0) => store.saveProfile(org, { learnerId, username, public: true, bio: "" }, { at: new Date(NOW + days * DAY), waitMs: 30 * DAY });
const nameOf = async (org: OrgId, learnerId: string) => (await store.profile(org, { learnerId }))?.username;

beforeAll(async () => {
  db = new PGlite();
  sql = pgliteExecutor(db);
  const dir = await mkdtemp(join(tmpdir(), "parikshaa-0125-"));
  for (const f of (await readdir(MIGRATIONS_DIR)).filter((name) => name.endsWith(".sql") && name < "0125").sort()) await copyFile(join(MIGRATIONS_DIR, f), join(dir, f));
  await migrate(sql, dir);
  await sql.exec(`
    INSERT INTO organisations (id, name) VALUES ('org-a', 'A'), ('org-b', 'B');
    INSERT INTO learners (org_id, id, email, name, password_hash, created_at) VALUES
      ('org-a', 'a1', 'a1@x.test', 'A1', 'x', '2026-01-01'), ('org-b', 'b1', 'b1@x.test', 'B1', 'x', '2026-02-01'),
      ('org-a', 'a2', 'a2@x.test', 'A2', 'x', '2026-01-02'), ('org-b', 'b2', 'b2@x.test', 'B2', 'x', '2026-02-02'),
      ('org-a', 'a3', 'a3@x.test', 'A3', 'x', '2026-01-03'), ('org-a', 'a4', 'a4@x.test', 'A4', 'x', '2026-01-04'),
      ('org-a', 'a5', 'a5@x.test', 'A5', 'x', '2026-01-05'), ('org-b', 'b5', 'b5@x.test', 'B5', 'x', '2026-02-05'),
      ('org-a', 'n1', 'n1@x.test', 'N1', 'x', '2026-03-01'), ('org-b', 'n2', 'n2@x.test', 'N2', 'x', '2026-03-01'), ('org-a', 'n3', 'n3@x.test', 'N3', 'x', '2026-03-01'), ('org-a', 'n4', 'n4@x.test', 'N4', 'x', '2026-03-01');
    INSERT INTO prep_profiles (org_id, learner_id, username, public) VALUES
      ('org-a', 'a1', 'asha', false), ('org-b', 'b1', 'asha', true), ('org-a', 'a2', 'ravi', false), ('org-b', 'b2', 'ravi', false),
      ('org-a', 'a3', 'ravi-2', false), ('org-a', 'a4', 'admin', true), ('org-a', 'a5', '${"m".repeat(30)}', false), ('org-b', 'b5', '${"m".repeat(30)}', false);
  `);
  await migrate(sql);
  await db.exec("SET ROLE parikshaa_app");
  store = new PrepCommunityStore(sql);
}, 90_000);
afterAll(() => db.close());

describe("migration 0125: the names already chosen", () => {
  it("stay with an open profile, then with the older account; the other is numbered past every name there is", async () => {
    expect([await nameOf(A, "a1"), await nameOf(B, "b1")]).toEqual(["asha-2", "asha"]);
    expect([await nameOf(A, "a2"), await nameOf(B, "b2"), await nameOf(A, "a3")]).toEqual(["ravi", "ravi-3", "ravi-2"]);
    expect([await nameOf(A, "a5"), await nameOf(B, "b5")]).toEqual(["m".repeat(30), `${"m".repeat(28)}-2`]);
    // A name that is an address of ours is nobody's.
    expect(await nameOf(A, "a4")).toBe("admin-2");
  });

  it("are found at the site's older address by the name they had there, whoever has it now", async () => {
    expect(await store.usernameHere(A, "asha")).toEqual({ orgId: A, learnerId: "a1", username: "asha-2" });
    expect(await store.usernameHere(B, "asha")).toMatchObject({ learnerId: "b1" });
    expect(await store.usernameOwner("asha")).toMatchObject({ orgId: B, learnerId: "b1" });
    expect(await store.usernameHere(A, "ravi-3")).toBeNull();
    expect(await store.usernameState(A, "a1", 30 * DAY, new Date(NOW))).toEqual({ changesFrom: null, was: "asha" });
  });

  it("are held to the list the server refuses", async () => {
    const text = await readFile(join(MIGRATIONS_DIR, "0125_one_username.sql"), "utf8");
    const list = [.../ARRAY\[([\s\S]*?)\];/.exec(text)![1]!.matchAll(/'([^']+)'/g)].map((m) => m[1]);
    expect(list).toEqual([...RESERVED_USERNAMES]);
  });
});

describe("a username", () => {
  it("is one learner's on every site, of two who ask at once too", async () => {
    await expect(save(A, "n1", "ravi-3")).rejects.toBeInstanceOf(UsernameTaken);
    const asked = await Promise.allSettled([save(A, "n1", "meera"), save(B, "n2", "meera"), save(A, "n3", "meera")]);
    expect(asked.filter((r) => r.status === "fulfilled")).toHaveLength(1);
    for (const r of asked) if (r.status === "rejected") expect(r.reason).toBeInstanceOf(UsernameTaken);
  });

  it("changes once in 30 days, stays theirs after, and may be taken back by them alone", async () => {
    await save(A, "a2", "ravi-k");
    await expect(save(A, "a2", "ravi-x", 29)).rejects.toBeInstanceOf(UsernameTooSoon);
    // Saving the same name is no change.
    await save(A, "a2", "ravi-k", 29);
    expect(await store.usernameState(A, "a2", 30 * DAY, new Date(NOW))).toEqual({ changesFrom: new Date(NOW + 30 * DAY).toISOString(), was: null });
    await expect(save(B, "b2", "ravi")).rejects.toBeInstanceOf(UsernameTaken);
    expect(await nameOf(B, "b2")).toBe("ravi-3");
    expect(await store.usernameOwner("ravi")).toEqual({ orgId: A, learnerId: "a2", username: "ravi-k" });
    await save(A, "a2", "ravi", 30);
    expect(await store.usernameOwner("ravi-k")).toMatchObject({ username: "ravi" });
  });

  it("is nobody's after its account is deleted, and nothing says whose it was", async () => {
    await save(A, "n4", "gone-soon");
    await save(A, "n4", "gone", 1);
    await new PracticeStore(sql).eraseLearner(A, "n4");
    for (const name of ["gone", "gone-soon"]) {
      expect(await store.usernameOwner(name)).toBeNull();
      await expect(save(B, "b1", name, 60)).rejects.toBeInstanceOf(UsernameTaken);
    }
    await db.exec("RESET ROLE");
    expect((await db.query(`SELECT org_id, learner_id FROM prep_usernames WHERE username LIKE 'gone%'`)).rows).toEqual([{ org_id: null, learner_id: null }, { org_id: null, learner_id: null }]);
    await db.exec("SET ROLE parikshaa_app");
  });

  it("is written by the profile alone: the app reads its own site's names and changes none", async () => {
    const run = (q: string, org: string) => sql.transaction((tx) => tx.query<{ username: string }>(q), staff(org));
    expect((await run(`SELECT username FROM prep_usernames`, "org-b")).map((r) => r.username)).not.toContain("ravi");
    for (const q of [`DELETE FROM prep_usernames`, `UPDATE prep_usernames SET left_at = now()`, `INSERT INTO prep_usernames (username, org_id, learner_id) VALUES ('free', 'org-a', 'a1')`]) await expect(run(q, "org-a"), q).rejects.toThrow(/permission denied/);
    // A server of the version before this one writes the profile itself, and is held to the same names.
    await expect(run(`UPDATE prep_profiles SET username = 'asha' WHERE learner_id = 'a1'`, "org-a")).rejects.toThrow(/taken/);
  });
});
