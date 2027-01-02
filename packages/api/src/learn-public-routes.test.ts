import type Anthropic from "@anthropic-ai/sdk";
import type { PGlite } from "@electric-sql/pglite";
import type { FastifyInstance } from "fastify";
import { afterAll, beforeAll, beforeEach, describe, expect, it, vi } from "vitest";
import { DEFAULT_LEARN_CONFIG, HALL_CONSENT, unfilled, type LearnConfig, type LearnFeatureId, type LearnScreenId, type OrgId, type PublicPage } from "@parikshaa/core";
import { pgliteExecutor, PracticeStore, readLearnerData } from "@parikshaa/store";
import type { LearnLanes } from "./learn-lanes.js";
import { LearnPublic } from "./learn-public.js";
import { DEFAULT_PAGES } from "./learn-public-defaults.js";
import { landsHere } from "./learn-public-routes.js";
import { PUBLIC_LIMIT, SCREEN_LIMIT } from "./learn-public-routes.js";
import { PUBLIC_CSS } from "./public-style.js";
import { addOrganisation, addStaff, bearer, enrolTotp, freshDatabase, signIn, wire } from "./testing/harness.js";

/**
 * TP8's routes (migration 0109): everything off until a switch is on; the pages' drafts, publishing and HTML; the
 * blog; the hall of fame, only ever with a learner's recorded yes; an invite code's fraud limits and rewards that
 * count once. Runs as `parikshaa_app`, so row-level security is live. One database for the file; the steps build on
 * each other within a test only.
 */

let clock = Date.parse("2026-12-10T06:00:00Z");
const PASSWORD = "a long enough password";
const SITE = "nit-practice";
const S = `/practice/${SITE}`;

let db: PGlite;
let app: FastifyInstance;
let lanes: LearnLanes;
let org: OrgId;
let owner: string;
let editor: string;
let other: string;
let configVersion = 0;

type Method = "GET" | "POST" | "PUT" | "DELETE";
const call = (method: Method, token: string | null, url: string, payload?: object, headers: Record<string, string> = {}) =>
  app.inject({ method, url, headers: { ...(token === null ? {} : bearer(token)), ...headers }, ...(payload === undefined ? {} : { payload }) });
async function ok(method: Method, token: string | null, url: string, payload?: object) {
  const res = await call(method, token, url, payload);
  expect(res.statusCode, res.payload).toBeLessThan(300);
  return res.payload === "" ? null : res.json();
}
async function refused(method: Method, token: string | null, url: string, payload?: object): Promise<[number, string]> {
  const res = await call(method, token, url, payload);
  return [res.statusCode, res.json().error as string];
}
const turnOn = async (screens: readonly LearnScreenId[], features: readonly LearnFeatureId[] = [], off: readonly LearnScreenId[] = []) => {
  const config: LearnConfig = {
    ...DEFAULT_LEARN_CONFIG,
    socialProofFloor: 2,
    screens: DEFAULT_LEARN_CONFIG.screens.map((s) => (off.includes(s.id) ? { ...s, state: "off" } : screens.includes(s.id) ? { ...s, state: "on" } : s)),
    features: { ...DEFAULT_LEARN_CONFIG.features, ...Object.fromEntries(features.map((f) => [f, true])) } as LearnConfig["features"],
  };
  await ok("PUT", owner, "/practice-admin/learn-config", { config, version: configVersion++ });
  clock += 31_000;
};
const scoped = <T>(q: string, params: unknown[] = []) =>
  pgliteExecutor(db).transaction((tx) => tx.query<T>(q, params), { "parikshaa.org_id": org, "parikshaa.actor": "staff", "parikshaa.attempt_id": "", "parikshaa.learner_id": "" });

let people = 0;
async function learner(name: string, email = `p${++people}@example.com`): Promise<{ token: string; id: string }> {
  const token = (await ok("POST", null, `${S}/signup`, { name, email, password: PASSWORD })).token as string;
  const id = (await new PracticeStore(pgliteExecutor(db)).learnerByEmail(org, email))!.id;
  await scoped(`UPDATE learners SET email_verified_at = $2, created_at = $2 WHERE org_id = $1 AND id = $3`, [org, new Date(clock), id]);
  return { token, id };
}

beforeAll(async () => {
  process.env["ROOT_SITE"] = SITE;
  db = await freshDatabase();
  const wired = await wire(pgliteExecutor(db), { client: {} as unknown as Anthropic, now: () => clock });
  delete process.env["ROOT_SITE"];
  ({ app, learnLanes: lanes } = wired);
  org = await addOrganisation(wired.identity, "org-a", "NIT");
  await addStaff(wired.identity, org, "owner@nit.test", "owner");
  await addStaff(wired.identity, org, "editor@nit.test", "content_editor");
  await addStaff(wired.identity, org, "reviewer@nit.test", "content_reviewer");
  const orgB = await addOrganisation(wired.identity, "org-b", "Other");
  await addStaff(wired.identity, orgB, "owner@other.test", "owner");
  await db.exec(`SET ROLE parikshaa_app`);
  owner = await signIn(app, "owner@nit.test");
  await enrolTotp(app, owner, clock);
  editor = await signIn(app, "editor@nit.test");
  other = await signIn(app, "owner@other.test");
  await enrolTotp(app, other, clock);
  await ok("PUT", owner, "/practice-admin/site", { slug: SITE, title: "NIT Practice", welcome: "", open: true });
  await ok("PUT", other, "/practice-admin/site", { slug: "other", title: "Other", welcome: "", open: true });
}, 60_000);
afterAll(async () => {
  await app.close();
  await db.close();
});
// The limiter and the short caches run on the real clock or this one: a step forward clears the pages.
beforeEach(() => {
  clock += 31_000;
});

const html = (url: string) => call("GET", null, url, undefined, { accept: "text/html" });
const landing = (patch: Partial<PublicPage> = {}): PublicPage => ({ ...DEFAULT_PAGES.landing, ...patch });

