import { readFileSync } from "node:fs";
import { strToU8 } from "fflate";
import { describe, expect, it } from "vitest";
import { checkpointSlugs, contentHash, filesBundle, manifestProblems, schemaProblems } from "./content-bundle.js";
import { imgMarkers } from "./content-media-refs.js";
import { ruleProblems } from "./content-rules.js";
import { dsaItem, lessonItem, MANIFEST, mcqItem, sqlItem } from "./testing/content-fixtures.js";
import { bilingualDsa, bilingualLesson, bilingualMcq, DSA_CP_TRACK_V11, FIGURE_FILES, LIBRARY_PICTURE, MANIFEST_CHECKPOINTS, pictureMcq } from "./testing/content-v11-fixtures.js";

/**
 * The rest of CONTENT-FORMAT v1.1 (plan P02b): pictures (F3 §3.2: `media[]`,
 * `[[img:key]]`, MCQ `images[]` by file or library picture, the hash folding
 * picture files in), the D20 fields (`expected_from`, `reserved`,
 * `glossary`, a hands-on test's `group`, manifest `stages` and
 * `checkpoints`), at gates 1 and 2. Publishing what Learn cannot show yet is
 * content-publish-rules.test.ts; the validator's verdicts, content-kit.test.ts.
 */

const BOTH = { languages: ["en", "hi-Latn"] } as const;
const doc = (manifest: unknown) => ({ schema: "parikshaa.content/bundle@1", manifest });
const messages = (manifest: unknown) => manifestProblems(doc(manifest)).map((p) => p.message);
const withTrack = (patch: Record<string, unknown>) => ({ ...MANIFEST_CHECKPOINTS, tracks: [MANIFEST.tracks[0], { ...DSA_CP_TRACK_V11, ...patch }] });
const checkpoint = DSA_CP_TRACK_V11.checkpoints[0]!;
/** A launch stage's manifest (content/launch/S<n>/manifest.json): the dsa-cp track with that stage's modules only. */
const launchManifest = (stage: string) =>
  (JSON.parse(readFileSync(new URL(`../../../content/launch/${stage}/manifest.json`, import.meta.url), "utf8")) as { manifest: { tracks: { slug: string; checkpoints?: unknown; translations?: unknown }[] } & Record<string, unknown> }).manifest;

