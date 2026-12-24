import type Anthropic from "@anthropic-ai/sdk";
import type { PGlite } from "@electric-sql/pglite";
import type { FastifyInstance } from "fastify";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { DEFAULT_LEARN_CONFIG, HELP_LIMITS, HELP_SLUG, type LearnConfig, type LearnFeatureId, type LearnScreenId, type OrgId } from "@parikshaa/core";
import { pgliteExecutor } from "@parikshaa/store";
import { STARTER_ARTICLES, STARTER_CATEGORIES } from "./learn-help-starter.js";
import { addOrganisation, addStaff, bearer, enrolTotp, freshDatabase, signIn, wire } from "./testing/harness.js";

/** Reports and their queue, the help centre, the status notice (TP5): the switches, the desk's permission, the flows. */

const S = "/practice/nit-practice";
const ADMIN = "/practice-admin";
let db: PGlite;
let app: FastifyInstance;
let owner: string;
let desk: string;
let author: string;
let version = 0;

type Method = "GET" | "POST" | "PUT" | "PATCH" | "DELETE";
const call = (method: Method, token: string | null, url: string, payload?: object) => app.inject({ method, url, headers: token === null ? {} : bearer(token), ...(payload === undefined ? {} : { payload }) });
async function ok(...args: Parameters<typeof call>) {
  const res = await call(...args);
  expect(res.statusCode, res.payload).toBeLessThan(300);
  return res.payload === "" ? null : res.json();
}
async function turnOn(screens: readonly LearnScreenId[], features: readonly LearnFeatureId[] = []) {
  const config: LearnConfig = {
    ...DEFAULT_LEARN_CONFIG,
    screens: DEFAULT_LEARN_CONFIG.screens.map((s) => (screens.includes(s.id) ? { ...s, state: "on" } : s)),
    features: { ...DEFAULT_LEARN_CONFIG.features, ...Object.fromEntries(features.map((f) => [f, true])) },
  };
  version = (await ok("PUT", owner, `${ADMIN}/learn-config`, { config, version })).version;
}
const signUp = async (name: string) => (await ok("POST", null, `${S}/signup`, { name, email: `${name.toLowerCase()}@example.com`, password: "a long enough password" })).token as string;
const report = (key: string, change: object = {}) => ({ key: `form-${key}-0000`, kind: "other", topic: "other", body: `The page is blank (${key})`, device: false, ...change });

beforeEach(async () => {
  db = await freshDatabase();
  const wired = await wire(pgliteExecutor(db), { client: {} as unknown as Anthropic });
  app = wired.app;
  const org: OrgId = await addOrganisation(wired.identity, "org-a", "NIT");
  await addStaff(wired.identity, org, "owner@nit.test", "owner");
  await addStaff(wired.identity, org, "desk@nit.test", "support");
  await addStaff(wired.identity, org, "author@nit.test", "author");
  await db.exec(`SET ROLE parikshaa_app`);
  owner = await signIn(app, "owner@nit.test");
  desk = await signIn(app, "desk@nit.test");
  author = await signIn(app, "author@nit.test");
  for (const token of [owner, desk, author]) await enrolTotp(app, token);
  version = 0;
  await ok("PUT", owner, `${ADMIN}/site`, { slug: "nit-practice", title: "NIT", welcome: "", open: true });
}, 120_000);
afterEach(async () => {
  await app.close();
  await db.close();
});

describe("who may", () => {
  it("nothing while a switch is off; the desk's routes are the support role's and the owner's alone", async () => {
    const token = await signUp("Asha");
    for (const [method, path, body] of [
      ["POST", "/reports", report("a")],
      ["GET", "/reports"],
      ["GET", "/help"],
      ["GET", "/help/time-limit"],
      ["GET", "/outages"],
    ] as const) {
      const res = await call(method, token, `${S}${path}`, body);
      expect([res.statusCode, res.json().error], path).toEqual([403, "off"]);
    }
    for (const [method, path] of [
      ["GET", "/reports"],
      ["GET", "/help"],
      ["GET", "/outages"],
      ["POST", "/help/starter"],
    ] as const) {
      expect((await call(method, null, `${ADMIN}${path}`)).statusCode, path).toBe(401);
      expect((await call(method, author, `${ADMIN}${path}`)).statusCode, path).toBe(403);
      await ok(method, desk, `${ADMIN}${path}`);
      await ok(method, owner, `${ADMIN}${path}`);
    }
  });
});

