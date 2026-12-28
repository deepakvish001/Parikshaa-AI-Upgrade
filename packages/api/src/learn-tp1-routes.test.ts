import type Anthropic from "@anthropic-ai/sdk";
import type { PGlite } from "@electric-sql/pglite";
import type { FastifyInstance } from "fastify";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { DEFAULT_LEARN_CONFIG, LAUNCH_CATALOG } from "@parikshaa/core";
import { pgliteExecutor } from "@parikshaa/store";
import { addOrganisation, addStaff, bearer, enrolTotp, freshDatabase, signIn, wire } from "./testing/harness.js";

/**
 * TP1's seam (S0b, docs/learn/launch/tp1/TP1-PLAN.md §3): every new route answers with its final shape, its
 * permission and its seam behaviour; the catalog is served from the built-in launch catalog over a real track. Runs
 * as `parikshaa_app`, so row-level security is live.
 */

let clock = Date.parse("2026-10-05T04:00:00Z");
const PASSWORD = "a long enough password";
const S = "/practice/nit-practice";
const mcq = (stem: string) => ({ kind: "mcq", stem, maxScore: 1, rubric: [], options: ["one", "two", "three"], correctIndex: 1 });

let db: PGlite;
let app: FastifyInstance;
let owner: string;
let viewer: string;
const problems: Record<string, { id: string; slug: string }> = {};

type Method = "GET" | "POST" | "PUT" | "PATCH" | "DELETE";
function call(method: Method, token: string | null, url: string, payload?: object) {
  const headers = token === null ? {} : bearer(token);
  return payload === undefined ? app.inject({ method, url, headers }) : app.inject({ method, url, headers, payload });
}
async function ok(method: Method, token: string | null, url: string, payload?: object, status = method === "POST" ? 201 : 200) {
  const res = await call(method, token, url, payload);
  expect(res.statusCode, res.payload).toBe(status);
  return res.json();
}
const signUp = async () => (await ok("POST", null, `${S}/signup`, { name: "Asha", email: "asha@example.com", password: PASSWORD })).token as string;

beforeEach(async () => {
  clock = Date.parse("2026-10-05T04:00:00Z");
  db = await freshDatabase();
  let identity;
  ({ app, identity } = await wire(pgliteExecutor(db), { client: {} as unknown as Anthropic, now: () => clock }));
  const org = await addOrganisation(identity, "org-a", "NIT Trichy");
  await addStaff(identity, org, "owner@nit.test", "owner", "Ravi Kumar");
  await addStaff(identity, org, "viewer@nit.test", "viewer");
  await db.exec(`SET ROLE parikshaa_app`);
  owner = await signIn(app, "owner@nit.test");
  await enrolTotp(app, owner, clock);
  viewer = await signIn(app, "viewer@nit.test");
  await ok("PUT", owner, "/practice-admin/site", { slug: "nit-practice", title: "NIT Practice", welcome: "", open: true }, 200);
  for (const [name, stem, difficulty] of [
    ["arrays", "Arrays are stored how", "easy"],
    ["search", "Binary search needs what", "medium"],
    ["graphs", "BFS uses which structure", "hard"],
  ] as const) {
    const q = await ok("POST", owner, "/bank", { question: mcq(stem), difficulty });
    problems[name] = await ok("POST", owner, "/practice-admin/problems", { bankQuestionId: q.id });
  }
});

afterEach(async () => {
  await app.close();
  await db.close();
});

/** A code problem in one language: one of a chapter's language variants (`-cpp`, `-java`). */
async function codeProblem(title: string, language: "cpp" | "java") {
  const tests = [
    { id: "t0", input: "2 3\n", expected: "5\n", hidden: false, weight: 1 },
    { id: "t1", input: "40 2\n", expected: "42\n", hidden: true, weight: 1 },
  ];
  const q = await ok("POST", owner, "/bank", { question: { kind: "code", stem: `${title}\n\nPrint the sum.`, maxScore: 1, rubric: [], language, tests }, difficulty: "easy" });
  return (await ok("POST", owner, "/practice-admin/problems", { bankQuestionId: q.id, title })) as { id: string; slug: string };
}