describe("pictures (F3 §3.2)", () => {
  it("takes an MCQ whose stem and options are pictures, from the bundle or the library, in both languages", () => {
    for (const from of ["file", "media"] as const) {
      expect(schemaProblems("mcq", pictureMcq(from)), from).toEqual([]);
      expect(ruleProblems("mcq", pictureMcq(from), BOTH), from).toEqual({ errors: [], warnings: [expect.stringMatching(/^languages: en \d+ words, hi-Latn \d+ words$/)] });
    }
    expect(imgMarkers(pictureMcq("file")).map((m) => `${m.at} ${m.key}`)).toEqual(["stem series", "options[0] opt-a", "options[1] opt-b", "options[2] opt-c", "options[3] opt-d"]);
  });

  it("takes media on every Learn type, at most 20, each one a file or a library picture", () => {
    const picture = { key: "fig", file: "media/fig.png", alt: "A figure the statement talks about." };
    expect(schemaProblems("dsa-problem", dsaItem({ media: [picture] }))).toEqual([]);
    expect(schemaProblems("sql-problem", sqlItem({ media: [picture] }))).toEqual([]);
    expect(schemaProblems("lesson", lessonItem({ media: [picture] }))).toEqual([]);
    expect(schemaProblems("mcq", mcqItem({ media: [{ ...picture, caption: "Shown under it.", brief: "Draw a square with a dot." }] }))).toEqual([]);
    expect(schemaProblems("mcq", mcqItem({ media: [{ ...picture, media: LIBRARY_PICTURE(1) }] })).join("\n")).toMatch(/media\[0\]: must match exactly one schema in oneOf/);
    expect(schemaProblems("mcq", mcqItem({ media: [{ key: "fig", alt: picture.alt, brief: "Draw it." }] })).join("\n")).toMatch(/media\[0\]: must match exactly one schema in oneOf/);
    expect(schemaProblems("mcq", mcqItem({ media: [{ ...picture, file: "../outside.png" }] })).join("\n")).toMatch(/media\[0\]\.file: must match pattern/);
    expect(schemaProblems("mcq", mcqItem({ media: [{ key: "fig", media: "not-a-sha", alt: picture.alt }] })).join("\n")).toMatch(/media\[0\]\.media: must match pattern/);
    expect(schemaProblems("mcq", mcqItem({ media: Array.from({ length: 21 }, (_, i) => ({ ...picture, key: `fig-${i}` })) }))).toEqual(["media: must NOT have more than 20 items"]);
  });

  it("takes an MCQ's images as bundle files or library pictures, never both, at most 4; gate 2 passes them since the upload keeps pictures (P18)", () => {
    const alt = "Sales of the stall by month, as bars.";
    expect(schemaProblems("mcq", mcqItem({ images: [{ file: "chart.png", alt }] }))).toEqual([]);
    expect(schemaProblems("mcq", mcqItem({ images: [{ media: LIBRARY_PICTURE(9), alt }] }))).toEqual([]);
    expect(schemaProblems("mcq", mcqItem({ images: [{ file: "chart.png", media: LIBRARY_PICTURE(9), alt }] })).join("\n")).toMatch(/images\[0\]: must match exactly one schema in oneOf/);
    expect(schemaProblems("mcq", mcqItem({ images: [{ alt }] })).join("\n")).toMatch(/images\[0\]: must match exactly one schema in oneOf/);
    expect(schemaProblems("mcq", mcqItem({ images: Array.from({ length: 5 }, (_, i) => ({ file: `c${i}.png`, alt })) }))).toEqual(["images: must NOT have more than 4 items"]);
    for (const image of [{ file: "chart.png", alt }, { media: LIBRARY_PICTURE(9), alt }]) {
      expect(ruleProblems("mcq", mcqItem({ images: [image] })).errors).toEqual([]);
    }
  });

  it("holds every [[img:key]] to a picture in media, each key once; a marker in code is text", () => {
    const { translations: _, ...item } = pictureMcq("media");
    expect(ruleProblems("mcq", { ...item, explanation: `${item.explanation}\n\n[[img:opt-e]]` }).errors).toEqual(["explanation: [[img:opt-e]] names no picture in media (its keys: series, opt-a, opt-b, opt-c, opt-d)"]);
    expect(ruleProblems("dsa-problem", dsaItem({ hints: ["Look at [[img:grid]] first, then count.", ...dsaItem().hints.slice(1)] })).errors).toEqual(["hints[0]: [[img:grid]] names no picture in media (the item has none)"]);
    expect(ruleProblems("mcq", { ...item, media: [...item.media, item.media[0]] }).errors).toEqual(["media: the key series twice (each picture has its own key)"]);
    const quoted = "The marker is written `[[img:key]]`, and in a block:\n\n```\n[[img:other]]\n```";
    expect(ruleProblems("lesson", lessonItem({ sections: lessonItem().sections.map((s, i) => (i === 1 ? { ...s, body: `${s.body}\n\n${quoted}` } : s)) })).errors).toEqual([]);
    // Code fields are never Markdown.
    expect(imgMarkers(dsaItem({ solutions: [{ role: "reference", lang: "python", src: 'print("[[img:x]]")' }] }))).toEqual([]);
  });

  it("matches a translation's pictures by key and an MCQ's images by file or library picture", () => {
    const item = pictureMcq("file");
    const hi = item.translations["hi-Latn"];
    const bad = { ...item, translations: { "hi-Latn": { ...hi, media: [...hi.media, { key: "opt-e", alt: "Option E: koi aur square." }] } } };
    expect(ruleProblems("mcq", bad).errors).toEqual(["translations.hi-Latn.media[5]: the item has no entry with key opt-e"]);
    expect(schemaProblems("mcq", { ...item, translations: { "hi-Latn": { ...hi, media: [{ key: "series", file: "media/hi.png" }] } } }).join("\n")).toMatch(/unknown field "file"/);
    const alt = "Sales of the stall by month, as bars.";
    const images = mcqItem({ images: [{ file: "chart.png", alt }, { media: LIBRARY_PICTURE(3), alt: "Two stalls side by side, as bars." }] });
    const mirrored = { ...images, translations: { "hi-Latn": { title: "Aam ke do dher", images: [{ media: LIBRARY_PICTURE(3), alt: "Do thele saath saath, bars me." }, { file: "chart.png", alt: "Thele ki mahine bhar ki bikri, bars me." }] } } };
    expect(schemaProblems("mcq", mirrored)).toEqual([]);
    expect(ruleProblems("mcq", mirrored).errors.filter((e) => e.startsWith("translations"))).toEqual(["translations.hi-Latn.stem missing", "translations.hi-Latn.options missing", "translations.hi-Latn.explanation missing", "translations.hi-Latn.distractors missing"]);
    const wrong = { ...mirrored, translations: { "hi-Latn": { ...mirrored.translations["hi-Latn"], images: [{ file: "other.png", alt: "Koi aur picture." }] } } };
    expect(ruleProblems("mcq", wrong).errors).toContain("translations.hi-Latn.images[0]: the item has no entry with file other.png");
  });
});

