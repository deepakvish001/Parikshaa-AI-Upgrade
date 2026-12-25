import type Anthropic from "@anthropic-ai/sdk";
import type { PGlite } from "@electric-sql/pglite";
import type { FastifyInstance } from "fastify";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { LAUNCH_CATALOG, type ChapterView, type CourseCard, type CourseDetail, type SheetView } from "@parikshaa/core";
import { pgliteExecutor } from "@parikshaa/store";
import { OUTLINES } from "./content/outlines.js";
import { addOrganisation, addStaff, bearer, enrolTotp, freshDatabase, signIn, wire } from "./testing/harness.js";

/**
 * Chapters whose lesson is not written yet (content/outlines.ts), over the real routes as `parikshaa_app`: with the
 * course, their titles and problems; on their own page, what they will teach; never a lesson, and gone once it comes.
 */

const S = "/practice/nit-practice";
const PASSWORD = "a long enough password";
let db: PGlite;
let app: FastifyInstance;
let owner: string;
const problems: Record<string, { id: string; slug: string }> = {};

async function call(method: "GET" | "POST" | "PUT", token: string | null, url: string, payload?: object) {
  return app.inject({ method, url, headers: token === null ? {} : bearer(token), ...(payload === undefined ? {} : { payload }) });
}
async function ok<T = any>(method: "GET" | "POST" | "PUT", token: string | null, url: string, payload?: object): Promise<T> {
  const res = await call(method, token, url, payload);
  expect(res.statusCode, res.payload).toBeLessThan(300);
  return res.json() as T;
}
const lesson = (title: string) => ok("POST", owner, "/practice-admin/lessons", { title, body: `# ${title}`, videoUrl: "", estMinutes: 15, published: true });
const card = async (slug: string) => (await ok<{ courses: CourseCard[] }>("GET", null, `${S}/catalog`)).courses.find((c) => c.slug === slug)!;

/** The items' places, as publishing their content sets them (content-tracks.test.ts), as the database's owner. */
async function place(places: Readonly<Record<string, number>>) {
  await db.exec(`RESET ROLE`);
  for (const [key, at] of Object.entries(places)) await db.query(`UPDATE prep_items SET place = $2 WHERE problem_id = $1`, [problems[key]!.id, at]);
  await db.exec(`UPDATE prep_tracks SET updated_at = now(); SET ROLE parikshaa_app`);
}

beforeEach(async () => {
  db = await freshDatabase();
  const wired = await wire(pgliteExecutor(db), { client: {} as unknown as Anthropic, now: () => Date.parse("2027-01-04T04:00:00Z") });
  app = wired.app;
  const org = await addOrganisation(wired.identity, "org-a", "NIT");
  await addStaff(wired.identity, org, "owner@nit.test", "owner");
  await db.exec(`SET ROLE parikshaa_app`);
  owner = await signIn(app, "owner@nit.test");
  await enrolTotp(app, owner, Date.parse("2027-01-04T04:00:00Z"));
  await ok("PUT", owner, "/practice-admin/site", { slug: "nit-practice", title: "NIT", welcome: "", open: true });
});
afterEach(async () => {
  await app.close();
  await db.close();
});

/** The course as it stands now: S0's first lesson, and S6's first module with problems of two chapters and no lesson. */
async function courseNow() {
  for (const [key, language] of [["mirror", "cpp"], ["leaves", "cpp"], ["leavesJava", "java"], ["heap", "cpp"]] as const) {
    const tests = [{ id: "t", input: "1", expected: "1", hidden: false, weight: 1 }, { id: "h", input: "2", expected: "2", hidden: true, weight: 1 }];
    const q = await ok("POST", owner, "/bank", { question: { kind: "code", stem: `Problem ${key}`, maxScore: 10, rubric: [], language, languages: [language], tests }, difficulty: "easy" });
    problems[key] = await ok("POST", owner, "/practice-admin/problems", { bankQuestionId: q.id, title: `Problem ${key}` });
  }
  const s0 = await lesson("How to learn coding");
  const item = (key: string) => ({ problemId: problems[key]!.id });
  const track = {
    title: "DSA CP",
    description: "",
    published: true,
    modules: [
      { title: "Welcome", items: [{ lessonId: s0.id }] },
      { title: "Binary trees", items: [item("mirror"), item("leaves"), item("leavesJava"), item("heap")] },
    ],
  };
  const made = await ok("POST", owner, "/practice-admin/tracks", track);
  await place({ mirror: 1, leaves: 2, leavesJava: 3, heap: 101 });
  return { ...track, id: made.id as string };
}