/**
 * The launch track with three modules: S0's first chapter, S4's first, and S8's Java-only chapter, each a lesson
 * (15 minutes) and a problem after it; the first lesson's quiz asks one question. With `variants`, S4's module also
 * has one exercise in a C++ and a Java variant.
 */
async function launchTrack(options: { readonly variants?: boolean } = {}) {
  const variants = options.variants === true ? [await codeProblem("Laddoo total cpp", "cpp"), await codeProblem("Laddoo total java", "java")] : [];
  const lesson = async (title: string) => ok("POST", owner, "/practice-admin/lessons", { title, body: `# ${title}`, videoUrl: "", estMinutes: 15, published: true });
  const s0 = await lesson("How to learn coding");
  const s4 = await lesson("Prefix sums");
  const s8 = await lesson("Java interview deep dive");
  expect([s0.slug, s4.slug, s8.slug]).toEqual(["how-to-learn-coding", "prefix-sums", "java-interview-deep-dive"]);
  await ok("PUT", owner, `/practice-admin/lessons/${s0.id}/quiz`, { problemIds: [problems.graphs!.id] }, 200);
  const track = await ok("POST", owner, "/practice-admin/tracks", {
    title: "DSA CP",
    description: "The launch track.",
    published: true,
    modules: [
      { title: "Welcome", items: [{ lessonId: s0.id }, { problemId: problems.arrays!.id }] },
      { title: "Prefix sums", items: [{ lessonId: s4.id }, { problemId: problems.search!.id }, ...variants.map((v) => ({ problemId: v.id }))] },
      { title: "Java deep dive", items: [{ lessonId: s8.id }, { problemId: problems.graphs!.id }] },
    ],
  });
  expect(track.slug).toBe("dsa-cp");
}

describe("GET /practice/:site/catalog (the built-in launch catalog)", () => {
  it("lists the hub, the courses and the sheet, none live before anything is published", async () => {
    const index = await ok("GET", null, `${S}/catalog`);
    expect(index.hubs).toEqual([{ slug: "learn", title: "Courses", subtitle: expect.any(String), roadmaps: [{ slug: "dsa-cp", title: "DSA and CP" }] }]);
    expect(index.courses.map((c: { slug: string }) => c.slug)).toEqual(["track-cpp", "track-java", "cpp", "java", "dsa-cpp", "dsa-java", "cp-cpp", "cp-java", "learn-c", "learn-cpp", "learn-java", "learn-python", "learn-javascript", "interview-patterns", "interview-classics", "sql", "maths-for-cp", "learn-numpy", "learn-pandas", "concurrency", "learn-shell", ...Array.from({ length: 15 }, (_, i) => `ml-m${i}`)]);
    expect(index.courses.every((c: { live: boolean; progress: unknown }) => !c.live && c.progress === null)).toBe(true);
    expect(index.sheets.filter((s: { group: string }) => !s.group.startsWith("plan-")).map((s: { slug: string }) => s.slug)).toEqual(["dsa-cp"]);
    expect(index.default).toBe("track-cpp");
  });

  it("counts each course from the track: its stages, its code language, the language-only chapters", async () => {
    await launchTrack();
    const index = await ok("GET", null, `${S}/catalog`);
    const card = (slug: string) => index.courses.find((c: { slug: string }) => c.slug === slug);
    expect(card("track-cpp")).toMatchObject({
      kind: "course",
      title: "C++, DSA and CP",
      group: "track",
      codeLang: "cpp",
      tone: "pen",
      track: "dsa-cp",
      from: "S0",
      to: "S13",
      default: true,
      live: true,
      // Its two problems are MCQs: quizzes (with the lesson's one), never problems (owner, 17 Dec 2026).
      stats: { sections: 14, modules: 2, lessons: 2, problems: 0, quizzes: 3, minutes: 15 + 20 + 15 + 40 },
      textLanguage: "en",
      textLanguages: ["en", "hi-Latn"],
    });
    expect(card("track-java").stats).toMatchObject({ modules: 3, lessons: 3, problems: 0, quizzes: 4 });
    expect(card("cpp").stats).toMatchObject({ sections: 4, modules: 1, lessons: 1, problems: 0 });
    expect(card("dsa-cpp").stats).toMatchObject({ modules: 1 });
    expect(card("dsa-java").stats).toMatchObject({ modules: 2 });
    expect(card("cp-cpp").live).toBe(false);
    // In Hinglish where the catalog has it.
    const hg = await ok("GET", null, `${S}/catalog?textLang=hi-Latn`);
    expect(hg.courses[0]).toMatchObject({ title: "C++, DSA aur CP", textLanguage: "hi-Latn" });
    // Signed in: the learner's progress.
    const asha = await signUp();
    // Done of total: its lessons and code problems; the MCQs show, but do not count.
    expect((await ok("GET", asha, `${S}/catalog`)).courses[0].progress).toEqual({ done: 0, total: 2 });
  });
});

