import { PGlite } from "@electric-sql/pglite";
import type { OrgId } from "@parikshaa/core";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { CatalogItemMissing, CatalogMoveCycle, CatalogNodeChanged, CatalogNodeMissing, CatalogOrderWrong, CatalogSlugTaken, LearnCatalogStore, type CatalogNodeRow } from "./learn-catalog-store.js";
import { migrate } from "./migrate.js";
import { practiceLearner, practiceStaff } from "./practice-store.js";
import { pgliteExecutor, type SqlExecutor } from "./sql.js";

/** Migration 0099's store: the catalog's reads, the console's writes, and the counts the API shows through the floor. */

let db: PGlite;
let sql: SqlExecutor;
let store: LearnCatalogStore;
const A = "org-a" as OrgId;
const B = "org-b" as OrgId;

beforeEach(async () => {
  db = new PGlite();
  sql = pgliteExecutor(db);
  await migrate(sql);
  await sql.exec(`
    INSERT INTO organisations (id, name) VALUES ('org-a', 'A'), ('org-b', 'B');
    INSERT INTO practice_problems (org_id, id, slug, title, question, difficulty) VALUES ('org-a', 'p-1', 'two-sum', 'Two sum', '{"kind": "mcq"}', 'easy');
    INSERT INTO learn_catalog_nodes (org_id, id, kind, parent_id, slug, position, title, translations, meta, source, published, updated_by) VALUES
      ('org-a', 'hub', 'hub', NULL, 'learn', 0, 'Courses', '{"hi-Latn": {"title": "Courses"}}', '{}', NULL, true, 'Asha'),
      ('org-a', 'rm', 'roadmap', 'hub', 'dsa-cp', 0, 'DSA and CP', '{}', '{}', NULL, true, 'Asha'),
      ('org-a', 'st', 'step', 'rm', NULL, 0, 'Start', '{}', '{"optional": false}', NULL, true, 'Asha'),
      ('org-a', 'c1', 'course', NULL, 'cpp', 1, 'C++ from zero', '{}', '{"codeLang": "cpp"}', '{"type": "track", "track": "dsa-cp", "from": "S0", "to": "S3"}', true, 'Asha'),
      ('org-a', 'c2', 'course', NULL, 'java', 0, 'Java from zero', '{}', '{}', NULL, false, 'Asha'),
      ('org-a', 'sh', 'sheet', NULL, 'dsa', 0, 'Sheet', '{}', '{}', NULL, true, 'Asha'),
      ('org-a', 'sec', 'section', 'sh', NULL, 0, 'Arrays', '{}', '{}', NULL, true, 'Asha'),
      ('org-a', 'sec2', 'section', 'c2', NULL, 0, 'Hidden', '{}', '{}', NULL, true, 'Asha');
    INSERT INTO learn_catalog_cards (org_id, step_id, position, target_id, widget) VALUES ('org-a', 'st', 0, 'c1', NULL), ('org-a', 'st', 1, 'c2', NULL), ('org-a', 'st', 2, NULL, '{"type": "companies"}');
    INSERT INTO learn_catalog_items (org_id, node_id, position, problem_id, tier) VALUES ('org-a', 'sec', 0, 'p-1', 2);
  `);
  await db.exec("SET ROLE parikshaa_app");
  store = new LearnCatalogStore(sql);
});

afterEach(async () => {
  await db.close();
});

