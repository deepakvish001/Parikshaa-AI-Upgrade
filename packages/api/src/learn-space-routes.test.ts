import type Anthropic from "@anthropic-ai/sdk";
import type { PGlite } from "@electric-sql/pglite";
import type { FastifyInstance } from "fastify";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { DEFAULT_LEARN_CONFIG, normalizeSmartRule, type LearnConfig, type LearnFeatureId, type LearnScreenId, type OrgId } from "@parikshaa/core";
import { pgliteExecutor } from "@parikshaa/store";
import { SPACE_WRITES } from "./learn-space-routes.js";
import { addOrganisation, addStaff, bearer, enrolTotp, freshDatabase, signIn, wire } from "./testing/harness.js";

/** Lane D (TP4) through the HTTP API: lists and smart lists, companies, write-ups, my posts, the profile and staff's side of them. */

const PASSWORD = "a long enough password";
const S = "/practice/nit-practice";
const ALL: readonly LearnScreenId[] = ["lists", "companies", "experiences", "posts", "profile"];
let db: PGlite;
let app: FastifyInstance;
let owner: string;
let org: OrgId;
let clock: number;
let sweep: () => Promise<void>;
/** Lane A's badge for a first published write-up (learn-badges-defaults.ts). */
const WRITER = "told-the-story";

type Method = "GET" | "POST" | "PUT" | "DELETE";
const call = async (method: Method, token: string | null, url: string, payload?: object, remoteAddress = "10.0.0.1") => {
  const res = await app.inject({ method, url, remoteAddress, headers: token === null ? {} : bearer(token), ...(payload === undefined ? {} : { payload }) });
  return { status: res.statusCode, headers: res.headers, body: res.payload === "" ? null : res.json() };
};
async function ok(method: Method, token: string | null, url: string, payload?: object) {
  const { status, body } = await call(method, token, url, payload);
  expect(status, JSON.stringify(body)).toBeLessThan(300);
  return body;
}
const refused = async (code: string, ...args: Parameters<typeof call>) => expect((await call(...args)).body?.error, args.slice(0, 3).join(" ")).toBe(code);

/** The rows a site has, written straight into the database. */
async function rows(sql: string) {
  await db.exec("RESET ROLE");
  await db.exec(sql);
  await db.exec("SET ROLE parikshaa_app");
}
const learner = async (name: string, email = `${name.toLowerCase()}@example.com`) => {
  const token = (await ok("POST", null, `${S}/signup`, { name, email, password: PASSWORD })).token as string;
  return { token, id: (await ok("GET", token, `${S}/me`)).id as string };
};
let version = 0;
async function open(screens: readonly LearnScreenId[], features: readonly LearnFeatureId[] = [], over: Partial<LearnConfig> = {}) {
  const config = {
    ...DEFAULT_LEARN_CONFIG,
    ...over,
    screens: DEFAULT_LEARN_CONFIG.screens.map((s) => (screens.includes(s.id) ? { ...s, state: "on" } : s)),
    features: { ...DEFAULT_LEARN_CONFIG.features, ...Object.fromEntries(features.map((f) => [f, true])) },
  };
  version = (await ok("PUT", owner, "/practice-admin/learn-config", { config, version })).version;
}

beforeEach(async () => {
  version = 0;
  clock = Date.parse("2026-12-20T06:00:00Z");
  db = await freshDatabase();
  const wired = await wire(pgliteExecutor(db), { client: {} as unknown as Anthropic });
  ({ app } = wired);
  sweep = wired.learnLanes.sweep;
  (wired.learnLanes.base as { now: () => number }).now = () => clock;
  org = await addOrganisation(wired.identity, "org-a", "NIT");
  await addStaff(wired.identity, org, "owner@nit.test", "owner");
  await rows(`
    INSERT INTO practice_problems (org_id, id, slug, title, question, difficulty, tags, position, published) VALUES
      ('${org}', 'p-1', 'two-sum', 'Two sum', '{"kind": "code"}', 'easy', '{arrays,s1,64-bit,dsa}', 1, true), ('${org}', 'p-2', 'lru-cache', 'LRU cache', '{"kind": "code"}', 'medium', '{design}', 2, true),
      ('${org}', 'p-3', 'big-o', 'Big O', '{"kind": "mcq"}', 'easy', '{theory}', 3, true), ('${org}', 'p-4', 'secret', 'Secret', '{"kind": "code"}', 'hard', '{arrays}', 4, false);
    INSERT INTO prep_companies (org_id, id, slug, name, about) VALUES ('${org}', 'c-1', 'acme', 'Acme', 'Makes things'), ('${org}', 'c-2', 'beta', 'Beta', '');
    INSERT INTO prep_company_reports (org_id, id, company_id, problem_id, reported_on, source) VALUES
      ('${org}', 'r-1', 'c-1', 'p-1', '2026-12-01', 'staff'), ('${org}', 'r-2', 'c-1', 'p-2', '2026-10-05', 'staff'), ('${org}', 'r-3', 'c-1', 'p-4', '2026-12-01', 'staff'),
      ('${org}', 'r-4', 'c-1', 'p-3', '2026-12-01', 'staff');`);
  owner = await signIn(app, "owner@nit.test");
  await enrolTotp(app, owner);
  await ok("PUT", owner, "/practice-admin/site", { slug: "nit-practice", title: "NIT", welcome: "", open: true });
});
afterEach(async () => {
  await app.close();
  await db.close();
});

