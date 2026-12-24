import { copyFile, mkdtemp, readdir } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { PGlite } from "@electric-sql/pglite";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { MIGRATIONS_DIR, migrate } from "./migrate.js";
import { pgliteExecutor, type SqlExecutor, type TransactionSettings } from "./sql.js";

/**
 * Migration 0100: a problem's level and extras on its live row, learners' likes, listed peer solutions, a company's
 * region, title search. TUF-PARITY-PLAN §4 TP1, docs/learn/launch/tp1/map-problem.md §1.3.
 */

let db: PGlite;
let sql: SqlExecutor;

const scope = (org: string, actor: string, learner = ""): TransactionSettings => ({ "parikshaa.org_id": org, "parikshaa.actor": actor, "parikshaa.attempt_id": "", "parikshaa.learner_id": learner });
const staff = (org = "org-a") => scope(org, "staff");
const run = (q: string, s: TransactionSettings = staff(), params: unknown[] = []) => sql.transaction((tx) => tx.query(q, params), s);
const rows = <T>(q: string, s: TransactionSettings = staff()) => sql.transaction((tx) => tx.query<T>(q), s);

beforeEach(async () => {
  db = new PGlite();
  sql = pgliteExecutor(db);
  await migrate(sql);
  await sql.exec(`
    INSERT INTO organisations (id, name) VALUES ('org-a', 'A'), ('org-b', 'B');
    INSERT INTO learners (org_id, id, email, name, password_hash) VALUES ('org-a', 'l-1', 'one@example.com', 'One', 'x'), ('org-a', 'l-2', 'two@example.com', 'Two', 'x');
    INSERT INTO practice_problems (org_id, id, slug, title, question, difficulty, translations) VALUES
      ('org-a', 'p-1', 'two-sum', 'Two sum', '{"kind": "mcq"}', 'easy', '{"hi-Latn": {"title": "Do number ka jod"}}'),
      ('org-a', 'p-2', 'reverse-list', 'Reverse a list', '{"kind": "mcq"}', 'medium', '{}');
    INSERT INTO prep_lessons (org_id, id, slug, title) VALUES ('org-a', 'l-1', 'arrays', 'Arrays');
    INSERT INTO prep_companies (org_id, id, slug, name) VALUES ('org-a', 'c-1', 'acme', 'Acme');
  `);
  await db.exec("SET ROLE parikshaa_app");
});

afterEach(async () => {
  await db.close();
});

describe("migration 0100: problem extras", () => {
  it("gives every problem no level and no extras, and keeps a level L0-L4 and an object of extras", async () => {
    expect(await rows(`SELECT id, level, extras FROM practice_problems ORDER BY id`)).toEqual([
      { id: "p-1", level: null, extras: {} },
      { id: "p-2", level: null, extras: {} },
    ]);
    await run(`UPDATE practice_problems SET level = 'L2', extras = '{"hints": ["Use a map"], "doubts": []}' WHERE id = 'p-1'`);
    await expect(run(`UPDATE practice_problems SET level = 'L5' WHERE id = 'p-1'`)).rejects.toThrow();
    await expect(run(`UPDATE practice_problems SET extras = '[]' WHERE id = 'p-1'`)).rejects.toThrow();
    await expect(run(`UPDATE practice_problems SET extras = 'null' WHERE id = 'p-1'`)).rejects.toThrow();
    await expect(run(`UPDATE practice_problems SET extras = jsonb_build_object('facts', jsonb_build_array(repeat('x', 200001))) WHERE id = 'p-1'`)).rejects.toThrow();
  });

  it("finds problems and lessons by title in English or Hinglish through the search indexes", async () => {
    const found = await rows<{ id: string }>(`SELECT id FROM practice_problems
      WHERE to_tsvector('simple'::regconfig, title || ' ' || coalesce(translations -> 'hi-Latn' ->> 'title', '')) @@ websearch_to_tsquery('simple', 'jod') ORDER BY id`);
    expect(found).toEqual([{ id: "p-1" }]);
    // The indexes are on a database at this migration; 0107 (migrate-0107.test.ts) keeps the words in a column instead and drops them.
    const at = new PGlite();
    const dir = await mkdtemp(join(tmpdir(), "parikshaa-0100-"));
    for (const f of (await readdir(MIGRATIONS_DIR)).filter((f) => f.endsWith(".sql") && f < "0101")) await copyFile(join(MIGRATIONS_DIR, f), join(dir, f));
    await migrate(pgliteExecutor(at), dir);
    const indexes = (await at.query<{ indexname: string }>(`SELECT indexname FROM pg_indexes WHERE indexname IN ('practice_problems_search_idx', 'prep_lessons_search_idx') ORDER BY 1`)).rows;
    expect(indexes.map((i) => i.indexname)).toEqual(["practice_problems_search_idx", "prep_lessons_search_idx"]);
    await at.close();
  });

  it("gives a company a region, global unless it is India", async () => {
    expect(await rows(`SELECT region FROM prep_companies`)).toEqual([{ region: "global" }]);
    await run(`UPDATE prep_companies SET region = 'india'`);
    await expect(run(`UPDATE prep_companies SET region = 'usa'`)).rejects.toThrow();
  });
});

