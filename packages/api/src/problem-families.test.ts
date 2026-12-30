import { existsSync, readdirSync, readFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import type Anthropic from "@anthropic-ai/sdk";
import type { PGlite } from "@electric-sql/pglite";
import type { FastifyInstance } from "fastify";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { DEFAULT_LEARN_CONFIG, FAMILY_PREFIXES, familyOf, type LearnScreenId, type OwnFamily } from "@parikshaa/core";
import { pgliteExecutor } from "@parikshaa/store";
import { FAMILY_TRACKS } from "./content/family-tracks.js";
import { familyOrder } from "./problem-families.js";
import { addOrganisation, addStaff, bearer, enrolTotp, freshDatabase, signIn, wire } from "./testing/harness.js";

/**
 * DSA Problems, ML Problems, Web Problems, FDE Problems, LLD Problems and HLD Problems keep apart (core problem-families.ts): the rule against the content's own
 * file, and what each page and each suggestion is served, over the routes as `parikshaa_app`.
 */

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..", "..", "..");
const LANGUAGE_TRACKS = join(ROOT, "docs", "content", "curriculum", "language-tracks.json");
interface WrittenTrack {
  readonly folder: string;
  readonly slug: string;
  readonly prefix: string;
  readonly family?: OwnFamily;
  readonly title: string;
  readonly title_hg?: string;
  readonly modules: readonly { readonly title: string; readonly title_hg?: string; readonly chapters?: readonly { readonly slug: string }[] }[];
}
const written = (JSON.parse(readFileSync(LANGUAGE_TRACKS, "utf8")) as { tracks: readonly WrittenTrack[] }).tracks;

describe("a problem's family", () => {
  it("is told by the prefixes of the tracks marked with it, and by nobody else's", () => {
    for (const t of written) {
      const family = t.family ?? "dsa";
      expect([t.slug, familyOf(`${t.prefix}some-problem`)], "list the track's prefix in core problem-families.ts").toEqual([t.slug, family]);
      expect([t.slug, familyOf(t.slug)]).toEqual([t.slug, family]);
      if (t.family !== undefined) expect(FAMILY_PREFIXES[t.family]).toContain(t.prefix);
    }
  });

  it("takes no problem that is written already out of DSA", () => {
    const launch = join(ROOT, "content", "launch");
    const own = new Set(written.filter((t) => t.family !== undefined).map((t) => t.folder));
    const folders = (dir: string) => (existsSync(dir) ? readdirSync(dir, { withFileTypes: true }).filter((e) => e.isDirectory()).map((e) => e.name) : []);
    const slugs = folders(launch)
      .filter((stage) => stage !== "ML" && !own.has(stage))
      .flatMap((stage) => folders(join(launch, stage)).flatMap((chapter) => (chapter === "problems" ? folders(join(launch, stage, chapter)) : folders(join(launch, stage, chapter, "problems")))));
    expect(slugs.length).toBeGreaterThan(1000);
    expect(slugs.filter((slug) => familyOf(slug) !== "dsa")).toEqual([]);
  });

  it("has its stages and chapters from the curriculum's file", () => {
    for (const family of ["ml", "web", "fde", "lld", "hld"] as const) {
      expect(FAMILY_TRACKS[family], "run node scripts/content-schemas.mjs").toEqual(
        written
          .filter((t) => t.family === family)
          .map((t) => ({
            folder: t.folder,
            slug: t.slug,
            prefix: t.prefix,
            title: t.title,
            title_hg: t.title_hg ?? t.title,
            chapters: t.modules.filter((m) => m.chapters !== undefined).map((m) => ({ title: m.title, title_hg: m.title_hg ?? m.title })),
          })),
      );
    }
    expect(FAMILY_TRACKS.ml.map((t) => t.folder)).toEqual(Array.from({ length: 15 }, (_, i) => `M${i}`));
    // Web Problems starts with how the internet works, JavaScript problems on the ordinary judge.
    expect(FAMILY_TRACKS.web.map((t) => t.folder).slice(0, 2)).toEqual(["W10", "W0"]);
    expect(FAMILY_TRACKS.fde.map((t) => t.folder)).toEqual(Array.from({ length: 14 }, (_, i) => `F${i}`));
    expect(FAMILY_TRACKS.lld.map((t) => t.folder)).toEqual(Array.from({ length: 11 }, (_, i) => `D${i}`));
    expect(FAMILY_TRACKS.hld.map((t) => t.folder)).toEqual(Array.from({ length: 11 }, (_, i) => `H${i}`));
  });

  it("puts a module staff added after the stage's own chapters, and numbers across the stages", () => {
    const [m0, m1] = FAMILY_TRACKS.ml;
    const place = (id: string, track: number, module: string, moduleAt = 0) => ({ id, track, module, moduleAt });
    const order = familyOrder("ml", [place("a", 0, "Staff's own"), place("b", 0, m0!.chapters[1]!.title, 1), place("c", 1, m1!.chapters[0]!.title)]);
    expect(order.modules[m0!.chapters.length]).toEqual({ track: "ml-m0", title: "Staff's own", title_hg: "Staff's own" });
    expect(Object.fromEntries(order.problems)).toEqual({ b: { no: 1, module: 1 }, a: { no: 2, module: m0!.chapters.length }, c: { no: 3, module: m0!.chapters.length + 1 } });
  });
});

const S = "/practice/nit-practice";
let db: PGlite;
let app: FastifyInstance;
let owner: string;
let asha: string;
let clock = Date.parse("2027-01-04T04:00:00Z");
let configVersion = 0;
const problems: Record<string, { id: string; slug: string }> = {};

type Method = "GET" | "POST" | "PUT";
async function ok<T = any>(method: Method, token: string | null, url: string, payload?: object): Promise<T> {
  const res = await app.inject({ method, url, headers: token === null ? {} : bearer(token), ...(payload === undefined ? {} : { payload }) });
  expect(res.statusCode, res.payload).toBeLessThan(300);
  return res.json() as T;
}
interface Listed {
  readonly problems: readonly { readonly slug: string; readonly no?: number; readonly module?: number }[];
  readonly course?: { readonly track: string; readonly total: number; readonly modules: readonly { readonly title: string; readonly stage: string | null; readonly lang: string; readonly id?: string; readonly track?: string }[] };
}
const list = (query = "") => ok<Listed>("GET", null, `${S}/problems${query}`);
const slugs = (l: Listed) => l.problems.map((p) => p.slug).sort();
const DSA = ["array-sum", "tree-sum"];
const ML = ["ml-dot-product", "ml-first-shape", "ml-loose"];
const WEB = ["web-card"];
/** Of every kind: a program, a query and a choice question (a case). */
const FDE = ["fde-a-case", "fde-courier", "fde-two-ledgers"];
/** A class to write and a choice question. */
const LLD = ["lld-parking-lot", "lld-which-arrow"];
/** A program, a number to work out and a choice question. */
const HLD = ["hld-hash-ring", "hld-peak-reads", "hld-what-to-ask"];
/** The number's case, with the unit publishing puts at the statement's end. */
const PEAK = {
  kind: "numeric",
  stem: "How many reads reach the server each second at the peak?\n\nGive the answer in reads per second.",
  maxScore: 1,
  rubric: [],
  expected: 1200,
  tolerance: 120,
  passage: { id: "canteen", title: "A canteen's menu", text: "14,400 students open the menu in 12 seconds." },
};

async function solve(slug: string) {
  await db.exec("RESET ROLE");
  await db.query(
    `INSERT INTO practice_submissions (org_id, id, learner_id, problem_id, answer, status, passed, total, created_at)
     SELECT org_id, 'solved-' || $1, id, $1, 'x', 'passed', 1, 1, $2 FROM learners WHERE email = 'asha@example.com'`,
    [problems[slug]!.id, new Date(clock)],
  );
  await db.exec("SET ROLE parikshaa_app");
}
async function screens(states: Partial<Record<LearnScreenId, "on" | "off">>) {
  const config = { ...DEFAULT_LEARN_CONFIG, screens: DEFAULT_LEARN_CONFIG.screens.map((s) => ({ ...s, state: states[s.id] ?? s.state })) };
  await ok("PUT", owner, "/practice-admin/learn-config", { config, version: configVersion++ });
  // A new process reads it at once.
  await app.close();
  ({ app } = await wire(pgliteExecutor(db), { client: {} as unknown as Anthropic, now: () => clock }));
}

describe("the pages", () => {
  beforeEach(async () => {
    clock = Date.parse("2027-01-04T04:00:00Z");
    configVersion = 0;
    db = await freshDatabase();
    const wired = await wire(pgliteExecutor(db), { client: {} as unknown as Anthropic, now: () => clock });
    app = wired.app;
    await addStaff(wired.identity, await addOrganisation(wired.identity, "org-a", "NIT"), "owner@nit.test", "owner");
    await db.exec(`SET ROLE parikshaa_app`);
    owner = await signIn(app, "owner@nit.test");
    await enrolTotp(app, owner, clock);
    await ok("PUT", owner, "/practice-admin/site", { slug: "nit-practice", title: "NIT", welcome: "", open: true });
    for (const slug of [...ML, ...DSA, ...WEB, ...FDE, ...LLD, ...HLD]) {
      const question = slug === "hld-peak-reads" ? PEAK : ["fde-a-case", "lld-which-arrow", "hld-what-to-ask"].includes(slug) ? { kind: "mcq", stem: "What do you ask first?", maxScore: 1, rubric: [], options: ["For a real file", "For a budget"], correctIndex: 0 } : { kind: "code", stem: `Problem ${slug}`, maxScore: 10, rubric: [], language: slug === "fde-two-ledgers" ? "sql" : "python", languages: [slug === "fde-two-ledgers" ? "sql" : "python"], tests: [{ id: "t", input: "1", expected: "1", hidden: false, weight: 1 }, { id: "h", input: "2", expected: "2", hidden: true, weight: 1 }] };
      const q = await ok("POST", owner, "/bank", { question, difficulty: "easy" });
      problems[slug] = await ok("POST", owner, "/practice-admin/problems", { bankQuestionId: q.id, slug, title: slug, tags: ["two-pointers"] });
    }
    const module = (title: string, ...items: string[]) => ({ title, items: items.map((slug) => ({ problemId: problems[slug]!.id })) });
    // The ML tracks are saved first, so they stand before DSA's.
    await ok("POST", owner, "/practice-admin/tracks", { slug: "ml-m1", title: "Vectors", description: "", published: true, modules: [module(FAMILY_TRACKS.ml[1]!.chapters[0]!.title, "ml-dot-product")] });
    await ok("POST", owner, "/practice-admin/tracks", { slug: "ml-m0", title: "Python and NumPy", description: "", published: true, modules: [module(FAMILY_TRACKS.ml[0]!.chapters[1]!.title, "ml-first-shape")] });
    await ok("POST", owner, "/practice-admin/tracks", { slug: "fde-f0", title: "What an FDE does", description: "", published: true, modules: [module(FAMILY_TRACKS.fde[0]!.chapters[0]!.title, "fde-a-case", "fde-courier")] });
    await ok("POST", owner, "/practice-admin/tracks", { slug: "lld-d0", title: "OOP foundations", description: "", published: true, modules: [module(FAMILY_TRACKS.lld[0]!.chapters[0]!.title, "lld-parking-lot", "lld-which-arrow")] });
    await ok("POST", owner, "/practice-admin/tracks", { slug: "hld-h0", title: "The right questions", description: "", published: true, modules: [module(FAMILY_TRACKS.hld[0]!.chapters[0]!.title, "hld-what-to-ask")] });
    await ok("POST", owner, "/practice-admin/tracks", { slug: "hld-h1", title: "Numbers", description: "", published: true, modules: [module(FAMILY_TRACKS.hld[1]!.chapters[0]!.title, "hld-peak-reads", "hld-hash-ring")] });
    await ok("POST", owner, "/practice-admin/tracks", { slug: "dsa-basics", title: "DSA basics", description: "", published: true, modules: [module("Sums", "array-sum", "tree-sum")] });
    asha = (await ok("POST", null, `${S}/signup`, { name: "Asha", email: "asha@example.com", password: "a long enough password" })).token;
  });
  afterEach(async () => {
    await app.close();
    await db.close();
  });

  it("each list their own problems and no other's; without a family, all of them", async () => {
    expect(slugs(await list("?family=dsa"))).toEqual(DSA);
    expect(slugs(await list("?family=ml"))).toEqual(ML);
    expect(slugs(await list("?family=web"))).toEqual(WEB);
    expect(slugs(await list("?family=fde"))).toEqual(FDE);
    expect(slugs(await list("?family=lld"))).toEqual(LLD);
    expect(slugs(await list("?family=hld"))).toEqual(HLD);
    expect(slugs(await list())).toEqual([...DSA, ...ML, ...WEB, ...FDE, ...LLD, ...HLD].sort());
    expect((await list("?family=dsa")).problems.every((p) => p.no === undefined)).toBe(true);
    expect((await app.inject({ method: "GET", url: `${S}/problems?family=other` })).statusCode).toBe(400);
  });

  it("name ML's 15 stages in order with every chapter, and number its problems through them", async () => {
    const { course, problems: listed } = await list("?family=ml");
    expect(course).toMatchObject({ track: "ml", total: 2 });
    expect([...new Set(course!.modules.map((m) => m.id))]).toEqual(Array.from({ length: 15 }, (_, i) => `M${i}`));
    expect([...new Set(course!.modules.map((m) => m.track))]).toEqual(FAMILY_TRACKS.ml.map((t) => t.slug));
    expect(course!.modules.map((m) => m.title)).toEqual(FAMILY_TRACKS.ml.flatMap((t) => t.chapters.map((c) => c.title)));
    const at = (slug: string) => listed.find((p) => p.slug === slug)!;
    expect([at("ml-first-shape").no, at("ml-dot-product").no, at("ml-loose").no]).toEqual([1, 2, undefined]);
    expect(course!.modules[at("ml-dot-product").module!]).toMatchObject({ id: "M1", title: FAMILY_TRACKS.ml[1]!.chapters[0]!.title, stage: FAMILY_TRACKS.ml[1]!.title });
    const hinglish = (await list("?family=ml&textLang=hi-Latn")).course!.modules[0]!;
    expect(hinglish).toMatchObject({ title: FAMILY_TRACKS.ml[0]!.chapters[0]!.title_hg, stage: FAMILY_TRACKS.ml[0]!.title_hg, lang: "hi-Latn" });
  });

  it("number FDE Problems of every kind, its cases among them", async () => {
    const { course, problems: listed } = await list("?family=fde");
    expect(course).toMatchObject({ track: "fde", total: 2 });
    expect(Object.fromEntries(listed.map((p) => [p.slug, p.no]))).toEqual({ "fde-a-case": 1, "fde-courier": 2, "fde-two-ledgers": undefined });
  });

  it("number LLD Problems, its choice questions among them", async () => {
    const { course, problems: listed } = await list("?family=lld");
    expect(course).toMatchObject({ track: "lld", total: 2 });
    expect([...new Set(course!.modules.map((m) => m.id))]).toEqual(Array.from({ length: 11 }, (_, i) => `D${i}`));
    expect(Object.fromEntries(listed.map((p) => [p.slug, p.no]))).toEqual({ "lld-parking-lot": 1, "lld-which-arrow": 2 });
  });

  it("number HLD Problems, its choice questions and its numbers to work out among them", async () => {
    const { course, problems: listed } = await list("?family=hld");
    expect(course).toMatchObject({ track: "hld", total: 3 });
    expect([...new Set(course!.modules.map((m) => m.id))]).toEqual(Array.from({ length: 11 }, (_, i) => `H${i}`));
    expect(Object.fromEntries(listed.map((p) => [p.slug, p.no]))).toEqual({ "hld-what-to-ask": 1, "hld-peak-reads": 2, "hld-hash-ring": 3 });
  });

  it("ask for a number with its case, take it as people write one, and say what was right only once its explanation is open", async () => {
    // Its explanation, as publishing writes it.
    await db.exec("RESET ROLE");
    await db.query("UPDATE practice_problems SET editorial = '### Solve 14,400 over 12' WHERE slug = 'hld-peak-reads'");
    await db.exec("SET ROLE parikshaa_app");
    const path = `${S}/problems/hld-peak-reads`;
    const shut = await app.inject({ method: "GET", url: path, headers: bearer(asha) });
    expect(shut.json()).toMatchObject({ question: { kind: "numeric", stem: PEAK.stem, passage: { title: "A canteen's menu", text: PEAK.passage.text } }, editorial: null, editorialLocked: true });
    for (const leak of ["1200", "1080", "1320", "tolerance", "expected", "rightAnswer", "Solve"]) expect(shut.payload, leak).not.toContain(leak);
    const answer = (text: string) => ok("POST", asha, `${path}/submit`, { answer: text });
    // The verdict of a wrong one says nothing more.
    const wrong = await answer("1,321");
    expect(wrong).toMatchObject({ status: "wrong_answer", passed: 0, total: 1 });
    expect(JSON.stringify(wrong)).not.toContain("1200");
    expect(await ok("GET", asha, path)).not.toHaveProperty("rightAnswer");
    expect(await answer("1,080 reads per second")).toMatchObject({ status: "passed", firstSolve: true });
    expect(await ok("GET", asha, path)).toMatchObject({ editorial: "### Solve 14,400 over 12", rightAnswer: { value: 1200, from: 1080, to: 1320 }, status: "solved" });
    // Nobody else's page says it.
    expect(await ok("GET", null, path)).not.toHaveProperty("rightAnswer");
  });

  it("name no stage and count nothing for Web Problems until it has tracks", async () => {
    if (FAMILY_TRACKS.web.length > 0) return;
    expect((await list("?family=web")).course).toEqual({ track: "web", total: 0, modules: [] });
  });

  it("offer similar problems of the same page alone", async () => {
    const similar = async (slug: string) => ((await ok("GET", null, `${S}/problems/${slug}`)).similar as { slug: string }[]).map((p) => p.slug).sort();
    expect(await similar("array-sum")).toEqual(["tree-sum"]);
    expect(await similar("ml-loose")).toEqual(["ml-dot-product", "ml-first-shape"]);
    expect(await similar("web-card")).toEqual([]);
  });

  it("count a learner's progress apart", async () => {
    await solve("ml-loose");
    await solve("array-sum");
    await solve("fde-a-case");
    await solve("lld-which-arrow");
    await solve("hld-peak-reads");
    const { bySubject } = await ok("GET", asha, `${S}/progress`);
    const totals = Object.fromEntries(Object.entries(bySubject as Record<string, { solved: { total: number }; available: { total: number } }>).map(([k, v]) => [k, [v.solved.total, v.available.total]]));
    expect(totals).toEqual({ dsa: [1, 2], sql: [0, 0], mcq: [0, 0], ml: [1, 3], web: [0, 1], fde: [1, 3], lld: [1, 2], hld: [1, 3] });
  });

  it("put no ML track in front of a learner who has not begun one, and go on with it once begun", async () => {
    expect((await ok("GET", asha, `${S}/home`)).continue).toMatchObject({ slug: "dsa-basics" });
    expect((await ok("GET", null, `${S}/tracks`)).tracks.map((t: { slug: string }) => t.slug).at(0)).toBe("dsa-basics");
    await solve("array-sum");
    await solve("tree-sum");
    expect((await ok("GET", asha, `${S}/home`)).continue).toBeNull();
  });

  it("fill the days ahead from DSA Problems alone; staff may still set one by hand", async () => {
    const refused = await app.inject({ method: "POST", url: "/practice-admin/potd/fill", headers: bearer(owner), payload: { from: "2027-01-05", days: 2, problemIds: [problems["array-sum"]!.id, problems["ml-loose"]!.id] } });
    expect([refused.statusCode, refused.json().message]).toEqual([422, expect.stringContaining("DSA Problems")]);
  });

  it("find a topic on the page that has it, with that page's own count", async () => {
    const topics = async () => {
      const groups = (await ok("GET", null, `${S}/search?q=two-pointers`)).groups as { type: string; items: { problems: number; path: string }[] }[];
      return (groups.find((g) => g.type === "topic")?.items ?? []).map((i) => [i.path, i.problems]);
    };
    await screens({ practice: "on" });
    expect(await topics()).toEqual([["practice?topic=two-pointers", 2]]);
    await screens({ practice: "on", ml: "on" });
    expect(await topics()).toEqual([["ml?topic=two-pointers", 3], ["practice?topic=two-pointers", 2]]);
    await screens({ practice: "off", ml: "on" });
    expect(await topics()).toEqual([["ml?topic=two-pointers", 3]]);
    // The dashboard's topics open DSA Problems, so they count it alone.
    const popular = (await ok("GET", null, `${S}/topics`)).topics as { path: string; problems: number }[];
    expect(popular.map((t) => [t.path, t.problems])).toEqual([["practice?topic=two-pointers", 2]]);
  });
});