const solve = (who: string, problem: string, at = "2026-12-19T06:00:00Z", status = "passed") =>
  rows(`INSERT INTO practice_submissions (org_id, id, learner_id, problem_id, language, answer, status, created_at) VALUES ('${org}', gen_random_uuid()::text, '${who}', '${problem}', 'cpp', '', '${status}', '${at}')`);

describe("while they are off", () => {
  it("every screen and feature refuses, signed in or not, and only a signed-in learner reaches their own", async () => {
    const { token } = await learner("Asha");
    for (const path of ["lists", "companies", "companies/acme", "experiences", "experiences/card", "experiences/draft", "experiences/x", "posts", "profile", "profiles/asha"]) await refused("off", "GET", token, `${S}/space/${path}`);
    await open(ALL);
    for (const path of ["lists", "experiences/draft", "posts", "profile"]) await refused("sign_in_required", "GET", null, `${S}/space/${path}`);
    for (const path of ["companies", "experiences", "experiences/card"]) await ok("GET", null, `${S}/space/${path}`);
    // The screens alone open neither smart lists nor profiles.
    const rule = normalizeSmartRule({});
    await refused("off", "POST", token, `${S}/space/lists`, { name: "Smart", rule });
    await refused("off", "POST", token, `${S}/space/lists/preview`, { rule });
    await refused("off", "GET", token, `${S}/space/profiles/asha`);
    await refused("off", "PUT", token, `${S}/space/profile/open`, { on: true, username: "asha", adult: true });
    expect((await ok("GET", token, `${S}/space/lists`)).recipes).toBeNull();
  });
});

describe("lists", () => {
  it("are made, filled through the older route, renamed and deleted; Bookmarks stays", async () => {
    await open(ALL);
    const { token, id } = await learner("Asha");
    const other = await learner("Ravi");
    const made = await ok("POST", token, `${S}/space/lists`, { name: " Acme  test ", note: "Sunday" });
    expect(made.name).toBe("Acme test");
    await refused("slug_taken", "POST", token, `${S}/space/lists`, { name: "ACME TEST" });
    await refused("slug_taken", "POST", token, `${S}/space/lists`, { name: "bookmarks" });
    await refused("invalid", "POST", token, `${S}/space/lists`, { name: "a/b" });
    await ok("PUT", token, `${S}/lists/Acme%20test/two-sum`);
    await ok("PUT", token, `${S}/lists/Acme%20test/lru-cache`);
    await solve(id, "p-1");
    const { lists } = await ok("GET", token, `${S}/space/lists`);
    expect(lists).toMatchObject([{ name: "Bookmarks", problems: 0, at: null }, { name: "Acme test", note: "Sunday", problems: 2, solved: 1, smart: false }]);
    await refused("not_found", "GET", other.token, `${S}/space/lists/${made.id}`);
    const renamed = await ok("PUT", token, `${S}/space/lists/${made.id}`, { name: "Acme", note: "" });
    const list = await ok("GET", token, `${S}/space/lists/${renamed.id}`);
    expect(list).toMatchObject({ name: "Acme", fixed: false, rule: null });
    expect(list.problems.find((p: { slug: string }) => p.slug === "two-sum")).toMatchObject({ status: "solved", difficulty: "easy" });
    await refused("not_found", "GET", token, `${S}/space/lists/${made.id}`);
    await refused("invalid", "DELETE", token, `${S}/space/lists/${lists[0].id}`);
    await refused("invalid", "PUT", token, `${S}/space/lists/${lists[0].id}`, { name: "Mine" });
    await ok("DELETE", token, `${S}/space/lists/${renamed.id}`);
    expect((await ok("GET", token, `${S}/space/lists`)).lists).toHaveLength(1);
  });

  it("saved before under names that differ only in capitals are each their own; a quiz question is not one of the problems", async () => {
    await open(ALL);
    const { token } = await learner("Asha");
    for (const [list, problem] of [["DP", "two-sum"], ["dp", "lru-cache"], ["bookmarks", "lru-cache"], ["Bookmarks", "two-sum"], ["Bookmarks", "big-o"]]) await ok("PUT", token, `${S}/lists/${list}/${problem}`);
    const read = async () => (await ok("GET", token, `${S}/space/lists`)).lists as { id: string; name: string; problems: number; quizzes: number }[];
    const lists = await read();
    expect(new Set(lists.map((l) => l.id)).size).toBe(4);
    expect(lists.find((l) => l.name === "Bookmarks")).toMatchObject({ problems: 1, quizzes: 1 });
    const id = (name: string) => lists.find((l) => l.name === name)!.id;
    const slugs = async (name: string) => (await ok("GET", token, `${S}/space/lists/${id(name)}`)).problems.map((p: { slug: string }) => p.slug);
    expect([await slugs("DP"), await slugs("dp"), await slugs("Bookmarks"), await slugs("bookmarks")]).toEqual([["two-sum"], ["lru-cache"], ["two-sum"], ["lru-cache"]]);
    expect(await ok("GET", token, `${S}/space/lists/${id("Bookmarks")}`)).toMatchObject({ quizzes: [{ slug: "big-o" }], locked: 0 });
    // Its line may change; its name may not become the other's.
    await ok("PUT", token, `${S}/space/lists/${id("bookmarks")}`, { name: "bookmarks", note: "old" });
    await refused("slug_taken", "PUT", token, `${S}/space/lists/${id("dp")}`, { name: "DP" });
    await ok("DELETE", token, `${S}/space/lists/${id("DP")}`);
    expect((await read()).map((l) => l.name).sort()).toEqual(["Bookmarks", "bookmarks", "dp"]);
  });

  it("that fill themselves hold the site's code problems by the rule, as they are now", async () => {
    await open(ALL, ["smartLists"]);
    const { token, id } = await learner("Asha");
    expect((await ok("GET", token, `${S}/space/lists`)).recipes.length).toBeGreaterThan(2);
    const rule = normalizeSmartRule({ status: "unsolved" });
    // Never the quiz question, never the unpublished one.
    expect(await ok("POST", token, `${S}/space/lists/preview`, { rule })).toMatchObject({ total: 2, problems: [{ slug: "two-sum" }, { slug: "lru-cache" }] });
    const made = await ok("POST", token, `${S}/space/lists`, { name: "To do", rule });
    await solve(id, "p-1");
    expect((await ok("GET", token, `${S}/space/lists/${made.id}`)).problems.map((p: { slug: string }) => p.slug)).toEqual(["lru-cache"]);
    const asked = await ok("PUT", token, `${S}/space/lists/${made.id}`, { name: "To do", rule: { ...rule, status: "any", company: "acme", window: "30" } });
    expect((await ok("GET", token, `${S}/space/lists/${asked.id}`)).problems.map((p: { slug: string }) => p.slug)).toEqual(["two-sum"]);
    // Switched off, it is out of the lists and does not open; the ordinary ones do.
    await open(ALL);
    expect((await ok("GET", token, `${S}/space/lists`)).lists.map((l: { name: string }) => l.name)).toEqual(["Bookmarks"]);
    await refused("off", "GET", token, `${S}/space/lists/${asked.id}`);
  });

  it("stop at thirty, and a learner who saves without end waits", async () => {
    await open(ALL);
    const { token } = await learner("Asha");
    for (let i = 0; i < 30; i++) expect((await call("POST", token, `${S}/space/lists`, { name: `List ${i}` })).status).toBe(201);
    await refused("limit_reached", "POST", token, `${S}/space/lists`, { name: "One more" });
    let last = 0;
    for (let i = 0; i <= SPACE_WRITES.burst; i++) last = (await call("POST", token, `${S}/space/lists/x`.replace("/x", ""), { name: "More" })).status;
    expect(last).toBe(429);
  });
});

