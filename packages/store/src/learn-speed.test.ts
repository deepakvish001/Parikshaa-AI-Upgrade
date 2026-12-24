import { PGlite } from "@electric-sql/pglite";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { escapeLike, orgId } from "@parikshaa/core";
import { LearnCatalogStore } from "./learn-catalog-store.js";
import { LearnCountsStore } from "./learn-counts-store.js";
import { LearnSearchStore } from "./learn-search-store.js";
import { migrate } from "./migrate.js";
import { practiceLearner, practiceStaff, PracticeStore, type PracticeScope } from "./practice-store.js";
import { PrepStore } from "./prep-store.js";
import { pgliteExecutor, type SqlExecutor } from "./sql.js";
import { reference, type ReferenceQuery } from "./testing/learn-speed-reference.js";

/**
 * Learn's list, count and search queries answer the same rows as before migration 0107 gave them columns of their own
 * to read (testing/learn-speed-reference.ts: the queries as they were), as `parikshaa_app`: over problems and lessons
 * in both languages, drafts, another organisation's, tags of every spelling and JSON a hand could have written.
 */

const A = orgId("org-a");
const B = orgId("org-b");
const ASHA = "asha";
const visitor = practiceLearner(A, null);
const staff = practiceStaff(A);

let db: PGlite;
let sql: SqlExecutor;
let practice: PracticeStore;
let prep: PrepStore;
let search: LearnSearchStore;

const run = <T>(scope: PracticeScope, q: ReferenceQuery) =>
  sql.transaction((tx) => tx.query<T>(q.text, q.params), {
    "parikshaa.org_id": scope.orgId,
    "parikshaa.actor": scope.actor,
    "parikshaa.attempt_id": "",
    "parikshaa.learner_id": scope.actor === "learner" ? (scope.learnerId ?? "") : "",
  });

const TITLES = ["Two sum", "Two sum II", "Sum of two numbers", "Graph search", "Find 50% of a number", "a_b in a name", "Rotate an array", "Longest path in a tree", "TWO SUM", "Array"];
const HINGLISH = ["Do number ka jod", "Array ko ghumao", "Two sum", "Graph me khojna", "50% nikaalo", "Ped ka sabse lamba raasta", ""];
const TAGS = ["arrays", "Dynamic Programming", "dynamic programming", "dp", "Two  Pointers", "two-pointers", " graph ", "---", "s0", "hash_map"];
const QUESTIONS = [
  `{"kind": "code", "language": "cpp", "languages": ["cpp", "java"]}`,
  `{"kind": "code", "language": "sql", "languages": []}`,
  `{"kind": "code", "language": "java", "languages": null}`,
  `{"kind": "code"}`,
  `{"kind": "mcq", "options": ["a", "b"], "language": "cpp"}`,
  `{"kind": "numeric", "expected": 4}`,
  `{"stem": "no kind"}`,
];
const TRANSLATIONS = (i: number, own: string) => {
  const h = HINGLISH[i % HINGLISH.length]!;
  if (own === "hi-Latn") return i % 2 === 0 ? { en: { title: `English ${h}` } } : {};
  // Now and then, what no write of ours makes: a title that is not text, a language that is no object.
  return i % 5 === 0 ? {} : i % 23 === 0 ? { "hi-Latn": { title: 42 } } : i % 29 === 0 ? { "hi-Latn": "array" } : { "hi-Latn": { title: h, stem: "x" } };
};

