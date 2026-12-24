import { copyFile, mkdtemp, readdir } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { PGlite } from "@electric-sql/pglite";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import type { OrgId } from "@parikshaa/core";
import { LearnContestsStore, RunOpen } from "./learn-contests-store.js";
import { MIGRATIONS_DIR, migrate } from "./migrate.js";
import { PrepCommunityStore } from "./prep-community-store.js";
import { practiceStaff } from "./practice-store.js";
import { pgliteExecutor, type SqlExecutor, type TransactionSettings } from "./sql.js";

/**
 * Migration 0111 (TP6, lane F) over a database that already has practice contests' ratings: they stay as they were,
 * a proctored contest's join them, and each kind's contest must exist. A learner's runs are theirs alone.
 */

const ORG = "org-a" as OrgId;
const AT = new Date("2026-12-22T10:00:00Z");
let db: PGlite;
let sql: SqlExecutor;
let store: LearnContestsStore;
const as = (actor: string, learner = "", org: string = ORG): TransactionSettings => ({ "parikshaa.org_id": org, "parikshaa.actor": actor, "parikshaa.attempt_id": "", "parikshaa.learner_id": learner });
const run = (q: string, s: TransactionSettings, params: unknown[] = []) => sql.transaction((tx) => tx.query(q, params), s);

beforeAll(async () => {
  db = new PGlite();
  sql = pgliteExecutor(db);
  const dir = await mkdtemp(join(tmpdir(), "parikshaa-0111-"));
  for (const f of (await readdir(MIGRATIONS_DIR)).filter((name) => name.endsWith(".sql") && name < "0111").sort()) await copyFile(join(MIGRATIONS_DIR, f), join(dir, f));
  await migrate(sql, dir);
  await sql.exec(`
    INSERT INTO organisations (id, name) VALUES ('org-a', 'A'), ('org-b', 'B');
    INSERT INTO learners (org_id, id, email, name, password_hash) VALUES ('org-a', 'l-1', 'one@example.com', 'One', 'x'), ('org-a', 'l-2', 'two@example.com', 'Two', 'x'), ('org-a', 'l-3', 'gone@example.com', 'Gone', 'x');
    UPDATE learners SET erased_at = now() WHERE id = 'l-3';
    INSERT INTO contests (org_id, id, slug, title, description, starts_at, ends_at, problem_ids) VALUES ('org-a', 'weekly', 'weekly', 'Weekly', '', '2026-12-01T10:00:00Z', '2026-12-01T12:00:00Z', ARRAY['p-1']);
    INSERT INTO prep_ratings (org_id, contest_id, learner_id, rank, before, after, rated_at) VALUES ('org-a', 'weekly', 'l-1', 1, 1500, 1532, '2026-12-01T12:00:00Z'), ('org-a', 'weekly', 'l-2', 2, 1500, 1468, '2026-12-01T12:00:00Z');
  `);
  await migrate(sql);
  // The exam a contest is made of is another suite's: only its row matters here.
  await sql.exec(`SET session_replication_role = replica;
    INSERT INTO exam_contests (org_id, id, exam_id, slug, title, state, starts_at, ends_at, preset, created_by, results_published_at)
      VALUES ('org-a', 'cup', 'x-1', 'cup', 'Cup', 'published', '2026-12-20T10:00:00Z', '2026-12-20T12:00:00Z', 'standard', 'o', '2026-12-21T10:00:00Z');
    SET session_replication_role = DEFAULT;`);
  await db.exec("SET ROLE parikshaa_app");
  let n = 0;
  store = new LearnContestsStore(sql, { newId: () => `run-${++n}` });
}, 60_000);
afterAll(async () => {
  await db.close();
});

const win = (rows: readonly { learnerId: string; rank: number; before: number }[]) => rows.map((r) => ({ ...r, after: r.before + (r.rank === 1 ? 10 : -10) }));

