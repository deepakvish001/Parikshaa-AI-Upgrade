import type Anthropic from "@anthropic-ai/sdk";
import type { PGlite } from "@electric-sql/pglite";
import type { FastifyInstance } from "fastify";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { DEFAULT_LEARN_CONFIG, EMPTY_PROFILE, PROFILE_NOTICE_VERSION, type LearnFeatureId, type OrgId } from "@parikshaa/core";
import { pgliteExecutor } from "@parikshaa/store";
import type { ShownProof } from "./learn-space.js";
import { addOrganisation, addStaff, bearer, enrolTotp, freshDatabase, signIn, wire } from "./testing/harness.js";

/** A learner's own page, `/u/<username>`, its cards, and the one username behind it (docs/learn/PROOF-BUILD.md P1). */

const PASSWORD = "a long enough password";
const S = "/practice/nit-practice";
const BOTH: readonly LearnFeatureId[] = ["publicProfile", "profilePage"];
let db: PGlite;
let app: FastifyInstance;
let owner: string;
let org: OrgId;
let clock: number;
let wired: Awaited<ReturnType<typeof wire>>;

type Method = "GET" | "PUT" | "POST" | "DELETE";
const call = (method: Method, token: string | null, url: string, payload?: object, remoteAddress = "10.0.0.1") =>
  app.inject({ method, url, remoteAddress, headers: token === null ? {} : bearer(token), ...(payload === undefined ? {} : { payload }) });
async function ok(method: Method, token: string | null, url: string, payload?: object) {
  const res = await call(method, token, url, payload);
  expect(res.statusCode, res.payload).toBeLessThan(300);
  return res.payload === "" ? null : res.json();
}
const refused = async (code: string, ...args: Parameters<typeof call>) => expect((await call(...args)).json().error).toBe(code);
async function rows(sql: string) {
  await db.exec("RESET ROLE");
  await db.exec(sql);
  await db.exec("SET ROLE parikshaa_app");
}
const learner = async (name: string, site = S) => {
  const token = (await ok("POST", null, `${site}/signup`, { name, email: `${name.toLowerCase().replace(/\W/g, "")}@example.com`, password: PASSWORD })).token as string;
  return { token, id: (await ok("GET", token, `${site}/me`)).id as string };
};
async function open(features: readonly LearnFeatureId[], staff = owner, screen = "on") {
  const { version } = await ok("GET", staff, "/practice-admin/learn-config");
  await ok("PUT", staff, "/practice-admin/learn-config", {
    version,
    config: {
      ...DEFAULT_LEARN_CONFIG,
      screens: DEFAULT_LEARN_CONFIG.screens.map((s) => (s.id === "profile" ? { ...s, state: screen } : s)),
      features: { ...DEFAULT_LEARN_CONFIG.features, ...Object.fromEntries(features.map((f) => [f, true])) },
    },
  });
}
const share = (token: string, username: string, notice = PROFILE_NOTICE_VERSION, site = S) => ok("PUT", token, `${site}/space/profile/open`, { on: true, username, adult: true, notice });
const page = (name: string, from = "10.0.0.1") => call("GET", null, `/u/${name}`, undefined, from);
let solves = 0;
const solve = (id: string, problem: string, at: string) => rows(`INSERT INTO practice_submissions (org_id, id, learner_id, problem_id, language, answer, status, created_at) VALUES ('${org}', 'sub-${++solves}', '${id}', '${problem}', 'cpp', '', 'passed', '${at}')`);
const under18 = (id: string) =>
  rows(`
    INSERT INTO exams (org_id, id, title, definition) VALUES ('${org}', 'x-1', 'Exam', '{}');
    INSERT INTO exam_contests (org_id, id, exam_id, slug, title, starts_at, ends_at, preset, created_by) VALUES ('${org}', 'ct-1', 'x-1', 'cup', 'Cup', '2026-12-30T10:00:00Z', '2026-12-30T12:00:00Z', 'strict', 'u-1');
    INSERT INTO contest_registrations (org_id, id, contest_id, learner_id, display_name, adult_declared, birth_year, rules_version, eligibility_basis) VALUES ('${org}', 'g-1', 'ct-1', '${id}', 'Young', false, 2010, '${"a".repeat(64)}', 'open');`);

