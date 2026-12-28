import { copyFile, mkdtemp, readdir } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { PGlite } from "@electric-sql/pglite";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { MIGRATIONS_DIR, migrate, pendingMigrations } from "./migrate.js";
import { pgliteExecutor, type SqlExecutor } from "./sql.js";

/** Migration 0121 (a problem's scene, opened with its statement) over a database with live dry runs: they stay as they were. */
const FILE = "0121_scene_visuals.sql";
let db: PGlite;
let sql: SqlExecutor;
const add = (key: string, over: { lesson?: boolean; lock?: string; kind?: string; frames?: number } = {}) =>
  sql.query(
    `INSERT INTO content_visuals (org_id, id, problem_id, lesson_id, visual_key, locked_with, kind, source, alt, size, doc, hash, bytes, frames, item_slug, item_version)
     VALUES ('org-a', $1, $2, $3, $1, $4, $5, 'authored', '{"en": "What it shows"}', '{"w": 640, "h": 360}', '{}', $6, 14, $7, 'two-pointers', 1)`,
    [key, over.lesson === true ? null : "p-1", over.lesson === true ? "l-1" : null, over.lock ?? "editorial", over.kind ?? "dry-run", "a".repeat(64), over.frames ?? 5],
  );

beforeAll(async () => {
  db = new PGlite();
  sql = pgliteExecutor(db);
  const dir = await mkdtemp(join(tmpdir(), "parikshaa-0121-"));
  for (const f of (await readdir(MIGRATIONS_DIR)).filter((name) => name.endsWith(".sql") && name < "0121").sort()) await copyFile(join(MIGRATIONS_DIR, f), join(dir, f));
  await migrate(sql, dir);
  await sql.exec(`
    INSERT INTO organisations (id, name) VALUES ('org-a', 'A');
    INSERT INTO practice_problems (org_id, id, slug, title, question, difficulty, editorial) VALUES ('org-a', 'p-1', 'two-pointers', 'Two pointers', '{"kind": "code"}', 'easy', '');
    INSERT INTO prep_lessons (org_id, id, slug, title, body) VALUES ('org-a', 'l-1', 'call-stack', 'The call stack', '');
  `);
  await add("walk", { frames: 20 });
  await add("fib", { lesson: true, lock: "lesson", kind: "table", frames: 1 });
  await expect(add("early", { lock: "statement", kind: "scene" })).rejects.toThrow(/violates check constraint/);
  await copyFile(join(MIGRATIONS_DIR, FILE), join(dir, FILE));
  expect(await pendingMigrations(sql, dir)).toEqual([FILE]);
  expect((await migrate(sql, dir)).applied).toEqual([FILE]);
}, 60_000);
afterAll(() => db.close());

describe("migration 0121: a scene, opened with the statement", () => {
  it("leaves the live visuals as they were, and its lock timeout to itself", async () => {
    expect(await sql.query(`SELECT visual_key, locked_with, kind, frames FROM content_visuals ORDER BY visual_key`)).toEqual([
      { visual_key: "fib", locked_with: "lesson", kind: "table", frames: 1 },
      { visual_key: "walk", locked_with: "editorial", kind: "dry-run", frames: 20 },
    ]);
    expect((await sql.query<{ lock_timeout: string }>(`SHOW lock_timeout`))[0]!.lock_timeout).toBe("0");
  });

  it("takes a problem's scene of up to 40 frames, and nothing else with the statement", async () => {
    await add("scene", { lock: "statement", kind: "scene", frames: 40 });
    await expect(add("long", { lock: "statement", kind: "scene", frames: 41 })).rejects.toThrow(/content_visuals_frames_check/);
    await expect(add("long", { frames: 21 })).rejects.toThrow(/content_visuals_frames_check/);
    // A traced dry run is the solution: never with the statement.
    await expect(add("leak", { lock: "statement" })).rejects.toThrow(/content_visuals_statement_is_scene/);
    await expect(add("lesson", { lesson: true, lock: "statement", kind: "scene" })).rejects.toThrow(/content_visuals_lock_of_owner/);
    await expect(add("odd", { kind: "mermaid" })).rejects.toThrow(/content_visuals_kind_check/);
    await expect(add("odd", { lock: "page" })).rejects.toThrow(/content_visuals_locked_with_check/);
  });
});
