import { PGlite } from "@electric-sql/pglite";
import type { OrgId, PaperItem, SetMark } from "@parikshaa/core";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { LEARN_APTITUDE_DATA, LearnAptitudeStore, ToolsChanged, ToolsInUse, ToolsTaken, type SetDraft, type TopicDraft } from "./learn-aptitude-store.js";
import { learnScoped } from "./learn-catalog-store.js";
import { LEARN_IDE_DATA, LearnIdeStore } from "./learn-ide-store.js";
import { migrate } from "./migrate.js";
import { practiceLearner, practiceStaff } from "./practice-store.js";
import { pgliteExecutor, type SqlExecutor } from "./sql.js";

/** Migration 0108's stores as `parikshaa_app`, so row-level security is live: aptitude's topics, sets and attempts, and saved code. */

let db: PGlite;
let sql: SqlExecutor;
let store: LearnAptitudeStore;
let ide: LearnIdeStore;
const A = "org-a" as OrgId;
const B = "org-b" as OrgId;
const T0 = new Date("2026-12-24T10:00:00Z");
const after = (seconds: number) => new Date(T0.getTime() + seconds * 1000);

const topic = (change: Partial<TopicDraft> = {}): TopicDraft => ({
  slug: "percentages", section: "quantitative", textLanguage: "en", videoUrl: "", published: true,
  words: { en: { title: "Percentages", summary: "Parts of 100", theory: "A **percent** is $\\frac{1}{100}$.", cheat: [{ type: "list", title: "Shortcuts", items: ["a + b + ab/100"] }] } },
  ...change,
});
const paper: readonly PaperItem[] = [{ problemId: "p-1", marks: 2, negative: 0.5 }, { problemId: "p-2", marks: 1, negative: 0 }];
const set = (topicId: string, change: Partial<SetDraft> = {}): SetDraft => ({
  kind: "set", topicId, number: 1, afterLesson: null, textLanguage: "en", title: "Set 1", summary: "", translations: {}, minutes: 10, passPercent: null, shuffle: false, instructions: null, published: true, items: paper, ...change,
});
const marked: SetMark = { score: 2, maxScore: 3, right: 1, wrong: 0, skipped: 1, items: [{ at: 0, outcome: "right", awarded: 2 }, { at: 1, outcome: "skipped", awarded: 0 }] };

beforeEach(async () => {
  db = new PGlite();
  sql = pgliteExecutor(db);
  await migrate(sql);
  await sql.exec(`
    INSERT INTO organisations (id, name) VALUES ('org-a', 'A'), ('org-b', 'B');
    INSERT INTO learners (org_id, id, email, name, password_hash) VALUES ('org-a', 'l-1', 'one@example.com', 'One', 'x'), ('org-a', 'l-2', 'two@example.com', 'Two', 'x');
    INSERT INTO practice_problems (org_id, id, slug, title, question, difficulty, published) VALUES
      ('org-a', 'p-1', 'rise-fall', 'Rise', '{"kind": "mcq"}', 'easy', true), ('org-a', 'p-2', 'tailors', 'Tailors', '{"kind": "mcq"}', 'easy', false);
  `);
  await db.exec("SET ROLE parikshaa_app");
  store = new LearnAptitudeStore(sql);
  ide = new LearnIdeStore(sql);
});
afterEach(async () => {
  await db.close();
});

