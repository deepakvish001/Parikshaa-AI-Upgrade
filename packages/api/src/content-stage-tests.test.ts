import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import type { PGlite } from "@electric-sql/pglite";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { orgId, type OrgId } from "@parikshaa/core";
import { ContentStore, IdentityStore, pgliteExecutor, PracticeStore, practiceLearner, practiceStaff, PrepStore } from "@parikshaa/store";
import { formatReport, importStages } from "./content-import.js";
import { reprojectLive } from "./content-reproject.js";
import { ContentUploads } from "./content-uploads.js";
import { dsaItem, fakeRunner, MANIFEST, storyMcq } from "./testing/content-fixtures.js";
import { DSA_CP_TRACK_V11 } from "./testing/content-v11-fixtures.js";
import { freshDatabase } from "./testing/harness.js";

/**
 * The timed tests of a stage's manifest through the repository's import (P44; content-stage-tests.ts): the reserved
 * items live and hidden, the tests in place after them, the same on a second run, and one that lacks a problem left out
 * with a warning.
 */

const ORG: OrgId = orgId("parikshaa");
const actor = { orgId: ORG, id: "content-import", name: "Content import from the repository" };
let db: PGlite;
let content: ContentStore;
let practice: PracticeStore;
let prep: PrepStore;
let uploads: ContentUploads;
let tmp: string;

beforeEach(async () => {
  db = await freshDatabase();
  const sql = pgliteExecutor(db);
  await new IdentityStore(sql).createOrganisation(ORG, "Parikshaa");
  practice = new PracticeStore(sql);
  await practice.saveSite({ orgId: ORG, slug: "demo", title: "Parikshaa demo", welcome: "", open: true });
  await db.exec("SET ROLE parikshaa_app");
  content = new ContentStore(sql);
  prep = new PrepStore(sql);
  uploads = new ContentUploads({ store: content, practice, prep, run: fakeRunner().run });
  tmp = mkdtempSync(join(tmpdir(), "stage-tests-"));
});
afterEach(async () => {
  await db.close();
  rmSync(tmp, { recursive: true, force: true });
});

type Item = { readonly slug: string } & Record<string, unknown>;
const reserved = (n: number, over: Record<string, unknown> = {}): Item => ({ ...storyMcq(n), reserved: true, ...over }) as Item;
/** A practice problem of the course, so that the bundle makes its track. */
const placed = dsaItem({ placement: [{ track: "dsa-cp", module: "How to learn", position: 1 }] }) as unknown as Item;
const TEST = { id: "checkpoint-s0", title: "S0 test: first programs", after_module: "First program and first mistakes", minutes: 120, pass_percent: 80, sets: [["apt-story-0", "apt-story-1"], ["apt-story-2", "apt-story-3"]] };
const SETS = [["apt-story-0", "apt-story-1"], ["apt-story-2", "apt-story-3"]];

function folder(name: string, items: readonly Item[], tests: readonly object[]): string {
  const dir = join(tmp, name);
  const { checkpoints: _c, stages: _s, translations, ...track } = DSA_CP_TRACK_V11;
  const { stages: _t, ...hg } = translations["hi-Latn"];
  const manifest = {
    ...MANIFEST,
    bundle_id: `stage-tests-${name.toLowerCase()}`,
    text_language: "en",
    tracks: [{ ...track, ...(tests.length === 0 ? {} : { checkpoints: tests }), translations: { "hi-Latn": { ...hg, checkpoints: tests.map((t) => ({ id: (t as { id: string }).id, title: "S0 test: pehle program" })) } } }],
  };
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "manifest.json"), JSON.stringify({ schema: "parikshaa.content/bundle@1", manifest }));
  for (const item of items) {
    mkdirSync(join(dir, item.slug), { recursive: true });
    writeFileSync(join(dir, item.slug, "item.json"), JSON.stringify(item));
  }
  return dir;
}
const run = (dir: string, publish = true) => importStages({ uploads, actor, folders: [dir], publish, gates: "produce", wait: { ms: 0, tries: 2 }, sleep: async () => undefined });
const slugOf = async () => new Map((await practice.problemBriefs(practiceStaff(ORG))).map((p) => [p.id, p.slug]));
const stamp = async () => (await db.query<{ n: number; at: string }>(`SELECT count(*)::int AS n, max(updated_at)::text AS at FROM prep_checkpoints`)).rows[0]!;
const asOwner = async <T>(fn: () => Promise<T>): Promise<T> => {
  await db.exec("RESET ROLE");
  try {
    return await fn();
  } finally {
    await db.exec("SET ROLE parikshaa_app");
  }
};
const pool = [0, 1, 2, 3].map((n) => reserved(n));

