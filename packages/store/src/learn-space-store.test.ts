import { PGlite } from "@electric-sql/pglite";
import type { OrgId } from "@parikshaa/core";
import { afterEach, beforeAll, beforeEach, describe, expect, it } from "vitest";
import { askedIn, LearnSpaceStore, ListNameTaken, RecipesChanged, recipesMark, SpaceSettingsChanged } from "./learn-space-store.js";
import { learnScoped } from "./learn-catalog-store.js";
import { readLearnerData } from "./learner-data.js";
import { migrate } from "./migrate.js";
import { PracticeStore } from "./practice-store.js";
import { pgliteExecutor, type SqlExecutor } from "./sql.js";

/** Migration 0110's tables: lists, smart lists' recipes, profiles, write-ups and their drafts. */

let db: PGlite;
/** One migrated database, copied for each test. */
let made: Blob;
let sql: SqlExecutor;
let store: LearnSpaceStore;
const A = "org-a" as OrgId;
const B = "org-b" as OrgId;

beforeAll(async () => {
  const first = new PGlite();
  await migrate(pgliteExecutor(first));
  made = await first.dumpDataDir("none");
  await first.close();
}, 120_000);
beforeEach(async () => {
  db = new PGlite({ loadDataDir: made });
  sql = pgliteExecutor(db);
  await sql.exec(`
    INSERT INTO organisations (id, name) VALUES ('org-a', 'A'), ('org-b', 'B');
    INSERT INTO learners (org_id, id, email, name, password_hash) VALUES ('org-a', 'l-1', 'one@example.com', 'One', 'x'), ('org-a', 'l-2', 'two@example.com', 'Two', 'x');
    INSERT INTO practice_problems (org_id, id, slug, title, question, difficulty) VALUES
      ('org-a', 'p-1', 'two-sum', 'Two sum', '{"kind": "code"}', 'easy'), ('org-a', 'p-2', 'big-o', 'Big O', '{"kind": "mcq"}', 'easy');
    INSERT INTO prep_lessons (org_id, id, slug, title) VALUES ('org-a', 'les-1', 'arrays', 'Arrays');
    INSERT INTO prep_saved (org_id, learner_id, list, problem_id) VALUES ('org-a', 'l-1', 'Bookmarks', 'p-1'), ('org-a', 'l-2', 'Mine', 'p-1');
    INSERT INTO prep_companies (org_id, id, slug, name, about) VALUES ('org-a', 'c-1', 'acme', 'Acme', 'Makes things'), ('org-a', 'c-2', 'beta', 'Beta', '');
    INSERT INTO prep_company_reports (org_id, id, company_id, problem_id, reported_on, source) VALUES
      ('org-a', 'r-1', 'c-1', 'p-1', '2026-12-01', 'staff'), ('org-a', 'r-2', 'c-1', 'p-1', '2026-10-01', 'staff'), ('org-a', 'r-3', 'c-1', 'p-1', '2025-01-01', 'staff');
    INSERT INTO prep_experiences (org_id, id, learner_id, company_id, role, interviewed, verdict, rounds, author_name, status, published_at) VALUES
      ('org-a', 'e-1', 'l-1', 'c-1', 'SDE 1', '2026-11', 'offer', '[{"kind": "Coding", "asked": "Two sum, then its follow-up", "problemSlugs": ["two-sum"]}, {"kind": "HR", "asked": "Why us", "problemSlugs": []}]', 'One', 'published', '2026-12-01T00:00:00Z'),
      ('org-a', 'e-2', 'l-2', 'c-2', 'Data_analyst', '2026-10', 'reject', '[{"kind": "SQL", "asked": "Joins", "problemSlugs": []}]', 'Anonymous', 'published', '2026-12-02T00:00:00Z'),
      ('org-a', 'e-3', 'l-1', 'c-2', 'Intern', '2026-10', 'waiting', '[{"kind": "HR", "asked": "x", "problemSlugs": []}]', 'One', 'pending', NULL);
    INSERT INTO prep_experience_votes (org_id, experience_id, learner_id) VALUES ('org-a', 'e-1', 'l-2');
  `);
  await db.exec("SET ROLE parikshaa_app");
  store = new LearnSpaceStore(sql);
}, 60_000);
afterEach(async () => db.close());