describe("companies", () => {
  it("say what was asked in 30, 60 and 90 days, published problems alone, and where the learner stands", async () => {
    await open(ALL);
    const { token, id } = await learner("Asha");
    await solve(id, "p-1");
    const all = await ok("GET", null, `${S}/space/companies`);
    expect(all).toMatchObject({ windows: ["30", "60", "90", "all"], first: "90" });
    expect(all.companies[0]).toMatchObject({ slug: "acme", problems: { "30": 1, "60": 1, "90": 2, all: 2 }, experiences: 0, target: false });
    await ok("PUT", token, `${S}/companies/acme/target`, { on: true });
    const page = await ok("GET", token, `${S}/space/companies/acme?window=90`);
    expect(page).toMatchObject({ name: "Acme", about: "Makes things", target: true, window: "90", counts: { "30": 1, "90": 2, all: 2 }, solved: 1, locked: 0, levels: { easy: 1, medium: 1, hard: 0 } });
    expect(page.problems).toMatchObject([{ slug: "two-sum", status: "solved", times: 1, lastAsked: "2026-12-01" }, { slug: "lru-cache", status: "new" }]);
    expect((await ok("GET", null, `${S}/space/companies/acme?window=30`)).problems).toHaveLength(1);
    await refused("not_found", "GET", null, `${S}/space/companies/none`);
  });

  it("save what the page shows as a list of its name, most asked first, once", async () => {
    await open(ALL);
    const { token } = await learner("Asha");
    await refused("sign_in_required", "POST", null, `${S}/space/companies/acme/list`, {});
    await refused("invalid", "POST", token, `${S}/space/companies/beta/list`, {});
    const made = await ok("POST", token, `${S}/space/companies/acme/list`, { window: "30" });
    expect(made).toMatchObject({ name: "Acme", added: 1, problems: 1 });
    // The same list again: the 90 days' other problem is added, never the quiz question.
    expect(await ok("POST", token, `${S}/space/companies/acme/list`, { window: "90" })).toEqual({ id: made.id, name: "Acme", added: 1, problems: 2 });
    expect(await ok("GET", token, `${S}/space/lists/${made.id}`)).toMatchObject({ problems: { length: 2 }, quizzes: [] });
  });

  it("keep the paid lock on their page, in a list made from it and in a smart list alike", async () => {
    await open(ALL, ["smartLists"]);
    const { token } = await learner("Asha");
    const n = [5, 6, 7, 8, 9, 10];
    await rows(`
      INSERT INTO practice_problems (org_id, id, slug, title, question, difficulty, position, published) VALUES ${n.map((i) => `('${org}', 'p-${i}', 'extra-${i}', 'Extra ${i}', '{"kind": "code"}', 'hard', ${i}, true)`).join(", ")};
      INSERT INTO prep_company_reports (org_id, id, company_id, problem_id, reported_on, source) VALUES ${n.map((i) => `('${org}', 'rx-${i}', 'c-1', 'p-${i}', '2026-12-02', 'staff')`).join(", ")};
      INSERT INTO prep_settings (org_id, plus_enabled) VALUES ('${org}', true) ON CONFLICT (org_id) DO UPDATE SET plus_enabled = true;`);
    const page = await ok("GET", token, `${S}/space/companies/acme?window=all`);
    expect(page).toMatchObject({ locked: 3, counts: { all: 8 } });
    const shown = page.problems.map((p: { slug: string }) => p.slug);
    expect(shown).toHaveLength(5);
    const rule = normalizeSmartRule({ status: "any", company: "acme", limit: 100 });
    expect(await ok("POST", token, `${S}/space/lists/preview`, { rule })).toMatchObject({ total: 5, locked: 3 });
    // How many more never says which: the learner's own saved problems, one by one, do not change it.
    const hidden = ["two-sum", ...n.map((i) => `extra-${i}`)].find((slug) => !shown.includes(slug))!;
    await ok("PUT", token, `${S}/lists/Bookmarks/${hidden}`);
    expect(await ok("POST", token, `${S}/space/lists/preview`, { rule: normalizeSmartRule({ status: "saved", company: "acme", limit: 100 }) })).toMatchObject({ total: 0, locked: 3 });
    await ok("DELETE", token, `${S}/lists/Bookmarks/${hidden}`);
    const smart = await ok("POST", token, `${S}/space/lists`, { name: "All of Acme", rule });
    const list = await ok("GET", token, `${S}/space/lists/${smart.id}`);
    expect(list.locked).toBe(3);
    expect(list.problems.map((p: { slug: string }) => p.slug).sort()).toEqual([...shown].sort());
    expect((await ok("GET", token, `${S}/space/lists`)).lists.at(-1)).toMatchObject({ name: "All of Acme", problems: 5 });
    expect(await ok("POST", token, `${S}/space/companies/acme/list`, { window: "all" })).toMatchObject({ problems: 5 });
    // A rule that names no company is about the whole site, and nothing of it is locked.
    expect(await ok("POST", token, `${S}/space/lists/preview`, { rule: normalizeSmartRule({ limit: 100 }) })).toMatchObject({ total: 8, locked: 0 });
  });

  it("open on a window staff offer, whatever is asked", async () => {
    await open(ALL);
    const view = await ok("GET", owner, "/practice-admin/space");
    expect(view.version).toBe(0);
    const config = { ...view.config, companies: { ...view.config.companies, title: "By company", windows: ["30", "60"], first: "60" } };
    await ok("PUT", owner, "/practice-admin/space", { config, version: 0 });
    await refused("stale", "PUT", owner, "/practice-admin/space", { config, version: 0 });
    expect(await ok("GET", null, `${S}/space/companies`)).toMatchObject({ title: "By company", windows: ["30", "60"], first: "60" });
    expect(await ok("GET", null, `${S}/space/companies/acme?window=all`)).toMatchObject({ window: "60" });
  });
});

