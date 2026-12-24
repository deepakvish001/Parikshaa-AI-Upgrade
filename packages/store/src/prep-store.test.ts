import { PGlite } from "@electric-sql/pglite";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { orgId, questionId, type OrgId, type Question } from "@parikshaa/core";
import { migrate } from "./migrate.js";
import { practiceLearner, practiceStaff, PracticeStore } from "./practice-store.js";
import { PrepSlugTaken, PrepStore } from "./prep-store.js";
import { pgliteExecutor, type SqlExecutor, type TransactionSettings } from "./sql.js";

/** Prep: tracks, lessons, plans, revision, notes, lists, coins (migration 0019). Runs as `parikshaa_app`. */

const A = orgId("org-a");
const B = orgId("org-b");

let db: PGlite;
let sql: SqlExecutor;
let practice: PracticeStore;
let store: PrepStore;

const question: Question = { id: questionId("q"), kind: "mcq", stem: "Which sort is stable?", maxScore: 1, rubric: [], options: ["quick", "merge"], correctIndex: 1 };

beforeEach(async () => {
  db = new PGlite();
  sql = pgliteExecutor(db);
  await migrate(sql);
  await sql.query(`INSERT INTO organisations (id, name) VALUES ($1, 'A'), ($2, 'B')`, [A, B]);
  await db.exec(`SET ROLE parikshaa_app`);
  practice = new PracticeStore(sql);
  store = new PrepStore(sql);
});

afterEach(async () => {
  await db.close();
});

async function problem(org: OrgId = A, slug = "stable-sort") {
  return practice.addProblem(org, { slug, title: slug, question, difficulty: "easy", tags: [], editorial: "", fromBank: null, position: 0, published: true });
}
async function learner(org: OrgId = A, email = "asha@example.com") {
  return practice.createLearner({ orgId: org, email, name: email.split("@")[0]!, passwordHash: "h" });
}
const lessonDraft = (slug: string, published = true) => ({ slug, title: slug, body: "# Hi", videoUrl: "", estMinutes: 12, published });

describe("content", () => {
  it("saves a track whole, and saving again replaces its modules and items", async () => {
    const p = await problem();
    const lesson = (await store.saveLesson(A, null, lessonDraft("intro")))!;
    const id = (await store.saveTrack(A, null, {
      slug: "dsa",
      title: "DSA",
      description: "",
      position: 0,
      published: true,
      modules: [{ title: "Basics", items: [{ lessonId: lesson.id }, { problemId: p.id }] }, { title: "Empty", items: [] }],
    }))!;
    let [track] = await store.tracks(practiceStaff(A));
    expect(track!.modules.map((m) => [m.title, m.items.length])).toEqual([
      ["Basics", 2],
      ["Empty", 0],
    ]);
    expect(track!.modules[0]!.items.map((i) => i.lessonId ?? i.problemId)).toEqual([lesson.id, p.id]);

    await store.saveTrack(A, id, { slug: "dsa", title: "DSA", description: "d", position: 0, published: true, modules: [{ title: "Only", items: [{ problemId: p.id }] }] });
    [track] = await store.tracks(practiceStaff(A));
    expect(track!.modules.map((m) => m.title)).toEqual(["Only"]);
    expect(await store.saveTrack(A, "nope", { slug: "x-y", title: "x", description: "", position: 0, published: true, modules: [] })).toBeNull();
    await expect(store.saveTrack(A, null, { slug: "dsa", title: "Again", description: "", position: 1, published: true, modules: [] })).rejects.toBeInstanceOf(PrepSlugTaken);
  });

  it("shows learners only what is published, and nothing of another organisation", async () => {
    await store.saveLesson(A, null, lessonDraft("open"));
    await store.saveLesson(A, null, lessonDraft("draft", false));
    await store.saveTrack(A, null, { slug: "hidden", title: "Hidden", description: "", position: 0, published: false, modules: [] });
    await store.saveLesson(B, null, lessonDraft("theirs"));
    const visitor = practiceLearner(A, null);
    expect((await store.lessons(visitor)).map((l) => l.slug)).toEqual(["open"]);
    expect(await store.tracks(visitor)).toEqual([]);
    expect(await store.lessonBySlug(visitor, "theirs")).toBeNull();
    expect((await store.lessons(practiceStaff(A))).map((l) => l.slug).sort()).toEqual(["draft", "open"]);
  });

  it("keeps one problem of the day per day", async () => {
    const p = await problem();
    const q = await problem(A, "other");
    await store.setPotd(A, "2026-10-01", p.id);
    await store.setPotd(A, "2026-10-01", q.id);
    await store.setPotd(A, "2026-10-02", p.id);
    await store.setPotd(A, "2026-10-02", null);
    expect(await store.potd(practiceLearner(A, null), "2026-09-01", "2026-10-31")).toEqual([{ day: "2026-10-01", problemId: q.id }]);
  });
});

