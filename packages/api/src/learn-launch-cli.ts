import { parseArgs } from "node:util";
import { connect, LearnContestsStore, LearnLabsStore, LearnProjectsStore, LearnSettingsStore, LedgerStore, PracticeStore } from "@parikshaa/store";
import { setLaunch } from "./learn-launch.js";
import { LearnSettings } from "./learn-settings.js";

/**
 * Open a practice site's Learn as staging has it, or put its switches back as they were (learn-launch.ts has the list and
 * what stays off). Safe to run twice: a second run opens what had no content the first time. Every change is in the audit log.
 *
 *   node packages/api/dist/learn-launch-cli.js --site learn --open --dry-run    says what it would change, writes nothing
 *   node packages/api/dist/learn-launch-cli.js --site learn --open --confirm
 *   node packages/api/dist/learn-launch-cli.js --site learn --close --confirm   each switch back to what it was; one changed since stays
 *
 * On the API's machine inside the running API's container, as learn-landing-cli.ts says; or run the Production admin
 * workflow's learn-open and learn-close.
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
const site = values.site ?? fail("--site is required (the practice site's address, such as learn)");
const dryRun = values["dry-run"];
if (values.open === values.close) fail("Give exactly one of --open or --close");
if (dryRun === values.confirm) fail("Give exactly one of --dry-run (writes nothing) or --confirm");

const sql = connect(url, { max: 1 });
try {
  const done = await setLaunch(
    {
      practice: new PracticeStore(sql), settings: new LearnSettings({ store: new LearnSettingsStore(sql) }), contests: new LearnContestsStore(sql), ledger: new LedgerStore(sql),
      labs: new LearnLabsStore(sql), projects: new LearnProjectsStore(sql), webJudge: (process.env["WEB_RUNNER_URL"] ?? "") !== "",
    },
    { site, open: values.open, dryRun },
  );
  if (done.kind === "no_site") fail(`No practice site ${site}`);
  else {
    if (dryRun) say("DRY RUN: nothing is written");
    for (const line of done.changes) say(line);
    for (const line of done.kept) say(`left as it is, changed by someone since: ${line}`);
    for (const what of done.unjudged ?? []) say(`left closed, the web judge is off (web-judge-on, then web-judge-servers-on): ${what}`);
    for (const what of done.empty ?? []) say(`left closed, nothing in it yet: ${what}`);
    say(`${done.changes.length} switches ${dryRun ? "would change" : "changed"} on ${site}`);
    if (!done.siteOpen) say("The practice site is closed, so its pages show nobody anything until it is opened");
    if (!dryRun && done.changes.length > 0) say("Learners see it within a minute");
  }
} catch (error) {
  fail(error instanceof Error ? error.message : String(error));
} finally {
  await sql.end();
}
