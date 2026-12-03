import { orgId as toOrgId } from "@parikshaa/core";
import { connect, ContentStore, IdentityStore, PracticeStore, PrepStore } from "@parikshaa/store";
import { formatReproject, reprojectLive } from "./content-reproject.js";

/**
 * Write the live rows' text again as publishing writes it now (plan 142p,
 * content-reproject.ts): the published problems' editorials and lessons'
 * bodies, where they differ and still hold what a publish wrote, nothing else.
 *
 *   DATABASE_URL=… npm run reproject -w @parikshaa/api                   # a dry run: how many would be written
 *   DATABASE_URL=… npm run reproject -w @parikshaa/api -- --write [--org ID]
 *   DATABASE_URL=… npm run reproject -w @parikshaa/api -- --write --force [--org ID]
 *
 * A row whose text is not as a publish wrote it (edited on the site, or
 * published by an older server) is left and named; --force writes it too,
 * and a staff edit on it is lost: read the names a run without it gives first.
 *
 * As the runtime role (parikshaa_app), organisation by organisation, or the
 * one --org names. A dry run reads the same pages and writes nothing: run it
 * first and read the counts (staging, 3 Dec 2026: up to 1,792 rows). A run
 * cut off can be run again: a row written is passed over. The content import
 * runs this itself, after the move (content-import-cli.ts).
 *
 * Run --write once every API serving the database has this code: an older one
 * writes the earlier text at its next publish, and its language rule would
 * compare a lesson's new version (the earlier text) with a body written here.
 * After a deploy, until this or an import has run, the other way round: a
 * lesson uploaded from the console is compared with the body an earlier server
 * wrote (a dry run as a table): a little less alike, never past the rule's
 * line for S0-S5 (each of the 112 at least 0.97 alike, the line 0.8; measured
 * 3 Dec 2026).
 */

const USAGE = "usage: DATABASE_URL=… reproject [--write [--force]] [--org ID]\n";
const args = process.argv.slice(2);
const url = process.env["DATABASE_URL"];
const unknown = args.filter((a, i) => a !== "--write" && a !== "--force" && a !== "--org" && args[i - 1] !== "--org");
const at = args.indexOf("--org");
if (url === undefined || url === "" || unknown.length > 0 || (at >= 0 && (args[at + 1] ?? "") === "")) {
  process.stderr.write(USAGE);
  process.exit(2);
}
const write = args.includes("--write");
const force = args.includes("--force");
const only = at >= 0 ? args[at + 1]! : null;

const sql = connect(url, { max: 2 });
try {
  const content = new ContentStore(sql);
  const practice = new PracticeStore(sql);
  const prep = new PrepStore(sql);
  const orgs = only === null ? await new IdentityStore(sql).organisationIds() : [toOrgId(only)];
  let differ = 0;
  let rewritten = 0;
  let edited = 0;
  for (const org of orgs) {
    const report = await reprojectLive({ content, practice, prep, orgId: org, dryRun: !write, force, log: (line) => process.stderr.write(`${line}\n`) });
    differ += report.problems.differ + report.lessons.differ;
    rewritten += report.problems.rewritten + report.lessons.rewritten;
    edited += report.problems.edited + report.lessons.edited;
    if (report.problems.rows + report.lessons.rows + report.drafts + report.missing + report.failed > 0) process.stdout.write(`${formatReproject(org, report)}\n`);
  }
  process.stdout.write(
    (write
      ? `Wrote ${rewritten} of ${differ - edited} rows' text again, across ${orgs.length} organisations`
      : `${differ - edited} rows' text would be written again, across ${orgs.length} organisations (a dry run: nothing changed; run with --write)`) +
      (edited > 0 ? `; ${edited} not as a publish wrote them, left (named above; --force writes them, a staff edit lost)\n` : "\n"),
  );
} catch (error) {
  process.stderr.write(`${error instanceof Error ? error.message : String(error)}\n`);
  process.exitCode = 1;
} finally {
  await sql.end();
}
