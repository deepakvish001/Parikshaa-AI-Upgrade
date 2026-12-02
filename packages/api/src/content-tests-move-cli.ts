import { orgId as toOrgId } from "@parikshaa/core";
import { connect, ContentStore, IdentityStore, PracticeStore } from "@parikshaa/store";
import { formatMove, moveInlineTests } from "./content-tests-move.js";
import { testsStorageFromEnv } from "./storage.js";
import { TestSets } from "./test-sets.js";

/**
 * Move test sets an earlier server kept in Postgres to storage (test-sets.ts,
 * content-tests-move.ts), once, after test storage is configured:
 *
 *   DATABASE_URL=… npm run tests-move -w @parikshaa/api                  # a dry run: what it would move and free
 *   DATABASE_URL=… SUPABASE_URL=… SUPABASE_SECRET_KEY=… npm run tests-move -w @parikshaa/api -- --move [--org ID]
 *
 * As the runtime role (parikshaa_app), organisation by organisation, or the
 * one --org names. A dry run reads the rows a few at a time, has Postgres
 * measure their tests and gets the sizes alone back, changes nothing, and
 * needs no storage. A run cut off can be run again: it goes on where it
 * stopped. It frees space inside the tables; `VACUUM (FULL, ANALYZE) content_items`, then
 * the same for practice_problems, gives it back to the disk (docs/STAGING.md).
 */

const USAGE = "usage: DATABASE_URL=… [SUPABASE_URL=… SUPABASE_SECRET_KEY=… LEARN_TESTS_BUCKET=…] tests-move [--move] [--org ID]\n";
const args = process.argv.slice(2);
const url = process.env["DATABASE_URL"];
const unknown = args.filter((a, i) => a !== "--move" && a !== "--org" && args[i - 1] !== "--org");
const at = args.indexOf("--org");
if (url === undefined || url === "" || unknown.length > 0 || (at >= 0 && (args[at + 1] ?? "") === "")) {
  process.stderr.write(USAGE);
  process.exit(2);
}
const move = args.includes("--move");
const only = at >= 0 ? args[at + 1]! : null;

const sql = connect(url, { max: 2 });
try {
  const blobs = move ? testsStorageFromEnv(process.env) : null;
  if (move && blobs === null) throw new Error("Set SUPABASE_URL and SUPABASE_SECRET_KEY: there is nowhere to move the tests to");
  if (blobs !== null) await blobs.ensureBucket();
  // Moving never keeps a large set inline: with no storage it stops.
  const tests = new TestSets({ blobs, requireStorage: true });
  const content = new ContentStore(sql);
  const practice = new PracticeStore(sql);
  const orgs = only === null ? await new IdentityStore(sql).organisationIds() : [toOrgId(only)];
  let freed = 0;
  for (const org of orgs) {
    const report = await moveInlineTests({ content, practice, tests, orgId: org, dryRun: !move, log: (line) => process.stderr.write(`${line}\n`) });
    freed += report.content.storedBytes + report.practice.storedBytes;
    if (report.content.rows + report.practice.rows + report.bare > 0) process.stdout.write(`${formatMove(org, report)}\n`);
  }
  process.stdout.write(`${move ? "Freed" : "A move would free"} about ${(freed / 1024 / 1024).toFixed(1)} MB inside the tables, across ${orgs.length} organisations${move ? "" : " (a dry run: nothing changed; run with --move)"}\n`);
} catch (error) {
  process.stderr.write(`${error instanceof Error ? error.message : String(error)}\n`);
  process.exitCode = 1;
} finally {
  await sql.end();
}