beforeEach(async () => {
  clock = Date.parse("2026-12-20T06:00:00Z");
  db = await freshDatabase();
  wired = await wire(pgliteExecutor(db), { client: {} as unknown as Anthropic });
  ({ app } = wired);
  (wired.learnLanes.base as { now: () => number }).now = () => clock;
  org = await addOrganisation(wired.identity, "org-a", "NIT");
  await addStaff(wired.identity, org, "owner@nit.test", "owner");
  owner = await signIn(app, "owner@nit.test");
  await enrolTotp(app, owner);
  await ok("PUT", owner, "/practice-admin/site", { slug: "nit-practice", title: "NIT Practice", welcome: "", open: true });
  await rows(`
    INSERT INTO practice_problems (org_id, id, slug, title, question, difficulty, tags, position, published) VALUES
      ('${org}', 'p-1', 'two-sum', 'Two sum', '{"kind": "code"}', 'easy', '{arrays}', 1, true), ('${org}', 'p-2', 'web-card', 'A card', '{"kind": "code"}', 'medium', '{web}', 2, true),
      ('${org}', 'p-3', 'joins', 'Joins', '{"kind": "code", "language": "sql"}', 'hard', '{sql}', 3, true);`);
}, 60_000);
afterEach(async () => {
  await app.close();
  await db.close();
});

const BODY = { ...EMPTY_PROFILE, headline: "Final year, <NIT>", education: [{ place: "NIT Trichy", course: "CSE", from: "2023-08", to: null }], coding: [{ label: "Codeforces", url: "https://codeforces.com/profile/asha" }] };