// Plan 142p (content-reproject.ts): a live lesson's body written again as publishing writes it now.
describe("a lesson's body written again", () => {
  it("is put in place only while the row is as it was read, moves its updated_at, and runs under the move's statement timeout", async () => {
    const lesson = (await store.saveLesson(A, null, lessonDraft("intro")))!;
    const seenOf = async () => {
      await db.exec(`RESET ROLE`);
      const [row] = (await db.query<{ seen: string }>(`SELECT updated_at::text AS seen FROM prep_lessons WHERE id = $1`, [lesson.id])).rows;
      await db.exec(`SET ROLE parikshaa_app`);
      return row!.seen;
    };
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
    const watched = new PrepStore(spy);
    const seen = await seenOf();
    const before = (await store.lessonBySlug(practiceStaff(A), "intro"))!;
    expect(await watched.setLessonBody(A, lesson.id, "2001-01-01 00:00:00+00", "# Stale")).toBe(false);
    expect(await watched.setLessonBody(B, lesson.id, seen, "# Another organisation's")).toBe(false);
    expect(await store.lessonBySlug(practiceStaff(A), "intro")).toEqual(before);
    expect(await seenOf()).toBe(seen);
    expect(await watched.setLessonBody(A, lesson.id, seen, "# Written again")).toBe(true);
    // Read once, written once: its updated_at moved, so a second write on the same reading is refused.
    expect(await seenOf()).not.toBe(seen);
    expect(await watched.setLessonBody(A, lesson.id, seen, "# Twice")).toBe(false);
    expect(await store.lessonBySlug(practiceStaff(A), "intro")).toEqual({ ...before, body: "# Written again", updatedAt: expect.any(String) });
    expect(timeouts).toEqual(["1min", "1min", "1min", "1min"]);
  });
});

