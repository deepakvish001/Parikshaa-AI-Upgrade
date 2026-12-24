import { parseArgs } from "node:util";
import { connect, LearnContestsStore, LearnSettingsStore, LedgerStore, PracticeStore } from "@parikshaa/store";
import { setReview } from "./learn-review.js";
import { LearnSettings } from "./learn-settings.js";

/**
 * On staging, turn on every new Learn page and feature of a practice site for the owner to look at, or put the
 * switches back as they were (learn-review.ts has the list and what stays off). It refuses to run anywhere whose
 * PUBLIC_URL is not staging's (a host name with the part "staging") or this machine's. Safe to run twice. Every change
 * is in the audit log.
 *
 *   node packages/api/dist/learn-review-cli.js --site demo --open --dry-run    says what it would change, writes nothing
 *   node packages/api/dist/learn-review-cli.js --site demo --open --confirm
 *   node packages/api/dist/learn-review-cli.js --site demo --close --confirm   each switch back to what it was; one changed since stays
 *
 * On the API's machine inside the running API's container, which has DATABASE_URL and PUBLIC_URL, as learner-email-cli.ts
 * says; or run the Staging admin workflow's open-for-review and close-for-review commands.
 */

const { values } = parseArgs({
  options: {
    site: { type: "string" },
    open: { type: "boolean", default: false },
    close: { type: "boolean", default: false },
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
const publicUrl = process.env["PUBLIC_URL"] ?? fail("PUBLIC_URL is not set, so this may be production: nothing was changed");
const site = values.site ?? fail("--site is required (the practice site's address, such as demo)");
const dryRun = values["dry-run"];
if (values.open === values.close) fail("Give exactly one of --open or --close");
if (dryRun === values.confirm) fail("Give exactly one of --dry-run (writes nothing) or --confirm");

const sql = connect(url, { max: 1 });
try {
  const done = await setReview(
    { publicUrl, practice: new PracticeStore(sql), settings: new LearnSettings({ store: new LearnSettingsStore(sql) }), contests: new LearnContestsStore(sql), ledger: new LedgerStore(sql) },
    { site, open: values.open, dryRun },
  );
  if (done.kind === "not_staging") fail(`${publicUrl} is not staging: this command runs on staging alone. Nothing was changed`);
  else if (done.kind === "no_site") fail(`No practice site ${site}`);
  else {
    if (dryRun) say("DRY RUN: nothing is written");
    for (const line of done.changes) say(line);
    for (const line of done.kept) say(`left as it is, changed by someone since: ${line}`);
    say(`${done.changes.length} switches ${dryRun ? "would change" : "changed"} on ${site}`);
    if (!done.siteOpen) say("The practice site is closed, so its pages show nobody anything until it is opened");
    if (!dryRun && done.changes.length > 0) say("Learners see it within a minute");
  }
} catch (error) {
  fail(error instanceof Error ? error.message : String(error));
} finally {
  await sql.end();
}