describe("a learner's page", () => {
  it("is there only with both switches, the screen, the site and its owner's yes; else one and the same 404", async () => {
    await open(BOTH);
    const { token, id } = await learner("Asha Rao");
    await ok("PUT", token, `${S}/space/profile`, BODY);
    const none = await page("nobody-here");
    expect([none.statusCode, none.headers["cache-control"], none.headers["x-robots-tag"]]).toEqual([404, "private, no-store", "noindex"]);
    const gone = async (why: string) => {
      const res = await page("asha");
      expect([res.statusCode, res.payload], why).toEqual([404, none.payload]);
      expect((await call("GET", null, "/u/asha/card.png")).statusCode, why).toBe(404);
      expect(await ok("GET", null, `${S}/space/profile-page/asha`), why).toEqual({ to: null });
    };
    // A username on the older page alone is no consent to this one.
    await ok("PUT", token, `${S}/profile`, { username: "asha", public: true });
    await gone("not opened");
    expect((await share(token, "asha")).page).toBe("/u/asha");
    const seen = await page("asha");
    expect([seen.statusCode, seen.headers["content-type"], seen.headers["cache-control"]]).toEqual([200, "text/html; charset=utf-8", "private, no-store"]);
    expect(seen.payload).toContain("Asha Rao");
    for (const secret of ["example.com", id]) expect(seen.payload).not.toContain(secret);
    expect(await ok("GET", null, `${S}/space/profile-page/asha`)).toEqual({ to: "/u/asha" });

    await ok("PUT", token, `${S}/space/profile/open`, { on: false });
    await gone("closed");
    await share(token, "asha");
    for (const off of [["publicProfile"], ["profilePage"], []] as const) {
      await open(off);
      await gone(`only ${off.join()}`);
    }
    await open(BOTH, owner, "off");
    await gone("the screen is off");
    await open(BOTH);
    await ok("POST", owner, `/practice-admin/space/profiles/${id}/hide`, { hidden: true, reason: "x" });
    await gone("hidden");
    await ok("POST", owner, `/practice-admin/space/profiles/${id}/hide`, { hidden: false });
    await ok("PUT", owner, "/practice-admin/site", { slug: "nit-practice", title: "NIT Practice", welcome: "", open: false });
    expect((await page("asha")).statusCode).toBe(404);
    await ok("PUT", owner, "/practice-admin/site", { slug: "nit-practice", title: "NIT Practice", welcome: "", open: true });
    expect((await page("asha")).statusCode).toBe(200);
    await under18(id);
    await gone("said to be under 18, after opening it");
    await refused("invalid", "PUT", token, `${S}/space/profile/open`, { on: true, username: "asha", adult: true });
    await rows(`DELETE FROM contest_registrations`);
    await ok("DELETE", token, `${S}/me`);
    await gone("deleted");
  });

  it("shows what was solved by kind, the contests and the words, escaped; and leaves out each part kept back", async () => {
    await open(BOTH);
    const { token, id } = await learner("Asha");
    await solve(id, "p-1", "2026-12-18T06:00:00Z");
    await solve(id, "p-3", "2026-12-19T06:00:00Z");
    await rows(`
      INSERT INTO contests (org_id, id, slug, title, starts_at, ends_at, problem_ids) VALUES ('${org}', 'c-1', 'weekly-1', 'Weekly <1>', '2026-12-10T10:00:00Z', '2026-12-10T12:00:00Z', '{p-1}');
      INSERT INTO prep_ratings (org_id, contest_id, learner_id, rank, before, after, rated_at) VALUES ('${org}', 'c-1', '${id}', 1, 1200, 1287, '2026-12-10T12:00:00Z');`);
    await ok("PUT", token, `${S}/space/profile`, BODY);
    await share(token, "asha");
    const { payload } = await page("asha");
    for (const has of ["Final year, &lt;NIT&gt;", "NIT Trichy", "Weekly &lt;1&gt;", "1287", "<h3>DSA<span>1</span></h3>", "<h3>SQL<span>1</span></h3>", "codeforces.com. Not verified", "2 things done", 'rel="noopener noreferrer nofollow ugc"']) expect(payload).toContain(has);
    expect(payload).not.toContain("<h3>Web");
    // Nobody has a proof to show yet: the part is not there at all.
    expect(payload).not.toContain("Pramaan");
    const parts: Readonly<Record<string, string>> = { consistency: 'id="year"', contests: 'id="contests"', progress: 'id="solved"', topics: 'id="topics"', education: 'id="studies"', coding: 'id="coding"' };
    for (const [keep, mark] of Object.entries(parts)) {
      expect(payload, keep).toContain(mark);
      await ok("PUT", token, `${S}/space/profile`, { ...BODY, keptBack: [keep] });
      expect((await page("asha", `10.1.0.${Object.keys(parts).indexOf(keep)}`)).payload, keep).not.toContain(mark);
    }
  });

  it("shows contests and the proof only after its owner read the words that name them", async () => {
    await open([...BOTH, "verified"]);
    const proof: ShownProof = { verified: { total: 7 }, score: 512, graph: [{ day: "2026-12-01", score: 300 }, { day: "2026-12-19", score: 512 }] };
    wired.learnLanes.space.useProof(async () => proof);
    const { token } = await learner("Asha");
    // Left out, the version is the first: an app from before the second sends none.
    await ok("PUT", token, `${S}/space/profile/open`, { on: true, username: "asha", adult: true });
    expect((await page("asha")).payload).not.toContain("Pramaan");
    expect((await ok("GET", token, `${S}/space/profile`)).open.noticeOld).toBe(true);
    await share(token, "asha");
    const { payload } = await page("asha");
    expect(payload).toContain("512<small> of 900</small>");
    expect(payload).toContain("<dd>7</dd>");
    expect(payload.indexOf('id="proof"')).toBeLessThan(payload.indexOf('id="year"'));
    // Without the site's switch for it, there is no such part to show or to keep back.
    await open(BOTH);
    expect((await page("asha")).payload).not.toContain("Pramaan");
    expect((await ok("GET", token, `${S}/space/profile`)).sections).not.toContain("proof");
    await open([...BOTH, "verified"]);
    await ok("PUT", token, `${S}/space/profile`, { ...EMPTY_PROFILE, keptBack: ["proof"] });
    expect((await page("asha")).payload).not.toContain("Pramaan");
    // The proof is another service's: its failing never closes the page.
    await ok("PUT", token, `${S}/space/profile`, EMPTY_PROFILE);
    wired.learnLanes.space.useProof(() => Promise.reject(new Error("down")));
    clock += 31_000;
    expect((await page("asha")).statusCode).toBe(200);
  });

  it("names the projects done here only once its owner read the words that name them, and where the site has projects", async () => {
    wired.learnLanes.space.useBuilt(async () => [{ title: "Seat Hold", kind: "build", difficulty: "medium", language: "node", points: 100, at: "2026-12-19T06:00:00Z" }]);
    await open(BOTH);
    const { token } = await learner("Asha");
    await ok("PUT", token, `${S}/space/profile/open`, { on: true, username: "asha", adult: true, notice: 2 });
    const mine = async () => (await ok("GET", token, `${S}/space/profile`)) as { sections: string[]; open: { noticeOld: boolean } };
    expect([(await mine()).sections.includes("built"), (await mine()).open.noticeOld]).toEqual([false, false]);
    await open([...BOTH, "projects"]);
    expect([(await mine()).sections.includes("built"), (await mine()).open.noticeOld]).toEqual([true, true]);
    expect((await page("asha")).payload).not.toContain("Seat Hold");
    await ok("PUT", token, `${S}/space/profile/open`, { on: true, username: "asha", adult: true, notice: 3 });
    expect((await page("asha")).payload).toContain("Seat Hold");
    await ok("PUT", token, `${S}/space/profile`, { ...EMPTY_PROFILE, keptBack: ["built"] });
    expect((await page("asha")).payload).not.toContain("Seat Hold");
  });

  it("is for a search engine only when its owner says so, and has a picture for a link's preview", async () => {
    await open(BOTH);
    const { token } = await learner("Asha");
    await share(token, "asha");
    const quiet = await page("asha");
    expect(quiet.headers["x-robots-tag"]).toBe("noindex");
    expect(quiet.payload).toContain('<meta name="robots" content="noindex, follow">');
    expect(quiet.payload).not.toContain("ProfilePage");
    await ok("PUT", token, `${S}/space/profile`, { ...EMPTY_PROFILE, listed: true });
    const listed = await page("asha");
    expect(listed.headers["x-robots-tag"]).toBeUndefined();
    expect(listed.payload).not.toContain('name="robots"');
    expect(listed.payload).toContain('"@type":"ProfilePage"');
    const image = /property="og:image" content="https?:\/\/[^/]+(\/u\/asha\/card\.png\?v=[0-9a-f]{16})"/.exec(listed.payload)![1]!;
    expect(listed.payload).toContain('content="summary_large_image"');
    for (const [url, width, height] of [[image, 1200, 630], ["/u/asha/story.png", 1080, 1920]] as const) {
      const png = await call("GET", null, url);
      expect([png.statusCode, png.headers["content-type"], png.headers["cache-control"]]).toEqual([200, "image/png", "private, no-store"]);
      expect([png.rawPayload.readUInt32BE(16), png.rawPayload.readUInt32BE(20)]).toEqual([width, height]);
    }
  });

  it("counts a reader once a day", async () => {
    await open(BOTH);
    const { token } = await learner("Asha");
    await share(token, "asha");
    for (const from of ["10.0.0.7", "10.0.0.7", "10.0.0.8"]) await page("asha", from);
    expect((await ok("GET", token, `${S}/space/profile`)).open.views).toBe(2);
  });
});

