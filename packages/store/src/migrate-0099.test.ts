import { copyFile, mkdtemp, readdir } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { PGlite } from "@electric-sql/pglite";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { MIGRATIONS_DIR, migrate, pendingMigrations } from "./migrate.js";
import { pgliteExecutor, type SqlExecutor, type TransactionSettings } from "./sql.js";

/**
 * Migration 0099: Learn's catalog (hubs, roadmaps, steps, courses, sheets, sections, sub-sections; step cards;
 * hand-picked items). TUF-PARITY-PLAN §4 TP1, docs/learn/launch/tp1/map-catalog.md §3.2.
 */

let db: PGlite;
let sql: SqlExecutor;

const scope = (org: string, actor: string, learner = ""): TransactionSettings => ({ "parikshaa.org_id": org, "parikshaa.actor": actor, "parikshaa.attempt_id": "", "parikshaa.learner_id": learner });
const staff = (org = "org-a") => scope(org, "staff");
const learner = (org = "org-a") => scope(org, "learner", "l-1");

async function seed() {
  await sql.exec(`
    INSERT INTO organisations (id, name) VALUES ('org-a', 'A'), ('org-b', 'B');
    INSERT INTO practice_problems (org_id, id, slug, title, question, difficulty) VALUES ('org-a', 'p-1', 'two-sum', 'Two sum', '{"kind": "mcq"}', 'easy');
    INSERT INTO prep_lessons (org_id, id, slug, title) VALUES ('org-a', 'l-1', 'arrays', 'Arrays');
  `);
  await db.exec("SET ROLE parikshaa_app");
}

const node = (id: string, kind: string, parent: string | null, slug: string | null, extra = "") =>
  `INSERT INTO learn_catalog_nodes (org_id, id, kind, parent_id, slug, title, updated_by${extra ? ", published" : ""})
   VALUES ('org-a', '${id}', '${kind}', ${parent ? `'${parent}'` : "NULL"}, ${slug ? `'${slug}'` : "NULL"}, '${id} title', 'staff-1'${extra ? `, ${extra}` : ""})`;

const run = (q: string, s: TransactionSettings = staff()) => sql.transaction((tx) => tx.query(q), s);
const count = async (table: string, s: TransactionSettings) =>
  (await sql.transaction((tx) => tx.query<{ n: number }>(`SELECT count(*)::int AS n FROM ${table}`), s))[0]!.n;

