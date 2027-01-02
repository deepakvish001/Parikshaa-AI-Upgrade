import { PGlite } from "@electric-sql/pglite";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { escapeLike, orgId, questionId, type Question } from "@parikshaa/core";
import { LearnSearchStore } from "./learn-search-store.js";
import { migrate } from "./migrate.js";
import { practiceLearner, PracticeStore } from "./practice-store.js";
import { PrepCommunityStore } from "./prep-community-store.js";
import { PrepStore } from "./prep-store.js";
import { pgliteExecutor, type SqlExecutor } from "./sql.js";

/** Learn's global search (TP1 L5b; migration 0100's title indexes), as `parikshaa_app`: what a learner may find, best first. */

const A = orgId("org-a");
const B = orgId("org-b");

let db: PGlite;
let sql: SqlExecutor;
let practice: PracticeStore;
let prep: PrepStore;
let community: PrepCommunityStore;
let search: LearnSearchStore;

const mcq: Question = { id: questionId("q"), kind: "mcq", stem: "Which?", maxScore: 1, rubric: [], options: ["a", "b"], correctIndex: 1 };
const sqlCode = { id: questionId("q2"), kind: "code", stem: "Write a query", maxScore: 1, rubric: [], language: "sql", tests: [] } as unknown as Question;
const words = (text: string) => ({ text, like: escapeLike(text) });

beforeEach(async () => {
  db = new PGlite();
  sql = pgliteExecutor(db);
  await migrate(sql);
  await sql.query(`INSERT INTO organisations (id, name) VALUES ($1, 'A'), ($2, 'B')`, [A, B]);
  await db.exec(`SET ROLE parikshaa_app`);
  practice = new PracticeStore(sql);
  prep = new PrepStore(sql);
  community = new PrepCommunityStore(sql);
  search = new LearnSearchStore(sql);
});

afterEach(async () => {
  await db.close();
});

let position = 0;
const problem = (slug: string, title: string, more: { tags?: string[]; published?: boolean; question?: Question; hinglish?: string; org?: typeof A } = {}) =>
  practice.addProblem(more.org ?? A, {
    slug,
    title,
    question: more.question ?? mcq,
    difficulty: "easy",
    tags: more.tags ?? [],
    editorial: "",
    fromBank: null,
    position: position++,
    published: more.published ?? true,
    ...(more.hinglish === undefined ? {} : { translations: { "hi-Latn": { title: more.hinglish, stem: "Kaun sa?", options: ["a", "b"], editorial: "", hint: "" } } }),
  });
const lesson = (slug: string, title: string, published = true) => prep.saveLesson(A, null, { slug, title, body: "Body.", videoUrl: "", estMinutes: 12, published });

