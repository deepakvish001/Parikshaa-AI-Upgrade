import { orgId as toOrgId } from "@parikshaa/core";
import { connect, ContentStore, IdentityStore, PracticeStore, PrepStore, seesTakenDown } from "@parikshaa/store";
import { formatReproject, reprojectLive } from "./content-reproject.js";
import { formatExtrasReproject, reprojectExtras } from "./content-reproject-extras.js";

/**
 * Write the live rows' text again as publishing writes it now (plan 142p,
 * 142r, lane 1A; content-reproject.ts), with their texts in other languages
 * (plan H3) and their dry runs (lane 3A): the published problems' editorials,
 * lessons' bodies and `translations`, their quiz and hands-on problems'
 * `translations`, the declared tracks' and modules' `translations`, and each
 * DSA problem's and lesson's `content_visuals` rows with the markers that
 * show them, where they differ and still hold what a publish wrote; nothing
 * else. A DSA problem's dry run is drawn once the visuals command has built
 * its doc (content-visuals-cli.ts, content-import.yml `visuals=write`): run
 * that first.
 *
 *   DATABASE_URL=… npm run reproject -w @parikshaa/api                   # a dry run: how many would be written
 *   DATABASE_URL=… npm run reproject -w @parikshaa/api -- --write [--org ID]
 *   DATABASE_URL=… npm run reproject -w @parikshaa/api -- --write --force [--org ID]
 *
 * On the API's machine, as scripts/content-import-vm.sh --reproject runs it:
 *
 *   docker compose … run --rm --no-deps -T api node packages/api/dist/content-reproject-cli.js --org parikshaa [--write]
 *
 * A row whose text is not as a publish wrote it (edited on the site, or
 * published by an older server) is left and named, its texts in other
 * languages with it; --force writes it too, and a staff edit on it is lost:
 * read the names a run without it gives first.
 *
 * As the runtime role (parikshaa_app), organisation by organisation, or the
 * one --org names. A dry run reads the same pages and writes nothing: run it
 * first and read the counts (staging S0-S5, 3 Dec 2026: 2,711 problem rows,
 * 1,672 problems and 841 quiz and 198 hands-on problems; 120 lessons; the
 * dsa-cp track from the 6 stage manifests, 24 modules; lane 3A: 112 lesson
 * dry runs, and one a problem whose trace builds, ~1,644). A run cut off can be
 * run again: a row written is passed over. The content import runs this
 * itself, after the move (content-import-cli.ts).
 *
 * Run --write once every API serving the database has this code: an older one
 * writes the earlier text, and no texts in other languages, at its next
 * publish, and its language rule would compare a lesson's new version (the
 * earlier text) with a body written here. After a deploy, until this or an
 * import has run, the other way round: a lesson uploaded from the console is
 * compared with the body an earlier server wrote: a little less alike, never
 * past the rule's line for S0-S5.
 *
 * With --extras (TP1 lane L4a, migration 0100), only the live DSA and SQL
 * problems' level and extras, as publishing projects them now
 * (content-reproject-extras.ts): a problem published before 0100 has none.
 * Dry run first, as above: it counts the rows that would be written. Their
 * Hinglish is in the rows' texts in other languages, which the run without
 * --extras writes: after the deploy, run both.
 *
 *   DATABASE_URL=… npm run reproject -w @parikshaa/api -- --extras [--org ID]            # how many would be written
 *   DATABASE_URL=… npm run reproject -w @parikshaa/api -- --extras --write [--org ID]
 *
 * Exit code 0; 1 when it could not run, or when --write left a row that
 * changed while it was written (run it again).
 */

const USAGE = "usage: DATABASE_URL=… reproject [--extras] [--write [--force]] [--org ID]\n";
const args = process.argv.slice(2);
const url = process.env["DATABASE_URL"];
const unknown = args.filter((a, i) => a !== "--write" && a !== "--force" && a !== "--extras" && a !== "--org" && args[i - 1] !== "--org");
const at = args.indexOf("--org");
if (url === undefined || url === "" || unknown.length > 0 || (at >= 0 && (args[at + 1] ?? "") === "")) {
  process.stderr.write(USAGE);
  process.exit(2);
}
const write = args.includes("--write");
const force = args.includes("--force");
const extras = args.includes("--extras");
const only = at >= 0 ? args[at + 1]! : null;

