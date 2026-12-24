import { orgId } from "@parikshaa/core";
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
 *   DATABASE_URL=… node packages/api/dist/learn-streak-cli.js repair <org> <YYYY-MM-DD>    keep the days since then that have no row
 *
 * Safe to run twice and beside the server. A day staff set is never touched.
 */
const [command, org, arg] = process.argv.slice(2);
const url = process.env["DATABASE_URL"];
if (url === undefined || url === "" || org === undefined || !(command === "backfill" || (command === "repair" && /^\d{4}-\d{2}-\d{2}$/.test(arg ?? "")))) {
  process.stderr.write("usage: DATABASE_URL=… learn-streak-cli backfill <org> [--dry-run] | repair <org> <YYYY-MM-DD>\n");
  process.exit(2);
}
const sql = connect(url, { max: 2 });
const settings = new LearnSettings({ store: new LearnSettingsStore(sql) });
const store = new LearnBadgesStore(sql);
// What the engine reads of a lane's base, without a server.
const base = { sql, prep: new PrepService({ practice: new PracticeStore(sql), store: new PrepStore(sql) }), settings: (id: ReturnType<typeof orgId>) => settings.config(id), now: () => Date.now(), warn: (line: string) => process.stderr.write(`${line}\n`) } as unknown as LaneBase;
const engine = new StreakEngine(base, store);
const id = orgId(org);
const waiting = (await store.run(id, (t) => t.withoutStreak("", 1_000_000))).length;
if (command === "repair") process.stdout.write(`${await engine.repair(id, arg!)} days kept\n`);
else if (arg === "--dry-run") process.stdout.write(`${waiting} learners to work out\n`);
else {
  await engine.sweep(id, Number.POSITIVE_INFINITY);
  process.stdout.write(`${waiting} learners worked out\n`);
}
await sql.end();