describe("a hub, a course and a sheet", () => {
  it("serves the hub's timeline with its course and sheet cards, and no counts yet", async () => {
    await launchTrack();
    const hub = await ok("GET", null, `${S}/catalog/hubs/learn`);
    expect(hub.hub).toMatchObject({ slug: "learn", title: "Courses" });
    expect(hub.roadmap.slug).toBe("dsa-cp");
    expect(hub.roadmap.steps.map((s: { title: string }) => s.title)).toEqual(["Start with a language", "Learn DSA", "Compete", "Everything in one"]);
    expect(hub.roadmap.steps[1].cards.map((c: { kind: string; slug: string }) => `${c.kind}:${c.slug}`)).toEqual(["course:dsa-cpp", "course:dsa-java", "sheet:dsa-cp"]);
    expect(hub.counts).toEqual({ learners: null, problems: null, lessons: null });
    expect((await ok("GET", null, `${S}/catalog/hubs/learn?roadmap=dsa-cp`)).roadmap.slug).toBe("dsa-cp");
    expect((await call("GET", null, `${S}/catalog/hubs/learn?roadmap=nope`)).statusCode).toBe(404);
    expect((await call("GET", null, `${S}/catalog/hubs/nope`)).statusCode).toBe(404);
  });

  it("serves a course's sections with the chapters they plan in its language", async () => {
    const java = await ok("GET", null, `${S}/catalog/courses/dsa-java`);
    expect(java.sections.map((s: { stage: string }) => s.stage)).toEqual(["S4", "S5", "S6", "S7", "S8"]);
    const s8 = (course: { sections: { stage: string; plannedChapters: string[] }[] }) => course.sections.find((s) => s.stage === "S8")!.plannedChapters;
    expect(s8(java)).toContain("java-interview-deep-dive");
    expect(s8(java)).not.toContain("cpp-interview-deep-dive");
    const cpp = await ok("GET", null, `${S}/catalog/courses/dsa-cpp`);
    expect(s8(cpp)).toContain("cpp-interview-deep-dive");
    expect(s8(cpp)).not.toContain("java-interview-deep-dive");
    expect(cpp.langOnly).toEqual(LAUNCH_CATALOG.langOnly);
    expect(cpp).toMatchObject({ body: "", faq: [], live: false });
    expect((await call("GET", null, `${S}/catalog/courses/nope`)).statusCode).toBe(404);
    expect((await call("GET", null, `${S}/catalog/courses/Not_A_Slug`)).statusCode).toBe(404);
  });

  it("serves the sheet in stages of modules, by level, in one code language, with the learner's next item", async () => {
    await launchTrack({ variants: true });
    // In the default course's language (C++): the C++ variant only, and no Java-only chapter.
    const sheet = await ok("GET", null, `${S}/catalog/sheets/dsa-cp`);
    expect(sheet.codeLang).toBe("cpp");
    expect(sheet.sections.map((s: { title: string; total: number }) => [s.title, s.total])).toEqual([
      // Lessons and code problems (the MCQs listed, not counted: owner, 17 Dec 2026).
      ["Getting started: from zero to your first program", 1],
      ["DSA 1: array techniques, hashing, binary search, bits and maths", 2],
    ]);
    expect(sheet.sections[1].subsections[0].items.map((i: { slug: string }) => i.slug)).toEqual(["prefix-sums", problems.search!.slug, "laddoo-total-cpp"]);
    expect(sheet.sections[0].subsections[0]).toMatchObject({ title: "Welcome", done: 0, total: 1 });
    // A lesson has no level: no level lists or counts it.
    expect(sheet.sections[0].subsections[0].items[0]).toMatchObject({ kind: "lesson", slug: "how-to-learn-coding", quiz: 1, tier: null, extras: { video: null, links: [] } });
    expect(sheet.levels).toEqual([
      { tier: 1, label: "Warm-up", done: 0, total: 1 },
      { tier: 2, label: "Steady", done: 0, total: 0 },
      { tier: 3, label: "Stretch", done: 0, total: 0 },
    ]);
    expect(sheet.stats).toMatchObject({ lessons: 2, problems: 1, quizzes: 3 });
    const card = (await ok("GET", null, `${S}/catalog`)).sheets[0];
    expect(card).toMatchObject({ codeLang: "cpp", stats: { problems: 1 } });
    // In Java: the Java variant and the Java-only chapter, and every level's count is what it lists.
    const java = await ok("GET", null, `${S}/catalog/sheets/dsa-cp?lang=java`);
    expect(java.codeLang).toBe("java");
    expect(java.sections.map((s: { total: number }) => s.total)).toEqual([1, 2, 1]);
    expect(java.sections[1].subsections[0].items.map((i: { slug: string }) => i.slug)).toEqual(["prefix-sums", problems.search!.slug, "laddoo-total-java"]);
    const listed = java.sections.flatMap((s: { subsections: { items: { tier: number | null; languages: string[] }[] }[] }) => s.subsections.flatMap((x) => x.items));
    for (const level of java.levels) expect(level.total).toBe(listed.filter((i: { tier: number | null; languages: string[] }) => i.tier === level.tier && i.languages.length > 0).length);
    expect((await ok("GET", null, `${S}/catalog?lang=java`)).sheets[0]).toMatchObject({ codeLang: "java", stats: { problems: 1 } });
    expect((await call("GET", null, `${S}/catalog/sheets/dsa-cp?lang=ruby`)).statusCode).toBe(400);
    expect(sheet).toMatchObject({ opening: "list", online: null, next: null, progress: null });
    const asha = await signUp();
    expect((await ok("GET", asha, `${S}/catalog/sheets/dsa-cp`)).next).toEqual({ kind: "lesson", slug: "how-to-learn-coding", title: "How to learn coding" });
  });
});

