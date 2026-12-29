import { parseArgs } from "node:util";
import { connect, LearnSettingsStore, LedgerStore, PracticeStore } from "@parikshaa/store";
import { setProfilePage } from "./learn-profile-switch.js";
import { LearnSettings } from "./learn-settings.js";

/**
 * Open the profile's page at `/u/<username>` for a practice site's learners, or close it again (learn-profile-switch.ts).
 *
 *   node packages/api/dist/learn-profile-page-cli.js --site demo --on --dry-run    says what it would do, writes nothing
 *   node packages/api/dist/learn-profile-page-cli.js --site demo --on --confirm
 *   node packages/api/dist/learn-profile-page-cli.js --site demo --off --confirm   the undo
 *
 * On the API's machine inside the running API's container, as learn-landing-cli.ts says; or run the Staging admin
 * workflow's profile-page-on and profile-page-off.
 */

const { values } = parseArgs({
  options: {
    site: { type: "string" },
    on: { type: "boolean", default: false },
    off: { type: "boolean", default: false },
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
if (values.on === values.off) fail("Give exactly one of --on or --off");
if (dryRun === values.confirm) fail("Give exactly one of --dry-run (writes nothing) or --confirm");

const sql = connect(url, { max: 1 });
try {
  const done = await setProfilePage(
    { practice: new PracticeStore(sql), settings: new LearnSettings({ store: new LearnSettingsStore(sql) }), ledger: new LedgerStore(sql) },
    { site, on: values.on, dryRun },
  );
  if (done.kind === "no_site") fail(`No practice site ${site}`);
  else {
    if (dryRun) say("DRY RUN: nothing is written");
    for (const line of done.changes) say(line);
    say(`${done.changes.length} switches ${dryRun ? "would change" : "changed"} on ${site}`);
    if (!done.siteOpen) say("The practice site is closed, so its pages show nobody anything until it is opened");
    if (!dryRun && done.changes.length > 0) say("Learners see it within a minute; every profile stays private until its owner opens it");
  }
} catch (error) {
  fail(error instanceof Error ? error.message : String(error));
} finally {
  await sql.end();
}
