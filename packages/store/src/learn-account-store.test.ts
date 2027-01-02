import { PGlite } from "@electric-sql/pglite";
import { DEFAULT_PREFERENCES, type OrgId } from "@parikshaa/core";
import { afterEach, beforeAll, beforeEach, describe, expect, it } from "vitest";
import { LEARN_ACCOUNT_DATA, LearnAccountStore } from "./learn-account-store.js";
import { EXPORT_LEFT_OUT, EXPORT_TABLES, exportLearner } from "./learn-export-store.js";
import { migrate } from "./migrate.js";
import { pgliteExecutor, type SqlExecutor, type TransactionSettings } from "./sql.js";

/** Migration 0104 and its store: preferences, sign-ins and sessions; and a learner's download over every older table. */

let db: PGlite;
let sql: SqlExecutor;
let store: LearnAccountStore;
const A = "org-a" as OrgId;
const NOW = new Date("2026-12-23T10:00:00Z");
const days = (n: number) => new Date(NOW.getTime() - n * 86_400_000);
const scope = (org: string, actor: string, learner = ""): TransactionSettings => ({ "parikshaa.org_id": org, "parikshaa.actor": actor, "parikshaa.attempt_id": "", "parikshaa.learner_id": learner });

/** Migrated once: each test starts from a copy. */
let migrated: Blob;
beforeAll(async () => {
  const template = new PGlite();
  await migrate(pgliteExecutor(template));
  migrated = await template.dumpDataDir("none");
  await template.close();
}, 120_000);
beforeEach(async () => {
  db = new PGlite({ loadDataDir: migrated });
  sql = pgliteExecutor(db);
  await sql.exec(`
    INSERT INTO organisations (id, name) VALUES ('org-a', 'A'), ('org-b', 'B');
    INSERT INTO learners (id, org_id, email, name, password_hash) VALUES ('l-1', 'org-a', 'a@x.test', 'Asha', 'hash-1'), ('l-2', 'org-a', 'b@x.test', 'Bina', '!');
    INSERT INTO practice_sites (org_id, slug, title, open) VALUES ('org-a', 'site-a', 'A', true);
  `);
  await db.exec("SET ROLE parikshaa_app");
  store = new LearnAccountStore(sql);
}, 60_000);
afterEach(() => db.close());

const signIn = (id: string, learner: string, at: Date) => store.recordSignIn(A, learner, { id: `session-${id}-0000000`, method: "password", device: "Chrome on Windows", networkHash: "abcdef012345", at });

describe("preferences", () => {
  it("are the learner's own, saved whole, the last save standing", async () => {
    expect(await store.preferences(A, "l-1")).toBeNull();
    await store.savePreferences(A, "l-1", { ...DEFAULT_PREFERENCES, theme: "light" }, days(1));
    await Promise.all([1, 2].map(() => store.savePreferences(A, "l-1", { ...DEFAULT_PREFERENCES, theme: "dark", hideCompanies: true }, NOW)));
    expect(await store.preferences(A, "l-1")).toEqual({ preferences: { ...DEFAULT_PREFERENCES, theme: "dark", hideCompanies: true }, updatedAt: NOW.toISOString() });
    expect(await store.preferences(A, "l-2")).toBeNull();
  });

  it("cannot be read or written as another learner, or from another organisation", async () => {
    await store.savePreferences(A, "l-1", DEFAULT_PREFERENCES, NOW);
    const read = (s: TransactionSettings) => sql.transaction((tx) => tx.query(`SELECT learner_id FROM learn_preferences`), s);
    expect(await read(scope("org-a", "learner", "l-1"))).toHaveLength(1);
    expect(await read(scope("org-a", "learner", "l-2"))).toEqual([]);
    expect(await read(scope("org-b", "staff"))).toEqual([]);
    await expect(sql.transaction((tx) => tx.query(`INSERT INTO learn_preferences (org_id, learner_id, prefs) VALUES ('org-a', 'l-2', '{}')`), scope("org-a", "learner", "l-1"))).rejects.toThrow(/row-level security/);
  });
});