const names = async (learner: string) => {
  const { lists, saved } = await store.lists(A, learner);
  return { own: lists.map((l) => l.name), saved: saved.map((s) => s.list) };
};

describe("lists", () => {
  it("are made empty, renamed with what they hold, and deleted; one name once, in any case of letters", async () => {
    await store.createList(A, "l-1", { name: "Graphs", note: "weak", rule: null });
    await expect(store.createList(A, "l-1", { name: "graphs", note: "", rule: null })).rejects.toBeInstanceOf(ListNameTaken);
    await expect(store.createList(A, "l-1", { name: "bookmarks", note: "", rule: null })).rejects.toBeInstanceOf(ListNameTaken);
    // Another learner's name is no matter.
    await store.createList(A, "l-1", { name: "Mine", note: "", rule: { status: "tried" } });
    await store.changeList(A, "l-1", "Bookmarks", { name: "Keep", note: "all", rule: null });
    expect(await names("l-1")).toEqual({ own: ["Graphs", "Mine", "Keep"], saved: ["Keep"] });
    await expect(store.changeList(A, "l-1", "Keep", { name: "MINE", note: "", rule: null })).rejects.toBeInstanceOf(ListNameTaken);
    await store.changeList(A, "l-1", "Keep", { name: "KEEP", note: "all", rule: null });
    await store.deleteList(A, "l-1", "KEEP");
    expect(await names("l-1")).toEqual({ own: ["Graphs", "Mine"], saved: [] });
    expect((await store.lists(A, "l-1")).lists[1]).toMatchObject({ name: "Mine", rule: { status: "tried" } });
    expect(await names("l-2")).toEqual({ own: [], saved: ["Mine"] });
  });

  it("take problems in the order given, by the name in any capitals; not a smart list's, and not one list too many", async () => {
    const ids = ["p-2", "p-1"];
    expect(await store.addToList(A, "l-1", "Acme", ids, 2)).toEqual({ name: "Acme", added: 2 });
    expect((await store.lists(A, "l-1")).saved.filter((s) => s.list === "Acme").map((s) => s.problemId)).toEqual(ids);
    // Again: nothing twice.
    expect(await store.addToList(A, "l-1", "ACME", ids, 2)).toEqual({ name: "Acme", added: 0 });
    expect(await store.addToList(A, "l-1", "Beta", ids, 2)).toBeNull();
    await store.createList(A, "l-1", { name: "Left", note: "", rule: { status: "tried" } });
    await expect(store.addToList(A, "l-1", "left", ids, 9)).rejects.toBeInstanceOf(ListNameTaken);
  });

  it("saved by the older route under names that differ only in capitals are changed one at a time", async () => {
    await store.addToList(A, "l-1", "DP", ["p-1"], 9);
    await learnScoped(sql, { orgId: A, actor: "learner", learnerId: "l-1" }, (tx) => tx.query(`INSERT INTO prep_saved (org_id, learner_id, list, problem_id) VALUES ('org-a', 'l-1', 'dp', 'p-2')`));
    await store.changeList(A, "l-1", "dp", { name: "dp", note: "small", rule: null });
    await expect(store.changeList(A, "l-1", "dp", { name: "DP", note: "", rule: null })).rejects.toBeInstanceOf(ListNameTaken);
    await store.deleteList(A, "l-1", "dp");
    expect((await names("l-1")).saved.sort()).toEqual(["Bookmarks", "DP"]);
  });

  it("made twice at once: one stands", async () => {
    const both = await Promise.allSettled(["Same", "same"].map((name) => store.createList(A, "l-1", { name, note: "", rule: null })));
    expect(both.map((r) => r.status).sort()).toEqual(["fulfilled", "rejected"]);
  });
});

