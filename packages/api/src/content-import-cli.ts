import { writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { HttpCodeRunner } from "@parikshaa/runner";
import { connect, ContentStore, LedgerStore, PracticeStore, PrepStore } from "@parikshaa/store";
import { formatReport, type ImportArgs, IMPORT_USAGE, importCommit, importExitCode, ImportSetupError, importSetup, importStages, parseImportArgs } from "./content-import.js";
import { ContentUploads } from "./content-uploads.js";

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
 * IMPORT_COMMIT (optional) names the commit the folders come from, in the upload's author and the audit entries.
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
const runnerUrl = process.env["RUNNER_URL"] ?? "";
const runnerToken = process.env["RUNNER_TOKEN"] ?? "";
if (database === "") fail(IMPORT_USAGE);
if (runnerUrl === "" || runnerToken === "") fail("RUNNER_URL and RUNNER_TOKEN are needed: the content gates run on the API's own runner (run this inside the API's container)");

const sql = connect(database, { max: 2 });
try {
  const practice = new PracticeStore(sql);
  const { actor, audit } = await importSetup({ practice, ledger: new LedgerStore(sql), org: options.org, site: options.site, commit });
  const runner = new HttpCodeRunner(runnerUrl, runnerToken, { timeoutMs: 150_000 });
  const uploads = new ContentUploads({
    store: new ContentStore(sql),
    practice,
    prep: new PrepStore(sql),
    run: (request) => runner.run(request),
    onError: (error) => process.stderr.write(`the import's worker stopped: ${(error as Error).message}\n`),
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
  await sql.end();
}
