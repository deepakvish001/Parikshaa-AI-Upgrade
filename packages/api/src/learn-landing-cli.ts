import { parseArgs } from "node:util";
import { connect, LearnPublicStore, LearnSettingsStore, LedgerStore, PracticeStore } from "@parikshaa/store";
import { setLanding, type LandingText } from "./learn-landing.js";
import { LearnSettings } from "./learn-settings.js";

/**
 * Put a practice site's starter landing page up, or take it off again (learn-landing.ts): saves and publishes the
 * built-in words and turns on the landing switch alone. Words staff changed are never written over; it says so when it
 * leaves them. A second run changes nothing. Every change is in the audit log.
 *
 *   node packages/api/dist/learn-landing-cli.js --site demo --on --dry-run    says what it would do, writes nothing
 *   node packages/api/dist/learn-landing-cli.js --site demo --on --confirm
 *   node packages/api/dist/learn-landing-cli.js --site demo --off --confirm   the undo: the switch goes off, the words stay
 *
 * Exit 1, with why, when no landing page could be put up: no such site, Courses off, or a draft of staff's own that they
 * have not published.
 *
 * On the API's machine (staging: the VM, once Deploy API (VM) has shipped this commit), inside the running API's
 * container with its own DATABASE_URL (the runtime role: row-level security applies), as content-import-vm.sh does; or
 * run the Staging admin workflow's landing-on and landing-off commands:
 *
 *   cd ~/parikshaa && sudo docker compose --env-file /etc/parikshaa.env -f docker-compose.yml -f deploy/vm/external-db.yml \
 *     exec -T api node packages/api/dist/learn-landing-cli.js --site demo --on --dry-run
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

const TEXT: Readonly<Record<LandingText, readonly [dry: string, done: string]>> = {
  published: ["would save and publish the starter landing page", "the starter landing page is published"],
  already: ["the starter landing page is published already", "the starter landing page was published already"],
  staff_published: ["staff's own landing page is published: it would be left as it is", "staff's own landing page is published: LEFT AS IT IS, nothing of it was changed"],
  staff_draft_over_starter: [
    "the starter landing page is published, and staff have a draft of their own that is not: both would be left as they are",
    "the starter landing page is published, and staff have a draft of their own that is not: LEFT AS IT IS, nothing of either was changed",
  ],
  staff_draft: ["", ""],
};

const sql = connect(url, { max: 1 });
try {
  const done = await setLanding(
    { practice: new PracticeStore(sql), pages: new LearnPublicStore(sql), settings: new LearnSettings({ store: new LearnSettingsStore(sql) }), ledger: new LedgerStore(sql) },
    { site, on: values.on, dryRun },
  );
  const which = dryRun ? 0 : 1;
  if (dryRun) say("DRY RUN: nothing is written");
  if (done.kind === "no_site") fail(`No practice site ${site}`);
  else if (done.kind === "refused") fail(`${done.why}. Nothing was changed`);
  else if (done.kind === "off") {
    say(done.switched ? (dryRun ? "switch: landing would go off" : "switch: landing is off now") : "switch: landing was off already");
    say("The words stay in the console (Content, Landing and blog)");
  } else if (done.text === "staff_draft") {
    fail(`${site}: staff have a landing draft of their own that is not published. LEFT AS IT IS, and the switch was not touched: publish that draft in the console (Content, Landing and blog), then run this again`);
  } else {
    say(`page: ${TEXT[done.text][which]}`);
    say(done.switched ? (dryRun ? "switch: landing would go on" : "switch: landing is on now") : "switch: landing was on already");
    if (!done.siteOpen) say("The practice site is closed, so its pages show nobody anything until it is opened");
    if (!dryRun) say("Visitors see it within a minute");
  }
} catch (error) {
  fail(error instanceof Error ? error.message : String(error));
} finally {
  await sql.end();
}