describe("write-ups and my posts", () => {
  const draft = { company: "acme", role: "SDE 1", interviewed: "2026-11", verdict: "offer", rounds: [{ kind: "Coding", asked: "Two sum", problemSlugs: ["two-sum"] }], tips: "Talk aloud", anonymous: true };
  it("wait for staff, then are listed, opened and voted for; their writer sees them all along", async () => {
    await open(ALL, [], { socialProofFloor: 2 });
    const { token } = await learner("Asha");
    const reader = await learner("Ravi");
    expect(await ok("GET", token, `${S}/space/experiences/draft`)).toEqual({ body: null, updatedAt: null });
    await ok("PUT", token, `${S}/space/experiences/draft`, { body: { ...draft, tips: "" } });
    expect((await ok("GET", token, `${S}/space/experiences/draft`)).body.role).toBe("SDE 1");
    const sent = await ok("POST", token, `${S}/experiences`, draft);
    await ok("PUT", token, `${S}/space/experiences/draft`, { body: null });
    expect((await ok("GET", token, `${S}/space/experiences/draft`)).body).toBeNull();
    expect(await ok("GET", null, `${S}/space/experiences/card`)).toMatchObject({ card: false });
    await refused("not_found", "GET", reader.token, `${S}/space/experiences/${sent.id}`);
    expect(await ok("GET", token, `${S}/space/experiences/${sent.id}`)).toMatchObject({ status: "pending", mine: true });
    expect((await ok("GET", token, `${S}/space/posts`)).posts).toMatchObject([{ kind: "experience", title: "Acme, SDE 1", status: "pending", anonymous: true }]);
    await ok("POST", owner, `/practice-admin/experiences/${sent.id}/decision`, { status: "published" });
    await ok("PUT", reader.token, `${S}/experiences/${sent.id}/vote`);
    const list = await ok("GET", null, `${S}/space/experiences?company=acme&verdict=offer&round=Coding&q=sde`);
    // One write-up is below the floor of two: the count is not said.
    expect(list).toMatchObject({ total: 1, counts: { experiences: null, companies: null }, items: [{ author: "Anonymous", votes: 1, rounds: ["Coding"], mine: false }] });
    expect(list.rounds).toContain("System design");
    expect((await ok("GET", null, `${S}/space/experiences?verdict=reject`)).total).toBe(0);
    expect(await ok("GET", reader.token, `${S}/space/experiences/${sent.id}`)).toMatchObject({ voted: true, parts: [{ kind: "Coding", problems: [{ slug: "two-sum", title: "Two sum" }] }], tips: "Talk aloud" });
    expect(await ok("GET", null, `${S}/space/experiences/card`)).toMatchObject({ card: true, latest: [{ company: { name: "Acme" }, rounds: 1 }] });
    // Published, it stays; not published, it is theirs to delete.
    await refused("not_found", "DELETE", token, `${S}/space/posts/experience/${sent.id}`);
    const second = await ok("POST", token, `${S}/experiences`, { ...draft, anonymous: false });
    await refused("not_found", "DELETE", reader.token, `${S}/space/posts/experience/${second.id}`);
    await refused("not_found", "POST", reader.token, `${S}/space/posts/experience/${second.id}/unname`);
    await ok("POST", token, `${S}/space/posts/experience/${second.id}/unname`);
    expect((await ok("GET", token, `${S}/space/posts?kind=experience`)).posts.every((p: { anonymous: boolean }) => p.anonymous)).toBe(true);
    await ok("DELETE", token, `${S}/space/posts/experience/${second.id}`);
    expect((await ok("GET", token, `${S}/space/posts`)).counts).toEqual({ experience: 1, solution: 0, comment: 0, story: 0 });
  });
});