describe("while everything is off", () => {
  it("refuses each screen, sends /site/<site> to the practice site, and leaves the root to the exam app", async () => {
    for (const path of ["blog", "blog/x", "pricing", "hall-of-fame", "referral"]) expect(await refused("GET", null, `${S}/${path}`), path).toEqual([403, "off"]);
    for (const path of ["/blog", "/pricing", "/hall-of-fame", "/terms", "/privacy-policy", "/refund-policy", `/site/${SITE}/blog`, `/site/${SITE}/terms`]) {
      const res = await html(path);
      expect(res.statusCode, path).toBe(404);
      expect(res.payload).toContain("There is no page here");
    }
    expect(await ok("GET", null, `${S}/legal`)).toEqual({ links: [] });
    const site = await html(`/site/${SITE}`);
    expect([site.statusCode, site.headers["location"]]).toEqual([302, `/practice/${SITE}`]);
    expect((await html("/site-root")).statusCode).toBe(404);
    expect((await html("/")).payload).not.toContain("<h1");
  });

  it("asks for a role: an editor drafts and cannot publish; no one else's learner or visitor reads a draft", async () => {
    expect(await refused("GET", null, "/practice-admin/public/pages")).toEqual([401, expect.any(String)]);
    const saved = await ok("PUT", editor, "/practice-admin/public/pages/pricing", { draft: DEFAULT_PAGES.pricing, version: 0 });
    expect(saved).toMatchObject({ version: 1, live: null });
    expect((await call("POST", editor, "/practice-admin/public/pages/pricing/live", { live: true, version: 1 })).statusCode).toBe(403);
    expect((await call("GET", editor, "/practice-admin/referral")).statusCode).toBe(403);
    // What changes every invite code's discount takes the right the coupons take.
    const reviewer = await signIn(app, "reviewer@nit.test");
    await enrolTotp(app, reviewer, clock);
    for (const live of [true, false]) expect(await refused("POST", reviewer, "/practice-admin/public/pages/referral/live", { live, version: 0 })).toEqual([403, "forbidden"]);
    // Another organisation sees its own, which it never saved.
    expect(await ok("GET", other, "/practice-admin/public/pages/pricing")).toMatchObject({ version: 0 });
    expect((await ok("GET", other, "/practice-admin/public/pages")).pages).toEqual([]);
  });
});

