import { existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import type { PGlite } from "@electric-sql/pglite";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { LAUNCH_CATALOG, orgId, type OrgId } from "@parikshaa/core";
import { ContentStore, IdentityStore, pgliteExecutor, PracticeStore, practiceStaff, PrepStore } from "@parikshaa/store";
import { manifestProblems } from "./content-bundle.js";
import { formatReport, importStages, readFolder } from "./content-import.js";
import { projectIn, projectionProblems } from "./content-publish.js";
import { ContentUploads } from "./content-uploads.js";
import type { DsaItem } from "./content/types.js";
import { fakeRunner, MANIFEST, storyMcq } from "./testing/content-fixtures.js";
import { freshDatabase } from "./testing/harness.js";

/**
 * A language track (docs/content/LANGUAGE-TRACKS.md) teaches problems of the DSA course in its own modules too: its
 * manifest's `reuse`, through the repository's import.
 */

const ORG: OrgId = orgId("parikshaa");
const actor = { orgId: ORG, id: "content-import", name: "Content import from the repository" };
const LAUNCH = fileURLToPath(new URL("../../../content/launch", import.meta.url));
const TRACKS = ["C", "CPP", "JAVA", "PYTHON"];
let db: PGlite;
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
  prep = new PrepStore(sql);
  uploads = new ContentUploads({ store: new ContentStore(sql), practice, prep, run: fakeRunner().run });
  tmp = mkdtempSync(join(tmpdir(), "reuse-"));
});
afterEach(async () => {
  await db.close();
  rmSync(tmp, { recursive: true, force: true });
});

/** Items with a text of their own each, so that none is a copy of another. */
const TEXTS = ["sum-loop", "max-loop", "swap-all", "cpp-first-class", "cpp-second-class"];
const problem = (slug: string, track: string, module: string, position: number, over: object = {}) => ({ ...storyMcq(TEXTS.indexOf(slug)), slug, placement: [{ track, module, position }], ...over }) as unknown as { readonly slug: string };
const DSA = { slug: "dsa-cp", title: "DSA and CP", description: "Learn it all, from zero.", modules: ["Loops", "Arrays"] };
const track = (reuse?: readonly object[]) => ({ slug: "learn-cpp", title: "C++", description: "Learn C++ by solving.", modules: ["The base", "Classes"], ...(reuse === undefined ? {} : { reuse }) });
function folder(name: string, tracks: readonly object[], items: readonly { readonly slug: string }[]): string {
  const dir = join(tmp, name);
  rmSync(dir, { recursive: true, force: true });
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "manifest.json"), JSON.stringify({ schema: "parikshaa.content/bundle@1", manifest: { ...MANIFEST, bundle_id: `reuse-${name}`, tracks } }));
  for (const item of items) writeFileSync(join(dir, `${item.slug}.json`), JSON.stringify(item));
  return dir;
}
const run = (dir: string) => importStages({ uploads, actor, folders: [dir], publish: true, gates: "produce", wait: { ms: 0, tries: 2 }, sleep: async () => undefined });
/** Each module of a track with its problems' slugs, in order. */
async function modules(slug: string): Promise<Record<string, string[]>> {
  const names = new Map((await practice.problemBriefs(practiceStaff(ORG))).map((p) => [p.id, p.slug]));
  const t = (await prep.tracks(practiceStaff(ORG))).find((x) => x.slug === slug)!;
  return Object.fromEntries(t.modules.map((m) => [m.title, m.items.map((i) => names.get(i.problemId!)!)]));
}

