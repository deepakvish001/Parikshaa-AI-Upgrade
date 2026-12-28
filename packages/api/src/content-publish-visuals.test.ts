import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import type Anthropic from "@anthropic-ai/sdk";
import type { PGlite } from "@electric-sql/pglite";
import type { FastifyInstance } from "fastify";
import { afterAll, afterEach, beforeAll, describe, expect, it } from "vitest";
import { orgId, withMarkerAlt } from "@parikshaa/core";
import { execute, type RunRequest, type RunResult } from "@parikshaa/runner";
import { ContentStore, pgliteExecutor, PracticeStore, practiceStaff, PrepStore } from "@parikshaa/store";
import { overlaysOf, project, projectIn, projectionProblems, visualsOf, type Projection } from "./content-publish.js";
import { formatReproject, reprojectLive } from "./content-reproject.js";
import type { ContentUploads } from "./content-uploads.js";
import { buildItemVisuals, builtVisualsOf, TRACE_GEN, visualFailuresOf, withVisuals } from "./content-visuals.js";
import { VIZ_HARNESS } from "./content/viz-harness.js";
import { BILINGUAL_MANIFEST, bilingualDsa, bilingualLesson } from "./testing/bilingual-fixtures.js";
import { bundleJson, FAKE_PROGRAMS, fakeRunner, lessonItem, SUM } from "./testing/content-fixtures.js";
import { addOrganisation, addStaff, bearer, enrolTotp, freshDatabase, signIn, wire } from "./testing/harness.js";

/**
 * Publishing dry runs (plan P20a, lane 3A of docs/learn/launch/STAGING-FINISH.md): a DSA editorial's traced dry run
 * (trace@1, built by the upload's check as the visuals command builds it) and a lesson's hand-written one (frames@1)
 * each become a row of `content_visuals`, and the text keeps its marker, `[[visual:<id>]]`, only where that row is
 * written, in the same transaction. Every other visual is text, as before. The harness runs for real here, on this
 * machine's python3 through the runner's own `execute`, as content-visuals.test.ts runs it; every other program runs on
 * the fake runner.
 */

const ORG = orgId("org-a");
const SLUG = "list-total";
const LESSON = "os-what-a-process-is";

/** The Python reference, its steps marked for the trace harness; the fake runner runs it as the plain one. */
const TRACED_PY = [
  "import sys",
  "data = sys.stdin.read().split()",
  "n = int(data[0])",
  "total = 0  # viz: start",
  "for i in range(n):",
  "    total = total + int(data[1 + i])  # viz: add",
  "print(total)  # viz: done",
  "",
].join("\n");

const TRACE = {
  schema: "parikshaa.visual/trace@1",
  input: { test: "samples-1" },
  watch: ["total", "i", "n"],
  steps: {
    start: { caption: "total starts at {total}." },
    add: { caption: "Add value {i + 1}: the total is {total}." },
    done: { caption: "Print the total, {total}." },
  },
  end: { caption: "Printed {join($out)}." },
  view: [
    { id: "vars", layer: "vars", names: ["i", "total"] },
    { id: "out", layer: "output", label: "output" },
  ],
  frames: { min: 3, max: 12, sample: "spread" },
  code_sync: ["python"],
};
const ALT = "The running total after each value of 1 2 3.";
const HG_ALT = "1 2 3 ki har value ke baad chalta total.";
const HG_TRACE = {
  id: "walk",
  alt: HG_ALT,
  data: {
    steps: { start: { caption: "total {total} se shuru." }, add: { caption: "Value {i + 1} jodo: total {total}." }, done: { caption: "Total {total} chhapo." } },
    end: { caption: "Chhapa {join($out)}." },
  },
};

type Traced = ReturnType<typeof bilingualDsa> & { readonly visuals: readonly { id: string; kind: string; alt: string; data: Record<string, unknown> }[] };