describe("the landing page", () => {
  it("is a draft, then published, then at the address itself, in English alone, and gone when taken down", async () => {
    await turnOn(["blog"], ["landing"]);
    // On, but nothing is published: the root is still the exam app's.
    expect((await html("/site-root")).statusCode).toBe(404);
    expect(await refused("PUT", owner, "/practice-admin/public/pages/landing", { draft: { sections: [{ id: "hero", on: true }] }, version: 0 })).toEqual([422, "invalid"]);
    const words = landing({ seo: { title: { en: 'Learn </title><script>alert("x")</script>' }, description: { en: "Words" } } });
    await ok("PUT", owner, "/practice-admin/public/pages/landing", { draft: words, version: 0 });
    expect(await refused("PUT", owner, "/practice-admin/public/pages/landing", { draft: words, version: 0 })).toEqual([409, "stale"]);
    expect((await html("/site-root")).statusCode).toBe(404);
    expect(await refused("POST", owner, "/practice-admin/public/pages/landing/live", { live: true, version: 9 })).toEqual([409, "stale"]);
    expect((await ok("POST", owner, "/practice-admin/public/pages/landing/live", { live: true, version: 1 })).liveVersion).toBe(1);

    const page = await html("/");
    expect(page.statusCode).toBe(200);
    expect(page.headers["content-type"]).toBe("text/html; charset=utf-8");
    expect(page.headers["cache-control"]).toBe("public, max-age=0, s-maxage=60");
    expect(page.payload).toContain('<span class="ln1">Log kya kahenge?</span>');
    expect(page.payload.match(/<h1/g)).toHaveLength(1);
    expect(page.payload).not.toContain('<script>alert("x")');
    expect(page.payload).toContain('<link rel="canonical" href="https://exam.test/">');
    expect(page.payload).not.toMatch(/hreflang|lang=hg|Hinglish/);
    expect(page.payload).toContain('"@type":"FAQPage"');
    expect(page.payload).toContain('<a href="/exam">I have an exam code</a>');
    expect(page.payload).toContain('<script src="/exam-return.js"></script>');
    // Sections that have nothing real to show are not there: no numbers below the floor, no company claims.
    for (const id of ["numbers", "plan", "courses", "rounds", "subjects", "contest", "stages", "proof", "companies", "compare", "stories"]) expect(page.payload).not.toContain(`<section id="${id}"`);
    expect((await call("GET", null, "/", undefined, { "if-none-match": page.headers["etag"] as string })).statusCode).toBe(304);
    // Hinglish has no address of its own: on a page the query changes nothing, and at the root it is not the page's.
    expect((await html(`/site/${SITE}?lang=hg`)).payload).toBe((await html(`/site/${SITE}`)).payload);
    expect((await html("/?lang=hg")).payload).not.toContain("Log kya kahenge");
    // A link to an exam is the exam app's, whatever is on.
    expect((await html("/?invite=a.b.c")).payload).not.toContain("Log kya kahenge");
    expect(["/", "/?utm_source=x"].map(landsHere)).toEqual([true, true]);
    expect(["/?invite=1", "/?demo", "/?lang=hg"].map(landsHere)).toEqual([false, false, false]);
    // The same page from Vercel's root; and the other site cannot take the address.
    const root = await html("/site-root");
    expect(root.statusCode).toBe(200);
    // Vercel's root asks for it: an old copy for a day while a new one is made, so no visit waits for this server.
    expect(root.headers["cache-control"]).toBe("public, max-age=0, s-maxage=60, stale-while-revalidate=86400");
    expect((await html("/robots.txt")).payload).toContain("Sitemap: https://exam.test/sitemap.xml");

    // Staff's own words are theirs to judge while Courses is off.
    await turnOn([], ["landing"], ["courses"]);
    expect((await html("/site-root")).statusCode).toBe(200);
    await ok("POST", owner, "/practice-admin/public/pages/landing/live", { live: false, version: 1 });
    expect((await html("/site-root")).statusCode).toBe(404);
  });

  it("is down in its starter words while Courses is off, in the sitemap too, and back with them", async () => {
    await turnOn([], ["landing"]);
    const { version } = await ok("PUT", owner, "/practice-admin/public/pages/landing", { draft: landing(), version: 1 });
    await ok("POST", owner, "/practice-admin/public/pages/landing/live", { live: true, version });
    const seen = async () => [(await html("/site-root")).statusCode, (await html("/sitemap.xml")).payload.includes("<loc>https://exam.test/</loc>")];
    expect(await seen()).toEqual([200, true]);
    await turnOn([], ["landing"], ["courses"]);
    expect(await seen()).toEqual([404, false]);
    await turnOn([], ["landing"]);
    expect(await seen()).toEqual([200, true]);
    await ok("POST", owner, "/practice-admin/public/pages/landing/live", { live: false, version });
    await turnOn(["blog"], ["landing"]);
  });

  it("names each kind of problem, the projects and the labs the site has, counted from it, each while its screen is on", async () => {
    await scoped(`INSERT INTO practice_problems (org_id, id, slug, title, question, difficulty, tags, published) VALUES
      ($1, 'hp-1', 'lld-tank', 'Water <tank>', '{"kind": "code"}', 'easy', '{}', true), ($1, 'hp-2', 'lld-train', 'Train seats', '{"kind": "code"}', 'hard', '{}', true),
      ($1, 'hp-3', 'daily-bills', 'Daily bills', '{"kind": "code"}', 'easy', '{}', true)`, [org]);
    await scoped(`INSERT INTO prep_tracks (org_id, id, slug, title, published) VALUES ($1, 'ht-1', 'lld-d0', 'x', true), ($1, 'ht-2', 'lld-d3', 'x', true), ($1, 'ht-3', 'sql', 'SQL', true)`, [org]);
    await scoped(`INSERT INTO prep_modules (org_id, id, track_id, title, position) VALUES ($1, 'hm-1', 'ht-1', 'One', 0), ($1, 'hm-2', 'ht-2', 'Two', 0), ($1, 'hm-3', 'ht-3', 'First SELECT', 0)`, [org]);
    await scoped(`INSERT INTO prep_items (org_id, id, module_id, position, problem_id) VALUES ($1, 'hi-1', 'hm-1', 0, 'hp-1'), ($1, 'hi-2', 'hm-2', 0, 'hp-2'), ($1, 'hi-3', 'hm-3', 0, 'hp-3')`, [org]);
    await scoped(`INSERT INTO learn_projects (org_id, id, version, position, title, summary, kind, difficulty, minutes, languages, published) VALUES
      ($1, 'prj-seat-hold', 1, 1, 'Seat Hold', 'Hold a seat.', 'build', 'medium', 45, '{python}', true), ($1, 'prj-till', 1, 2, 'Till', 'Mend it.', 'fix', 'easy', 60, '{python}', true)`, [org]);
    await scoped(`INSERT INTO learn_labs (org_id, id, version, position, title, summary, subject, level, minutes, activities, published) VALUES ($1, 'lab-mandi-prices', 1, 1, 'Mandi prices', 'x', 'pandas', 'L1', 40, '{a}', true)`, [org]);
    const screens = ["lld", "hld", "sql", "build", "labs", "ai-track", "battles", "interview"] as const;
    await turnOn(screens, ["landing", "projects"]);
    const { version: was } = await ok("GET", owner, "/practice-admin/public/pages/landing");
    const { version } = await ok("PUT", owner, "/practice-admin/public/pages/landing", { draft: landing(), version: was });
    await ok("POST", owner, "/practice-admin/public/pages/landing/live", { live: true, version });
    const section = (page: string, id: string) => page.split(`<section id="${id}"`)[1]?.split("</section>")[0] ?? "";
    const page = (await html("/site-root")).payload;
    // System design is on and has no problem here: it is not named.
    expect([...section(page, "tracks").matchAll(/id="tb-(\w+)"[^>]*><b>([^<]+)<\/b><span>(\d+)</g)].map((m) => m.slice(1))).toEqual([["lld", "Low-level design", "2"], ["sql", "SQL", "1"]]);
    expect(section(page, "tracks")).toContain('aria-label="SOLID, 1 problem"');
    expect(section(page, "tracks")).toContain(`<a href="${S}/problems/lld-tank">Water &lt;tank&gt;</a><span class="lv easy">`);
    expect(section(page, "projects")).toContain(`href="${S}/build/seat-hold"`);
    expect(section(page, "projects")).toContain(`href="${S}/build/till"`);
    expect(section(page, "labs")).toContain(`href="${S}/labs/mandi-prices"`);
    expect(section(page, "numbers")).toContain("<dt>data labs in a notebook</dt><dd>1</dd>");
    for (const id of ["ai", "battles"]) expect(section(page, id), id).not.toBe("");
    expect(page.split("<footer>")[1]).toContain(`<a href="${S}/lld">Low-level design <small>2</small></a>`);

    await turnOn([], ["landing", "projects"], screens);
    const off = (await html("/site-root")).payload;
    for (const id of ["tracks", "projects", "labs", "ai", "battles", "rounds"]) expect(section(off, id), id).toBe("");
    await ok("POST", owner, "/practice-admin/public/pages/landing/live", { live: false, version });
    await turnOn(["blog"], ["landing"]);
  });

  it("leads to no plans, referral or hall of fame of its own accord, though all are on, and to what staff add", async () => {
    await turnOn(["blog", "pricing", "referral", "hall-of-fame"], ["landing"]);
    const put = async (draft: PublicPage) => {
      const { version } = await ok("PUT", owner, "/practice-admin/public/pages/landing", { draft, version: (await ok("GET", owner, "/practice-admin/public/pages/landing")).version });
      await ok("POST", owner, "/practice-admin/public/pages/landing/live", { live: true, version });
      return version as number;
    };
    await put(landing());
    const links = async (path: string) => [...(await html(path)).payload.matchAll(/<a [^>]*href="([^"]*)"/g)].map((m) => m[1]!);
    for (const path of ["/", `/site/${SITE}`]) {
      const all = await links(path);
      expect(all.filter((h) => /pricing|plus|referral|hall-of-fame/.test(h)), path).toEqual([]);
      expect(all).toContain("/blog");
      expect(all).toContain(`/practice/${SITE}/signin`);
      expect(all).toContain(`/practice/${SITE}/courses`);
    }
    // The other pages do, as before.
    expect(await links("/blog")).toEqual(expect.arrayContaining(["/pricing", "/hall-of-fame"]));
    const own = landing({ sections: landing().sections.map((s) => (s.id === "free" ? { ...s, on: true, buttons: [{ label: { en: "See the plans" }, to: "/pricing" }] } : s)) });
    const version = await put(own);
    expect((await html("/")).payload).toContain('<a class="btn main" href="/pricing">See the plans</a>');
    await ok("POST", owner, "/practice-admin/public/pages/landing/live", { live: false, version });
    await turnOn(["blog"], ["landing"]);
  });

  it("serves its typefaces from one address, for good, and nothing else there", async () => {
    const fonts = [...new Set([...PUBLIC_CSS.matchAll(/\/site\/-\/fonts\/[\w.-]+/g)].map((m) => m[0]))];
    expect(fonts).toHaveLength(4);
    for (const path of fonts) {
      const res = await call("GET", null, path);
      expect([res.statusCode, res.headers["content-type"], res.headers["cache-control"]], path).toEqual([200, "font/woff2", "public, max-age=31536000, immutable"]);
      expect(res.rawPayload.subarray(0, 4).toString()).toBe("wOF2");
      expect(Number(res.headers["content-length"])).toBe(res.rawPayload.length);
    }
    expect((await call("GET", null, "/site/-/fonts/instrument-sans.000000000000.woff2")).statusCode).toBe(404);
  });

  it("previews a draft without saving it", async () => {
    const draft = landing({ sections: [{ ...DEFAULT_PAGES.landing.sections[0]!, title: { en: "Only a preview" } }] });
    expect((await ok("POST", editor, "/practice-admin/public/preview", { kind: "landing", draft })).html).toContain("<h1>Only a preview</h1>");
    expect((await ok("GET", editor, "/practice-admin/public/pages/landing")).draft.sections[0].title.en).not.toBe("Only a preview");
  });
});