// Plan P09 (slice H2 of docs/learn/launch/NEXT-UI.md; F1-bilingual.md §3.4): a lesson's, a track's and a module's
// text in their other language.
describe("content in another language", () => {
  const hinglish = { title: "Parichay", body: "# Namaste" };
  const staff = practiceStaff(A);
  const visitor = practiceLearner(A, null);
  const seenOf = async (id: string) => {
    await db.exec(`RESET ROLE`);
    const [row] = (await db.query<{ seen: string }>(`SELECT updated_at::text AS seen FROM prep_lessons WHERE id = $1`, [id])).rows;
    await db.exec(`SET ROLE parikshaa_app`);
    return row!.seen;
  };
  const languageOf = async (slug: string) => {
    const l = (await store.lessonBySlug(staff, slug, { withTranslations: true }))!;
    return { textLanguage: l.textLanguage, translations: l.translations };
  };
  /** As the database is asked: every query's text. */
  const watch = (inner: SqlExecutor, asked: string[]): SqlExecutor => ({
    query: <Row>(text: string, params?: readonly unknown[]) => (asked.push(text), inner.query<Row>(text, params)),
    exec: (text: string) => (asked.push(text), inner.exec(text)),
    transaction: <T>(fn: (tx: SqlExecutor) => Promise<T>, settings?: TransactionSettings) => inner.transaction((tx) => fn(watch(tx, asked)), settings),
  });

  it("keeps a lesson's with it, read only when asked, by the lesson's own read, and through a save without it", async () => {
    const lesson = (await store.saveLesson(A, null, { ...lessonDraft("intro"), translations: { "hi-Latn": hinglish } }))!;
    await store.saveLesson(A, null, { ...lessonDraft("draft", false), translations: { "hi-Latn": hinglish } });
    expect(lesson).not.toHaveProperty("translations");
    expect(await store.lessonBySlug(visitor, "intro", { withTranslations: true })).toEqual({ ...lesson, textLanguage: "en", translations: { "hi-Latn": hinglish } });
    expect(await store.lessonBySlug(visitor, "intro")).toEqual(lesson);
    expect(await store.lessonBySlug(visitor, "draft", { withTranslations: true })).toBeNull();
    // A list, and the lesson's own read without asking, neither return them nor ask the database for them.
    const asked: string[] = [];
    const watched = new PrepStore(watch(sql, asked));
    expect(JSON.stringify([await watched.lessons(staff), await watched.lessonBySlug(staff, "intro")])).not.toMatch(/translations|textLanguage|Namaste/);
    expect(asked.some((q) => /prep_lessons/.test(q))).toBe(true);
    for (const q of asked) expect(q).not.toMatch(/translations|text_language/);
    // The console saves a lesson without its texts in other languages: they stay.
    await store.saveLesson(A, lesson.id, { ...lessonDraft("intro"), body: "# Hello" });
    expect((await store.lessonBySlug(staff, "intro"))!.body).toBe("# Hello");
    expect(await languageOf("intro")).toEqual({ textLanguage: "en", translations: { "hi-Latn": hinglish } });
    await store.saveLesson(A, lesson.id, { ...lessonDraft("intro"), textLanguage: "hi-Latn", translations: { en: { title: "Intro", body: "# Hello" } } });
    expect(await languageOf("intro")).toEqual({ textLanguage: "hi-Latn", translations: { en: { title: "Intro", body: "# Hello" } } });
    // Saved again without either: still in Hinglish, with its English.
    await store.saveLesson(A, lesson.id, { ...lessonDraft("intro"), body: "# Phir se" });
    expect(await languageOf("intro")).toEqual({ textLanguage: "hi-Latn", translations: { en: { title: "Intro", body: "# Hello" } } });
  });

  it("refuses a lesson's with a key no overlay has, longer than a lesson's, or in the lesson's own language, and puts one in place only while the row is as it was read", async () => {
    await expect(store.saveLesson(A, null, { ...lessonDraft("intro"), translations: { "hi-Latn": { ...hinglish, videoUrl: "https://x.test" } as never } })).rejects.toThrow(/videoUrl/);
    await expect(store.saveLesson(A, null, { ...lessonDraft("intro"), translations: { en: hinglish } })).rejects.toThrow(/prep_lessons_translations_ok/);
    // As a lesson's own title (1 to 160 characters) and body (at most 200,000).
    for (const text of [{ title: "", body: "" }, { title: "t".repeat(161), body: "" }, { title: "Parichay", body: "b".repeat(200_001) }]) {
      await expect(store.saveLesson(A, null, { ...lessonDraft("intro"), translations: { "hi-Latn": text } }), JSON.stringify(text).slice(0, 40)).rejects.toThrow(/title|body/);
    }
    expect(await store.lessons(staff)).toEqual([]);
    const lesson = (await store.saveLesson(A, null, lessonDraft("intro")))!;
    const seen = await seenOf(lesson.id);
    expect(await store.setLessonTranslations(A, lesson.id, "2001-01-01 00:00:00+00", { "hi-Latn": hinglish })).toBe(false);
    expect(await store.setLessonTranslations(B, lesson.id, seen, { "hi-Latn": hinglish })).toBe(false);
    await expect(store.setLessonTranslations(A, lesson.id, seen, { "hi-Latn": { ...hinglish, quiz: [] } as never })).rejects.toThrow(/quiz/);
    await expect(store.setLessonTranslations(A, lesson.id, seen, { "hi-Latn": { title: "", body: "" } })).rejects.toThrow(/title/);
    await expect(store.setLessonTranslations(A, lesson.id, seen, { "hi-Latn": { title: "Parichay", body: "b".repeat(200_001) } })).rejects.toThrow(/body/);
    expect(await seenOf(lesson.id)).toBe(seen);
    expect(await store.setLessonTranslations(A, lesson.id, seen, { "hi-Latn": hinglish })).toBe(true);
    expect(await seenOf(lesson.id)).not.toBe(seen);
    expect(await store.setLessonTranslations(A, lesson.id, seen, {})).toBe(false);
    expect(await store.lessonBySlug(staff, "intro", { withTranslations: true })).toEqual({ ...lesson, updatedAt: expect.any(String), textLanguage: "en", translations: { "hi-Latn": hinglish } });
  });

  // Plan P21 (slice H4): a track's lesson titles in the reading language.
  it("gives every published lesson's titles by id, and a stamp that moves when one is written", async () => {
    const lesson = (await store.saveLesson(A, null, { ...lessonDraft("intro"), translations: { "hi-Latn": hinglish } }))!;
    const plain = (await store.saveLesson(A, null, lessonDraft("plain")))!;
    await store.saveLesson(A, null, { ...lessonDraft("draft", false), translations: { "hi-Latn": { title: "Kachcha", body: "" } } });
    await store.saveLesson(B, null, { ...lessonDraft("theirs"), translations: { "hi-Latn": { title: "Unka", body: "" } } });
    expect(await store.lessonTitles(visitor)).toEqual(
      new Map([
        [lesson.id, { textLanguage: "en", titles: { "hi-Latn": "Parichay" } }],
        [plain.id, { textLanguage: "en", titles: {} }],
      ]),
    );
    const stamp = await store.lessonTitleStamp(visitor);
    expect(await store.lessonTitleStamp(visitor)).toBe(stamp);
    expect(await store.setLessonTranslations(A, plain.id, await seenOf(plain.id), { "hi-Latn": { title: "Saada", body: "# Saada" } })).toBe(true);
    expect(await store.lessonTitleStamp(visitor)).not.toBe(stamp);
    expect((await store.lessonTitles(visitor)).get(plain.id)).toEqual({ textLanguage: "en", titles: { "hi-Latn": "Saada" } });
  });

  it("reads a lesson's, a track's or a module's text the strict overlay refuses as missing", async () => {
    const lesson = (await store.saveLesson(A, null, { ...lessonDraft("intro"), translations: { "hi-Latn": hinglish } }))!;
    const id = (await store.saveTrack(A, null, {
      slug: "dsa",
      title: "DSA",
      description: "",
      position: 0,
      published: true,
      translations: { "hi-Latn": { title: "DSA", description: "" } },
      modules: [{ title: "Basics", translations: { "hi-Latn": { title: "Shuruaat" } }, items: [] }],
    }))!;
    await db.exec(`RESET ROLE`);
    await db.query(`UPDATE prep_lessons SET translations = $2 WHERE id = $1`, [lesson.id, JSON.stringify({ "hi-Latn": { ...hinglish, quiz: ["0"] } })]);
    await db.query(`UPDATE prep_tracks SET translations = $2 WHERE id = $1`, [id, JSON.stringify({ "hi-Latn": { title: "DSA", description: "", published: false } })]);
    await db.query(`UPDATE prep_modules SET translations = $2 WHERE track_id = $1`, [id, JSON.stringify({ "hi-Latn": { title: "" } })]);
    await db.exec(`SET ROLE parikshaa_app`);
    expect(await store.lessonBySlug(visitor, "intro", { withTranslations: true })).toEqual({ ...lesson, textLanguage: "en", translations: {} });
    const [track] = await store.tracks(visitor, { withTranslations: true });
    expect([track!.textLanguage, track!.translations, track!.modules.map((m) => m.translations)]).toEqual(["en", {}, [{}]]);
  });

  it("keeps a track's, and each module's by its title, through a save that leaves them out, as publishing's reorder does", async () => {
    const p = await problem();
    const id = (await store.saveTrack(A, null, {
      slug: "dsa",
      title: "DSA",
      description: "Data structures.",
      position: 0,
      published: true,
      translations: { "hi-Latn": { title: "DSA", description: "Data structures, Hinglish me." } },
      modules: [
        { title: "Basics", translations: { "hi-Latn": { title: "Shuruaat" } }, items: [{ problemId: p.id }] },
        { title: "Graphs", translations: { "hi-Latn": { title: "Graph" } }, items: [] },
      ],
    }))!;
    // The tracks without asking: neither returned nor asked of the database.
    const asked: string[] = [];
    expect(JSON.stringify(await new PrepStore(watch(sql, asked)).tracks(staff))).not.toMatch(/translations|textLanguage|Shuruaat/);
    expect(asked.some((q) => /prep_tracks/.test(q)) && asked.some((q) => /prep_modules/.test(q))).toBe(true);
    for (const q of asked) expect(q).not.toMatch(/translations|text_language/);
    const [track] = await store.tracks(visitor, { withTranslations: true });
    expect(track).toMatchObject({ textLanguage: "en", translations: { "hi-Latn": { title: "DSA", description: "Data structures, Hinglish me." } } });
    expect(track!.modules.map((m) => [m.title, m.translations])).toEqual([
      ["Basics", { "hi-Latn": { title: "Shuruaat" } }],
      ["Graphs", { "hi-Latn": { title: "Graph" } }],
    ]);

    // Saved whole without them, its modules in another order, one renamed, one new: as the console and publishing do.
    await store.saveTrack(A, id, {
      slug: "dsa",
      title: "DSA",
      description: "Data structures.",
      position: 0,
      published: true,
      modules: [
        { title: "Graphs", items: [] },
        { title: "Basics", items: [{ problemId: p.id }] },
        { title: "Trees", items: [] },
      ],
    });
    const [again] = await store.tracks(staff, { withTranslations: true });
    expect([again!.textLanguage, again!.translations]).toEqual(["en", { "hi-Latn": { title: "DSA", description: "Data structures, Hinglish me." } }]);
    expect(again!.modules.map((m) => [m.title, m.translations])).toEqual([
      ["Graphs", { "hi-Latn": { title: "Graph" } }],
      ["Basics", { "hi-Latn": { title: "Shuruaat" } }],
      ["Trees", {}],
    ]);

    // The track now in Hinglish: a module's Hinglish is its title now, so what it had in Hinglish goes.
    const inHinglish = { slug: "dsa", title: "DSA", description: "Data structures, Hinglish me.", position: 0, published: true };
    await store.saveTrack(A, id, { ...inHinglish, textLanguage: "hi-Latn", translations: { en: { title: "DSA", description: "Data structures." } }, modules: [{ title: "Graphs", items: [] }] });
    const [hinglishTrack] = await store.tracks(staff, { withTranslations: true });
    expect([hinglishTrack!.textLanguage, hinglishTrack!.translations, hinglishTrack!.modules.map((m) => [m.title, m.translations])]).toEqual([
      "hi-Latn",
      { en: { title: "DSA", description: "Data structures." } },
      [["Graphs", {}]],
    ]);
    // Saved again without either, as the console and publishing do: still in Hinglish, with its English.
    await store.saveTrack(A, id, { ...inHinglish, modules: [{ title: "Graphs", items: [] }] });
    const [still] = await store.tracks(staff, { withTranslations: true });
    expect([still!.textLanguage, still!.translations]).toEqual(["hi-Latn", { en: { title: "DSA", description: "Data structures." } }]);
  });

  it("refuses a track's or a module's text with a key no overlay has, and a module's in its track's own language", async () => {
    const track = { slug: "dsa", title: "DSA", description: "", position: 0, published: true, modules: [] };
    await expect(store.saveTrack(A, null, { ...track, translations: { "hi-Latn": { title: "DSA", description: "", modules: ["x"] } as never } })).rejects.toThrow(/modules/);
    await expect(store.saveTrack(A, null, { ...track, translations: { en: { title: "DSA", description: "" } } })).rejects.toThrow(/prep_tracks_translations_ok/);
    await expect(store.saveTrack(A, null, { ...track, modules: [{ title: "Basics", translations: { "hi-Latn": { title: "Shuruaat", position: 1 } as never }, items: [] }] })).rejects.toThrow(/position/);
    await expect(store.saveTrack(A, null, { ...track, modules: [{ title: "Basics", translations: { en: { title: "Basics" } }, items: [] }] })).rejects.toThrow(/own language/);
    expect(await store.tracks(staff)).toEqual([]);
  });
});