/** The bilingual DSA problem with a traced dry run in place of its table of frames, in both languages. */
function tracedDsa(over: { readonly version?: number; readonly steps?: Record<string, unknown>; readonly editorial?: string } = {}): Traced {
  const item = bilingualDsa();
  return {
    ...item,
    version: over.version ?? 1,
    ...(over.editorial === undefined ? {} : { editorial: over.editorial }),
    solutions: item.solutions.map((s) => (s.role === "reference" && s.lang === "python" ? { ...s, src: TRACED_PY } : s)),
    visuals: [{ id: "walk", kind: "dry-run", alt: ALT, data: { ...TRACE, ...(over.steps === undefined ? {} : { steps: over.steps }) } }],
    translations: { "hi-Latn": { ...item.translations["hi-Latn"], visuals: [{ ...HG_TRACE, data: { ...HG_TRACE.data, steps: hinglishSteps(over.steps ?? TRACE.steps) } }] } },
  } as unknown as Traced;
}

/** Each step's Hinglish caption: the fixture's, or one for a step only a test adds or recaptions. */
const HG_CAPTIONS: Readonly<Record<string, string>> = {
  "total starts at {total}.": "total {total} se shuru.",
  "Add value {i + 1}: the total is {total}.": "Value {i + 1} jodo: total {total}.",
  "Print the total, {total}.": "Total {total} chhapo.",
  "The total, {total}, is printed.": "Total {total} chhapa jaata hai.",
  "Never reached.": "Yahan kabhi nahi pahunche.",
};
const hinglishSteps = (steps: Record<string, unknown>) =>
  Object.fromEntries(Object.entries(steps).map(([k, v]) => [k, { caption: HG_CAPTIONS[(v as { caption: string }).caption] ?? (v as { caption: string }).caption }]));

/** A lesson with a hand-written dry run (frames@1). */
const FIB = {
  id: "fib-stack",
  kind: "dry-run",
  alt: "The call stack while fib(2) runs.",
  data: {
    schema: "parikshaa.visual/frames@1",
    layers: [{ id: "stack", layer: "array", label: "call stack (bottom to top)" }],
    frames: [
      { step: "call", caption: "main calls fib(2). Its frame goes on the stack.", state: { stack: { cells: ["fib(2)"], active: 0 } } },
      { step: "return", caption: "fib(2) returns 1.", state: { stack: { cells: ["fib(2)"], active: 0 } } },
    ],
  },
};
const FIB_HG = {
  alt: "fib(2) chalte waqt call stack.",
  data: { layers: [{ id: "stack", label: "call stack (neeche se upar)" }], frames: [{ caption: "main fib(2) ko bulata hai. Uska frame stack par jaata hai." }, { caption: "fib(2) 1 lautata hai." }] },
};
/** The bilingual lesson with the dry run in its second section, in both languages. */
const withRun = (over: Record<string, unknown> = {}) => {
  const item = bilingualLesson();
  const hi = item.translations["hi-Latn"];
  return {
    ...item,
    sections: item.sections.map((s, i) => (i === 1 ? { ...s, visual: FIB } : s)),
    translations: { "hi-Latn": { ...hi, sections: hi.sections.map((s, i) => (i === 1 ? { ...s, visual: FIB_HG } : s)) } },
    ...over,
  };
};
/** The gates' tests, as `built` holds them: the samples and a hidden one. */
const SAMPLES = {
  tests: [
    { id: "samples-1", group: "samples", hidden: false, input: "3\n1 2 3\n", expected: "6\n" },
    { id: "samples-2", group: "samples", hidden: false, input: "2\n-5 5\n", expected: "0\n" },
    { id: "minimal-1", group: "minimal", hidden: true, input: "1\n7\n", expected: "7\n" },
  ],
};

let workRoot: string;
beforeAll(() => {
  workRoot = mkdtempSync(join(tmpdir(), "publish-visuals-"));
});
afterAll(() => rmSync(workRoot, { recursive: true, force: true }));

/** The trace harness's programs run for real; the rest on the fake runner, which knows the traced reference as the plain one. */
const harness: RunRequest[] = [];
const fake = fakeRunner(new Map([[TRACED_PY, FAKE_PROGRAMS.get(SUM.python)!]]));
const run = (request: RunRequest): Promise<RunResult> => {
  if (request.source.startsWith(VIZ_HARNESS)) {
    harness.push(request);
    return execute(request, { workRoot, slot: null });
  }
  return fake.run(request);
};

let db: PGlite;
let app: FastifyInstance;
let uploads: ContentUploads;
let owner: string;

