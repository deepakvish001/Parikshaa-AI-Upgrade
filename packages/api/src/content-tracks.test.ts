import { readdirSync, readFileSync } from "node:fs";
import type { PGlite } from "@electric-sql/pglite";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { orgId, type OrgId } from "@parikshaa/core";
import { ContentStore, IdentityStore, pgliteExecutor, PracticeStore, practiceStaff, PrepStore } from "@parikshaa/store";
import { ContentUploads, orderByKeys } from "./content-uploads.js";
import { CURRICULA } from "./content/curricula.js";
import { OUTLINES } from "./content/outlines.js";
import { curriculumPlaces } from "./curriculum-places.js";
import { bundleJson, dsaItem, fakeRunner, lessonItem, MANIFEST, prose } from "./testing/content-fixtures.js";
import { freshDatabase } from "./testing/harness.js";

/**
 * One curriculum track across stage bundles (launch preview, plan P38's
 * first part): each stage's manifest lists only its own modules of dsa-cp,
 * and publishing merges them into one track, modules in the curriculum's
 * order (content/curricula.ts, from docs/content/curriculum/dsa-cp.json) and
 * each module's items by their positions, whatever order they were
 * published in, never dropping another stage's modules.
 */

let db: PGlite;
let uploads: ContentUploads;
let prep: PrepStore;
let practice: PracticeStore;
const ORG: OrgId = orgId("org-tracks");
const actor = { orgId: ORG, id: "staff-1", name: "Asha Rao" };

beforeEach(async () => {
  db = await freshDatabase();
  const sql = pgliteExecutor(db);
  await new IdentityStore(sql).createOrganisation(ORG, "Tracks");
  practice = new PracticeStore(sql);
  await practice.saveSite({ orgId: ORG, slug: "learn", title: "Learn", welcome: "", open: true });
  await db.exec("SET ROLE parikshaa_app");
  prep = new PrepStore(sql);
  uploads = new ContentUploads({ store: new ContentStore(sql), practice, prep, run: fakeRunner().run });
});

afterEach(async () => {
  await db.close();
});

/** Words no other lesson has, so the duplicate check sees different lessons. */
const own = (seed: string) => Array.from({ length: 120 }, (_, i) => `${seed.replace(/[^a-z]/g, "")}w${i}`).join(" ");

/** A chapter's lesson of dsa-cp, in a module, at a position. */
function chapter(slug: string, module: string, position: number) {
  const base = lessonItem({ slug, title: `Chapter ${slug}`, course: "dsa", placement: [{ track: "dsa-cp", module, position }] });
  return { ...base, sections: base.sections.map((s, i) => ({ ...s, body: `${prose(slug, 140)} ${own(`${slug}${i}`)}` })) };
}

/** A stage bundle: the dsa-cp track with only this stage's modules, their curriculum titles as the Hinglish. */
const stage = (id: string, modules: readonly [string, string][]) => ({
  ...MANIFEST,
  bundle_id: `dsa-cp-${id}`,
  title: `DSA + CP stage ${id}`,
  languages: ["en"],
  text_language: "en",
  tracks: [
    {
      slug: "dsa-cp",
      title: "DSA + competitive programming",
      description: "From your first program to contest problems.",
      modules: modules.map(([en]) => en),
      translations: { "hi-Latn": { modules: modules.map(([, hi]) => hi) } },
    },
  ],
});

async function publish(items: readonly unknown[], manifest: Record<string, unknown>) {
  const up = await uploads.upload(actor, { name: "stage.json", bytes: new TextEncoder().encode(bundleJson(items, manifest)) });
  await uploads.idle(ORG);
  const done = await uploads.detail(ORG, up.id);
  expect(done.items.map((i) => [i.slug, i.status, i.problems])).toEqual(done.items.map((i) => [i.slug, "passed", []]));
  const result = await uploads.publish(actor, up.id);
  expect(result.refused).toEqual([]);
  return result;
}

async function dsaTrack() {
  const tracks = (await prep.tracks(practiceStaff(ORG))).filter((t) => t.slug === "dsa-cp");
  expect(tracks).toHaveLength(1);
  const lessons = new Map((await prep.lessons(practiceStaff(ORG))).map((l) => [l.id, l.slug]));
  const problems = new Map((await practice.problems(practiceStaff(ORG))).map((p) => [p.id, p.slug]));
  return {
    track: tracks[0]!,
    modules: tracks[0]!.modules.map((m) => [m.title, m.items.map((i) => (i.lessonId !== null ? lessons.get(i.lessonId) : problems.get(i.problemId!)))]),
  };
}