describe("migration 0099: Learn's catalog", () => {
  beforeEach(async () => {
    db = new PGlite();
    sql = pgliteExecutor(db);
    await migrate(sql);
    await seed();
  });
  afterEach(async () => {
    await db.close();
  });

  it("keeps a tree: hubs, courses and sheets stand alone, everything else has a parent; slugs where the address needs one", async () => {
    await run(node("hub", "hub", null, "learn"));
    await run(node("rm", "roadmap", "hub", "dsa-cp"));
    await run(node("st", "step", "rm", null));
    await run(node("c1", "course", null, "track-cpp"));
    await run(node("s1", "section", "c1", null));
    await run(node("sh", "sheet", null, "dsa-cp"));
    await run(node("sec", "section", "sh", null));
    await run(node("sub", "subsection", "sec", null));
    expect(await count("learn_catalog_nodes", staff())).toBe(8);
    // A course with a parent, a step without one, a section with a slug, a course without one.
    await expect(run(node("c2", "course", "hub", "x"))).rejects.toThrow();
    await expect(run(node("st2", "step", null, null))).rejects.toThrow();
    await expect(run(node("s2", "section", "c1", "nope"))).rejects.toThrow();
    await expect(run(node("c3", "course", null, null))).rejects.toThrow();
    // A parent that is not there, a slug that is not one, a kind that is not one.
    await expect(run(node("s3", "section", "missing", null))).rejects.toThrow();
    await expect(run(node("c4", "course", null, "Bad Slug"))).rejects.toThrow();
    await expect(run(node("x", "chapter", null, null))).rejects.toThrow();
  });

  it("keeps one slug per kind in an organisation, the same slug in another kind or organisation", async () => {
    await run(node("c1", "course", null, "dsa-cp"));
    await run(node("sh", "sheet", null, "dsa-cp"));
    await expect(run(node("c2", "course", null, "dsa-cp"))).rejects.toThrow();
    await run(`INSERT INTO learn_catalog_nodes (org_id, id, kind, slug, title, updated_by) VALUES ('org-b', 'c1', 'course', 'dsa-cp', 'B', 'staff-2')`, staff("org-b"));
    expect(await count("learn_catalog_nodes", staff("org-b"))).toBe(1);
  });

  it("checks the text: a title, lengths, translations only in the other language of English and Hinglish", async () => {
    const insert = (title: string, translations: string, lang = "en", body = "") =>
      run(`INSERT INTO learn_catalog_nodes (org_id, id, kind, slug, text_language, title, body, translations, updated_by)
           VALUES ('org-a', 'c-${Math.random().toString(36).slice(2, 8)}', 'course', 'c-${Math.random().toString(36).slice(2, 8)}', '${lang}', '${title}', '${body}', '${translations}', 's')`);
    await insert("Arrays", `{"hi-Latn": {"title": "Arrays seekho", "faq": [{"q": "Kya?", "a": "Haan"}]}}`);
    await insert("Arrays seekho", `{"en": {"title": "Learn arrays"}}`, "hi-Latn");
    await expect(insert("", "{}")).rejects.toThrow();
    await expect(insert("x".repeat(161), "{}")).rejects.toThrow();
    await expect(insert("Arrays", "{}", "en", "x".repeat(20001))).rejects.toThrow();
    await expect(insert("Arrays", `{"hi": {"title": "Devanagari"}}`)).rejects.toThrow();
    await expect(insert("Arrays", `{"en": {"title": "Its own language"}}`)).rejects.toThrow();
    await expect(insert("Arrays", `[]`)).rejects.toThrow();
    await expect(insert("Arrays", "{}", "hi")).rejects.toThrow();
    await expect(insert("Arrays", `{"hi-Latn": {"body": "${"x".repeat(60001)}"}}`)).rejects.toThrow();
    await expect(run(`INSERT INTO learn_catalog_nodes (org_id, id, kind, slug, title, meta, updated_by) VALUES ('org-a', 'm', 'course', 'm', 'M', '[]', 's')`)).rejects.toThrow();
    await expect(run(`INSERT INTO learn_catalog_nodes (org_id, id, kind, slug, title, meta, updated_by) VALUES ('org-a', 'm', 'course', 'm', 'M', '{"x": "${"y".repeat(16400)}"}', 's')`)).rejects.toThrow();
    await expect(run(`INSERT INTO learn_catalog_nodes (org_id, id, kind, slug, title, source, updated_by) VALUES ('org-a', 'm', 'course', 'm', 'M', '"track"', 's')`)).rejects.toThrow();
  });

  it("holds a step's cards (a node or a widget, not both) and a section's items (a problem or a lesson, not both)", async () => {
    await run(node("hub", "hub", null, "learn"));
    await run(node("rm", "roadmap", "hub", "dsa-cp"));
    await run(node("st", "step", "rm", null));
    await run(node("c1", "course", null, "cpp"));
    await run(node("sh", "sheet", null, "dsa"));
    await run(node("sec", "section", "sh", null));
    await run(`INSERT INTO learn_catalog_cards (org_id, step_id, position, target_id) VALUES ('org-a', 'st', 0, 'c1')`);
    await run(`INSERT INTO learn_catalog_cards (org_id, step_id, position, widget) VALUES ('org-a', 'st', 1, '{"type": "companies"}')`);
    await expect(run(`INSERT INTO learn_catalog_cards (org_id, step_id, position, target_id, widget) VALUES ('org-a', 'st', 2, 'c1', '{"type": "companies"}')`)).rejects.toThrow();
    await expect(run(`INSERT INTO learn_catalog_cards (org_id, step_id, position) VALUES ('org-a', 'st', 3)`)).rejects.toThrow();
    await expect(run(`INSERT INTO learn_catalog_cards (org_id, step_id, position, target_id) VALUES ('org-a', 'st', 4, 'missing')`)).rejects.toThrow();

    await run(`INSERT INTO learn_catalog_items (org_id, node_id, position, problem_id, tier, extras) VALUES ('org-a', 'sec', 0, 'p-1', 2, '{"video": {"url": "https://www.youtube-nocookie.com/embed/x"}}')`);
    await run(`INSERT INTO learn_catalog_items (org_id, node_id, position, lesson_id) VALUES ('org-a', 'sec', 1, 'l-1')`);
    await expect(run(`INSERT INTO learn_catalog_items (org_id, node_id, position, problem_id, lesson_id) VALUES ('org-a', 'sec', 2, 'p-1', 'l-1')`)).rejects.toThrow();
    await expect(run(`INSERT INTO learn_catalog_items (org_id, node_id, position) VALUES ('org-a', 'sec', 3)`)).rejects.toThrow();
    await expect(run(`INSERT INTO learn_catalog_items (org_id, node_id, position, problem_id) VALUES ('org-a', 'sec', 4, 'p-missing')`)).rejects.toThrow();
    await expect(run(`INSERT INTO learn_catalog_items (org_id, node_id, position, problem_id, tier) VALUES ('org-a', 'sec', 5, 'p-1', 4)`)).rejects.toThrow();
    await expect(run(`INSERT INTO learn_catalog_items (org_id, node_id, position, problem_id, extras) VALUES ('org-a', 'sec', 6, 'p-1', '{"x": "${"y".repeat(4100)}"}')`)).rejects.toThrow();

    // A problem or a lesson in a sheet is not deleted from under it.
    await expect(run(`DELETE FROM practice_problems WHERE id = 'p-1'`)).rejects.toThrow();
    await expect(run(`DELETE FROM prep_lessons WHERE id = 'l-1'`)).rejects.toThrow();

    // Deleting a course takes its cards; deleting a sheet takes its sections and their items.
    await run(`DELETE FROM learn_catalog_nodes WHERE id = 'c1'`);
    expect(await count("learn_catalog_cards", staff())).toBe(1);
    await run(`DELETE FROM learn_catalog_nodes WHERE id = 'sh'`);
    expect(await count("learn_catalog_nodes WHERE kind = 'section'", staff())).toBe(0);
    expect(await count("learn_catalog_items", staff())).toBe(0);
    // Deleting a hub takes its roadmap, its steps and their cards.
    await run(`DELETE FROM learn_catalog_nodes WHERE id = 'hub'`);
    expect(await count("learn_catalog_nodes", staff())).toBe(0);
    expect(await count("learn_catalog_cards", staff())).toBe(0);
  });

  it("lets a learner read published nodes and the cards and items under them, never write; staff only in their organisation", async () => {
    await run(node("c1", "course", null, "cpp", "true"));
    await run(node("c2", "course", null, "java"));
    await run(node("sec", "section", "c1", null, "true"));
    await run(`INSERT INTO learn_catalog_items (org_id, node_id, position, problem_id) VALUES ('org-a', 'sec', 0, 'p-1')`);
    expect(await count("learn_catalog_nodes", learner())).toBe(2);
    expect(await count("learn_catalog_items", learner())).toBe(1);
    expect(await count("learn_catalog_nodes", scope("org-a", "learner"))).toBe(2);
    expect(await count("learn_catalog_nodes", staff("org-b"))).toBe(0);
    expect(await count("learn_catalog_nodes", learner("org-b"))).toBe(0);
    await expect(run(node("c3", "course", null, "py"), learner())).rejects.toThrow();
    await run(`UPDATE learn_catalog_nodes SET title = 'Hacked'`, learner());
    await run(`DELETE FROM learn_catalog_items`, learner());
    expect(await count("learn_catalog_nodes WHERE title = 'Hacked'", staff())).toBe(0);
    expect(await count("learn_catalog_items", staff())).toBe(1);
    // Another organisation's staff cannot write into this one.
    await expect(run(`INSERT INTO learn_catalog_nodes (org_id, id, kind, slug, title, updated_by) VALUES ('org-a', 'z', 'course', 'z', 'Z', 's')`, staff("org-b"))).rejects.toThrow();
  });
});