describe("a report", () => {
  it("goes from a lesson to the desk and back, once per form", async () => {
    await turnOn(["reports"], ["reportProblem"]);
    const lesson = await ok("POST", owner, `${ADMIN}/lessons`, { title: "Queues", body: "First in, first out.", estMinutes: 5, published: true });
    const token = await signUp("Asha");
    const other = await signUp("Bina");
    const body = report("a", { kind: "lesson", slug: lesson.slug, topic: "content", body: "  The second example is wrong  ", device: true });
    const [one, two] = await Promise.all([ok("POST", token, `${S}/reports`, body), ok("POST", token, `${S}/reports`, body)]);
    expect(one.id).toBe(two.id);
    expect((await call("POST", token, `${S}/reports`, report("b", { kind: "lesson", slug: "nowhere" }))).statusCode).toBe(404);
    expect((await call("POST", token, `${S}/reports`, report("c", { body: "   bad    " }))).statusCode).toBe(422);
    expect((await call("POST", null, `${S}/reports`, body)).statusCode).toBe(401);

    const queue = await ok("GET", desk, `${ADMIN}/reports?q=second%20asha`);
    expect(queue).toMatchObject({ counts: { open: 1 }, next: null, reports: [{ id: one.id, ref: { slug: lesson.slug, title: "Queues" }, body: "The second example is wrong", waiting: true, learner: { name: "Asha" }, device: "Unknown device" }] });
    await ok("POST", desk, `${ADMIN}/reports/${one.id}/messages`, { body: "Check with the author", internal: true });
    const answered = await ok("POST", desk, `${ADMIN}/reports/${one.id}/messages`, { body: "Thank you, we are fixing it", internal: false });
    expect(answered.report).toMatchObject({ status: "in_progress", assigned: { name: expect.any(String) } });

    expect((await ok("GET", token, `${S}/reports`)).reports).toMatchObject([{ unread: true, status: "in_progress" }]);
    const mine = await call("GET", token, `${S}/reports/${one.id}`);
    expect(mine.json().messages.map((m: { body: string }) => m.body)).toEqual(["Thank you, we are fixing it"]);
    expect(mine.payload).not.toMatch(/Check with the author|desk@nit|assigned|staff_?name/i);
    await ok("POST", token, `${S}/reports/${one.id}/seen`);
    expect((await ok("GET", token, `${S}/reports`)).reports[0].unread).toBe(false);
    for (const path of [`/reports/${one.id}`]) expect((await call("GET", other, `${S}${path}`)).statusCode).toBe(404);
    expect((await call("POST", other, `${S}/reports/${one.id}/messages`, { body: "hello there" })).statusCode).toBe(404);

    const at = answered.report.version;
    await ok("PATCH", desk, `${ADMIN}/reports/${one.id}`, { version: at, status: "fixed" });
    expect((await call("PATCH", desk, `${ADMIN}/reports/${one.id}`, { version: at, status: "closed" })).json().error).toBe("stale");
    expect((await ok("GET", desk, `${ADMIN}/reports?status=done`)).reports).toHaveLength(1);
    // The learner writes again: it is open again.
    expect((await ok("POST", token, `${S}/reports/${one.id}/messages`, { body: "It is still wrong" })).report.status).toBe("open");
    expect((await ok("GET", desk, `${ADMIN}/reports?mine=true`)).reports).toHaveLength(1);

    const log = JSON.stringify((await ok("GET", owner, "/audit?limit=50")).entries ?? (await ok("GET", owner, "/audit?limit=50")));
    expect(log).toContain("learn.report_replied");
    expect(log).not.toMatch(/fixing it|Check with/);
  });

  it("is limited: five at once, and a retry of the same form costs nothing", async () => {
    await turnOn(["reports"], ["reportProblem"]);
    const token = await signUp("Asha");
    for (let i = 0; i < 4; i++) await ok("POST", token, `${S}/reports`, report("same"));
    for (let i = 0; i < 4; i++) await ok("POST", token, `${S}/reports`, report(`n${i}`));
    const late = await call("POST", token, `${S}/reports`, report("late"));
    expect(late.statusCode).toBe(429);
    expect(late.headers["retry-after"]).toBeDefined();
    // The queue pages by the last one seen.
    expect((await ok("GET", desk, `${ADMIN}/reports?after=${encodeURIComponent("nonsense")}`)).reports).toHaveLength(5);
    // A time Date reads and Postgres does not is no cursor of ours either.
    for (const after of ["1~x", "2026-02-30T00:00:00.000Z~x"]) expect((await ok("GET", desk, `${ADMIN}/reports?after=${encodeURIComponent(after)}`)).reports, after).toHaveLength(5);
  });

  it("refuses what the database cannot hold, from the learner and from the desk", async () => {
    await turnOn(["reports", "help"], ["reportProblem"]);
    const token = await signUp("Asha");
    const { id } = await ok("POST", token, `${S}/reports`, report("a"));
    for (const [method, who, path, body] of [
      ["POST", token, `${S}/reports`, report("b", { body: "a nul \u0000 here, ten" })],
      ["POST", token, `${S}/reports/${id}/messages`, { body: "a \u0000 b" }],
      ["GET", token, `${S}/help/a%00b`, undefined],
      ["GET", desk, `${ADMIN}/reports?q=a%00b`, undefined],
      ["POST", desk, `${ADMIN}/reports/${id}/messages`, { body: "a \u0000 b", internal: false }],
      ["POST", desk, `${ADMIN}/outages`, { level: "slow", title: "Slow \u0000", body: "", fixed: false, version: 0 }],
    ] as const) expect((await call(method, who, path, body)).statusCode, path).toBe(400);
  });
});

