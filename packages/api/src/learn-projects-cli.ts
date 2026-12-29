import { parseArgs } from "node:util";
import { connect, LearnSettingsStore, LedgerStore, PracticeStore } from "@parikshaa/store";
import { setFeature } from "./feature-switch.js";
import { LearnSettings } from "./learn-settings.js";

/**
 * Open a practice site's Projects to its learners, or close them again (docs/learn/PROJECTS-PLAN.md; feature-switch.ts).
 *
 *   node packages/api/dist/learn-projects-cli.js --site demo --on --dry-run    says what it would do, writes nothing
 *   node packages/api/dist/learn-projects-cli.js --site demo --on --confirm
 *   node packages/api/dist/learn-projects-cli.js --site demo --off --confirm   the undo; what learners did is kept
 *
 * Import the projects first (Actions → Content import, stage PROJECTS). On the API's machine inside the running API's
 * container, as learn-landing-cli.ts says; or run the Staging admin workflow's projects-on and projects-off.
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
  const settings = new LearnSettings({ store: new LearnSettingsStore(sql) });
  const done = await setFeature({ practice: new PracticeStore(sql), settings, ledger: new LedgerStore(sql) }, { feature: "projects", action: "learn.projects", by: "learn-projects-cli" }, { site, on: values.on, dryRun });
  if (done.kind === "no_site") fail(`No practice site ${site}`);
  else {
    if (dryRun) say("DRY RUN: nothing is written");
    const state = values.on ? "on" : "off";
    say(done.changed ? `Projects ${dryRun ? "would be turned" : "turned"} ${state} on ${site}` : `Projects are ${state} on ${site} already`);
    if (!dryRun && done.changed) say("Learners see it within a minute; the page Projects itself is a screen of its own in Learn's settings");
  }
} catch (error) {
  fail(error instanceof Error ? error.message : String(error));
} finally {
  await sql.end();
}
