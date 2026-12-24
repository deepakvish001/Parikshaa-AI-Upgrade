import { copyFile, mkdtemp, readdir } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { PGlite } from "@electric-sql/pglite";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { MIGRATIONS_DIR, migrate } from "./migrate.js";
import { pgliteExecutor, type SqlExecutor } from "./sql.js";

/**
 * Migration 0107: a problem's kind, languages and titles, and a lesson's titles, as columns Postgres keeps from the
 * row's own JSON. Over rows already there, and the odd ones a hand could have written: every value is what the
 * expression it replaces gives.
 */

let db: PGlite;
let sql: SqlExecutor;

/** A problem: its question and its translations, as JSON. */
const PROBLEMS: readonly (readonly [id: string, question: string, translations: string, language?: string])[] = [
  ["code", `{"kind": "code", "language": "cpp", "languages": ["cpp", "java"]}`, `{"hi-Latn": {"title": "Do number ka jod", "stem": "x"}}`],
  ["sql", `{"kind": "code", "language": "sql"}`, `{}`],
  ["mcq", `{"kind": "mcq"}`, `{"hi-Latn": {"title": ""}}`],
  ["hinglish-own", `{"kind": "numeric", "languages": null}`, `{"en": {"title": "Percent up"}}`, "hi-Latn"],
  ["odd-titles", `{"kind": 7, "language": null, "languages": "cpp"}`, `{"hi-Latn": {"title": 42}, "en": null}`, "hi-Latn-none"],
  ["odd-nested", `{"kind": {"a": 1}, "language": ["x"], "languages": {}}`, `{"hi-Latn": {"title": {"a": "b"}}}`],
  ["no-kind", `{}`, `{"hi-Latn": {"title": null}}`],
  ["not-an-object", `["kind", "code"]`, `{"hi-Latn": "Do number"}`],
  ["a-string", `"code"`, `{"hi-Latn": []}`],
];

const seed = async () => {
  await sql.exec(`INSERT INTO organisations (id, name) VALUES ('org-a', 'A')`);
  for (const [id, question, translations, language] of PROBLEMS)
    await sql.query(`INSERT INTO practice_problems (org_id, id, slug, title, question, difficulty, translations, text_language) VALUES ('org-a', $1, $1, $2, $3::jsonb, 'easy', $4::jsonb, $5)`, [
      id,
      `Title of ${id}`,
      question,
      // A row is never translated to its own language (0079's check): the one with both goes without the English.
      language === "hi-Latn-none" ? `{"hi-Latn": {"title": 42}}` : translations,
      language === "hi-Latn" ? "hi-Latn" : "en",
    ]);
  await sql.exec(`
    INSERT INTO prep_lessons (org_id, id, slug, title, body, translations) VALUES
      ('org-a', 'l-1', 'arrays', 'Arrays', 'Body', '{"hi-Latn": {"title": "Array kya hai", "body": "x"}}'),
      ('org-a', 'l-2', 'graphs', 'Graphs', 'Body', '{}');`);
};

/** Rows whose column is not what the expression it stands for gives (`question` as jsonb_to_record read it, where that is an object). */
const wrong = async () => [
  ...(await sql.query(`SELECT p.id FROM practice_problems p
    WHERE question_kind IS DISTINCT FROM question ->> 'kind'
       OR question_language IS DISTINCT FROM question ->> 'language'
       OR title_en IS DISTINCT FROM translations -> 'en' ->> 'title'
       OR title_hinglish IS DISTINCT FROM translations -> 'hi-Latn' ->> 'title'
       OR title_words IS DISTINCT FROM to_tsvector('simple'::regconfig, title || ' ' || coalesce(translations -> 'hi-Latn' ->> 'title', ''))`)),
  ...(await sql.query(`SELECT p.id FROM practice_problems p CROSS JOIN LATERAL jsonb_to_record(CASE WHEN jsonb_typeof(p.question) = 'object' THEN p.question ELSE '{}' END) AS q(kind text, language text, languages jsonb)
    WHERE (p.question_kind, p.question_language, p.question_languages) IS DISTINCT FROM (q.kind, q.language, q.languages)`)),
  ...(await sql.query(`SELECT id FROM prep_lessons
    WHERE title_en IS DISTINCT FROM translations -> 'en' ->> 'title'
       OR title_hinglish IS DISTINCT FROM translations -> 'hi-Latn' ->> 'title'
       OR title_words IS DISTINCT FROM to_tsvector('simple'::regconfig, title || ' ' || coalesce(translations -> 'hi-Latn' ->> 'title', ''))`)),
];