async function setUp() {
  harness.length = 0;
  db = await freshDatabase();
  let identity;
  ({ app, identity, contentUploads: uploads } = await wire(pgliteExecutor(db), { client: {} as unknown as Anthropic, runner: { run }, testSleep: async () => undefined }));
  await addOrganisation(identity, "org-a", "Parikshaa");
  await addStaff(identity, ORG, "owner@parikshaa.test", "owner", "Asha Rao");
  await db.exec(`SET ROLE parikshaa_app`);
  owner = await signIn(app, "owner@parikshaa.test");
  await enrolTotp(app, owner);
  expect((await call("PUT", owner, "/practice-admin/site", { slug: "learn", title: "Parikshaa Learn", welcome: "", open: true })).statusCode).toBe(200);
}

afterEach(async () => {
  await app?.close();
  await db?.close();
});

const call = (method: "GET" | "POST" | "PUT", token: string, url: string, payload?: object) => app.inject({ method, url, headers: bearer(token), ...(payload === undefined ? {} : { payload }) });

/** Upload from the console, as the owner's team does (6 Dec 2026), and wait for the checks. */
async function upload(items: readonly unknown[]) {
  const res = await call("POST", owner, "/practice-admin/content/uploads", { name: "bundle.json", file: Buffer.from(bundleJson(items, BILINGUAL_MANIFEST)).toString("base64") });
  expect(res.statusCode, res.payload).toBe(201);
  await uploads.idle(ORG);
  const done = (await call("GET", owner, `/practice-admin/content/uploads/${res.json().id}`)).json() as { id: string; items: { slug: string; status: string; problems: unknown; warnings: string[] }[] };
  for (const item of done.items) expect(item.status, JSON.stringify(item.problems)).toBe("passed");
  return done;
}
async function publish(id: string) {
  const res = await call("POST", owner, "/practice-admin/content/publish", { upload: id });
  expect(res.json()).toMatchObject({ refused: [] });
}
/** As owner, outside the row policies. */
async function asOwner<T>(text: string, params: unknown[] = []): Promise<T[]> {
  await db.exec(`RESET ROLE`);
  const out = await db.query<T>(text, params);
  await db.exec(`SET ROLE parikshaa_app`);
  return out.rows;
}
const stores = () => ({ content: new ContentStore(pgliteExecutor(db)), practice: new PracticeStore(pgliteExecutor(db)), prep: new PrepStore(pgliteExecutor(db)) });
const problemRow = async () => (await stores().practice.problemBySlug(practiceStaff(ORG), SLUG, { withTranslations: true }))!;
const lessonBody = async () => (await stores().prep.lessonBySlug(practiceStaff(ORG), LESSON))!.body;
const kept = async (slug = SLUG) => (await stores().content.item(ORG, "problem", slug))!;
/** The live visuals, as `content_visuals` holds them. */
const visualRows = () =>
  asOwner<{ visual_key: string; owner: string; locked_with: string; source: string; kind: string; item_version: number; hash: string; frames: number; alt: unknown }>(
    `SELECT visual_key, CASE WHEN lesson_id IS NULL THEN 'problem' ELSE 'lesson' END AS owner, locked_with, source, kind, item_version, hash, frames, alt
       FROM content_visuals ORDER BY visual_key`,
  );
const MARKER = "\n\n[[visual:walk]]\n\n";
const hinglishEditorial = (row: { translations?: unknown }) => (row.translations as { "hi-Latn": { editorial: string } })["hi-Latn"].editorial;