describe("what staff set", () => {
  it("is saved once per version read, and a learner reads only the recipes shown", async () => {
    expect(await store.settings(A)).toBeNull();
    expect((await store.saveSettings(A, { a: 1 }, "u-1", 0)).version).toBe(1);
    await expect(store.saveSettings(A, { a: 2 }, "u-2", 0)).rejects.toBeInstanceOf(SpaceSettingsChanged);
    expect((await store.saveSettings(A, { a: 2 }, "u-2", 1)).version).toBe(2);
    expect(await store.settings(A)).toMatchObject({ config: { a: 2 }, updatedBy: "u-2" });
    expect(await store.settings(B)).toBeNull();
    await store.saveRecipes(A, [
      { id: "y", title: "Y", what: "", rule: {}, shown: false },
      { id: "x", title: "X", what: "", rule: { status: "tried" }, shown: true },
    ], recipesMark([]));
    // Another person's save, made from the list as it was before: refused, and nothing of the first is lost.
    await expect(store.saveRecipes(A, [], recipesMark([]))).rejects.toBeInstanceOf(RecipesChanged);
    expect((await store.recipes(A)).map((r) => r.id)).toEqual(["x"]);
    expect((await store.recipes(A, true)).map((r) => r.id)).toEqual(["y", "x"]);
    expect(await store.recipes(B, true)).toEqual([]);
  });
});