describe("a learner's own rows", () => {
  it("are theirs alone: another learner reads none of them", async () => {
    const p = await problem();
    const asha = await learner();
    const ravi = await learner(A, "ravi@example.com");
    const mine = practiceLearner(A, asha.id);
    const theirs = practiceLearner(A, ravi.id);
    await store.save(mine, "Bookmarks", p.id);
    await store.saveNote(mine, { refKind: "problem", refId: p.id, title: "Stable", body: "merge" });
    await store.addCard(mine, p.id, "2026-10-02");
    const planTrack = (await store.saveTrack(A, null, { slug: "track", title: "T", description: "", position: 0, published: true, modules: [] }))!;
    await store.startPlan(mine, { trackId: planTrack, level: "beginner", deadline: "2027-01-01", dailyMinutes: 60, weekendMinutes: null, offDays: [0], goal: "" }, []);

    expect(await store.saved(theirs)).toEqual([]);
    expect(await store.notes(theirs)).toEqual([]);
    expect(await store.cards(theirs)).toEqual([]);
    expect(await store.activePlan(theirs)).toBeNull();
    // Row-level security, not only the query: reading the table directly in Ravi's scope finds nothing of Asha's.
    const direct = await sql.transaction((tx) => tx.query(`SELECT * FROM prep_notes`), {
      "parikshaa.org_id": A,
      "parikshaa.actor": "learner",
      "parikshaa.attempt_id": "",
      "parikshaa.learner_id": ravi.id,
    });
    expect(direct).toEqual([]);

    expect((await store.saved(mine)).map((s) => s.list)).toEqual(["Bookmarks"]);
    expect((await store.notes(mine))[0]).toMatchObject({ title: "Stable", body: "merge" });
    expect((await store.cards(mine))[0]).toMatchObject({ problemId: p.id, dueOn: "2026-10-02", intervalDays: 1, ease: 2.5 });
  });

  it("marks a lesson done once", async () => {
    const lesson = (await store.saveLesson(A, null, lessonDraft("intro")))!;
    const scope = practiceLearner(A, (await learner()).id);
    expect(await store.markLessonDone(scope, lesson.id)).toBe(true);
    expect(await store.markLessonDone(scope, lesson.id)).toBe(false);
    expect((await store.lessonsDone(scope)).map((d) => d.lessonId)).toEqual([lesson.id]);
  });
});

