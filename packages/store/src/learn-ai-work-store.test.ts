import { PGlite } from "@electric-sql/pglite";
import { afterAll, beforeAll, beforeEach, describe, expect, it } from "vitest";
import type { OrgId } from "@parikshaa/core";
import { LEARN_AI_WORK_DATA, LearnAiWorkStore } from "./learn-ai-work-store.js";
import { learnScoped } from "./learn-catalog-store.js";
import { migrate } from "./migrate.js";
import { practiceStaff } from "./practice-store.js";
import { pgliteExecutor, type SqlExecutor } from "./sql.js";

/** Work with AI's rows (0121), as `parikshaa_app`: each learner's their own. */
const A = "org-a" as OrgId;
const B = "org-b" as OrgId;
const at = (minute: number) => new Date(Date.UTC(2026, 11, 28, 10, minute));
let db: PGlite;
let sql: SqlExecutor;
let store: LearnAiWorkStore;

beforeAll(async () => {
  db = new PGlite();
  sql = pgliteExecutor(db);
  await migrate(sql);
  await sql.exec(`
    INSERT INTO organisations (id, name) VALUES ('org-a', 'A'), ('org-b', 'B');
    INSERT INTO learners (org_id, id, email, name, password_hash) VALUES ('org-a', 'l-1', 'one@example.com', 'One', 'x'), ('org-a', 'l-2', 'two@example.com', 'Two', 'x'), ('org-b', 'l-3', 'three@example.com', 'Three', 'x');
    INSERT INTO practice_problems (org_id, id, slug, title, question, difficulty, tags, position, published) VALUES
      ('org-a', 'p-1', 'sum', 'Sum', '{"kind": "code"}', 'easy', '{}', 1, true), ('org-a', 'p-2', 'quiz', 'Quiz', '{"kind": "mcq"}', 'easy', '{}', 2, true);
    INSERT INTO practice_submissions (org_id, id, learner_id, problem_id, answer, status) VALUES
      ('org-a', 's-1', 'l-1', 'p-1', 'x', 'passed'), ('org-a', 's-2', 'l-1', 'p-1', 'y', 'passed'), ('org-a', 's-3', 'l-1', 'p-2', 'a', 'passed'), ('org-a', 's-4', 'l-2', 'p-1', 'x', 'wrong_answer');`);
  await db.exec(`SET ROLE parikshaa_app`);
  store = new LearnAiWorkStore(sql);
}, 60_000);
afterAll(() => db.close());
beforeEach(() => learnScoped(sql, practiceStaff(A), (tx) => LEARN_AI_WORK_DATA.erase(tx, A, "l-1")));

describe("what a learner did in Work with AI", () => {
  it("moves one thing on from where it stands, and keeps when it was first done", async () => {
    const seen: unknown[] = [];
    const step = (minute: number, n: number, done: boolean) => store.change(A, "l-1", "drill", "first-index", at(minute), (was) => (seen.push(was?.state ?? null), { state: { n }, done }));
    expect(await step(0, 1, false)).toEqual({ state: { n: 1 }, doneAt: null });
    expect((await step(1, 2, true)).doneAt).toEqual(at(1));
    expect((await step(2, 3, false)).doneAt).toEqual(at(1)); // Begun again: still done.
    expect(seen).toEqual([null, { n: 1 }, { n: 2 }]);
    expect(await store.one(A, "l-1", "drill", "first-index")).toEqual({ kind: "drill", item: "first-index", state: { n: 3 }, doneAt: at(1), updatedAt: at(2) });
  });

  it("loses no change of two that come together", async () => {
    await Promise.all(Array.from({ length: 5 }, () => store.change(A, "l-1", "lab", "canteen", at(0), (was) => ({ state: { n: ((was?.state as { n: number } | undefined)?.n ?? 0) + 1 }, done: false }))));
    expect((await store.one(A, "l-1", "lab", "canteen"))?.state).toEqual({ n: 5 });
  });

  it("is each learner's own, and no other organisation's", async () => {
    await store.change(A, "l-1", "lesson", "one-thing", at(0), () => ({ state: {}, done: true }));
    expect(await store.all(A, "l-1")).toHaveLength(1);
    expect(await store.all(A, "l-2")).toEqual([]);
    expect(await store.all(B, "l-1")).toEqual([]);
  });

  it("counts what was done alone: a problem once however often it passed", async () => {
    expect(await store.alone(A, "l-1")).toEqual({ problems: 1, quiz: 1, stageTests: 0 });
    expect(await store.alone(A, "l-2")).toEqual({ problems: 0, quiz: 0, stageTests: 0 });
  });

  it("goes into the learner's download and away with the account", async () => {
    const staff = <T>(fn: (tx: SqlExecutor) => Promise<T>) => learnScoped(sql, practiceStaff(A), fn);
    await store.change(A, "l-1", "lab", "canteen", at(0), () => ({ state: { asked: "In bill.js" }, done: false }));
    expect(await staff((tx) => LEARN_AI_WORK_DATA.read(tx, A, "l-1"))).toMatchObject([{ kind: "lab", item: "canteen", state: { asked: "In bill.js" } }]);
    await staff((tx) => LEARN_AI_WORK_DATA.erase(tx, A, "l-1"));
    expect(await staff((tx) => LEARN_AI_WORK_DATA.read(tx, A, "l-1"))).toBeNull();
  });
});
