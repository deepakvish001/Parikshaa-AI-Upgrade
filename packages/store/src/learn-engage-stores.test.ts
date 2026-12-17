import { PGlite } from "@electric-sql/pglite";
import type { OrgId } from "@parikshaa/core";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { LearnCountsStore } from "./learn-counts-store.js";
import { LearnReactionStore } from "./learn-reaction-store.js";
import { migrate } from "./migrate.js";
import { PeerSolutionStore } from "./peer-solution-store.js";
import { PracticeStore } from "./practice-store.js";
import { pgliteExecutor, type SqlExecutor } from "./sql.js";

/** Migration 0100's stores: likes, peer solutions, and the public counts (raw; the API applies the floor). */

let db: PGlite;
let sql: SqlExecutor;
const A = "org-a" as OrgId;
const B = "org-b" as OrgId;

beforeEach(async () => {
  db = new PGlite();
  sql = pgliteExecutor(db);
  await migrate(sql);
  await sql.exec(`
    INSERT INTO organisations (id, name) VALUES ('org-a', 'A'), ('org-b', 'B');
    INSERT INTO learners (org_id, id, email, name, password_hash) VALUES ('org-a', 'l-1', 'one@example.com', 'One', 'x'), ('org-a', 'l-2', 'two@example.com', 'Two', 'x');
    INSERT INTO practice_problems (org_id, id, slug, title, question, difficulty, published) VALUES
      ('org-a', 'p-1', 'two-sum', 'Two sum', '{"kind": "code"}', 'easy', true), ('org-a', 'p-2', 'draft', 'Draft', '{"kind": "mcq"}', 'easy', false);
    INSERT INTO prep_lessons (org_id, id, slug, title) VALUES ('org-a', 'l-1', 'arrays', 'Arrays');
    INSERT INTO prep_code_shares (org_id, id, learner_id, problem_id, language, source, created_at, listed, submission_id) VALUES
      ('org-a', 'share-000001', 'l-1', 'p-1', 'cpp', 'a', '2026-12-01T00:00:00Z', true, 'sub-1'),
      ('org-a', 'share-000002', 'l-2', 'p-1', 'java', 'b', '2026-12-02T00:00:00Z', true, 'sub-2'),
      ('org-a', 'share-000003', 'l-2', 'p-1', 'java', 'c', '2026-12-03T00:00:00Z', false, NULL);
  `);
  await db.exec("SET ROLE parikshaa_app");
});

afterEach(async () => {
  await db.close();
});

describe("LearnReactionStore", () => {
  it("keeps one like or dislike per learner, counts likes only, and forgets an erased learner's", async () => {
    const store = new LearnReactionStore(sql);
    expect(await store.mine(A, "l-1", "problem", "p-1")).toBe(0);
    await store.set(A, "l-1", "problem", "p-1", 1);
    await store.set(A, "l-2", "problem", "p-1", -1);
    await store.set(A, "l-2", "lesson", "l-1", 1);
    expect(await store.mine(A, "l-1", "problem", "p-1")).toBe(1);
    expect(await store.likes(A, "problem", "p-1")).toBe(1);
    await store.set(A, "l-2", "problem", "p-1", 1);
    expect(await store.likes(A, "problem", "p-1")).toBe(2);
    await store.set(A, "l-1", "problem", "p-1", 0);
    expect(await store.mine(A, "l-1", "problem", "p-1")).toBe(0);
    expect(await store.likes(A, "problem", "p-1")).toBe(1);
    expect(await store.likes(B, "problem", "p-1")).toBe(0);
    await new PracticeStore(sql).eraseLearner(A, "l-2");
    expect(await store.likes(A, "problem", "p-1")).toBe(0);
    expect(await store.likes(A, "lesson", "l-1")).toBe(0);
  });
});

describe("PeerSolutionStore", () => {
  it("lists a problem's listed, visible solutions newest first, by page and language; staff hide and show one", async () => {
    const store = new PeerSolutionStore(sql);
    expect((await store.listed(A, "p-1")).map((s) => s.id)).toEqual(["share-000002", "share-000001"]);
    expect((await store.listed(A, "p-1", { language: "cpp" })).map((s) => s.id)).toEqual(["share-000001"]);
    expect((await store.listed(A, "p-1", { before: "2026-12-02T00:00:00Z" })).map((s) => s.id)).toEqual(["share-000001"]);
    expect((await store.listed(A, "p-1", { limit: 1 })).map((s) => s.id)).toEqual(["share-000002"]);
    expect(await store.setHidden(A, "share-000002", true, "Asha")).toBe(true);
    expect((await store.listed(A, "p-1")).map((s) => s.id)).toEqual(["share-000001"]);
    expect((await store.forStaff(A, "p-1")).find((s) => s.id === "share-000002")).toMatchObject({ hiddenBy: "Asha" });
    expect(await store.setHidden(A, "share-000003", true, "Asha")).toBe(false);
    expect(await store.setHidden(A, "share-000002", false, "Asha")).toBe(true);
    expect(await store.listed(B, "p-1")).toEqual([]);
  });
});

describe("LearnCountsStore", () => {
  it("counts learners, plans, solved problems and what is published, raw", async () => {
    const counts = await new LearnCountsStore(sql).counts(A);
    // The one published problem is a code problem (an MCQ would be a quiz, not counted: learn-counts-store.test.ts).
    expect(counts).toEqual({ learners: 2, plans: 0, problemsSolved: 0, problems: 1, lessons: 1 });
    expect(await new LearnCountsStore(sql).counts(B)).toEqual({ learners: 0, plans: 0, problemsSolved: 0, problems: 0, lessons: 0 });
  });
});