describe("coins", () => {
  it("pay a reward's key once, and a learner cannot pay themselves", async () => {
    const asha = await learner();
    expect(await store.award(A, asha.id, { rule: "solve", amount: 10, key: "solve:p1" })).toBe(true);
    expect(await store.award(A, asha.id, { rule: "solve", amount: 10, key: "solve:p1" })).toBe(false);
    await store.award(A, asha.id, { rule: "checkin", amount: 1, key: "checkin:2026-10-01" });
    const scope = practiceLearner(A, asha.id);
    expect((await store.coins(scope)).balance).toBe(11);
    // Under a day's cap of 15, visits apart: what is left of it, once per key, and then nothing.
    const capped = (key: string) => store.awardCapped(A, asha.id, { rule: "lesson", amount: 9, key }, new Date(), { since: new Date(0), max: 15, except: ["checkin"] });
    expect([await capped("lesson:1"), await capped("lesson:1"), await capped("lesson:2")]).toEqual([5, 0, 0]);
    expect((await store.coins(scope)).balance).toBe(16);
    await expect(
      sql.transaction((tx) => tx.query(`INSERT INTO prep_coins (org_id, id, learner_id, rule, amount, key) VALUES ($1, 'x', $2, 'solve', 999, 'free')`, [A, asha.id]), {
        "parikshaa.org_id": A,
        "parikshaa.actor": "learner",
        "parikshaa.attempt_id": "",
        "parikshaa.learner_id": asha.id,
      }),
    ).rejects.toThrow();
    expect((await store.coinLeaders(A))[0]).toMatchObject({ name: "asha", coins: 16 });
  });
});