describe("a stage's timed tests through the import", () => {
  it("puts the reserved items live and hidden, then the tests, in both languages", async () => {
    const report = await run(folder("S0", [placed, ...pool], [TEST]));
    expect(report.stages[0]!.items.filter((i) => !i.live)).toEqual([]);
    expect(report).toMatchObject({ ok: true, stages: [{ published: 5, stageTests: { saved: ["checkpoint-s0"], warnings: [] } }] });
    expect(formatReport(report)).toContain("stage tests in place: checkpoint-s0");

    const briefs = await practice.problemBriefs(practiceStaff(ORG));
    expect(briefs.map((p) => [p.slug, p.published, p.reserved === true]).sort()).toEqual([...SETS.flat().map((s) => [s, false, true]), ["list-total", true, false]]);
    expect((await practice.problemBriefs(practiceLearner(ORG, null))).map((p) => p.slug)).toEqual(["list-total"]);
    const [test, ...more] = await content.stageTests.tests(ORG);
    expect(more).toEqual([]);
    expect(test).toMatchObject({ id: "checkpoint-s0", track: "dsa-cp", stage: "S0", title: "S0 test: first programs", texts: { textLanguage: "en", titles: { "hi-Latn": "S0 test: pehle program" } }, minutes: 120, passPercent: 80 });
    const slugs = await slugOf();
    expect(test!.sets.map((set) => set.map((id) => slugs.get(id)))).toEqual(SETS);
  });

  it("changes nothing on a second run where every item is unchanged, takes a test's change with it, and keeps the flag when texts are written again", async () => {
    await run(folder("S0", [placed, ...pool], [TEST]));
    const before = await asOwner(stamp);
    const again = await run(folder("S0", [placed, ...pool], [TEST]));
    expect(again.stages[0]!.items.map((i) => [i.status, i.live])).toEqual(Array.from({ length: 5 }, () => ["skipped", true]));
    expect(again.stages[0]!.stageTests).toEqual({ saved: ["checkpoint-s0"], warnings: [] });
    expect(await asOwner(stamp)).toEqual(before);

    await run(folder("S0", [placed, ...pool], [{ ...TEST, minutes: 90 }]));
    expect(await content.stageTests.tests(ORG)).toMatchObject([{ id: "checkpoint-s0", minutes: 90 }]);

    // A row whose text is not as publishing writes it now is written again; it stays reserved and hidden.
    await asOwner(() => db.query(`UPDATE practice_problems SET translations = '{"hi-Latn": {"title": "x", "stem": "x", "editorial": "x", "hint": ""}}' WHERE slug = 'apt-story-0'`));
    const written = await reprojectLive({ content, practice, prep, orgId: ORG, dryRun: false, force: true });
    expect(written.problems.rewritten).toBeGreaterThan(0);
    expect((await practice.problemBriefs(practiceStaff(ORG))).filter((p) => p.reserved === true && !p.published)).toHaveLength(4);
  });

  it("leaves a test out, and says why, while a problem of it is not live or not reserved", async () => {
    // Kept as drafts by a run that did not publish.
    await run(folder("DRAFTS", [pool[2]!, pool[3]!], []), false);
    const open = { ...storyMcq(1) } as unknown as Item;
    const second = { ...TEST, id: "checkpoint-s0-2", sets: [["apt-story-0"], ["apt-story-1"]] };
    const report = await run(folder("S0", [placed, pool[0]!, open], [TEST, second]));
    expect(report.stages[0]!.stageTests).toEqual({
      saved: [],
      warnings: [
        "stage test checkpoint-s0 is left out: 2 of its 4 problems are not on the site (apt-story-2, apt-story-3): publish them, then import the stage again",
        "stage test checkpoint-s0-2 is left out: 1 of its 2 problems is not reserved, so learners meet it in Practice (apt-story-1): give each reserved: true in a new version",
      ],
    });
    expect(formatReport(report)).toContain("WARN stage test checkpoint-s0 is left out");
    expect(await content.stageTests.tests(ORG)).toEqual([]);

    // The stage whole, the open one reserved in a new version: hidden from now on, and both tests in place.
    const fixed = await run(folder("S0", [placed, pool[0]!, reserved(1, { version: 2 }), pool[2]!, pool[3]!], [TEST, second]));
    expect(fixed).toMatchObject({ ok: true, stages: [{ stageTests: { saved: ["checkpoint-s0", "checkpoint-s0-2"], warnings: [] } }] });
    expect((await practice.problemBriefs(practiceLearner(ORG, null))).map((p) => p.slug)).toEqual(["list-total"]);
    // And back again: a version without the flag is an ordinary problem.
    await run(folder("OPEN", [{ ...storyMcq(1), version: 3 } as unknown as Item], []));
    expect((await practice.problemBriefs(practiceLearner(ORG, null))).map((p) => p.slug).sort()).toEqual(["apt-story-1", "list-total"]);
  });

  it("answers the console's publish with the tests too, and nothing of them for a manifest without one", async () => {
    const { readFolder } = await import("./content-import.js");
    const up = async (dir: string) => {
      const read = readFolder(dir);
      const { id } = await uploads.importBundle(actor, read.bundle, { name: "x", bytes: read.bytes }, { gates: "produce" });
      await uploads.idle(ORG);
      return id;
    };
    const id = await up(folder("S0", [placed, ...pool], [TEST]));
    // Some of it first: the test waits for the rest.
    const some = await uploads.publish(actor, id, [{ namespace: "problem", slug: "list-total" }, { namespace: "problem", slug: "apt-story-0" }]);
    expect(some.stageTests).toMatchObject({ saved: [], warnings: [expect.stringContaining("3 of its 4 problems are not on the site")] });
    expect((await uploads.publish(actor, id)).stageTests).toEqual({ saved: ["checkpoint-s0"], warnings: [] });
    // Published again there is nothing to publish, and an older upload does not get to change the tests.
    expect(await uploads.publish(actor, id)).not.toHaveProperty("stageTests");
    expect(await uploads.publish(actor, await up(folder("PLAIN", [storyMcq(4) as unknown as Item], [])))).not.toHaveProperty("stageTests");
  });
});
