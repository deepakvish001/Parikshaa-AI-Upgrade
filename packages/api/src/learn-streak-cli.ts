import { orgId } from "@parikshaa/core";
import { parseArgs } from "node:util";
import { connect, LearnBadgesStore, LearnSettingsStore, PracticeStore, PrepStore } from "@parikshaa/store";
import type { LaneBase } from "./learn-lane-base.js";
import { LearnSettings } from "./learn-settings.js";
import { StreakEngine } from "./learn-streak.js";
import { PrepService } from "./prep.js";

/**
 * The streak ledger's own tool (migration 0101; TP2-PLAN §4.3). The hourly sweep does the same work by itself; this is for the
 * first deploy, to see the numbers first, and after a rollback and roll-forward, for the days an older server did not record.
 *
 *   DATABASE_URL=… node packages/api/dist/learn-streak-cli.js backfill <org> [--dry-run]   work out every learner nobody has yet
 *   …                                                          backfill --site <site> --dry-run | --confirm          the same by a practice site's address (Staging admin's streak-backfill)
 *   DATABASE_URL=… node packages/api/dist/learn-streak-cli.js repair <org> <YYYY-MM-DD>    keep the days since then that have no row
 *
 * Safe to run twice and beside the server. A day staff set is never touched.
 */
const usage = (): never => {
  process.stderr.write("usage: DATABASE_URL=… learn-streak-cli backfill <org> [--dry-run] | backfill --site <site> --dry-run|--confirm | repair <org> <YYYY-MM-DD>\n");
  process.exit(2);
};
const { values, positionals } = (() => {
  try {
    return parseArgs({ allowPositionals: true, options: { site: { type: "string" }, "dry-run": { type: "boolean", default: false }, confirm: { type: "boolean", default: false } } });
  } catch {
    return usage();
  }
})();
const [command, given, from, ...more] = positionals;
const dryRun = values["dry-run"];
const url = process.env["DATABASE_URL"];
if (url === undefined || url === "" || more.length > 0 || (given === undefined) === (values.site === undefined)) usage();
if (command === "repair" ? !/^\d{4}-\d{2}-\d{2}$/.test(from ?? "") || dryRun : command !== "backfill" || from !== undefined) usage();
// By a site's address, one of the two is said, as the other Learn commands ask.
if (values.site !== undefined && dryRun === values.confirm) usage();
const sql = connect(url!, { max: 2 });
const settings = new LearnSettings({ store: new LearnSettingsStore(sql) });
const store = new LearnBadgesStore(sql);
// What the engine reads of a lane's base, without a server.
const base = { sql, prep: new PrepService({ practice: new PracticeStore(sql), store: new PrepStore(sql) }), settings: (id: ReturnType<typeof orgId>) => settings.config(id), now: () => Date.now(), warn: (line: string) => process.stderr.write(`${line}\n`) } as unknown as LaneBase;
const engine = new StreakEngine(base, store);
const site = values.site === undefined ? null : await new PracticeStore(sql).siteBySlug(values.site);
if (values.site !== undefined && site === null) {
  process.stderr.write(`No practice site ${values.site}\n`);
  await sql.end();
  process.exit(1);
}
const id = site?.orgId ?? orgId(given!);
const waiting = (await store.run(id, (t) => t.withoutStreak("", 1_000_000))).length;
if (command === "repair") process.stdout.write(`${await engine.repair(id, from!)} days kept\n`);
else if (dryRun) process.stdout.write(`${waiting} learners to work out (dry run: nothing changed)\n`);
else {
  await engine.sweep(id, Number.POSITIVE_INFINITY);
  process.stdout.write(`${waiting} learners worked out\n`);
}
await sql.end();
