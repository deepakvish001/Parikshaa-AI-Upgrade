import { PGlite } from "@electric-sql/pglite";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { EMPTY_PROBLEM_EXTRAS, orgId, questionId, type ProblemExtras, type Question } from "@parikshaa/core";
import { migrate } from "./migrate.js";
import { practiceLearner, practiceStaff, PracticeStore, type ProblemDraft, type ProblemTextOverlay } from "./practice-store.js";
import { pgliteExecutor, type SqlExecutor } from "./sql.js";

/** A problem's level and extras on its live row (migration 0100, TP1 L4a), and their Hinglish in its overlay. Runs as `parikshaa_app`. */

const A = orgId("org-a");

let db: PGlite;
let sql: SqlExecutor;
let store: PracticeStore;

const question: Question = { id: questionId("q"), kind: "mcq", stem: "Which sort is stable?", maxScore: 1, rubric: [], options: ["quicksort", "mergesort"], correctIndex: 1 };

const EXTRAS: ProblemExtras = {
  ...EMPTY_PROBLEM_EXTRAS,
  hints: ["Look at equal keys.", "Which sort never swaps them?"],
  related: ["merge-sort"],
  predict: { input: "sort [2a, 1, 2b]", options: ["1 2a 2b", "1 2b 2a", "2a 1 2b", "2b 2a 1"], answer: 0, why: "A stable sort keeps 2a before 2b." },
  followUps: [{ q: "Is heap sort stable?", a: "No." }],
  video: { url: "https://player.vimeo.com/video/1" },
};

const draft = (slug: string, patch: Partial<ProblemDraft> = {}): ProblemDraft => ({
  slug,
  title: slug.replace(/-/g, " "),
  question,
  difficulty: "easy",
  tags: ["sorting"],
  editorial: "Merge sort keeps equal keys in order.",
  fromBank: null,
  position: 0,
  published: true,
  ...patch,
});

const overlay = (extras: unknown): ProblemTextOverlay => ({ title: "Stable sort", stem: "Kaunsa sort stable hai?", options: ["quicksort", "mergesort"], editorial: "Merge sort barabar keys ka order rakhta hai.", hint: "", extras } as ProblemTextOverlay);

beforeEach(async () => {
  db = new PGlite();
  sql = pgliteExecutor(db);
  await migrate(sql);
  await sql.query(`INSERT INTO organisations (id, name) VALUES ($1, 'A')`, [A]);
  await db.exec(`SET ROLE parikshaa_app`);
  store = new PracticeStore(sql);
});

afterEach(async () => {
  await db.close();
});

describe("a problem's level and extras", () => {
  it("are written with the row and read only when asked; a problem without them has none", async () => {
    const hinglish = { hints: ["Barabar keys dekho.", "Kaunsa sort unhe kabhi nahi badalta?"], predict: { input: "sort [2a, 1, 2b] karo", why: "Stable sort 2a ko 2b se pehle rakhta hai." } };
    await store.addProblem(A, draft("stable-sort", { level: "L1", extras: EXTRAS, translations: { "hi-Latn": overlay(hinglish) } }));
    await store.addProblem(A, draft("plain"));
    const plain = await store.problemBySlug(practiceLearner(A, null), "stable-sort");
    expect(plain).not.toHaveProperty("extras");
    const read = await store.problemBySlug(practiceLearner(A, null), "stable-sort", { withExtras: true, withTranslations: true });
    expect(read).toMatchObject({ level: "L1", extras: EXTRAS });
    expect(read?.translations?.["hi-Latn"]?.extras).toEqual(hinglish);
    expect(await store.problemBySlug(practiceLearner(A, null), "plain", { withExtras: true })).toMatchObject({ level: null, extras: EMPTY_PROBLEM_EXTRAS });
  });

  it("stay as they were when an update does not give them, and change when it does", async () => {
    const added = await store.addProblem(A, draft("stable-sort", { level: "L2", extras: EXTRAS }));
    await store.updateProblem(A, added.id, draft("stable-sort", { title: "Stable sorting" }));
    expect(await store.problemBySlug(practiceStaff(A), "stable-sort", { withExtras: true })).toMatchObject({ title: "Stable sorting", level: "L2", extras: EXTRAS });
    await store.updateProblem(A, added.id, draft("stable-sort", { level: null, extras: EMPTY_PROBLEM_EXTRAS }));
    expect(await store.problemBySlug(practiceStaff(A), "stable-sort", { withExtras: true })).toMatchObject({ level: null, extras: EMPTY_PROBLEM_EXTRAS });
  });

  it("refuses a level that is not one, and Hinglish extras holding an answer, a link or a key the overlay has none for", async () => {
    await expect(store.addProblem(A, draft("bad-level", { level: "L9" as never }))).rejects.toThrow(/level/);
    for (const extras of [{ predict: { answer: 0 } }, { video: { url: "https://x.example" } }, { related: ["merge-sort"] }, { hints: [1] }]) {
      await expect(store.addProblem(A, draft("bad-overlay", { translations: { "hi-Latn": overlay(extras) } }))).rejects.toThrow();
    }
  });

  it("are read by id and re-written alone only while the row is as read (the re-projection's guard)", async () => {
    const added = await store.addProblem(A, draft("stable-sort"));
    const before = (await store.problemExtrasByIds(A, [added.id, "gone"])).get(added.id)!;
    expect(before).toMatchObject({ level: null, extras: {} });
    expect(await store.setProblemExtras(A, added.id, { level: "L0", extras: EXTRAS }, before.seen)).toBe(true);
    expect(await store.problemBySlug(practiceStaff(A), "stable-sort", { withExtras: true })).toMatchObject({ level: "L0", extras: EXTRAS, title: "stable sort" });
    // Read before the write: the row has changed since, so it is left.
    expect(await store.setProblemExtras(A, added.id, { level: "L1", extras: EMPTY_PROBLEM_EXTRAS }, before.seen)).toBe(false);
    expect((await store.problemExtrasByIds(A, [added.id])).get(added.id)?.level).toBe("L0");
  });
});

describe("a learner's standing on some problems", () => {
  it("is solved once any submission passed, attempted without a pass, absent when never submitted; only the learner's own", async () => {
    const [a, b, c] = [await store.addProblem(A, draft("prob-a")), await store.addProblem(A, draft("prob-b")), await store.addProblem(A, draft("prob-c"))];
    const asha = await store.createLearner({ orgId: A, email: "asha@example.com", name: "Asha", passwordHash: "hash" });
    const ravi = await store.createLearner({ orgId: A, email: "ravi@example.com", name: "Ravi", passwordHash: "hash" });
    const sub = (learner: string, problemId: string, status: string) =>
      store.addSubmission(practiceLearner(A, learner), { problemId, contestId: null, language: "cpp", answer: "x", status, passed: status === "passed" ? 1 : 0, total: 1, timeMs: 1, memoryKb: 1 });
    await sub(asha.id, a.id, "wrong_answer");
    await sub(asha.id, a.id, "passed");
    await sub(asha.id, b.id, "wrong_answer");
    await sub(ravi.id, c.id, "passed");
    const status = await store.statusOf(practiceLearner(A, asha.id), [a.id, b.id, c.id, a.id]);
    expect(Object.fromEntries(status)).toEqual({ [a.id]: "solved", [b.id]: "attempted" });
    expect((await store.statusOf(practiceLearner(A, asha.id), [])).size).toBe(0);
    expect((await store.statusOf(practiceLearner(A, null), [a.id])).size).toBe(0);
  });
});