beforeAll(async () => {
  db = new PGlite();
  sql = pgliteExecutor(db);
  await migrate(sql);
  await sql.exec(`INSERT INTO organisations (id, name) VALUES ('org-a', 'A'), ('org-b', 'B')`);
  for (let i = 0; i < 160; i++) {
    const own = i % 11 === 0 ? "hi-Latn" : "en";
    await sql.query(
      `INSERT INTO practice_problems (org_id, id, slug, title, question, difficulty, tags, position, published, text_language, translations)
       VALUES ($1, $2, $2, $3, $4::jsonb, $5, $6, $7, $8, $9, $10::jsonb)`,
      [i % 16 === 15 ? B : A, `p-${i}`, TITLES[(i * 7) % TITLES.length], QUESTIONS[(i * 3) % QUESTIONS.length], ["easy", "medium", "hard"][i % 3], [TAGS[i % TAGS.length], TAGS[(i * 3) % TAGS.length]], i % 40, i % 9 !== 0, own, JSON.stringify(TRANSLATIONS(i, own))],
    );
  }
  for (let i = 0; i < 40; i++) {
    const own = i % 11 === 0 ? "hi-Latn" : "en";
    await sql.query(`INSERT INTO prep_lessons (org_id, id, slug, title, body, est_minutes, published, text_language, translations) VALUES ($1, $2, $2, $3, 'Body', $4, $5, $6, $7::jsonb)`, [
      i % 10 === 9 ? B : A,
      `l-${i}`,
      TITLES[(i * 3) % TITLES.length],
      5 + i,
      i % 7 !== 0,
      own,
      JSON.stringify(TRANSLATIONS(i, own)),
    ]);
    const org = i % 10 === 9 ? B : A;
    for (let q = 0; q < i % 4; q++) await sql.query(`INSERT INTO prep_lesson_quiz (org_id, lesson_id, position, problem_id) SELECT $1, $2, $3, id FROM practice_problems WHERE org_id = $1 ORDER BY id OFFSET $4 LIMIT 1`, [org, `l-${i}`, q, (i * 5 + q) % 9]);
  }
  await sql.exec(`INSERT INTO learners (org_id, id, email, name, password_hash) VALUES ('org-a', '${ASHA}', 'asha@example.com', 'Asha', 'x'), ('org-a', 'bala', 'bala@example.com', 'Bala', 'x')`);
  for (let i = 0; i < 120; i++) {
    if (i % 16 === 15) continue;
    await sql.query(`INSERT INTO practice_submissions (org_id, id, learner_id, problem_id, answer, status, passed, total, created_at) VALUES ('org-a', $1, $2, $3, '1', $4, 0, 1, now() - make_interval(days => $5))`, [
      `s-${i}`,
      i % 3 === 0 ? "bala" : ASHA,
      `p-${i}`,
      i % 2 === 0 ? "passed" : "failed",
      i % 50,
    ]);
  }
  await db.exec("SET ROLE parikshaa_app");
  practice = new PracticeStore(sql);
  prep = new PrepStore(sql);
  search = new LearnSearchStore(sql);
}, 60_000);

afterAll(async () => {
  await db.close();
});

/** As the store read a row's titles before: out of its translations, where they are text. */
function titlesBefore(r: { title: string; text_language: string; translations: Record<string, { title?: unknown }> }) {
  const out: Record<string, string> = {};
  for (const lang of ["en", "hi-Latn"]) {
    const t = r.translations[lang]?.title;
    if (typeof t === "string" && t.length > 0) out[lang] = t;
  }
  out[r.text_language] = r.title;
  return out;
}
const languagesBefore = (r: { kind: string | null; language: string | null; languages: unknown }) =>
  r.kind !== "code" ? [] : Array.isArray(r.languages) && r.languages.length > 0 ? r.languages : r.language === null ? [] : [r.language];

const QUERIES = ["two sum", "Two", "sum two", "array", "jod", "ghumao", "graph", "50%", "_", "%", "\\", "42", "dp", "dynamic programming", "Arrays", "path tree", "english", "\"two sum\"", "sum -two", "zzz", "raasta lamba", "'"];

