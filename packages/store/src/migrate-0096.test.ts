import { PGlite } from "@electric-sql/pglite";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { migrate } from "./migrate.js";
import { pgliteExecutor, type SqlExecutor, type TransactionSettings } from "./sql.js";

/**
 * Migration 0096: an upload's picture files, kept from its intake until the worker phase has encoded them (plan P18;
 * F3-media.md §3.3 with F3-A8; lane 3A of docs/learn/launch/STAGING-FINISH.md). Staff only, by organisation.
 */

let db: PGlite;
let sql: SqlExecutor;

beforeEach(async () => {
  db = new PGlite();
  sql = pgliteExecutor(db);
  await migrate(sql);
  await sql.exec(`
    INSERT INTO organisations (id, name) VALUES ('org-a', 'A'), ('org-b', 'B');
    INSERT INTO content_uploads (org_id, id, bundle_id, bundle_version, title, file_name, bytes, created_by_id, created_by_name)
      VALUES ('org-a', 'u-1', 's1', 1, 'S1', 's1.zip', 10, 'staff-1', 'Asha');
  `);
  await db.exec("SET ROLE parikshaa_app");
});

afterEach(async () => {
  await db.close();
});

const scope = (org: string, actor: string): TransactionSettings => ({ "parikshaa.org_id": org, "parikshaa.actor": actor, "parikshaa.attempt_id": "", "parikshaa.learner_id": "" });
const SHA = "a".repeat(64);

describe("migration 0096: an upload's picture files", () => {
  it("keeps a file for its organisation's staff alone, by its upload and hash, at most 5 MiB", async () => {
    await sql.transaction((tx) => tx.query(`INSERT INTO content_upload_files (org_id, upload_id, source_sha256, bytes) VALUES ('org-a', 'u-1', $1, '\\x0102')`, [SHA]), scope("org-a", "staff"));
    const read = (org: string, actor: string) => sql.transaction((tx) => tx.query<{ n: number }>(`SELECT count(*)::int AS n FROM content_upload_files`), scope(org, actor));
    expect(await read("org-a", "staff")).toEqual([{ n: 1 }]);
    expect(await read("org-a", "learner")).toEqual([{ n: 0 }]);
    expect(await read("org-b", "staff")).toEqual([{ n: 0 }]);
    // Another organisation's staff cannot put a file in this one's upload; no upload, no file.
    await expect(sql.transaction((tx) => tx.query(`INSERT INTO content_upload_files (org_id, upload_id, source_sha256, bytes) VALUES ('org-a', 'u-1', $1, '\\x01')`, ["b".repeat(64)]), scope("org-b", "staff"))).rejects.toThrow();
    await expect(sql.transaction((tx) => tx.query(`INSERT INTO content_upload_files (org_id, upload_id, source_sha256, bytes) VALUES ('org-a', 'u-9', $1, '\\x01')`, ["c".repeat(64)]), scope("org-a", "staff"))).rejects.toThrow();
    // Not a hash, or no bytes.
    await expect(sql.transaction((tx) => tx.query(`INSERT INTO content_upload_files (org_id, upload_id, source_sha256, bytes) VALUES ('org-a', 'u-1', 'nope', '\\x01')`), scope("org-a", "staff"))).rejects.toThrow();
    await expect(sql.transaction((tx) => tx.query(`INSERT INTO content_upload_files (org_id, upload_id, source_sha256, bytes) VALUES ('org-a', 'u-1', $1, '\\x')`, ["d".repeat(64)]), scope("org-a", "staff"))).rejects.toThrow();
    // The worker deletes them once the upload is checked.
    await sql.transaction((tx) => tx.query(`DELETE FROM content_upload_files WHERE upload_id = 'u-1'`), scope("org-a", "staff"));
    expect(await read("org-a", "staff")).toEqual([{ n: 0 }]);
  });
});