/** A scene (docs/learn/ML-WEB-BUILD.md): a choice of two, one frame for the first and three for the second. */
const SCENE_DOC = (() => {
  const frame = (n: number) => ({ caption: { en: `Total ${n}.`, "hi-Latn": `Total ${n} hai.` }, panels: [{ type: "bars", names: ["total"], values: [n], range: [0, 9] }] });
  return {
    schema: "parikshaa.visual/scene@1",
    controls: [{ id: "list", kind: "choice", label: { en: "List" }, values: ["short", "long"], start: 0 }],
    marks: [],
    scenes: [{ frames: [frame(1)] }, { frames: [frame(1), frame(3), frame(6)] }],
  };
})();
const SCENE = { id: "scene", kind: "scene", alt: "The total as each value is added.", data: SCENE_DOC };
const SCENE_HG = { id: "scene", alt: "Har value jodne par total kitna hua." };
/** The traced problem with a scene under its statement too. */
const withScene = (data: unknown = SCENE_DOC) => {
  const item = tracedDsa();
  const hi = (item as unknown as { translations: { "hi-Latn": { visuals: unknown[] } } }).translations["hi-Latn"];
  return { ...item, visuals: [...item.visuals, { ...SCENE, data }], translations: { "hi-Latn": { ...hi, visuals: [...hi.visuals, SCENE_HG] } } };
};
/** An ML problem's shape: Python alone, a scene, no dry run and no marker. */
const sceneOnly = () => {
  const item = withScene() as unknown as ReturnType<typeof bilingualDsa>;
  const hi = item.translations["hi-Latn"];
  const plain = (md: string) => md.replace(MARKER, "\n\n");
  const python = (r: Readonly<Record<string, unknown>>) => Object.fromEntries(Object.entries(r).filter(([lang]) => lang === "python"));
  return {
    ...item,
    languages: ["python"],
    starters: python(item.starters),
    solutions: item.solutions.filter((s: { lang: string }) => s.lang === "python"),
    limits: { ...item.limits, time_ms: python(item.limits.time_ms) },
    editorial: plain(item.editorial),
    visuals: [SCENE],
    translations: { "hi-Latn": { ...hi, editorial: plain((hi as { editorial: string }).editorial), visuals: [SCENE_HG] } },
  };
};