const BODY = { headline: "Final year, NIT", about: "I like graphs", cover: "leaf", skills: ["C++"], projects: [], work: [{ place: "Acme", role: "Intern", from: "2026-05", to: null, what: "" }], education: [], coding: [], social: [{ label: "Blog", url: "https://example.com/asha" }], other: [{ label: "x", url: "javascript:alert(1)" }], keptBack: ["work"] };

describe("the profile", () => {
  it("names an SQL problem's topics as the SQL page does, on the profile and on a company's page", async () => {
    await rows(`
      INSERT INTO practice_problems (org_id, id, slug, title, question, difficulty, tags, position, published) VALUES
        ('${org}', 'p-5', 'big-orders', 'Big orders', '{"kind": "code", "language": "sql", "languages": ["sql"]}', 'easy', '{s2,joins}', 5, true);
      INSERT INTO prep_company_reports (org_id, id, company_id, problem_id, reported_on, source) VALUES ('${org}', 'r-5', 'c-2', 'p-5', '2026-12-01', 'staff');`);
    await open(ALL);
    const { token, id } = await learner("Asha");
    await solve(id, "p-5");
    expect((await ok("GET", token, `${S}/space/profile`)).topics).toContainEqual({ tag: "Joins", solved: 1, of: 1 });
    expect((await ok("GET", token, `${S}/space/companies/beta`)).topics).toEqual([{ tag: "Joins", problems: 1 }]);
  });

  it("counts a year of the learner's own work: code problems as problems, a quiz as a quiz", async () => {
    await open(ALL);
    const { token, id } = await learner("Asha");
    await solve(id, "p-1", "2026-12-18T06:00:00Z");
    await solve(id, "p-2", "2026-12-19T06:00:00Z");
    await solve(id, "p-2", "2025-11-19T06:00:00Z", "wrong_answer");
    const mine = await ok("GET", token, `${S}/space/profile`);
    expect(mine).toMatchObject({ name: "Asha", today: "2026-12-20", totals: { contributions: 2, activeDays: 2, bestRun: 2, currentRun: 2, contests: 0 }, levels: { easy: { solved: 1, of: 1 }, medium: { solved: 1, of: 1 }, hard: { solved: 0, of: 0 } }, open: { allowed: false, on: false, username: null } });
    // By name: not the stage, the type or the subject a problem is also tagged with.
    expect(mine.topics).toEqual([{ tag: "Arrays", solved: 1, of: 1 }]);
    // Badges are Achievements' own, and not a section while that screen is off.
    expect(mine.sections).not.toContain("badges");
    await open([...ALL, "achievements"]);
    const shown = await ok("GET", token, `${S}/space/profile`);
    expect(shown.sections).toContain("badges");
    expect(shown.badges.map((b: { id: string }) => b.id)).toEqual((await ok("GET", token, `${S}/achievements`)).groups.flatMap((g: { badges: { id: string; state: string }[] }) => g.badges.filter((b) => b.state === "earned").map((b) => b.id)));
    expect(shown.badges.map((b: { id: string }) => b.id)).toEqual(["first-pass"]);
    const saved = await ok("PUT", token, `${S}/space/profile`, BODY);
    expect(saved.other).toEqual([]);
    expect((await ok("GET", token, `${S}/space/profile`)).body).toEqual(saved);
  });

  it("gives a past year by itself: the years with anything in them, and one of them day by day", async () => {
    await open(ALL, ["publicProfile"]);
    const { token, id } = await learner("Asha");
    await solve(id, "p-1", "2026-12-18T06:00:00Z");
    // Half past midnight in India on 1 January 2025 is still 2024 in London.
    await solve(id, "p-2", "2024-12-31T19:00:00Z");
    await solve(id, "p-1", "2023-03-02T06:00:00Z");
    await solve(id, "p-1", "2022-03-02T06:00:00Z", "wrong_answer");
    expect((await ok("GET", token, `${S}/space/profile`)).years).toEqual([2026, 2025, 2023]);
    const year = async (y: number) => (await ok("GET", token, `${S}/space/profile/activity?year=${y}`)).days.map((d: { day: string }) => d.day);
    expect([await year(2025), await year(2024), await year(2023)]).toEqual([["2025-01-01"], [], ["2023-03-02"]]);
    for (const y of ["", "?year=12", "?year=x"]) expect((await call("GET", token, `${S}/space/profile/activity${y}`)).status, y).toBe(400);
    expect((await call("GET", null, `${S}/space/profile/activity?year=2025`)).status).toBe(401);
    // Another's year only while they opened their profile and show it.
    await refused("not_found", "GET", null, `${S}/space/profiles/asha/activity?year=2025`);
    await ok("PUT", token, `${S}/space/profile/open`, { on: true, username: "asha", adult: true });
    expect((await ok("GET", null, `${S}/space/profiles/asha/activity?year=2025`)).days).toHaveLength(1);
    await ok("PUT", token, `${S}/space/profile`, { ...BODY, keptBack: ["consistency"] });
    await refused("not_found", "GET", null, `${S}/space/profiles/asha/activity?year=2025`);
    expect((await ok("GET", null, `${S}/space/profiles/asha`)).years).toEqual([]);
  });

  it("says the streak the flame and Achievements say, a day off inside it and all", async () => {
    await open([...ALL, "achievements"], ["streakPanel", "rewards"]);
    const { token, id } = await learner("Asha");
    await solve(id, "p-1", "2026-12-18T06:00:00Z");
    await solve(id, "p-2", "2026-12-20T05:00:00Z");
    await ok("POST", token, `${S}/streak/freeze`, { day: "yesterday" });
    const flame = await ok("GET", token, `${S}/streak`);
    expect(flame).toMatchObject({ current: 2, longest: 2 });
    // Two days of work with a day off between them: one streak, though the days are not in a row.
    const { totals, days } = await ok("GET", token, `${S}/space/profile`);
    expect(days.map((d: { day: string }) => d.day)).toEqual(["2026-12-18", "2026-12-20"]);
    expect(totals).toMatchObject({ activeDays: 2, currentRun: flame.current, bestRun: flame.longest });
    expect((await ok("GET", token, `${S}/rewards`)).streak).toMatchObject({ current: totals.currentRun, longest: totals.bestRun });
  });

  it("opens to others only when its owner says so, without what they keep back, and closes at once", async () => {
    await open(ALL, ["publicProfile"]);
    const { token, id } = await learner("Asha");
    const other = await learner("Ravi");
    await ok("PUT", token, `${S}/space/profile`, BODY);
    await refused("not_found", "GET", null, `${S}/space/profiles/asha`);
    // The older switch is no consent to this page.
    await ok("PUT", token, `${S}/profile`, { username: "asha", public: true, bio: "" });
    await refused("not_found", "GET", null, `${S}/space/profiles/asha`);
    expect((await call("PUT", token, `${S}/space/profile/open`, { on: true, username: "asha", adult: false })).status).toBe(400);
    await refused("invalid", "PUT", token, `${S}/space/profile/open`, { on: true, username: "a_b", adult: true });
    await refused("slug_taken", "PUT", token, `${S}/space/profile/open`, { on: true, username: "admin", adult: true });
    await refused("slug_taken", "PUT", other.token, `${S}/space/profile/open`, { on: true, username: "asha", adult: true });
    expect(await ok("PUT", token, `${S}/space/profile/open`, { on: true, username: "Asha", adult: true })).toMatchObject({ on: true, username: "asha", views: 0 });
    const page = await call("GET", null, `${S}/space/profiles/asha`);
    expect(page.headers["x-robots-tag"]).toBe("noindex");
    expect(page.body).toMatchObject({ name: "Asha", body: { headline: "Final year, NIT", work: [], keptBack: [] } });
    expect(page.body.sections).not.toContain("work");
    expect(JSON.stringify(page.body)).not.toContain("asha@example.com");
    expect(JSON.stringify(page.body)).not.toContain(id);
    // One reader a day is one view; its owner is none.
    await ok("GET", null, `${S}/space/profiles/asha`);
    await ok("GET", other.token, `${S}/space/profiles/asha`);
    await ok("GET", token, `${S}/space/profiles/asha`);
    expect((await ok("GET", token, `${S}/space/profile`)).open.views).toBe(2);
    // Staff take a section off for everyone.
    const { config } = await ok("GET", owner, "/practice-admin/space");
    await ok("PUT", owner, "/practice-admin/space", { version: 0, config: { ...config, profile: { ...config.profile, sections: config.profile.sections.map((s: { id: string }) => (s.id === "social" ? { ...s, on: false } : s)) } } });
    expect((await ok("GET", null, `${S}/space/profiles/asha`)).body.social).toEqual([]);
    // Closed with the switch off too; the older page closes with it.
    await open(ALL);
    await refused("off", "GET", null, `${S}/space/profiles/asha`);
    expect(await ok("PUT", token, `${S}/space/profile/open`, { on: false })).toMatchObject({ on: false, allowed: false });
    expect((await call("GET", null, `${S}/u/asha`)).status).toBe(404);
  });

  it("is refused to one who said they are under 18, and hidden by a moderator with a reason", async () => {
    await open(ALL, ["publicProfile"]);
    const { token, id } = await learner("Asha");
    const young = await learner("Ravi");
    await rows(`
      INSERT INTO exams (org_id, id, title, definition) VALUES ('${org}', 'x-1', 'Exam', '{}');
      INSERT INTO exam_contests (org_id, id, exam_id, slug, title, starts_at, ends_at, preset, created_by) VALUES ('${org}', 'ct-1', 'x-1', 'cup', 'Cup', '2026-12-30T10:00:00Z', '2026-12-30T12:00:00Z', 'strict', 'u-1');
      INSERT INTO contest_registrations (org_id, id, contest_id, learner_id, display_name, adult_declared, birth_year, rules_version, eligibility_basis) VALUES ('${org}', 'g-1', 'ct-1', '${young.id}', 'Young One', false, 2010, '${"a".repeat(64)}', 'open');`);
    await refused("invalid", "PUT", young.token, `${S}/space/profile/open`, { on: true, username: "ravi", adult: true });
    expect((await ok("GET", young.token, `${S}/space/profile`)).open).toMatchObject({ on: false, username: null });
    // Opened first and said after: closed from then on, and its owner is told.
    await ok("PUT", token, `${S}/space/profile/open`, { on: true, username: "asha", adult: true });
    await ok("PUT", token, `${S}/profile`, { username: "asha", public: true });
    await ok("GET", null, `${S}/u/asha`);
    await rows(`INSERT INTO contest_registrations (org_id, id, contest_id, learner_id, display_name, adult_declared, birth_year, rules_version, eligibility_basis) VALUES ('${org}', 'g-2', 'ct-1', '${id}', 'Asha', false, 2010, '${"a".repeat(64)}', 'open')`);
    await refused("not_found", "GET", null, `${S}/space/profiles/asha`);
    // The older page has the same rule, and cannot be opened again.
    await refused("not_found", "GET", null, `${S}/u/asha`);
    expect(await ok("GET", token, `${S}/profile`)).toMatchObject({ username: "asha", public: false });
    await refused("invalid", "PUT", token, `${S}/profile`, { username: "asha", public: true });
    expect((await ok("GET", token, `${S}/space/profile`)).open).toMatchObject({ on: false, under18: true });
    expect((await ok("GET", owner, "/practice-admin/space/profiles")).profiles).toEqual([]);
    expect(await ok("PUT", token, `${S}/space/profile/open`, { on: false })).toMatchObject({ on: false, under18: true });
    await rows(`DELETE FROM contest_registrations WHERE id = 'g-2'`);
    await ok("PUT", token, `${S}/space/profile/open`, { on: true, username: "asha", adult: true });
    const { profiles } = await ok("GET", owner, "/practice-admin/space/profiles");
    expect(profiles).toMatchObject([{ learnerId: id, username: "asha", hiddenAt: null }]);
    await ok("POST", owner, `/practice-admin/space/profiles/${id}/hide`, { hidden: true, reason: "Not your name" });
    await refused("not_found", "GET", null, `${S}/space/profiles/asha`);
    expect((await ok("GET", token, `${S}/space/profile`)).open.closedByStaff).toBe("Not your name");
    await ok("POST", owner, `/practice-admin/space/profiles/${id}/hide`, { hidden: false });
    await ok("GET", null, `${S}/space/profiles/asha`);
    // The account deleted: gone, its name free.
    await ok("DELETE", token, `${S}/me`);
    await refused("not_found", "GET", null, `${S}/space/profiles/asha`);
  });
});