describe("the blog", () => {
  const post = { slug: "two-pointers", title: { en: "Two pointers", hg: "Do sire" }, summary: { en: "When one loop is enough.", hg: "" }, body: { en: "## Idea\n\nMove **both** ends.\n\n<img src=x onerror=alert(1)>", hg: "" }, tags: ["arrays", "interview"], author: "Team", featured: true, seo: { title: { en: "", hg: "" }, description: { en: "", hg: "" } } };

  it("shows a published post in Learn and as a page, keeps its address, and counts readers through the floor", async () => {
    const made = await ok("POST", editor, "/practice-admin/blog", { draft: post });
    expect(await refused("POST", editor, "/practice-admin/blog", { draft: post })).toEqual([409, "slug_taken"]);
    expect((await ok("GET", null, `${S}/blog`)).posts).toEqual([]);
    expect(await refused("GET", null, `${S}/blog/two-pointers`)).toEqual([404, "not_found"]);
    await ok("POST", owner, `/practice-admin/blog/${made.id}/live`, { live: true, version: 1 });

    const list = await ok("GET", null, `${S}/blog?q=pointers%20arrays`);
    expect(list).toMatchObject({ total: 1, tags: ["arrays", "interview"], posts: [{ slug: "two-pointers", featured: true, minutes: 1, views: null }] });
    expect(JSON.stringify(list.posts)).not.toContain("onerror");
    expect((await ok("GET", null, `${S}/blog?tag=graphs`)).total).toBe(0);
    // Hinglish sent by an older console is not kept, found or served.
    expect((await ok("GET", null, `${S}/blog?q=sire`)).total).toBe(0);
    expect(JSON.stringify(list)).not.toContain("hg");
    expect((await ok("GET", null, `${S}/blog/two-pointers`)).body.en).toContain("## Idea");
    // Once per reader in six hours; two readers reach this site's floor of two.
    await ok("GET", null, `${S}/blog/two-pointers`);
    expect((await ok("GET", owner, "/practice-admin/blog")).posts[0].views).toBe(1);
    clock += 7 * 3_600_000;
    await ok("GET", null, `${S}/blog/two-pointers`);
    expect((await ok("GET", null, `${S}/blog`)).posts[0].views).toBe(2);

    const page = await html("/blog/two-pointers");
    expect(page.payload).toContain("<strong>both</strong>");
    expect(page.payload).toContain("&lt;img src=x onerror=alert(1)&gt;");
    expect(page.payload).toContain('"@type":"BlogPosting"');
    expect(page.payload).toContain('<meta property="og:type" content="article">');
    expect(page.payload).toContain('<link rel="canonical" href="https://exam.test/blog/two-pointers">');
    expect((await html("/blog?q=%22%3E%3Cscript%3E")).payload).not.toContain('"><script>');
    expect((await html("/sitemap.xml")).payload).toContain("<loc>https://exam.test/blog/two-pointers</loc>");
    // Searches look through the kept cards: the database is asked once, and a change is seen at once.
    clock += 31_000;
    const asked = vi.spyOn(lanes.public.store, "livePosts");
    for (const q of ["two", "ends", "arrays"]) await ok("GET", null, `${S}/blog?q=${q}`);
    expect(asked).toHaveBeenCalledTimes(1);
    asked.mockRestore();

    // Another address in a saved draft is not taken once it was published; the draft shows only after publishing.
    const saved = await ok("PUT", editor, `/practice-admin/blog/${made.id}`, { draft: { ...post, slug: "other", title: { en: "Both ends" } }, version: 1 });
    expect(saved).toMatchObject({ slug: "two-pointers", changed: true, live: true });
    expect((await ok("GET", null, `${S}/blog/two-pointers`)).card.title.en).toBe("Two pointers");
    expect(await refused("DELETE", owner, `/practice-admin/blog/${made.id}`)).toEqual([404, "not_found"]);
    await ok("POST", owner, `/practice-admin/blog/${made.id}/live`, { live: false, version: 2 });
    expect((await html("/blog/two-pointers")).statusCode).toBe(404);
    await ok("DELETE", owner, `/practice-admin/blog/${made.id}`);
  });
});

