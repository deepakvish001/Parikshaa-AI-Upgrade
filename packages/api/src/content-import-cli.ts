import { writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { CONTENT_RUNNER_TIMEOUT_MS, HttpCodeRunner, withWebRunner } from "@parikshaa/runner";
import { connect, ContentStore, LedgerStore, PracticeStore, PrepStore, seesTakenDown } from "@parikshaa/store";
import { formatReport, type ImportArgs, IMPORT_USAGE, importCommit, importExitCode, importRunner, type ImportRunner, ImportSetupError, importSetup, importStages, parseImportArgs } from "./content-import.js";
import { formatReproject, reprojectLive } from "./content-reproject.js";
import { formatMove, moveInlineTests } from "./content-tests-move.js";
import { ContentUploads } from "./content-uploads.js";
import { testsStorageFromEnv } from "./storage.js";
import { TestSets } from "./test-sets.js";

/**
 * Import the repository's content into a practice site (launch preview;
 * docs/STAGING.md, "Content import"): each stage folder through the console's
 * own intake, then, with --publish, everything that passed goes live. See
 * content-import.ts, which holds the parsing, the site check and the audit
 * entries this wires to the database and the runner.
 *
 *   DATABASE_URL=… RUNNER_URL=… RUNNER_TOKEN=… node packages/api/dist/content-import-cli.js \
 *     --org parikshaa --site demo [--publish] [--gates full|produce] [--json report.json] <stage folder>...
 *
 *   --org, --site  the organisation and its practice site (both must exist; the site must be the organisation's)
 *   --publish      publish every item that passed (and drafts an earlier run kept); without it, check and keep drafts only
 *   --gates        full (default): every runner gate. produce: only the tests and expected outputs (generators and the
 *                  Python reference), for repository content its lane validated already; recorded on the upload, in
 *                  each item's report and in the audit log
 *   --json FILE    also write the report as JSON
 *
 * Test sets over 64 KiB go to storage (test-sets.ts): SUPABASE_URL and SUPABASE_SECRET_KEY, the bucket LEARN_TESTS_BUCKET
 * ("learn-tests" unless set), as the API has them. With NODE_ENV=production (the API's image, so every import on the
 * machine) and no storage, the import stops before it starts: every item with such a set would fail at gate storage only
 * after its gates, hours in. With storage, the import first moves to it what earlier runs kept inline
 * (content-tests-move.ts): a re-import alone would skip those items, unchanged. The API that serves the site must read
 * stored tests (an older one answers such a problem "no tests"), and a lesson draft whose hands-on tests are a stored
 * set's reference (plan 142o: an older one fails publishing it): scripts/content-import-vm.sh checks both first.
 * Then it writes the live rows' text again as publishing writes it now (content-reproject.ts, plan 142p), where a row
 * still holds what a publish wrote (one edited on the site is left and named; never --force here): a re-import skips an
 * unchanged version, and the language rule compares a lesson's new version with the live body, which an earlier server
 * wrote (each dry run a table): the stages below then compare like with like.
 * Publishing checks each stored set is in storage as its reference says (one fetch each; no cache here).
 * IMPORT_COMMIT (optional) names the commit the folders come from, in the upload's author and the audit entries.
 * The runner and how many items at once are the API's content lane's settings (CONTENT_RUNNER_URL, else RUNNER_URL;
 * CONTENT_GATE_CONCURRENCY), unless IMPORT_CONCURRENCY (optional) sets this run's own: see importRunner. The console's intake caps do not hold the import (INTAKE_LIMITS in
 * content-uploads.ts): it takes one stage at a time, and stops at a stage the runner did not finish.
 * Exit code 0 when nothing failed, 1 when an item failed, a stage could not be read or publishing refused an item,
 * 2 on a usage or setup error.
 */
function fail(message: string): never {
  process.stderr.write(`${message}\n`);
  process.exit(2);
}

let parsed: ImportArgs | "help";
let commit: string;
try {
  parsed = parseImportArgs(process.argv.slice(2));
  commit = importCommit(process.env["IMPORT_COMMIT"]);
} catch (error) {
  if (error instanceof ImportSetupError) fail(error.message);
  throw error;
}
if (parsed === "help") {
  process.stdout.write(IMPORT_USAGE);
  process.exit(0);
}
const options = parsed;
const database = process.env["DATABASE_URL"] ?? "";
if (database === "") fail(IMPORT_USAGE);
let gateRunner: ImportRunner;
try {
  gateRunner = importRunner(process.env);
} catch (error) {
  if (error instanceof ImportSetupError) fail(error.message);
  throw error;
}

let testBlobs: ReturnType<typeof testsStorageFromEnv>;
try {
  testBlobs = testsStorageFromEnv(process.env);
} catch (error) {
  fail((error as Error).message);
}
const requireStorage = process.env["NODE_ENV"] === "production";
if (requireStorage && testBlobs === null) {
  fail(
    "Not imported: no test storage (SUPABASE_URL, SUPABASE_SECRET_KEY) and NODE_ENV=production. Every item whose tests are over 64 KiB (S2 on) would fail at gate storage, after its gates. Set them in the settings file (docs/STAGING.md, 1.2.4), then import again.",
  );
}

/** Items looked at and published at once: a words-only one needs no runner, so it waits on the database alone. The runner still gets `inFlight` at a time. */
const LANES = 6;
// It writes content, what was taken down too (0168): that stays down.
const db = connect(database, { max: LANES + 1 });
const sql = seesTakenDown(db);
try {
  const practice = new PracticeStore(sql);
  const { actor, audit } = await importSetup({ practice, ledger: new LedgerStore(sql), org: options.org, site: options.site, commit });
  if (testBlobs !== null) await testBlobs.ensureBucket();
  // No cache: the import never judges, and publishing reads each set once, to check it is there.
  const tests = new TestSets({ blobs: testBlobs, requireStorage, cacheBytes: 0 });
  const content = new ContentStore(sql);
  if (tests.stored) {
    // What earlier runs kept inline, out of the database first: drafts the stages below would skip as unchanged.
    const moved = await moveInlineTests({ content, practice, tests, orgId: actor.orgId, dryRun: false, log: (line) => process.stderr.write(`${line}\n`) });
    process.stderr.write(`${formatMove(actor.orgId, moved)}\n`);
  } else process.stderr.write("No test storage (SUPABASE_URL, SUPABASE_SECRET_KEY), outside production: test sets over 64 KiB stay in the database\n");
  const prep = new PrepStore(sql);
  // The live rows' text as this code publishes it, before the stages' language rule reads a lesson's live body.
  const reprojected = await reprojectLive({ content, practice, prep, orgId: actor.orgId, dryRun: false, log: (line) => process.stderr.write(`${line}\n`) });
  process.stderr.write(`${formatReproject(actor.orgId, reprojected)}\n`);
  const runner = withWebRunner(new HttpCodeRunner(gateRunner.url, gateRunner.token, { timeoutMs: CONTENT_RUNNER_TIMEOUT_MS }), process.env);
  process.stderr.write(`Runner gates on ${gateRunner.own ? "content's own runner (CONTENT_RUNNER_URL)" : "the learners' runner (RUNNER_URL)"}, ${gateRunner.inFlight} items at once\n`);
  const uploads = new ContentUploads({
    store: content,
    practice,
    prep,
    run: (request) => runner.run(request),
    tests,
    inFlight: gateRunner.inFlight,
    lanes: LANES,
    onError: (error) => process.stderr.write(`the import's worker stopped: ${(error as Error).message}\n`),
    log: (line) => process.stderr.write(`the import's worker: ${line}\n`),
  });
  const report = await importStages({
    uploads,
    actor,
    folders: options.folders.map((f) => resolve(f)),
    publish: options.publish,
    gates: options.gates,
    log: (line) => process.stderr.write(`${line}\n`),
    audit,
  });
  process.stdout.write(`${formatReport(report)}\n`);
  if (options.json !== null) writeFileSync(options.json, `${JSON.stringify(report, null, 2)}\n`);
  process.exitCode = importExitCode(report);
} catch (error) {
  if (!(error instanceof ImportSetupError)) throw error;
  process.stderr.write(`${error.message}\n`);
  process.exitCode = 2;
} finally {
  await db.end();
}
