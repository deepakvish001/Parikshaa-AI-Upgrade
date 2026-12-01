import { copyFile, mkdtemp, readdir } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { PGlite } from "@electric-sql/pglite";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { MIGRATIONS_DIR, migrate } from "./migrate.js";
import { pgliteExecutor, type SqlExecutor } from "./sql.js";

/** Migration 0076: the two Learn-content roles, who added an account, and the activity index (P06). */

let db: PGlite;
let sql: SqlExecutor;

beforeEach(async () => {
  db = new PGlite();
  sql = pgliteExecutor(db);
});

afterEach(async () => {
  await db.close();
});

const staffRow = (id: string, role: string) =>
  sql.exec(`INSERT INTO staff_users (id, org_id, email, name, role, password_hash) VALUES ('${id}', 'org-a', '${id}@a.test', '${id}', '${role}', 'h')`);
const keyRow = (id: string, role: string) =>
  sql.exec(`INSERT INTO api_keys (id, org_id, name, key_hash, role) VALUES ('${id}', 'org-a', '${id}', 'hash-${id}', '${role}')`);

describe("migration 0076_content_roles", () => {
  it("lets a person be a content editor or reviewer, and a key only a content editor", async () => {
    await migrate(sql);
    await sql.exec(`INSERT INTO organisations (id, name) VALUES ('org-a', 'A')`);

    await staffRow("u-editor", "content_editor");
    await staffRow("u-reviewer", "content_reviewer");
    await staffRow("u-recruiter", "recruiter");
    await expect(staffRow("u-bad", "publisher")).rejects.toThrow(/staff_users_role_check/);

    await keyRow("k-editor", "content_editor");
    await keyRow("k-author", "author");
    // Reviewing and publishing are a person's decisions (D31).
    await expect(keyRow("k-reviewer", "content_reviewer")).rejects.toThrow(/api_keys_role_check/);
    await expect(keyRow("k-owner", "owner")).rejects.toThrow(/api_keys_role_check/);
  });

  it("keeps who added an account, empty for the accounts already there", async () => {
    // Staging and production took the launch preview's 0088 before this
    // migration merged: 0076 then runs last, on a schema that already has every
    // later file, and needs nothing of them (PLAN §3).
    const all = (await readdir(MIGRATIONS_DIR)).filter((f) => f.endsWith(".sql")).sort();
    const dir = await mkdtemp(join(tmpdir(), "parikshaa-0076-"));
    const later = all.filter((f) => f > "0076_content_roles.sql");
    expect(later).toContain("0088_content_import.sql");
    for (const f of all.filter((f) => f !== "0076_content_roles.sql")) await copyFile(join(MIGRATIONS_DIR, f), join(dir, f));
    await migrate(sql, dir);
    await sql.exec(`INSERT INTO organisations (id, name) VALUES ('org-a', 'A')`);
    await staffRow("u-old", "owner");
    await keyRow("k-old", "recruiter");

    await copyFile(join(MIGRATIONS_DIR, "0076_content_roles.sql"), join(dir, "0076_content_roles.sql"));
    const { applied } = await migrate(sql, dir);
    expect(applied).toEqual(["0076_content_roles.sql"]);
    await keyRow("k-new", "content_editor");
    await sql.exec(
      `INSERT INTO staff_users (id, org_id, email, name, role, password_hash, created_by_id) VALUES ('u-new', 'org-a', 'n@a.test', 'N', 'content_reviewer', 'h', 'u-old')`,
    );
    const rows = await sql.query<{ id: string; created_by_id: string | null }>(`SELECT id, created_by_id FROM staff_users ORDER BY id`);
    expect(rows).toEqual([
      { id: "u-new", created_by_id: "u-old" },
      { id: "u-old", created_by_id: null },
    ]);
  });

  it("indexes the audit log by target, newest first, for an item's activity", async () => {
    await migrate(sql);
    const [index] = await sql.query<{ indexdef: string }>(`SELECT indexdef FROM pg_indexes WHERE tablename = 'audit_log' AND indexname = 'audit_log_target_idx'`);
    expect(index?.indexdef).toMatch(/\(org_id, target, at DESC\)/);
  });

  it("finds the index already there when operations built it beforehand (VF35)", async () => {
    const all = (await readdir(MIGRATIONS_DIR)).filter((f) => f.endsWith(".sql")).sort();
    const dir = await mkdtemp(join(tmpdir(), "parikshaa-0076-ops-"));
    for (const f of all.filter((f) => f < "0076")) await copyFile(join(MIGRATIONS_DIR, f), join(dir, f));
    await migrate(sql, dir);
    // The operations step: built outside a transaction, without blocking writes.
    await sql.exec(`CREATE INDEX CONCURRENTLY IF NOT EXISTS audit_log_target_idx ON audit_log (org_id, target, at DESC)`);
    for (const f of all.filter((f) => f >= "0076")) await copyFile(join(MIGRATIONS_DIR, f), join(dir, f));
    const { applied } = await migrate(sql, dir);
    expect(applied[0]).toBe("0076_content_roles.sql");
    const indexes = await sql.query<{ indisvalid: boolean }>(
      `SELECT i.indisvalid FROM pg_index i JOIN pg_class c ON c.oid = i.indexrelid WHERE i.indrelid = 'audit_log'::regclass AND c.relname = 'audit_log_target_idx'`,
    );
    expect(indexes).toEqual([{ indisvalid: true }]);
  });

  it("refuses an index a stopped concurrent build left invalid, and applies nothing of 0076", async () => {
    const all = (await readdir(MIGRATIONS_DIR)).filter((f) => f.endsWith(".sql")).sort();
    const dir = await mkdtemp(join(tmpdir(), "parikshaa-0076-invalid-"));
    for (const f of all.filter((f) => f < "0076")) await copyFile(join(MIGRATIONS_DIR, f), join(dir, f));
    await migrate(sql, dir);
    // What a cancelled CREATE INDEX CONCURRENTLY leaves behind: the name, marked invalid.
    await sql.exec(`CREATE INDEX audit_log_target_idx ON audit_log (org_id, target, at DESC)`);
    await sql.exec(`UPDATE pg_index SET indisvalid = false WHERE indexrelid = 'audit_log_target_idx'::regclass`);
    for (const f of all.filter((f) => f >= "0076")) await copyFile(join(MIGRATIONS_DIR, f), join(dir, f));
    await expect(migrate(sql, dir)).rejects.toThrow(/audit_log_target_idx is invalid/);
    // One transaction: the roles, the column and the session flag are not there either.
    const columns = await sql.query(`SELECT column_name FROM information_schema.columns WHERE table_name IN ('staff_users', 'staff_sessions') AND column_name IN ('created_by_id', 'two_step')`);
    expect(columns).toEqual([]);

    // Rebuilt by operations as OPERATIONS.md says, the deploy goes through.
    await sql.exec(`DROP INDEX audit_log_target_idx`);
    await sql.exec(`CREATE INDEX CONCURRENTLY audit_log_target_idx ON audit_log (org_id, target, at DESC)`);
    expect((await migrate(sql, dir)).applied[0]).toBe("0076_content_roles.sql");
  });

  it("keeps whether a session was opened with both factors, false for those already open (D32)", async () => {
    const all = (await readdir(MIGRATIONS_DIR)).filter((f) => f.endsWith(".sql")).sort();
    const dir = await mkdtemp(join(tmpdir(), "parikshaa-0076-sessions-"));
    for (const f of all.filter((f) => f < "0076")) await copyFile(join(MIGRATIONS_DIR, f), join(dir, f));
    await migrate(sql, dir);
    await sql.exec(`INSERT INTO organisations (id, name) VALUES ('org-a', 'A')`);
    await staffRow("u-owner", "owner");
    await sql.exec(`INSERT INTO staff_sessions (token_hash, user_id, expires_at) VALUES ('open-before', 'u-owner', now() + interval '1 hour')`);
    for (const f of all.filter((f) => f >= "0076")) await copyFile(join(MIGRATIONS_DIR, f), join(dir, f));
    await migrate(sql, dir);
    await sql.exec(`INSERT INTO staff_sessions (token_hash, user_id, expires_at, two_step) VALUES ('with-a-code', 'u-owner', now() + interval '1 hour', true)`);
    const rows = await sql.query<{ token_hash: string; two_step: boolean }>(`SELECT token_hash, two_step FROM staff_sessions ORDER BY token_hash`);
    expect(rows).toEqual([
      { token_hash: "open-before", two_step: false },
      { token_hash: "with-a-code", two_step: true },
    ]);
  });
});
