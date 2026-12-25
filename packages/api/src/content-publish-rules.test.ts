import { readdirSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { contentTypeOf, readBundle } from "./content-bundle.js";
import { readFolder } from "./content-import.js";
import { PLACEMENT_TIER_ENFORCED, placementTierProblem, PREMIUM_PROBLEMS_LOCKED, publishRefusal, unreadyParts, V11_PUBLISH_READY } from "./content-publish-rules.js";
import type { ManifestTrack } from "./content/types.js";
import { dsaItem, lessonItem, mcqItem, sqlItem } from "./testing/content-fixtures.js";
import { bilingualDsa, bilingualLesson, bilingualMcq, LIBRARY_PICTURE, pictureMcq } from "./testing/content-v11-fixtures.js";
import { samplesZip } from "./testing/samples.js";

/**
 * What publishing refuses although the gates passed (plan D30, P02b;
 * content-publish-rules.ts): v1.1 parts Learn cannot show yet, premium
 * problems before the problem lock, and (switched off) a lesson's tier against
 * its place among the free modules. The launch preview publishes Hinglish and
 * dry runs (kept in the data, the English base shown), so every chapter of
 * content/launch is published.
 */

const LAUNCH = fileURLToPath(new URL("../../../content/launch", import.meta.url));
const NONE = { translations: false, traceVisuals: false, media: false, reserved: false };
const trace = { id: "walk", kind: "dry-run", alt: "The running total after each value of 1 2 3.", data: { schema: "parikshaa.visual/trace@1", input: "3\n1 2 3\n" } };

describe("the publish rules' switches", () => {
  it("are the launch preview's: Hinglish, dry runs and pictures (P20b) publish, the reserved pool too since P44, premium problems wait, placement is not held", () => {
    expect(V11_PUBLISH_READY).toEqual({ translations: true, traceVisuals: true, media: true, reserved: true });
    expect(PREMIUM_PROBLEMS_LOCKED).toBe(false);
    expect(PLACEMENT_TIER_ENFORCED).toBe(false);
  });
});

describe("needs_platform: a part Learn cannot show yet", () => {
  it("publishes an item with pictures since P20b (lane 3A), from the bundle or the library; with the switch off, refuses them", () => {
    const off = { ...V11_PUBLISH_READY, media: false };
    for (const item of [pictureMcq("file"), pictureMcq("media")]) {
      expect(publishRefusal("mcq", item)).toBeNull();
      expect(publishRefusal("mcq", item, { ready: off })).toEqual({
        code: "needs_platform",
        message: "this item has pictures (media); Learn cannot show it yet: publish it without them, or wait for the slice that shows them",
      });
    }
    const library = mcqItem({ images: [{ media: LIBRARY_PICTURE(7), alt: "Sales of the stall by month, as bars." }] });
    expect(publishRefusal("mcq", library)).toBeNull();
    expect(publishRefusal("mcq", library, { ready: off })?.message).toMatch(/^this item has pictures \(images from the library\);/);
    expect(publishRefusal("lesson", lessonItem({ media: [{ key: "split", media: LIBRARY_PICTURE(1), alt: "A table split into two smaller tables." }] }), { ready: off })?.code).toBe("needs_platform");
    expect(publishRefusal("sql-problem", sqlItem({ media: [{ key: "schema", file: "media/schema.png", alt: "The two tables and the key that joins them." }] }), { ready: off })?.code).toBe("needs_platform");
  });

  it("publishes a reserved problem or MCQ since P44, hidden (content-stage-tests.test.ts); with the switch off, refuses it", () => {
    const off = { ...V11_PUBLISH_READY, reserved: false };
    expect(publishRefusal("dsa-problem", dsaItem({ reserved: true }))).toBeNull();
    expect(publishRefusal("dsa-problem", dsaItem({ reserved: true }), { ready: off })).toEqual({
      code: "needs_platform",
      message: "this item has a reserved flag (reserved: true, for checkpoints); Learn cannot show it yet: publish it without them, or wait for the slice that shows them",
    });
    expect(publishRefusal("mcq", mcqItem({ reserved: true }), { ready: off })?.code).toBe("needs_platform");
    expect(publishRefusal("mcq", mcqItem({ reserved: false }), { ready: off })).toBeNull();
  });

  it("publishes Hinglish and traced dry runs now, and would refuse them with their switches off", () => {
    const lesson = bilingualLesson();
    const traced = { ...lesson, sections: lesson.sections.map((s, i) => (i === 1 ? { ...s, visual: trace } : s)) };
    for (const [type, item] of [["dsa-problem", bilingualDsa({ visuals: [trace] })], ["mcq", bilingualMcq()], ["lesson", traced]] as const) {
      expect(publishRefusal(type, item), type).toBeNull();
    }
    expect(unreadyParts("dsa-problem", bilingualDsa({ visuals: [trace] }), NONE)).toEqual(["Hinglish (translations)", "traced dry runs (visuals)"]);
    expect(unreadyParts("lesson", traced, NONE)).toEqual(["Hinglish (translations)", "traced dry runs (visuals)"]);
    // A legacy dry run (frames as a table) is not a traced one.
    expect(unreadyParts("dsa-problem", dsaItem(), NONE)).toEqual([]);
    expect(publishRefusal("mcq", pictureMcq("media", { reserved: true }), { ready: NONE })?.message).toBe(
      "this item has Hinglish (translations), pictures (media), a reserved flag (reserved: true, for checkpoints); Learn cannot show it yet: publish it without them, or wait for the slice that shows them",
    );
  });
});

describe("premium_unsupported: problems have no lock yet (P40)", () => {
  it("refuses a premium DSA, SQL or MCQ item", () => {
    const refusal = { code: "premium_unsupported", message: "premium problems are not locked yet: publish it as public, or wait for the problem lock (P40)" };
    expect(publishRefusal("dsa-problem", dsaItem({ tier: "premium" }))).toEqual(refusal);
    expect(publishRefusal("sql-problem", sqlItem({ tier: "premium" }))).toEqual(refusal);
    expect(publishRefusal("mcq", mcqItem({ tier: "premium" }))).toEqual(refusal);
    expect(publishRefusal("mcq", mcqItem({ tier: "premium" }), { premiumLocked: true })).toBeNull();
  });

  it("refuses a premium lesson with a quiz or hands-on tasks: they would be published as unlocked practice problems", () => {
    const message = (children: string) =>
      `this premium lesson's ${children} would be published as practice problems any learner can open, and problems are not locked yet: publish the lesson as public, or wait for the problem lock (P40)`;
    expect(publishRefusal("lesson", lessonItem({ tier: "premium" }))).toEqual({ code: "premium_unsupported", message: message("3 quiz questions and 1 hands-on task") });
    expect(publishRefusal("lesson", lessonItem({ tier: "premium", hands_on: [] }))?.message).toBe(message("3 quiz questions"));
    expect(publishRefusal("lesson", lessonItem({ tier: "premium", quiz: [lessonItem().quiz[0]], hands_on: undefined }))?.message).toBe(message("1 quiz question"));
    expect(publishRefusal("lesson", lessonItem({ tier: "premium", quiz: [] }))?.message).toBe(message("1 hands-on task"));
    // With neither (the schema asks for a quiz, so only a lesson read some other way), it publishes as before: its lock is the track's free modules.
    expect(publishRefusal("lesson", lessonItem({ tier: "premium", quiz: [], hands_on: [] }))).toBeNull();
    expect(publishRefusal("lesson", lessonItem({ tier: "premium", quiz: [], hands_on: undefined }))).toBeNull();
    // A public lesson's children publish; so do a premium lesson's once problems can be locked.
    expect(publishRefusal("lesson", lessonItem())).toBeNull();
    expect(publishRefusal("lesson", lessonItem({ tier: "premium" }), { premiumLocked: true })).toBeNull();
    // What Learn cannot show is still said first.
    expect(publishRefusal("lesson", lessonItem({ tier: "premium", reserved: true, media: [{ key: "split", media: LIBRARY_PICTURE(1), alt: "A table split into two smaller tables." }] }), { ready: NONE })?.code).toBe("needs_platform");
  });
});

describe("placement_tier: a lesson's tier against its place (D24), switched off", () => {
  const track: ManifestTrack = { slug: "os-basics", title: "OS", description: "Processes, threads and memory.", modules: ["Processes", "Memory", "Files"], free_modules: 2 };
  const at = (module: string, tier: string) => lessonItem({ tier, placement: [{ track: "os-basics", module, position: 0 }] });

  it("finds a premium lesson inside the free modules and a public one after them", () => {
    expect(placementTierProblem(at("Memory", "premium"), [track])).toBe('a premium lesson inside the free modules: module "Memory" is module 2 of track os-basics, whose first 2 are free; make it public, or place it after them');
    expect(placementTierProblem(at("Files", "public"), [track])).toBe(
      'a public lesson after the free modules: module "Files" is module 3 of track os-basics, whose first 2 are free, so Learn locks it for learners without Plus; make it premium, or place it in a free module',
    );
    expect(placementTierProblem(at("Processes", "public"), [track])).toBeNull();
    expect(placementTierProblem(at("Files", "premium"), [track])).toBeNull();
    // No free_modules in the manifest, or a module it does not list: nothing to hold the lesson to.
    const { free_modules: _, ...noFree } = track;
    expect(placementTierProblem(at("Files", "public"), [noFree])).toBeNull();
    expect(placementTierProblem(at("Threads", "public"), [track])).toBeNull();
  });

  it("refuses only when switched on: free_modules is per stage bundle until P38", () => {
    const manifest = { tracks: [track] };
    expect(publishRefusal("lesson", at("Files", "public"), { manifest })).toBeNull();
    expect(publishRefusal("lesson", at("Files", "public"), { manifest, placementEnforced: true })?.code).toBe("placement_tier");
    expect(publishRefusal("lesson", at("Processes", "public"), { manifest, placementEnforced: true })).toBeNull();
  });
});

describe("the repository's content", () => {
  // The repo import (content-import.ts) publishes through ContentUploads.publish: every chapter must go live.
  it("refuses nothing in content/launch: every stage's items publish", () => {
    const stages = readdirSync(LAUNCH).filter((s) => /^S\d+$/.test(s)).sort();
    expect(stages).toEqual(expect.arrayContaining(["S0", "S1", "S2", "S3", "S4", "S5"]));
    let count = 0;
    for (const stage of stages) {
      const { bundle } = readFolder(join(LAUNCH, stage));
      for (const b of bundle.items) {
        const type = contentTypeOf(b.item);
        expect(type, `${stage}/${b.file}`).not.toBeNull();
        expect(publishRefusal(type!, b.item, { manifest: bundle.manifest }), `${stage}/${b.file}`).toBeNull();
        count++;
      }
    }
    expect(count).toBeGreaterThanOrEqual(1079);
  }, 120_000);

  // Open issue for the owner: these samples are premium problems, and premium lessons whose quiz (and hands-on
  // task) would be unlocked problems, refused until the problem lock (P40).
  it("refuses only the premium problems and premium lessons among the samples", () => {
    const bundle = readBundle(samplesZip());
    const refused = bundle.items.flatMap((b) => {
      const r = publishRefusal(contentTypeOf(b.item)!, b.item, { manifest: bundle.manifest });
      return r === null ? [] : [`${r.code} ${(b.item as { slug: string }).slug}`];
    });
    expect(refused.sort()).toEqual([
      "premium_unsupported apt-logical-circular-seating",
      "premium_unsupported cn-dns-resolution",
      "premium_unsupported dbms-transaction-isolation",
      "premium_unsupported lang-c-strings-null-terminator",
      "premium_unsupported lang-cpp-vector-and-iterators",
      "premium_unsupported lang-java-hashmap-basics",
      "premium_unsupported lang-javascript-event-loop",
      "premium_unsupported lang-python-generators",
      "premium_unsupported lld-strategy-pattern",
      "premium_unsupported ood-composition-over-inheritance",
      "premium_unsupported os-deadlock-conditions",
      "premium_unsupported sql-cab-running-fare",
      "premium_unsupported sql-club-mentor-chain",
      "premium_unsupported sql-metro-recharge-having",
      "premium_unsupported sql-monthly-growth-with-gaps",
    ]);
  });
});