describe("what publishing marks (lane 3A)", () => {
  const problemOf = (p: Projection | null) => {
    if (p?.kind !== "problem") throw new Error("expected a problem");
    return p;
  };
  const local = (request: RunRequest) => execute(request, { workRoot, slot: null });

  it("marks a traced dry run whose doc is built for what the item holds now, in both languages, and gives its row", async () => {
    const item = tracedDsa();
    const build = await buildItemVisuals(item, local);
    expect(build.problems).toEqual([]);
    const built = withVisuals(SAMPLES, item, build.visuals);
    const projected = problemOf(project("dsa-problem", item, built));
    expect(projected.problem.editorial).toContain(MARKER);
    expect(projected.visuals).toHaveLength(1);
    expect(projected.visuals[0]).toMatchObject({ key: "walk", kind: "dry-run", source: "trace", lockedWith: "editorial", alt: { en: ALT, "hi-Latn": HG_ALT }, hash: build.visuals[0]!.hash, bytes: build.visuals[0]!.bytes, frames: build.visuals[0]!.frames });
    expect(projectionProblems(projected)).toEqual([]);
    // The Hinglish text marks it in the same place; the doc holds both languages' words.
    const hi = problemOf(projectIn("dsa-problem", item, built, "hi-Latn"));
    expect(hi.problem.editorial).toContain(MARKER);
    expect((overlaysOf("dsa-problem", item, built)!.main["hi-Latn"] as { editorial: string }).editorial).toBe(hi.problem.editorial);
    // A reader without the player gets the alt in its place, in its language.
    const alt = withMarkerAlt(projected.problem.editorial, { visuals: projected.visuals }, "en");
    expect(alt).toContain(`\n\n${ALT}\n\n`);
    expect(alt).not.toContain("[[");
    expect(withMarkerAlt(hi.problem.editorial, { visuals: hi.visuals }, "hi-Latn")).toContain(`\n\n${HG_ALT}\n\n`);
    // Before lane 3A, and wherever it is not drawn, its alt in italics.
    expect(problemOf(project("dsa-problem", item, built, "before-3a")).problem.editorial).toBe(projected.problem.editorial.replace(MARKER, `\n\n*${ALT}*\n\n`));
  });

  it("shows a dry run as its alt when its doc was built for other inputs, never built, or is not one the table takes", async () => {
    const item = tracedDsa();
    const build = await buildItemVisuals(item, local);
    const built = withVisuals(SAMPLES, item, build.visuals);
    const asText = `\n\n*${ALT}*\n\n`;
    // A new caption: the doc kept is the earlier one's (a text-only import keeps it), so it is not drawn.
    const recaptioned = tracedDsa({ steps: { ...TRACE.steps, done: { caption: "The total, {total}, is printed." } } });
    const stale = problemOf(project("dsa-problem", recaptioned, built));
    expect([stale.problem.editorial.includes(asText), stale.visuals]).toEqual([true, []]);
    expect(visualsOf("dsa-problem", recaptioned, built).asText).toEqual([expect.stringContaining("dry run walk: not built for what the item holds now")]);
    // Never built.
    expect(problemOf(project("dsa-problem", item, SAMPLES)).problem.editorial).toContain(asText);
    // A doc the guard refuses, or over the table's frames.
    const broken = { ...built, visuals: [{ ...build.visuals[0]!, doc: { ...build.visuals[0]!.doc, schema: "parikshaa.visual/frames@9" } }] };
    expect(problemOf(project("dsa-problem", item, broken as never)).visuals).toEqual([]);
    expect(visualsOf("dsa-problem", item, broken).asText).toEqual([expect.stringContaining("dry run walk: the doc is refused")]);
  });

  it("gives a scene its row, opened with the statement, and marks it in no text; one the page cannot draw has none, and says why", () => {
    const item = withScene();
    const projected = problemOf(project("dsa-problem", item, SAMPLES));
    expect(projected.visuals).toEqual([
      { key: "scene", kind: "scene", source: "authored", lockedWith: "statement", alt: { en: SCENE.alt, "hi-Latn": SCENE_HG.alt }, size: { w: 640, h: 360 }, doc: SCENE_DOC, hash: expect.stringMatching(/^[0-9a-f]{64}$/), bytes: expect.any(Number), frames: 3 },
    ]);
    expect(projectionProblems(projected)).toEqual([]);
    expect(projected.problem.editorial).toBe(problemOf(project("dsa-problem", tracedDsa(), SAMPLES)).problem.editorial);
    // An editorial that names it gets its alt: the page draws it under the statement, once.
    const named = problemOf(project("dsa-problem", { ...item, editorial: `${item.editorial}\n\n[[visual:scene]]` }, SAMPLES));
    expect(named.problem.editorial).toMatch(new RegExp(`\\*${SCENE.alt.replace(".", "\\.")}\\*$`));
    // Its row is the same whatever the order of its keys.
    const { scenes, ...rest } = SCENE_DOC;
    expect(problemOf(project("dsa-problem", withScene({ scenes, ...rest }), SAMPLES)).visuals[0]!.hash).toBe(projected.visuals[0]!.hash);

    const broken = withScene({ ...SCENE_DOC, scenes: [] });
    expect(problemOf(project("dsa-problem", broken, SAMPLES)).visuals).toEqual([]);
    expect(visualsOf("dsa-problem", broken, SAMPLES).asText).toEqual([expect.stringMatching(/^scene scene: the doc is refused: scene\.scenes .*; not shown on Learn$/), expect.stringContaining("dry run walk")]);
  });

  it("marks a lesson's hand-written dry run as it builds, with its Hinglish; a table stays a table, with no row", () => {
    const table = { id: "kinds", kind: "table", alt: "Three kinds of loop, side by side.", data: { headers: ["Loop", "When"], rows: [["for", "a count"]] } };
    const sections = lessonItem().sections;
    const item = lessonItem({ sections: [sections[0], { ...sections[1]!, visual: FIB }, { ...sections[2]!, visual: table }, ...sections.slice(3)] });
    const projected = project("lesson", item, {});
    if (projected.kind !== "lesson") throw new Error("expected a lesson");
    expect(projected.lesson.body).toContain("\n\n[[visual:fib-stack]]\n\n");
    expect(projected.lesson.body).toContain("| Loop | When |\n| --- | --- |\n| for | a count |");
    expect(projected.visuals.map((v) => [v.key, v.kind, v.source, v.lockedWith, v.frames])).toEqual([["fib-stack", "dry-run", "authored", "lesson", 2]]);
    // One that does not build is text, and says why.
    const unbuilt = { ...FIB, data: { ...FIB.data, frames: [] } };
    const broken = lessonItem({ sections: [sections[0], { ...sections[1]!, visual: unbuilt }, ...sections.slice(2)] });
    const text = project("lesson", broken, {});
    expect(text.kind === "lesson" && [text.visuals, text.lesson.body.includes("*The call stack while fib(2) runs.*")]).toEqual([[], true]);
    expect(visualsOf("lesson", broken, {}).asText).toEqual([expect.stringContaining("dry run fib-stack does not build (visual fib-stack: has no frames)")]);
  });
});

