import { copyFile, mkdtemp, readdir } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { PGlite } from "@electric-sql/pglite";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import type { OrgId } from "@parikshaa/core";
import { LearnDiscussionStore } from "./learn-discussion-store.js";
import { LearnNoticeStore, NOTICE_WINDOW_MS, tellLearners, type Notice } from "./learn-notice-store.js";
import { MIGRATIONS_DIR, migrate } from "./migrate.js";
import { pgliteExecutor, type SqlExecutor, type TransactionSettings } from "./sql.js";

/** Migration 0112 over a database that already has discussions: nobody is told of old replies; a learner's rows are theirs; a message is one message. */

const ORG = "org-a" as OrgId;
const AT = new Date("2026-12-22T10:00:30.000Z");
const later = (ms: number) => new Date(AT.getTime() + ms);
let db: PGlite;
let sql: SqlExecutor;
let store: LearnNoticeStore;
const as = (actor: string, learner = "", org: string = ORG): TransactionSettings => ({ "parikshaa.org_id": org, "parikshaa.actor": actor, "parikshaa.attempt_id": "", "parikshaa.learner_id": learner });
const run = (q: string, s: TransactionSettings, params: unknown[] = []) => sql.transaction((tx) => tx.query<Record<string, unknown>>(q, params), s);
const tell = (learners: readonly string[], id: string, at: Date, kind: Notice["kind"] = "help") => sql.transaction((tx) => tellLearners(tx, ORG, learners, { id, kind, about: "status", refId: "r-1", outcome: "fixed" }, at), as("staff"));

beforeAll(async () => {
  db = new PGlite();
  sql = pgliteExecutor(db);
  const dir = await mkdtemp(join(tmpdir(), "parikshaa-0112-"));
  for (const f of (await readdir(MIGRATIONS_DIR)).filter((name) => name.endsWith(".sql") && name < "0112").sort()) await copyFile(join(MIGRATIONS_DIR, f), join(dir, f));
  await migrate(sql, dir);
  await sql.exec(`
    INSERT INTO organisations (id, name) VALUES ('org-a', 'A'), ('org-b', 'B');
    INSERT INTO learners (org_id, id, email, name, password_hash) VALUES ('org-a', 'l-1', 'one@example.com', 'One', 'x'), ('org-a', 'l-2', 'two@example.com', 'Two', 'x'), ('org-a', 'l-3', 'gone@example.com', 'Gone', 'x');
    UPDATE learners SET erased_at = now() WHERE id = 'l-3';
    INSERT INTO staff_users (id, org_id, email, name, role, password_hash) VALUES ('s-1', 'org-a', 's@a.test', 'Ravi', 'moderator', 'h');
    INSERT INTO prep_lessons (org_id, id, slug, title, body, est_minutes, published) VALUES ('org-a', 'le-1', 'queues', 'Queues', 'x', 5, true);
    INSERT INTO practice_comments (org_id, id, lesson_id, learner_id, author_name, body, created_at) VALUES ('org-a', 't-1', 'le-1', 'l-1', 'Learner', 'Why first in?', '2026-12-01T10:00:00Z');
    INSERT INTO practice_comments (org_id, id, lesson_id, parent_id, learner_id, author_name, body, created_at) VALUES ('org-a', 'c-1', 'le-1', 't-1', 'l-2', 'Learner', 'It is a line', '2026-12-01T11:00:00Z');`);
  await migrate(sql);
  await db.exec("SET ROLE parikshaa_app");
  store = new LearnNoticeStore(sql);
}, 90_000);
afterAll(async () => {
  await db.close();
});

