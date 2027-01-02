import { PGlite } from "@electric-sql/pglite";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { languagesOf, orgId, questionId, type Question } from "@parikshaa/core";
import { storedFloor } from "./inline-tests.js";
import { learnScoped } from "./learn-catalog-store.js";
import { migrate } from "./migrate.js";
import { EmailTaken, practiceLearner, practiceStaff, PracticeStore, SlugTaken, type PracticeScope, type ProblemDraft, type ProblemTextOverlay } from "./practice-store.js";
import { pgliteExecutor, type SqlExecutor, type TransactionSettings } from "./sql.js";
import { jsonTextBytes } from "./testing/json-text.js";

/** Practice sites, learners and what they do (migration 0013). Runs as `parikshaa_app`. */

const A = orgId("org-a");
const B = orgId("org-b");

let db: PGlite;
let sql: SqlExecutor;
let store: PracticeStore;

const question: Question = {
  id: questionId("q"),
  kind: "mcq",
  stem: "Which sort is stable?",
  maxScore: 1,
  rubric: [],
  options: ["quicksort", "mergesort"],
  correctIndex: 1,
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

beforeEach(async () => {
  db = new PGlite();
  sql = pgliteExecutor(db);
  await migrate(sql);
  await sql.query(`INSERT INTO organisations (id, name) VALUES ($1, 'A'), ($2, 'B')`, [A, B]);
  await db.exec(`SET ROLE parikshaa_app`);
  store = new PracticeStore(sql);
});

afterEach(async () => {
  await db.close();
});

async function learner(org = A, email = "asha@example.com", name = "Asha") {
  return store.createLearner({ orgId: org, email, name, passwordHash: "hash" });
}

describe("a practice site", () => {
  it("is found by its address, and its address is the organisation's alone", async () => {
    await store.saveSite({ orgId: A, slug: "nit-practice", title: "NIT Practice", welcome: "", open: true });
    expect(await store.siteBySlug("nit-practice")).toMatchObject({ orgId: A, title: "NIT Practice", open: true });
    await expect(store.saveSite({ orgId: B, slug: "nit-practice", title: "Taken", welcome: "", open: true })).rejects.toBeInstanceOf(SlugTaken);
    // Saving again updates in place.
    await store.saveSite({ orgId: A, slug: "nit-practice", title: "NIT Practice Arena", welcome: "Hi", open: false });
    expect(await store.siteOf(A)).toMatchObject({ title: "NIT Practice Arena", open: false });
  });
});

describe("learners", () => {
  it("have one account per email per site, and may use the same email on another site", async () => {
    await learner();
    await expect(learner(A, "ASHA@example.com")).rejects.toBeInstanceOf(EmailTaken);
    await expect(learner(B)).resolves.toMatchObject({ orgId: B });
    expect(await store.learnerByEmail(A, " Asha@Example.com ")).toMatchObject({ name: "Asha", passwordHash: "hash" });
  });

  it("sign in with sessions that expire and can be ended", async () => {
    const asha = await learner();
    await store.createSession(asha.id, "h1", new Date(Date.now() + 60_000));
    expect(await store.learnerForSession("h1", new Date())).toMatchObject({ id: asha.id });
    expect(await store.learnerForSession("h1", new Date(Date.now() + 120_000))).toBeNull();
    await store.revokeSession("h1");
    expect(await store.learnerForSession("h1", new Date())).toBeNull();
  });

  it("can delete their account: name and email go, sessions end, submissions stay", async () => {
    const asha = await learner();
    const problem = await store.addProblem(A, draft("stable-sort"));
    await store.addSubmission(practiceLearner(A, asha.id), sub(problem.id, "passed"));
    await store.createSession(asha.id, "h1", new Date(Date.now() + 60_000));

    await store.eraseLearner(A, asha.id);
    expect(await store.learnerForSession("h1", new Date())).toBeNull();
    expect(await store.learnerByEmail(A, "asha@example.com")).toBeNull();
    const rows = await sql.query<{ name: string; email: string }>(`SELECT name, email FROM learners WHERE id = $1`, [asha.id]);
    expect(rows[0]!.name).toBe("Deleted account");
    expect(rows[0]!.email).not.toContain("asha");
    expect(await store.problemStats(A)).toEqual([{ problemId: problem.id, submissions: 1, accepted: 1, solvedBy: 1 }]);
  });

  it("takes a deleted account's name and words off its comments, and off no one else's", async () => {
    const asha = await learner();
    const ravi = await learner(A, "ravi@example.com", "Ravi");
    const problem = await store.addProblem(A, draft("stable-sort"));
    for (const [who, authorName] of [[asha, "Asha"], [ravi, "Ravi"]] as const) {
      await comment(who.id, `c-${who.id}`, problem.id, authorName, `From ${authorName}`);
    }
    await store.eraseLearner(A, asha.id);
    const seen = async (who: PracticeScope) => (await comments(who, problem.id)).map((c) => [c.name, c.body]).sort();
    // Lane B's part does it (learn-social-store.ts): the row stays for the replies under it, and no learner sees it.
    expect(await seen(practiceLearner(A, null))).toEqual([["Ravi", "From Ravi"]]);
    expect(await seen(practiceStaff(A))).toEqual([["Learner", "Deleted"], ["Ravi", "From Ravi"]]);
  });

  it("lets the app wipe the study only of an account already erased", async () => {
    const asha = await learner();
    await expect(sql.query(`SELECT prep_erase_study($1, $2)`, [A, asha.id])).rejects.toThrow(/not an erased learner/);
    await store.eraseLearner(A, asha.id);
    await sql.query(`SELECT prep_erase_study($1, $2)`, [A, asha.id]);
  });
});

const sub = (problemId: string, status: string, contestId: string | null = null) => ({
  problemId,
  contestId,
  language: null,
  answer: "1",
  status,
  passed: status === "passed" ? 1 : 0,
  total: 1,
  timeMs: null,
  memoryKb: null,
});

describe("problems", () => {
  it("are published under addresses of their own, and a learner sees only the published ones", async () => {
    const shown = await store.addProblem(A, draft("stable-sort"));
    await store.addProblem(A, draft("draft-problem", { published: false }));
    await expect(store.addProblem(A, draft("stable-sort"))).rejects.toBeInstanceOf(SlugTaken);
    expect(shown.question.id).toBe(shown.id);

    expect((await store.problems(practiceStaff(A))).map((p) => p.slug)).toEqual(["stable-sort", "draft-problem"]);
    expect((await store.problems(practiceLearner(A, null))).map((p) => p.slug)).toEqual(["stable-sort"]);
    expect(await store.problemBySlug(practiceLearner(A, null), "draft-problem")).toBeNull();
    expect(await store.problems(practiceStaff(B))).toEqual([]);
  });

  it("are listed as keys alone, the same problems in the same order as in full, scoped the same way", async () => {
    await store.addProblem(A, draft("two-sum", { position: 2 }));
    await store.addProblem(A, draft("stable-sort", { position: 1 }));
    await store.addProblem(A, draft("draft-problem", { position: 3, published: false }));
    await store.addProblem(B, draft("b-only"));

    const full = await store.problems(practiceStaff(A));
    const keys = await store.problemKeys(practiceStaff(A));
    expect(keys).toEqual(full.map((p) => ({ id: p.id, slug: p.slug, position: p.position })));
    expect(keys.map((k) => k.slug)).toEqual(["stable-sort", "two-sum", "draft-problem"]);
    // Nothing else of the row: no question, editorial or hint.
    expect(Object.keys(keys[0]!).sort()).toEqual(["id", "position", "slug"]);
    // The learner's scope sees the published ones only; another organisation's are not there.
    expect((await store.problemKeys(practiceLearner(A, null))).map((k) => k.slug)).toEqual(["stable-sort", "two-sum"]);
    expect((await store.problemKeys(practiceStaff(B))).map((k) => k.slug)).toEqual(["b-only"]);
  });

  it("are listed as their texts alone, the same problems in the same order, scoped the same way", async () => {
    await store.addProblem(A, draft("two-sum", { position: 2, title: "Two sum", question: { ...question, stem: "Find two numbers." } }));
    await store.addProblem(A, draft("stable-sort", { position: 1 }));
    await store.addProblem(A, draft("draft-problem", { position: 3, published: false }));
    await store.addProblem(B, draft("b-only"));

    const texts = await store.problemTexts(practiceStaff(A));
    expect(texts).toEqual((await store.problems(practiceStaff(A))).map((p) => ({ slug: p.slug, title: p.title, stem: p.question.stem })));
    expect(texts[1]).toEqual({ slug: "two-sum", title: "Two sum", stem: "Find two numbers." });
    expect((await store.problemTexts(practiceLearner(A, null))).map((t) => t.slug)).toEqual(["stable-sort", "two-sum"]);
    expect((await store.problemTexts(practiceStaff(B))).map((t) => t.slug)).toEqual(["b-only"]);
  });

  it("are listed as briefs, the same problems in the same order as in full, scoped the same way, and read by id", async () => {
    const editorial = "x".repeat(20_000);
    const sql: Question = { id: questionId("q"), kind: "code", stem: "Select.", maxScore: 10, rubric: [], language: "sql", tests: [{ id: "t", input: "", expected: "1\n", hidden: false, weight: 1 }] };
    const many: Question = { ...sql, language: "python", languages: ["python", "cpp"] };
    await store.addProblem(A, draft("two-sum", { position: 2, difficulty: "medium", tags: ["arrays", "hashing"], question: many, editorial }));
    await store.addProblem(A, draft("top-rows", { position: 3, question: sql, editorial }));
    await store.addProblem(A, draft("stable-sort", { position: 1 }));
    await store.addProblem(A, draft("draft-problem", { position: 4, published: false }));
    await store.addProblem(B, draft("b-only"));

    const full = await store.problems(practiceStaff(A));
    const briefs = await store.problemBriefs(practiceStaff(A));
    // What lists and tracks read of a problem's question: its kind and languages, as languagesOf gives them.
    expect(briefs).toEqual(
      full.map((p) => ({
        id: p.id,
        slug: p.slug,
        title: p.title,
        difficulty: p.difficulty,
        tags: p.tags,
        position: p.position,
        published: p.published,
        kind: p.question.kind,
        language: p.question.kind === "code" ? p.question.language : null,
        languages: p.question.kind === "code" ? languagesOf(p.question) : [],
      })),
    );
    expect(briefs.map((b) => [b.slug, b.kind, b.language, b.languages])).toEqual([
      ["stable-sort", "mcq", null, []],
      ["two-sum", "code", "python", ["python", "cpp"]],
      ["top-rows", "code", "sql", ["sql"]],
      ["draft-problem", "mcq", null, []],
    ]);
    // Nothing else of the row: no question, tests, editorial or hint.
    expect(JSON.stringify(briefs)).not.toContain("Select.");
    expect(JSON.stringify(briefs).length).toBeLessThan(2_000);

    // The learner's scope: the published ones only; another organisation's are not there.
    expect((await store.problemBriefs(practiceLearner(A, null))).map((b) => b.slug)).toEqual(["stable-sort", "two-sum", "top-rows"]);
    expect((await store.problemBriefs(practiceStaff(B))).map((b) => b.slug)).toEqual(["b-only"]);

    // By id: each once, in place order, as problemsByIds; hidden ones only for staff.
    const ids = [full[3]!.id, full[1]!.id, full[1]!.id, "no-such"];
    expect(await store.problemBriefsByIds(practiceStaff(A), ids)).toEqual([briefs[1], briefs[3]]);
    expect(await store.problemBriefsByIds(practiceLearner(A, null), ids)).toEqual([briefs[1]]);
    expect(await store.problemBriefsByIds(practiceStaff(B), ids)).toEqual([]);
    expect(await store.problemBriefsByIds(practiceStaff(A), [])).toEqual([]);
  });

  it("list every key and text past 2000 problems, the highest places included", async () => {
    await db.exec(`RESET ROLE`);
    await sql.query(
      `INSERT INTO practice_problems (org_id, id, slug, title, question, difficulty, position)
       SELECT $1, 'bulk-' || g, 'bulk-' || g, 'Bulk ' || g, jsonb_build_object('stem', 'Stem ' || g), 'easy', g FROM generate_series(0, 2100) g`,
      [A],
    );
    await db.exec(`SET ROLE parikshaa_app`);

    const keys = await store.problemKeys(practiceStaff(A));
    expect(keys).toHaveLength(2101);
    expect(Math.max(...keys.map((k) => k.position))).toBe(2100);
    expect(keys.at(-1)).toEqual({ id: "bulk-2100", slug: "bulk-2100", position: 2100 });
    const texts = await store.problemTexts(practiceStaff(A));
    expect(texts).toHaveLength(2101);
    expect(texts.at(-1)).toEqual({ slug: "bulk-2100", title: "Bulk 2100", stem: "Stem 2100" });
  });

  /** 2,101 problems of A's, places 0 to 2100, one in four hidden, past the 2,000 a list once stopped at (staging, 3 Dec 2026). */
  async function bulk() {
    await db.exec(`RESET ROLE`);
    await sql.query(
      `INSERT INTO practice_problems (org_id, id, slug, title, question, difficulty, position, published)
       SELECT $1, 'bulk-' || g, 'bulk-' || g, 'Bulk ' || g, jsonb_build_object('stem', 'Stem ' || g), 'easy', g, g % 4 <> 3 FROM generate_series(0, 2100) g`,
      [A],
    );
    await db.exec(`SET ROLE parikshaa_app`);
  }

  it("list every problem past 2000, the highest places included", async () => {
    await bulk();
    const all = await store.problems(practiceStaff(A));
    expect(all).toHaveLength(2101);
    expect(all.at(-1)).toMatchObject({ id: "bulk-2100", slug: "bulk-2100", position: 2100, question: { stem: "Stem 2100" } });
    // A learner's list: the published ones, all of them.
    const shown = await store.problems(practiceLearner(A, null));
    expect(shown).toHaveLength(2101 - 525);
    expect(shown.every((p) => p.published)).toBe(true);
    expect(shown.at(-1)!.id).toBe("bulk-2100");
    // And as briefs, the same.
    expect((await store.problemBriefs(practiceStaff(A))).map((b) => b.id)).toEqual(all.map((p) => p.id));
    expect((await store.problemBriefs(practiceLearner(A, null))).map((b) => b.id)).toEqual(shown.map((p) => p.id));
    expect(await store.problemBriefsByIds(practiceStaff(A), all.map((p) => p.id))).toHaveLength(2101);
  });

  it("are read by id, every one asked for wherever it stands, in problems()' order, scoped the same way", async () => {
    await bulk();
    await store.addProblem(B, draft("b-only"));
    const [bOnly] = await store.problems(practiceStaff(B));
    // Places past 2000 come back like any other; an id asked twice, once; one that is not A's, or no problem, not at all.
    const ids = ["bulk-2100", "bulk-2099", "bulk-5", "bulk-2100", "bulk-2003", bOnly!.id, "no-such"];
    const staff = await store.problemsByIds(practiceStaff(A), ids);
    expect(staff.map((p) => p.id)).toEqual(["bulk-5", "bulk-2003", "bulk-2099", "bulk-2100"]);
    expect(staff[3]).toEqual((await store.problems(practiceStaff(A))).at(-1));
    // A learner reads the published ones only (bulk-2003 and bulk-2099 are hidden), by row-level security.
    expect((await store.problemsByIds(practiceLearner(A, null), ids)).map((p) => p.id)).toEqual(["bulk-5", "bulk-2100"]);
    expect((await store.problemsByIds(practiceStaff(B), ids)).map((p) => p.slug)).toEqual(["b-only"]);
    expect(await store.problemsByIds(practiceStaff(A), [])).toEqual([]);
    // Every one of a track's worth, past any cap.
    const many = Array.from({ length: 2101 }, (_, g) => `bulk-${g}`);
    expect(await store.problemsByIds(practiceStaff(A), many)).toHaveLength(2101);
  });
});

describe("submissions", () => {
  it("are stamped with when they came in, when that is given", async () => {
    const asha = await learner();
    const p1 = await store.addProblem(A, draft("stable-sort"));
    const at = new Date("2026-10-05T10:29:59.500Z");
    expect((await store.addSubmission(practiceLearner(A, asha.id), sub(p1.id, "passed"), at)).createdAt).toBe(at.toISOString());
    const now = Date.parse((await store.addSubmission(practiceLearner(A, asha.id), sub(p1.id, "passed"))).createdAt);
    expect(Math.abs(now - Date.now())).toBeLessThan(60_000);
  });

  it("are listed with their text up to a limit, the newest first, or without it", async () => {
    const asha = practiceLearner(A, (await learner()).id);
    const p1 = await store.addProblem(A, draft("stable-sort"));
    const at = Date.parse("2026-10-05T10:00:00Z");
    const long = "x".repeat(262_144);
    const ids: string[] = [];
    for (let i = 0; i < 32; i++) ids.unshift((await store.addSubmission(asha, { ...sub(p1.id, i === 0 ? "passed" : "wrong_answer"), answer: long }, new Date(at + i * 1000))).id);
    expect((await store.submissions(asha, { problemId: p1.id, limit: 100 })).map((s) => s.id)).toEqual(ids.slice(0, 30));
    const bare = await store.submissions(asha, { problemId: p1.id, limit: 500, bare: true });
    expect(bare.map((s) => [s.id, s.answer])).toEqual(ids.map((id) => [id, ""]));
    // One of them by its id, with its text.
    expect((await store.submissions(asha, { problemId: p1.id, id: ids[31]! })).map((s) => [s.status, s.answer.length])).toEqual([["passed", long.length]]);

    const since = await store.submittedSince(asha, new Date(at + 30_000));
    expect(since.count).toBe(2);
    expect(since.bytes).toBeGreaterThan(0);
    expect(await store.submittedSince(asha, new Date(at + 60_000))).toEqual({ count: 0, bytes: 0 });
  });

  it("are a learner's own: their list, their progress, and nobody else's, even by raw SQL", async () => {
    const [asha, ravi] = [await learner(), await learner(A, "ravi@example.com", "Ravi")];
    const p1 = await store.addProblem(A, draft("stable-sort"));
    const p2 = await store.addProblem(A, draft("two-sum", { difficulty: "medium" }));
    // One before the other: PGlite's clock goes by the millisecond, and two of one moment are listed in either order.
    await store.addSubmission(practiceLearner(A, asha.id), sub(p1.id, "wrong_answer"), new Date(Date.now() - 5));
    await store.addSubmission(practiceLearner(A, asha.id), sub(p1.id, "passed"));
    await store.addSubmission(practiceLearner(A, ravi.id), sub(p2.id, "passed"));

    expect((await store.submissions(practiceLearner(A, asha.id))).map((s) => s.status)).toEqual(["passed", "wrong_answer"]);
    // Asking about Ravi as Asha still returns Asha's.
    expect((await store.submissions(practiceLearner(A, asha.id), { learnerId: ravi.id })).every((s) => s.learnerId === asha.id)).toBe(true);
    expect(await store.submissions(practiceLearner(A, null))).toEqual([]);
    expect((await store.submissions(practiceStaff(A), { learnerId: ravi.id })).map((s) => s.problemId)).toEqual([p2.id]);

    const progress = await store.progress(practiceLearner(A, asha.id));
    expect(progress.solved.map((s) => s.problemId)).toEqual([p1.id]);
    expect(progress.attempted).toEqual([p1.id]);
    expect(progress.days).toHaveLength(1);
    expect(progress.days[0]).toMatchObject({ accepted: 1, submitted: 2 });

    // Row-level security, beneath the store: a learner's transaction sees only their rows.
    const raw = await sql.transaction((tx) => tx.query<{ n: string }>(`SELECT count(*) AS n FROM practice_submissions`), {
      "parikshaa.org_id": A,
      "parikshaa.actor": "learner",
      "parikshaa.learner_id": asha.id,
    });
    expect(Number(raw[0]!.n)).toBe(2);
  });

  it("cannot be written in another learner's name", async () => {
    const [asha, ravi] = [await learner(), await learner(A, "ravi@example.com", "Ravi")];
    const p1 = await store.addProblem(A, draft("stable-sort"));
    const forged = sql.transaction(
      (tx) =>
        tx.query(`INSERT INTO practice_submissions (org_id, id, learner_id, problem_id, answer, status) VALUES ($1, 'x', $2, $3, '1', 'passed')`, [
          A,
          ravi.id,
          p1.id,
        ]),
      { "parikshaa.org_id": A, "parikshaa.actor": "learner", "parikshaa.learner_id": asha.id },
    );
    await expect(forged).rejects.toThrow(/row-level security/);
  });

  it("add up to per-problem counts, each learner once", async () => {
    const [asha, ravi] = [await learner(), await learner(A, "ravi@example.com", "Ravi")];
    const p1 = await store.addProblem(A, draft("stable-sort"));
    const p2 = await store.addProblem(A, draft("two-sum"));
    await store.addSubmission(practiceLearner(A, asha.id), sub(p1.id, "passed"));
    await store.addSubmission(practiceLearner(A, ravi.id), sub(p1.id, "wrong_answer"));
    await store.addSubmission(practiceLearner(A, ravi.id), sub(p1.id, "passed"));
    await store.addSubmission(practiceLearner(A, ravi.id), sub(p2.id, "passed"));

    const stats = Object.fromEntries((await store.problemStats(A)).map((s) => [s.problemId, s]));
    expect(stats[p1.id]).toMatchObject({ submissions: 3, accepted: 2, solvedBy: 2 });
    // One problem's alone says the same as the site's list.
    expect(await store.problemStatsOf(A, p1.slug)).toEqual(stats[p1.id]);
    expect([await store.problemStatsOf(A, "no-such-problem"), await store.problemStatsOf(B, p1.slug)]).toEqual([null, null]);
  });
});

describe("contests", () => {
  it("are listed for learners, and gather the submissions made in them", async () => {
    const asha = await learner();
    const p1 = await store.addProblem(A, draft("stable-sort"));
    const contest = await store.saveContest(A, null, {
      slug: "weekly-1",
      title: "Weekly 1",
      description: "",
      startsAt: new Date(Date.now() - 60_000).toISOString(),
      endsAt: new Date(Date.now() + 3_600_000).toISOString(),
      problemIds: [p1.id],
    });
    expect((await store.contests(practiceLearner(A, null))).map((c) => c.slug)).toEqual(["weekly-1"]);
    await store.addSubmission(practiceLearner(A, asha.id), sub(p1.id, "passed", contest!.id));
    await store.addSubmission(practiceLearner(A, asha.id), sub(p1.id, "passed"));
    expect((await store.contestSubmissions(A, contest!.id)).map((s) => s.name)).toEqual(["Asha"]);
    // A wrong try at its problem from practice's own page is among them for one who takes part, and for nobody else.
    await store.addSubmission(practiceLearner(A, asha.id), sub(p1.id, "wrong_answer"));
    await store.addSubmission(practiceLearner(A, (await learner(A, "ravi@example.com", "Ravi")).id), sub(p1.id, "wrong_answer"));
    expect((await store.contestSubmissions(A, contest!.id)).map((s) => [s.name, s.status, s.contestId])).toEqual([["Asha", "passed", contest!.id], ["Asha", "wrong_answer", null]]);
  });
});

describe("discussion", () => {
  it("shows learners what is not hidden, and lets them write only as themselves", async () => {
    const asha = await learner();
    const p1 = await store.addProblem(A, draft("stable-sort"));
    await comment(asha.id, "c-1", p1.id, "Asha", "Why is quicksort not stable?");
    await comment(asha.id, "c-2", p1.id, "Asha", "Think about equal keys.");
    await learnScoped(sql, practiceStaff(A), (tx) => tx.query(`UPDATE practice_comments SET hidden_at = now() WHERE id = 'c-1'`));

    expect((await comments(practiceLearner(A, null), p1.id)).map((c) => c.body)).toEqual(["Think about equal keys."]);
    expect((await comments(practiceStaff(A), p1.id)).map((c) => c.hidden)).toEqual([true, false]);
    const ravi = await learner(A, "ravi@example.com", "Ravi");
    await expect(comment(ravi.id, "c-3", p1.id, "Nobody", "hi", practiceLearner(A, null))).rejects.toThrow(/row-level security/);
    await expect(comment(ravi.id, "c-4", p1.id, "Ravi", "hi", practiceLearner(A, asha.id))).rejects.toThrow(/row-level security/);
  });
});

/** The table under the discussion (learn-social-store.ts is its code), as its policies let a scope write and read it. */
const comment = (learnerId: string, id: string, problemId: string, name: string, body: string, scope: PracticeScope = practiceLearner(A, learnerId)) =>
  learnScoped(sql, scope, (tx) => tx.query(`INSERT INTO practice_comments (org_id, id, problem_id, learner_id, author_name, body) VALUES ($1, $2, $3, $4, $5, $6)`, [A, id, problemId, learnerId, name, body]));
const comments = (scope: PracticeScope, problemId: string) =>
  learnScoped(sql, scope, (tx) => tx.query<{ name: string; body: string; hidden: boolean }>(`SELECT author_name AS name, body, hidden_at IS NOT NULL AS hidden FROM practice_comments WHERE org_id = $1 AND problem_id = $2 ORDER BY created_at, id`, [A, problemId]));

describe("a problem's inline tests, moved to storage", () => {
  const code = (tests: unknown[]): Question => ({ id: questionId("q"), kind: "code", stem: "Add.", maxScore: 10, rubric: [], language: "python", tests: tests as never });
  const t = (i: number, size: number) => ({ id: `t-${i}`, input: "x".repeat(size), expected: "1\n", hidden: i > 0, weight: 1 });

  it("lists code problems whose inline tests are over a size, a page at a time, and replaces a question only as it was read", async () => {
    const big = await store.addProblem(A, draft("big", { question: code([t(0, 10), t(1, 70_000)]) }));
    await store.addProblem(A, draft("small", { question: code([t(0, 10), t(1, 10)]) }));
    await store.addProblem(A, draft("mcq"));
    const other = await store.addProblem(A, draft("big-two", { question: code([t(0, 10), t(1, 80_000)]) }));
    const all = await store.inlineTestProblems(A, { after: null, limit: 10, minBytes: 64 * 1024, withQuestion: true });
    expect(all.items.map((r) => r.slug).sort()).toEqual(["big", "big-two"]);
    expect(all.next).toBeNull();
    const first = all.items[0]!;
    expect(first.textBytes).toBeGreaterThan(64 * 1024);
    expect(first.question).toMatchObject({ kind: "code" });
    const rest = await store.inlineTestProblems(A, { after: first.id, limit: 10, minBytes: 64 * 1024, withQuestion: false });
    expect(rest.items.map((r) => r.id)).toEqual([all.items[1]!.id]);
    expect(rest.items[0]!.question).toBeUndefined();
    expect(await store.inlineTestProblems(B, { after: null, limit: 10, minBytes: 0, withQuestion: false })).toEqual({ items: [], next: null });

    const slim: Question = { id: questionId(big.id), kind: "code", stem: "Add.", maxScore: 10, rubric: [], language: "python", storedTests: { sha256: "c".repeat(64), count: 2, hidden: 1, bytes: 70_200, samples: [t(0, 10)] } };
    const row = all.items.find((r) => r.id === big.id)!;
    expect(await store.replaceQuestion(A, big.id, "2001-01-01 00:00:00+00", slim)).toBe(false);
    expect(await store.replaceQuestion(A, big.id, row.seen, slim)).toBe(true);
    // Read once, replaced once: a second write on the same reading is refused.
    expect(await store.replaceQuestion(A, big.id, row.seen, slim)).toBe(false);
    expect((await store.problemBySlug(practiceStaff(A), "big"))!.question).toEqual(slim);
    expect((await store.inlineTestProblems(A, { after: null, limit: 10, minBytes: 64 * 1024, withQuestion: false })).items.map((r) => r.id)).toEqual([other.id]);
  });

  it("finds them by what the question takes on disk alone, measures the tests on the page's rows in Postgres, and passes over the rows not over 64 KiB", async () => {
    // Exactly `bytes` of tests' JSON as Postgres writes it.
    const sized = (bytes: number) => [{ ...t(0, 0), input: "x".repeat(bytes - jsonTextBytes([t(0, 0)])) }];
    const slimmed: Question = { id: questionId("q"), kind: "code", stem: "Add.", maxScore: 10, rubric: [], language: "python", storedTests: { sha256: "c".repeat(64), count: 2, hidden: 1, bytes: 70_200, samples: [t(0, 10)] } };
    const ids = new Map<string, string>();
    for (const [slug, q] of [
      ["a-small", code([t(0, 10), t(1, 10)])],
      ["b-over", code(sized(64 * 1024 + 1))],
      ["c-under", code(sized(64 * 1024))],
      ["d-slim", slimmed],
      ["e-mcq", question],
      // The worst pglz does for us: a byte JSON writes in six (\u0001), over and over.
      ["f-packed", code([{ ...t(1, 0), input: "\u0001".repeat(11_000) }])],
      ["g-big", code([t(0, 10), t(1, 70_000)])],
    ] as const) {
      ids.set(slug, (await store.addProblem(A, draft(slug, { question: q as Question }))).id);
    }
    await db.exec(`RESET ROLE`);
    const own = await sql.query<{ id: string; slug: string; text_bytes: number | null; stored_bytes: number }>(
      `SELECT id, slug, CASE WHEN question->>'kind' = 'code' THEN octet_length((question->'tests')::text) END AS text_bytes, pg_column_size(question) AS stored_bytes FROM practice_problems WHERE org_id = $1 ORDER BY id`,
      [A],
    );
    await db.exec(`SET ROLE parikshaa_app`);
    const pg = new Map(own.map((r) => [r.slug, r]));
    expect(pg.get("b-over")!.text_bytes).toBe(64 * 1024 + 1);
    expect(pg.get("c-under")!.text_bytes).toBe(64 * 1024);

    // One row at a time: a page can list none and still go on.
    const listed: string[] = [];
    const read: string[] = [];
    for (let after: string | null = null; ; ) {
      const page = await store.inlineTestProblems(A, { after, limit: 1, minBytes: 64 * 1024, withQuestion: false });
      listed.push(...page.items.map((r) => r.slug));
      if (page.next === null) break;
      read.push(page.next);
      after = page.next;
    }
    expect(read).toEqual(own.filter((r) => r.stored_bytes > storedFloor(64 * 1024)).map((r) => r.id));
    const over = own.filter((r) => (r.text_bytes ?? 0) > 64 * 1024).map((r) => r.slug);
    expect([...listed].sort()).toEqual(["b-over", "f-packed", "g-big"]);
    expect(listed).toEqual(over);

    const all = await store.inlineTestProblems(A, { after: null, limit: 50, minBytes: 64 * 1024, withQuestion: true });
    for (const row of all.items) expect([row.slug, row.textBytes, row.storedBytes]).toEqual([row.slug, pg.get(row.slug)!.text_bytes, pg.get(row.slug)!.stored_bytes]);
    const packed = all.items.find((r) => r.slug === "f-packed")!;
    expect(packed.textBytes).toBeGreaterThan(64 * 1024);
    // Over a hundred bytes of JSON per byte on disk.
    expect(packed.storedBytes * 100).toBeLessThan(packed.textBytes);
    expect(packed.storedBytes).toBeGreaterThan(storedFloor(64 * 1024));
    expect(all.items.find((r) => r.slug === "b-over")!.question).toMatchObject({ kind: "code", tests: [{ id: "t-0" }] });
  });

  it("runs the move's statements under its own statement timeout, and only those", async () => {
    const big = await store.addProblem(A, draft("big", { question: code([t(0, 10), t(1, 70_000)]) }));
    const seen: string[] = [];
    const spy: SqlExecutor = {
      query: <Row>(text: string, params?: readonly unknown[]) => sql.query<Row>(text, params),
      exec: (text: string) => sql.exec(text),
      transaction: <T>(fn: (tx: SqlExecutor) => Promise<T>, settings?: TransactionSettings) =>
        sql.transaction(async (tx) => {
          seen.push((await tx.query<{ statement_timeout: string }>(`SHOW statement_timeout`))[0]!.statement_timeout);
          return fn(tx);
        }, settings),
    };
    const watched = new PracticeStore(spy);
    const [row] = (await watched.inlineTestProblems(A, { after: null, limit: 4, minBytes: 64 * 1024, withQuestion: false })).items;
    expect(await watched.replaceQuestion(A, big.id, row!.seen, code([t(0, 10)]))).toBe(true);
    await watched.problemBySlug(practiceStaff(A), "big");
    expect(seen).toEqual(["1min", "1min", "0"]);
  });

  // Plan 142p (content-reproject.ts): a live editorial written again as publishing writes it now.
  it("puts an editorial in place only while the row is as it was read, moves its updated_at, and runs under the move's statement timeout", async () => {
    const big = await store.addProblem(A, draft("big", { question: code([t(0, 10), t(1, 70_000)]), editorial: "As published." }));
    const timeouts: string[] = [];
    const spy: SqlExecutor = {
      query: <Row>(text: string, params?: readonly unknown[]) => sql.query<Row>(text, params),
      exec: (text: string) => sql.exec(text),
      transaction: <T>(fn: (tx: SqlExecutor) => Promise<T>, settings?: TransactionSettings) =>
        sql.transaction(async (tx) => {
          timeouts.push((await tx.query<{ statement_timeout: string }>(`SHOW statement_timeout`))[0]!.statement_timeout);
          return fn(tx);
        }, settings),
    };
    const watched = new PracticeStore(spy);
    const [row] = (await store.inlineTestProblems(A, { after: null, limit: 4, minBytes: 64 * 1024, withQuestion: false })).items;
    const before = (await store.problemBySlug(practiceStaff(A), "big"))!;
    expect(await watched.setEditorial(A, big.id, "2001-01-01 00:00:00+00", "Stale.")).toBe(false);
    expect(await watched.setEditorial(B, big.id, row!.seen, "Another organisation's.")).toBe(false);
    expect(await store.problemBySlug(practiceStaff(A), "big")).toEqual(before);
    expect(await watched.setEditorial(A, big.id, row!.seen, "Written again.")).toBe(true);
    // Read once, written once: its updated_at moved, so a second write on the same reading is refused.
    expect(await watched.setEditorial(A, big.id, row!.seen, "Twice.")).toBe(false);
    const after = (await store.problemBySlug(practiceStaff(A), "big"))!;
    expect(after.editorial).toBe("Written again.");
    expect(after.question).toEqual(before.question);
    expect(timeouts).toEqual(["1min", "1min", "1min", "1min"]);
  });
});

// Plan P09 (slice H2 of docs/learn/launch/NEXT-UI.md; F1-bilingual.md §3.4): a problem's text in its other language.
describe("a problem's text in another language", () => {
  const hinglish: ProblemTextOverlay = {
    title: "Kaunsa sort stable hai",
    stem: "Kaunsa sort stable hai?",
    options: ["quicksort", "mergesort"],
    editorial: "Merge sort barabar keys ka order rakhta hai.",
    hint: "",
  };
  const english: ProblemTextOverlay = { title: "Which sort is stable", stem: "Which sort is stable?", options: ["quicksort", "mergesort"], editorial: "Merge sort keeps equal keys in order.", hint: "" };
  const staff = practiceStaff(A);
  const seenOf = async (id: string) => {
    await db.exec(`RESET ROLE`);
    const [row] = await sql.query<{ seen: string }>(`SELECT updated_at::text AS seen FROM practice_problems WHERE id = $1`, [id]);
    await db.exec(`SET ROLE parikshaa_app`);
    return row!.seen;
  };
  const languageOf = async (slug: string) => {
    const p = (await store.problemBySlug(staff, slug, { withTranslations: true }))!;
    return { textLanguage: p.textLanguage, translations: p.translations };
  };
  /** A code problem: a visible test with an explanation, and a hidden one. */
  const coded: Question = {
    id: questionId("q"),
    kind: "code",
    stem: "Add.",
    maxScore: 10,
    rubric: [],
    language: "python",
    tests: [
      { id: "samples-1", input: "1 2\n", expected: "3\n", hidden: false, weight: 1, explanation: "1 + 2 = 3." },
      { id: "hidden-1", input: "5 5\n", expected: "10\n", hidden: true, weight: 1 },
    ],
  };
  const codedText: ProblemTextOverlay = { title: "Do jodo", stem: "Jodo.", editorial: "", hint: "", tests: { "samples-1": "1 + 2 = 3 hota hai." } };

  it("is kept with the problem, and read only when asked, by the one problem's read: never by a list, nor its query", async () => {
    const p = await store.addProblem(A, draft("stable-sort", { translations: { "hi-Latn": hinglish } }));
    await store.addProblem(A, draft("draft-problem", { published: false, translations: { "hi-Latn": hinglish } }));
    expect(p).not.toHaveProperty("translations");
    const visitor = practiceLearner(A, null);
    expect(await store.problemBySlug(visitor, "stable-sort", { withTranslations: true })).toEqual({ ...p, textLanguage: "en", translations: { "hi-Latn": hinglish } });
    expect(await store.problemBySlug(visitor, "stable-sort")).toEqual(p);
    // A learner reads a hidden problem's no more than the problem.
    expect(await store.problemBySlug(visitor, "draft-problem", { withTranslations: true })).toBeNull();
    expect(await store.problemBySlug(practiceLearner(B, null), "stable-sort", { withTranslations: true })).toBeNull();

    // Every query a list makes, as the database is asked it: the columns stay in the table (F1-A7, payload size).
    const asked: string[] = [];
    const watch = (inner: SqlExecutor): SqlExecutor => ({
      query: <Row>(text: string, params?: readonly unknown[]) => (asked.push(text), inner.query<Row>(text, params)),
      exec: (text: string) => (asked.push(text), inner.exec(text)),
      transaction: <T>(fn: (tx: SqlExecutor) => Promise<T>, settings?: TransactionSettings) => inner.transaction((tx) => fn(watch(tx)), settings),
    });
    const watched = new PracticeStore(watch(sql));
    const lists = [
      await watched.problems(staff),
      await watched.problemsByIds(staff, [p.id]),
      await watched.problemBriefs(staff),
      await watched.problemBriefsByIds(staff, [p.id]),
      await watched.problemKeys(staff),
      await watched.problemTexts(staff),
      await watched.problemBySlug(staff, "stable-sort"),
    ];
    for (const list of lists) expect(JSON.stringify(list)).not.toMatch(/translations|textLanguage|Kaunsa/);
    expect(asked.filter((q) => /practice_problems/.test(q)).length).toBeGreaterThanOrEqual(lists.length);
    for (const q of asked) expect(q).not.toMatch(/translations|text_language/);
  });

  it("stays when the problem is saved without it, language and all, and changes, with the problem's language, when saved with them", async () => {
    const p = await store.addProblem(A, draft("stable-sort"));
    expect(await languageOf("stable-sort")).toEqual({ textLanguage: "en", translations: {} });
    await store.updateProblem(A, p.id, draft("stable-sort", { translations: { "hi-Latn": hinglish } }));
    // The console saves a problem without its texts in other languages: they stay.
    await store.updateProblem(A, p.id, draft("stable-sort", { editorial: "Edited." }));
    expect((await store.problemBySlug(staff, "stable-sort"))!.editorial).toBe("Edited.");
    expect(await languageOf("stable-sort")).toEqual({ textLanguage: "en", translations: { "hi-Latn": hinglish } });
    await store.updateProblem(A, p.id, draft("stable-sort", { textLanguage: "hi-Latn", translations: { en: english } }));
    expect(await languageOf("stable-sort")).toEqual({ textLanguage: "hi-Latn", translations: { en: english } });
    // Saved again without either: still in Hinglish, with its English.
    await store.updateProblem(A, p.id, draft("stable-sort", { editorial: "Again." }));
    expect(await languageOf("stable-sort")).toEqual({ textLanguage: "hi-Latn", translations: { en: english } });
    await store.updateProblem(A, p.id, draft("stable-sort", { textLanguage: "en", translations: {} }));
    expect(await languageOf("stable-sort")).toEqual({ textLanguage: "en", translations: {} });
  });

  it("refuses a text with a key no overlay has (an answer key), in a language there is none of, or in the problem's own, and writes nothing", async () => {
    const leaky = { ...hinglish, correctIndex: 1 } as ProblemTextOverlay;
    await expect(store.addProblem(A, draft("leaky", { translations: { "hi-Latn": leaky } }))).rejects.toThrow(/correctIndex/);
    await expect(store.addProblem(A, draft("leaky", { translations: { "hi-Latn": { ...hinglish, passage: { text: "Ek", expected: "2" } as never } } }))).rejects.toThrow(/expected/);
    await expect(store.addProblem(A, draft("leaky", { translations: { fr: hinglish } as never }))).rejects.toThrow(/fr/);
    await expect(store.addProblem(A, draft("leaky", { translations: { "hi-Latn": { ...hinglish, title: "" } } }))).rejects.toThrow();
    await expect(store.addProblem(A, draft("leaky", { translations: { en: english } }))).rejects.toThrow(/practice_problems_translations_ok/);
    const p = await store.addProblem(A, draft("stable-sort"));
    await expect(store.updateProblem(A, p.id, draft("stable-sort", { editorial: "Edited.", translations: { "hi-Latn": leaky } }))).rejects.toThrow(/correctIndex/);
    expect((await store.problems(staff)).map((x) => [x.slug, x.editorial])).toEqual([["stable-sort", "Merge sort keeps equal keys in order."]]);
  });

  it("refuses a text that does not fit the question: a hidden test's explanation, or an MCQ's options not one for each of its own", async () => {
    await expect(store.addProblem(A, draft("coded", { question: coded, translations: { "hi-Latn": { ...codedText, tests: { "hidden-1": "5 + 5 = 10." } } } }))).rejects.toThrow(
      /hidden-1: not a test the learner is shown/,
    );
    await expect(store.addProblem(A, draft("coded", { question: coded, translations: { "hi-Latn": { ...codedText, tests: { "samples-9": "Nahi hai." } } } }))).rejects.toThrow(/samples-9/);
    await expect(store.addProblem(A, draft("stable-sort", { translations: { "hi-Latn": { ...hinglish, options: ["quicksort"] } } }))).rejects.toThrow(/options: 1 of them, the question has 2/);
    await expect(store.addProblem(A, draft("coded", { question: coded, translations: { "hi-Latn": { ...codedText, options: ["ek"] } } }))).rejects.toThrow(/options/);
    expect(await store.problems(staff)).toEqual([]);

    const p = await store.addProblem(A, draft("coded", { question: coded, translations: { "hi-Latn": codedText } }));
    expect(await languageOf("coded")).toEqual({ textLanguage: "en", translations: { "hi-Latn": codedText } });
    const m = await store.addProblem(A, draft("stable-sort"));
    await expect(store.updateProblem(A, m.id, draft("stable-sort", { translations: { "hi-Latn": { ...hinglish, options: ["a", "b", "c"] } } }))).rejects.toThrow(/options/);
    // setTranslations checks against the row's question, which it reads.
    const seen = await seenOf(p.id);
    await expect(store.setTranslations(A, p.id, seen, { "hi-Latn": { ...codedText, tests: { "hidden-1": "5 + 5 = 10." } } })).rejects.toThrow(/hidden-1/);
    expect(await seenOf(p.id)).toBe(seen);
    expect(await store.setTranslations(A, p.id, seen, { "hi-Latn": { ...codedText, tests: { "samples-1": "Teen." } } })).toBe(true);
    expect(await languageOf("coded")).toEqual({ textLanguage: "en", translations: { "hi-Latn": { ...codedText, tests: { "samples-1": "Teen." } } } });
  });

  it("is put in place only while the row is as it was read, moves its updated_at, and leaves the rest of the row", async () => {
    const p = await store.addProblem(A, draft("stable-sort"));
    const seen = await seenOf(p.id);
    expect(await store.setTranslations(A, p.id, "2001-01-01 00:00:00+00", { "hi-Latn": hinglish })).toBe(false);
    expect(await store.setTranslations(B, p.id, seen, { "hi-Latn": hinglish })).toBe(false);
    await expect(store.setTranslations(A, p.id, seen, { "hi-Latn": { ...hinglish, tests: { "samples-1": 1 } } as never })).rejects.toThrow(/tests/);
    expect(await seenOf(p.id)).toBe(seen);
    expect(await store.setTranslations(A, p.id, seen, { "hi-Latn": hinglish })).toBe(true);
    // Read once, written once: its updated_at moved, so a second write on the same reading is refused.
    expect(await seenOf(p.id)).not.toBe(seen);
    expect(await store.setTranslations(A, p.id, seen, {})).toBe(false);
    expect(await store.problemBySlug(staff, "stable-sort", { withTranslations: true })).toEqual({ ...p, updatedAt: expect.any(String), textLanguage: "en", translations: { "hi-Latn": hinglish } });
  });

  it("reads a text the strict overlay refuses as missing, so the problem shows in its own language", async () => {
    const p = await store.addProblem(A, draft("stable-sort", { translations: { "hi-Latn": hinglish } }));
    await db.exec(`RESET ROLE`);
    await sql.query(`UPDATE practice_problems SET translations = $2 WHERE id = $1`, [p.id, JSON.stringify({ "hi-Latn": { ...hinglish, correctIndex: 1 } })]);
    await db.exec(`SET ROLE parikshaa_app`);
    expect(await store.problemBySlug(practiceLearner(A, null), "stable-sort", { withTranslations: true })).toEqual({ ...p, textLanguage: "en", translations: {} });
  });

  // Plan P21 (slice H4): a lesson's quiz in the reading language, and the lists' titles in it.
  it("is read with the problems by their ids only when asked", async () => {
    const p = await store.addProblem(A, draft("stable-sort", { translations: { "hi-Latn": hinglish } }));
    const q = await store.addProblem(A, draft("plain", { position: 1 }));
    expect(await store.problemsByIds(staff, [q.id, p.id])).toEqual([p, q]);
    expect(await store.problemsByIds(staff, [q.id, p.id], { withTranslations: true })).toEqual([
      { ...p, textLanguage: "en", translations: { "hi-Latn": hinglish } },
      { ...q, textLanguage: "en", translations: {} },
    ]);
  });

  it("gives every published problem's titles by id, and a stamp that moves with any change", async () => {
    const p = await store.addProblem(A, draft("stable-sort", { translations: { "hi-Latn": hinglish } }));
    const q = await store.addProblem(A, draft("plain", { position: 1 }));
    await store.addProblem(A, draft("hidden", { position: 2, published: false, translations: { "hi-Latn": { ...hinglish, title: "Chhupa" } } }));
    await store.addProblem(B, draft("theirs", { translations: { "hi-Latn": { ...hinglish, title: "Unka" } } }));
    const learner = practiceLearner(A, null);
    expect(await store.problemTitles(learner)).toEqual(
      new Map([
        [p.id, { textLanguage: "en", titles: { "hi-Latn": "Kaunsa sort stable hai" } }],
        [q.id, { textLanguage: "en", titles: {} }],
      ]),
    );
    // Staff read every one of their own, the hidden one too.
    expect((await store.problemTitles(staff)).size).toBe(3);
    // The stamp moves when a row is written, whatever its updated_at (also one written earlier than the latest).
    const stamp = await store.problemTitleStamp(learner);
    expect(await store.problemTitleStamp(learner)).toBe(stamp);
    expect(await store.setTranslations(A, q.id, await seenOf(q.id), { "hi-Latn": { ...hinglish, title: "Saada" } })).toBe(true);
    const moved = await store.problemTitleStamp(learner);
    expect(moved).not.toBe(stamp);
    await db.exec(`RESET ROLE`);
    await sql.query(`UPDATE practice_problems SET updated_at = updated_at - interval '1 day' WHERE id = $1`, [p.id]);
    await db.exec(`SET ROLE parikshaa_app`);
    expect(await store.problemTitleStamp(learner)).not.toBe(moved);
    expect((await store.problemTitles(learner)).get(q.id)).toEqual({ textLanguage: "en", titles: { "hi-Latn": "Saada" } });
  });
});

describe("a problem's search fields (seo, migration 0090)", () => {
  const SEO = { title: "Stable sorting in C++ and Java", description: "Which sorts keep equal keys in their order.", keywords: ["stable sort", "merge sort", "sorting", "c++"] };

  it("reads none before 0090, and only when asked", async () => {
    await store.addProblem(A, draft("stable-sort"));
    const plain = (await store.problemBySlug(practiceLearner(A, null), "stable-sort"))!;
    expect(plain).not.toHaveProperty("seo");
    expect(await store.problemBySlug(practiceLearner(A, null), "stable-sort", { withSeo: true })).toEqual({ ...plain, seo: null });
  });

  it("reads a published problem's as its learners may read the problem, and serves one of another shape as none", async () => {
    await store.addProblem(A, draft("stable-sort"));
    await store.addProblem(A, draft("draft-sort", { published: false }));
    await store.addProblem(A, draft("odd-sort"));
    // 0090 as lane 2A writes it: a nullable jsonb column (IF NOT EXISTS: the same once 0090 is in this branch).
    await db.exec(`RESET ROLE`);
    await db.exec(`ALTER TABLE practice_problems ADD COLUMN IF NOT EXISTS seo jsonb`);
    await sql.query(`UPDATE practice_problems SET seo = $1::jsonb WHERE slug IN ('stable-sort', 'draft-sort')`, [JSON.stringify(SEO)]);
    await sql.query(`UPDATE practice_problems SET seo = '{"title": "x", "keywords": "not a list"}'::jsonb WHERE slug = 'odd-sort'`);
    await db.exec(`SET ROLE parikshaa_app`);
    // A store that asked before the column came keeps its answer; a new one (a new process) reads it.
    const fresh = new PracticeStore(sql);
    const visitor = practiceLearner(A, null);
    expect((await fresh.problemBySlug(visitor, "stable-sort", { withSeo: true }))!.seo).toEqual(SEO);
    expect((await fresh.problemBySlug(visitor, "stable-sort", { withSeo: true, withTranslations: true }))!).toMatchObject({ seo: SEO, textLanguage: "en" });
    expect(await fresh.problemBySlug(visitor, "draft-sort", { withSeo: true })).toBeNull();
    expect((await fresh.problemBySlug(practiceStaff(A), "draft-sort", { withSeo: true }))!.seo).toEqual(SEO);
    expect((await fresh.problemBySlug(visitor, "odd-sort", { withSeo: true }))!.seo).toBeNull();
    expect(await fresh.problemBySlug(practiceLearner(B, null), "stable-sort", { withSeo: true })).toBeNull();
  });
});

describe("the live visuals, on the same database", () => {
  it("are the store's VisualStore", async () => {
    const p = await store.addProblem(A, draft("stable-sort"));
    expect(await store.visuals.listFor(A, { kind: "problem", id: p.id })).toEqual([]);
  });
});