beforeEach(async () => {
  db = new PGlite();
  sql = pgliteExecutor(db);
  const dir = await mkdtemp(join(tmpdir(), "parikshaa-0107-"));
  for (const f of (await readdir(MIGRATIONS_DIR)).filter((f) => f.endsWith(".sql") && f < "0107")) await copyFile(join(MIGRATIONS_DIR, f), join(dir, f));
  await migrate(sql, dir);
  await seed();
  await migrate(sql);
});

afterEach(async () => {
  await db.close();
});

describe("migration 0107: what the lists read, kept beside the row", () => {
  it("fills every row already there with what the expressions gave, odd JSON too", async () => {
    expect(await wrong()).toEqual([]);
    const rows = await sql.query<{ id: string }>(`SELECT id, question_kind AS kind, question_language AS language, question_languages AS languages, title_en, title_hinglish FROM practice_problems`);
    const of = (id: string) => rows.find((r) => r.id === id);
    expect(of("code")).toEqual({ id: "code", kind: "code", language: "cpp", languages: ["cpp", "java"], title_en: null, title_hinglish: "Do number ka jod" });
    expect(of("sql")).toMatchObject({ kind: "code", language: "sql", languages: null, title_hinglish: null });
    // An empty title stays an empty title, not a missing one.
    expect(of("mcq")).toMatchObject({ kind: "mcq", title_hinglish: "" });
    expect(of("hinglish-own")).toMatchObject({ kind: "numeric", languages: null, title_en: "Percent up", title_hinglish: null });
    expect(of("odd-titles")).toMatchObject({ kind: "7", language: null, languages: "cpp", title_hinglish: "42" });
    expect(of("not-an-object")).toMatchObject({ kind: null, language: null, languages: null, title_hinglish: null });
    expect(await sql.query(`SELECT id, title_en, title_hinglish FROM prep_lessons ORDER BY id`)).toEqual([
      { id: "l-1", title_en: null, title_hinglish: "Array kya hai" },
      { id: "l-2", title_en: null, title_hinglish: null },
    ]);
  });

  it("keeps them with the row on every write, and lets nobody write one", async () => {
    await sql.exec(`
      UPDATE practice_problems SET question = '{"kind": "mcq", "languages": ["py"]}', title = 'Renamed' WHERE id = 'code';
      UPDATE practice_problems SET translations = '{"hi-Latn": {"title": "Naya naam"}}' WHERE id = 'sql';
      UPDATE prep_lessons SET translations = '{"hi-Latn": {"title": "Graph kya hai", "body": "x"}}' WHERE id = 'l-2';
      INSERT INTO practice_problems (org_id, id, slug, title, question, difficulty) VALUES ('org-a', 'new', 'new', 'New one', '{"kind": "code", "language": "java"}', 'hard');`);
    expect(await wrong()).toEqual([]);
    expect(await sql.query(`SELECT id, question_kind AS kind, title_hinglish FROM practice_problems WHERE id IN ('code', 'sql', 'new') ORDER BY id`)).toEqual([
      { id: "code", kind: "mcq", title_hinglish: "Do number ka jod" },
      { id: "new", kind: "code", title_hinglish: null },
      { id: "sql", kind: "code", title_hinglish: "Naya naam" },
    ]);
    await expect(sql.query(`UPDATE practice_problems SET question_kind = 'code' WHERE id = 'mcq'`)).rejects.toThrow();
    await expect(sql.query(`INSERT INTO prep_lessons (org_id, id, slug, title, title_en) VALUES ('org-a', 'l-3', 'l-3', 'L', 'X')`)).rejects.toThrow();
  });

  it("drops the title indexes no query used, and leaves the rows under the same row-level security", async () => {
    expect(await sql.query(`SELECT indexname FROM pg_indexes WHERE indexname IN ('practice_problems_search_idx', 'prep_lessons_search_idx')`)).toEqual([]);
    await sql.exec(`UPDATE practice_problems SET published = false WHERE id = 'code'`);
    await db.exec("SET ROLE parikshaa_app");
    const seen = (org: string) =>
      sql.transaction(async (tx) => (await tx.query<{ id: string }>(`SELECT id FROM practice_problems WHERE question_kind = 'code' ORDER BY id`)).map((r) => r.id), {
        "parikshaa.org_id": org,
        "parikshaa.actor": "learner",
        "parikshaa.attempt_id": "",
        "parikshaa.learner_id": "",
      });
    expect(await seen("org-a")).toEqual(["sql"]);
    expect(await seen("org-b")).toEqual([]);
  });
});
