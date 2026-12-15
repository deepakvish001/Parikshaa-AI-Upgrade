import { parseArgs } from "node:util";
import { connect, PracticeStore, PrepStore } from "@parikshaa/store";

/**
 * Hide a starter pack a site took in, or show it again: its track, its lessons and its problems at once, nothing
 * deleted (learners' submissions, progress and comments stay). For the theory MCQs of `cs-fundamentals`, which the
 * owner took back on 15 Dec 2026 (only coding problems and the chapters' own MCQs stay on Learn):
 *
 *   node packages/api/dist/practice-pack-cli.js --site demo --pack cs-fundamentals --hide
 *   node packages/api/dist/practice-pack-cli.js --site demo --pack cs-fundamentals --show
 *
 * --show is not an exact undo: it publishes every lesson and problem in the track, including any staff had unpublished
 * by hand before --hide (nothing records which those were). Unpublish those again under Practice afterwards.
 *
 * On the API's machine (staging: the VM, once Deploy API (VM) has shipped this commit), inside the running API's
 * container with its own DATABASE_URL (the runtime role: row-level security applies), as content-import-vm.sh does:
 *
 *   cd ~/parikshaa && sudo docker compose --env-file /etc/parikshaa.env -f docker-compose.yml -f deploy/vm/external-db.yml \
 *     exec -T api node packages/api/dist/practice-pack-cli.js --site demo --pack cs-fundamentals --hide
 */

const { values } = parseArgs({
  options: {
    site: { type: "string" },
    pack: { type: "string" },
    hide: { type: "boolean", default: false },
    show: { type: "boolean", default: false },
  },
});

const fail = (message: string): never => {
  process.stderr.write(`${message}\n`);
  process.exit(1);
};

const url = process.env["DATABASE_URL"] ?? fail("DATABASE_URL is not set");
const site = values.site ?? fail("--site is required (the practice site's address, such as demo)");
const pack = values.pack ?? fail("--pack is required (the pack's track, such as cs-fundamentals)");
if (values.hide === values.show) fail("Give exactly one of --hide or --show");

const sql = connect(url, { max: 1 });
try {
  const found = (await new PracticeStore(sql).siteBySlug(site)) ?? fail(`No practice site ${site}`);
  const done = await new PrepStore(sql).setTrackContentPublished(found.orgId, pack, values.show);
  if (done === null) fail(`Site ${site} has no track ${pack}: nothing changed`);
  process.stdout.write(`${values.show ? "shown" : "hidden"}: track ${pack}, ${done!.lessons} lessons, ${done!.problems} problems on ${site}\n`);
  if (values.show) process.stdout.write("Every lesson and problem in the track is now published, including any unpublished by hand before: unpublish those again under Practice.\n");
} catch (error) {
  fail(error instanceof Error ? error.message : String(error));
} finally {
  await sql.end();
}