describe("a stage whose lessons are not written yet", () => {
  it("lists its chapters by module with the course, and its problems under them, in its own stage", async () => {
    await courseNow();
    const course = await ok<CourseDetail>("GET", null, `${S}/catalog/courses/dsa-cpp`);
    const s6 = course.sections.find((s) => s.stage === "S6")!;
    expect(s6.toCome!.map((m) => [m.slug, m.title, m.chapters.length])).toEqual([
      ["s6-binary-trees", "Binary trees", 6],
      ["s6-bst-trie", "BST, ordered sets and trie", 4],
      ["s6-graph-basics", "Graph basics", 6],
      ["s6-shortest-paths-dsu", "Shortest paths, DSU and MST", 5],
      ["s6-review", "The S6 ladder", 2],
    ].map(([slug, title]) => [slug, title, expect.any(Number)]));
    expect(s6.toCome!.flatMap((m) => m.chapters.map((c) => c.slug))).toEqual(s6.plannedChapters);
    expect(s6.toCome![0]!.chapters[0]).toEqual({ slug: "tree-basics-traversals", title: OUTLINES["tree-basics-traversals"]!.title });
    // A stage with neither lessons nor outlines has nothing to show; a chapter of the other language is not this course's.
    expect(course.sections.find((s) => s.stage === "S4")!.toCome).toEqual([]);
    expect(course.sections.find((s) => s.stage === "S8")!.toCome!.flatMap((m) => m.chapters.map((c) => c.slug))).not.toContain("java-interview-deep-dive");
    const view = await ok("GET", null, `${S}/tracks/dsa-cp`);
    expect(view.modules[1]).toMatchObject({ slug: "s6-binary-trees", items: [{ chapter: "tree-basics-traversals" }, { chapter: "tree-basics-traversals" }, { chapter: "tree-basics-traversals" }, { chapter: "heap-internals" }] });
    // Its problems stand in S6 on the sheet too, and count; the outlines count nowhere.
    const sheet = await ok<SheetView>("GET", null, `${S}/catalog/sheets/dsa-cp`);
    expect(sheet.sections.map((s) => [s.title.slice(0, 5), s.total])).toEqual([["Getti", 1], ["DSA 3", 3]]);
    expect(await card("dsa-cpp")).toMatchObject({ live: true, outlined: true, stats: { lessons: 0, problems: 3, modules: 1 } });
    expect(await card("cp-cpp")).toMatchObject({ live: false, outlined: true, to: "S13", stats: { lessons: 0, problems: 0, modules: 0, minutes: 0 } });
    expect(await card("cpp")).toMatchObject({ outlined: false });
  });

  it("has no outline on a site that does not publish the course", async () => {
    expect(await card("dsa-cpp")).toMatchObject({ live: false, outlined: false });
    expect((await ok<CourseDetail>("GET", null, `${S}/catalog/courses/dsa-cpp`)).sections.every((s) => s.toCome!.length === 0)).toBe(true);
    expect((await call("GET", null, `${S}/catalog/chapters/tree-basics-traversals`)).statusCode).toBe(404);
  });
});

