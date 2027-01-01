import { parseArgs } from "node:util";
import { connect, ContentMediaStore, ContentTakedownStore, LedgerStore, PracticeStore, staffScope, TAKEDOWN_KINDS, TAKEDOWN_REASONS, type TakedownKind, type TakedownReason, type TakedownTarget } from "@parikshaa/store";
import { ContentTakedowns, takedownPictures } from "./content-takedowns.js";
import { LearnMedia } from "./content-view.js";
import { mediaPurgeFromEnv } from "./media-routes.js";

/**
 * Take content down from a practice site, or put it back, without the console (docs/OPERATIONS.md "Taking content down"):
 *
 *   node packages/api/dist/content-takedown-cli.js --site demo --list
 *   … --site demo --down --kind problem --slug two-sum --reason copyright --reference "mail of 31 Dec" --dry-run
 *   … the same with --confirm       takes it down; --even-running, from a contest that is running too
 *   … --site demo --back --kind problem --slug two-sum --confirm
 *
 * --slug may name several, commas between them: each is done by itself, and one that is so already is passed over.
 *
 * On the API's machine inside the running API's container, as learn-landing-cli.ts says; or run the Staging admin
 * workflow's takedown-down, takedown-back and takedown-list. --dry-run says what is there and where else it is used.
 */

const { values } = parseArgs({
  options: {
    site: { type: "string" },
    list: { type: "boolean", default: false },
    down: { type: "boolean", default: false },
    back: { type: "boolean", default: false },
    kind: { type: "string" },
    slug: { type: "string" },
    reason: { type: "string" },
    note: { type: "string", default: "" },
    reference: { type: "string", default: "" },
    "even-running": { type: "boolean", default: false },
    "dry-run": { type: "boolean", default: false },
    confirm: { type: "boolean", default: false },
  },
});

const fail = (message: string): never => {
  process.stderr.write(`${message}\n`);
  process.exit(1);
};
const say = (message: string) => process.stdout.write(`${message}\n`);
const BY = "content-takedown-cli";

const url = process.env["DATABASE_URL"] ?? fail("DATABASE_URL is not set");
const slug = values.site ?? fail("--site is required (the practice site's address, such as demo)");
if ([values.list, values.down, values.back].filter(Boolean).length !== 1) fail("Give exactly one of --list, --down or --back");
if (!values.list && values["dry-run"] === values.confirm) fail("Give exactly one of --dry-run (writes nothing) or --confirm");
const kind = (values.list || (TAKEDOWN_KINDS as readonly string[]).includes(values.kind ?? "") ? values.kind : fail(`--kind is one of ${TAKEDOWN_KINDS.join(", ")}`)) as TakedownKind;
const addresses = values.list ? [] : [...new Set((values.slug ?? fail("--slug is required: the address of what it is about")).split(",").map((s) => s.trim()).filter((s) => s !== ""))];
if (!values.list && addresses.length === 0) fail("--slug is required: the address of what it is about");

function tell(t: TakedownTarget): void {
  say(`${t.kind} ${t.slug}: ${t.title} (${t.takenDownAt !== null ? `taken down ${t.takenDownAt}` : t.published ? "learners see it" : "a draft, learners do not see it"})`);
  if (t.kind === "lesson") say(`  with ${t.problems} problems of its own`);
  for (const c of t.uses.contests) say(`  in a contest ${c.running ? "RUNNING NOW" : "to come"}: ${c.title}`);
  for (const c of t.uses.copies) say(`  copied into a proctored contest (${c.state}), where it stays: ${c.title}`);
  for (const s of t.uses.sets) say(`  in a set: ${s}`);
  for (const l of t.uses.lessons) say(`  in the quiz of a lesson: ${l}`);
}

const sql = connect(url, { max: 1 });
try {
  const site = (await new PracticeStore(sql).siteBySlug(slug.trim())) ?? fail(`No practice site ${slug}`);
  // Only what a purge needs of the pictures: no signer, no bucket.
  const media = new LearnMedia({ store: new ContentMediaStore(sql), signer: null, purge: mediaPurgeFromEnv(process.env), warn: say });
  const takedowns = new ContentTakedowns({ store: new ContentTakedownStore(sql), pictures: takedownPictures(media) });
  const ledger = new LedgerStore(sql);
  const audit = async (action: string, target: string, detail: Readonly<Record<string, unknown>>) => {
    await ledger.appendAudit(staffScope(site.orgId), { actorKind: "system", actorId: null, action, target, detail: { by: "operator", via: BY, site: site.slug, ...detail } });
  };
  const down = await takedowns.list(site.orgId, true);
  if (values.list) {
    for (const t of down) say(`${t.takenDownAt} ${t.kind} ${t.slug}: ${t.title} (${t.reason}${t.reference === "" ? "" : `; ${t.reference}`}) by ${t.takenDownBy}`);
    say(`${down.length} taken down on ${site.slug}`);
  } else {
    if (values["dry-run"]) say("DRY RUN: nothing is written");
    for (const address of addresses) await one(address);
    if (addresses.length > 1) say(`${addresses.length} named`);
  }

  async function one(address: string): Promise<void> {
    tell(await takedowns.look(site.orgId, kind, address));
    const now = down.find((t) => t.kind === kind && t.slug === address);
    const many = addresses.length > 1;
    if (values.down) {
      const reason = ((TAKEDOWN_REASONS as readonly string[]).includes(values.reason ?? "") ? values.reason : fail(`--reason is one of ${TAKEDOWN_REASONS.join(", ")}`)) as TakedownReason;
      if (values["dry-run"]) say(now === undefined ? "It would be taken down" : "It is taken down already");
      else if (many && now !== undefined) say("It is taken down already");
      else {
        const done = await takedowns.takeDown(site.orgId, BY, { kind, slug: address, reason, note: values.note, reference: values.reference, evenRunning: values["even-running"] }, audit);
        say(`Taken down at ${done.takedown.takenDownAt}`);
        if (!done.picturesPurged) say("The CDN could not be told to drop its copies of the pictures: it keeps one at most a day");
      }
    } else if (now === undefined && many) say("It is not taken down by itself: nothing to put back");
    else if (now === undefined) fail("It is not taken down by itself: a lesson's own problem comes back with its lesson");
    else if (values["dry-run"]) say("It would be put back");
    else say(`Put back at ${(await takedowns.putBack(site.orgId, BY, now.id, values.note, audit)).putBackAt}`);
  }
} catch (error) {
  fail(error instanceof Error ? error.message : String(error));
} finally {
  await sql.end();
}
