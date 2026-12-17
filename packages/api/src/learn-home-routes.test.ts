import type Anthropic from "@anthropic-ai/sdk";
import type { PGlite } from "@electric-sql/pglite";
import type { FastifyInstance } from "fastify";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { DEFAULT_LEARN_CONFIG, type LearnConfig, type OrgId } from "@parikshaa/core";
import { pgliteExecutor, type LearnCounts, type LearnCountsStore, type PracticeSite, type TopicCount } from "@parikshaa/store";
import { COUNTS_CACHE_MS, LearnHome, popularTopics, topicLabel } from "./learn-home.js";
import { addOrganisation, addStaff, bearer, enrolTotp, freshDatabase, signIn, wire } from "./testing/harness.js";

/** Learn's dashboard numbers (TP1 lane L5a): the public counts through the floor, kept a while, and the popular topics. */

const SITE: PracticeSite = { orgId: "org-a" as OrgId, slug: "s", title: "S", welcome: "", open: true };
const RAW: LearnCounts = { learners: 49, plans: 50, problemsSolved: 1200, problems: 0, lessons: 75 };

function fakeStore(counts: () => Promise<LearnCounts>, topics: () => Promise<readonly TopicCount[]> = async () => []) {
  let reads = 0;
  let topicReads = 0;
  const store = {
    counts: () => {
      reads += 1;
      return counts();
    },
    topicCounts: (_org: OrgId, _since: Date) => {
      topicReads += 1;
      return topics();
    },
  } as unknown as LearnCountsStore;
  return { store, reads: () => reads, topicReads: () => topicReads };
}

describe("LearnHome counts", () => {
  it("shows a count at the floor and hides one below it (49: none, 50: 50), and never a zero", async () => {
    const { store } = fakeStore(async () => RAW);
    const home = new LearnHome({ store, settings: async () => DEFAULT_LEARN_CONFIG });
    expect(await home.counts(SITE)).toEqual({ learners: null, plans: 50, problemsSolved: 1200, problems: null, lessons: 75 });
  });

  it("reads the raw numbers once in five minutes per organisation, but applies a new floor at once", async () => {
    let now = 0;
    let config: LearnConfig = DEFAULT_LEARN_CONFIG;
    const fake = fakeStore(async () => RAW);
    const home = new LearnHome({ store: fake.store, settings: async () => config, now: () => now });
    await home.counts(SITE);
    config = { ...DEFAULT_LEARN_CONFIG, socialProofFloor: 10 };
    expect((await home.counts(SITE)).learners).toBe(49);
    expect(fake.reads()).toBe(1);
    await home.counts({ ...SITE, orgId: "org-b" as OrgId });
    expect(fake.reads()).toBe(2);
    now = COUNTS_CACHE_MS;
    await home.counts(SITE);
    expect(fake.reads()).toBe(3);
  });

  it("does not keep a failed read: the next asks again", async () => {
    let fail = true;
    const fake = fakeStore(async () => {
      if (fail) throw new Error("down");
      return RAW;
    });
    const home = new LearnHome({ store: fake.store, settings: async () => DEFAULT_LEARN_CONFIG, now: () => 0 });
    await expect(home.counts(SITE)).rejects.toThrow("down");
    fail = false;
    expect((await home.counts(SITE)).plans).toBe(50);
    expect(fake.reads()).toBe(2);
  });
});

describe("popular topics", () => {
  const counts: readonly TopicCount[] = [
    { tag: "dp", problems: 30, solvedSince: 120 },
    { tag: "hash-map", problems: 12, solvedSince: 40 },
    { tag: "graphs", problems: 0, solvedSince: 0 },
    // The rest of the patterns, by one of their words each.
    ...["two-pointers", "window", "binary-search", "prefix-sum", "stack", "heap", "sorting", "greedy", "trees", "math"].map((tag) => ({ tag, problems: 1, solvedSince: 0 })),
  ];

  it("names a tag by the pattern that holds it; a tag no pattern holds is not a topic", () => {
    expect(topicLabel("dp", DEFAULT_LEARN_CONFIG)).toBe("Dynamic programming");
    expect(topicLabel("bit-tricks", DEFAULT_LEARN_CONFIG)).toBeNull();
  });

  it("with no list from staff: the eight most practised patterns with problems, solvers through the floor, each linking to practice", () => {
    const topics = popularTopics(counts, DEFAULT_LEARN_CONFIG);
    expect(topics).toHaveLength(8);
    expect(topics[0]).toEqual({ tag: "dp", label: "Dynamic programming", problems: 30, lessons: null, minutes: null, solvedLast30d: 120, path: "practice?topic=dp" });
    expect(topics[1]).toMatchObject({ tag: "hash-map", label: "Hashing and counting", solvedLast30d: null });
    expect(topics.map((t) => t.tag)).not.toContain("graphs");
  });

  it("ranks only real topics: never a stage, a subject or a bundle's fine labels, and each pattern once", () => {
    // The tags of the imported launch bundles (content/launch/S0, S1): stage and subject first, then fine labels.
    const bundle: readonly TopicCount[] = [
      { tag: "s0", problems: 74, solvedSince: 300 },
      { tag: "output", problems: 48, solvedSince: 200 },
      { tag: "dsa", problems: 42, solvedSince: 180 },
      { tag: "print-exact-format", problems: 41, solvedSince: 170 },
      { tag: "strings", problems: 20, solvedSince: 90 },
      { tag: "debugging", problems: 18, solvedSince: 80 },
      { tag: "hello-world", problems: 10, solvedSince: 60 },
      { tag: "string", problems: 6, solvedSince: 30 },
      { tag: "sorting", problems: 4, solvedSince: 20 },
      { tag: "off-by-one", problems: 12, solvedSince: 10 },
    ];
    expect(popularTopics(bundle, { ...DEFAULT_LEARN_CONFIG, socialProofFloor: 1 }).map((t) => [t.tag, t.label, t.path])).toEqual([
      ["strings", "Strings", "practice?topic=strings"],
      ["sorting", "Sorting", "practice?topic=sorting"],
    ]);
    // Staff's patterns decide what counts: a pattern for debugging makes it a topic.
    const debugging = { ...DEFAULT_LEARN_CONFIG, patterns: [...DEFAULT_LEARN_CONFIG.patterns, { name: "Debugging", words: ["debugging", "off-by-one"] }] };
    expect(popularTopics(bundle, debugging).map((t) => t.label)).toEqual(["Strings", "Debugging", "Sorting"]);
  });

  it("with a list from staff: their order and words, leaving out a topic with no problems", () => {
    const config = { ...DEFAULT_LEARN_CONFIG, popularTopics: [{ tag: "graphs", label: "Graphs" }, { tag: "hash-map", label: "Maps" }, { tag: "dp", label: "DP" }, { tag: "nope", label: "Nope" }] };
    expect(popularTopics(counts, config).map((t) => [t.tag, t.label])).toEqual([
      ["hash-map", "Maps"],
      ["dp", "DP"],
    ]);
  });

  it("asks the store for the last 30 days, and keeps the answer five minutes", async () => {
    let since: Date | null = null;
    let reads = 0;
    const store = {
      topicCounts: async (_org: OrgId, at: Date) => {
        since = at;
        reads += 1;
        return counts;
      },
    } as unknown as LearnCountsStore;
    const home = new LearnHome({ store, settings: async () => DEFAULT_LEARN_CONFIG, now: () => Date.parse("2026-12-16T00:00:00Z") });
    expect((await home.topics(SITE))[0]?.tag).toBe("dp");
    await home.topics(SITE);
    expect(since).toEqual(new Date("2026-11-16T00:00:00Z"));
    expect(reads).toBe(1);
  });
});