describe("the console's catalog", () => {
  it("reads the built-in tree for content:read (the writes: learn-catalog-routes.test.ts)", async () => {
    const tree = await ok("GET", owner, "/practice-admin/catalog");
    expect(tree).toMatchObject({ builtIn: true, missing: {} });
    expect(tree.nodes).toHaveLength(LAUNCH_CATALOG.nodes.length);
    expect(tree.nodes[0]).toMatchObject({ id: "hub-learn", version: 0, updatedBy: "built-in" });
    expect((await call("GET", viewer, "/practice-admin/catalog")).statusCode).toBe(403);
    expect((await call("GET", null, "/practice-admin/catalog")).statusCode).toBe(401);
    expect((await call("POST", viewer, "/practice-admin/catalog/nodes", { kind: "course", slug: "python", textLanguage: "en", title: "Python" })).statusCode).toBe(403);
  });
});

describe("a problem's page and engagement", () => {
  it("serves the TP1 fields with the seam's values, and today's problem of the day", async () => {
    const page = await ok("GET", null, `${S}/problems/${problems.arrays!.slug}`);
    expect(page).toMatchObject({ level: null, companies: [], hints: [], hintCount: 0, predict: null, doubts: [], facts: [], followUps: [], approaches: [], video: null, similar: [], reactions: { up: null, mine: 0 }, isPotd: false });
    await ok("PUT", owner, "/practice-admin/potd/2026-10-05", { problemId: problems.arrays!.id }, 200);
    expect((await ok("GET", null, `${S}/problems/${problems.arrays!.slug}`)).isPotd).toBe(true);
  });

  it("serves the author's hint free, but not while a contest that includes it runs, nor with the tutor switched off", async () => {
    const slug = problems.arrays!.slug;
    await ok("PATCH", owner, `/practice-admin/problems/${problems.arrays!.id}`, { hint: "Think about stability." }, 200);
    const asha = await signUp();
    for (const token of [null, asha]) {
      expect(await ok("GET", token, `${S}/problems/${slug}`)).toMatchObject({ hints: ["Think about stability."], hintCount: 1 });
    }
    // A contest that includes it, running now: closed on the page opened from it and on the page opened without it,
    // as tutor/hint is.
    await ok("PUT", owner, "/practice-admin/potd/2026-10-05", { problemId: problems.arrays!.id }, 200);
    const contest = await ok("POST", owner, "/practice-admin/contests", {
      title: "Weekly",
      description: "",
      startsAt: new Date(clock - 60_000).toISOString(),
      endsAt: new Date(clock + 3_600_000).toISOString(),
      problemIds: [problems.arrays!.id],
    });
    for (const token of [null, asha]) {
      for (const url of [`${S}/problems/${slug}`, `${S}/problems/${slug}?contest=${contest.slug}`]) {
        expect(await ok("GET", token, url), url).toMatchObject({ hints: [], hintCount: 0, companies: [], isPotd: false });
      }
    }
    expect((await call("POST", asha, `${S}/problems/${slug}/tutor/hint`, { replyIn: "en" })).json()).toMatchObject({ error: "tutor_closed" });
    // Once it ends the hint is back; with the tutor switched off it is gone, as tutor/hint is.
    clock += 2 * 3_600_000;
    await ok("PUT", owner, "/practice-admin/potd/2026-10-05", { problemId: problems.search!.id }, 200);
    expect(await ok("GET", asha, `${S}/problems/${slug}`)).toMatchObject({ hints: ["Think about stability."], hintCount: 1 });
    await ok("PUT", owner, "/practice-admin/plus", { tutorEnabled: false }, 200);
    expect(await ok("GET", asha, `${S}/problems/${slug}`)).toMatchObject({ hints: [], hintCount: 0 });
    expect((await call("POST", asha, `${S}/problems/${slug}/tutor/hint`, { replyIn: "en" })).json()).toMatchObject({ error: "unavailable" });
  });

  it("declares predict, reactions and peer solutions with their refusals", async () => {
    const slug = problems.arrays!.slug;
    expect((await call("POST", null, `${S}/problems/${slug}/predict`, { choice: 1 })).json()).toMatchObject({ error: "no_predict" });
    expect((await call("POST", null, `${S}/problems/${slug}/predict`, { choice: 4 })).statusCode).toBe(400);
    expect((await call("PUT", null, `${S}/problems/${slug}/reaction`, { value: 1 })).statusCode).toBe(401);
    const asha = await signUp();
    // Lane L4a: a like is kept, its count shown only above the site's floor; no such lesson is 404.
    expect(await ok("PUT", asha, `${S}/problems/${slug}/reaction`, { value: 1 })).toEqual({ up: null, mine: 1 });
    expect((await call("PUT", asha, `${S}/lessons/anything/reaction`, { value: -1 })).statusCode).toBe(404);
    expect((await call("PUT", asha, `${S}/problems/${slug}/reaction`, { value: 2 })).statusCode).toBe(400);
    // Off by default (DPDP): every peer-solution route says so.
    expect((await call("GET", null, `${S}/problems/${slug}/solutions`)).json()).toMatchObject({ error: "off" });
    expect((await call("POST", asha, `${S}/problems/${slug}/solutions`, { submissionId: "s-1" })).statusCode).toBe(403);
    expect((await call("DELETE", asha, `${S}/problems/${slug}/solutions/x`)).statusCode).toBe(403);
    // Staff's list too: while learners see none, moderators are told so.
    expect((await call("GET", owner, "/practice-admin/solutions?problem=x")).json()).toMatchObject({ error: "off" });
    await ok("PUT", owner, "/practice-admin/learn-config", { config: { ...DEFAULT_LEARN_CONFIG, peerSolutions: "on" }, version: 0 });
    expect((await call("GET", null, `${S}/problems/${slug}/solutions`)).json()).toMatchObject({ error: "editorial_locked" });
    expect((await call("GET", viewer, "/practice-admin/solutions?problem=x")).statusCode).toBe(403);
    expect((await call("GET", owner, "/practice-admin/solutions?problem=x")).statusCode).toBe(404);
    expect(await ok("GET", owner, `/practice-admin/solutions?problem=${slug}`)).toEqual({ solutions: [] });
    expect((await call("PUT", owner, "/practice-admin/solutions/x", { hidden: true })).statusCode).toBe(404);
  });
});