describe("the hall of fame", () => {
  it("shows a story only with its learner's yes and staff's, and takes it down at once", async () => {
    await turnOn(["hall-of-fame"]);
    const asha = await learner("Asha");
    const ravi = await learner("Ravi");
    await ok("POST", asha.token, `${S}/stories`, { company: "Acme", role: "SDE", story: "I solved two problems a day for four months and revised them on Sundays.", anonymous: false });
    const story = (await ok("GET", asha.token, `${S}/hall-of-fame`)).mine[0];
    expect(story).toMatchObject({ storyStatus: "pending", status: null });
    const agree = { agreed: true, name: "Asha V", consentVersion: HALL_CONSENT.version };
    // Not before the story itself is published.
    expect(await refused("PUT", asha.token, `${S}/hall-of-fame/${story.storyId}`, agree)).toEqual([404, "not_found"]);
    await scoped(`UPDATE prep_stories SET status = 'published', published_at = now() WHERE org_id = $1`, [org]);
    // Published as a success story, but no yes for the open web: not in the hall, and staff cannot put it there.
    expect((await ok("GET", null, `${S}/hall-of-fame`)).entries).toEqual([]);
    expect(await refused("PUT", owner, `/practice-admin/hall-of-fame/${story.storyId}`, { status: "shown", seen: { shownName: "Asha V", consentAt: new Date(clock).toISOString() } })).toEqual([404, "not_found"]);
    expect(await refused("PUT", ravi.token, `${S}/hall-of-fame/${story.storyId}`, agree)).toEqual([404, "not_found"]);
    expect(await refused("PUT", asha.token, `${S}/hall-of-fame/${story.storyId}`, { ...agree, consentVersion: 99 })).toEqual([422, "invalid"]);
    await ok("PUT", asha.token, `${S}/hall-of-fame/${story.storyId}`, agree);
    expect((await ok("GET", null, `${S}/hall-of-fame`)).entries).toEqual([]);
    expect((await ok("GET", owner, "/practice-admin/hall-of-fame")).entries).toMatchObject([{ status: "waiting", shownName: "Asha V", consentVersion: 1, consentAt: new Date(clock).toISOString() }]);
    const read = async () => {
      const [entry] = (await ok("GET", owner, "/practice-admin/hall-of-fame")).entries;
      return { shownName: entry.shownName, consentAt: entry.consentAt };
    };
    await ok("PUT", owner, `/practice-admin/hall-of-fame/${story.storyId}`, { status: "shown", seen: await read() });
    const seen = await ok("GET", null, `${S}/hall-of-fame`);
    expect(seen.entries).toEqual([{ id: story.storyId, name: "Asha V", company: "Acme", role: "SDE", story: expect.any(String) }]);
    expect(seen.mine).toEqual([]);
    expect((await html("/hall-of-fame")).payload).toContain("Asha V, SDE");
    // The same yes again changes nothing; another name waits for staff again.
    await ok("PUT", asha.token, `${S}/hall-of-fame/${story.storyId}`, agree);
    expect((await ok("GET", null, `${S}/hall-of-fame`)).entries).toHaveLength(1);
    await ok("PUT", asha.token, `${S}/hall-of-fame/${story.storyId}`, { ...agree, name: "A V" });
    expect((await ok("GET", null, `${S}/hall-of-fame`)).entries).toEqual([]);
    // Between staff's reading and their click the learner takes it back and comes in by a name nobody read.
    const before = await read();
    await ok("DELETE", asha.token, `${S}/hall-of-fame/${story.storyId}`);
    await ok("PUT", asha.token, `${S}/hall-of-fame/${story.storyId}`, { ...agree, name: "Call 98xxxxxx for jobs" });
    expect(await refused("PUT", owner, `/practice-admin/hall-of-fame/${story.storyId}`, { status: "shown", seen: before })).toEqual([409, "stale"]);
    expect((await ok("GET", null, `${S}/hall-of-fame`)).entries).toEqual([]);
    await ok("PUT", owner, `/practice-admin/hall-of-fame/${story.storyId}`, { status: "shown", seen: await read() });
    await turnOn([]);
    // Taking it back works while the screen is off, too.
    await ok("DELETE", asha.token, `${S}/hall-of-fame/${story.storyId}`);
    await turnOn(["hall-of-fame"]);
    expect((await ok("GET", null, `${S}/hall-of-fame`)).entries).toEqual([]);
    expect((await html("/hall-of-fame")).payload).not.toContain("Asha V");
  });
});