describe("publishing dry runs (lane 3A)", () => {
  it("builds the traced dry run in the upload's check, and writes each dry run's row with the text that marks it", async () => {
    await setUp();
    const done = await upload([tracedDsa(), withRun()]);
    // Built as the visuals command builds it: two harness runs, the doc in the draft's built.
    expect(harness).toHaveLength(2);
    const draft = builtVisualsOf((await kept()).built);
    expect(draft.map((v) => [v.id, v.gen, v.report.test])).toEqual([["walk", TRACE_GEN, "samples-1"]]);
    expect(done.items.find((i) => i.slug === SLUG)!.warnings.filter((w) => w.startsWith("dry run"))).toEqual([]);

    await publish(done.id);
    const problem = await problemRow();
    expect(problem.editorial).toContain(MARKER);
    expect(hinglishEditorial(problem)).toContain(MARKER);
    expect(await lessonBody()).toContain("\n\n[[visual:fib-stack]]\n\n");
    expect(await visualRows()).toEqual([
      { visual_key: "fib-stack", owner: "lesson", locked_with: "lesson", source: "authored", kind: "dry-run", item_version: 1, hash: expect.stringMatching(/^[0-9a-f]{64}$/), frames: 2, alt: { en: FIB.alt, "hi-Latn": FIB_HG.alt } },
      { visual_key: "walk", owner: "problem", locked_with: "editorial", source: "trace", kind: "dry-run", item_version: 1, hash: draft[0]!.hash, frames: draft[0]!.frames, alt: { en: ALT, "hi-Latn": HG_ALT } },
    ]);
    // What the learner API lists behind the editorial's lock: the row, by key.
    expect((await stores().practice.visuals.listFor(ORG, { kind: "problem", id: problem.id })).map((v) => [v.key, v.hash])).toEqual([["walk", draft[0]!.hash]]);
  });

  it("publishes an ML problem's scene without a dry run or a marker; re-projecting leaves it, and writes one that is missing", async () => {
    await setUp();
    const done = await upload([sceneOnly()]);
    expect(harness).toHaveLength(0);
    expect(done.items[0]!.warnings.filter((w) => w.includes("scene"))).toEqual([]);
    await publish(done.id);
    const row = { visual_key: "scene", owner: "problem", locked_with: "statement", source: "authored", kind: "scene", item_version: 1, hash: expect.stringMatching(/^[0-9a-f]{64}$/), frames: 3, alt: { en: SCENE.alt, "hi-Latn": SCENE_HG.alt } };
    expect(await visualRows()).toEqual([row]);
    const problem = await problemRow();
    expect(problem.editorial + hinglishEditorial(problem) + JSON.stringify(problem.question)).not.toContain("[[visual:");

    // Signed out, the editorial shut: the scene is there with the statement.
    const L = `/practice/learn/problems/${SLUG}`;
    const view = (await app.inject({ method: "GET", url: `${L}?textLang=hi-Latn&embeds=1` })).json();
    expect(view).toMatchObject({ editorial: null, editorialLocked: true, visuals: [{ key: "scene", kind: "scene", source: "authored", alt: row.alt, size: { w: 640, h: 360 }, frames: 3, takenDown: false }] });
    const doc = await app.inject({ method: "GET", url: `${L}/visuals/scene` });
    expect(doc.statusCode, doc.payload).toBe(200);
    expect(doc.json()).toEqual({ key: "scene", kind: "scene", source: "authored", hash: view.visuals[0].hash, doc: SCENE_DOC });

    const again = () => reprojectLive({ ...stores(), orgId: ORG, dryRun: false });
    await again();
    expect(await visualRows()).toEqual([row]);
    // As a problem published before 0121 stands: without its row.
    await asOwner(`DELETE FROM content_visuals`);
    await again();
    expect(await visualRows()).toEqual([row]);
  });

  it("keeps the doc a text-only version leaves as it is, builds it again when a caption changes, and shows the alt when it cannot", async () => {
    await setUp();
    await publish((await upload([tracedDsa(), withRun()])).id);
    const first = (await visualRows()).find((r) => r.visual_key === "walk")!;

    // A new editorial: the runner gets nothing, the doc and its row stay, the row now from version 2.
    const editorial = `${tracedDsa().editorial}\n\nA paragraph the writer added: read the statement once more before you code.`;
    harness.length = 0;
    await publish((await upload([tracedDsa({ version: 2, editorial })])).id);
    expect(harness).toHaveLength(0);
    expect((await visualRows()).find((r) => r.visual_key === "walk")).toEqual({ ...first, item_version: 2 });
    expect((await problemRow()).editorial).toContain("A paragraph the writer added");

    // A new caption: built again, two harness runs, a new doc in the same row.
    const steps = { ...TRACE.steps, done: { caption: "The total, {total}, is printed." } };
    await publish((await upload([tracedDsa({ version: 3, editorial, steps })])).id);
    expect(harness).toHaveLength(2);
    const third = (await visualRows()).find((r) => r.visual_key === "walk")!;
    expect([third.item_version, third.hash === first.hash]).toEqual([3, false]);

    // A step its reference does not mark: not built, a warning; the item passes and shows the alt, its row gone.
    const broken = { ...steps, lost: { caption: "Never reached." } };
    const done = await upload([tracedDsa({ version: 4, editorial, steps: broken })]);
    expect(done.items[0]!.warnings).toContainEqual(expect.stringMatching(/^dry run not built \(Learn shows its alt text until it is\): visual walk: step lost has no `# viz: lost` in the python reference$/));
    expect(visualFailuresOf((await kept()).built).map((f) => f.id)).toEqual(["walk"]);
    await publish(done.id);
    expect((await problemRow()).editorial).toContain(`\n\n*${ALT}*\n\n`);
    expect((await problemRow()).editorial).not.toContain("[[visual:");
    expect((await visualRows()).map((r) => r.visual_key)).toEqual(["fib-stack"]);
    // Its next text-only version is not run again for the same refusal: the visuals command runs it.
    harness.length = 0;
    const again = await upload([tracedDsa({ version: 5, editorial: `${editorial} Once more.`, steps: broken })]);
    expect(harness).toHaveLength(0);
    expect(again.items[0]!.warnings).toContainEqual(expect.stringContaining("visual walk: step lost has no `# viz: lost`"));

    // A lesson's new version without its dry run: its row goes.
    await publish((await upload([bilingualLesson({ version: 2 })])).id);
    expect(await visualRows()).toEqual([]);
  });

  it("publishes with each dry run as its alt when its row cannot be written, never a marker without its row; re-projecting writes both", async () => {
    await setUp();
    const done = await upload([tracedDsa(), withRun()]);
    await asOwner(`REVOKE INSERT ON content_visuals FROM parikshaa_app`);
    await publish(done.id);
    // Published, as lane 1A's server wrote it: each dry run as text, no marker, no row.
    const problem = await problemRow();
    expect(problem.editorial).not.toContain("[[visual:");
    expect(problem.editorial).toContain(`\n\n*${ALT}*\n\n`);
    expect(hinglishEditorial(problem)).not.toContain("[[visual:");
    expect(await lessonBody()).not.toContain("[[visual:");
    expect(await visualRows()).toEqual([]);
    expect((await kept()).state).toBe("published");

    // Re-projecting takes that text for a publish's and writes the markers with their rows.
    await asOwner(`GRANT INSERT ON content_visuals TO parikshaa_app`);
    const dry = await reprojectLive({ ...stores(), orgId: ORG, dryRun: true });
    expect(dry).toMatchObject({ problems: { differ: 1, text: 1, translations: 1, visuals: 1, visualRows: 1, edited: 0 }, lessons: { differ: 1, text: 1, visuals: 1, visualRows: 1, edited: 0 } });
    expect(formatReproject(ORG, dry)).toContain("1 dry runs drawn");
    const wrote = await reprojectLive({ ...stores(), orgId: ORG, dryRun: false });
    expect(wrote).toMatchObject({ problems: { rewritten: 1 }, lessons: { rewritten: 1 }, failed: 0 });
    expect((await problemRow()).editorial).toContain(MARKER);
    expect(hinglishEditorial(await problemRow())).toContain(MARKER);
    expect((await visualRows()).map((r) => [r.visual_key, r.item_version])).toEqual([
      ["fib-stack", 1],
      ["walk", 1],
    ]);
    // A second run: nothing.
    expect(await reprojectLive({ ...stores(), orgId: ORG, dryRun: true })).toMatchObject({ problems: { differ: 0 }, lessons: { differ: 0 } });
  });

  it("re-projects a DSA problem published before lane 3A once its doc is built: the marker and the row in one write, then nothing", async () => {
    await setUp();
    const done = await upload([tracedDsa()]);
    await publish(done.id);
    const now = await problemRow();
    // As on staging before lane 3A: the text as lane 1A wrote it, no row; the visuals command has built the doc.
    const item = (await kept()).item;
    const built = (await kept()).built;
    const plain = project("dsa-problem", item, built as never, "before-3a");
    const texts = overlaysOf("dsa-problem", item, built as never, "before-3a")!;
    if (plain.kind !== "problem") throw new Error("expected a problem");
    await asOwner(`UPDATE practice_problems SET editorial = $1, translations = $2 WHERE slug = $3`, [plain.problem.editorial, JSON.stringify(texts.main), SLUG]);
    await asOwner(`DELETE FROM content_visuals`);

    const dry = await reprojectLive({ ...stores(), orgId: ORG, dryRun: true });
    expect(dry.problems).toMatchObject({ rows: 1, differ: 1, text: 1, translations: 1, visuals: 1, visualRows: 1, edited: 0 });
    await reprojectLive({ ...stores(), orgId: ORG, dryRun: false });
    const after = await problemRow();
    expect([after.editorial, after.translations]).toEqual([now.editorial, now.translations]);
    expect((await visualRows()).map((r) => [r.visual_key, r.owner, r.item_version])).toEqual([["walk", "problem", 1]]);
    expect((await reprojectLive({ ...stores(), orgId: ORG, dryRun: true })).problems).toMatchObject({ differ: 0, visuals: 0, visualRows: 1 });
  });
  it("keeps a live dry run whose doc a new trace harness left behind: its row and marker stay, the rest of the row is written, and nothing once it is built again", async () => {
    await setUp();
    await publish((await upload([tracedDsa()])).id);
    const before = await problemRow();
    const rows = await visualRows();
    expect(rows.map((r) => r.visual_key)).toEqual(["walk"]);
    // A new harness: the doc kept was built by the one before, so it is not built for what the item holds now.
    await asOwner(`UPDATE content_items SET built = jsonb_set(built, '{visuals,0,gen}', '"trace:viz_harness@0"') WHERE slug = $1`, [SLUG]);
    // And its Hinglish gone, as on a row published before plan H3: the row is still a publish's, so that is written.
    await asOwner(`UPDATE practice_problems SET translations = '{}'::jsonb WHERE slug = $1`, [SLUG]);
    const dry = await reprojectLive({ ...stores(), orgId: ORG, dryRun: true });
    expect(dry.problems).toMatchObject({ rows: 1, differ: 1, text: 0, translations: 1, visuals: 0, visualRows: 1, visualsKept: 1, edited: 0, unfit: 0 });
    expect(formatReproject(ORG, dry)).toContain("1 dry runs drawn (1 kept as they are");
    expect((await reprojectLive({ ...stores(), orgId: ORG, dryRun: false })).problems).toMatchObject({ rewritten: 1, edited: 0 });
    const after = await problemRow();
    expect([after.editorial, after.translations]).toEqual([before.editorial, before.translations]);
    expect(await visualRows()).toEqual(rows);
    // Forced, the same: the marker and its row stay.
    expect((await reprojectLive({ ...stores(), orgId: ORG, dryRun: false, force: true })).problems).toMatchObject({ differ: 0, visualsKept: 1 });
    expect([(await problemRow()).editorial, await visualRows()]).toEqual([before.editorial, rows]);
    // Built again (the visuals command): nothing kept, nothing to write.
    await asOwner(`UPDATE content_items SET built = jsonb_set(built, '{visuals,0,gen}', to_jsonb($2::text)) WHERE slug = $1`, [SLUG, TRACE_GEN]);
    expect((await reprojectLive({ ...stores(), orgId: ORG, dryRun: true })).problems).toMatchObject({ differ: 0, visualsKept: 0, visualRows: 1 });
  });

  it("reads back the input and output of each visible test a dry run traces, for its doc's inputs; never another's", async () => {
    await setUp();
    await publish((await upload([tracedDsa()])).id);
    const page = await stores().content.liveTexts(ORG, { after: null, limit: 10 });
    const tests = (page.items.find((i) => i.slug === SLUG)!.built as { tests: { id: string; hidden: boolean; input?: string; expected?: string }[] }).tests;
    expect(tests.map((t) => [t.id, t.hidden, t.input ?? null, t.expected ?? null])).toEqual([
      ["samples-1", false, "3\n1 2 3\n", "6\n"],
      ["samples-2", false, null, null],
    ]);
  });
});