describe("the queries of migration 0107 against those before it", () => {
  type Row = { slug: string; title: string; text_language: string; translations: Record<string, { title?: unknown }>; difficulty: string; kind: string | null; language: string | null; languages: unknown; status: string | null };

  it.each(QUERIES)("find the same problems and lessons, in the same order, for %s", async (text) => {
    const words = { text, like: escapeLike(text) };
    for (const learner of [null, ASHA])
      for (const limit of [5, 200]) {
        const before = await run<Row>(practiceLearner(A, learner), reference.searchProblems(A, learner, words.text, words.like, limit));
        const now = await search.problems(A, learner, words, limit);
        expect(now).toEqual(before.map((r) => ({ slug: r.slug, title: r.title, titles: titlesBefore(r), difficulty: r.difficulty, kind: r.kind ?? "code", languages: languagesBefore(r), status: r.status })));
      }
    const lessons = await run<Row & { est_minutes: number }>(visitor, reference.searchLessons(A, words.text, words.like, 20));
    expect(await search.lessons(A, words, 20)).toEqual(lessons.map((r) => ({ slug: r.slug, title: r.title, titles: titlesBefore(r), estMinutes: r.est_minutes })));
  });

  it("find something, by title, Hinglish title and tag, and never a draft or another organisation's", async () => {
    const found = async (text: string) => (await search.problems(A, null, { text, like: escapeLike(text) }, 500)).map((p) => p.slug);
    const readable = new Set((await practice.problemBriefs(visitor)).map((p) => p.slug));
    for (const text of ["two sum", "ghumao", "dp"]) {
      expect((await found(text)).length, text).toBeGreaterThan(0);
      expect((await found(text)).filter((slug) => !readable.has(slug)), text).toEqual([]);
    }
    expect(readable.has("p-9")).toBe(false);
    expect(readable.has("p-31")).toBe(false);
  });

  it("count a pattern's problems the same, many patterns in one query", async () => {
    const lists = [["dp", "dynamic-programming"], ["two-pointers"], [], ["graph"], ["nothing"], ["hash-map", "s0"]];
    const before = await Promise.all(lists.map(async (words) => (words.length === 0 ? 0 : Number((await run<{ n: number }>(visitor, reference.patternProblems(A, words)))[0]!.n))));
    expect(before[0]).toBeGreaterThan(0);
    expect(await search.patternsProblems(A, lists)).toEqual(before);
    expect(await search.patternProblems(A, lists[0]!)).toBe(before[0]);
    expect(await search.patternsProblems(A, [[], []])).toEqual([0, 0]);
    expect(await search.patternsProblems(A, [])).toEqual([]);
  });

  it("give the same counts, topics and headline", async () => {
    const counts = new LearnCountsStore(sql);
    expect(await counts.counts(A)).toEqual((await run(staff, reference.counts(A)))[0]);
    expect((await counts.counts(A)).problems).toBeGreaterThan(0);
    const since = new Date(Date.now() - 30 * 86_400_000);
    const topics = await counts.topicCounts(A, since);
    expect(topics).toEqual(await run(staff, reference.topicCounts(A, since)));
    expect(topics.map((t) => t.tag)).toContain("dynamic-programming");
    expect(await new LearnCatalogStore(sql).headline(A)).toEqual((await run(staff, reference.headline(A)))[0]);
  });

  it("list the same briefs, titles and quiz counts, to staff with the drafts and to a learner without", async () => {
    type Brief = { id: string; slug: string; title: string; difficulty: string; tags: string[]; position: number; published: boolean; kind: string; language: string | null; languages: unknown };
    const brief = (r: Brief) => ({ id: r.id, slug: r.slug, title: r.title, difficulty: r.difficulty, tags: r.tags, position: r.position, published: r.published, kind: r.kind, language: r.kind === "code" ? r.language : null, languages: languagesBefore(r) });
    const some = Array.from({ length: 60 }, (_, i) => `p-${i * 2}`);
    for (const scope of [staff, visitor, practiceLearner(A, ASHA)]) {
      expect(await practice.problemBriefs(scope)).toEqual((await run<Brief>(scope, reference.problemBriefs(A))).map(brief));
      expect(await practice.problemBriefsByIds(scope, some)).toEqual((await run<Brief>(scope, reference.problemBriefsByIds(A, some))).map(brief));
      for (const [table, now] of [["practice_problems", await practice.problemTitles(scope)], ["prep_lessons", await prep.lessonTitles(scope)]] as const) {
        const before = await run<{ id: string; text_language: string; t0: string | null; t1: string | null }>(scope, reference.titles(table, A));
        const titles = (r: (typeof before)[number]) => Object.fromEntries([["en", r.t0], ["hi-Latn", r.t1]].filter(([lang, t]) => lang !== r.text_language && typeof t === "string" && t.trim() !== ""));
        expect(new Map([...now].sort())).toEqual(new Map(before.map((r) => [r.id, { textLanguage: r.text_language, titles: titles(r) }] as const).sort()));
      }
      expect(await prep.lessonQuizCounts(scope)).toEqual(new Map((await run<{ lesson_id: string; n: number }>(scope, reference.lessonQuizCounts(A))).map((r) => [r.lesson_id, r.n])));
      expect(await prep.lessonBriefs(scope)).toEqual((await prep.lessons(scope)).map(({ id, slug, title, estMinutes, published }) => ({ id, slug, title, estMinutes, published })));
    }
    expect((await practice.problemBriefs(staff)).length).toBeGreaterThan((await practice.problemBriefs(visitor)).length);
    expect((await prep.lessonBriefs(staff)).length).toBeGreaterThan((await prep.lessonBriefs(visitor)).length);
    // One kind whole: the others are not read.
    expect(await practice.problems(staff, { kind: "mcq" })).toEqual((await practice.problems(staff)).filter((p) => p.question.kind === "mcq"));
  });

  it("tell whether a lesson is published, to who may read it", async () => {
    expect(await prep.lessonPublished(staff, "l-1")).toBe(true);
    expect(await prep.lessonPublished(staff, "l-0")).toBe(false);
    expect(await prep.lessonPublished(visitor, "l-0")).toBeNull();
    expect(await prep.lessonPublished(practiceStaff(B), "l-1")).toBeNull();
  });
});