describe("pricing", () => {
  const callback = (on: boolean): PublicPage => ({ ...DEFAULT_PAGES.pricing, sections: DEFAULT_PAGES.pricing.sections.map((s) => ({ ...s, on: s.id === "callback" ? on : s.on })) });
  const ask = { name: " Asha  V ", phone: "98765 43210", question: "Which plan?" };

  it("takes a number to ring only while staff offer it, for its learner and staff who may see it, and lets go of it", async () => {
    await turnOn(["pricing"]);
    const asha = await learner("Asha");
    expect(await refused("PUT", asha.token, `${S}/pricing/callback`, ask)).toEqual([404, "not_found"]);
    await ok("PUT", owner, "/practice-admin/public/pages/pricing", { draft: callback(true), version: (await ok("GET", owner, "/practice-admin/public/pages/pricing")).version });
    await ok("POST", owner, "/practice-admin/public/pages/pricing/live", { live: true, version: (await ok("GET", owner, "/practice-admin/public/pages/pricing")).version });
    expect(await refused("PUT", null, `${S}/pricing/callback`, ask)).toEqual([401, "sign_in_required"]);
    expect(await refused("PUT", asha.token, `${S}/pricing/callback`, { ...ask, phone: "12345 67890" })).toEqual([422, "invalid"]);
    await ok("PUT", asha.token, `${S}/pricing/callback`, ask);
    await ok("PUT", asha.token, `${S}/pricing/callback`, ask);
    // While no plan is on sale, of staff's words only the callback is sent.
    expect((await ok("GET", null, `${S}/pricing`)).page.sections.map((s: { id: string }) => s.id)).toEqual(["callback"]);
    expect((await ok("GET", asha.token, `${S}/pricing`)).callback).toMatchObject({ phone: "+919876543210" });
    expect((await ok("GET", null, `${S}/pricing`)).callback).toBeNull();
    expect((await call("GET", editor, "/practice-admin/callbacks")).statusCode).toBe(403);
    expect((await ok("GET", editor, "/practice-admin/public/pages")).callbacks).toBeNull();
    expect((await ok("GET", owner, "/practice-admin/public/pages")).callbacks).toBe(1);
    expect((await ok("GET", other, "/practice-admin/callbacks")).callbacks).toEqual([]);
    const [one] = (await ok("GET", owner, "/practice-admin/callbacks")).callbacks;
    expect(one).toMatchObject({ name: "Asha V", question: "Which plan?", doneAt: null });
    // Taken back while the screen is off, too.
    await turnOn([]);
    await ok("DELETE", asha.token, `${S}/pricing/callback`);
    expect(await refused("POST", owner, `/practice-admin/callbacks/${one.id}/done`)).toEqual([404, "not_found"]);
    await turnOn(["pricing"]);
    await ok("PUT", asha.token, `${S}/pricing/callback`, ask);
    const [two] = (await ok("GET", owner, "/practice-admin/callbacks")).callbacks;
    await ok("POST", owner, `/practice-admin/callbacks/${two.id}/done`);
    clock += 31 * 86_400_000;
    await lanes.sweep();
    expect((await ok("GET", owner, "/practice-admin/callbacks")).callbacks).toEqual([]);
  });

  it("is in the sitemap once, in English, as every page is", async () => {
    await turnOn(["pricing", "hall-of-fame"]);
    const xml = (await html("/sitemap.xml")).payload;
    expect(xml).toContain("<loc>https://exam.test/pricing</loc>");
    expect(xml).toContain("<loc>https://exam.test/hall-of-fame</loc>");
    expect(xml).not.toMatch(/lang=|hreflang/);
    expect((await html("/pricing")).payload).not.toMatch(/hreflang|lang=hg/);
  });

  it("says that what is open is free while nothing is sold: no tax, no limits, nothing about paying", async () => {
    await turnOn(["pricing"]);
    const page = (await html("/pricing")).payload;
    expect(page).toContain("<h1>Everything open here is free</h1>");
    expect(page.slice(page.indexOf("<body"))).not.toMatch(/GST|upgrade|<table|renew|before you pay/i);
  });

  it("does not say that all is free while Plus is on with no plan listed, and previews staff's words with a note", async () => {
    await turnOn(["pricing"]);
    const preview = (kind: string) => ok("POST", editor, "/practice-admin/public/preview", { kind, draft: DEFAULT_PAGES[kind as "pricing"] });
    const before = await preview("pricing");
    expect(before.html).toContain("<h1>Choose a plan</h1>");
    expect(before.html.slice(before.html.indexOf("<body"))).not.toContain("₹");
    expect(before.note).toContain("No plan is on sale");
    expect((await preview("blog")).note).toBeNull();
    await ok("PUT", owner, "/practice-admin/plus", { plusEnabled: true });
    clock += 60_000;
    const page = (await html("/pricing")).payload;
    expect(page).toContain("<h1>No plan is on sale now</h1>");
    expect(page).not.toContain("Everything open here is free");
    const plan = { title: "Plus, a month", kind: "plus", days: 30, credits: 0, pricePaise: 49_900 };
    const { id } = await ok("POST", owner, "/practice-admin/plus/products", { ...plan, active: true });
    expect(await preview("pricing")).toMatchObject({ html: expect.stringContaining("₹499"), note: null });
    await ok("PUT", owner, `/practice-admin/plus/products/${id}`, { ...plan, active: false });
    await ok("PUT", owner, "/practice-admin/plus", { plusEnabled: false });
    clock += 60_000;
  });

  it("serves nothing of the Hinglish a row from before still holds", async () => {
    // The page's own words are shown once something is on sale.
    await ok("PUT", owner, "/practice-admin/plus", { plusEnabled: true });
    const plan = { title: "Plus, a month", kind: "plus", days: 30, credits: 0, pricePaise: 49_900 };
    const { id } = await ok("POST", owner, "/practice-admin/plus/products", { ...plan, active: true });
    await scoped(`UPDATE learn_public_pages SET live = jsonb_set(live, '{sections,0,title}', '{"en": "Pick a plan", "hg": "Plan badlo"}') WHERE org_id = $1 AND id = 'pricing'`, [org]);
    await turnOn(["pricing"]);
    expect((await html("/pricing?lang=hg")).payload).toContain("Pick a plan");
    expect((await html("/pricing?lang=hg")).payload).not.toContain("Plan badlo");
    expect((await call("GET", null, `${S}/pricing`)).payload).not.toMatch(/Plan badlo|"hg"/);
    expect((await call("GET", owner, "/practice-admin/public/pages/pricing")).payload).not.toContain("Plan badlo");
    await ok("PUT", owner, `/practice-admin/plus/products/${id}`, { ...plan, active: false });
    await ok("PUT", owner, "/practice-admin/plus", { plusEnabled: false });
  });
});