describe("an open profile's badges", () => {
  it("leave out one that only an anonymous write-up earned; the owner's own page has it", async () => {
    await open([...ALL, "achievements"], ["publicProfile"]);
    const { token } = await learner("Ravi");
    await ok("PUT", token, `${S}/space/profile/open`, { on: true, username: "ravi", adult: true });
    const has = async (who: string | null) => {
      const page = await ok("GET", who, who === null ? `${S}/space/profiles/ravi` : `${S}/space/profile`);
      return page.badges.some((b: { id: string }) => b.id === WRITER);
    };
    for (const anonymous of [true, false]) {
      const sent = await ok("POST", token, `${S}/experiences`, { company: "acme", role: "SDE 1", interviewed: "2026-11", verdict: "offer", rounds: [{ kind: "Coding", asked: "Two sum", problemSlugs: [] }], tips: "", anonymous });
      await ok("POST", owner, `/practice-admin/experiences/${sent.id}/decision`, { status: "published" });
      await sweep();
      expect([await has(null), await has(token)]).toEqual([!anonymous, true]);
    }
  });
});

describe("staff", () => {
  it("need the owner's permission for the settings and a moderator's for the profiles; each save is in the audit log", async () => {
    const { token } = await learner("Asha");
    for (const path of ["/practice-admin/space", "/practice-admin/space/profiles"]) expect((await call("GET", token, path)).status).toBe(401);
    const rule = normalizeSmartRule({ status: "tried" });
    const { recipesMark } = await ok("GET", owner, "/practice-admin/space");
    const { recipes } = await ok("PUT", owner, "/practice-admin/space/recipes", { recipesMark, recipes: [{ title: " Left ", what: "", rule, shown: true }, { title: "Later", what: "", rule, shown: false }] });
    await refused("stale", "PUT", owner, "/practice-admin/space/recipes", { recipesMark, recipes: [] });
    expect(recipes).toMatchObject([{ title: "Left", rule }, { title: "Later", shown: false }]);
    await open(ALL, ["smartLists"]);
    expect((await ok("GET", token, `${S}/space/lists`)).recipes.map((r: { title: string }) => r.title)).toEqual(["Left"]);
    const log = await ok("GET", owner, "/audit");
    expect(JSON.stringify(log)).toContain("learn.space_recipes_saved");
  });
});