describe("the profile", () => {
  it("counts a day's problems, quizzes, lessons and contests, in India's days, the learner's alone", async () => {
    await db.exec("RESET ROLE");
    await sql.exec(`
      INSERT INTO contests (org_id, id, slug, title, starts_at, ends_at, problem_ids) VALUES ('org-a', 'k-1', 'weekly', 'Weekly', '2026-12-02T10:00:00Z', '2026-12-02T12:00:00Z', ARRAY['p-1']);
      INSERT INTO practice_submissions (org_id, id, learner_id, problem_id, language, answer, status, contest_id, created_at) VALUES
        ('org-a', 's-1', 'l-1', 'p-1', 'cpp', '', 'passed', NULL, '2026-12-01T19:00:00Z'), ('org-a', 's-2', 'l-1', 'p-1', 'cpp', '', 'passed', 'k-1', '2026-12-02T11:00:00Z'),
        ('org-a', 's-3', 'l-1', 'p-2', NULL, '1', 'passed', NULL, '2026-12-03T11:00:00Z'), ('org-a', 's-4', 'l-1', 'p-1', 'cpp', '', 'wrong_answer', NULL, '2026-12-04T11:00:00Z'),
        ('org-a', 's-5', 'l-2', 'p-1', 'cpp', '', 'passed', NULL, '2026-12-03T11:00:00Z');
      INSERT INTO prep_lessons_done (org_id, learner_id, lesson_id, done_at) VALUES ('org-a', 'l-1', 'les-1', '2026-12-03T01:00:00Z');`);
    await db.exec("SET ROLE parikshaa_app");
    // 19:00 UTC is the next day in India: the same problem twice that day is one.
    expect(await store.activity(A, "l-1", new Date("2026-01-01T00:00:00Z"))).toEqual([
      { day: "2026-12-02", problems: 1, quizzes: 0, lessons: 0, contests: 1 },
      { day: "2026-12-03", problems: 0, quizzes: 1, lessons: 1, contests: 0 },
    ]);
    const standing = await store.standing(A, "l-1");
    expect(standing.find((s) => s.problemId === "p-1")).toMatchObject({ solved: true, code: true, solvedAt: "2026-12-01T19:00:00.000Z", lastAt: "2026-12-04T11:00:00.000Z" });
  });

  it("counts a proctored contest once its attempt was made, on the contest's day; and knows who said they are under 18", async () => {
    await db.exec("RESET ROLE");
    const hash = "a".repeat(64);
    await sql.exec(`
      INSERT INTO exams (org_id, id, title, definition) VALUES ('org-a', 'x-1', 'Exam', '{}');
      INSERT INTO attempts (org_id, id, exam_id, candidate_id) VALUES ('org-a', 'att-1', 'x-1', 'learner:l-1');
      INSERT INTO exam_contests (org_id, id, exam_id, slug, title, state, starts_at, ends_at, preset, created_by) VALUES
        ('org-a', 'ct-1', 'x-1', 'cup', 'Cup', 'ended', '2026-11-20T10:00:00Z', '2026-11-20T12:00:00Z', 'strict', 'u-1');
      INSERT INTO contest_registrations (org_id, id, contest_id, learner_id, display_name, adult_declared, birth_year, rules_version, eligibility_basis, invitation_id, attempt_id) VALUES
        ('org-a', 'g-1', 'ct-1', 'l-1', 'Coder One', true, NULL, '${hash}', 'open', 'inv-1', 'att-1'), ('org-a', 'g-2', 'ct-1', 'l-2', 'No Show', false, 2010, '${hash}', 'open', NULL, NULL);`);
    // The day is past whatever the clock says when this runs.
    await sql.exec(`UPDATE exam_contests SET starts_at = '2026-01-20T10:00:00Z', ends_at = '2026-01-20T12:00:00Z'`);
    await db.exec("SET ROLE parikshaa_app");
    const since = new Date("2026-01-01T00:00:00Z");
    expect(await store.activity(A, "l-1", since)).toEqual([{ day: "2026-01-20", problems: 0, quizzes: 0, lessons: 0, contests: 1 }]);
    expect(await store.activity(A, "l-2", since)).toEqual([]);
    expect([await store.saidUnder18(A, "l-1"), await store.saidUnder18(A, "l-2")]).toEqual([false, true]);
    // Opened or not, theirs is no longer one others can open, nor one a moderator is shown as open.
    await learnScoped(sql, { orgId: A, actor: "staff" }, (tx) => tx.query(`INSERT INTO prep_profiles (org_id, learner_id, username, public) VALUES ('org-a', 'l-1', 'one', false), ('org-a', 'l-2', 'two', false)`));
    for (const id of ["l-1", "l-2"]) await store.setOpen(A, id, { notice: 1 }, new Date("2026-11-01T00:00:00Z"));
    expect(await store.openProfile(A, "one")).not.toBeNull();
    expect(await store.openProfile(A, "two")).toBeNull();
    expect((await store.openProfiles(A, 10)).map((p) => p.username)).toEqual(["one"]);
  });

  it("is private until opened, and gone from others when closed, hidden or deleted", async () => {
    await learnScoped(sql, { orgId: A, actor: "staff" }, (tx) => tx.query(`INSERT INTO prep_profiles (org_id, learner_id, username, public) VALUES ('org-a', 'l-1', 'one', true)`));
    await store.saveProfileBody(A, "l-1", { headline: "Hi" });
    // The older switch alone opens nothing here.
    expect(await store.openProfile(A, "one")).toBeNull();
    const at = new Date("2026-12-10T00:00:00Z");
    await store.setOpen(A, "l-1", { notice: 1 }, at);
    await store.addView(A, "l-1");
    expect(await store.openProfile(A, "one")).toMatchObject({ name: "One", body: { headline: "Hi" }, views: 1, openedAt: at.toISOString() });
    expect(await store.openProfile(B, "one")).toBeNull();
    expect(await store.hideProfile(A, "l-1", { by: "u-1", reason: "abuse" }, at)).toBe(true);
    expect(await store.openProfile(A, "one")).toBeNull();
    expect(await store.openProfiles(A, 10)).toMatchObject([{ username: "one", hiddenReason: "abuse" }]);
    await store.hideProfile(A, "l-1", null, at);
    expect(await store.openProfile(A, "one")).not.toBeNull();
    await store.setOpen(A, "l-1", null, at);
    expect(await store.openProfile(A, "one")).toBeNull();
    // A learner's scope reads its own row and no other's, and may not write one.
    const asTwo = (q: string) => learnScoped(sql, { orgId: A, actor: "learner", learnerId: "l-2" }, (tx) => tx.query(q));
    expect(await asTwo(`SELECT * FROM learn_profiles`)).toEqual([]);
    await expect(asTwo(`INSERT INTO learn_profiles (org_id, learner_id) VALUES ('org-a', 'l-2')`)).rejects.toThrow();
  });
});