describe("Terms, Privacy and Refunds", () => {
  const filled = (page: PublicPage): PublicPage => JSON.parse(JSON.stringify(page).replaceAll(/\[to fill[^\]]*\]/g, "Something true")) as PublicPage;
  const admin = "/practice-admin/public/pages";

  it("are off, then open only while switched on and published, with links and a place in the sitemap", async () => {
    // Switched on with nothing published: still nothing, and never the draft.
    await turnOn(["blog"], ["termsPage"]);
    expect((await html("/terms")).statusCode).toBe(404);
    expect((await html("/blog")).payload).not.toContain(">Terms</a>");
    expect((await html("/sitemap.xml")).payload).not.toContain("/terms");

    const draft = await ok("GET", editor, `${admin}/terms`);
    expect(draft).toMatchObject({ version: 0, live: null });
    // The server refuses what is not filled in, and names each place; one left in a section that is off counts too.
    await ok("PUT", editor, `${admin}/terms`, { draft: draft.draft, version: 0 });
    const no = await call("POST", owner, `${admin}/terms/live`, { live: true, version: 1 });
    expect([no.statusCode, no.json().error]).toEqual([422, "invalid"]);
    expect(no.json().message).toContain("hero.body: still has [to fill]");
    const almost = filled(draft.draft as PublicPage);
    const off: PublicPage = { ...almost, sections: almost.sections.map((s) => (s.id === "clauses" ? { ...s, on: false, items: [{ ...s.items[0]!, body: { en: "By [To fill: date]" } }] } : s)) };
    await ok("PUT", editor, `${admin}/terms`, { draft: off, version: 1 });
    expect((await call("POST", owner, `${admin}/terms/live`, { live: true, version: 2 })).json().message).toBe("clauses.items.1.body: still has [to fill]; write it, then publish");
    expect((await ok("GET", owner, `${admin}/terms`)).live).toBeNull();
    expect((await html("/terms")).statusCode).toBe(404);

    await ok("PUT", editor, `${admin}/terms`, { draft: almost, version: 2 });
    expect((await call("POST", editor, `${admin}/terms/live`, { live: true, version: 3 })).statusCode).toBe(403);
    await ok("POST", owner, `${admin}/terms/live`, { live: true, version: 3 });
    const page = await html("/terms");
    expect(page.statusCode).toBe(200);
    expect(page.payload).toContain('<link rel="canonical" href="https://exam.test/terms">');
    expect(page.payload).toContain("Fair use</h2>");
    expect((await html("/blog")).payload).toContain('<a href="/terms">Terms</a>');
    expect((await html("/sitemap.xml")).payload).toContain("<loc>https://exam.test/terms</loc>");
    expect(await ok("GET", null, `${S}/legal`)).toEqual({ links: [{ id: "terms", label: "Terms", href: "/terms" }] });
    // Its own switch alone: the others stay shut, and so does this one without it.
    expect((await html("/privacy-policy")).statusCode).toBe(404);
    await turnOn(["blog"], ["privacyPage"]);
    expect((await html("/terms")).statusCode).toBe(404);
    expect((await html("/blog")).payload).not.toContain(">Terms</a>");
    expect(await ok("GET", null, `${S}/legal`)).toEqual({ links: [] });
    expect((await ok("GET", other, `${admin}/terms`)).version).toBe(0);
  });

  it("keep a [to fill] out of the landing page and a post as well, and may be previewed with one", async () => {
    const at = await ok("GET", owner, `${admin}/landing`);
    const saved = await ok("PUT", owner, `${admin}/landing`, { draft: landing({ seo: { title: { en: "[to fill]" }, description: { en: "" } } }), version: at.version });
    expect(await refused("POST", owner, `${admin}/landing/live`, { live: true, version: saved.version })).toEqual([422, "invalid"]);
    const words = { en: "x" };
    const made = await ok("POST", owner, "/practice-admin/blog", { draft: { slug: "unfinished", title: words, summary: words, body: { en: "Written by [to fill: name]" }, tags: [], author: "Team", featured: false, seo: { title: words, description: words } } });
    expect((await call("POST", owner, `/practice-admin/blog/${made.id}/live`, { live: true, version: 1 })).json().message).toContain("body: still has [to fill]");
    await ok("DELETE", owner, `/practice-admin/blog/${made.id}`);
    expect(unfilled(DEFAULT_PAGES.refund).length).toBeGreaterThan(0);
    expect((await ok("POST", editor, "/practice-admin/public/preview", { kind: "refund", draft: DEFAULT_PAGES.refund })).html).toContain("<h1");
  });
});

describe("the address in the pages", () => {
  it("is the server's own, whatever Host a request names", async () => {
    await turnOn(["blog"]);
    for (const path of ["/blog", "/sitemap.xml", "/robots.txt", `/site/${SITE}/blog`]) {
      const res = await call("GET", null, path, undefined, { host: "evil.test", "x-forwarded-host": "evil.test", accept: "text/html" });
      expect(res.statusCode, path).toBe(200);
      expect(res.payload, path).not.toContain("evil.test");
      expect(res.payload, path).toContain("https://exam.test");
    }
    const page = (await html("/blog")).payload;
    for (const tag of ['<link rel="canonical" href="https://exam.test/blog">', '<meta property="og:url" content="https://exam.test/blog">', '"url":"https://exam.test/blog"']) expect(page).toContain(tag);
  });

  it("is kept out of search engines on a copy of the site: every page, and robots.txt", async () => {
    const copy = new LearnPublic(lanes.public.base, { rootSite: SITE, noindex: true });
    expect(copy.robots()).toBe("User-agent: *\nDisallow: /\n");
    expect((await copy.html(await copy.base.practice.site(SITE), "/blog")).html).toContain('<meta name="robots" content="noindex, nofollow">');
    expect(lanes.public.robots()).toContain("Sitemap: https://exam.test/sitemap.xml");
    // An address set with slashes at its end gives none before a page's own.
    for (const publicUrl of ["https://exam.test/", "https://exam.test///"]) expect(new LearnPublic({ ...lanes.public.base, publicUrl } as never, { rootSite: SITE }).origin).toBe("https://exam.test");
  });
});