describe("a manifest's reuse", () => {
  const base = [problem("sum-loop", "dsa-cp", "Loops", 1), problem("max-loop", "dsa-cp", "Loops", 2), problem("swap-all", "dsa-cp", "Arrays", 1)];
  const REUSE = [{ module: "The base", problems: ["swap-all", "sum-loop"] }];

  it("puts live problems in the track's module too, in its order, and leaves the course they are from alone", async () => {
    const course = await run(folder("s1", [DSA], base));
    expect(course.stages[0]!.items.flatMap((i) => i.problems)).toEqual([]);
    expect(course.ok).toBe(true);
    const report = await run(folder("cpp", [track(REUSE)], [problem("cpp-first-class", "learn-cpp", "Classes", 1)]));
    expect(report).toMatchObject({ ok: true, stages: [{ published: 1, reuse: { placed: 2, warnings: [] } }] });
    expect(formatReport(report)).toContain("problems of other tracks in place: 2");
    expect(await modules("learn-cpp")).toEqual({ "The base": ["swap-all", "sum-loop"], Classes: ["cpp-first-class"] });
    expect(await modules("dsa-cp")).toEqual({ Loops: ["sum-loop", "max-loop"], Arrays: ["swap-all"] });

    // A later version of a reused problem moves nothing, and neither does another problem of the track.
    await run(folder("s1", [DSA], [problem("sum-loop", "dsa-cp", "Loops", 1, { version: 2 })]));
    await run(folder("cpp", [track(REUSE)], [problem("cpp-second-class", "learn-cpp", "Classes", 2)]));
    expect(await modules("learn-cpp")).toEqual({ "The base": ["swap-all", "sum-loop"], Classes: ["cpp-first-class", "cpp-second-class"] });
    expect(await modules("dsa-cp")).toEqual({ Loops: ["sum-loop", "max-loop"], Arrays: ["swap-all"] });
  });

  it("warns of a problem that is not on the site, and puts it in when the bundle is imported again", async () => {
    await run(folder("s1", [DSA], base.slice(0, 1)));
    const cpp = folder("cpp", [track(REUSE)], [problem("cpp-first-class", "learn-cpp", "Classes", 1)]);
    const first = await run(cpp);
    expect(first.stages[0]!.reuse).toEqual({ placed: 1, warnings: ["learn-cpp: 1 problems to reuse are not on the site (swap-all): publish them, then import this again"] });
    await run(folder("s1", [DSA], base));
    expect((await run(cpp)).stages[0]!.reuse).toEqual({ placed: 2, warnings: [] });
    expect((await modules("learn-cpp"))["The base"]).toEqual(["swap-all", "sum-loop"]);
  });

  it("is refused with a module the track does not have, or a problem twice", () => {
    const doc = (reuse: readonly object[]) => ({ schema: "parikshaa.content/bundle@1", manifest: { ...MANIFEST, tracks: [track(reuse)] } });
    expect(manifestProblems(doc(REUSE))).toEqual([]);
    expect(manifestProblems(doc([{ module: "Nowhere", problems: ["a-b"] }]))[0]?.message).toContain('the module "Nowhere" is not one of');
    expect(manifestProblems(doc([...REUSE, { module: "Classes", problems: ["sum-loop"] }]))[0]?.message).toContain("sum-loop is in the track twice");
  });
});

describe("study plans and company mocks", () => {
  const plan = (modules: readonly string[], reuse: readonly object[]) => ({
    slug: "plan-first-steps",
    title: "First steps",
    description: "Three problems to begin with.",
    modules,
    reuse,
    translations: { "hi-Latn": { title: "Pehle kadam", description: "Shuru karne ke teen sawaal.", modules: modules.map((m) => `${m} hg`) } },
  });
  const course = () => run(folder("s1", [DSA], [problem("sum-loop", "dsa-cp", "Loops", 1), problem("max-loop", "dsa-cp", "Loops", 2), problem("swap-all", "dsa-cp", "Arrays", 1)]));

  it("puts a plan on the site from a folder with no item, again when its modules change, and offers it nowhere as a course", async () => {
    await course();
    const first = await run(folder("plans", [plan(["Begin", "Go on"], [{ module: "Begin", problems: ["sum-loop"] }, { module: "Go on", problems: ["swap-all", "max-loop"] }])], []));
    expect(first).toMatchObject({ ok: true, stages: [{ published: 0, reuse: { placed: 3, warnings: [] } }] });
    expect(await modules("plan-first-steps")).toEqual({ Begin: ["sum-loop"], "Go on": ["swap-all", "max-loop"] });
    const again = await run(folder("plans", [plan(["Go on", "The end"], [{ module: "Go on", problems: ["max-loop"] }, { module: "The end", problems: ["sum-loop", "swap-all"] }])], []));
    expect(again).toMatchObject({ ok: true, stages: [{ reuse: { placed: 3, warnings: [] } }] });
    expect(await modules("plan-first-steps")).toEqual({ "Go on": ["max-loop"], "The end": ["sum-loop", "swap-all"] });
    expect(await modules("dsa-cp")).toEqual({ Loops: ["sum-loop", "max-loop"], Arrays: ["swap-all"] });
  });

  it("puts the mocks' track up for its contests, with nothing in its modules", async () => {
    await course();
    const mocks = {
      slug: "company-mocks",
      title: "Company-style mocks",
      description: "Timed practice in the shape of a round.",
      modules: ["Anaar Labs"],
      checkpoints: [{ id: "mock-anaar-1", title: "Anaar-style mock 1", after_module: "Anaar Labs", kind: "contest", minutes: 60, pass_percent: 60, sets: [["cpp-first-class"]] }],
    };
    const { placement: _, ...kept } = problem("cpp-first-class", "company-mocks", "Anaar Labs", 1) as unknown as { slug: string; placement: unknown };
    const report = await run(folder("companies", [mocks], [{ ...kept, reserved: true } as unknown as { slug: string }]));
    expect(report).toMatchObject({ ok: true, stages: [{ published: 1, stageTests: { saved: ["mock-anaar-1"], warnings: [] } }] });
    expect(await modules("company-mocks")).toEqual({ "Anaar Labs": [] });
  });

  it("names only problems of content/launch that are open, once in a plan, and as the script writes them", () => {
    const doc = JSON.parse(readFileSync(join(LAUNCH, "PLANS", "manifest.json"), "utf8")) as { manifest: { tracks: { slug: string }[] } };
    expect(manifestProblems(doc)).toEqual([]);
    expect(LAUNCH_CATALOG.nodes.filter((n) => n.kind === "sheet" && n.id.startsWith("sheet-plan-")).map((n) => (n.source as { track: string }).track)).toEqual(doc.manifest.tracks.map((t) => t.slug));
  });
});

