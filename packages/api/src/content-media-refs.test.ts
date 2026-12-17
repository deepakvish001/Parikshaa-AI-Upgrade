import sharp from "sharp";
import { describe, expect, it } from "vitest";
import { bundleMediaProblems, chapterMediaProblems, chapterOf, collectMedia, libraryProblems, mediaRefProblems, pictureFileBytes, placeOf, type MediaRuleContext } from "./content-media-refs.js";
import { ruleProblems, type RuleReport } from "./content-rules.js";
import { dsaItem, lessonItem, mcqItem } from "./testing/content-fixtures.js";
import { LIBRARY_PICTURE, pictureMcq } from "./testing/content-v11-fixtures.js";

/**
 * Gate 2's picture rules (F3-media.md §3.3 M1–M12, F3-A1, A7, A10; plan P05): the file in the bundle and its header,
 * alt and caption, markers, unused and doubled pictures, a lesson's place, and the library's checks for intake.
 */

const report = (): RuleReport => ({ errors: [], warnings: [] });
const run = (type: Parameters<typeof mediaRefProblems>[0], item: unknown, context: MediaRuleContext = {}, filesFail?: boolean) => {
  const r = report();
  mediaRefProblems(type, item, r, context, filesFail === undefined ? {} : { filesFail });
  return r;
};
const png = (w = 120, h = 90) => sharp({ create: { width: w, height: h, channels: 3, background: "#ffffff" } }).png().toBuffer();

/** The F3 §3.2 picture MCQ in a bundle: its JSON at aptitude/next.json, its pictures under aptitude/media/. */
async function pictureBundle(over: Record<string, Uint8Array> = {}) {
  const files: Record<string, Uint8Array> = {};
  for (const [i, key] of ["series", "opt-a", "opt-b", "opt-c", "opt-d"].entries()) files[`aptitude/media/next-figure-${key}.png`] = await png(120 + i, 90);
  return { assets: new Map(Object.entries({ ...files, ...over })), file: "aptitude/next.json" };
}