describe("referral", () => {
  const paid = async (learnerId: string, orderId: string, code: string | null) => {
    await scoped(
      `INSERT INTO prep_orders (org_id, id, learner_id, product_id, title, days, credits, amount_paise, tax_paise, gateway_order_id, list_paise, coupon_code, status, paid_at)
       SELECT $1, $2, $3, id, title, days, credits, 118000, 18000, $2, 118000, $4, 'paid', $5 FROM prep_products WHERE org_id = $1 LIMIT 1`,
      [org, orderId, learnerId, code, new Date(clock)],
    );
  };

  it("gives one link, holds a friend to the limits, and counts each first plan once", async () => {
    const asha = await learner("Asha", "asha.v@gmail.com");
    await turnOn(["referral"]);
    await scoped(`INSERT INTO prep_settings (org_id, plus_enabled) VALUES ($1, true) ON CONFLICT (org_id) DO UPDATE SET plus_enabled = true`, [org]);
    const product = (await ok("POST", owner, "/practice-admin/plus/products", { title: "Plus, 6 months", kind: "plus", days: 180, credits: 0, pricePaise: 118_000, active: true })).id as string;
    await turnOn(["referral", "pricing"]);
    const sold = (await ok("GET", null, `${S}/pricing`)).page.sections as { id: string; on: boolean }[];
    expect([sold.every((s) => s.on), sold.some((s) => s.id === "plans")]).toEqual([true, true]);
    expect(await ok("GET", null, `${S}/referral`)).toMatchObject({ code: null, link: null, example: { listPaise: 118_000, friendPaysPaise: 106_200, withoutGstPaise: 90_000, rewardPaise: 9_000 } });
    expect(await refused("POST", null, `${S}/referral`)).toEqual([401, "sign_in_required"]);
    // Plus off with its plan still listed: nothing can be bought, so nothing is promised and no link is made.
    await ok("PUT", owner, "/practice-admin/plus", { plusEnabled: false });
    expect((await ok("GET", asha.token, `${S}/referral`)).example).toBeNull();
    expect(await refused("POST", asha.token, `${S}/referral`)).toEqual([404, "not_found"]);
    await ok("PUT", owner, "/practice-admin/plus", { plusEnabled: true });
    const [one, two] = await Promise.all([ok("POST", asha.token, `${S}/referral`), ok("POST", asha.token, `${S}/referral`)]);
    expect(one.code).toMatch(/^INV-[A-Z2-9]{8}$/);
    expect(two.code).toBe(one.code);
    expect(one.link).toBe(`https://exam.test/practice/${SITE}?ref=${one.code}`);

    const quote = (token: string) => call("POST", token, `${S}/plus/quote`, { productId: product, coupon: one.code });
    const friend = await learner("Ravi");
    expect((await quote(friend.token)).json()).toMatchObject({ pricePaise: 106_200, coupon: one.code });
    expect((await quote(asha.token)).json()).toMatchObject({ error: "coupon_invalid", message: expect.stringMatching(/own/) });
    const again = await learner("Asha two", "ashav+2@gmail.com");
    expect((await quote(again.token)).json().message).toMatch(/own/);

    await paid(friend.id, "ord-1", one.code);
    expect((await quote(friend.token)).json().error).toBe("coupon_invalid");
    // Read twice, swept, and by staff at once: one reward, still in its waiting days.
    await Promise.all([ok("GET", asha.token, `${S}/referral`), lanes.sweep(), ok("GET", owner, "/practice-admin/referral")]);
    const seen = await ok("GET", asha.token, `${S}/referral`);
    expect(seen).toMatchObject({ earnedPaise: 10_000, pendingPaise: 10_000, paidPaise: 0 });
    expect(seen.history).toHaveLength(1);
    expect(JSON.stringify(seen)).not.toContain("Ravi");
    const decide = (state: string, order = "ord-1") => call("PUT", owner, `/practice-admin/referral/rewards/${order}`, { state, note: "By bank transfer" });
    expect((await decide("paid")).statusCode).toBe(404);
    // Stopped, or the screen off: the code takes nothing off for anyone.
    const late = await learner("Late");
    await ok("PUT", owner, `/practice-admin/referral/codes/${asha.id}`, { stopped: true });
    expect((await quote(late.token)).json().error).toBe("coupon_invalid");
    await ok("PUT", owner, `/practice-admin/referral/codes/${asha.id}`, { stopped: false });
    expect((await quote(late.token)).statusCode).toBe(200);
    await turnOn([]);
    expect((await quote(late.token)).json().error).toBe("coupon_invalid");
    await turnOn(["referral"]);

    clock += 16 * 86_400_000;
    expect((await ok("GET", asha.token, `${S}/referral`)).history[0].state).toBe("due");
    await lanes.public.decideReward(org, "ord-1", "paid", "By bank transfer", "owner");
    await expect(lanes.public.decideReward(org, "ord-1", "void", "Changed our mind", "owner")).rejects.toThrow("No such open reward");
    expect(await ok("GET", asha.token, `${S}/referral`)).toMatchObject({ earnedPaise: 10_000, pendingPaise: 0, paidPaise: 10_000 });

    // A refund empties a reward that is not paid yet.
    const third = await learner("Meera");
    await paid(third.id, "ord-2", one.code);
    await ok("GET", asha.token, `${S}/referral`);
    await scoped(`UPDATE prep_orders SET status = 'refunded' WHERE org_id = $1 AND id = 'ord-2'`, [org]);
    expect((await ok("GET", asha.token, `${S}/referral`)).history.find((h: { state: string }) => h.state === "void").note).toMatch(/refunded/);
  });

  it("keeps a learner's rows for their download, and lets go of them with the account", async () => {
    const [row] = await scoped<{ learner_id: string; code: string }>(`SELECT learner_id, code FROM learn_referral_codes`);
    const settings = { "parikshaa.org_id": org, "parikshaa.actor": "staff", "parikshaa.attempt_id": "", "parikshaa.learner_id": "" };
    const kept = await pgliteExecutor(db).transaction((tx) => readLearnerData(tx, org, row!.learner_id), settings);
    expect(kept["public"]).toMatchObject({ referralCode: { code: row!.code } });
    await new PracticeStore(pgliteExecutor(db)).eraseLearner(org, row!.learner_id);
    expect(await scoped(`SELECT learner_id FROM learn_referral_codes`)).toEqual([]);
    expect(await scoped(`SELECT DISTINCT learner_id FROM learn_referral_rewards`)).toEqual([{ learner_id: null }]);
    expect(await scoped(`SELECT active FROM prep_coupons WHERE code = $1`, [row!.code])).toEqual([{ active: false }]);
  });
});

describe("limits", () => {
  it("slows a loop over what Learn's screens read, a search included", async () => {
    await turnOn(["blog"]);
    const codes = await Promise.all(Array.from({ length: SCREEN_LIMIT.burst + 60 }, async () => (await call("GET", null, `${S}/blog?q=x`)).statusCode));
    expect(codes.filter((c) => c === 200).length).toBeGreaterThan(100);
    expect(codes).toContain(429);
  });
  it("slows an address that loops over the pages", async () => {
    const codes = await Promise.all(Array.from({ length: PUBLIC_LIMIT.burst + 20 }, async () => (await html(`/site/other/blog`)).statusCode));
    expect(codes).toContain(429);
  });
});