describe("the username behind it", () => {
  it("sends an older name and other capitals to the page, and tells nothing of a closed one", async () => {
    await open(BOTH);
    const { token } = await learner("Asha");
    await share(token, "asha");
    await share(token, "asha-r");
    for (const [asked, to] of [["/u/asha", "/u/asha-r"], ["/u/Asha-R", "/u/asha-r"], ["/u/asha/card.png", "/u/asha-r/card.png"]] as const) {
      const res = await call("GET", null, asked);
      expect([res.statusCode, res.headers["location"], res.headers["cache-control"]], asked).toEqual([302, to, "private, no-store"]);
    }
    expect(await ok("GET", null, `${S}/space/profile-page/asha`)).toEqual({ to: "/u/asha-r" });
    const again = await call("PUT", token, `${S}/space/profile/open`, { on: true, username: "asha-x", adult: true });
    expect([again.statusCode, again.json().message]).toEqual([422, expect.stringMatching(/once in 30 days/)]);
    expect((await ok("GET", token, `${S}/space/profile`)).open).toMatchObject({ username: "asha-r", was: null, changesFrom: expect.stringMatching(/^20/) });
    await ok("PUT", token, `${S}/space/profile/open`, { on: false });
    expect((await page("asha")).statusCode).toBe(404);
  });

  it("is one person's on every site, never a word of ours, and never anyone's again", async () => {
    await open(BOTH);
    const { token } = await learner("Asha");
    await share(token, "asha");
    const b = await addOrganisation(wired.identity, "org-b", "VIT");
    await addStaff(wired.identity, b, "owner@vit.test", "owner");
    const theirs = await signIn(app, "owner@vit.test");
    await ok("PUT", theirs, "/practice-admin/site", { slug: "vit-practice", title: "VIT", welcome: "", open: true });
    await open(BOTH, theirs);
    const V = "/practice/vit-practice";
    const ravi = await learner("Ravi", V);
    for (const name of ["asha", "ASHA", "practice", "parikshaa-hr"]) await refused("slug_taken", "PUT", ravi.token, `${V}/space/profile/open`, { on: true, username: name, adult: true });
    await refused("slug_taken", "PUT", ravi.token, `${V}/profile`, { username: "api", public: true });
    await share(ravi.token, "ravi", PROFILE_NOTICE_VERSION, V);
    // One address whatever the site, and one site's older address never finds another site's learner.
    expect((await page("ravi")).payload).toContain("VIT");
    expect(await ok("GET", null, `${S}/space/profile-page/ravi`)).toEqual({ to: null });
    await ok("DELETE", token, `${S}/me`);
    await refused("slug_taken", "PUT", ravi.token, `${V}/profile`, { username: "asha", public: true });
  });
});
