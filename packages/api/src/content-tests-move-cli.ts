import { orgId as toOrgId } from "@parikshaa/core";
import { connect, ContentStore, IdentityStore, PracticeStore, seesTakenDown } from "@parikshaa/store";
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
 *
 * Run --move only once every API serving the database has this code, and never
 * roll an API back past it afterwards. The move writes what an older server
 * cannot read: tests in storage (an API from before PR #130 answers those
 * problems "no tests"), and lessons whose item holds a hands-on task's stored
 * set in place of its tests (plan 142o: an API from before throws on such a
 * draft when staff publish it, and the publish stops part-way). The content
 * import, which runs this move first, checks the running API for both
 * (scripts/content-import-vm.sh); by hand, deploy first.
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

// It writes content, what was taken down too (0168): that stays down.
const db = connect(url, { max: 2 });
const sql = seesTakenDown(db);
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
    // A lesson's item is more than its hands-on tests: formatMove gives its size apart, not in this sum.
    freed += report.content.storedBytes + report.practice.storedBytes;
    if (report.content.rows + report.handsOn.rows + report.practice.rows + report.bare > 0) process.stdout.write(`${formatMove(org, report)}\n`);
  }
  process.stdout.write(`${move ? "Freed" : "A move would free"} about ${(freed / 1024 / 1024).toFixed(1)} MB inside the tables, across ${orgs.length} organisations${move ? "" : " (a dry run: nothing changed; run with --move)"}\n`);
} catch (error) {
  process.stderr.write(`${error instanceof Error ? error.message : String(error)}\n`);
  process.exitCode = 1;
} finally {
  await db.end();
}
