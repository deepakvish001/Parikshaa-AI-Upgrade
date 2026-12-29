import { parseArgs } from "node:util";
import { connect, LearnSettingsStore, LedgerStore, PracticeStore } from "@parikshaa/store";
import { LearnSettings } from "./learn-settings.js";
import { setSwitches } from "./learn-switches.js";

/**
 * Turn "Verified" solves and the Pramaan Score on for a practice site's learners, or off again: the feature `verified`
 * and its page, `pramaan`, together.
 *
 *   node packages/api/dist/learn-proof-cli.js --site demo --on --dry-run    says what it would do, writes nothing
 *   node packages/api/dist/learn-proof-cli.js --site demo --on --confirm
 *   node packages/api/dist/learn-proof-cli.js --site demo --off --confirm   the undo; what learners have stays as it is
 *
 * On the API's machine inside the running API's container, as learn-landing-cli.ts says; or run the Staging admin
 * workflow's verified-on and verified-off.
 */

const { values } = parseArgs({
  options: { site: { type: "string" }, on: { type: "boolean", default: false }, off: { type: "boolean", default: false }, "dry-run": { type: "boolean", default: false }, confirm: { type: "boolean", default: false } },
});

const fail = (message: string): never => {
  process.stderr.write(`${message}\n`);
  process.exit(1);
};
const say = (message: string) => process.stdout.write(`${message}\n`);

const url = process.env["DATABASE_URL"] ?? fail("DATABASE_URL is not set");
const slug = values.site ?? fail("--site is required (the practice site's address, such as demo)");
const dryRun = values["dry-run"];
if (values.on === values.off) fail("Give exactly one of --on or --off");
if (dryRun === values.confirm) fail("Give exactly one of --dry-run (writes nothing) or --confirm");

const sql = connect(url, { max: 1 });
try {
  const site = (await new PracticeStore(sql).siteBySlug(slug.trim())) ?? fail(`No practice site ${slug}`);
  const changes = await setSwitches(
    { settings: new LearnSettings({ store: new LearnSettingsStore(sql) }), ledger: new LedgerStore(sql) },
    { site, screen: "pramaan", features: ["verified"], on: values.on, dryRun, by: "learn-proof-cli", action: values.on ? "learn.proof_on" : "learn.proof_off" },
  );
  if (dryRun) say("DRY RUN: nothing is written");
  for (const line of changes) say(line);
  say(`${changes.length} switches ${dryRun ? "would change" : "changed"} on ${site.slug}`);
  if (!site.open) say("The practice site is closed, so its pages show nobody anything until it is opened");
  if (!dryRun && changes.length > 0) say("Learners see it within a minute");
} catch (error) {
  fail(error instanceof Error ? error.message : String(error));
} finally {
  await sql.end();
}
