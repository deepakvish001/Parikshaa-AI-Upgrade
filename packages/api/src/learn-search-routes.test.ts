import type Anthropic from "@anthropic-ai/sdk";
import type { PGlite } from "@electric-sql/pglite";
import type { FastifyInstance } from "fastify";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { DEFAULT_LEARN_CONFIG, type LearnConfig, type LearnScreenId } from "@parikshaa/core";
import { pgliteExecutor } from "@parikshaa/store";
import { LearnSearch, servedTitle } from "./learn-search.js";
import { SEARCH_LIMIT } from "./learn-search-routes.js";
import { addOrganisation, addStaff, bearer, enrolTotp, freshDatabase, signIn, wire } from "./testing/harness.js";

/**
 * Learn's global search (TP1 L5b, `GET /practice/:site/search`), through the HTTP API as `parikshaa_app`: grouped
 * results, published only, a type whose screen is off dropped, the learner's standing, titles in the reading language.
 */

let clock = Date.parse("2026-10-05T04:00:00Z");
const PASSWORD = "a long enough password";
const S = "/practice/nit-practice";
const mcq = (stem: string) => ({ kind: "mcq", stem, maxScore: 1, rubric: [], options: ["one", "two", "three"], correctIndex: 1 });

let db: PGlite;
let app: FastifyInstance;
let owner: string;

type Method = "GET" | "POST" | "PUT";
function call(method: Method, token: string | null, url: string, payload?: object) {
  const headers = token === null ? {} : bearer(token);
  return payload === undefined ? app.inject({ method, url, headers }) : app.inject({ method, url, headers, payload });
}
async function ok(method: Method, token: string | null, url: string, payload?: object, status = method === "POST" ? 201 : 200) {
  const res = await call(method, token, url, payload);
  expect(res.statusCode, res.payload).toBe(status);
  return res.json();
}
const problem = async (title: string, more: { tags?: string[]; published?: boolean; difficulty?: "easy" | "medium" | "hard" } = {}) => {
  const q = await ok("POST", owner, "/bank", { question: mcq(`${title} asks what`), difficulty: more.difficulty ?? "easy" });
  return (await ok("POST", owner, "/practice-admin/problems", { bankQuestionId: q.id, title, tags: more.tags ?? [], published: more.published ?? true })) as { id: string; slug: string };
};
const withScreens = (states: Partial<Record<LearnScreenId, "on" | "soon" | "off">>): LearnConfig => ({
  ...DEFAULT_LEARN_CONFIG,
  screens: DEFAULT_LEARN_CONFIG.screens.map((s) => ({ ...s, state: states[s.id] ?? s.state })),
});
const search = async (q: string, token: string | null = null, extra = "") => (await ok("GET", token, `${S}/search?q=${encodeURIComponent(q)}${extra}`)) as { q: string; groups: { type: string; items: Record<string, unknown>[] }[] };
const group = (result: { groups: { type: string; items: Record<string, unknown>[] }[] }, type: string) => result.groups.find((g) => g.type === type)?.items ?? [];

beforeEach(async () => {
  clock = Date.parse("2026-10-05T04:00:00Z");
  db = await freshDatabase();
  let identity;
  ({ app, identity } = await wire(pgliteExecutor(db), { client: {} as unknown as Anthropic, now: () => clock }));
  const org = await addOrganisation(identity, "org-a", "NIT Trichy");
  await addStaff(identity, org, "owner@nit.test", "owner", "Ravi Kumar");
  await db.exec(`SET ROLE parikshaa_app`);
  owner = await signIn(app, "owner@nit.test");
  await enrolTotp(app, owner, clock);
  await ok("PUT", owner, "/practice-admin/site", { slug: "nit-practice", title: "NIT Practice", welcome: "", open: true }, 200);
});

afterEach(async () => {
  vi.restoreAllMocks();
  await app.close();
  await db.close();
});