describe("GET /practice/:site/catalog/chapters/:chapter", () => {
  it("says what the chapter will teach, with its problems in the course's language and the chapters around it", async () => {
    await courseNow();
    const chapter = await ok<ChapterView>("GET", null, `${S}/catalog/chapters/tree-basics-traversals?course=dsa-cpp`);
    const { title, about, outcomes, sections, examples, mistakes } = OUTLINES["tree-basics-traversals"]!;
    expect(chapter).toMatchObject({ title, about, outcomes, sections, examples, mistakes, track: "dsa-cp", course: "dsa-cpp", stage: "S6", module: "Binary trees", progress: { done: 0, total: 2 } });
    expect(chapter.problems.map((p) => p.slug)).toEqual([problems.mirror!.slug, problems.leaves!.slug]);
    // The chapter before S6's first is S5's last: nothing of S5 is here, nor of S4, so the way back starts here.
    expect(chapter.prev).toBeNull();
    expect(chapter.next).toEqual({ slug: "heap-internals", title: OUTLINES["heap-internals"]!.title, written: false });
    expect((await ok<ChapterView>("GET", null, `${S}/catalog/chapters/tree-basics-traversals?course=dsa-java`)).problems.map((p) => p.slug)).toEqual([problems.leavesJava!.slug]);
    // In no course, or one without the chapter: the whole course's order and every language.
    const free = await ok<ChapterView>("GET", null, `${S}/catalog/chapters/tree-basics-traversals?course=cpp`);
    expect(free).toMatchObject({ course: null, prev: { slug: "how-to-learn-coding", title: "How to learn coding", written: true }, progress: { done: 0, total: 3 } });
    // The CP course starts at S9 and ends at S13.
    expect((await ok<ChapterView>("GET", null, `${S}/catalog/chapters/${LAUNCH_FIRST_CP}?course=cp-cpp`)).prev).toBeNull();
    expect((await ok<ChapterView>("GET", null, `${S}/catalog/chapters/${Object.keys(OUTLINES).at(-1)!}?course=cp-cpp`)).next).toBeNull();
    for (const slug of ["how-to-learn-coding", "nope", "constructor", "for-loop"]) expect((await call("GET", null, `${S}/catalog/chapters/${slug}`)).statusCode, slug).toBe(404);
  });

  it("is kept by the browser while nothing changes, and shows a learner's standing", async () => {
    await courseNow();
    const url = `${S}/catalog/chapters/heap-internals`;
    const first = await call("GET", null, url);
    const again = await app.inject({ method: "GET", url, headers: { "if-none-match": String(first.headers.etag) } });
    expect([first.statusCode, again.statusCode]).toEqual([200, 304]);
    const asha = (await ok("POST", null, `${S}/signup`, { name: "Asha", email: "asha@example.com", password: PASSWORD })).token as string;
    expect((await ok<ChapterView>("GET", asha, url)).problems).toMatchObject([{ slug: problems.heap!.slug, status: null }]);
    // Not a lesson: it cannot be marked done, and search does not find it.
    expect((await call("POST", asha, `${S}/lessons/heap-internals/done`)).statusCode).toBe(404);
    expect((await call("GET", null, `${S}/lessons/heap-internals`)).statusCode).toBe(404);
  });

  it("gives its place to the lesson once that is published, at the same slug", async () => {
    const track = await courseNow();
    const l = await ok("POST", owner, "/practice-admin/lessons", { slug: "tree-basics-traversals", title: "Binary trees, the lesson", body: "# Trees", videoUrl: "", estMinutes: 15, published: true });
    await ok("PUT", owner, `/practice-admin/tracks/${track.id}`, { title: track.title, description: "", published: true, slug: "dsa-cp", modules: [track.modules[0]!, { title: "Binary trees", items: [{ lessonId: l.id }, ...track.modules[1]!.items] }] });
    expect((await call("GET", null, `${S}/catalog/chapters/tree-basics-traversals`)).statusCode).toBe(404);
    expect((await ok("GET", null, `${S}/lessons/tree-basics-traversals`)).title).toBe("Binary trees, the lesson");
    const course = await ok<CourseDetail>("GET", null, `${S}/catalog/courses/dsa-cpp`);
    expect(course.sections.find((s) => s.stage === "S6")!.toCome![0]!.chapters[0]!.slug).toBe("heap-internals");
    // The next chapter's problems still say theirs (the places kept through a save by hand); this one's follow its lesson.
    const items = (await ok("GET", null, `${S}/tracks/dsa-cp`)).modules[1].items as { slug: string; chapter?: string }[];
    expect(items.map((i) => i.chapter)).toEqual([undefined, undefined, undefined, undefined, "heap-internals"]);
    expect((await ok<ChapterView>("GET", null, `${S}/catalog/chapters/heap-internals`)).prev).toEqual({ slug: "tree-basics-traversals", title: "Binary trees, the lesson", written: true });
  });
});

const LAUNCH_FIRST_CP = Object.keys(OUTLINES)[23 + 16 + 23]!;
it("has a built-in section for each stage with outlines", () => {
  const stages = LAUNCH_CATALOG.nodes.filter((n) => n.parentId === "course-cp-cpp").map((n) => (n.source as { stage: string }).stage);
  expect(stages).toEqual(["S9", "S10", "S11", "S12", "S13"]);
});