const S0: [string, string][] = [
  ["How to learn", "Seekhna kaise hai"],
  ["First program and first mistakes", "Pehla program aur pehli galtiyan"],
];
const S1: [string, string][] = [["Storing, reading and calculating data", "Data rakhna, padhna, hisaab lagana"]];
const S1_ALL: [string, string][] = [
  ...S1,
  ["Making decisions: if-else", "Faisle lena: if-else"],
  ["Doing things again and again: loops", "Baar-baar karna: loops"],
];
const S2: [string, string][] = [["Functions: build your own tools", "Functions: apna auzaar banao"]];

describe("the dsa-cp track across stage bundles", () => {
  it("knows the curriculum: 14 stages, 66 modules, in dsa-cp.json's order", () => {
    const dsa = CURRICULA["dsa-cp"]!;
    expect(dsa.stages.map((s) => s.id)).toEqual(["S0", "S1", "S2", "S3", "S4", "S5", "S6", "S7", "S8", "S9", "S10", "S11", "S12", "S13"]);
    expect(dsa.stages.flatMap((s) => s.modules)).toHaveLength(66);
    expect(dsa.stages[0]!.modules[0]).toEqual({ slug: "s0-welcome", title: "Seekhna kaise hai", title_en: "How to learn", chapters: ["how-to-learn-coding", "what-is-a-program"] });
    // Generated by scripts/content-schemas.mjs: the same as the curriculum file.
    const doc = JSON.parse(readFileSync(new URL("../../../docs/content/curriculum/dsa-cp.json", import.meta.url), "utf8")) as {
      levels: { id: string; title: string; modules: { slug: string; title: string; title_en?: string; chapters: { slug: string }[] }[] }[];
    };
    expect(dsa.stages, "run node scripts/content-schemas.mjs").toEqual(
      doc.levels.map((l) => ({ id: l.id, title: l.title, modules: l.modules.map((m) => ({ slug: m.slug, title: m.title, ...(m.title_en === undefined ? {} : { title_en: m.title_en }), chapters: m.chapters.map((c) => c.slug) })) })),
    );
  });

  it("has the outline of every chapter of S6 to S13, as docs/content/curriculum/outlines has it", () => {
    const dir = new URL("../../../docs/content/curriculum/outlines/", import.meta.url);
    const written = Object.assign({}, ...readdirSync(dir).filter((f) => f.endsWith(".json")).map((f) => JSON.parse(readFileSync(new URL(f, dir), "utf8")) as object)) as Record<string, Record<string, unknown>>;
    const shown = ({ title, about, outcomes, sections, examples, mistakes }: Record<string, unknown>) => ({ title, about, outcomes, sections, examples, mistakes });
    expect(OUTLINES, "run node scripts/content-schemas.mjs").toEqual(Object.fromEntries(Object.entries(written).map(([slug, o]) => [slug, shown(o)])));
    // In the curriculum's order, each its chapter's slug.
    expect(Object.keys(OUTLINES)).toEqual(CURRICULA["dsa-cp"]!.stages.slice(6).flatMap((s) => s.modules.flatMap((m) => m.chapters)));
  });

  it("knows each launch stage's modules by the English title its manifest gives them, so another stage may name them", () => {
    // Stage bundles carry only their own modules: a stage or checkpoint in another bundle names one by the curriculum's title_en.
    const launch = new URL("../../../content/launch/", import.meta.url);
    const modules = CURRICULA["dsa-cp"]!.stages.flatMap((s) => s.modules);
    for (const s of readdirSync(launch).filter((d) => /^S\d+$/.test(d))) {
      const doc = JSON.parse(readFileSync(new URL(`${s}/manifest.json`, launch), "utf8")) as { manifest: { tracks: { slug: string; modules: string[]; translations?: Record<string, { modules?: string[] }> }[] } };
      const dsa = doc.manifest.tracks.find((t) => t.slug === "dsa-cp")!;
      dsa.modules.forEach((title, i) => {
        const hinglish = dsa.translations?.["hi-Latn"]?.modules?.[i];
        const found = modules.find((m) => m.title === hinglish);
        expect(found, `${s}: "${title}" has the curriculum's Hinglish title as its translation`).toBeDefined();
        expect(found!.title_en, `${s}: put "${title}" in docs/content/curriculum/dsa-cp.json as ${found!.slug}'s title_en, then run node scripts/content-schemas.mjs`).toBe(title);
      });
    }
  });

  it("merges stages published out of order into one track in the curriculum's order, items by position", async () => {
    await publish([chapter("functions-basics", S2[0]![0], 0)], stage("s2", S2));
    // S0's items come in the bundle's order, not the module's.
    await publish([chapter("what-is-a-program", S0[0]![0], 1), chapter("hello-world-in-studio", S0[1]![0], 0), chapter("how-to-learn-coding", S0[0]![0], 0)], stage("s0", S0));
    await publish([chapter("variables-and-data-types", S1[0]![0], 0)], stage("s1", S1));

    const { track, modules } = await dsaTrack();
    expect(modules).toEqual([
      ["How to learn", ["how-to-learn-coding", "how-to-learn-coding-add-two", "what-is-a-program", "what-is-a-program-add-two"]],
      ["First program and first mistakes", ["hello-world-in-studio", "hello-world-in-studio-add-two"]],
      ["Storing, reading and calculating data", ["variables-and-data-types", "variables-and-data-types-add-two"]],
      ["Functions: build your own tools", ["functions-basics", "functions-basics-add-two"]],
    ]);
    // The track the first stage made stays: its title and description, published.
    expect(track).toMatchObject({ title: "DSA + competitive programming", description: "From your first program to contest problems.", published: true });
  });

  it("is described by every launch stage's manifest as the whole course, never as one stage's bundle", () => {
    // Whichever stage is published first gives the track its title and description, and Learn shows them for good.
    const launch = new URL("../../../content/launch/", import.meta.url);
    const stages = readdirSync(launch).filter((s) => /^S\d+$/.test(s));
    expect(stages.length).toBeGreaterThanOrEqual(3);
    for (const s of stages) {
      const doc = JSON.parse(readFileSync(new URL(`${s}/manifest.json`, launch), "utf8")) as {
        manifest: { tracks: { slug: string; title: string; description: string; translations?: Record<string, { title?: string; description?: string }> }[] };
      };
      const dsa = doc.manifest.tracks.find((t) => t.slug === "dsa-cp");
      expect(dsa, `${s}: the dsa-cp track`).toBeDefined();
      for (const text of [dsa!.title, dsa!.description, ...Object.values(dsa!.translations ?? {}).flatMap((t) => [t.title ?? "", t.description ?? ""])]) {
        expect(text, `${s}/manifest.json`).not.toMatch(/\bbundle\b|\bstage\s+S?\d/i);
      }
    }
  });

  it("orders a module whose manifest is gone by the chapters its lessons are, and keeps one it cannot place where it was", async () => {
    // S1 first, then S0 with no Hinglish titles: S0's modules are placed by their lessons' chapters.
    await publish([chapter("variables-and-data-types", S1[0]![0], 0)], stage("s1", S1));
    const bare = stage("s0", S0);
    await publish([chapter("how-to-learn-coding", "How to learn", 0)], { ...bare, tracks: [{ ...bare.tracks[0]!, translations: undefined }] });
    expect((await dsaTrack()).modules.map(([title]) => title)).toEqual(["How to learn", "First program and first mistakes", "Storing, reading and calculating data"]);
  });

  it("keeps an earlier stage's empty module in the curriculum's place when a later stage comes", async () => {
    // S0 with nothing in "How to learn" (its lessons did not pass), then S1 with its three modules.
    await publish([chapter("hello-world-in-studio", S0[1]![0], 0)], stage("s0", S0));
    await publish([chapter("variables-and-data-types", S1_ALL[0]![0], 0)], stage("s1", S1_ALL));
    expect((await dsaTrack()).modules).toEqual([
      ["How to learn", []],
      ["First program and first mistakes", ["hello-world-in-studio", "hello-world-in-studio-add-two"]],
      ["Storing, reading and calculating data", ["variables-and-data-types", "variables-and-data-types-add-two"]],
      ["Making decisions: if-else", []],
      ["Doing things again and again: loops", []],
    ]);
  });

  it("keeps an earlier stage's module that holds only problems in its place when a later stage comes", async () => {
    const problem = dsaItem({ placement: [{ track: "dsa-cp", module: S0[0]![0], position: 0 }] });
    await publish([problem, chapter("hello-world-in-studio", S0[1]![0], 0)], stage("s0", S0));
    await publish([chapter("variables-and-data-types", S1_ALL[0]![0], 0)], stage("s1", S1_ALL));
    expect((await dsaTrack()).modules.map(([title, items]) => [title, (items as unknown[]).length])).toEqual([
      ["How to learn", 1],
      ["First program and first mistakes", 2],
      ["Storing, reading and calculating data", 2],
      ["Making decisions: if-else", 0],
      ["Doing things again and again: loops", 0],
    ]);
  });

  it("keeps each item's place, which says a problem's chapter while its lesson is not published", async () => {
    const S6: [string, string][] = [["Binary trees", "Binary trees"]];
    const at = (slug: string, position: number) => dsaItem({ slug, title: `Problem ${slug}`, statement: `${prose(slug, 60)} ${own(slug)}`, placement: [{ track: "dsa-cp", module: S6[0]![0], position }] });
    const places = async () => {
      const [track] = await prep.tracks(practiceStaff(ORG), { withTranslations: true });
      const lessons = new Map((await prep.lessonBriefs(practiceStaff(ORG))).map((l) => [l.id, l]));
      const slugs = new Map((await practice.problems(practiceStaff(ORG))).map((p) => [p.id, p.slug]));
      const module = track!.modules[0]!;
      const own = curriculumPlaces(track!, lessons).get(module.id)!;
      return { track: track!, module: own.slug, items: module.items.map((i) => (i.lessonId === null ? [slugs.get(i.problemId!), i.place, own.chapters.get(i.problemId!)] : [lessons.get(i.lessonId)!.slug, i.place])) };
    };
    await publish([at("trie-of-names", 101)], stage("s6", S6));
    await publish([at("stall-row-tree", 2)], { ...stage("s6", S6), version: 2 });
    // The module is known by its title alone; its problems by their positions: 100 a chapter.
    const [first, second] = CURRICULA["dsa-cp"]!.stages[6]!.modules[0]!.chapters;
    const before = await places();
    expect(before).toMatchObject({ module: "s6-binary-trees", items: [["stall-row-tree", 2, first], ["trie-of-names", 101, second]] });
    // Saved whole by hand, in another order: each keeps its place.
    const { id, slug, title, description, position, published, modules } = before.track;
    await prep.saveTrack(ORG, id, { slug, title, description, position, published, modules: modules.map((m) => ({ title: m.title, items: [...m.items].reverse().map((i) => ({ problemId: i.problemId! })) })) });
    expect((await places()).items).toEqual([["trie-of-names", 101, second], ["stall-row-tree", 2, first]]);
    // The second chapter's lesson comes: its problems follow it, and only the first chapter is still said.
    await publish([chapter(second!, S6[0]![0], 100)], { ...stage("s6", S6), version: 3 });
    expect((await places()).items).toEqual([["stall-row-tree", 2, first], [second, 100], [`${second!}-add-two`, 100.001, undefined], ["trie-of-names", 101, undefined]]);
  });

  it("re-publishing a stage adds what is new and moves nothing else", async () => {
    await publish([chapter("how-to-learn-coding", S0[0]![0], 0)], stage("s0", S0));
    await publish([chapter("variables-and-data-types", S1[0]![0], 0)], stage("s1", S1));
    await publish([chapter("what-is-a-program", S0[0]![0], 1)], { ...stage("s0", S0), version: 2 });
    expect((await dsaTrack()).modules).toEqual([
      ["How to learn", ["how-to-learn-coding", "how-to-learn-coding-add-two", "what-is-a-program", "what-is-a-program-add-two"]],
      ["First program and first mistakes", []],
      ["Storing, reading and calculating data", ["variables-and-data-types", "variables-and-data-types-add-two"]],
    ]);
  });
});

describe("orderByKeys", () => {
  it("sorts by key, keeps an element without one after the one before it, and is stable", () => {
    const keys: Record<string, number | undefined> = { a: 3, b: undefined, c: 1, d: 1, e: undefined, f: 2 };
    expect(orderByKeys(["a", "b", "c", "d", "e", "f"], (x) => keys[x])).toEqual(["c", "d", "e", "f", "a", "b"]);
    expect(orderByKeys(["x", "c"], (x) => keys[x])).toEqual(["x", "c"]);
  });
});