describe("migration 0111: one rating for both kinds of contest", () => {
  it("keeps the practice contests' ratings, and adds a proctored one's from where they stood, once, never an erased learner's", async () => {
    expect((await store.history(ORG, "l-1")).map((h) => [h.kind, h.title, h.rank, h.field, h.after])).toEqual([["practice", "Weekly", 1, 2, 1532]]);
    expect(await store.due(ORG)).toEqual([{ id: "cup", title: "Cup" }]);
    const rate = () => store.rate(ORG, "cup", [{ learnerId: "l-2", rank: 1 }, { learnerId: "l-1", rank: 2 }, { learnerId: "l-3", rank: 3 }], 1500, win, AT);
    expect((await Promise.all([rate(), rate()])).sort()).toEqual([false, true]);
    expect((await store.history(ORG, "l-2")).map((h) => [h.kind, h.slug, h.before, h.after])).toEqual([["practice", "weekly", 1500, 1468], ["proctored", "cup", 1468, 1478]]);
    expect(await store.history(ORG, "l-3")).toEqual([]);
    expect(await store.due(ORG)).toEqual([]);
    // The practice pages' own reading names it.
    const all = await new PrepCommunityStore(sql).ratings(practiceStaff(ORG), { learnerId: "l-2" });
    expect(all.map((r) => r.proctored?.title ?? null)).toEqual([null, "Cup"]);
    expect(await store.spread(ORG, 100)).toEqual([{ from: 1400, learners: 1 }, { from: 1500, learners: 1 }]);
  });

  it("writes no practice rating worked out before a proctored contest moved the ratings", async () => {
    const community = new PrepCommunityStore(sql);
    await run(`INSERT INTO contests (org_id, id, slug, title, description, starts_at, ends_at, problem_ids) VALUES ('org-a', 'w2', 'w2', 'W2', '', '2026-12-02T10:00:00Z', '2026-12-02T12:00:00Z', ARRAY['p-1'])`, as("staff"));
    expect(await community.rate(ORG, "w2", [{ learnerId: "l-1", rank: 1, before: 1532, after: 1540 }], AT, 2)).toBe(false);
  });

  it("refuses a rating of a contest that does not exist in its kind", async () => {
    for (const proctored of [true, false])
      await expect(run(`INSERT INTO prep_ratings (org_id, contest_id, proctored, learner_id, rank, before, after, rated_at) VALUES ('org-a', $1, $2, 'l-3', 1, 1, 1, now())`, as("staff"), [proctored ? "weekly" : "cup", proctored])).rejects.toThrow(/foreign key/);
  });

  it("takes back only the latest, only for the organisation's staff", async () => {
    await expect(run(`SELECT contest_rating_undo('org-a', 'cup')`, as("learner", "l-1"))).rejects.toThrow(/staff of the organisation/);
    await expect(run(`SELECT contest_rating_undo('org-a', 'cup')`, as("staff", "", "org-b"))).rejects.toThrow(/staff of the organisation/);
    await expect(run(`DELETE FROM prep_ratings`, as("staff"))).rejects.toThrow(/permission denied/);
    expect(await store.undoRating(ORG, "cup")).toBe(2);
    expect((await store.history(ORG, "l-1")).map((h) => h.kind)).toEqual(["practice"]);
    // Held: not due again until staff say so.
    expect(await store.due(ORG)).toEqual([]);
    expect(await store.rate(ORG, "cup", [{ learnerId: "l-1", rank: 1 }], 1500, win, AT)).toBe(false);
  });
});

describe("migration 0111: runs and what is open after a contest", () => {
  it("keeps one run at a time, a learner's own, and closes one whose clock ran out", async () => {
    const first = await store.startRun(ORG, "l-1", "practice", "weekly", 60, AT);
    await expect(store.startRun(ORG, "l-1", "proctored", "cup", 60, AT)).rejects.toBeInstanceOf(RunOpen);
    expect(await store.runs(ORG, "l-2", { kind: "practice", contestId: "weekly" }, AT)).toEqual([]);
    expect(await store.finishRun(ORG, "l-2", first.id, AT)).toBeNull();
    const later = new Date(AT.getTime() + 61 * 60_000);
    expect(await store.runs(ORG, "l-1", null, later)).toEqual([]);
    await store.startRun(ORG, "l-1", "proctored", "cup", 60, later);
    expect((await store.runs(ORG, "l-1", { kind: "practice", contestId: "weekly" }, later))[0]!.finishedAt).toBe(first.endsAt);
    await expect(run(`INSERT INTO learn_contest_runs (org_id, id, learner_id, kind, contest_id, started_at, ends_at) VALUES ('org-a', 'x', 'l-2', 'practice', 'weekly', now(), now() + interval '1 hour')`, as("learner", "l-1"))).rejects.toThrow(/row-level security/);
  });

  it("lets a learner read what is open and never change it; another organisation sees none of it", async () => {
    await store.setRuns(ORG, "practice", "weekly", false);
    expect(await run(`SELECT runs_open FROM learn_contest_after WHERE kind = 'practice'`, as("learner", "l-1"))).toEqual([{ runs_open: false }]);
    expect(await run(`UPDATE learn_contest_after SET runs_open = true RETURNING 1`, as("learner", "l-1"))).toEqual([]);
    expect(await run(`SELECT 1 FROM learn_contest_after`, as("staff", "", "org-b"))).toEqual([]);
    expect(await run(`SELECT 1 FROM learn_contest_runs`, as("staff", "", "org-b"))).toEqual([]);
  });
});