describe("where the published content stands (publishedStamp)", () => {
  it("moves with each write a track shows, and only for its own organisation", async () => {
    const at = (org = A) => prep.publishedStamp(practiceLearner(org, null));
    let last = await at();
    const other = await at(B);
    expect(await at()).toBe(last);
    const moved = async (what: string) => {
      const now = await at();
      expect(now, what).not.toBe(last);
      last = now;
    };
    const trackId = (await prep.saveTrack(A, null, { slug: "dsa", title: "DSA", description: "", position: 0, published: true, modules: [{ title: "One", items: [{ problemId: "p-1" }] }] }))!;
    await moved("a new track");
    await prep.saveTrack(A, trackId, { slug: "dsa", title: "DSA", description: "", position: 0, published: true, modules: [{ title: "One", items: [{ problemId: "p-1" }, { lessonId: "l-1" }] }] });
    await moved("an item added to a module");
    await prep.setLessonQuiz(A, "l-1", ["p-4"]);
    await moved("a lesson's quiz");
    await prep.setLessonQuiz(A, "l-1", ["p-5"]);
    await moved("another question in it, as many as before");
    await prep.saveLesson(A, "l-1", { slug: "l-1", title: "Renamed", body: "Body", videoUrl: "", estMinutes: 6, published: true });
    await moved("a lesson renamed");
    await prep.setTrackContentPublished(A, "dsa", false);
    await moved("the track and its content hidden");
    // A learner's own work moves nothing.
    await prep.markLessonDone({ ...practiceLearner(A, ASHA) }, "l-2");
    expect(await at()).toBe(last);
    expect(await at(B)).toBe(other);
  });
});
