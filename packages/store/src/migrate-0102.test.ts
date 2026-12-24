import { copyFile, mkdtemp, readdir } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { PGlite } from "@electric-sql/pglite";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import type { OrgId } from "@parikshaa/core";
import { LearnDiscussionStore } from "./learn-discussion-store.js";
import { LEARN_SOCIAL_DATA, LearnSocialStore } from "./learn-social-store.js";
import { MIGRATIONS_DIR, migrate } from "./migrate.js";
import { pgliteExecutor, type SqlExecutor, type TransactionSettings } from "./sql.js";

/**
 * Migration 0102: the leaderboard's members and points, and discussion's replies, likes, reports and mutes
 * (docs/learn/launch/tp2/TP2-PLAN.md §4.2), with the store's rules that rest on them.
 */

const A = "org-a" as OrgId;
let db: PGlite;
let sql: SqlExecutor;
const scope = (org: string, actor: string, learner = ""): TransactionSettings => ({ "parikshaa.org_id": org, "parikshaa.actor": actor, "parikshaa.attempt_id": "", "parikshaa.learner_id": learner });
const staff = scope("org-a", "staff");
const as = (learner: string) => scope("org-a", "learner", learner);
const run = (q: string, s: TransactionSettings = staff) => sql.transaction((tx) => tx.query(q), s);
const rows = <T>(q: string, s: TransactionSettings = staff) => sql.transaction((tx) => tx.query<T>(q), s);

const SEED = `
  INSERT INTO organisations (id, name) VALUES ('org-a', 'A'), ('org-b', 'B');
  INSERT INTO learners (org_id, id, email, name, password_hash, created_at, email_verified_at, erased_at) VALUES
    ('org-a', 'l-1', 'one@example.com', 'One', 'x', '2026-01-01', now(), NULL), ('org-a', 'l-2', 'two@example.com', 'Two', 'x', '2026-01-01', now(), NULL),
    ('org-a', 'l-3', 'three@example.com', 'Three', 'x', '2026-01-01', now(), NULL), ('org-a', 'l-gone', 'x@erased.invalid', 'Deleted account', '!', '2026-01-01', NULL, now()),
    ('org-b', 'l-b', 'b@example.com', 'Bee', 'x', '2026-01-01', now(), NULL);
  INSERT INTO practice_problems (org_id, id, slug, title, question, difficulty, published) VALUES ('org-a', 'p-1', 'two-sum', 'Two sum', '{"kind": "code"}', 'easy', true), ('org-a', 'p-2', 'a-quiz', 'A quiz', '{"kind": "mcq"}', 'easy', true);
  INSERT INTO prep_lessons (org_id, id, slug, title, published) VALUES ('org-a', 'ls-1', 'arrays', 'Arrays', true);
`;

async function fresh(upTo?: string) {
  db = new PGlite();
  sql = pgliteExecutor(db);
  if (upTo === undefined) return migrate(sql);
  const dir = await mkdtemp(join(tmpdir(), "migrate-0102-"));
  for (const f of await readdir(MIGRATIONS_DIR)) if (f.endsWith(".sql") && f < upTo) await copyFile(join(MIGRATIONS_DIR, f), join(dir, f));
  return migrate(sql, dir);
}
const post = (id: string, by: string, parent: string | null = null, on = "problem_id", ref = "p-1") =>
  run(`INSERT INTO practice_comments (org_id, id, ${on}, parent_id, learner_id, author_name, body) VALUES ('org-a', '${id}', '${ref}', ${parent === null ? "NULL" : `'${parent}'`}, '${by}', 'Learner', 'Hello ${id}')`);

afterEach(async () => {
  await db.close();
});

const fence = "`".repeat(3);