describe("collectMedia", () => {
  it("lists each picture with its file in the bundle, its place, and whether it is an answer option", () => {
    const { entries, markers } = collectMedia("mcq", pictureMcq("file"), { file: "aptitude/next.json" });
    expect(entries.map((e) => [e.label, e.path, e.place, e.option])).toEqual([
      ["media[series]", "aptitude/media/next-figure-series.png", "statement", false],
      ["media[opt-a]", "aptitude/media/next-figure-opt-a.png", "statement", true],
      ["media[opt-b]", "aptitude/media/next-figure-opt-b.png", "statement", true],
      ["media[opt-c]", "aptitude/media/next-figure-opt-c.png", "statement", true],
      ["media[opt-d]", "aptitude/media/next-figure-opt-d.png", "statement", true],
    ]);
    expect(entries[1]!.translations["hi-Latn"]).toEqual({ alt: "Option A: square jisme dot upar baayein kone me hai." });
    expect(markers.map((m) => m.at)).toEqual(["stem", "options[0]", "options[1]", "options[2]", "options[3]"]);
  });

  it("keeps only language codes as translation keys, so __proto__ in an item cannot reach a prototype", () => {
    const item = pictureMcq("file") as Record<string, unknown>;
    const hi = (item.translations as Record<string, unknown>)["hi-Latn"];
    const translations = JSON.parse(`{"__proto__": ${JSON.stringify(hi)}, "constructor": ${JSON.stringify(hi)}, "hi-Latn": ${JSON.stringify(hi)}}`) as unknown;
    const { entries } = collectMedia("mcq", { ...item, translations }, { file: "aptitude/next.json" });
    expect(Object.keys(entries[1]!.translations)).toEqual(["hi-Latn"]);
    expect(Object.getPrototypeOf(entries[1]!.translations)).toBe(Object.prototype);
    expect(({} as Record<string, unknown>).alt).toBeUndefined();
  });

  it("opens a picture with the most open place a marker shows it: statement, then editorial, then lesson", () => {
    const item = dsaItem({
      media: [
        { key: "grid", file: "grid.png", alt: "A five by five grid of numbers." },
        { key: "path", media: LIBRARY_PICTURE(2), alt: "The path the solution walks." },
      ],
      editorial: `${dsaItem().editorial}\n\n[[img:path]]\n\n[[img:grid]]`,
      hints: [`Look at [[img:grid]] first.`, ...dsaItem().hints.slice(1)],
    });
    expect(collectMedia("dsa-problem", item).entries.map((e) => [e.key, e.place])).toEqual([
      ["grid", "statement"],
      ["path", "editorial"],
    ]);
    expect([placeOf("mcq", "explanation"), placeOf("mcq", "options[2]"), placeOf("lesson", "quiz[0].stem"), placeOf("sql-problem", "editorial")]).toEqual(["editorial", "statement", "lesson", "editorial"]);
    // An allow-list (F3 §3.5): only the fields read before solving open with the statement; the revision card, an MCQ's
    // distractor mistakes and any field not named open with the editorial.
    expect(
      [
        ["dsa-problem", "revision_card.back"],
        ["sql-problem", "revision_card.back"],
        ["mcq", "revision_card.front"],
        ["mcq", "distractors[0].mistake"],
        ["dsa-problem", "related[0]"],
        ["dsa-problem", "some_new_field"],
        ["sql-problem", "datasets[0].note"],
        ["dsa-problem", "statement"],
        ["dsa-problem", "input_format"],
        ["dsa-problem", "output_format"],
        ["dsa-problem", "constraints"],
        ["dsa-problem", "hints[1]"],
        ["sql-problem", "stem"],
        ["sql-problem", "hints[0]"],
        ["mcq", "stem"],
        ["mcq", "passage.text"],
      ].map(([t, at]) => placeOf(t as Parameters<typeof placeOf>[0], at!)),
    ).toEqual([...Array(7).fill("editorial"), ...Array(9).fill("statement")]);
    const mistake = mcqItem({ distractors: [{ option: 1, mistake: "Forgot the carry, see [[img:why-b]]" }], media: [{ key: "why-b", media: LIBRARY_PICTURE(4), alt: "The sum with the carry left out." }] });
    expect(collectMedia("mcq", mistake).entries.map((e) => [e.key, e.place])).toEqual([["why-b", "editorial"]]);
    // A test's explanation is the statement's only in the samples group learners see.
    const plan = [
      { group: "samples", hidden: false, tests: [{ explanation: "See [[img:grid]]." }] },
      { group: "edge", hidden: true, tests: [{ explanation: "See [[img:grid]]." }] },
    ];
    expect([placeOf("dsa-problem", "test_plan[0].tests[0].explanation", { test_plan: plan }), placeOf("dsa-problem", "test_plan[1].tests[0].explanation", { test_plan: plan }), placeOf("dsa-problem", "test_plan[0].tests[0].explanation")]).toEqual([
      "statement",
      "editorial",
      "editorial",
    ]);
    // An MCQ's images are the stem's: stem-1, stem-2.
    const images = collectMedia("mcq", mcqItem({ images: [{ media: LIBRARY_PICTURE(3), alt: "Bars: the stall's sales by month." }] })).entries;
    expect(images.map((e) => [e.label, e.key, e.place])).toEqual([["images[0]", "stem-1", "statement"]]);
  });
});