describe("topics and sets", () => {
  it("lists a topic without its long texts, serves one language, and hides what is not published from learners", async () => {
    const made = await store.saveTopic(A, null, topic({ words: { ...topic().words, "hi-Latn": { title: "Pratishat", summary: "", theory: "", cheat: [] } } }), 0, "Asha");
    const visitor = practiceLearner(A, null);
    expect(await store.topics(visitor)).toMatchObject([{ slug: "percentages", texts: [{ lang: "en", theory: true, cheat: 1 }, { lang: "hi-Latn", theory: false, cheat: 0 }] }]);
    expect(Object.keys((await store.topic(visitor, { slug: "percentages" }, ["hi-Latn", "en"]))!.words)).toEqual(["hi-Latn"]);
    const one = await store.saveSet(A, null, set(made.id), 0, "Asha");
    expect(one.set).toMatchObject({ questions: 2, maxScore: 3, negative: true });
    expect(await store.sets(visitor)).toHaveLength(1);
    expect(await store.topics(practiceStaff(B))).toEqual([]);

    await store.saveTopic(A, made.id, topic({ published: false }), 1, "Asha");
    expect(await store.topics(visitor)).toEqual([]);
    expect(await store.sets(visitor)).toEqual([]);
    expect(await store.set(visitor, one.set.id)).toBeNull();
    expect(await learnScoped(sql, visitor, (tx) => tx.query(`SELECT 1 FROM learn_set_items`))).toEqual([]);
    expect(await store.sets(practiceStaff(A))).toHaveLength(1);
  });

  it("refuses a stale save, an address or a number taken, and an order that is not the topics", async () => {
    const made = await store.saveTopic(A, null, topic(), 0, "Asha");
    await expect(store.saveTopic(A, made.id, topic(), 7, "Asha")).rejects.toThrow(ToolsChanged);
    await expect(store.saveTopic(A, null, topic(), 0, "Asha")).rejects.toThrow(ToolsTaken);
    await store.saveSet(A, null, set(made.id), 0, "Asha");
    await expect(store.saveSet(A, null, set(made.id), 0, "Asha")).rejects.toThrow(ToolsTaken);
    const other = await store.saveTopic(A, null, topic({ slug: "ratios" }), 0, "Asha");
    expect(await store.orderTopics(A, [other.id], "Asha")).toBe(false);
    expect(await store.orderTopics(A, [other.id, made.id], "Asha")).toBe(true);
    expect((await store.topics(practiceStaff(A))).map((t) => t.slug)).toEqual(["ratios", "percentages"]);
    await expect(store.removeTopic(A, made.id)).rejects.toThrow(ToolsInUse);
    expect(await store.removeTopic(A, other.id)).toBe(true);
  });

  it("finds questions and lessons to pick from", async () => {
    expect((await store.questions(A, { q: "TAIL" })).map((q) => [q.slug, q.kind, q.published])).toEqual([["tailors", "mcq", false]]);
    expect(await store.questions(A, { q: "%" })).toEqual([]);
    expect((await store.questions(A, { slugs: ["rise-fall", "nope"] })).map((q) => q.id)).toEqual(["p-1"]);
    await learnScoped(sql, practiceStaff(A), async (tx) => {
      await tx.query(`INSERT INTO prep_lessons (org_id, id, slug, title) VALUES ('org-a', 'l-1', 'arrays', 'Arrays'), ('org-a', 'l-2', 'queues', 'Queues')`);
      await tx.query(`INSERT INTO prep_tracks (org_id, id, slug, title) VALUES ('org-a', 't-1', 'dsa', 'DSA')`);
      await tx.query(`INSERT INTO prep_modules (org_id, id, track_id, title, position) VALUES ('org-a', 'm-1', 't-1', 'Lines', 0)`);
      await tx.query(`INSERT INTO prep_items (org_id, id, module_id, position, lesson_id) VALUES ('org-a', 'i-1', 'm-1', 0, 'l-1'), ('org-a', 'i-2', 'm-1', 1, 'l-2')`);
    });
    expect(await store.lessons(A, "lines")).toEqual([{ slug: "queues", title: "Queues", modules: ["DSA: Lines"] }]);
    expect(await store.lessons(A, "arr")).toEqual([{ slug: "arrays", title: "Arrays", modules: [] }]);
    expect([...(await store.lessonTitles(A, ["queues", "x"]))]).toEqual([["queues", "Queues"]]);
  });

  it("keeps settings by version", async () => {
    expect(await store.settings(A)).toBeNull();
    expect(await store.saveSettings(A, { a: 1 }, 0, "Asha")).toBe(1);
    await expect(store.saveSettings(A, { a: 2 }, 0, "Asha")).rejects.toThrow(ToolsChanged);
    expect(await store.saveSettings(A, { a: 2 }, 1, "Asha")).toBe(2);
    expect((await store.settings(A))!.config).toEqual({ a: 2 });
  });
});

