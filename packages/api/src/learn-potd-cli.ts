import { parseArgs } from "node:util";
import { connect, LedgerStore, PracticeStore, PrepStore } from "@parikshaa/store";
import { fillPotdFrom, POTD_TRACK } from "./learn-potd.js";
import { PrepService } from "./prep.js";

/**
 * Fill a practice site's problem of the day for the days ahead from one of its tracks (learn-potd.ts says how they are
 * picked). A day that has one keeps it, so a second run fills only what is empty. The fill is in the audit log.
 *
 *   node packages/api/dist/learn-potd-cli.js --site demo --dry-run              says which problem each day would have, writes nothing
 *   node packages/api/dist/learn-potd-cli.js --site demo --confirm
 *   …                                        --track <slug>                     another track of the site's than "Every pattern once"
 *
 * On the API's machine inside the running API's container, which has DATABASE_URL, as learn-landing-cli.ts says; or run
 * the Staging admin workflow's potd-fill command. A day's problem is changed or taken off in the console (Problem of the day).
 */

const { values } = parseArgs({
  options: {
    site: { type: "string" },
    track: { type: "string", default: POTD_TRACK },
    "dry-run": { type: "boolean", default: false },
    confirm: { type: "boolean", default: false },
  },
});

const fail = (message: string): never => {
  process.stderr.write(`${message}\n`);
  process.exit(1);
};
const say = (message: string) => process.stdout.write(`${message}\n`);

const url = process.env["DATABASE_URL"] ?? fail("DATABASE_URL is not set");
const site = values.site ?? fail("--site is required (the practice site's address, such as demo)");
const dryRun = values["dry-run"];
if (dryRun === values.confirm) fail("Give exactly one of --dry-run (writes nothing) or --confirm");

const sql = connect(url, { max: 2 });
try {
  const practice = new PracticeStore(sql);
  const store = new PrepStore(sql);
  const done = await fillPotdFrom({ practice, store, prep: new PrepService({ practice, store }), ledger: new LedgerStore(sql) }, { site, track: values.track, dryRun });
  if (done.kind === "no_site") fail(`No practice site ${site}`);
  else if (done.kind === "no_track") fail(`${site} has no track ${values.track}`);
  else {
    if (dryRun) say("DRY RUN: nothing is written");
    for (const { day, title } of done.set) say(`${day}: ${title}`);
    say(`${done.set.length} days ${dryRun ? "would be filled" : "filled"} on ${site}, ${done.had} had a problem already`);
    if (done.short > 0) say(`${done.short} days are left empty: the track has no more problems to give`);
  }
} catch (error) {
  fail(error instanceof Error ? error.message : String(error));
} finally {
  await sql.end();
}
