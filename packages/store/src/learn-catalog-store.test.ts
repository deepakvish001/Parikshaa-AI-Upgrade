import { PGlite } from "@electric-sql/pglite";
import type { OrgId } from "@parikshaa/core";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { LearnCatalogStore } from "./learn-catalog-store.js";
import { migrate } from "./migrate.js";
import { practiceLearner, practiceStaff } from "./practice-store.js";
import { pgliteExecutor, type SqlExecutor } from "./sql.js";

/** Migration 0099's store: the catalog's reads (the seam's part; the console's writes are lane L1's). */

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

  it("gives a learner or a visitor published nodes only, and no card or item of an unpublished one", async () => {
    for (const scope of [practiceLearner(A, null), practiceLearner(A, "l-1")]) {
      const tree = await store.tree(scope);
      expect(tree.nodes.map((n) => n.id).sort()).toEqual(["c1", "hub", "rm", "sec", "sec2", "sh", "st"]);
      expect(tree.cards.map((c) => c.targetId)).toEqual(["c1", null]);
      expect(tree.items).toHaveLength(1);
    }
  });

  it("knows whether an organisation has rows (none: Learn serves the built-in catalog)", async () => {
    expect(await store.hasRows(A)).toBe(true);
    expect(await store.hasRows(B)).toBe(false);
    expect((await store.tree(practiceStaff(B))).nodes).toEqual([]);
  });
});