describe("migration 0112", () => {
  it("counts no reply from before it, and every one after it, for each who wrote in the thread", async () => {
    const news = (id: string) => store.news(ORG, id, { reports: true, posts: true }, []);
    expect(await news("l-1")).toEqual({ reports: 0, posts: 0 });
    expect(await new LearnDiscussionStore(sql).addAsStaff(ORG, { id: "c-2", to: "c-1", staffUserId: "s-1", name: "Ravi", body: "Yes, a line", spoiler: false }, AT)).toBe("c-2");
    expect([(await news("l-1")).posts, (await news("l-2")).posts]).toEqual([1, 1]);
    // Read as far as the old reply is not read.
    expect(await store.threadSeen(ORG, "l-1", "t-1", "c-1")).toBe(true);
    expect((await news("l-1")).posts).toBe(1);
    expect(await store.threadSeen(ORG, "l-1", "t-1", "c-2")).toBe(true);
    expect([(await news("l-1")).posts, (await news("l-2")).posts]).toEqual([0, 1]);
    // While a contest runs with a problem its threads are not counted; a lesson's have no such time.
    expect((await store.news(ORG, "l-2", { reports: true, posts: true }, ["le-1"])).posts).toBe(1);
  });

  it("keeps each learner's choices to them, and the rest to the server", async () => {
    expect(await store.choose(ORG, "l-1", { replies: true })).toBe(true);
    expect(await store.choices(ORG, "l-1")).toEqual({ help: true, replies: true, decisions: false, editorials: false });
    await store.choose(ORG, "l-1", { help: false });
    expect(await store.choices(ORG, "l-1")).toMatchObject({ help: false, replies: true });
    expect(await store.choices(ORG, "l-2")).toMatchObject({ help: true, replies: false });
    expect(await store.choose(ORG, "l-3", { help: true })).toBe(false);
    expect(await run(`SELECT learner_id FROM learn_notice_prefs`, as("learner", "l-2"))).toEqual([]);
    expect(await run(`UPDATE learn_notice_prefs SET help = true RETURNING learner_id`, as("learner", "l-2"))).toEqual([]);
    await expect(run(`INSERT INTO learn_notice_prefs (org_id, learner_id) VALUES ('org-a', 'l-1') ON CONFLICT (org_id, learner_id) DO UPDATE SET help = true`, as("learner", "l-2"))).rejects.toThrow(/row-level security/);
    await tell(["l-2"], "status:x:1", AT);
    for (const table of ["learn_notices", "learn_thread_follows", "learn_notice_mails"]) {
      expect(await run(`SELECT 1 FROM ${table}`, as("learner", "l-2")), table).toEqual([]);
      expect(await run(`SELECT 1 FROM ${table}`, as("staff", "", "org-b")), table).toEqual([]);
    }
    await store.choose(ORG, "l-1", { help: true });
  });

  it("folds a window's notices into one message, taken once whoever asks, within the day's limit", async () => {
    await run(`DELETE FROM learn_notices`, as("staff"));
    await run(`UPDATE outbox SET status = 'skipped' WHERE purpose = 'learn_notice'`, as("staff"));
    // Twice the same, one more, one for an account that is gone; and one in the next window.
    await Promise.all([tell(["l-1", "l-3"], "status:a:1", AT), tell(["l-1", "l-3"], "status:a:1", AT)]);
    await tell(["l-1"], "status:a:2", later(60_000));
    await tell(["l-1"], "status:a:3", later(NOTICE_WINDOW_MS));
    const items = await run(`SELECT id, subject, send_after FROM outbox WHERE purpose = 'learn_notice' AND status = 'pending' ORDER BY send_after`, as("staff"));
    expect(items.map((i) => [i["subject"], (i["send_after"] as Date).toISOString()])).toEqual([
      [{ learnerId: "l-1" }, "2026-12-22T10:12:00.000Z"],
      [{ learnerId: "l-1" }, "2026-12-22T10:22:00.000Z"],
    ]);
    const [first, second] = items.map((i) => i["id"] as string) as [string, string];
    const at = { now: later(12 * 60_000), day: "2026-12-22", perDay: 1 };
    const both = await Promise.all([store.take(ORG, "l-1", first, at), store.take(ORG, "l-1", second, at)]);
    // One of them has all three; the other finds nothing left, so the limit is not asked.
    expect(both.map((b) => b.length).sort()).toEqual([0, 3]);
    const winner = both[0]!.length === 3 ? first : second;
    // The same item again (a try after a failure) has the same three.
    expect((await store.take(ORG, "l-1", winner, at)) as readonly Notice[]).toHaveLength(3);
    expect([await store.begin(ORG, winner, "emailed_at", AT), await store.begin(ORG, winner, "emailed_at", AT)]).toEqual([true, false]);
    await store.undo(ORG, winner, "emailed_at");
    expect(await store.begin(ORG, winner, "emailed_at", AT)).toBe(true);
    await tell(["l-1"], "status:a:4", later(13 * 60_000));
    expect(await store.take(ORG, "l-1", "another", at)).toBe("full");
    // The next day there is room; one that told nothing gives its place back; one a week old says nothing.
    const next = { ...at, now: later(86_400_000), day: "2026-12-23" };
    expect(await store.take(ORG, "l-1", "another", next)).toHaveLength(1);
    await store.drop(ORG, "another");
    await tell(["l-1"], "status:a:5", later(86_400_000));
    expect(await store.take(ORG, "l-1", "third", { ...next, now: later(9 * 86_400_000) })).toEqual([]);
    await store.sweep(ORG, later(200 * 86_400_000));
    expect(await run(`SELECT 1 FROM learn_notices UNION ALL SELECT 1 FROM learn_notice_mails WHERE created_at < now() - interval '1 day'`, as("staff"))).toEqual([]);
  });

  it("finds a learner's news by an index, however many threads they follow", async () => {
    const plan = await run(`EXPLAIN SELECT thread_id FROM learn_thread_follows WHERE org_id = 'org-a' AND learner_id = 'l-1' AND news_at > seen_at`, as("staff"));
    expect(JSON.stringify(plan)).toMatch(/learn_thread_follows_(news|pkey)/);
  });
});
