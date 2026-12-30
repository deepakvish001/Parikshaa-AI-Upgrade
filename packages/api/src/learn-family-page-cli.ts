import { parseArgs } from "node:util";
import { connect, LearnSettingsStore, LedgerStore, PracticeStore } from "@parikshaa/store";
import { setFamilyPage } from "./learn-family-page.js";
import { LearnSettings } from "./learn-settings.js";

/**
 * Turn ML Problems, Web Problems, FDE Problems, LLD Problems or HLD Problems on for a practice site's learners, or off again (learn-family-page.ts).
 *
 *   node packages/api/dist/learn-family-page-cli.js --site demo --family ml --on --dry-run    says what it would do, writes nothing
 *   node packages/api/dist/learn-family-page-cli.js --site demo --family web --on --confirm
 *   node packages/api/dist/learn-family-page-cli.js --site demo --family web --off --confirm  the undo; the problems stay as they are
 *
 * Exit 1, with why, when the family has no live problem yet. On the API's machine inside the running API's container, as
 * learn-landing-cli.ts says; or run the Staging admin workflow's ml-page-on, ml-page-off, web-page-on, web-page-off, fde-page-on, fde-page-off, lld-page-on, lld-page-off, hld-page-on and hld-page-off.
 */

const { values } = parseArgs({
  options: {
    site: { type: "string" },
    family: { type: "string" },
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
const family = values.family === "ml" || values.family === "web" || values.family === "fde" || values.family === "lld" || values.family === "hld" ? values.family : fail("--family is ml, web, fde, lld or hld");
const dryRun = values["dry-run"];
if (values.on === values.off) fail("Give exactly one of --on or --off");
if (dryRun === values.confirm) fail("Give exactly one of --dry-run (writes nothing) or --confirm");

const sql = connect(url, { max: 1 });
try {
  const done = await setFamilyPage(
    { practice: new PracticeStore(sql), settings: new LearnSettings({ store: new LearnSettingsStore(sql) }), ledger: new LedgerStore(sql) },
    { site, family, on: values.on, dryRun },
  );
  if (done.kind === "no_site") fail(`No practice site ${site}`);
  else if (done.kind === "empty") fail(`${site} has no live ${family} problem yet: import and publish them first. Nothing was changed`);
  else {
    if (dryRun) say("DRY RUN: nothing is written");
    for (const line of done.changes) say(line);
    say(`${done.changes.length} switches ${dryRun ? "would change" : "changed"} on ${site}; ${done.live} live ${family} problems`);
    if (!done.siteOpen) say("The practice site is closed, so its pages show nobody anything until it is opened");
    if (!dryRun && done.changes.length > 0) say("Learners see it within a minute");
  }
} catch (error) {
  fail(error instanceof Error ? error.message : String(error));
} finally {
  await sql.end();
}