describe("help", () => {
  it("the starter pages are whole, in English alone, and fit their limits", () => {
    const topics = new Set(STARTER_CATEGORIES.map((c) => c.slug));
    for (const a of STARTER_ARTICLES) {
      expect(a.slug).toMatch(HELP_SLUG);
      expect(topics.has(a.category), a.slug).toBe(true);
      expect(a.title.en.length > 0 && a.title.en.length <= HELP_LIMITS.title, a.slug).toBe(true);
      expect(a.body.en.length, a.slug).toBeGreaterThan(50);
      expect([a.title.hg, a.body.hg], a.slug).toEqual(["", ""]);
    }
    expect(new Set(STARTER_ARTICLES.map((a) => a.slug)).size).toBe(STARTER_ARTICLES.length);
  });

  it("is written by the desk, published page by page, read in either language and searched", async () => {
    await turnOn(["help"]);
    expect(await ok("GET", null, `${S}/help`)).toEqual({ categories: [], articles: [] });
    expect(await ok("POST", desk, `${ADMIN}/help/starter`)).toEqual({ added: STARTER_ARTICLES.length });
    expect(await ok("POST", desk, `${ADMIN}/help/starter`)).toEqual({ added: 0 });
    // Drafts: nothing for a learner yet.
    expect(await ok("GET", null, `${S}/help`)).toEqual({ categories: [], articles: [] });
    const { articles, categories } = await ok("GET", desk, `${ADMIN}/help`);
    const brief = articles.find((a: { slug: string }) => a.slug === "what-the-verdicts-mean");
    const { id, version: at, updatedAt: _, updatedBy: __, ...english } = await ok("GET", desk, `${ADMIN}/help/articles/${brief.id}`);
    // The API still keeps and serves a second language where there is one; Learn's pages ask for English alone.
    const page = { ...english, title: { ...english.title, hg: "Result ka matlab" }, body: { ...english.body, hg: "Har result ka matlab yahan hai." } };
    const saved = await ok("PUT", desk, `${ADMIN}/help/articles/${id}`, { ...page, published: true, version: at });
    expect(saved.version).toBe(at + 1);
    expect((await call("PUT", desk, `${ADMIN}/help/articles/${id}`, { ...page, version: at })).json().error).toBe("stale");
    expect((await call("POST", desk, `${ADMIN}/help/articles`, { ...page, version: 0 })).json().error).toBe("slug_taken");
    expect((await call("POST", desk, `${ADMIN}/help/articles`, { ...page, slug: "Not A Slug", version: 0 })).statusCode).toBe(422);

    const index = await ok("GET", null, `${S}/help?textLang=hi-Latn`);
    expect(index).toEqual({ categories: [{ slug: "running-code", title: "Running code", icon: "code", count: 1 }], articles: [{ slug: page.slug, title: page.title.hg, kind: "guide", category: "running-code" }] });
    expect(await ok("GET", null, `${S}/help/${page.slug}`)).toMatchObject({ title: page.title.en, textLanguage: "en", category: { slug: "running-code" }, more: [] });
    expect(await ok("GET", null, `${S}/help/${page.slug}?textLang=hi-Latn`)).toMatchObject({ body: page.body.hg, textLanguage: "hi-Latn" });
    expect((await ok("GET", null, `${S}/help?q=TLE`)).articles).toHaveLength(1);
    expect((await ok("GET", null, `${S}/help?q=camera`)).articles).toEqual([]);
    expect((await call("GET", null, `${S}/help/code-does-not-run`)).statusCode).toBe(404);

    const running = categories.find((c: { slug: string }) => c.slug === "running-code");
    expect((await call("DELETE", desk, `${ADMIN}/help/categories/${running.id}`)).statusCode).toBe(409);
    const fresh = await ok("POST", desk, `${ADMIN}/help/categories`, { slug: "new-topic", title: { en: "New", hg: "" }, icon: "start", position: 9, version: 0 });
    expect(await ok("PUT", desk, `${ADMIN}/help/categories/${fresh.id}`, { slug: "new-topic", title: { en: "Newer", hg: "" }, icon: "fix", position: 9, version: 1 })).toMatchObject({ title: { en: "Newer" }, version: 2 });
    await ok("DELETE", desk, `${ADMIN}/help/categories/${fresh.id}`);
    await ok("DELETE", desk, `${ADMIN}/help/articles/${id}`);
    expect((await call("GET", null, `${S}/help/${page.slug}`)).statusCode).toBe(404);
  });
});

