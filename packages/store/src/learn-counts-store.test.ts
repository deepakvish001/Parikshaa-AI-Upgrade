import { PGlite } from "@electric-sql/pglite";
import type { OrgId } from "@parikshaa/core";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { LearnCountsStore } from "./learn-counts-store.js";
import { migrate } from "./migrate.js";
import { pgliteExecutor, type SqlExecutor } from "./sql.js";

/** The dashboard's raw counts (TP1 lane L5a): what is solved, and each topic's problems and recent solvers. */

let db: PGlite;
let sql: SqlExecutor;
const A = "org-a" as OrgId;
const B = "org-b" as OrgId;

beforeEach(async () => {
  db = new PGlite();
  sql = pgliteExecutor(db);
  await migrate(sql);
  await sql.exec(`
    INSERT INTO organisations (id, name) VALUES ('org-a', 'A'), ('org-b', 'B');
    INSERT INTO learners (org_id, id, email, name, password_hash) VALUES
      ('org-a', 'l-1', 'one@example.com', 'One', 'x'), ('org-a', 'l-2', 'two@example.com', 'Two', 'x'), ('org-b', 'l-9', 'nine@example.com', 'Nine', 'x');
    INSERT INTO practice_problems (org_id, id, slug, title, question, difficulty, tags, published) VALUES
      ('org-a', 'p-1', 'two-sum', 'Two sum', '{"kind": "code"}', 'easy', '{Arrays,"Hash Map"}', true),
      ('org-a', 'p-2', 'max-sub', 'Max sub', '{"kind": "mcq"}', 'medium', '{arrays,DP,dp}', true),
      ('org-a', 'p-3', 'lis', 'LIS', '{"kind": "code"}', 'hard', '{dp}', true),
      ('org-a', 'p-4', 'draft', 'Draft', '{"kind": "code"}', 'easy', '{graphs}', false),
      ('org-a', 'p-6', 'quiz', 'Quiz', '{"kind": "mcq"}', 'easy', '{}', true),
      ('org-a', 'p-7', 'number', 'Number', '{"kind": "numeric"}', 'easy', '{dp}', true),
      ('org-a', 'p-5', 'blank', 'Blank', '{"kind": "mcq"}', 'easy', '{"  ", "--"}', true),
      ('org-b', 'p-1', 'two-sum', 'Two sum', '{"kind": "mcq"}', 'easy', '{trees}', true);
    INSERT INTO practice_submissions (org_id, id, learner_id, problem_id, answer, status, created_at) VALUES
      ('org-a', 's-1', 'l-1', 'p-3', '1', 'passed', '2026-12-10T00:00:00Z'),
      ('org-a', 's-2', 'l-1', 'p-3', '1', 'passed', '2026-12-11T00:00:00Z'),
      ('org-a', 's-3', 'l-2', 'p-3', '1', 'passed', '2026-12-12T00:00:00Z'),
      ('org-a', 's-4', 'l-2', 'p-2', '1', 'wrong_answer', '2026-12-12T00:00:00Z'),
      ('org-a', 's-5', 'l-2', 'p-1', '1', 'passed', '2026-10-01T00:00:00Z'),
      ('org-a', 's-6', 'l-1', 'p-4', '1', 'passed', '2026-12-12T00:00:00Z'),
      ('org-a', 's-7', 'l-1', 'p-6', '1', 'passed', '2026-12-12T00:00:00Z'),
      ('org-b', 's-9', 'l-9', 'p-1', '1', 'passed', '2026-12-12T00:00:00Z');
  `);
  await db.exec("SET ROLE parikshaa_app");
});

afterEach(async () => {
  await db.close();
});