describe("the plan", () => {
  it("starts with tasks, archives the one before, moves open tasks and completes an item's", async () => {
    const p = await problem();
    const track = (await store.saveTrack(A, null, { slug: "track", title: "T", description: "", position: 0, published: true, modules: [] }))!;
    const scope = practiceLearner(A, (await learner()).id);
    const draft = { trackId: track, level: "beginner" as const, deadline: "2027-01-01", dailyMinutes: 60, weekendMinutes: null, offDays: [], goal: "SDE-1" };
    const first = await store.startPlan(scope, draft, [{ day: "2026-10-01", sprint: 1, position: 0, kind: "learn", itemId: null, title: "Old", estMinutes: 10 }]);
    const planId = await store.startPlan(scope, draft, [
      { day: "2026-10-01", sprint: 1, position: 0, kind: "practice", itemId: p.id, title: "Stable sort", estMinutes: 20 },
      { day: "2026-10-01", sprint: 1, position: 1, kind: "custom", itemId: null, title: "Resume", estMinutes: 20 },
    ]);
    expect(planId).not.toBe(first);
    expect((await store.activePlan(scope))!.id).toBe(planId);
    expect(await store.tasks(scope, first)).toHaveLength(1);

    const [task, custom] = await store.tasks(scope, planId);
    await store.moveTasks(scope, [{ id: custom!.id, day: "2026-10-03", position: 0, sprint: 1 }]);
    await store.moveTasks(scope, [{ id: custom!.id, day: "2026-10-04", position: 0, sprint: 1 }]);
    expect(await store.completeItem(scope, p.id, new Date("2026-10-02T10:00:00Z"))).toBe(1);
    const after = await store.tasks(scope, planId);
    expect(after.find((t) => t.id === task!.id)!.doneAt).toBe("2026-10-02T10:00:00.000Z");
    expect(after.find((t) => t.id === custom!.id)).toMatchObject({ day: "2026-10-04", rescheduledFrom: "2026-10-01" });
    expect(await store.setTaskDone(scope, custom!.id, new Date())).toBe(true);
    expect(await store.setTaskDone(scope, "nope", new Date())).toBe(false);
  });

  it("changes a running plan: new settings, open tasks laid out again, done and own tasks kept", async () => {
    const track = (await store.saveTrack(A, null, { slug: "track", title: "T", description: "", position: 0, published: true, modules: [] }))!;
    const scope = practiceLearner(A, (await learner()).id);
    const draft = { trackId: track, level: "beginner" as const, deadline: "2027-01-01", dailyMinutes: 60, weekendMinutes: null, offDays: [], goal: "" };
    const planId = await store.startPlan(scope, draft, [
      { day: "2026-10-01", sprint: 1, position: 0, kind: "learn", itemId: null, title: "Done one", estMinutes: 10 },
      { day: "2026-10-02", sprint: 1, position: 0, kind: "learn", itemId: null, title: "Open one", estMinutes: 10 },
      { day: "2026-10-02", sprint: 1, position: 1, kind: "custom", itemId: null, title: "Mine", estMinutes: 10 },
      { day: "2026-10-02", sprint: 1, position: 2, kind: "revise", itemId: "quiz-question", title: "Revise: a quiz question", estMinutes: 10 },
    ]);
    const before = await store.tasks(scope, planId);
    await store.setTaskDone(scope, before[0]!.id, new Date("2026-10-01T10:00:00Z"));
    await store.replan(scope, planId, { deadline: "2027-03-01", dailyMinutes: 90, weekendMinutes: 180, offDays: [0] }, [
      { day: "2026-10-03", sprint: 2, position: 0, kind: "learn", itemId: null, title: "Laid out again", estMinutes: 10 },
    ]);
    expect(await store.activePlan(scope)).toMatchObject({ deadline: "2027-03-01", dailyMinutes: 90, weekendMinutes: 180, offDays: [0] });
    expect((await store.tasks(scope, planId)).map((t) => t.title).sort()).toEqual(["Done one", "Laid out again", "Mine", "Revise: a quiz question"]);

    // Told it runs late once a week at most.
    expect(await store.noteLate(scope, planId, "2026-10-05")).toBe(true);
    expect(await store.noteLate(scope, planId, "2026-10-08")).toBe(false);
    expect(await store.noteLate(scope, planId, "2026-10-12")).toBe(true);
    // Changing the plan starts the count again.
    await store.replan(scope, planId, { deadline: "2027-03-01", dailyMinutes: 90, weekendMinutes: null, offDays: [] }, []);
    expect(await store.noteLate(scope, planId, "2026-10-13")).toBe(true);
  });

  it("times focus, one session at a time", async () => {
    const scope = practiceLearner(A, (await learner()).id);
    const first = await store.startFocus(scope, null, new Date("2026-10-01T04:00:00Z"));
    const second = await store.startFocus(scope, null, new Date("2026-10-01T04:10:00Z"));
    expect(await store.stopFocus(scope, first, new Date("2026-10-01T05:00:00Z"))).toBeNull();
    expect(await store.stopFocus(scope, second, new Date("2026-10-01T04:30:00Z"))).toBe(1200);
    expect(await store.focusByDay(scope, "2026-09-01")).toEqual([{ day: "2026-10-01", seconds: 1800 }]);
  });
});