describe("migration 0100: a learner's likes", () => {
  const as = (id: string) => scope("org-a", "learner", id);

  it("keeps one like or dislike per learner and problem or lesson, written and read by that learner alone", async () => {
    await run(`INSERT INTO learn_reactions (org_id, learner_id, kind, ref_id, value) VALUES ('org-a', 'l-1', 'problem', 'p-1', 1)`, as("l-1"));
    await run(`INSERT INTO learn_reactions (org_id, learner_id, kind, ref_id, value) VALUES ('org-a', 'l-1', 'lesson', 'l-1', -1)`, as("l-1"));
    await run(`INSERT INTO learn_reactions (org_id, learner_id, kind, ref_id, value) VALUES ('org-a', 'l-2', 'problem', 'p-1', 1)`, as("l-2"));
    // Not for someone else, not twice, not a value or kind that is not one.
    await expect(run(`INSERT INTO learn_reactions (org_id, learner_id, kind, ref_id, value) VALUES ('org-a', 'l-2', 'problem', 'p-2', 1)`, as("l-1"))).rejects.toThrow();
    await expect(run(`INSERT INTO learn_reactions (org_id, learner_id, kind, ref_id, value) VALUES ('org-a', 'l-1', 'problem', 'p-1', -1)`, as("l-1"))).rejects.toThrow();
    await expect(run(`INSERT INTO learn_reactions (org_id, learner_id, kind, ref_id, value) VALUES ('org-a', 'l-1', 'problem', 'p-2', 2)`, as("l-1"))).rejects.toThrow();
    await expect(run(`INSERT INTO learn_reactions (org_id, learner_id, kind, ref_id, value) VALUES ('org-a', 'l-1', 'contest', 'p-2', 1)`, as("l-1"))).rejects.toThrow();
    // A learner changes or takes back their own.
    await run(`UPDATE learn_reactions SET value = -1 WHERE kind = 'problem' AND ref_id = 'p-1'`, as("l-1"));
    expect(await rows(`SELECT learner_id, value FROM learn_reactions WHERE kind = 'problem' ORDER BY learner_id`, as("l-1"))).toEqual([{ learner_id: "l-1", value: -1 }]);
    await run(`DELETE FROM learn_reactions`, as("l-2"));
    // Staff count everyone's; another organisation sees none.
    expect(await rows(`SELECT count(*)::int AS n FROM learn_reactions`)).toEqual([{ n: 2 }]);
    expect(await rows(`SELECT count(*)::int AS n FROM learn_reactions`, staff("org-b"))).toEqual([{ n: 0 }]);
    expect(await rows(`SELECT count(*)::int AS n FROM learn_reactions`, scope("org-a", "learner"))).toEqual([{ n: 0 }]);
  });
});

describe("migration 0100: peer solutions", () => {
  const share = (id: string, extra: string, values: string) =>
    run(`INSERT INTO prep_code_shares (org_id, id, learner_id, problem_id, language, source${extra}) VALUES ('org-a', '${id}', 'l-1', 'p-1', 'cpp', 'int main(){}'${values})`);

  it("keeps a share unlisted, lists one only with its submission, hides one with who hid it", async () => {
    await share("share-0000001", "", "");
    expect(await rows(`SELECT listed, submission_id, hidden_at FROM prep_code_shares`)).toEqual([{ listed: false, submission_id: null, hidden_at: null }]);
    await share("share-0000002", ", listed, submission_id", ", true, 'sub-1'");
    await expect(share("share-0000003", ", listed", ", true")).rejects.toThrow();
    await run(`UPDATE prep_code_shares SET hidden_at = now(), hidden_by = 'staff-1' WHERE id = 'share-0000002'`);
    await expect(run(`UPDATE prep_code_shares SET hidden_at = now() WHERE id = 'share-0000001'`)).rejects.toThrow();
    const listed = await rows<{ n: number }>(`SELECT count(*)::int AS n FROM prep_code_shares WHERE listed AND hidden_at IS NULL`);
    expect(listed).toEqual([{ n: 0 }]);
  });
});

describe("migration 0100 on a database at 0099", () => {
  it("applies over problems, shares and companies that are already there", async () => {
    const other = new PGlite();
    const s = pgliteExecutor(other);
    const all = (await readdir(MIGRATIONS_DIR)).filter((f) => f.endsWith(".sql")).sort();
    const dir = await mkdtemp(join(tmpdir(), "parikshaa-0100-"));
    for (const f of all.filter((f) => f < "0100")) await copyFile(join(MIGRATIONS_DIR, f), join(dir, f));
    await migrate(s, dir);
    await s.exec(`
      INSERT INTO organisations (id, name) VALUES ('org-a', 'A');
      INSERT INTO learners (org_id, id, email, name, password_hash) VALUES ('org-a', 'l-1', 'one@example.com', 'One', 'x');
      INSERT INTO practice_problems (org_id, id, slug, title, question, difficulty) VALUES ('org-a', 'p-1', 'two-sum', 'Two sum', '{"kind": "mcq"}', 'easy');
      INSERT INTO prep_code_shares (org_id, id, learner_id, problem_id, language, source) VALUES ('org-a', 'share-0000001', 'l-1', 'p-1', 'cpp', 'x');
      INSERT INTO prep_companies (org_id, id, slug, name) VALUES ('org-a', 'c-1', 'acme', 'Acme');
    `);
    await migrate(s);
    expect(await s.query(`SELECT level, extras FROM practice_problems`)).toEqual([{ level: null, extras: {} }]);
    expect(await s.query(`SELECT listed, hidden_at FROM prep_code_shares`)).toEqual([{ listed: false, hidden_at: null }]);
    expect(await s.query(`SELECT region FROM prep_companies`)).toEqual([{ region: "global" }]);
    await other.close();
  });
});
