import { writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { orgId } from "@parikshaa/core";
import { HttpCodeRunner } from "@parikshaa/runner";
import { connect, ContentStore, LedgerStore, PracticeStore, PrepStore, staffScope, type GateMode } from "@parikshaa/store";
import { formatReport, importStages } from "./content-import.js";
import { ContentUploads } from "./content-uploads.js";

/**
 * Import the repository's content into a practice site (launch preview;
 * docs/STAGING.md, "Content import"): each stage folder through the console's
 * own intake, then, with --publish, everything that passed goes live. See
 * content-import.ts.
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
const USAGE =
  "Usage: DATABASE_URL=… RUNNER_URL=… RUNNER_TOKEN=… node packages/api/dist/content-import-cli.js --org <id> --site <slug> [--publish] [--gates full|produce] [--json report.json] <stage folder>...\n";

function fail(message: string): never {
  process.stderr.write(`${message}\n`);
  process.exit(2);
}

const args = process.argv.slice(2);
const options: { org?: string; site?: string; publish: boolean; gates: GateMode; json?: string; folders: string[] } = { publish: false, gates: "full", folders: [] };
for (let i = 0; i < args.length; i++) {
  const a = args[i]!;
  const value = () => {
    const v = args[++i];
    if (v === undefined || v.startsWith("--")) fail(`${a} needs a value\n${USAGE}`);
    return v;
  };
  if (a === "--org") options.org = value();
  else if (a === "--site") options.site = value();
  else if (a === "--publish") options.publish = true;
  else if (a === "--json") options.json = value();
  else if (a === "--gates") {
    const g = value();
    if (g !== "full" && g !== "produce") fail(`--gates is full or produce, not ${g}`);
    options.gates = g;
  } else if (a === "--help" || a === "-h") {
    process.stdout.write(USAGE);
    process.exit(0);
  } else if (a.startsWith("--")) fail(`unknown option ${a}\n${USAGE}`);
  else options.folders.push(resolve(a));
}

const database = process.env["DATABASE_URL"] ?? "";
const runnerUrl = process.env["RUNNER_URL"] ?? "";
const runnerToken = process.env["RUNNER_TOKEN"] ?? "";
if (options.org === undefined || options.site === undefined || options.folders.length === 0 || database === "") fail(USAGE);
if (!/^[a-z0-9][a-z0-9-]{1,62}$/.test(options.org)) fail("--org must be lowercase letters, digits and hyphens, 2-63 characters");
if (runnerUrl === "" || runnerToken === "") fail("RUNNER_URL and RUNNER_TOKEN are needed: the content gates run on the API's own runner (run this inside the API's container)");
const commit = (process.env["IMPORT_COMMIT"] ?? "").slice(0, 40);
if (commit !== "" && !/^[0-9a-f]{7,40}$/.test(commit)) fail("IMPORT_COMMIT must be a commit SHA");

const sql = connect(database, { max: 2 });
try {
  const practice = new PracticeStore(sql);
  const site = await practice.siteBySlug(options.site);
  const org = orgId(options.org);
  if (site === null) fail(`No practice site "${options.site}": make it in the console first (docs/STAGING.md)`);
  if (site.orgId !== org) fail(`The practice site "${options.site}" belongs to ${site.orgId}, not ${options.org}`);
  const runner = new HttpCodeRunner(runnerUrl, runnerToken, { timeoutMs: 150_000 });
  const uploads = new ContentUploads({
    store: new ContentStore(sql),
    practice,
    prep: new PrepStore(sql),
    run: (request) => runner.run(request),
    onError: (error) => process.stderr.write(`the import's worker stopped: ${(error as Error).message}\n`),
  });
  const ledger = new LedgerStore(sql);
  const actor = { orgId: org, id: "content-import", name: `Content import from the repository${commit === "" ? "" : ` (${commit.slice(0, 12)})`}` };
  const report = await importStages({
    uploads,
    actor,
    folders: options.folders,
    publish: options.publish,
    gates: options.gates,
    log: (line) => process.stderr.write(`${line}\n`),
    audit: (action, target, detail) => ledger.appendAudit(staffScope(org), { actorKind: "system", actorId: "content-import", action, target, detail: { ...detail, ...(commit === "" ? {} : { commit }) } }),
  });
  process.stdout.write(`${formatReport(report)}\n`);
  if (options.json !== undefined) writeFileSync(options.json, `${JSON.stringify(report, null, 2)}\n`);
  process.exitCode = report.ok ? 0 : 1;
} finally {
  await sql.end();
}