describe("a lesson's search fields (seo, migration 0090)", () => {
  const SEO = { title: "Loops in C++ and Java", description: "Counting with for, and when to use while instead.", keywords: ["for loop", "while loop", "loops in c++", "loops in java"] };

  it("reads none before 0090 and only when asked; after it, a published lesson's as its learners may read the lesson", async () => {
    await store.saveLesson(A, null, lessonDraft("loops"));
    await store.saveLesson(A, null, lessonDraft("draft", false));
    const visitor = practiceLearner(A, null);
    const plain = (await store.lessonBySlug(visitor, "loops"))!;
    expect(plain).not.toHaveProperty("seo");
    expect(await store.lessonBySlug(visitor, "loops", { withSeo: true })).toEqual({ ...plain, seo: null });
    // 0090 as lane 2A writes it (IF NOT EXISTS: the same once 0090 is in this branch); a new store (a new process) reads it.
    await db.exec(`RESET ROLE`);
    await db.exec(`ALTER TABLE prep_lessons ADD COLUMN IF NOT EXISTS seo jsonb`);
    await sql.query(`UPDATE prep_lessons SET seo = $1::jsonb`, [JSON.stringify(SEO)]);
    await db.exec(`SET ROLE parikshaa_app`);
    const fresh = new PrepStore(sql);
    expect(await fresh.lessonBySlug(visitor, "loops", { withSeo: true })).toEqual({ ...plain, seo: SEO });
    expect((await fresh.lessonBySlug(visitor, "loops", { withSeo: true, withTranslations: true }))!).toMatchObject({ seo: SEO, textLanguage: "en" });
    expect(await fresh.lessonBySlug(visitor, "draft", { withSeo: true })).toBeNull();
    expect(await fresh.lessonBySlug(practiceLearner(B, null), "loops", { withSeo: true })).toBeNull();
  });
});