describe("GET /counts and /topics", () => {
  const S = "/practice/nit-practice";
  let db: PGlite;
  let app: FastifyInstance;
  let owner: string;

  beforeEach(async () => {
    const clock = Date.parse("2026-10-05T04:00:00Z");
    db = await freshDatabase();
    let identity;
    ({ app, identity } = await wire(pgliteExecutor(db), { client: {} as unknown as Anthropic, now: () => clock }));
    const org = await addOrganisation(identity, "org-a", "NIT Trichy");
    await addStaff(identity, org, "owner@nit.test", "owner", "Ravi Kumar");
    await db.exec(`SET ROLE parikshaa_app`);
    owner = await signIn(app, "owner@nit.test");
    await enrolTotp(app, owner, clock);
    const site = await app.inject({ method: "PUT", url: "/practice-admin/site", headers: bearer(owner), payload: { slug: "nit-practice", title: "NIT Practice", welcome: "", open: true } });
    expect(site.statusCode, site.payload).toBe(200);
    for (const [stem, tags] of [
      ["Two sum", ["S0", "Arrays", "Hash map"]],
      ["Max subarray", ["s0", "arrays", "dp"]],
    ] as const) {
      const q = await app.inject({ method: "POST", url: "/bank", headers: bearer(owner), payload: { question: { kind: "mcq", stem, maxScore: 1, rubric: [], options: ["a", "b"], correctIndex: 1 }, difficulty: "easy", tags } });
      expect(q.statusCode, q.payload).toBe(201);
      const p = await app.inject({ method: "POST", url: "/practice-admin/problems", headers: bearer(owner), payload: { bankQuestionId: q.json().id, tags } });
      expect(p.statusCode, p.payload).toBe(201);
    }
  });

  afterEach(async () => {
    await app.close();
    await db.close();
  });

  it("answers the real counts once the floor allows them, for anyone, kept publicly", async () => {
    const below = await app.inject({ method: "GET", url: `${S}/counts` });
    expect(below.json()).toEqual({ learners: null, plans: null, problemsSolved: null, problems: null, lessons: null });
    expect(below.headers["cache-control"]).toBe("public, max-age=300");
  });

  it("serves the most practised topics with a practice link, and staff's own list in their order", async () => {
    const computed = (await app.inject({ method: "GET", url: `${S}/topics` })).json() as { topics: { tag: string; label: string; problems: number; path: string }[] };
    // The stage ("s0") and a tag no pattern holds ("arrays") are not topics, however many problems carry them.
    expect(computed.topics.map((t) => [t.tag, t.label, t.problems])).toEqual([
      ["dp", "Dynamic programming", 1],
      ["hash-map", "Hashing and counting", 1],
    ]);
    expect(computed.topics[0]?.path).toBe("practice?topic=dp");
    const config = { ...DEFAULT_LEARN_CONFIG, socialProofFloor: 1, popularTopics: [{ tag: "dp", label: "DP first" }] };
    const saved = await app.inject({ method: "PUT", url: "/practice-admin/learn-config", headers: bearer(owner), payload: { config, version: 0 } });
    expect(saved.statusCode, saved.payload).toBe(200);
    const curated = (await app.inject({ method: "GET", url: `${S}/topics` })).json() as { topics: { tag: string; label: string }[] };
    expect(curated.topics).toEqual([expect.objectContaining({ tag: "dp", label: "DP first", problems: 1 })]);
    const counts = (await app.inject({ method: "GET", url: `${S}/counts` })).json() as Record<string, number | null>;
    // Both problems here are MCQs: quizzes, not problems (owner, 17 Dec 2026), so none to count (null, under the floor).
    expect(counts).toMatchObject({ problems: null, learners: null, plans: null });
  });
});