describe("between the older pages and these", () => {
  const under18 = (id: string) =>
    rows(`
      INSERT INTO exams (org_id, id, title, definition) VALUES ('${org}', 'x-9', 'Exam', '{}');
      INSERT INTO exam_contests (org_id, id, exam_id, slug, title, starts_at, ends_at, preset, created_by) VALUES ('${org}', 'ct-9', 'x-9', 'cup-9', 'Cup', '2026-12-30T10:00:00Z', '2026-12-30T12:00:00Z', 'strict', 'u-1');
      INSERT INTO contest_registrations (org_id, id, contest_id, learner_id, display_name, adult_declared, birth_year, rules_version, eligibility_basis) VALUES ('${org}', 'g-9', 'ct-9', '${id}', 'Young', false, 2010, '${"a".repeat(64)}', 'open');`);

  it("a profile a moderator hid does not open again on the older page, and one only there can be hidden", async () => {
    await open(ALL, ["publicProfile"]);
    const { token, id } = await learner("Asha");
    await ok("PUT", token, `${S}/profile`, { username: "asha", public: true });
    await ok("GET", null, `${S}/u/asha`);
    // Never opened in Learn, and still in the moderator's list.
    expect((await ok("GET", owner, "/practice-admin/space/profiles")).profiles).toMatchObject([{ learnerId: id, username: "asha", hiddenAt: null }]);
    await ok("POST", owner, `/practice-admin/space/profiles/${id}/hide`, { hidden: true, reason: "Someone else's name" });
    await refused("not_found", "GET", null, `${S}/u/asha`);
    await refused("invalid", "PUT", token, `${S}/profile`, { username: "asha", public: true });
    expect(await ok("GET", token, `${S}/profile`)).toMatchObject({ public: false });
  });

  it("a write-up and a story lose the name of one who says later that they are under 18", async () => {
    await open(ALL);
    const { id } = await learner("Asha");
    await rows(`
      INSERT INTO prep_experiences (org_id, id, learner_id, company_id, role, interviewed, verdict, rounds, tips, author_name, status, published_at) VALUES ('${org}', 'e-9', '${id}', 'c-1', 'SDE', '2026-11', 'offer', '[]', '', 'Asha', 'published', now());
      INSERT INTO prep_stories (org_id, id, learner_id, company, role, story, author_name, status) VALUES ('${org}', 's-9', '${id}', 'Acme', 'SDE', 'I got in after a year of steady practice, one problem a day.', 'Asha', 'published');`);
    const names = async () => [
      (await ok("GET", null, `${S}/space/experiences`)).items[0].author,
      (await ok("GET", null, `${S}/experiences?company=acme`)).experiences[0].author,
      (await ok("GET", null, `${S}/stories`)).stories[0].author,
    ];
    expect(await names()).toEqual(["Asha", "Asha", "Asha"]);
    await under18(id);
    expect(await names()).toEqual(["Anonymous", "Anonymous", "Anonymous"]);
  });

  it("a learner's posts have those on lessons, say which are held, and none they deleted", async () => {
    await open(ALL);
    const { token, id } = await learner("Asha");
    await rows(`
      INSERT INTO prep_lessons (org_id, id, slug, title, body, published) VALUES ('${org}', 'l-1', 'queues', 'Queues', 'Text', true);
      INSERT INTO practice_comments (org_id, id, problem_id, lesson_id, learner_id, author_name, body, held_at, deleted_at, created_at) VALUES
        ('${org}', 'm-1', NULL, 'l-1', '${id}', 'Learner', 'On a lesson', NULL, NULL, '2026-12-01'), ('${org}', 'm-2', 'p-1', NULL, '${id}', 'Learner', 'Held', now(), NULL, '2026-12-02'),
        ('${org}', 'm-3', 'p-1', NULL, '${id}', 'Learner', 'Gone', NULL, now(), '2026-12-03');`);
    const { posts, counts } = await ok("GET", token, `${S}/space/posts`);
    expect(counts.comment).toBe(2);
    expect(posts).toMatchObject([
      { id: "m-2", status: "held", problem: "two-sum", lesson: null },
      { id: "m-1", status: "published", title: "Queues", problem: null, lesson: "queues" },
    ]);
  });
});