describe("the content hash with pictures (F3-A17, VF27)", () => {
  const bundle = (pictures: Record<string, Uint8Array>, item: unknown) =>
    filesBundle(new Map<string, Uint8Array>([["manifest.json", strToU8(JSON.stringify(doc(MANIFEST)))], ["aptitude/next.json", strToU8(JSON.stringify(item))], ...Object.entries(pictures).map(([p, b]) => [`aptitude/${p}`, b] as [string, Uint8Array])]));
  const hashOf = (pictures: Record<string, Uint8Array>, item: unknown) => {
    const b = bundle(pictures, item);
    return contentHash(b.items[0]!.item, { assets: b.assets, file: b.items[0]!.file });
  };

  it("folds in each picture file's own SHA-256, so a new picture under the same JSON is new content", () => {
    const item = pictureMcq("file");
    const first = hashOf(FIGURE_FILES, item);
    expect(first).not.toBe(contentHash(item));
    expect(hashOf({ ...FIGURE_FILES }, item)).toBe(first);
    expect(hashOf({ ...FIGURE_FILES, "media/next-figure-opt-b.png": new Uint8Array([1, 2, 3]) }, item)).not.toBe(first);
    // A picture missing from the bundle is folded in as missing (the picture gates, P05, say so).
    const { "media/next-figure-opt-b.png": _, ...fewer } = FIGURE_FILES;
    expect(hashOf(fewer, item)).not.toBe(first);
    const images = mcqItem({ images: [{ file: "media/next-figure-series.png", alt: "The series of four squares." }] });
    expect(hashOf(FIGURE_FILES, images)).not.toBe(contentHash(images));
  });

  it("is unchanged for an item without a picture file: library pictures and every item before v1.1", () => {
    for (const item of [pictureMcq("media"), mcqItem({ images: [{ media: LIBRARY_PICTURE(2), alt: "The series of four squares." }] }), dsaItem(), bilingualLesson()]) {
      expect(hashOf(FIGURE_FILES, item)).toBe(contentHash(item));
    }
  });
});

describe("the D20 fields", () => {
  it("takes expected_from, reserved and a glossary where the curriculum needs them, and nowhere else", () => {
    expect(schemaProblems("dsa-problem", dsaItem({ expected_from: "cpp", reserved: true, glossary: [{ term: "prefix sum", meaning: "The total of the values up to here." }] }))).toEqual([]);
    expect(schemaProblems("dsa-problem", dsaItem({ expected_from: "java" }))).toEqual(['expected_from: must be one of "python", "cpp"']);
    expect(schemaProblems("mcq", mcqItem({ reserved: true }))).toEqual([]);
    expect(schemaProblems("mcq", mcqItem({ reserved: "yes" }))).toEqual(["reserved: must be boolean"]);
    expect(schemaProblems("lesson", lessonItem({ reserved: true }))).toEqual(['(item): unknown field "reserved"']);
    expect(schemaProblems("sql-problem", sqlItem({ glossary: [] }))).toEqual(['(item): unknown field "glossary"']);
    expect(schemaProblems("mcq", bilingualMcq())).toEqual([]);
    expect(ruleProblems("mcq", bilingualMcq(), BOTH)).toEqual({ errors: [], warnings: ["languages: en 66 words, hi-Latn 74 words"] });
    // The Python reference stays required, whichever reference makes the expected outputs.
    const noPython = dsaItem({ expected_from: "cpp", solutions: dsaItem().solutions.filter((s) => !(s.role === "reference" && s.lang === "python")) });
    expect(ruleProblems("dsa-problem", noPython).errors).toContain("solutions: a Python reference is required (it makes the expected outputs)");
  });

  it("wants each glossary term once, and matches its translation by term", () => {
    const glossary = [{ term: "Pile", meaning: "A heap of things." }, { term: "pile", meaning: "The same word again." }];
    expect(ruleProblems("mcq", mcqItem({ glossary })).errors).toEqual(['glossary: the term "pile" twice']);
    const item = bilingualMcq();
    const hi = item.translations["hi-Latn"];
    expect(ruleProblems("mcq", { ...item, translations: { "hi-Latn": { ...hi, glossary: [{ term: "heap", meaning: "Dher." }] } } }).errors).toEqual(["translations.hi-Latn.glossary[0]: the item has no entry with term heap", "translations.hi-Latn.glossary[term=pile] missing"]);
    const { glossary: _, ...noGlossary } = hi;
    expect(ruleProblems("mcq", { ...item, translations: { "hi-Latn": noGlossary } }).errors).toEqual(["translations.hi-Latn.glossary missing"]);
    const lesson = bilingualLesson({ glossary: [{ term: "process", meaning: "A program while it runs." }] });
    const withHi = { ...lesson, translations: { "hi-Latn": { ...lesson.translations["hi-Latn"], glossary: [{ term: "process", meaning: "Chalta hua program." }] } } };
    expect(schemaProblems("lesson", withHi)).toEqual([]);
    expect(ruleProblems("lesson", withHi, BOTH).errors).toEqual([]);
    expect(ruleProblems("dsa-problem", { ...bilingualDsa(), glossary: [{ term: "total", meaning: "All the values added up." }] }).errors).toEqual(["translations.hi-Latn.glossary missing"]);
  });

  it("takes a group on a lesson's hands-on tests, from the lesson's own list; a DSA test plan keeps its groups", () => {
    const lesson = lessonItem();
    const grouped = (group: string) => ({ ...lesson, hands_on: lesson.hands_on.map((h) => ({ ...h, tests: h.tests.map((t) => ({ ...t, group })) })) });
    for (const g of ["samples", "minimal", "boundary", "edge", "random"]) expect(schemaProblems("lesson", grouped(g)), g).toEqual([]);
    expect(schemaProblems("lesson", grouped("random_small")).join("\n")).toMatch(/hands_on\[0\]\.tests\[0\]\.group: must be one of "samples", "minimal", "boundary", "edge", "random"/);
    const plan = dsaItem().test_plan.map((g, i) => (i === 0 ? { ...g, group: "random" } : g));
    expect(schemaProblems("dsa-problem", dsaItem({ test_plan: plan })).join("\n")).toMatch(/test_plan\[0\]\.group: must be one of "samples", "minimal", "boundary", "edge", "random_small"/);
  });
});