describe("companies", () => {
  it("count reports by window and published write-ups, for the learner's own aims", async () => {
    await learnScoped(sql, { orgId: A, actor: "learner", learnerId: "l-1" }, (tx) => tx.query(`INSERT INTO prep_targets (org_id, learner_id, company_id) VALUES ('org-a', 'l-1', 'c-1')`));
    expect(await store.companies(A, "l-1")).toMatchObject([{ slug: "acme", experiences: 1, target: true, about: "" }, { slug: "beta", experiences: 1, target: false }]);
    expect(await store.companies(A, null, "acme")).toMatchObject([{ about: "Makes things", target: false }]);
    const [r] = await store.reports(A, "2026-12-20", "c-1");
    expect(r).toMatchObject({ problemId: "p-1", d30: 1, d60: 1, d90: 2, all: 3, last: "2026-12-01" });
    expect((["30", "60", "90", "all"] as const).map((w) => askedIn(r!, w))).toEqual([1, 1, 2, 3]);
  });
});

describe("write-ups", () => {
  const find = (over: object = {}) => store.experiences(A, "l-1", { sort: "recent", limit: 10, offset: 0, ...over });
  it("are listed published only, filtered, with their votes", async () => {
    const all = await find();
    expect(all.total).toBe(2);
    expect(all.items.map((e) => e.id)).toEqual(["e-2", "e-1"]);
    expect(all.items[1]).toMatchObject({ company: { slug: "acme", name: "Acme" }, rounds: ["Coding", "HR"], excerpt: "Two sum, then its follow-up", votes: 1, mine: true });
    expect((await find({ sort: "helpful" })).items[0]?.id).toBe("e-1");
    for (const [filter, id] of [[{ company: "acme" }, "e-1"], [{ verdict: "reject" }, "e-2"], [{ round: "HR" }, "e-1"], [{ q: "sde" }, "e-1"], [{ q: "a_a" }, "e-2"]] as const) expect((await find(filter)).items.map((e) => e.id), JSON.stringify(filter)).toEqual([id]);
    expect((await find({ q: "%" })).total).toBe(0);
    expect(await find({ limit: 1, offset: 1 })).toMatchObject({ total: 2, items: [{ id: "e-1" }] });
    expect(await store.experienceCounts(A)).toEqual({ experiences: 2, companies: [{ slug: "acme", name: "Acme", n: 1 }, { slug: "beta", name: "Beta", n: 1 }] });
  });

  it("open for everyone once published, for their writer before", async () => {
    expect(await store.experience(A, "l-2", "e-1")).toMatchObject({ parts: [{ kind: "Coding" }, { kind: "HR" }], voted: true, mine: false });
    expect(await store.experience(A, "l-2", "e-3")).toBeNull();
    expect(await store.experience(A, null, "e-3")).toBeNull();
    expect(await store.experience(A, "l-1", "e-3")).toMatchObject({ status: "pending", mine: true });
    expect(await store.experience(B, "l-1", "e-1")).toBeNull();
  });

  it("are the learner's to delete while unpublished, and to take their name off", async () => {
    expect(await store.deleteExperience(A, "l-2", "e-3")).toBe(false);
    expect(await store.deleteExperience(A, "l-1", "e-1")).toBe(false);
    expect(await store.deleteExperience(A, "l-1", "e-3")).toBe(true);
    expect(await store.unnameExperience(A, "l-2", "e-1")).toBe(false);
    expect(await store.unnameExperience(A, "l-1", "e-1")).toBe(true);
    const mine = await store.posts(A, "l-1", null, 10, 0);
    expect(mine).toMatchObject({ counts: { experience: 1, solution: 0, comment: 0, story: 0 }, posts: [{ id: "e-1", title: "Acme, SDE 1", status: "published", anonymous: true }] });
  });
});

describe("a learner's data", () => {
  it("is in the download, and goes with the account", async () => {
    await store.createList(A, "l-1", { name: "Graphs", note: "", rule: null });
    await store.saveProfileBody(A, "l-1", { headline: "Hi" });
    await store.saveDraft(A, "l-1", { role: "SDE" });
    expect(await store.draft(A, "l-1")).toMatchObject({ body: { role: "SDE" } });
    expect(await store.draft(A, "l-2")).toBeNull();
    const read = () => learnScoped(sql, { orgId: A, actor: "staff" }, (tx) => readLearnerData(tx, A, "l-1"));
    expect((await read())["space"]).toMatchObject({ lists: [{ name: "Graphs" }], profile: { public: false }, draft: { body: { role: "SDE" } } });
    await new PracticeStore(sql).eraseLearner(A, "l-1");
    expect((await read())["space"]).toBeUndefined();
  });
});