// It writes content, what was taken down too (0168): that stays down.
const db = connect(url, { max: 2 });
const sql = seesTakenDown(db);
try {
  const content = new ContentStore(sql);
  const practice = new PracticeStore(sql);
  const prep = new PrepStore(sql);
  const orgs = only === null ? await new IdentityStore(sql).organisationIds() : [toOrgId(only)];
  if (extras) {
    let differ = 0;
    let rewritten = 0;
    let changed = 0;
    for (const org of orgs) {
      const report = await reprojectExtras({ content, practice, orgId: org, dryRun: !write, log: (line) => process.stderr.write(`${line}\n`) });
      differ += report.differ;
      rewritten += report.rewritten;
      changed += report.changed;
      if (report.rows + report.drafts + report.missing + report.failed > 0) process.stdout.write(`${formatExtrasReproject(org, report)}\n`);
    }
    process.stdout.write(
      write
        ? `Wrote ${rewritten} of ${differ} problems' level and extras, across ${orgs.length} organisations${changed > 0 ? `; ${changed} changed meanwhile: run again` : ""}\n`
        : `${differ} problems' level and extras would be written, across ${orgs.length} organisations (a dry run: nothing changed; run with --write)\n`,
    );
    if (write && changed > 0) process.exitCode = 1;
  } else {
    let differ = 0;
    let rewritten = 0;
    let edited = 0;
    let unfit = 0;
    let failed = 0;
    let changed = 0;
    let drawn = 0;
    let kept = 0;
    for (const org of orgs) {
      const report = await reprojectLive({ content, practice, prep, orgId: org, dryRun: !write, force, log: (line) => process.stderr.write(`${line}\n`) });
      const rows = [report.problems, report.lessons, report.children];
      differ += rows.reduce((n, c) => n + c.differ, 0) + report.tracks.differ;
      rewritten += rows.reduce((n, c) => n + c.rewritten, 0) + report.tracks.rewritten;
      edited += rows.reduce((n, c) => n + c.edited, 0);
      unfit += rows.reduce((n, c) => n + c.unfit, 0);
      failed += report.failed;
      changed += rows.reduce((n, c) => n + c.changed, 0) + report.tracks.changed;
      drawn += report.problems.visualRows + report.lessons.visualRows;
      kept += report.problems.visualsKept + report.lessons.visualsKept;
      if (rows.reduce((n, c) => n + c.rows, 0) + report.tracks.rows + report.drafts + report.missing + report.failed > 0) process.stdout.write(`${formatReproject(org, report)}\n`);
    }
    process.stdout.write(
      (write
        ? `Wrote ${rewritten} of ${differ - edited - unfit} rows' text again, across ${orgs.length} organisations${changed > 0 ? `; ${changed} changed meanwhile: run again` : ""}`
        : `${differ - edited - unfit} rows' text would be written again, across ${orgs.length} organisations (a dry run: nothing changed; run with --write)`) +
        (edited > 0 ? `; ${edited} not as a publish wrote them, left (named above; --force writes them, a staff edit lost)` : "") +
        (unfit > 0 ? `; ${unfit} whose question no longer takes their texts in other languages, left (named above: fix the question, or publish a new version)` : "") +
        (failed > 0 ? `; ${failed} could not be projected or written (named above)` : "") +
        `; ${drawn} dry runs drawn (problems' and lessons')` +
        (kept > 0 ? `, ${kept} of them kept as they are (their doc not built for what the item holds now: run the visuals command, then this again)` : "") +
        "\n",
    );
    if (write && changed > 0) process.exitCode = 1;
  }
} catch (error) {
  process.stderr.write(`${error instanceof Error ? error.message : String(error)}\n`);
  process.exitCode = 1;
} finally {
  await db.end();
}