describe("mediaRefProblems", () => {
  it("passes the F3 example with real pictures in the bundle, in both languages", async () => {
    expect(run("mcq", pictureMcq("file"), await pictureBundle())).toEqual({ errors: [], warnings: [] });
    expect(ruleProblems("mcq", pictureMcq("file"), { ...(await pictureBundle()), languages: ["en", "hi-Latn"] }).errors).toEqual([]);
  });

  it("names the file for M1–M5: not found, outside, an SVG, animated, too large; errors since P18, warnings when they do not fail", async () => {
    const svg = Buffer.from("<svg xmlns='http://www.w3.org/2000/svg'><script>alert(1)</script></svg>");
    const frame = (background: string) => sharp({ create: { width: 40, height: 30, channels: 3, background } }).png().toBuffer();
    const animated = await sharp([await frame("#ff0000"), await frame("#0000ff")], { join: { animated: true } }).gif().toBuffer();
    const bundle = await pictureBundle({ "aptitude/media/next-figure-opt-a.png": svg, "aptitude/media/next-figure-opt-c.png": animated });
    bundle.assets.delete("aptitude/media/next-figure-opt-b.png");
    const item = pictureMcq("file");
    const expected = [
      "media[opt-a]: media/next-figure-opt-a.png is an SVG: export it as PNG (an SVG can carry script; diagrams drawn from data go in visuals)",
      "media[opt-b]: media/next-figure-opt-b.png not found in the bundle",
      "media[opt-c]: media/next-figure-opt-c.png is animated: use a dry-run visual (step by step) or one still picture",
    ];
    expect(run("mcq", item, bundle)).toEqual({ errors: expected, warnings: [] });
    expect(run("mcq", item, bundle, false)).toEqual({ errors: [], warnings: expected });
    // A path that leaves the bundle (the schema refuses "..", but a validator sees what it is given).
    const outside = { ...item, media: [{ key: "series", file: "../../etc/x.png", alt: "The series of four squares." }], options: ["A", "B", "C", "D"] };
    expect(run("mcq", outside, bundle, true).errors).toEqual(["media[series]: ../../etc/x.png is outside the bundle"]);
    // Without the bundle's files (a single-file bundle check with none given), nothing about files is said.
    expect(run("mcq", item)).toEqual({ errors: [], warnings: [] });
  });

  it("holds alt and caption to plain words: no link, marker, address or backtick, not the file name, 15–300 characters (M7)", async () => {
    const item = pictureMcq("file");
    const media = item.media.map((m, i) =>
      i === 0 ? { ...m, alt: "see [here](https://x.example)" } : i === 1 ? { ...m, alt: "next-figure-opt-a" } : i === 2 ? { ...m, caption: "From `www.example.com`" } : i === 3 ? { ...m, alt: "Option C: [[img:opt-d]] again" } : m,
    );
    const hi = item.translations["hi-Latn"];
    const bad = { ...item, media, translations: { "hi-Latn": { ...hi, media: hi.media.map((m, i) => (i === 4 ? { ...m, alt: "Chhota" } : m)) } } };
    expect(run("mcq", bad, await pictureBundle()).errors).toEqual([
      "media[series].alt: a link: alt and caption are plain words",
      "media[opt-a].alt: the file's name: say what the picture shows",
      "media[opt-b].caption: a web address: alt and caption are plain words",
      "media[opt-c].alt: a marker ([[…]]): say what the picture shows in words",
      "translations.hi-Latn.media[opt-d].alt: 15–300 characters (it is 6)",
    ]);
  });

  it("does not take a code or file name for a web address: java.io, t.in, input.in pass; a bare .com warns; a path or scheme fails (M7)", () => {
    const lesson = (alt: string) => run("lesson", { media: [{ key: "p", file: "p.png", alt }], sections: [{ body: "[[img:p]]" }] });
    for (const alt of [
      "A Java file in the editor that starts with import java.io.* and reads two numbers",
      "A terminal that runs ./brute < t.in and ./ref < t.in and compares the outputs",
      "Folder with the files input.in, output.out and main.cpp for the stress test",
      "A Java class that opens a java.net.URL and reads the page",
    ]) {
      expect(lesson(alt), alt).toEqual({ errors: [], warnings: [] });
    }
    expect(lesson("The sign-up page of example.com with the form filled in")).toEqual({
      errors: [],
      warnings: ["media[p].alt: may be a web address (example.com); a learner cannot follow it, so say what it is in words"],
    });
    for (const alt of ["The page at codeforces.com/problemset with the filter open", "The page at judge.in/p/12 with the verdict", "The page at http://x.y with the verdict"]) {
      expect(lesson(alt).errors, alt).toEqual(["media[p].alt: a web address: alt and caption are plain words"]);
    }
  });

  it("warns when an option's alt may give the answer away, in either language, but not for a corner on the right", () => {
    const item = pictureMcq("media");
    const media = item.media.map((m, i) => (i === 3 ? { ...m, alt: "Option C: the correct figure, dot bottom left." } : m));
    const hi = item.translations["hi-Latn"];
    const said = { ...item, media, translations: { "hi-Latn": { ...hi, media: hi.media.map((m, i) => (i === 2 ? { ...m, alt: "Option B: ye sahi nahi hai, dot upar." } : m)) } } };
    const r = run("mcq", said);
    expect(r.errors).toEqual([]);
    expect(r.warnings).toEqual([
      `translations.hi-Latn.media[opt-b].alt: an option's picture whose alt may give the answer away ("sahi"); say what it shows, not whether it is right (the reviewer clears this)`,
      `media[opt-c].alt: an option's picture whose alt may give the answer away ("correct"); say what it shows, not whether it is right (the reviewer clears this)`,
    ]);
    // "the top right corner" (pictureMcq's own opt-b) is a direction: no warning.
    expect(run("mcq", pictureMcq("media")).warnings).toEqual([]);
    // The stem's picture is not an option.
    expect(run("mcq", { ...item, media: item.media.map((m, i) => (i === 0 ? { ...m, alt: "The answer is the next square in the row." } : m)) }).warnings).toEqual([]);
  });

  it("refuses Markdown image syntax anywhere a learner reads, warns of an unused picture, a picture under two keys, and an alt not translated", () => {
    const item = pictureMcq("media");
    const hi = item.translations["hi-Latn"];
    const r = run("mcq", {
      ...item,
      explanation: `${item.explanation}\n\n![chart](https://tracker.example/pixel.png)`,
      media: [...item.media.map((m, i) => (i === 4 ? { ...m, media: LIBRARY_PICTURE(4) } : m)), { key: "old-chart", media: LIBRARY_PICTURE(9), alt: "An old chart nothing shows now." }],
      translations: { "hi-Latn": { ...hi, stem: `${hi.stem}\n\n![x](y.png)`, media: hi.media.map((m, i) => (i === 0 ? { ...m, alt: item.media[0]!.alt } : m)) } },
    });
    expect(r.errors).toEqual(["explanation: ![…](…) is not how a picture is shown: put it in media and write [[img:<key>]]", "translations.hi-Latn.stem: ![…](…) is not how a picture is shown: put it in media and write [[img:<key>]]"]);
    expect(r.warnings).toEqual([
      "translations.hi-Latn.media[series].alt: the same as the item's own; write it in Hinglish",
      "media[old-chart] is not used: no [[img:old-chart]] shows it, so learners never see it",
      "media[opt-c] and media[opt-d] are the same picture: keep one key and show it twice",
    ]);
    // In code, it is text.
    expect(run("mcq", { ...item, explanation: `${item.explanation}\n\nWrite \`![alt](src)\` in Markdown elsewhere.` }).errors).toEqual([]);
  });

  it("refuses a lesson with pictures placed against its tier, once the manifest's tracks are given (M12)", () => {
    const lesson = lessonItem({
      tier: "public",
      placement: [{ track: "os-basics", module: "Memory", position: 0 }],
      media: [{ key: "frames", media: LIBRARY_PICTURE(5), alt: "Three stack frames, the newest on top." }],
      sections: lessonItem().sections.map((s, i) => (i === 1 ? { ...s, body: `${s.body}\n\n[[img:frames]]` } : s)),
    });
    const tracks = [{ slug: "os-basics", title: "OS", description: "Processes and memory.", modules: ["Processes", "Memory"], free_modules: 1 }];
    expect(run("lesson", lesson, { tracks }).errors).toEqual([
      `placement: a public lesson after the free modules: module "Memory" is module 2 of track os-basics, whose first 1 are free, so Learn locks it for learners without Plus; make it premium, or place it in a free module (its pictures follow the lesson's lock)`,
    ]);
    expect(run("lesson", lesson).errors).toEqual([]);
    expect(run("lesson", { ...lesson, tier: "premium" }, { tracks }).errors).toEqual([]);
    // Without pictures, the placement is publishing's to judge (content-publish-rules.ts), not this rule's.
    expect(run("lesson", { ...lessonItem(), placement: lesson.placement }, { tracks }).errors).toEqual([]);
  });
});