describe("attempts", () => {
  let setId: string;
  const start = (learner = "l-1", at = T0) => store.start(A, learner, setId, () => paper, at, new Date(at.getTime() + 600_000));
  beforeEach(async () => {
    const made = await store.saveTopic(A, null, topic(), 0, "Asha");
    setId = (await store.saveSet(A, null, set(made.id), 0, "Asha")).set.id;
  });

  it("starts once however often it is asked, and is nobody else's", async () => {
    const [a, b] = await Promise.all([start(), start()]);
    expect(a.id).toBe(b.id);
    expect((await start("l-2")).id).not.toBe(a.id);
    expect(await store.attempt(A, "l-2", a.id)).toBeNull();
    expect(await store.saveAnswers(A, "l-2", a.id, { "0": "1" }, null, after(1), 0)).toBe(false);
  });

  it("merges answers while there is time, by the server's clock, and marks once", async () => {
    const a = await start();
    expect(await store.saveAnswers(A, "l-1", a.id, { "0": "1" }, [1], after(10), 5000)).toBe(true);
    expect(await store.saveAnswers(A, "l-1", a.id, { "1": "2" }, null, after(604), 5000)).toBe(true);
    expect(await store.saveAnswers(A, "l-1", a.id, { "1": "3" }, null, after(606), 5000)).toBe(false);
    let marks = 0;
    const mark = (answers: unknown) => {
      expect(answers).toEqual({ "0": "1", "1": "2" });
      marks++;
      return marked;
    };
    const [first, again] = await Promise.all([store.submit(A, "l-1", a.id, mark, after(700)), store.submit(A, "l-1", a.id, mark, after(701))]);
    expect(marks).toBe(1);
    expect(first).toEqual(again);
    expect(first).toMatchObject({ score: 2, maxScore: 3, submittedAt: after(600).toISOString(), flags: [1] });
    expect((await store.standings(A, "l-1")).get(setId)).toEqual({ setId, open: false, taken: 1, best: 66, held: false });
    expect(await store.attempts(A, "l-1", setId)).toHaveLength(1);
    // While a contest asks one of its questions, what the learner scored is not told.
    const live = new Set(["p-2"]);
    expect((await store.standings(A, "l-1", [setId], live)).get(setId)).toMatchObject({ taken: 1, best: null, held: true });
    expect(await store.attempts(A, "l-1", setId, live)).toMatchObject([{ id: a.id, score: null, maxScore: 3 }]);
    expect((await store.standings(A, "l-1", undefined, new Set(["p-9"]))).get(setId)).toMatchObject({ best: 66, held: false });
    // A second go is a new attempt; a set with results is hidden, never deleted.
    expect((await start("l-1", after(800))).id).not.toBe(a.id);
    await expect(store.removeSet(A, setId)).rejects.toThrow(ToolsInUse);
  });

  it("marks the answers that came with the hand-in, if they came in time", async () => {
    const seen: unknown[] = [];
    const mark = (answers: unknown) => (seen.push(answers), marked);
    const a = await start();
    await store.saveAnswers(A, "l-1", a.id, { "0": "1" }, null, after(1), 0);
    expect(await store.submit(A, "l-1", a.id, mark, after(604), { answers: { "0": "2", "1": "3" }, graceMs: 5000 })).toMatchObject({ answers: { "0": "2", "1": "3" } });
    const b = await start("l-1", after(700));
    expect(await store.submit(A, "l-1", b.id, mark, after(1306), { answers: { "0": "2" }, graceMs: 5000 })).toMatchObject({ answers: {} });
    expect(seen).toEqual([{ "0": "2", "1": "3" }, {}]);
  });

  it("leaves a score out of the download while a contest asks one of its questions", async () => {
    const a = await start();
    await store.submit(A, "l-1", a.id, () => marked, after(5));
    await db.exec(`RESET ROLE; SET session_replication_role = replica;
      INSERT INTO exam_contests (org_id, id, exam_id, slug, title, state, starts_at, ends_at, preset, created_by)
        VALUES ('org-a', 'ct-1', 'exam-1', 'cup', 'Cup', 'live', '2026-12-24T09:00:00Z', '2026-12-24T12:00:00Z', 'strict', 'u-1');
      INSERT INTO exam_contest_problems (org_id, contest_id, letter, question_id, source_problem_id, points, position) VALUES ('org-a', 'ct-1', 'A', 'q_${"A".repeat(22)}', 'p-2', 100, 0);
      SET session_replication_role = DEFAULT; SET ROLE parikshaa_app;`);
    const read = () => learnScoped(sql, practiceStaff(A), (tx) => LEARN_APTITUDE_DATA.read(tx, A, "l-1"));
    expect(await read()).toMatchObject({ attempts: [{ set: "Set 1", score: null, maxScore: 3 }] });
    await db.exec(`RESET ROLE; SET session_replication_role = replica; UPDATE exam_contests SET state = 'reviewing'; SET session_replication_role = DEFAULT; SET ROLE parikshaa_app;`);
    expect(await read()).toMatchObject({ attempts: [{ score: 2 }] });
  });

  it("goes with the account, and is in the download", async () => {
    const a = await start();
    await store.submit(A, "l-1", a.id, () => marked, after(5));
    await start("l-2");
    await learnScoped(sql, practiceStaff(A), async (tx) => {
      expect(await LEARN_APTITUDE_DATA.read(tx, A, "l-1")).toMatchObject({ attempts: [{ set: "Set 1", kind: "set", score: 2, maxScore: 3 }] });
      await LEARN_APTITUDE_DATA.erase(tx, A, "l-1");
      expect(await LEARN_APTITUDE_DATA.read(tx, A, "l-1")).toBeNull();
      expect(await LEARN_APTITUDE_DATA.read(tx, A, "l-2")).not.toBeNull();
    });
  });
});