describe("LearnCatalogStore", () => {
  it("reads the whole tree for staff, in order, with JSON as values", async () => {
    const tree = await store.tree(practiceStaff(A));
    expect(tree.nodes.map((n) => n.id)).toEqual(["c2", "hub", "sh", "c1", "sec2", "rm", "st", "sec"]);
    expect(tree.nodes.find((n) => n.id === "c1")).toMatchObject({ kind: "course", slug: "cpp", meta: { codeLang: "cpp" }, source: { type: "track", track: "dsa-cp" }, version: 1, updatedBy: "Asha" });
    expect(tree.nodes.find((n) => n.id === "hub")?.translations).toEqual({ "hi-Latn": { title: "Courses" } });
    expect(tree.cards).toHaveLength(3);
    expect(tree.cards[2]).toEqual({ stepId: "st", position: 2, targetId: null, widget: { type: "companies" } });
    expect(tree.items).toEqual([{ nodeId: "sec", position: 0, problemId: "p-1", lessonId: null, tier: 2, extras: {} }]);
  });

  it("gives a learner or a visitor published nodes under published parents only, and no card or item of an unpublished one", async () => {
    for (const scope of [practiceLearner(A, null), practiceLearner(A, "l-1")]) {
      const tree = await store.tree(scope);
      // sec2 is published, but its course is not: a learner does not reach it.
      expect(tree.nodes.map((n) => n.id).sort()).toEqual(["c1", "hub", "rm", "sec", "sh", "st"]);
      expect(tree.cards.map((c) => c.targetId)).toEqual(["c1", null]);
      expect(tree.items).toHaveLength(1);
    }
  });

  it("knows whether an organisation has rows (none: Learn serves the built-in catalog)", async () => {
    expect(await store.hasRows(A)).toBe(true);
    expect(await store.hasRows(B)).toBe(false);
    expect((await store.tree(practiceStaff(B))).nodes).toEqual([]);
  });

  const row = (over: Partial<CatalogNodeRow> = {}): CatalogNodeRow => ({
    kind: "course",
    parentId: null,
    slug: "python",
    textLanguage: "en",
    title: "Python from zero",
    subtitle: "",
    body: "",
    translations: { "hi-Latn": { title: "Python shuru se" } },
    meta: { codeLang: "python" },
    source: null,
    ...over,
  });

  it("makes a node unpublished, last of its kind or among its siblings, and refuses a taken slug or a missing parent", async () => {
    const made = await store.create(A, "n-py", row(), "Ravi");
    expect(made).toMatchObject({ id: "n-py", kind: "course", slug: "python", position: 2, published: false, version: 1, updatedBy: "Ravi", translations: { "hi-Latn": { title: "Python shuru se" } } });
    const sec = await store.create(A, "n-sec", row({ kind: "section", parentId: "sh", slug: null, title: "Strings" }), "Ravi");
    expect(sec.position).toBe(1);
    await expect(store.create(A, "n-py2", row(), "Ravi")).rejects.toBeInstanceOf(CatalogSlugTaken);
    await expect(store.create(A, "n-x", row({ kind: "section", parentId: "nope", slug: null }), "Ravi")).rejects.toBeInstanceOf(CatalogNodeMissing);
    // Another organisation's slug is its own.
    expect((await store.create(B, "n-py", row(), "Ravi")).position).toBe(0);
    expect(await store.node(A, "n-py")).toMatchObject({ slug: "python" });
    expect(await store.node(A, "nope")).toBeNull();
  });

  it("changes and publishes a node at the version read, and refuses a stale one", async () => {
    const changed = await store.update(A, "c2", { ...row({ slug: "java" }), title: "Java, from zero" }, 1, "Ravi");
    expect(changed).toMatchObject({ title: "Java, from zero", version: 2, updatedBy: "Ravi" });
    const stale = store.update(A, "c2", row({ slug: "java" }), 1, "Asha");
    await expect(stale).rejects.toBeInstanceOf(CatalogNodeChanged);
    await expect(stale).rejects.toMatchObject({ current: 2 });
    await expect(store.update(A, "c2", row({ slug: "cpp" }), 2, "Ravi")).rejects.toBeInstanceOf(CatalogSlugTaken);
    expect(await store.setPublished(A, "c2", true, 2, "Ravi")).toMatchObject({ published: true, version: 3 });
    await expect(store.setPublished(A, "c2", false, 2, "Ravi")).rejects.toBeInstanceOf(CatalogNodeChanged);
    await expect(store.setPublished(A, "nope", false, 1, "Ravi")).rejects.toBeInstanceOf(CatalogNodeMissing);
    // Now the learner reaches its section too.
    expect((await store.tree(practiceLearner(A, null))).nodes.map((n) => n.id)).toContain("sec2");
  });

  it("reorders a parent's children in one call, bumping the parent's version, and only with every child once", async () => {
    await store.create(A, "st2", row({ kind: "step", parentId: "rm", slug: null, title: "Next" }), "Ravi");
    const parent = await store.reorder(A, "rm", ["st2", "st"], 1, "Ravi");
    expect(parent.version).toBe(2);
    const tree = await store.tree(practiceStaff(A));
    expect(tree.nodes.filter((n) => n.parentId === "rm").map((n) => [n.id, n.position])).toEqual([["st2", 0], ["st", 1]]);
    await expect(store.reorder(A, "rm", ["st"], 2, "Ravi")).rejects.toBeInstanceOf(CatalogOrderWrong);
    await expect(store.reorder(A, "rm", ["st", "st", "st2"], 2, "Ravi")).rejects.toBeInstanceOf(CatalogOrderWrong);
    await expect(store.reorder(A, "rm", ["st", "st2"], 1, "Ravi")).rejects.toBeInstanceOf(CatalogNodeChanged);
    // The courses themselves: every one of the kind.
    const courses = async () =>
      (await store.tree(practiceStaff(A))).nodes
        .filter((n) => n.kind === "course")
        .sort((a, b) => a.position - b.position || a.id.localeCompare(b.id))
        .map((n) => n.id);
    const read = await courses();
    const flipped = [...read].reverse();
    await store.reorderRoots(A, "course", flipped, read);
    expect(await courses()).toEqual(flipped);
    await expect(store.reorderRoots(A, "course", ["c1"], flipped)).rejects.toBeInstanceOf(CatalogOrderWrong);
    // A screen that read the old order: refused, nothing moves.
    await expect(store.reorderRoots(A, "course", read, read)).rejects.toBeInstanceOf(CatalogNodeChanged);
    await expect(store.reorderRoots(A, "course", read, [flipped[0]!])).rejects.toBeInstanceOf(CatalogNodeChanged);
    expect(await courses()).toEqual(flipped);
  });

  it("moves a node under another parent at a place, and never under itself", async () => {
    await store.create(A, "sub", row({ kind: "subsection", parentId: "sec", slug: null, title: "Two pointers" }), "Ravi");
    const moved = await store.move(A, "sec", "c1", 0, 1, "Ravi");
    expect(moved).toMatchObject({ parentId: "c1", position: 0, version: 2 });
    await expect(store.move(A, "sec", "sub", 0, 2, "Ravi")).rejects.toBeInstanceOf(CatalogMoveCycle);
    await expect(store.move(A, "sec", "sec", 0, 2, "Ravi")).rejects.toBeInstanceOf(CatalogMoveCycle);
    await expect(store.move(A, "sec", "c2", 0, 1, "Ravi")).rejects.toBeInstanceOf(CatalogNodeChanged);
    await expect(store.move(A, "sec", "nope", 0, 2, "Ravi")).rejects.toBeInstanceOf(CatalogNodeMissing);
    await store.move(A, "sec2", "c1", 9, 1, "Ravi");
    expect((await store.tree(practiceStaff(A))).nodes.filter((n) => n.parentId === "c1").map((n) => [n.id, n.position])).toEqual([["sec", 0], ["sec2", 1]]);
  });

  it("replaces a step's cards and a section's items, refusing what is not there", async () => {
    expect(await store.setCards(A, "st", [{ widget: { type: "link", href: "https://example.com", label: "Read" } }, { targetId: "sh" }])).toEqual([
      { stepId: "st", position: 0, targetId: null, widget: { type: "link", href: "https://example.com", label: "Read" } },
      { stepId: "st", position: 1, targetId: "sh", widget: null },
    ]);
    await expect(store.setCards(A, "st", [{ targetId: "nope" }])).rejects.toBeInstanceOf(CatalogNodeMissing);
    expect((await store.tree(practiceStaff(A))).cards).toHaveLength(2);
    await sql.exec(`RESET ROLE; INSERT INTO prep_lessons (org_id, id, slug, title, body, est_minutes, published) VALUES ('org-a', 'l-1', 'arrays-intro', 'Arrays intro', '', 15, true); SET ROLE parikshaa_app;`);
    const items = await store.setItems(A, "sec", [
      { problemId: null, lessonId: "l-1", tier: null, extras: {} },
      { problemId: "p-1", lessonId: null, tier: 3, extras: { links: [{ href: "https://example.com", label: "Notes" }] } },
    ]);
    expect(items.map((i) => [i.lessonId ?? i.problemId, i.position, i.tier])).toEqual([["l-1", 0, null], ["p-1", 1, 3]]);
    await expect(store.setItems(A, "sec", [{ problemId: "p-9", lessonId: null, tier: null, extras: {} }])).rejects.toBeInstanceOf(CatalogItemMissing);
    expect((await store.tree(practiceStaff(A))).items).toHaveLength(2);
    // As a learner reads them: published, with the learner's standing.
    const briefs = await store.itemBriefs(practiceLearner(A, null), { problems: ["p-1"], lessons: ["l-1"] });
    expect(briefs).toEqual([
      { kind: "problem", id: "p-1", slug: "two-sum", title: "Two sum", difficulty: "easy", estMinutes: 20, status: null, languages: [], quiz: 0, tags: expect.any(Array) as string[], doneAt: null },
      { kind: "lesson", id: "l-1", slug: "arrays-intro", title: "Arrays intro", difficulty: null, estMinutes: 15, status: null, languages: [], quiz: 0, tags: [], doneAt: null },
    ]);
  });

  it("deletes a node with everything under it and the cards that point at it", async () => {
    expect(await store.delete(A, "sh")).toBe(true);
    const tree = await store.tree(practiceStaff(A));
    expect(tree.nodes.map((n) => n.id)).not.toContain("sec");
    expect(tree.items).toEqual([]);
    expect(await store.delete(A, "c1")).toBe(true);
    expect((await store.tree(practiceStaff(A))).cards.map((c) => c.targetId)).toEqual(["c2", null]);
    expect(await store.delete(A, "c1")).toBe(false);
  });

  it("copies a catalog in once: a slug already there is kept with what is under it", async () => {
    const catalog = {
      nodes: [
        { id: "b-hub", kind: "hub", parentId: null, slug: "learn", position: 0, textLanguage: "en", title: "Courses", subtitle: "", body: "", translations: {}, meta: {}, source: null, published: true },
        { id: "b-rm", kind: "roadmap", parentId: "b-hub", slug: "web", position: 0, textLanguage: "en", title: "Web", subtitle: "", body: "", translations: {}, meta: {}, source: null, published: true },
        { id: "b-st", kind: "step", parentId: "b-rm", slug: null, position: 0, textLanguage: "en", title: "HTML", subtitle: "", body: "", translations: {}, meta: {}, source: null, published: true },
        { id: "b-cpp", kind: "course", parentId: null, slug: "cpp", position: 0, textLanguage: "en", title: "Built-in C++", subtitle: "", body: "", translations: {}, meta: {}, source: null, published: true },
        { id: "b-cpp-s", kind: "section", parentId: "b-cpp", slug: null, position: 0, textLanguage: "en", title: "S0", subtitle: "", body: "", translations: {}, meta: {}, source: null, published: true },
        { id: "b-go", kind: "course", parentId: null, slug: "go", position: 1, textLanguage: "en", title: "Go", subtitle: "", body: "", translations: {}, meta: {}, source: null, published: true },
        { id: "b-go-s", kind: "section", parentId: "b-go", slug: null, position: 0, textLanguage: "en", title: "Basics", subtitle: "", body: "", translations: {}, meta: {}, source: null, published: true },
      ],
      cards: [
        { stepId: "b-st", position: 0, targetId: "b-cpp", widget: null },
        { stepId: "b-st", position: 1, targetId: "b-go", widget: null },
      ],
    };
    // The org has hub learn and course cpp already: a new roadmap goes under the kept hub; cpp keeps its own sections.
    expect(await store.seed(A, catalog, "Ravi")).toEqual(["b-rm", "b-st", "b-go", "b-go-s"]);
    const tree = await store.tree(practiceStaff(A));
    expect(tree.nodes.find((n) => n.id === "b-rm")).toMatchObject({ parentId: "hub", published: true, updatedBy: "Ravi" });
    expect(tree.nodes.find((n) => n.id === "b-go")?.position).toBe(2);
    expect(tree.nodes.find((n) => n.id === "c1")?.title).toBe("C++ from zero");
    expect(tree.cards.filter((c) => c.stepId === "b-st").map((c) => c.targetId)).toEqual(["c1", "b-go"]);
    // Again: nothing more.
    expect(await store.seed(A, catalog, "Ravi")).toEqual([]);
    expect((await store.tree(practiceStaff(A))).nodes).toHaveLength(tree.nodes.length);
    // An empty organisation gets all of it.
    expect(await store.seed(B, catalog, "Ravi")).toEqual(catalog.nodes.map((n) => n.id));
  });

  it("counts learners at work on a sheet's items lately, and the hub's headline", async () => {
    await sql.exec(`RESET ROLE;
      INSERT INTO learners (org_id, id, email, name, password_hash) VALUES ('org-a', 'l-1', 'a@x.test', 'A', 'x'), ('org-a', 'l-2', 'b@x.test', 'B', 'x'), ('org-a', 'l-3', 'c@x.test', 'C', 'x');
      INSERT INTO practice_submissions (org_id, id, learner_id, problem_id, answer, status, created_at) VALUES
        ('org-a', 's-1', 'l-1', 'p-1', '1', 'passed', '2026-10-05T04:00:00Z'), ('org-a', 's-2', 'l-1', 'p-1', '1', 'passed', '2026-10-05T04:01:00Z'),
        ('org-a', 's-3', 'l-2', 'p-1', '1', 'wrong_answer', '2026-10-05T04:05:00Z'), ('org-a', 's-4', 'l-3', 'p-1', '1', 'passed', '2026-10-05T03:00:00Z');
      INSERT INTO practice_problems (org_id, id, slug, title, question, difficulty) VALUES
        ('org-a', 'p-code-1', 'pair-sum', 'Pair sum', '{"kind": "code"}', 'easy'), ('org-a', 'p-code-2', 'max-sub', 'Max sub', '{"kind": "code"}', 'medium');
      SET ROLE parikshaa_app;`);
    const since = new Date("2026-10-05T03:50:00Z");
    expect(await store.activeLearners(A, { problemSlugs: ["two-sum"], lessonSlugs: [] }, since)).toBe(2);
    expect(await store.activeLearners(A, { problemSlugs: ["other"], lessonSlugs: [] }, since)).toBe(0);
    expect(await store.activeLearners(A, { problemSlugs: [], lessonSlugs: [] }, since)).toBe(0);
    expect(await store.activeLearners(B, { problemSlugs: ["two-sum"], lessonSlugs: [] }, since)).toBe(0);
    // The hub's problems are code problems only: the MCQ two-sum is a quiz (owner, 17 Dec 2026).
    expect(await store.headline(A)).toEqual({ learners: 3, problems: 2, lessons: 0 });
  });
});