describe("learn search", () => {
  it("finds courses, lessons and problems grouped, best first, never a draft; topics and companies only once practice is on", async () => {
    await problem("Two sum", { tags: ["arrays", "hashing"] });
    await problem("Two sum II", { tags: ["arrays", "two-pointers"], difficulty: "medium" });
    await problem("Two sum in a contest", { published: false });
    await ok("POST", owner, "/practice-admin/lessons", { title: "Two pointers explained", body: "Read.", estMinutes: 9, published: true });
    await ok("POST", owner, "/practice-admin/lessons", { title: "Two pointers draft", body: "Read.", estMinutes: 9, published: false });
    const acme = await ok("POST", owner, "/practice-admin/companies", { name: "Two Sigma" });
    expect(acme.slug).toBe("two-sigma");

    // Launch settings: Courses is on, Practice off: no topics, no companies.
    const launch = await search("two");
    expect(launch.groups.map((g) => g.type)).toEqual(["course", "lesson", "problem"]);
    // Inside a word counts too, after every better match: "Neural networks".
    expect(group(launch, "course").map((c) => c.slug)).toEqual(["ml-m7"]);
    expect(group(launch, "problem")).toEqual([
      { slug: expect.any(String), title: "Two sum", textLanguage: "en", difficulty: "easy", kind: "mcq", status: null, path: expect.stringMatching(/^problems\//) },
      { slug: expect.any(String), title: "Two sum II", textLanguage: "en", difficulty: "medium", kind: "mcq", status: null, path: expect.stringMatching(/^problems\//) },
    ]);
    expect(group(launch, "lesson")).toEqual([{ slug: expect.any(String), title: "Two pointers explained", textLanguage: "en", minutes: 9, path: expect.stringMatching(/^lessons\//) }]);
    // The built-in catalog is searched while the site has none of its own.
    expect(group(await search("java"), "course")).toEqual(expect.arrayContaining([expect.objectContaining({ slug: "track-java", kind: "course", path: "course/track-java" })]));
    expect(group(await search("Two sum"), "problem")[0]).toMatchObject({ title: "Two sum" });

    await ok("PUT", owner, "/practice-admin/learn-config", { config: withScreens({ practice: "on" }), version: 0 });
    await app.close();
    ({ app } = await wire(pgliteExecutor(db), { client: {} as unknown as Anthropic, now: () => clock }));
    const full = await search("two");
    expect(full.groups.map((g) => g.type)).toEqual(["course", "lesson", "problem", "topic", "company"]);
    expect(group(full, "topic")[0]).toEqual({ name: "Two pointers", problems: 1, path: "practice?pattern=Two%20pointers" });
    expect(group(full, "topic").map((t) => t.name)).toEqual(["Two pointers", "two-pointers"]);
    expect(group(full, "company")).toEqual([{ slug: "two-sigma", name: "Two Sigma", problems: 0, path: "practice?company=two-sigma" }]);
    // Asked for one type: only that one.
    expect((await search("two", null, "&types=company")).groups.map((g) => g.type)).toEqual(["company"]);
    // A per-type limit.
    expect(group(await search("two", null, "&types=problem&limit=1"), "problem")).toHaveLength(1);
  });

  it("gives a signed-in learner their standing on each problem", async () => {
    const two = await problem("Two sum");
    await problem("Two sum II");
    const token = (await ok("POST", null, `${S}/signup`, { name: "Asha", email: "asha@example.com", password: PASSWORD })).token as string;
    await ok("POST", token, `${S}/problems/${two.slug}/submit`, { answer: "1" }, 200);
    const found = group(await search("two sum", token), "problem");
    expect(found.map((p) => [p.title, p.status])).toEqual([
      ["Two sum", "solved"],
      ["Two sum II", null],
    ]);
  });

  it("reads % and _ as letters, refuses an empty or too long query, and keeps answers private for 30 s", async () => {
    await problem("Two sum");
    expect((await search("%")).groups).toEqual([]);
    expect((await search("_")).groups).toEqual([]);
    const res = await call("GET", null, `${S}/search?q=two`);
    expect(res.headers["cache-control"]).toBe("private, max-age=30");
    expect((await call("GET", null, `${S}/search?q=%20%20`)).json()).toMatchObject({ error: "invalid_query" });
    expect((await call("GET", null, `${S}/search?q=${"a".repeat(81)}`)).statusCode).toBe(400);
    expect((await call("GET", null, "/practice/nope/search?q=two")).statusCode).toBe(404);
  });

  it("takes at most 60 searches a minute from one address", async () => {
    // The limiter's clock stands still: it gives one back each second, and 60 searches take longer than that on a busy machine.
    vi.spyOn(Date, "now").mockReturnValue(Date.now());
    for (let i = 0; i < SEARCH_LIMIT.burst; i++) expect((await call("GET", null, `${S}/search?q=zz${i}`)).statusCode).toBe(200);
    const refused = await call("GET", null, `${S}/search?q=zz`);
    expect(refused.statusCode).toBe(429);
    expect(refused.headers["retry-after"]).toBeDefined();
  });
});

describe("learn search's types", () => {
  it("drops a type whose hits open on a screen that is off", () => {
    expect(LearnSearch.typesOn(DEFAULT_LEARN_CONFIG)).toEqual(["course", "lesson", "problem"]);
    expect(LearnSearch.typesOn(withScreens({ courses: "off" }))).toEqual(["lesson", "problem"]);
    expect(LearnSearch.typesOn(withScreens({ courses: "off", sheet: "on" }))).toEqual(["course", "lesson", "problem"]);
    expect(LearnSearch.typesOn(withScreens({ practice: "soon" }))).toEqual(["course", "lesson", "problem"]);
    expect(LearnSearch.typesOn(withScreens({ practice: "on" }))).toEqual(["course", "lesson", "problem", "topic", "company"]);
  });
});

describe("learn search's titles", () => {
  it("serves the title in the reading language where the row has it, else its own, and says which", () => {
    const both = { en: "Two sum", "hi-Latn": "Do numbers ka jod" } as const;
    expect(servedTitle("Two sum", both, "hi-Latn")).toEqual({ title: "Do numbers ka jod", textLanguage: "hi-Latn" });
    expect(servedTitle("Two sum", both, "en")).toEqual({ title: "Two sum", textLanguage: "en" });
    // Authored in Hinglish, no English: an English reader gets the Hinglish title, marked Hinglish.
    const hinglish = { "hi-Latn": "Array ko ulta karo" } as const;
    expect(servedTitle("Array ko ulta karo", hinglish, "en")).toEqual({ title: "Array ko ulta karo", textLanguage: "hi-Latn" });
    expect(servedTitle("Array ko ulta karo", hinglish, undefined)).toEqual({ title: "Array ko ulta karo", textLanguage: "hi-Latn" });
    // Authored in Hinglish with an English translation: the English reader gets English.
    expect(servedTitle("Array ko ulta karo", { "hi-Latn": "Array ko ulta karo", en: "Reverse an array" }, "en")).toEqual({ title: "Reverse an array", textLanguage: "en" });
  });
});