describe("migration 0102 on what was there", () => {
  it("takes the account's name off every comment, and the words of accounts already deleted", async () => {
    await fresh("0102");
    await sql.exec(SEED);
    await sql.exec(`INSERT INTO practice_comments (org_id, id, problem_id, learner_id, author_name, body, hidden_at) VALUES
      ('org-a', 'c-1', 'p-1', 'l-1', 'One', 'Mine', NULL), ('org-a', 'c-2', 'p-1', 'l-gone', 'Old Name', 'Call me', NULL), ('org-a', 'c-3', 'p-1', 'l-2', 'Two', 'Hidden once', now()),
      ('org-a', 's-1', 'p-1', 'l-1', 'One', E'Mine:\\r\\n\\r\\n${fence}python\\nprint(1)\\n${fence}', NULL), ('org-a', 's-2', 'p-1', 'l-2', 'Two', E'  ~~~\\nx\\n~~~', NULL), ('org-a', 's-3', 'p-1', 'l-2', 'Two', 'Use ${fence} in a line', NULL)`);
    await migrate(sql);
    await db.exec("SET ROLE parikshaa_app");
    expect(await rows(`SELECT id, author_name, body, deleted_at IS NOT NULL AS deleted FROM practice_comments WHERE id LIKE 'c-%' ORDER BY id`)).toEqual([
      { id: "c-1", author_name: "Learner", body: "Mine", deleted: false },
      { id: "c-2", author_name: "Learner", body: "Deleted", deleted: true },
      { id: "c-3", author_name: "Learner", body: "Hidden once", deleted: false },
    ]);
    // Whole programs written before anyone could mark one are solutions; words with a bit of code are not.
    expect(await rows(`SELECT id FROM practice_comments WHERE spoiler ORDER BY id`)).toEqual([{ id: "s-1" }, { id: "s-2" }]);
    // An older API still writes and hides as it did.
    await run(`INSERT INTO practice_comments (org_id, id, problem_id, learner_id, author_name, body) VALUES ('org-a', 'c-4', 'p-1', 'l-1', 'One', 'Old way')`, as("l-1"));
    await run(`UPDATE practice_comments SET hidden_at = now() WHERE id = 'c-4'`);
  });
});