describe("a manifest's stages and checkpoints (D20)", () => {
  it("takes stages naming this bundle's modules and the curriculum's, and a checkpoint with a first try and a retake", () => {
    expect(manifestProblems(doc(MANIFEST_CHECKPOINTS))).toEqual([]);
    expect(checkpointSlugs(MANIFEST_CHECKPOINTS)).toEqual([
      { track: "dsa-cp", checkpoint: "dsa-cp-s0-checkpoint", slug: "list-total" },
      { track: "dsa-cp", checkpoint: "dsa-cp-s0-checkpoint", slug: "apt-quant-two-numbers" },
      { track: "dsa-cp", checkpoint: "dsa-cp-s0-checkpoint", slug: "apt-logical-next-figure-file" },
    ]);
  });

  it("refuses a stage naming a module the track does not have, here or in its curriculum, and a module in two stages", () => {
    const stages = [{ title: "Start", modules: ["How to learn", "Pointers"] }];
    expect(messages(withTrack({ stages, translations: { "hi-Latn": { ...DSA_CP_TRACK_V11.translations["hi-Latn"], stages: ["Shuruaat"] } } }))).toEqual([
      'manifest: tracks dsa-cp: stages[0] ("Start"): the module "Pointers" is not one of this track\'s modules here, nor in the dsa-cp curriculum',
    ]);
    // The same module by its title, its Hinglish title and its curriculum slug is one module.
    const twice = [{ title: "Start", modules: ["How to learn"] }, { title: "Again", modules: ["s0-welcome", "Seekhna kaise hai"] }];
    expect(messages(withTrack({ stages: twice }))).toEqual([
      'manifest: tracks dsa-cp: stages[1] ("Again"): the module "s0-welcome" is in stage "Start" too (a module is in one stage)',
      'manifest: tracks dsa-cp: stages[1] ("Again"): the module "Seekhna kaise hai" is in stage "Start" too (a module is in one stage)',
    ]);
    // A track with no curriculum knows only its own modules.
    const os = { ...MANIFEST.tracks[0], stages: [{ title: "All", modules: ["Processes", "s0-welcome"] }] };
    expect(messages({ ...MANIFEST_CHECKPOINTS, tracks: [os] })).toEqual(['manifest: tracks os-basics: stages[0] ("All"): the module "s0-welcome" is not one of this track\'s modules here']);
    expect(messages(withTrack({ stages: [{ title: "Empty", modules: [] }] })).join("\n")).toMatch(/stages\[0\]\.modules: must NOT have fewer than 1 items/);
  });

  it("takes another stage bundle's module by the English title that bundle gives it, as F1 §3.2 names modules", () => {
    // S5's bundle has only S5's modules; S1's first module is "Storing, reading and calculating data" in S1's manifest.
    const s5 = launchManifest("S5");
    // Its own timed tests are left out: this test gives the track another.
    const { checkpoints: _, translations: __, ...track } = s5.tracks.find((t) => t.slug === "dsa-cp")! as { slug: string; checkpoints?: unknown; translations?: unknown };
    const stages = [
      { title: "Neev 1", modules: ["Storing, reading and calculating data", "Faisle lena: if-else", "s1-loops"] },
      { title: "Recursion se aage", modules: ["Recursion, backtracking and divide and conquer", "Linked lists"] },
    ];
    expect(messages({ ...s5, tracks: [{ ...track, stages, checkpoints: [{ ...checkpoint, after_module: "Doing things again and again: loops" }] }] })).toEqual([]);
    // By its English title and its slug in two stages, it is still one module in two stages.
    const twice = [stages[0]!, { title: "Again", modules: ["s1-variables-io"] }];
    expect(messages({ ...s5, tracks: [{ ...track, stages: twice }] })).toEqual(['manifest: tracks dsa-cp: stages[1] ("Again"): the module "s1-variables-io" is in stage "Neev 1" too (a module is in one stage)']);
  });

  it("refuses a module named twice in one stage, under any of its names, and in two stages that share a title", () => {
    const s0 = launchManifest("S0");
    const track = s0.tracks.find((t) => t.slug === "dsa-cp")!;
    expect(messages({ ...s0, tracks: [{ ...track, stages: [{ title: "Start", modules: ["How to learn", "s0-welcome", "Seekhna kaise hai"] }] }] })).toEqual([
      'manifest: tracks dsa-cp: stages[0] ("Start"): the module "s0-welcome" is "How to learn" again (a module once in its stage)',
      'manifest: tracks dsa-cp: stages[0] ("Start"): the module "Seekhna kaise hai" is "How to learn" again (a module once in its stage)',
    ]);
    const sameTitle = [{ title: "Start", modules: ["How to learn"] }, { title: "Start", modules: ["s0-welcome"] }];
    expect(messages({ ...s0, tracks: [{ ...track, stages: sameTitle }] })).toEqual([
      'manifest: tracks dsa-cp: stages[1]: the title "Start" twice',
      'manifest: tracks dsa-cp: stages[1] ("Start"): the module "s0-welcome" is in stage "Start" too (a module is in one stage)',
    ]);
  });

  it("refuses a checkpoint after an unknown module, with no set, with a question in two sets, or an id used twice", () => {
    expect(messages(withTrack({ checkpoints: [{ ...checkpoint, after_module: "Graphs" }] }))).toEqual([
      'manifest: tracks dsa-cp: checkpoints dsa-cp-s0-checkpoint: after_module "Graphs" is not one of this track\'s modules here, nor in the dsa-cp curriculum',
    ]);
    expect(messages(withTrack({ checkpoints: [{ ...checkpoint, sets: [] }] })).join("\n")).toMatch(/checkpoints\[0\]\.sets: must NOT have fewer than 1 items/);
    expect(messages(withTrack({ checkpoints: [{ ...checkpoint, sets: [["list-total", "apt-quant-two-numbers"], ["list-total"]] }] }))).toEqual([
      "manifest: tracks dsa-cp: checkpoints dsa-cp-s0-checkpoint: list-total is in set 1 and set 2 (a retake has other questions)",
    ]);
    expect(messages(withTrack({ checkpoints: [checkpoint, checkpoint] }))).toEqual(["manifest: tracks dsa-cp: checkpoints[1]: the id dsa-cp-s0-checkpoint is used twice (also in track dsa-cp)"]);
    expect(messages(withTrack({ checkpoints: [{ ...checkpoint, minutes: 2, pass_percent: 120 }] })).join("\n")).toMatch(/minutes: must be >= 5[\s\S]*pass_percent: must be <= 100/);
  });

  it("holds the translated stage and checkpoint titles to the track's", () => {
    const hi = DSA_CP_TRACK_V11.translations["hi-Latn"];
    expect(messages(withTrack({ translations: { "hi-Latn": { ...hi, stages: ["Shuruaat"] } } }))).toEqual([
      "manifest: tracks dsa-cp: translations.hi-Latn.stages has 1 titles, the track has 2 stages (the same count, in the same order)",
    ]);
    expect(messages(withTrack({ translations: { "hi-Latn": { ...hi, checkpoints: [{ id: "s9-checkpoint", title: "Koi aur" }] } } }))).toEqual(["manifest: tracks dsa-cp: translations.hi-Latn.checkpoints: the track has no checkpoint s9-checkpoint"]);
  });
});
