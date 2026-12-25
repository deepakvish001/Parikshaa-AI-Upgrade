import { copyFile, mkdtemp, readdir, readFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { PGlite } from "@electric-sql/pglite";
import { orgId } from "@parikshaa/core";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { MIGRATIONS_DIR, migrate, pendingMigrations } from "./migrate.js";
import { practiceLearner, PracticeStore } from "./practice-store.js";
import { PrepStore } from "./prep-store.js";
import { pgliteExecutor, type SqlExecutor } from "./sql.js";

/**
 * Migration 0079: each row a learner reads says its text's language, and has room for its text in the other (plan
 * P09, slice H2 of docs/learn/launch/NEXT-UI.md; F1-bilingual.md §3.4, F1-A4).
 */

const FILE = "0079_text_languages.sql";
const TABLES = ["practice_problems", "prep_lessons", "prep_tracks", "prep_modules", "content_items", "content_upload_items"];

let db: PGlite;
let sql: SqlExecutor;

beforeEach(async () => {
  db = new PGlite();
  sql = pgliteExecutor(db);
});

afterEach(async () => {
  await db.close();
});

/** Every migration of that time but 0079 applied, as on staging, which took the launch preview's 0088 and 0089 first. */
async function withoutIt(): Promise<string> {
  const all = (await readdir(MIGRATIONS_DIR)).filter((f) => f.endsWith(".sql")).sort();
  const dir = await mkdtemp(join(tmpdir(), "parikshaa-0079-"));
  // Up to 0098: what staging had then. Later files (TP1's 0099, 0100) build on 0079 and came after it everywhere.
  for (const f of all.filter((f) => f !== FILE && f < "0099")) await copyFile(join(MIGRATIONS_DIR, f), join(dir, f));
  await migrate(sql, dir);
  return dir;
}

const hash = (c: string) => c.repeat(64);
const overlay = (title: string) => ({ title, stem: `${title}: the statement`, editorial: "", hint: "" });
const staffOf = (org: string) => ({ "parikshaa.org_id": org, "parikshaa.actor": "staff", "parikshaa.attempt_id": "", "parikshaa.learner_id": "" });

/**
 * A site with content in both languages, published and not: a Hinglish problem, an English one with its Hinglish, a
 * live English v1 with a Hinglish v2 kept as a draft on top (a problem, and a lesson with its quiz problem), a live
 * Hinglish v1 under an English v2 draft, a Hinglish lesson with its quiz problem, an item from before
 * `text_language`, a problem and a track from before content uploads, and another organisation's problem.
 */
async function seed() {
  await sql.exec(`
    INSERT INTO organisations (id, name) VALUES ('org-a', 'A'), ('org-b', 'B');
    INSERT INTO content_uploads (org_id, id, bundle_id, bundle_version, title, file_name, bytes, created_by_id, created_by_name)
      VALUES ('org-a', 'up-1', 'launch-s0', 1, 'S0', 's0.json', 1, 'u-1', 'Uma');
    INSERT INTO practice_problems (org_id, id, slug, title, question, difficulty, published) VALUES
      ('org-a', 'p-hi', 'do-number-jodo', 'Do number jodo', '{"kind": "mcq"}', 'easy', true),
      ('org-a', 'p-en', 'add-two', 'Add two', '{"kind": "mcq"}', 'easy', true),
      ('org-a', 'p-next', 'next-greater', 'Next greater', '{"kind": "mcq"}', 'easy', true),
      ('org-a', 'p-back', 'back-to-english', 'Wapas', '{"kind": "mcq"}', 'easy', true),
      ('org-a', 'p-plain', 'plain-old', 'Plain old', '{"kind": "mcq"}', 'easy', true),
      ('org-a', 'q-hi', 'process-kya-hai-q1', 'Process kya hai: question 1', '{"kind": "mcq"}', 'easy', true),
      ('org-a', 'q-next', 'stack-frames-q1', 'Stack frames: question 1', '{"kind": "mcq"}', 'easy', true),
      ('org-a', 'p-legacy', 'legacy', 'Legacy', '{"kind": "mcq"}', 'easy', true),
      ('org-a', 'p-hidden', 'hidden', 'Hidden', '{"kind": "mcq"}', 'easy', false),
      ('org-b', 'p-theirs', 'theirs', 'Theirs', '{"kind": "mcq"}', 'easy', true);
    INSERT INTO prep_lessons (org_id, id, slug, title, body, published) VALUES
      ('org-a', 'l-hi', 'process-kya-hai', 'Process kya hai', '# Process', true),
      ('org-a', 'l-next', 'stack-frames', 'Stack frames', '# Frames', true),
      ('org-a', 'l-draft', 'not-yet', 'Not yet', '', false);
    INSERT INTO prep_tracks (org_id, id, slug, title, published) VALUES ('org-a', 't-1', 'dsa', 'DSA', true), ('org-a', 't-hidden', 'later', 'Later', false);
    INSERT INTO prep_modules (org_id, id, track_id, title, position) VALUES ('org-a', 'm-1', 't-1', 'Basics', 0), ('org-a', 'm-h', 't-hidden', 'Gupt', 0);
  `);
  const item = (namespace: string, slug: string, type: string, version: number, published: number | null, c: string, body: object, where: { problem?: string; lesson?: string; children?: object } = {}) =>
    sql.query(
      `INSERT INTO content_items (org_id, namespace, slug, type, title, version, hash, item, upload_id, state, published_version, published_hash, problem_id, lesson_id, children)
       VALUES ('org-a', $1, $2, $3, $2, $4, $5, $6, 'up-1', $7, $8, $9, $10, $11, $12)`,
      [
        namespace,
        slug,
        type,
        version,
        hash(c),
        JSON.stringify(body),
        published === version ? "published" : "draft",
        published,
        published === null ? null : hash(published === version ? c : "0"),
        where.problem ?? null,
        where.lesson ?? null,
        JSON.stringify(where.children ?? {}),
      ],
    );
  await item("problem", "do-number-jodo", "dsa-problem", 1, 1, "a", { text_language: "hi-Latn", translations: { en: { title: "Add two numbers" } } }, { problem: "p-hi" });
  await item("problem", "add-two", "dsa-problem", 1, 1, "b", { text_language: "en", translations: { "hi-Latn": { title: "Do jodo" } } }, { problem: "p-en" });
  // v1 (English) is live; v2, a draft, is in Hinglish: the live row is v1's, so it stays English.
  await item("problem", "next-greater", "dsa-problem", 2, 1, "c", { text_language: "hi-Latn" }, { problem: "p-next" });
  await item("lesson", "stack-frames", "lesson", 2, 1, "f", { text_language: "hi-Latn" }, { lesson: "l-next", children: { "stack-frames-q1": "q-next" } });
  // v1 (Hinglish) is live; v2, a draft, is in English. v1's item is gone (an item keeps its latest version only), so
  // nothing says the live row is in Hinglish: it reads 'en' until v2 is published, which writes its language.
  await item("problem", "back-to-english", "dsa-problem", 2, 1, "1", { text_language: "en" }, { problem: "p-back" });
  await item("problem", "plain-old", "mcq", 1, 1, "d", { slug: "plain-old" }, { problem: "p-plain" });
  await item("lesson", "process-kya-hai", "lesson", 1, 1, "e", { text_language: "hi-Latn", translations: { en: { title: "What a process is" } } }, { lesson: "l-hi", children: { "process-kya-hai-q1": "q-hi" } });
  await sql.query(
    `INSERT INTO content_upload_items (org_id, upload_id, position, namespace, slug, type, version, hash, status, item) VALUES
      ('org-a', 'up-1', 0, 'problem', 'add-two', 'dsa-problem', 1, $1, 'passed', NULL),
      ('org-a', 'up-1', 1, 'problem', 'next-greater', 'dsa-problem', 1, $2, 'passed', NULL),
      ('org-a', 'up-1', 2, 'problem', 'broken', 'dsa-problem', 0, '', 'failed', NULL),
      ('org-a', 'up-1', 3, 'problem', 'not-add-two', 'dsa-problem', 1, $1, 'failed', NULL),
      ('org-a', 'up-1', 4, 'problem', 'waiting', 'dsa-problem', 1, $3, 'pending', $4)`,
    // Position 1: next-greater's live v1, whose hash is the published one; the item kept is v2's.
    [hash("b"), hash("0"), hash("2"), JSON.stringify({ text_language: "hi-Latn", translations: { en: { title: "Waiting" } } })],
  );
}

/** The site above on staging's order: every migration but 0079, the site, then 0079. */
async function seeded() {
  const dir = await withoutIt();
  await seed();
  await copyFile(join(MIGRATIONS_DIR, FILE), join(dir, FILE));
  await migrate(sql, dir);
}

const filenodes = async () =>
  Object.fromEntries(await Promise.all(TABLES.map(async (t) => [t, (await sql.query<{ n: number }>(`SELECT pg_relation_filenode($1) AS n`, [t]))[0]!.n] as const)));

describe("migration 0079_text_languages", () => {
  it("applies after 0088 and 0089, as staging takes it, rewriting no table, and fills the languages from what is live", async () => {
    const dir = await withoutIt();
    const done = (await sql.query<{ name: string }>(`SELECT name FROM schema_migrations`)).map((r) => r.name);
    expect(done).toEqual(expect.arrayContaining(["0088_content_import.sql", "0089_content_deferrals.sql"]));
    await seed();
    const before = await filenodes();

    await copyFile(join(MIGRATIONS_DIR, FILE), join(dir, FILE));
    expect(await pendingMigrations(sql, dir)).toEqual([FILE]);
    expect((await migrate(sql, dir)).applied).toEqual([FILE]);
    // ADD COLUMN with a constant default and a CHECK: the tables are scanned, not written again.
    expect(await filenodes()).toEqual(before);
    // Its lock timeout was the migration's own (SET LOCAL): the session after it waits for locks as before.
    expect((await sql.query<{ lock_timeout: string }>(`SHOW lock_timeout`))[0]!.lock_timeout).toBe("0");

    expect(await sql.query(`SELECT org_id, id, text_language, translations FROM practice_problems ORDER BY org_id, id`)).toEqual([
      // The live version is v1, in Hinglish, but its item is gone: v2's English is all there is (see seed()).
      { org_id: "org-a", id: "p-back", text_language: "en", translations: {} },
      { org_id: "org-a", id: "p-en", text_language: "en", translations: {} },
      { org_id: "org-a", id: "p-hi", text_language: "hi-Latn", translations: {} },
      { org_id: "org-a", id: "p-hidden", text_language: "en", translations: {} },
      { org_id: "org-a", id: "p-legacy", text_language: "en", translations: {} },
      // The live version is v1, in English: v2's Hinglish is a draft, and not what the row holds.
      { org_id: "org-a", id: "p-next", text_language: "en", translations: {} },
      { org_id: "org-a", id: "p-plain", text_language: "en", translations: {} },
      // A Hinglish lesson's quiz problem is in Hinglish too.
      { org_id: "org-a", id: "q-hi", text_language: "hi-Latn", translations: {} },
      // An English lesson's, with a Hinglish draft on top: English, as the lesson.
      { org_id: "org-a", id: "q-next", text_language: "en", translations: {} },
      { org_id: "org-b", id: "p-theirs", text_language: "en", translations: {} },
    ]);
    expect(await sql.query(`SELECT id, text_language, translations FROM prep_lessons ORDER BY id`)).toEqual([
      { id: "l-draft", text_language: "en", translations: {} },
      { id: "l-hi", text_language: "hi-Latn", translations: {} },
      { id: "l-next", text_language: "en", translations: {} },
    ]);
    expect(await sql.query(`SELECT id, text_language, translations FROM prep_tracks ORDER BY id`)).toEqual([
      { id: "t-1", text_language: "en", translations: {} },
      { id: "t-hidden", text_language: "en", translations: {} },
    ]);
    expect(await sql.query(`SELECT id, translations FROM prep_modules ORDER BY id`)).toEqual([
      { id: "m-1", translations: {} },
      { id: "m-h", translations: {} },
    ]);
    // An item's languages: its own first, then its translations'.
    expect(await sql.query(`SELECT slug, languages FROM content_items ORDER BY slug`)).toEqual([
      { slug: "add-two", languages: ["en", "hi-Latn"] },
      { slug: "back-to-english", languages: ["en"] },
      { slug: "do-number-jodo", languages: ["hi-Latn", "en"] },
      { slug: "next-greater", languages: ["hi-Latn"] },
      { slug: "plain-old", languages: ["en"] },
      { slug: "process-kya-hai", languages: ["hi-Latn", "en"] },
      { slug: "stack-frames", languages: ["hi-Latn"] },
    ]);
    // An upload's item has its languages where its content is the one kept (the same slug and hash), or where it
    // still has its item (waiting for the runner). An older version's or a failed item's content is gone (its item
    // is cleared once it has its report), so none; nor another slug's of the same hash.
    expect(await sql.query(`SELECT position, languages FROM content_upload_items ORDER BY position`)).toEqual([
      { position: 0, languages: ["en", "hi-Latn"] },
      { position: 1, languages: [] },
      { position: 2, languages: [] },
      { position: 3, languages: [] },
      { position: 4, languages: ["hi-Latn", "en"] },
    ]);

    // A row from before reads through the store with the defaults. The store of today reads columns of 0116 and 0118 too, which this database has not.
    await sql.exec(`ALTER TABLE practice_problems ADD COLUMN reserved boolean NOT NULL DEFAULT false; ALTER TABLE prep_items ADD COLUMN place numeric`);
    await sql.exec(`SET ROLE parikshaa_app`);
    const visitor = practiceLearner(orgId("org-a"), null);
    const legacy = (await new PracticeStore(sql).problemBySlug(visitor, "legacy", { withTranslations: true }))!;
    expect([legacy.id, legacy.textLanguage, legacy.translations]).toEqual(["p-legacy", "en", {}]);
    const lesson = (await new PrepStore(sql).lessonBySlug(visitor, "process-kya-hai", { withTranslations: true }))!;
    expect([lesson.id, lesson.textLanguage, lesson.translations]).toEqual(["l-hi", "hi-Latn", {}]);
    const tracks = await new PrepStore(sql).tracks(visitor, { withTranslations: true });
    expect(tracks.map((t) => [t.id, t.textLanguage, t.translations, t.modules.map((m) => [m.id, m.translations])])).toEqual([["t-1", "en", {}, [["m-1", {}]]]]);
  });

  it("waits at most 5 s for any lock, and takes the learners' four tables in one statement, before it changes them", async () => {
    const text = await readFile(join(MIGRATIONS_DIR, FILE), "utf8");
    const at = (s: string) => {
      const i = text.indexOf(s);
      expect(i, s).toBeGreaterThanOrEqual(0);
      return i;
    };
    expect(at("SET LOCAL lock_timeout = '5s';")).toBeLessThan(at("ALTER TABLE"));
    const lock = at("LOCK TABLE practice_problems, prep_lessons, prep_tracks, prep_modules IN ACCESS EXCLUSIVE MODE;");
    for (const table of ["practice_problems", "prep_lessons", "prep_tracks", "prep_modules"]) expect(lock, table).toBeLessThan(at(`ALTER TABLE ${table}`));
  });

  it("keeps an item's languages from the item, whatever writes it: a new version over a backfilled one, a new item, an upload's", async () => {
    await seeded();
    await sql.exec(`SET ROLE parikshaa_app`);
    const asStaff = (text: string, params: readonly unknown[] = []) => sql.transaction((tx) => tx.query(text, params), staffOf("org-a"));
    const languages = async (table: string, where: string) => (await asStaff(`SELECT languages FROM ${table} WHERE ${where}`))[0];

    // ContentStore's replace (#keep): v2 over the backfilled v1, in the other language, without naming `languages`.
    await asStaff(`UPDATE content_items SET version = 2, hash = $1, item = $2, state = 'draft' WHERE slug = 'add-two'`, [hash("3"), JSON.stringify({ text_language: "hi-Latn" })]);
    expect(await languages("content_items", `slug = 'add-two'`)).toEqual({ languages: ["hi-Latn"] });
    // Publishing it writes no item: they stay.
    await asStaff(`UPDATE content_items SET state = 'published', published_version = 2, published_hash = $1 WHERE slug = 'add-two'`, [hash("3")]);
    expect(await languages("content_items", `slug = 'add-two'`)).toEqual({ languages: ["hi-Latn"] });
    // Its create, as an API from before the column (a rollback) writes it.
    await asStaff(
      `INSERT INTO content_items (org_id, namespace, slug, type, title, version, hash, item, upload_id, state)
       VALUES ('org-a', 'problem', 'brand-new', 'mcq', 'New', 1, $1, $2, 'up-1', 'draft')`,
      [hash("4"), JSON.stringify({ text_language: "en", translations: { "hi-Latn": { title: "Naya" } } })],
    );
    expect(await languages("content_items", `slug = 'brand-new'`)).toEqual({ languages: ["en", "hi-Latn"] });

    // An upload's item: from its item while it waits, and kept once the item is cleared with its report.
    await asStaff(
      `INSERT INTO content_upload_items (org_id, upload_id, position, namespace, slug, type, version, hash, status, item)
       VALUES ('org-a', 'up-1', 9, 'problem', 'brand-new', 'mcq', 1, $1, 'pending', $2), ('org-a', 'up-1', 10, 'problem', 'refused', 'mcq', 1, $3, 'failed', NULL)`,
      [hash("4"), JSON.stringify({ text_language: "en", translations: { "hi-Latn": { title: "Naya" } } }), hash("5")],
    );
    expect(await languages("content_upload_items", "position = 9")).toEqual({ languages: ["en", "hi-Latn"] });
    await asStaff(`UPDATE content_upload_items SET status = 'passed', item = NULL WHERE position = 9`);
    expect(await languages("content_upload_items", "position = 9")).toEqual({ languages: ["en", "hi-Latn"] });
    // One with its report at intake never had its item stored: none (slice H3's report writes them).
    expect(await languages("content_upload_items", "position = 10")).toEqual({ languages: [] });
  });

  it("refuses an unknown language, a text in the row's own language, a text that is not an object, and one too long", async () => {
    await seeded();
    const set = (table: string, id: string, translations: unknown) => sql.query(`UPDATE ${table} SET translations = $2 WHERE id = $1`, [id, JSON.stringify(translations)]);

    await set("practice_problems", "p-en", { "hi-Latn": overlay("Do jodo") });
    await set("practice_problems", "p-hi", { en: overlay("Add two numbers") });
    await expect(set("practice_problems", "p-en", { fr: overlay("Ajoutez") })).rejects.toThrow(/practice_problems_translations_ok/);
    await expect(set("practice_problems", "p-en", { en: overlay("Add two") })).rejects.toThrow(/practice_problems_translations_ok/);
    await expect(set("practice_problems", "p-en", [overlay("Do jodo")])).rejects.toThrow(/practice_problems_translations_ok/);
    await expect(set("practice_problems", "p-en", { "hi-Latn": { ...overlay("Do jodo"), editorial: "x".repeat(1_000_000) } })).rejects.toThrow(/practice_problems_translations_ok/);
    await expect(sql.query(`UPDATE practice_problems SET text_language = 'hi' WHERE id = 'p-en'`)).rejects.toThrow(/practice_problems_text_language_check/);
    // A row's language and its translations change together, or not at all.
    await expect(sql.query(`UPDATE practice_problems SET text_language = 'hi-Latn' WHERE id = 'p-en'`)).rejects.toThrow(/practice_problems_translations_ok/);
    await sql.query(`UPDATE practice_problems SET text_language = 'hi-Latn', translations = $1 WHERE id = 'p-en'`, [JSON.stringify({ en: overlay("Add two") })]);

    // A lesson's text in another language: as long as its body may be (200,000 characters), each one a line, fits.
    await set("prep_lessons", "l-draft", { "hi-Latn": { title: "t".repeat(160), body: "\n".repeat(200_000) } });
    await expect(set("prep_lessons", "l-draft", { "hi-Latn": { title: "Abhi nahi", body: "b".repeat(450_000) } })).rejects.toThrow(/prep_lessons_translations_ok/);
    await expect(set("prep_lessons", "l-hi", { "hi-Latn": { title: "Process kya hai", body: "" } })).rejects.toThrow(/prep_lessons_translations_ok/);
    await expect(set("prep_lessons", "l-draft", { fr: { title: "Pas encore", body: "" } })).rejects.toThrow(/prep_lessons_translations_ok/);
    await expect(set("prep_lessons", "l-draft", [{ title: "Abhi nahi", body: "" }])).rejects.toThrow(/prep_lessons_translations_ok/);
    await expect(set("prep_lessons", "l-draft", "Abhi nahi")).rejects.toThrow(/prep_lessons_translations_ok/);
    await expect(sql.query(`UPDATE prep_lessons SET text_language = 'fr' WHERE id = 'l-hi'`)).rejects.toThrow(/prep_lessons_text_language_check/);

    await set("prep_tracks", "t-1", { "hi-Latn": { title: "DSA", description: "d".repeat(20_000) } });
    await expect(set("prep_tracks", "t-1", { "hi-Latn": { title: "DSA", description: "d".repeat(50_000) } })).rejects.toThrow(/prep_tracks_translations_ok/);
    await expect(set("prep_tracks", "t-1", { en: { title: "DSA", description: "" } })).rejects.toThrow(/prep_tracks_translations_ok/);
    await expect(set("prep_tracks", "t-1", { fr: { title: "DSA", description: "" } })).rejects.toThrow(/prep_tracks_translations_ok/);
    await expect(set("prep_tracks", "t-1", [{ title: "DSA", description: "" }])).rejects.toThrow(/prep_tracks_translations_ok/);
    await expect(set("prep_tracks", "t-1", 1)).rejects.toThrow(/prep_tracks_translations_ok/);
    await expect(sql.query(`UPDATE prep_tracks SET text_language = '' WHERE id = 't-1'`)).rejects.toThrow(/prep_tracks_text_language_check/);

    // A module is in its track's language (it has no language of its own).
    await set("prep_modules", "m-1", { "hi-Latn": { title: "t".repeat(160) } });
    await expect(set("prep_modules", "m-1", { "hi-Latn": { title: "t".repeat(2_000) } })).rejects.toThrow(/prep_modules_translations_ok/);
    await expect(set("prep_modules", "m-1", { hi: { title: "Shuruaat" } })).rejects.toThrow(/prep_modules_translations_ok/);
    await expect(set("prep_modules", "m-1", "Shuruaat")).rejects.toThrow(/prep_modules_translations_ok/);
  });

  it("lets a learner read the new columns of the published problems, lessons and tracks, and every module's, of their own site only; the content tables stay staff-only", async () => {
    await seeded();
    await sql.query(`UPDATE practice_problems SET translations = $1 WHERE id IN ('p-en', 'p-hidden')`, [JSON.stringify({ "hi-Latn": overlay("Do jodo") })]);
    await sql.query(`UPDATE prep_lessons SET translations = $1 WHERE id IN ('l-draft')`, [JSON.stringify({ "hi-Latn": { title: "Abhi nahi", body: "" } })]);
    await sql.query(`UPDATE prep_tracks SET translations = $1 WHERE id IN ('t-1', 't-hidden')`, [JSON.stringify({ "hi-Latn": { title: "DSA", description: "" } })]);
    await sql.query(`UPDATE prep_modules SET translations = $1 WHERE id = 'm-h'`, [JSON.stringify({ "hi-Latn": { title: "Chhupa" } })]);
    await sql.exec(`SET ROLE parikshaa_app`);
    const learner = (org: string, text: string) =>
      sql.transaction((tx) => tx.query(text), { "parikshaa.org_id": org, "parikshaa.actor": "learner", "parikshaa.attempt_id": "", "parikshaa.learner_id": "" });

    expect(await learner("org-a", `SELECT id, text_language, translations FROM practice_problems ORDER BY id`)).toEqual([
      { id: "p-back", text_language: "en", translations: {} },
      { id: "p-en", text_language: "en", translations: { "hi-Latn": overlay("Do jodo") } },
      { id: "p-hi", text_language: "hi-Latn", translations: {} },
      { id: "p-legacy", text_language: "en", translations: {} },
      { id: "p-next", text_language: "en", translations: {} },
      { id: "p-plain", text_language: "en", translations: {} },
      { id: "q-hi", text_language: "hi-Latn", translations: {} },
      { id: "q-next", text_language: "en", translations: {} },
    ]);
    expect(await learner("org-a", `SELECT id, text_language, translations FROM prep_lessons ORDER BY id`)).toEqual([
      { id: "l-hi", text_language: "hi-Latn", translations: {} },
      { id: "l-next", text_language: "en", translations: {} },
    ]);
    expect(await learner("org-a", `SELECT id, text_language, translations FROM prep_tracks`)).toEqual([{ id: "t-1", text_language: "en", translations: { "hi-Latn": { title: "DSA", description: "" } } }]);
    // A module is not held to its track's `published` (prep_modules_learner, 0019): a hidden track's reads, its
    // title as before and its translations now.
    expect(await learner("org-a", `SELECT id, translations FROM prep_modules ORDER BY id`)).toEqual([
      { id: "m-1", translations: {} },
      { id: "m-h", translations: { "hi-Latn": { title: "Chhupa" } } },
    ]);
    // The store reads only the modules of the tracks the learner may read (and a column of 0118).
    await sql.exec(`RESET ROLE; ALTER TABLE prep_items ADD COLUMN place numeric; SET ROLE parikshaa_app`);
    const tracks = await new PrepStore(sql).tracks(practiceLearner(orgId("org-a"), null), { withTranslations: true });
    expect(tracks.map((t) => [t.id, t.modules.map((m) => m.id)])).toEqual([["t-1", ["m-1"]]]);
    expect(JSON.stringify(tracks)).not.toMatch(/Chhupa|t-hidden|m-h/);
    for (const table of ["content_items", "content_upload_items"]) expect(await learner("org-a", `SELECT languages FROM ${table}`), table).toEqual([]);
    // Another organisation's learner reads none of it.
    expect(await learner("org-b", `SELECT id FROM practice_problems`)).toEqual([{ id: "p-theirs" }]);
    for (const table of ["prep_lessons", "prep_tracks", "prep_modules"]) expect(await learner("org-b", `SELECT id FROM ${table}`), table).toEqual([]);
    // Nor may a learner write one.
    await expect(learner("org-a", `UPDATE practice_problems SET translations = '{}' WHERE id = 'p-en' RETURNING id`)).resolves.toEqual([]);
  });
});