describe("the status notice", () => {
  it("shows at once, the worst first, then as fixed", async () => {
    await turnOn([], ["outageCard"]);
    expect(await ok("GET", null, `${S}/outages`)).toEqual({ outages: [] });
    const draft = { level: "slow", title: "Running code is slow", body: "Your code waits longer than usual.", fixed: false };
    const slow = await ok("POST", desk, `${ADMIN}/outages`, { ...draft, version: 0 });
    await ok("POST", desk, `${ADMIN}/outages`, { ...draft, level: "down", title: "Contests do not open", version: 0 });
    expect((await ok("GET", null, `${S}/outages`)).outages.map((o: { title: string }) => o.title)).toEqual(["Contests do not open", "Running code is slow"]);
    const fixed = await ok("PUT", desk, `${ADMIN}/outages/${slow.id}`, { ...draft, fixed: true, version: 1 });
    expect(fixed.fixedAt).not.toBeNull();
    const again = await ok("PUT", desk, `${ADMIN}/outages/${slow.id}`, { ...draft, title: "Running code was slow", fixed: true, version: 2 });
    expect(again.fixedAt).toBe(fixed.fixedAt);
    expect((await ok("GET", null, `${S}/outages`)).outages.at(-1)).toMatchObject({ title: "Running code was slow", fixedAt: fixed.fixedAt });
    expect((await call("PUT", desk, `${ADMIN}/outages/${slow.id}`, { ...draft, version: 1 })).json().error).toBe("stale");
    await ok("DELETE", desk, `${ADMIN}/outages/${slow.id}`);
    expect((await call("DELETE", desk, `${ADMIN}/outages/${slow.id}`)).statusCode).toBe(404);
    expect((await ok("GET", null, `${S}/outages`)).outages).toHaveLength(1);
  });
});