describe("libraryProblems (M10, M2b)", () => {
  it("refuses a library picture that is missing, retired or taken down, and a file whose bytes were taken down", () => {
    const item = mcqItem({
      media: [
        { key: "a", media: LIBRARY_PICTURE(1), alt: "A library picture that is there." },
        { key: "b", media: LIBRARY_PICTURE(2), alt: "A library picture never added." },
        { key: "c", media: LIBRARY_PICTURE(3), alt: "A library picture that was retired." },
        { key: "d", media: LIBRARY_PICTURE(4), alt: "A library picture that was taken down." },
        { key: "e", file: "media/e.png", alt: "A file someone took down before." },
      ],
    });
    const { entries } = collectMedia("mcq", item, { file: "aptitude/x.json" });
    const library = new Map([
      [LIBRARY_PICTURE(1), { retired: false, blocked: false }],
      [LIBRARY_PICTURE(3), { retired: true, blocked: false }],
      [LIBRARY_PICTURE(4), { retired: false, blocked: true }],
    ]);
    expect(libraryProblems(entries, library, new Set(["e".repeat(64)]), new Map([["media[e]", "e".repeat(64)]]))).toEqual([
      "media[b]: no picture with that hash in the library; include the file",
      "media[c]: this picture was retired from the library; include a new file",
      "media[d]: this picture was taken down",
      "media[e]: media/e.png was taken down; it cannot be used again",
    ]);
  });
});