describe("migration 0099 on a database at 0098", () => {
  afterEach(async () => {
    await db.close();
  });

  it("applies after 0098 and leaves the tracks as they were", async () => {
    db = new PGlite();
    sql = pgliteExecutor(db);
    const all = (await readdir(MIGRATIONS_DIR)).filter((f) => f.endsWith(".sql")).sort();
    const dir = await mkdtemp(join(tmpdir(), "parikshaa-0099-"));
    for (const f of all.filter((f) => f < "0099")) await copyFile(join(MIGRATIONS_DIR, f), join(dir, f));
    await migrate(sql, dir);
    await sql.exec(`
      INSERT INTO organisations (id, name) VALUES ('org-a', 'A');
      INSERT INTO prep_tracks (org_id, id, slug, title) VALUES ('org-a', 't-1', 'dsa-cp', 'DSA');
    `);
    expect(await pendingMigrations(sql)).toEqual(all.filter((f) => f >= "0099"));
    await migrate(sql);
    expect(await pendingMigrations(sql)).toEqual([]);
    expect(await sql.query<{ slug: string }>(`SELECT slug FROM prep_tracks`)).toEqual([{ slug: "dsa-cp" }]);
    expect(await sql.query<{ n: number }>(`SELECT count(*)::int AS n FROM learn_catalog_nodes`)).toEqual([{ n: 0 }]);
  });
});