describe("search, counts, topics and the console's other TP1 pages", () => {
  it("answers search with no groups yet, kept privately, and refuses an empty query", async () => {
    const res = await call("GET", null, `${S}/search?q=%20two%20%20sum%20&types=problem`);
    expect(res.json()).toEqual({ q: "two sum", groups: [] });
    expect(res.headers["cache-control"]).toBe("private, max-age=30");
    expect((await call("GET", null, `${S}/search?q=%20`)).json()).toMatchObject({ error: "invalid_query" });
  });

  it("answers every public count as null and no topics, kept publicly", async () => {
    const counts = await call("GET", null, `${S}/counts`);
    expect(counts.json()).toEqual({ learners: null, plans: null, problemsSolved: null, problems: null, lessons: null });
    expect(counts.headers["cache-control"]).toBe("public, max-age=300");
    expect(await ok("GET", null, `${S}/topics`)).toEqual({ topics: [] });
  });

  it("declares the bulk problem-of-the-day fill, the content manager and the picture library", async () => {
    expect((await call("POST", viewer, "/practice-admin/potd/fill", { from: "2026-10-06", days: 3, problemIds: ["x"] })).statusCode).toBe(403);
    // Built by lane L5b (prep-routes.ts): the seam's 501 stub is gone, so an unknown problem is refused as such.
    const fill = await call("POST", owner, "/practice-admin/potd/fill", { from: "2026-10-06", days: 3, problemIds: ["x"] });
    expect(fill.statusCode, fill.payload).not.toBe(501);
    expect(fill.statusCode, fill.payload).toBe(422);
    // Built by lane L6 (content-manager-routes.test.ts): an empty site lists nothing, and an item that names no type is refused.
    for (const [method, url, body, status] of [
      ["GET", "/practice-admin/content/items?type=dsa&lang=missing-hi-Latn", undefined, 200],
      ["GET", "/practice-admin/content/items/summary", undefined, 200],
      ["GET", "/practice-admin/content/items/problem/two-sum", undefined, 404],
      ["POST", "/practice-admin/content/check", { item: {} }, 422],
      ["POST", "/practice-admin/content/items", { item: {} }, 422],
      ["PUT", "/practice-admin/content/items/problem/two-sum/draft", { item: {}, expect: { version: 1, hash: "x" } }, 422],
    ] as const)
      expect((await call(method, owner, url, body)).statusCode, `${method} ${url}`).toBe(status);
    expect((await call("GET", viewer, "/practice-admin/content/items")).statusCode).toBe(403);
    expect((await call("GET", owner, "/practice-admin/content/media")).json()).toMatchObject({ error: "not_configured" });
    expect((await call("DELETE", owner, "/practice-admin/content/media/x")).statusCode).toBe(503);
  });

  it("gives a company its region (global until the panel reads it)", async () => {
    await ok("POST", owner, "/practice-admin/companies", { name: "Acme" });
    expect((await ok("GET", null, `${S}/companies`)).companies).toEqual([expect.objectContaining({ slug: "acme", region: "global" })]);
  });
});
