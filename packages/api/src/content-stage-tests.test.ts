import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import type { PGlite } from "@electric-sql/pglite";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { orgId, type OrgId } from "@parikshaa/core";
import { ContentStore, IdentityStore, pgliteExecutor, PracticeStore, practiceLearner, practiceStaff, PrepStore } from "@parikshaa/store";
import { formatReport, importStages } from "./content-import.js";
import { CURRICULA } from "./content/curricula.js";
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
const S1_MODULE = CURRICULA["dsa-cp"]!.stages.find((s) => s.id === "S1")!.modules[0]!.slug;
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

  it("keeps what kind each is, a practice contest with its one set among them, and takes a change of kind", async () => {
    const contest = { ...TEST, id: "contest-s0-1", title: "Practice contest S0, round 1", kind: "contest", sets: [SETS[1]] };
    const report = await run(folder("S0", [placed, ...pool], [{ ...TEST, sets: [SETS[0]] }, contest]));
    expect(report.stages[0]!.stageTests).toEqual({ saved: ["checkpoint-s0", "contest-s0-1"], warnings: [] });
    const kinds = async () => (await content.stageTests.tests(ORG)).map((t) => [t.id, t.kind, t.sets.length]);
    expect(await kinds()).toEqual([["checkpoint-s0", "test", 1], ["contest-s0-1", "contest", 1]]);
    await run(folder("S0", [placed, ...pool], [{ ...TEST, sets: [SETS[0]] }, { ...contest, kind: "test" }]));
    expect(await kinds()).toEqual([["checkpoint-s0", "test", 1], ["contest-s0-1", "test", 1]]);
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

  it("closes a test whose problem lost its flag, and opens it again with the flag", async () => {
    await run(folder("S0", [placed, ...pool], [TEST]));
    const open = async () => (await content.stageTests.tests(ORG)).map((t) => t.id);
    expect(await open()).toEqual(["checkpoint-s0"]);
    // By a bundle that says nothing of tests, then by the stage's own.
    await run(folder("FIX", [{ ...storyMcq(1), version: 2 } as unknown as Item], []));
    expect(await open()).toEqual([]);
    const report = await run(folder("S0", [placed, pool[0]!, { ...storyMcq(1), version: 2 } as unknown as Item, pool[2]!, pool[3]!], [TEST]));
    expect(report.stages[0]!.stageTests).toEqual({ saved: [], warnings: [expect.stringMatching(/^stage test checkpoint-s0 is left out: 1 of its 4 problems is not reserved.* \(it is closed until then\)$/)] });
    expect(await open()).toEqual([]);
    await run(folder("S0", [placed, pool[0]!, reserved(1, { version: 3 }), pool[2]!, pool[3]!], [TEST]));
    expect(await open()).toEqual(["checkpoint-s0"]);
  });

  it("keeps a test as it was while its new version waits for a problem", async () => {
    await run(folder("S0", [placed, ...pool], [TEST]));
    const report = await run(folder("S0", [placed, ...pool], [{ ...TEST, minutes: 90, sets: [["apt-story-0", "apt-story-9"], ["apt-story-2"]] }]));
    expect(report.stages[0]!.stageTests).toEqual({ saved: [], warnings: [expect.stringMatching(/1 of its 3 problems is not on the site \(apt-story-9\).* \(it stays as it was before\)$/)] });
    expect(await content.stageTests.tests(ORG)).toMatchObject([{ id: "checkpoint-s0", minutes: 120 }]);
  });

  it("closes a test its stage's manifest names no more, never another stage's, and opens it again when it is back", async () => {
    await run(folder("S0", [placed, ...pool], [TEST]));
    // Another stage's, as its own import wrote it.
    const [s0] = await content.stageTests.tests(ORG);
    const { track: _, texts: __, ...same } = s0!;
    await content.stageTests.saveTests(ORG, [{ ...same, id: "checkpoint-s1", afterModule: S1_MODULE, stage: "S1", position: 900, textLanguage: "en", titles: {} }]);
    const ids = async () => (await content.stageTests.tests(ORG)).map((t) => t.id);
    expect(await ids()).toEqual(["checkpoint-s0", "checkpoint-s1"]);
    // A bundle that says nothing of tests closes none.
    await run(folder("PLAIN", [storyMcq(5) as unknown as Item], []));
    expect(await ids()).toEqual(["checkpoint-s0", "checkpoint-s1"]);
    const renamed = await run(folder("S0", [placed, ...pool], [{ ...TEST, id: "checkpoint-s0-new" }]));
    expect(renamed.stages[0]!.stageTests).toEqual({ saved: ["checkpoint-s0-new"], warnings: [], retired: ["checkpoint-s0"] });
    expect(formatReport(renamed)).toContain("stage tests closed, as the manifest names them no more: checkpoint-s0");
    expect(await ids()).toEqual(["checkpoint-s0-new", "checkpoint-s1"]);
    // Its row stays, for the attempts at it.
    expect(await content.stageTests.test(ORG, "checkpoint-s0")).toMatchObject({ id: "checkpoint-s0" });
    // Run again it has nothing to close; and back in the manifest it is open again.
    expect((await run(folder("S0", [placed, ...pool], [{ ...TEST, id: "checkpoint-s0-new" }]))).stages[0]!.stageTests).toEqual({ saved: ["checkpoint-s0-new"], warnings: [] });
    expect((await run(folder("S0", [placed, ...pool], [TEST]))).stages[0]!.stageTests).toEqual({ saved: ["checkpoint-s0"], warnings: [], retired: ["checkpoint-s0-new"] });
    expect(await ids()).toEqual(["checkpoint-s0", "checkpoint-s1"]);
  });

  it("does not let an older upload's leftover draft bring back the older tests", async () => {
    const { readFolder } = await import("./content-import.js");
    const up = async (dir: string) => {
      const read = readFolder(dir);
      const { id } = await uploads.importBundle(actor, read.bundle, { name: "x", bytes: read.bytes }, { gates: "produce" });
      await uploads.idle(ORG);
      return id;
    };
    const old = await up(folder("OLD", [placed, ...pool, storyMcq(5) as unknown as Item], [TEST]));
    await uploads.publish(actor, old, ["list-total"].map((slug) => ({ namespace: "problem" as const, slug })));
    await uploads.publish(actor, old, SETS.flat().map((slug) => ({ namespace: "problem" as const, slug })));
    await new Promise((r) => setTimeout(r, 5));
    const next = await up(folder("NEXT", [storyMcq(6) as unknown as Item], [{ ...TEST, minutes: 90 }]));
    expect((await uploads.publish(actor, next)).stageTests).toEqual({ saved: ["checkpoint-s0"], warnings: [] });
    // The draft left of the first goes live; its word on the test does not.
    const left = await uploads.publish(actor, old);
    expect(left.published.map((p) => p.slug)).toEqual(["apt-story-5"]);
    expect(left.stageTests).toEqual({ saved: [], warnings: ["stage test checkpoint-s0 is left as it is: a newer upload has said what it is"] });
    expect(await content.stageTests.tests(ORG)).toMatchObject([{ minutes: 90 }]);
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