describe("sessions and sign-ins", () => {
  const session = (hash: string, learner: string, at: Date, until: Date) => sql.query(`INSERT INTO learner_sessions (token_hash, learner_id, created_at, expires_at) VALUES ($1, $2, $3, $4)`, [hash, learner, at, until]);

  it("lists the learner's open sessions first and ends only theirs", async () => {
    await session("h-1", "l-1", days(100), new Date(NOW.getTime() + 1000));
    await session("h-2", "l-1", days(1), new Date(NOW.getTime() + 1000));
    await session("h-old", "l-1", days(200), days(170));
    await session("h-other", "l-2", days(1), new Date(NOW.getTime() + 1000));
    expect((await store.sessions(A, "l-1", days(90), NOW)).map((s) => s.tokenHash)).toEqual(["h-2", "h-1"]);
    expect(await store.sessions("org-b" as OrgId, "l-1", days(90), NOW)).toEqual([]);
    expect(await store.endSessions("l-1", ["h-1", "h-other"])).toEqual(["h-1"]);
    expect(await store.endOtherSessions("l-2", "h-other")).toEqual([]);
  });

  it("ends only the sessions older than a new one, so two sign-ins at once leave one", async () => {
    const until = new Date(NOW.getTime() + 1000);
    await session("h-1", "l-1", days(2), until);
    await session("h-2", "l-1", NOW, until);
    await session("h-3", "l-1", NOW, until);
    await session("h-other", "l-2", days(3), until);
    expect([...(await store.endOlderSessions("l-1", "h-3"))].sort()).toEqual(["h-1", "h-2"]);
    expect(await store.endOlderSessions("l-1", "h-2")).toEqual([]);
    expect(await store.endOlderSessions("l-1", "h-other")).toEqual([]);
  });

  it("changes a password only over the one checked, and ends the other sessions with it", async () => {
    await session("h-1", "l-1", days(1), new Date(NOW.getTime() + 1000));
    await session("h-2", "l-1", days(1), new Date(NOW.getTime() + 1000));
    expect(await store.changePassword(A, "l-1", "hash-wrong", "hash-2", "h-1")).toBeNull();
    expect(await store.changePassword(A, "l-1", "hash-1", "hash-2", "h-1")).toEqual(["h-2"]);
    expect((await store.passwordHash(A, "l-1"))?.hash).toBe("hash-2");
    // A second change that checked the old password loses.
    expect(await store.changePassword(A, "l-1", "hash-1", "hash-3", "h-2")).toBeNull();
  });

  it("keeps a sign-in once, tells its end, and forgets the old and, asked to, all", async () => {
    await signIn("a", "l-1", NOW);
    await signIn("a", "l-1", NOW);
    await signIn("b", "l-1", days(91));
    await signIn("c", "l-2", NOW);
    await store.endSignIns(A, "l-1", ["session-a-0000000", "session-c-0000000"], "removed");
    expect(await store.signIns(A, "l-1", days(90))).toMatchObject([{ id: "session-a-0000000", device: "Chrome on Windows", endedReason: "removed" }]);
    expect((await store.signIns(A, "l-2", days(90)))[0]!.endedReason).toBeNull();
    expect(await store.siteOrgs()).toEqual([A]);
    expect(await store.forgetSignIns(A, days(90))).toBe(1);
    expect(await store.forgetSignIns(A, null)).toBe(2);
    await expect(sql.transaction((tx) => tx.query(`DELETE FROM learn_sign_ins`).then(() => tx.query(`INSERT INTO learn_sign_ins (org_id, id, learner_id, method, device, network_hash) VALUES ('org-a', 'session-x-0000000', 'l-1', 'password', 'x', 'abcdef012345')`)), scope("org-a", "learner", "l-1"))).rejects.toThrow(/row-level security/);
  });
});