describe("migration 0102", () => {
  let talk: LearnDiscussionStore;
  let social: LearnSocialStore;
  beforeEach(async () => {
    await fresh();
    await sql.exec(SEED);
    await db.exec("SET ROLE parikshaa_app");
    talk = new LearnDiscussionStore(sql);
    social = new LearnSocialStore(sql);
  });

  it("keeps a post on one page, and replies one level deep on the same one", async () => {
    await post("t", "l-1");
    await post("r", "l-2", "t");
    await expect(post("rr", "l-1", "r")).rejects.toThrow(/reply belongs to a thread/);
    await expect(post("x", "l-1", "t", "lesson_id", "ls-1")).rejects.toThrow(/reply belongs to a thread/);
    await post("on-lesson", "l-1", null, "lesson_id", "ls-1");
    await expect(run(`INSERT INTO practice_comments (org_id, id, learner_id, author_name, body) VALUES ('org-a', 'n', 'l-1', 'Learner', 'Nowhere')`)).rejects.toThrow(/target_ok/);
    await expect(run(`UPDATE practice_comments SET parent_id = 'r' WHERE id = 'on-lesson'`)).rejects.toThrow();
  });

  it("lets a learner read what is up and their own, and write only as the old API did", async () => {
    for (const id of ["a", "b", "c", "d"]) await post(id, "l-1");
    await run(`UPDATE practice_comments SET hidden_at = now() WHERE id = 'b'`);
    await run(`UPDATE practice_comments SET held_at = now() WHERE id = 'c'`);
    await run(`UPDATE practice_comments SET deleted_at = now() WHERE id = 'd'`);
    const seen = async (who: string) => (await rows<{ id: string }>(`SELECT id FROM practice_comments ORDER BY id`, as(who))).map((r) => r.id).join("");
    expect([await seen("l-2"), await seen(""), await seen("l-1")]).toEqual(["a", "a", "abcd"]);
    await expect(run(`INSERT INTO practice_comments (org_id, id, problem_id, learner_id, author_name, body, like_count) VALUES ('org-a', 'z', 'p-1', 'l-1', 'x', 'Hi', 9)`, as("l-1"))).rejects.toThrow(/row-level security/);
    await expect(run(`INSERT INTO practice_comments (org_id, id, problem_id, learner_id, author_name, body, as_profile) VALUES ('org-a', 'z', 'p-1', 'l-1', 'x', 'Hi', true)`, as("l-1"))).rejects.toThrow(/row-level security/);
  });

  it("shows a learner only their own board row, points, reports and mutes, and lets them write none; another organisation none", async () => {
    await post("t", "l-1");
    await run(`INSERT INTO learn_board_members (org_id, learner_id, name, name_key, adult_at, notice_version) VALUES ('org-a', 'l-1', 'Owl', 'owl', now(), 1), ('org-a', 'l-2', 'Fox', 'fox', now(), 1)`);
    await run(`INSERT INTO learn_board_points VALUES ('org-a', 'l-1', '2026-12-21', 5), ('org-a', 'l-2', '2026-12-21', 6)`);
    await run(`INSERT INTO learn_comment_reports (org_id, comment_id, learner_id, reason) VALUES ('org-a', 't', 'l-2', 'rude'), ('org-a', 't', 'l-3', 'spam')`);
    await run(`INSERT INTO learn_mutes (org_id, id, learner_id, reason, ends_at, created_by) VALUES ('org-a', 'm', 'l-1', 'Rude to others', now() + interval '1 day', 'Mo')`);
    const count = async (table: string, s: TransactionSettings) => (await rows<{ n: number }>(`SELECT count(*)::int AS n FROM ${table}`, s))[0]!.n;
    for (const [table, one, two] of [["learn_board_members", 1, 1], ["learn_board_points", 1, 1], ["learn_comment_reports", 0, 1], ["learn_mutes", 1, 0]] as const) {
      expect([table, await count(table, as("l-1")), await count(table, as("l-2")), await count(table, as("")), await count(table, scope("org-b", "staff"))]).toEqual([table, one, two, 0, 0]);
    }
    await expect(run(`INSERT INTO learn_board_members (org_id, learner_id, name, name_key, adult_at, notice_version) VALUES ('org-a', 'l-3', 'Cat', 'cat', now(), 1)`, as("l-3"))).rejects.toThrow(/row-level security/);
    await run(`UPDATE learn_board_members SET name = 'Boss'`, as("l-1"));
    expect(await rows(`SELECT name FROM learn_board_members ORDER BY name`)).toEqual([{ name: "Fox" }, { name: "Owl" }]);
  });

  it("refuses rows that make no sense", async () => {
    await post("t", "l-1");
    const member = (name: string, more = "") => run(`INSERT INTO learn_board_members (org_id, learner_id, name, name_key, adult_at, notice_version${more === "" ? "" : ", hidden_at"}) VALUES ('org-a', 'l-1', '${name}', 'k', now(), 1${more})`);
    for (const bad of [" Owl", "O", "e\u0301a"]) await expect(member(bad), bad).rejects.toThrow();
    await expect(member("Owl", ", now()")).rejects.toThrow();
    await expect(run(`INSERT INTO learn_board_points VALUES ('org-a', 'l-1', '2026-12-21', 5)`)).rejects.toThrow(/foreign key/);
    await expect(run(`INSERT INTO learn_reactions (org_id, learner_id, kind, ref_id, value) VALUES ('org-a', 'l-2', 'comment', 't', -1)`)).rejects.toThrow(/comment_like/);
    await expect(run(`INSERT INTO learn_comment_reports (org_id, comment_id, learner_id, reason, resolved_at) VALUES ('org-a', 't', 'l-2', 'rude', now())`)).rejects.toThrow();
    await expect(run(`INSERT INTO learn_mutes (org_id, id, learner_id, reason, ends_at, created_by) VALUES ('org-a', 'm', 'l-1', 'no', now(), 'Mo')`)).rejects.toThrow();
    await db.exec("RESET ROLE");
    await expect(sql.exec(`INSERT INTO staff_users (org_id, id, email, name, password_hash, role) VALUES ('org-a', 's-1', 'm@a.test', 'Mo', 'x', 'moderator')`)).resolves.not.toThrow();
    await expect(sql.exec(`INSERT INTO staff_users (org_id, id, email, name, password_hash, role) VALUES ('org-a', 's-2', 'n@a.test', 'No', 'x', 'mod')`)).rejects.toThrow(/role_check/);
  });

  it("ranks those others may see alone: ties share a rank, and one who is hidden, erased or under 18 leaves no gap", async () => {
    await run(`INSERT INTO learn_board_members (org_id, learner_id, name, name_key, adult_at, notice_version, hidden_at, hidden_by, hidden_reason) VALUES
      ('org-a', 'l-1', 'Owl', 'owl', now(), 1, NULL, NULL, NULL), ('org-a', 'l-2', 'Fox', 'fox', now(), 1, NULL, NULL, NULL), ('org-a', 'l-3', 'Rude', 'rude', now(), 1, now(), 'Mo', 'Rude name'), ('org-a', 'l-gone', 'Ghost', 'ghost', now(), 1, NULL, NULL, NULL)`);
    await run(`INSERT INTO learn_board_points SELECT 'org-a', l, d::date, p FROM (VALUES ('l-1', '2026-12-21', 20), ('l-2', '2026-12-22', 20), ('l-3', '2026-12-21', 20), ('l-3', '2026-12-22', 20), ('l-gone', '2026-12-21', 9), ('l-1', '2026-12-20', 20)) AS x(l, d, p)`);
    const board = () => social.places(A, "2026-12-21", "2026-12-27");
    expect(await board()).toEqual({ members: 2, places: [{ learnerId: "l-2", rank: 1, name: "Fox", points: 20, days: 1 }, { learnerId: "l-1", rank: 1, name: "Owl", points: 20, days: 1 }] });
    // Leaving with a hide on keeps the row, without the name; joining again leaves the hide.
    await social.leave(A, "l-3", new Date(), 30);
    expect(await rows(`SELECT name, name_key FROM learn_board_members WHERE learner_id = 'l-3'`)).toEqual([{ name: "Learner", name_key: "l-3" }]);
    expect(await social.join(A, "l-3", "Nice", "nice", 1, new Date(), 30)).toBe("joined");
    expect((await social.member(A, "l-3"))!.hiddenReason).toBe("Rude name");
    expect((await board()).members).toBe(2);
    // Without one: the points and the name go at once, and the row with them once the name's thirty days are over.
    await social.leave(A, "l-1", new Date(), 30);
    expect(await rows(`SELECT name, name_key FROM learn_board_members WHERE learner_id = 'l-1'`)).toEqual([{ name: "Learner", name_key: "l-1" }]);
    expect(await rows(`SELECT 1 FROM learn_board_points WHERE learner_id = 'l-1'`)).toEqual([]);
    await social.leave(A, "l-2", new Date(Date.now() + 31 * 86_400_000), 30);
    expect(await rows(`SELECT 1 FROM learn_board_members WHERE learner_id = 'l-2' UNION ALL SELECT 2 FROM learn_board_points WHERE learner_id = 'l-2'`)).toEqual([]);
  });

  it("takes one name for one member, and changes it once in thirty days unless a moderator asked", async () => {
    const now = new Date("2026-12-23T00:00:00Z");
    expect(await social.join(A, "l-1", "Night Owl", "nightowl", 1, now, 30)).toBe("joined");
    expect(await social.join(A, "l-2", "night-owl", "nightowl", 1, now, 30)).toBe("name_taken");
    expect(await social.join(A, "l-1", "Night Owl", "nightowl", 1, now, 30)).toBe("same");
    expect(await social.join(A, "l-1", "Fox", "fox", 1, now, 30)).toBe("too_soon");
    expect(await social.askRename(A, "l-1")).toBe(true);
    expect(await social.join(A, "l-1", "Fox", "fox", 1, now, 30)).toBe("renamed");
    expect(await social.join(A, "l-1", "Cat", "cat", 1, new Date("2027-01-22T00:00:00Z"), 30)).toBe("renamed");
  });

  it("holds one who left to the name they had until its thirty days are over, and keeps nothing that names them", async () => {
    const day = (n: number) => new Date(Date.parse("2026-12-01T00:00:00Z") + n * 86_400_000);
    const join = (who: string, name: string, at: Date) => social.join(A, who, name, name.toLowerCase(), 1, at, 30);
    await join("l-1", "Owl", day(0));
    await social.leave(A, "l-1", day(1), 30);
    expect(JSON.stringify(await rows(`SELECT * FROM learn_board_members`))).not.toMatch(/owl/i);
    expect((await social.members(A, { limit: 10, from: "2026-12-01", to: "2026-12-31" })).members).toEqual([]);
    expect(await sql.transaction((tx) => LEARN_SOCIAL_DATA.read(tx, A, "l-1"), staff)).toMatchObject({ leaderboard: { leftAt: day(1).toISOString(), nameChosenAt: day(0).toISOString() } });
    expect(await join("l-1", "Fox", day(2))).toBe("other_name");
    expect(await join("l-1", "Owl", day(2))).toBe("joined");
    // Coming back does not start the thirty days again, and does not lose a moderator's wish for another name.
    expect(await social.member(A, "l-1")).toMatchObject({ name: "Owl", nameChangedAt: day(0).toISOString(), left: false });
    await run(`UPDATE learn_board_members SET rename_asked_at = '${day(3).toISOString()}'`);
    await social.leave(A, "l-1", day(4), 30);
    await join("l-1", "Owl", day(4));
    expect((await social.member(A, "l-1"))!.renameAsked).toBe(true);
    await social.leave(A, "l-1", day(5), 30);
    expect(await join("l-1", "Fox", day(5))).toBe("joined");
    expect(await social.member(A, "l-1")).toMatchObject({ name: "Fox", renameAsked: false, nameChangedAt: day(5).toISOString() });
    // The name is free for others at once; then they are not held to one they cannot have.
    await social.leave(A, "l-1", day(6), 30);
    expect(await join("l-2", "Fox", day(6))).toBe("joined");
    expect(await join("l-1", "Fox", day(7))).toBe("name_taken");
    expect(await join("l-1", "Cat", day(7))).toBe("joined");
    // The sweep deletes the row when the days are over, not before.
    await social.leave(A, "l-1", day(8), 30);
    const left = async () => (await rows(`SELECT 1 FROM learn_board_members WHERE learner_id = 'l-1'`)).length;
    await social.tidy(A, "2026-11-01", day(36), 30);
    expect(await left()).toBe(1);
    await social.tidy(A, "2026-11-01", day(38), 30);
    expect(await left()).toBe(0);
  });

  it("reads a member's work with their row locked, a week's gap or more between a problem's answers", async () => {
    await social.join(A, "l-1", "Owl", "owl", 1, new Date("2026-12-20T00:00:00Z"), 30);
    await run(`INSERT INTO practice_submissions (org_id, id, learner_id, problem_id, language, answer, status, passed, total, time_ms, memory_kb, created_at)
      SELECT 'org-a', 's-' || i, 'l-1', 'p-1', 'cpp', '{}', 'passed', 1, 1, 1, 1, '2026-12-14T05:00:00Z'::timestamptz + i * interval '1 minute' FROM generate_series(0, 299) i
      UNION ALL SELECT 'org-a', 's-week', 'l-1', 'p-1', 'cpp', '{}', 'passed', 1, 1, 1, 1, '2026-12-22T05:00:00Z'`);
    const seen: unknown[] = [];
    // One transaction, the lock first: an older total is never written over a newer one.
    const said: string[][] = [];
    const watched: SqlExecutor = { ...sql, transaction: (fn, s) => (said.push([]), sql.transaction((tx) => fn({ ...tx, query: (q: string, p?: readonly unknown[]) => (said.at(-1)!.push(q), tx.query(q, p)) } as SqlExecutor), s)) } as SqlExecutor;
    await new LearnSocialStore(watched).workOut(A, "l-1", "2026-12-14", "2026-12-23", () => new Map([["2026-12-22", 1]]));
    expect(said).toHaveLength(1);
    const order = ["FROM learn_board_members", "FROM practice_submissions", "INSERT INTO learn_board_points"].map((w) => said[0]!.findIndex((q) => q.includes(w)));
    expect(order).toEqual([...order].sort((a, b) => a - b));
    expect(order[0]).toBeGreaterThanOrEqual(0);
    expect(said[0]![order[0]!]).toContain("FOR UPDATE");
    const put = (n: number) => social.workOut(A, "l-1", "2026-12-14", "2026-12-23", (work) => (seen.push(work.solves), new Map([["2026-12-22", n]])));
    await put(5);
    expect(seen).toEqual([[{ problemId: "p-1", difficulty: "easy", code: true, passedAt: ["2026-12-14T05:00:00.000Z", "2026-12-22T05:00:00.000Z"] }]]);
    await put(3);
    expect(await rows(`SELECT points FROM learn_board_points`)).toEqual([{ points: 3 }]);
    await social.leave(A, "l-1", new Date("2026-12-23T00:00:00Z"), 30);
    await put(9);
    expect(seen).toHaveLength(2);
  });

  it("goes through every active member, a page at a time", async () => {
    await run(`INSERT INTO learn_board_members (org_id, learner_id, name, name_key, adult_at, notice_version, joined_at) VALUES ('org-a', 'l-1', 'Owl', 'owl', now(), 1, '2026-01-01'), ('org-a', 'l-2', 'Fox', 'fox', now(), 1, '2026-12-22'), ('org-a', 'l-3', 'Cat', 'cat', now(), 1, '2026-01-01')`);
    await run(`INSERT INTO prep_lessons_done (org_id, learner_id, lesson_id, done_at) VALUES ('org-a', 'l-1', 'ls-1', '2026-12-22')`);
    const since = new Date("2026-12-21T00:00:00Z");
    expect(await social.activeMembers(A, since, null, 1)).toEqual([{ learnerId: "l-1", joined: false }]);
    expect(await social.activeMembers(A, since, "l-1", 1)).toEqual([{ learnerId: "l-2", joined: true }]);
    expect(await social.activeMembers(A, since, "l-2", 1)).toEqual([]);
  });

  it("erases what a learner said, liked and reported, and counts again what they touched", async () => {
    const limits = { now: new Date(), aDay: 30, replies: 200 };
    const add = (who: string, id: string, parentId: string | null) => talk.add(A, who, { id, target: { kind: "problem", id: "p-1" }, parentId, body: `Post ${id}`, spoiler: false, asProfile: false, clientKey: `key-${id}-xx` }, limits);
    await add("l-1", "t", null);
    await add("l-2", "r", "t");
    await talk.like(A, "l-2", "t", true);
    await talk.report(A, "l-2", "t", "spam", "", { now: new Date(), aDay: 20, hold: 3 });
    await talk.report(A, "l-1", "r", "rude", "", { now: new Date(), aDay: 20, hold: 3 });
    expect(await sql.transaction((tx) => LEARN_SOCIAL_DATA.read(tx, A, "l-2"), staff)).toMatchObject({ posts: [{ on: "two-sum", body: "Post r" }], reports: [{ reason: "spam" }], leaderboard: null });
    expect(await rows(`SELECT like_count, reply_count FROM practice_comments WHERE id = 't'`)).toEqual([{ like_count: 1, reply_count: 1 }]);
    await sql.transaction((tx) => LEARN_SOCIAL_DATA.erase(tx, A, "l-2"), staff);
    expect(await rows(`SELECT id, body, like_count, reply_count, deleted_at IS NOT NULL AS gone FROM practice_comments ORDER BY id`)).toEqual([
      { id: "r", body: "Deleted", like_count: 0, reply_count: 0, gone: true },
      { id: "t", body: "Post t", like_count: 0, reply_count: 0, gone: false },
    ]);
    expect(await talk.summary(A)).toMatchObject({ open: 0 });
    expect(await sql.transaction((tx) => LEARN_SOCIAL_DATA.read(tx, A, "l-3"), staff)).toBeNull();
  });

  it("deletes points no period shows, and finishes an erasure an older server did", async () => {
    await run(`INSERT INTO learn_board_members (org_id, learner_id, name, name_key, adult_at, notice_version) VALUES ('org-a', 'l-gone', 'Ghost', 'ghost', now(), 1), ('org-a', 'l-1', 'Owl', 'owl', now(), 1)`);
    await run(`INSERT INTO learn_board_points VALUES ('org-a', 'l-1', '2026-10-01', 5), ('org-a', 'l-1', '2026-12-21', 6)`);
    await post("old", "l-gone");
    await social.tidy(A, "2026-11-23", new Date(), 30);
    expect(await rows(`SELECT learner_id FROM learn_board_members`)).toEqual([{ learner_id: "l-1" }]);
    expect(await rows(`SELECT points FROM learn_board_points`)).toEqual([{ points: 6 }]);
    expect(await rows(`SELECT body FROM practice_comments`)).toEqual([{ body: "Deleted" }]);
  });
});