describe("the language tracks of content/launch", () => {
  it("hold 600 problems, each in its track's one language, that publish in English and Hinglish", () => {
    const LANGUAGE: Readonly<Record<string, string>> = { C: "c", CPP: "cpp", JAVA: "java", PYTHON: "python" };
    const counts = TRACKS.map((t) => {
      const { items } = readFolder(join(LAUNCH, t)).bundle;
      for (const b of items) {
        const item = b.item as unknown as DsaItem;
        const tests = item.test_plan[0]!.tests!.map((x, i) => ({ id: `samples-${i + 1}`, group: "samples", hidden: false, input: x.input, expected: x.expected ?? "" }));
        for (const lang of ["en", "hi-Latn"] as const) {
          const projection = projectIn("dsa-problem", item, { tests: [...tests, { id: "edge-1", group: "edge", hidden: true, input: "1\n", expected: "1\n" }] }, lang);
          if (projection?.kind !== "problem") throw new Error(`${b.file}: no ${lang}`);
          expect(projectionProblems(projection).map((p) => p.message), b.file).toEqual([]);
          expect(projection.problem.question, b.file).toMatchObject({ language: LANGUAGE[t], languages: [LANGUAGE[t]] });
          // The editorial's code is the track's, never the Python program that makes the expected outputs.
          if (t !== "PYTHON") expect(projection.problem.editorial, b.file).toContain(`\`\`\`${LANGUAGE[t]!}\n`);
        }
      }
      return items.length;
    });
    expect(counts).toEqual([120, 160, 170, 150]);
  }, 120_000);

  it("reuse only problems the DSA course has, none of a timed test, 200 to 300 a track", () => {
    const course = new Set<string>();
    for (const stage of ["S0", "S1", "S2", "S3"])
      for (const chapter of readdirSync(join(LAUNCH, stage), { withFileTypes: true }).filter((d) => d.isDirectory() && !["checkpoints", "contests"].includes(d.name)))
        try {
          for (const slug of readdirSync(join(LAUNCH, stage, chapter.name, "problems"))) course.add(slug);
        } catch {
          /* a chapter with a lesson alone */
        }
    const counts = TRACKS.map((t) => {
      const doc = JSON.parse(readFileSync(join(LAUNCH, t, "manifest.json"), "utf8")) as { manifest: { tracks: { reuse: { problems: string[] }[] }[] } };
      expect(manifestProblems(doc), t).toEqual([]);
      const slugs = doc.manifest.tracks[0]!.reuse.flatMap((x) => x.problems);
      expect(slugs.filter((s) => !course.has(s)), t).toEqual([]);
      return slugs.length;
    });
    expect(counts).toEqual([200, 300, 300, 270]);
  });

  it("the subject tracks too: maths from the whole DSA course, JavaScript from its base", () => {
    const course = new Set<string>();
    for (const stage of readdirSync(LAUNCH).filter((x) => /^S\d+$/.test(x)))
      for (const chapter of readdirSync(join(LAUNCH, stage)))
        if (!["checkpoints", "contests"].includes(chapter) && existsSync(join(LAUNCH, stage, chapter, "problems"))) for (const slug of readdirSync(join(LAUNCH, stage, chapter, "problems"))) course.add(slug);
    const counts = ["MATHS", "JAVASCRIPT", "NUMPY", "PANDAS", "CONCURRENCY", "SHELL"].map((t) => {
      const doc = JSON.parse(readFileSync(join(LAUNCH, t, "manifest.json"), "utf8")) as { manifest: { tracks: { reuse?: { problems: string[] }[] }[] } };
      expect(manifestProblems(doc), t).toEqual([]);
      const slugs = (doc.manifest.tracks[0]!.reuse ?? []).flatMap((x) => x.problems);
      expect(slugs.filter((s) => !course.has(s)), t).toEqual([]);
      return slugs.length;
    });
    expect(counts).toEqual([470, 270, 0, 0, 0, 0]);
  });
});