describe("a learner's rows", () => {
  it("go with the account and are in the download, theirs alone", async () => {
    await store.savePreferences(A, "l-1", DEFAULT_PREFERENCES, NOW);
    await signIn("a", "l-1", NOW);
    await signIn("c", "l-2", NOW);
    await sql.transaction(async (tx) => {
      expect(await LEARN_ACCOUNT_DATA.read(tx, A, "l-1")).toMatchObject({ preferences: { theme: null }, signIns: [{ device: "Chrome on Windows" }] });
      await LEARN_ACCOUNT_DATA.erase(tx, A, "l-1");
      expect(await LEARN_ACCOUNT_DATA.read(tx, A, "l-1")).toBeNull();
      expect(await LEARN_ACCOUNT_DATA.read(tx, A, "l-2")).not.toBeNull();
    }, scope("org-a", "staff"));
  });

  it("the download reads every older table that names a learner, or says why not", async () => {
    const tables = await sql.query<{ table_name: string }>(`SELECT c.table_name FROM information_schema.columns c JOIN pg_tables t ON t.tablename = c.table_name AND t.schemaname = 'public' WHERE c.table_schema = 'public' AND c.column_name = 'learner_id'`);
    // The stage tests' two tables and the battles' carry an older name, but are their lane's own part (learn-stage-tests-store.ts, learn-battles-store.ts).
    const parts = ["prep_checkpoint_attempts", "prep_checkpoint_submissions", "prep_battle_players"];
    const known = new Set([...EXPORT_TABLES.map((t) => t.table), ...Object.keys(EXPORT_LEFT_OUT), ...parts]);
    // The newer tables are their lanes' own (learner-data.ts); each lane tests its part.
    const older = tables.map((t) => t.table_name).filter((t) => /^(prep|practice|contest|integrity|learner)_/.test(t));
    expect(older.length).toBeGreaterThan(30);
    expect(older.filter((t) => !known.has(t))).toEqual([]);
    expect(new Set(EXPORT_TABLES.map((t) => t.key)).size).toBe(EXPORT_TABLES.length);

    await sql.transaction((tx) => tx.query(`INSERT INTO prep_notes (org_id, learner_id, ref_kind, ref_id, title, body) VALUES ('org-a', 'l-1', 'topic', 'graphs', 'Graphs', 'Mine'), ('org-a', 'l-2', 'topic', 'graphs', 'Graphs', 'Not mine')`), scope("org-a", "staff"));
    // Every query of the list runs, and only this learner's rows come.
    const out = await exportLearner(sql, A, "l-1");
    expect(out).toMatchObject({ records: { notes: [{ kind: "topic", body: "Mine" }] }, parts: {}, cut: [] });
    expect(JSON.stringify(out)).not.toContain("Not mine");
  });

  it("holds the newest of a learner's drafts with their code, and names the rest without it", async () => {
    await sql.transaction(async (tx) => {
      await tx.query(`INSERT INTO practice_problems (org_id, id, slug, title, question, difficulty) SELECT 'org-a', 'd-' || n, 'draft-' || n, 'Draft', '{"kind": "code"}', 'easy' FROM generate_series(1, 42) n`);
      await tx.query(`INSERT INTO learn_code_drafts (org_id, learner_id, problem_id, source, updated_at) SELECT 'org-a', 'l-1', 'd-' || n, repeat('x', 262144), timestamptz '2026-12-01' + n * interval '1 minute' FROM generate_series(1, 42) n`);
    }, scope("org-a", "staff"));
    const drafts = (await exportLearner(sql, A, "l-1")).parts["codeDrafts"] as { problem: string; source: string | null }[];
    expect(drafts.map((d) => d.problem)).toEqual(Array.from({ length: 42 }, (_, i) => `draft-${42 - i}`));
    expect(drafts.map((d) => d.source !== null)).toEqual(drafts.map((_, i) => i < 38));
  });

  it("stops at its size with the newest rows, and names each list it cut", async () => {
    await sql.transaction(async (tx) => {
      await tx.query(`INSERT INTO practice_problems (org_id, id, slug, title, question, difficulty) VALUES ('org-a', 'p-1', 'two-sum', 'Two sum', '{"kind": "code"}', 'easy')`);
      await tx.query(`INSERT INTO practice_submissions (org_id, id, learner_id, problem_id, answer, status, created_at)
        SELECT 'org-a', 's-' || n, 'l-1', 'p-1', n || repeat('x', 1000), 'passed', timestamptz '2026-12-01' + n * interval '1 minute' FROM generate_series(1, 120) n`);
      await tx.query(`INSERT INTO prep_notes (org_id, learner_id, ref_kind, ref_id, title, body, updated_at)
        SELECT 'org-a', 'l-1', 'topic', 't-' || n, 'Note ' || n, repeat('y', 1000), timestamptz '2026-12-01' + n * interval '1 minute' FROM generate_series(1, 200) n`);
    }, scope("org-a", "staff"));
    const all = await exportLearner(sql, A, "l-1");
    expect([all.records["submissions"]!.length, all.records["notes"]!.length, all.cut]).toEqual([120, 200, []]);
    const out = await exportLearner(sql, A, "l-1", 60_000);
    expect(out.cut).toEqual(["submissions", "notes"]);
    const kept = out.records["submissions"]!;
    expect(kept.length).toBeGreaterThan(40);
    expect(String(kept[0]!["answer"])).toMatch(/^120x/);
    expect(out.records["notes"]![0]).toMatchObject({ title: "Note 200" });
    // Each list to the size, and all of them together to twice that.
    for (const rows of Object.values(out.records)) expect(JSON.stringify(rows).length).toBeLessThan(62_000);
  });
});