describe("LearnCountsStore", () => {
  it("counts each learner's code problem once, an unpublished one too (they solved it); an MCQ is a quiz, never a problem", async () => {
    const counts = await new LearnCountsStore(sql).counts(A);
    // Published code problems p-1 and p-3 (the MCQs p-2, p-5 and p-6 are not problems); solved: four code pairs, not the MCQ p-6.
    expect(counts).toMatchObject({ learners: 2, problemsSolved: 4, problems: 2 });
  });

  it("lists every published code problem's tag (a quiz-only site's questions) as a slug, once a problem, with distinct solvers in the window, most practised first", async () => {
    const topics = await new LearnCountsStore(sql).topicCounts(A, new Date("2026-11-16T00:00:00Z"));
    expect(topics).toEqual([
      // Not the MCQ p-2 nor the numeric p-7, though tagged dp and arrays: the list these open has code problems.
      { tag: "dp", problems: 1, solvedSince: 2 },
      { tag: "arrays", problems: 1, solvedSince: 0 },
      { tag: "hash-map", problems: 1, solvedSince: 0 },
    ]);
    // An older window counts the October pass too; another organisation sees only its own.
    const all = await new LearnCountsStore(sql).topicCounts(A, new Date("2026-01-01T00:00:00Z"));
    expect(all.find((t) => t.tag === "arrays")).toEqual({ tag: "arrays", problems: 1, solvedSince: 1 });
    expect(await new LearnCountsStore(sql).topicCounts(B, new Date("2026-11-16T00:00:00Z"))).toEqual([{ tag: "trees", problems: 1, solvedSince: 1 }]);
  });

  it("counts a track's problems module by module, and finds its first of each level: no draft, no other track, no other organisation", async () => {
    await db.exec("RESET ROLE");
    await sql.exec(`
      INSERT INTO practice_problems (org_id, id, slug, title, question, difficulty, tags, published) VALUES
        ('org-a', 'd-1', 'lld-choose', 'Choose one', '{"kind": "mcq"}', 'easy', '{}', true),
        ('org-a', 'd-2', 'lld-tank', 'Water tank', '{"kind": "code"}', 'easy', '{}', true),
        ('org-a', 'd-3', 'lld-train', 'Train seats', '{"kind": "code"}', 'hard', '{}', true),
        ('org-a', 'd-4', 'lld-draft', 'Draft', '{"kind": "code"}', 'medium', '{}', false);
      INSERT INTO prep_tracks (org_id, id, slug, title, published) VALUES ('org-a', 't-l', 'lld-d0', 'OOP', true), ('org-a', 't-s', 'sql', 'SQL', true), ('org-a', 't-off', 'hld-h0', 'Off', false);
      INSERT INTO prep_modules (org_id, id, track_id, title, position) VALUES ('org-a', 'm-2', 't-l', 'Second', 1), ('org-a', 'm-1', 't-l', 'First', 0), ('org-a', 'm-s', 't-s', 'Select', 0), ('org-a', 'm-off', 't-off', 'Off', 0);
      INSERT INTO prep_items (org_id, id, module_id, position, problem_id) VALUES
        ('org-a', 'i-1', 'm-1', 0, 'd-1'), ('org-a', 'i-2', 'm-1', 1, 'd-2'), ('org-a', 'i-4', 'm-1', 2, 'd-4'), ('org-a', 'i-3', 'm-2', 0, 'd-3'),
        ('org-a', 'i-5', 'm-s', 0, 'p-3'), ('org-a', 'i-6', 'm-s', 1, 'p-2'), ('org-a', 'i-7', 'm-off', 0, 'p-1');
    `);
    await db.exec("SET ROLE parikshaa_app");
    const counts = new LearnCountsStore(sql);
    const { modules, samples } = await counts.trackProblems(A, ["lld-d0", "sql", "hld-h0", "nowhere"]);
    expect(modules).toEqual([
      // The family's choice question counts, as on its page; the other track's (p-2) does not.
      { track: "lld-d0", title: "First", problems: 2 },
      { track: "lld-d0", title: "Second", problems: 1 },
      { track: "sql", title: "Select", problems: 1 },
    ]);
    // One to write comes before one to choose.
    expect(samples.map((s) => [s.track, s.difficulty, s.slug])).toEqual([["lld-d0", "easy", "lld-tank"], ["lld-d0", "hard", "lld-train"], ["sql", "hard", "lis"]]);
    expect(await counts.trackProblems(B, ["lld-d0", "sql"])).toEqual({ modules: [], samples: [] });
    expect(await counts.trackProblems(A, [])).toEqual({ modules: [], samples: [] });
  });
});