describe("saved code", () => {
  const draft = { folderId: null, title: "Hello", language: "cpp" as const, source: "int main(){}", input: "" };

  it("saves once per id, lists without the source, versions a change, and is the learner's alone", async () => {
    expect((await ide.addFile(A, "l-1", "f-1", draft)).made).toBe(true);
    expect((await ide.addFile(A, "l-1", "f-1", { ...draft, title: "Again" })).made).toBe(false);
    const { files } = await ide.list(A, "l-1");
    expect(files).toMatchObject([{ id: "f-1", title: "Hello", bytes: 12, version: 1 }]);
    expect(files[0]).not.toHaveProperty("source");
    expect(await ide.changeFile(A, "l-1", "f-1", { source: "x" }, 1)).toMatchObject({ version: 2, title: "Hello", bytes: 1 });
    await expect(ide.changeFile(A, "l-1", "f-1", { source: "y" }, 1)).rejects.toThrow(ToolsChanged);
    expect(await ide.file(A, "l-2", "f-1")).toBeNull();
    expect(await ide.changeFile(A, "l-2", "f-1", { source: "y" }, 2)).toBeNull();
    // Another learner's file under the same id is their own.
    expect((await ide.addFile(A, "l-2", "f-1", draft)).made).toBe(true);
  });

  it("keeps folders by name, and a deleted folder's files without one", async () => {
    const folder = await ide.addFolder(A, "l-1", "Graphs");
    expect((await ide.addFolder(A, "l-1", "graphs")).id).toBe(folder.id);
    await ide.addFile(A, "l-1", "f-1", { ...draft, folderId: folder.id });
    await expect(ide.addFile(A, "l-2", "f-2", { ...draft, folderId: folder.id })).rejects.toThrow(ToolsTaken);
    expect((await ide.list(A, "l-1")).folders).toEqual([{ id: folder.id, name: "Graphs", files: 1 }]);
    await ide.removeFolder(A, "l-1", folder.id);
    expect(await ide.list(A, "l-1")).toMatchObject({ folders: [], files: [{ id: "f-1", folderId: null }] });
    await learnScoped(sql, practiceStaff(A), async (tx) => {
      expect(await LEARN_IDE_DATA.read(tx, A, "l-1")).toMatchObject({ files: [{ title: "Hello", source: "int main(){}" }] });
      await LEARN_IDE_DATA.erase(tx, A, "l-1");
      expect(await LEARN_IDE_DATA.read(tx, A, "l-1")).toBeNull();
    });
  });
});