describe("learn search store", () => {
  it("finds published problems by title, exact before prefix before words, never a draft or another site's", async () => {
    await problem("sum-of-two", "Sum of two numbers");
    await problem("two-sum", "Two sum");
    await problem("two-sum-ii", "Two sum II");
    await problem("two-sum-draft", "Two sum draft", { published: false });
    await problem("b-two-sum", "Two sum", { org: B });
    const found = await search.problems(A, null, words("two sum"), 8);
    expect(found.map((p) => p.slug)).toEqual(["two-sum", "two-sum-ii", "sum-of-two"]);
    expect(found[0]).toMatchObject({ title: "Two sum", difficulty: "easy", kind: "mcq", languages: [], status: null, titles: { en: "Two sum" } });
    expect((await search.problems(A, null, words("two sum"), 1)).map((p) => p.slug)).toEqual(["two-sum"]);
  });

  it("finds a problem by its Hinglish title and by a tag, and gives a SQL problem its language", async () => {
    await problem("array-rotate", "Rotate an array", { hinglish: "Array ko ghumao", tags: ["arrays"] });
    await problem("top-salary", "Top salary", { question: sqlCode });
    expect((await search.problems(A, null, words("ghumao"), 8)).map((p) => [p.slug, p.titles["hi-Latn"]])).toEqual([["array-rotate", "Array ko ghumao"]]);
    expect((await search.problems(A, null, words("Arrays"), 8)).map((p) => p.slug)).toEqual(["array-rotate"]);
    expect(await search.problems(A, null, words("salary"), 8)).toMatchObject([{ slug: "top-salary", kind: "code", languages: ["sql"] }]);
  });

  it("takes % and _ as letters, not wildcards", async () => {
    await problem("percent", "Find 50% of a number");
    await problem("plain", "Find fifty of a number");
    expect((await search.problems(A, null, words("50%"), 8)).map((p) => p.slug)).toEqual(["percent"]);
    expect(await search.problems(A, null, words("%"), 8)).toHaveLength(1);
    expect(await search.problems(A, null, words("_"), 8)).toEqual([]);
  });

  it("tells a signed-in learner which they solved and which they tried", async () => {
    const solved = await problem("two-sum", "Two sum");
    const tried = await problem("two-sum-ii", "Two sum II");
    await problem("two-sum-iii", "Two sum III");
    const asha = await practice.createLearner({ orgId: A, email: "asha@example.com", name: "Asha", passwordHash: "h" });
    const scope = { ...practiceLearner(A, asha.id), actor: "learner" as const };
    const sub = (problemId: string, status: string) =>
      practice.addSubmission(scope, { problemId, contestId: null, language: null, answer: "1", status, passed: 0, total: 1, timeMs: null, memoryKb: null });
    await sub(solved.id, "failed");
    await sub(solved.id, "passed");
    await sub(tried.id, "failed");
    expect((await search.problems(A, asha.id, words("two sum"), 8)).map((p) => [p.slug, p.status])).toEqual([
      ["two-sum", "solved"],
      ["two-sum-ii", "attempted"],
      ["two-sum-iii", null],
    ]);
  });

  it("finds published lessons, premium or not, with their minutes", async () => {
    await lesson("graphs-intro", "Graphs: an introduction");
    await lesson("graphs-hidden", "Graphs unpublished", false);
    expect(await search.lessons(A, words("graphs"), 8)).toEqual([{ slug: "graphs-intro", title: "Graphs: an introduction", titles: { en: "Graphs: an introduction" }, estMinutes: 12 }]);
  });

  it("counts topics by tag and by a pattern's words, published problems only", async () => {
    await problem("p-a", "A", { tags: ["Dynamic Programming", "arrays"] });
    await problem("p-b", "B", { tags: ["dynamic programming"] });
    await problem("p-c", "C", { tags: ["dp"], published: false });
    await problem("p-d", "D", { tags: ["dp"] });
    expect(await search.tags(A, words("dynamic"), 8)).toEqual([
      { tag: "Dynamic Programming", family: "dsa", problems: 1 },
      { tag: "dynamic programming", family: "dsa", problems: 1 },
    ]);
    expect(await search.tags(A, words("arrays"), 8)).toEqual([{ tag: "arrays", family: "dsa", problems: 1 }]);
    expect(await search.patternProblems(A, ["dynamic-programming", "dp"])).toBe(3);
    expect(await search.patternProblems(A, [])).toBe(0);
  });

  it("finds companies by name with the published problems they asked in the window", async () => {
    const acme = (await community.saveCompany(A, null, { slug: "acme", name: "Acme", about: "" }))!;
    await community.saveCompany(A, null, { slug: "acme-labs", name: "Acme Labs", about: "" });
    const p1 = await problem("p1", "P1");
    const p2 = await problem("p2", "P2");
    const draft = await problem("p3", "P3", { published: false });
    for (const [problemId, reportedOn] of [
      [p1.id, "2026-12-01"],
      [p1.id, "2026-12-02"],
      [p2.id, "2025-01-01"],
      [draft.id, "2026-12-01"],
    ] as const) {
      await community.addReport(A, { companyId: acme.id, problemId, reportedOn, source: "staff", experienceId: null });
    }
    expect(await search.companies(A, words("acme"), "2026-06-01", 8)).toEqual([
      { slug: "acme", name: "Acme", problems: 1 },
      { slug: "acme-labs", name: "Acme Labs", problems: 0 },
    ]);
    expect(await search.companies(B, words("acme"), "2026-06-01", 8)).toEqual([]);
  });

  it("answers null for the catalog while a site has no rows, and its published courses once it does", async () => {
    expect(await search.catalog(A, words("java"), 8)).toBeNull();
    const node = (id: string, kind: string, slug: string, title: string, published: boolean) =>
      sql.transaction(
        (tx) =>
          tx.query(
            `INSERT INTO learn_catalog_nodes (org_id, id, kind, parent_id, slug, title, published, updated_by, translations) VALUES ($1, $2, $3, CASE WHEN $3 = 'roadmap' THEN 'h1' END, $4, $5, $6, 'staff', $7)`,
            [A, id, kind, slug, title, published, JSON.stringify(kind === "course" ? { "hi-Latn": { title: `${title} seekho` } } : {})],
          ),
        { "parikshaa.org_id": A, "parikshaa.actor": "staff", "parikshaa.attempt_id": "", "parikshaa.learner_id": "" },
      );
    await node("c1", "course", "java", "Java", true);
    await node("c2", "course", "java-draft", "Java next", false);
    await node("s1", "sheet", "java-sheet", "Java sheet", true);
    expect(await search.catalog(A, words("java"), 8)).toEqual([
      { slug: "java", kind: "course", title: "Java", titles: { en: "Java", "hi-Latn": "Java seekho" } },
      { slug: "java-sheet", kind: "sheet", title: "Java sheet", titles: { en: "Java sheet" } },
    ]);
    expect((await search.catalog(A, words("seekho"), 8))?.map((n) => n.slug)).toEqual(["java"]);
    // A roadmap is found once the hub it is under is published, as the catalog's pages show it.
    await node("h1", "hub", "java-hub", "Languages", false);
    await node("r1", "roadmap", "java-path", "Java path", false);
    const staff = (text: string) => sql.transaction((tx) => tx.query(text), { "parikshaa.org_id": A, "parikshaa.actor": "staff", "parikshaa.attempt_id": "", "parikshaa.learner_id": "" });
    await staff(`UPDATE learn_catalog_nodes SET published = true WHERE id = 'r1'`);
    const slugs = async () => (await search.catalog(A, words("java path"), 8))?.map((n) => n.slug);
    expect(await slugs()).toEqual([]);
    await staff(`UPDATE learn_catalog_nodes SET published = true WHERE id = 'h1'`);
    expect(await slugs()).toEqual(["java-path"]);
  });
});