describe("bundleMediaProblems", () => {
  it("holds the bundle to 300 pictures over the files its items name, each resolved from its item, the same bytes once", () => {
    // 301 items, each naming its own file beside it; the files' bytes differ (the count is by bytes, not by name).
    const items = Array.from({ length: 301 }, (_, i) => ({
      type: "dsa-problem" as const,
      file: `dsa/p-${i}/item.json`,
      item: dsaItem({ media: [{ key: "grid", file: "media/grid.png", alt: "A five by five grid of numbers." }], statement: `${dsaItem().statement}\n\n[[img:grid]]` }),
    }));
    const assets = new Map(items.map((it, i) => [`dsa/p-${i}/media/grid.png`, new Uint8Array([0x89, 0x50, 0x4e, 0x47, i & 0xff, i >> 8])]));
    expect(bundleMediaProblems(items, assets)).toEqual([expect.stringMatching(/^the bundle has 301 pictures; at most 300 in one bundle/)]);
    expect(bundleMediaProblems(items.slice(0, 300), assets)).toEqual([]);
    // The same bytes under another name count once; a file no item names does not count.
    const same = new Map([...assets].map(([k], i) => [k, new Uint8Array([0x89, 0x50, 0x4e, 0x47, i % 2])]));
    same.set("dsa/unnamed.png", new Uint8Array([1, 2, 3]));
    expect(bundleMediaProblems(items, same)).toEqual([]);
  });
});

describe("the repository import's picture limits, a chapter at a time", () => {
  it("finds an item's chapter folder in a stage folder, and none outside one", () => {
    expect(chapterOf("arrays-basics/problems/two-sum/item.json")).toBe("arrays-basics");
    expect(chapterOf("arrays-basics/lessons/what-an-array-is/item.json")).toBe("arrays-basics");
    expect(chapterOf("S1/arrays-basics/problems/two-sum/item.json")).toBe("S1/arrays-basics");
    // A chapter folder zipped on its own, a single file, a folder of its own shape: one group.
    expect(chapterOf("problems/two-sum/item.json")).toBe("");
    expect(chapterOf("items[3]")).toBe("");
    expect(chapterOf("dsa/p-1/item.json")).toBe("");
  });

  it("holds each chapter to the bundle's limits on its own, and counts each file's bytes once", () => {
    // 160 pictures in each of two chapters: 320 in the folder, over 300 as one ZIP, under it a chapter at a time.
    const chapter = (name: string, from: number, n: number) =>
      Array.from({ length: n }, (_, i) => ({
        type: "dsa-problem" as const,
        file: `${name}/problems/p-${from + i}/item.json`,
        item: dsaItem({ media: [{ key: "grid", file: "media/grid.png", alt: "A five by five grid of numbers." }], statement: `${dsaItem().statement}\n\n[[img:grid]]` }),
      }));
    const a = chapter("ch-a", 0, 160);
    const b = chapter("ch-b", 160, 160);
    const assets = new Map([...a, ...b].map((it, i) => [it.file.replace("item.json", "media/grid.png"), new Uint8Array([0x89, 0x50, 0x4e, 0x47, i & 0xff, i >> 8])]));
    expect(bundleMediaProblems([...a, ...b], assets)).toEqual([expect.stringMatching(/^the bundle has 320 pictures; at most 300/)]);
    expect(chapterMediaProblems([...a, ...b], assets)).toEqual([]);
    // A chapter over them on its own: that chapter, with its items, and no other.
    const c = chapter("ch-c", 320, 301);
    for (const [i, it] of c.entries()) assets.set(it.file.replace("item.json", "media/grid.png"), new Uint8Array([0x89, 0x50, 0x4e, 0x47, 0xee, i & 0xff, i >> 8]));
    const over = chapterMediaProblems([...a, ...c, ...b], assets);
    expect(over.map((o) => [o.chapter, o.items.length, o.problems])).toEqual([["ch-c", 301, [expect.stringMatching(/^the chapter ch-c: the bundle has 301 pictures; at most 300/)]]]);
    // The bytes an import would keep: each distinct file once.
    expect(pictureFileBytes(a, assets)).toBe(160 * 6);
    const twice = [...a.slice(0, 2), { ...a[0]!, file: "ch-a/problems/p-0/item.json" }];
    expect(pictureFileBytes(twice, assets)).toBe(2 * 6);
  });
});
