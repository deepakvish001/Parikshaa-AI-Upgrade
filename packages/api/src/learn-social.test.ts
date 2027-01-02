import type Anthropic from "@anthropic-ai/sdk";
import type { PGlite } from "@electric-sql/pglite";
import type { FastifyInstance } from "fastify";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { DEFAULT_LEARN_CONFIG, orgId, questionId, type LearnFeatureId, type OrgId, type Question } from "@parikshaa/core";
import { pgliteExecutor, practiceLearner, PracticeStore, PrepStore, type ProblemDraft } from "@parikshaa/store";
import type { LearnLanes } from "./learn-lanes.js";
import { addOrganisation, addStaff, bearer, enrolTotp, freshDatabase, signIn, wire } from "./testing/harness.js";

/**
 * Leaderboard and discussion (TP2-PLAN §8, §9, §14; migration 0102): off means refused, nobody is named who was not
 * asked, a contest closes a problem's threads on every verb, spoilers stay on the server, limits, reports and holds,
 * and a Moderator's pages for a Moderator alone. Runs as `parikshaa_app`, so row-level security is live.
 */

// A Wednesday.
const START = Date.parse("2026-12-23T06:00:00Z");
let clock = START;
const PASSWORD = "a long enough password";
const S = "/practice/nit-practice";
const A = "/practice-admin";
const ORG: OrgId = orgId("org-a");

let db: PGlite;
let app: FastifyInstance;
let lanes: LearnLanes;
let owner: string;
let mod: string;
let store: PracticeStore;
let prep: PrepStore;
let version = 0;
let problem: { id: string; slug: string };
let lesson: { id: string; slug: string };

type Method = "GET" | "POST" | "PUT" | "PATCH" | "DELETE";
const call = (method: Method, token: string | null, url: string, payload?: object) => app.inject({ method, url, headers: token === null ? {} : bearer(token), ...(payload === undefined ? {} : { payload }) });
async function ok(method: Method, token: string | null, url: string, payload?: object) {
  const res = await call(method, token, url, payload);
  expect(res.statusCode, `${method} ${url} ${res.payload}`).toBeLessThan(300);
  return res.payload === "" ? null : res.json();
}
const refused = async (method: Method, token: string | null, url: string, payload?: object) => {
  const res = await call(method, token, url, payload);
  return [res.statusCode, res.json().error];
};
const asOwner = async (sql: string) => {
  await db.exec("RESET ROLE");
  await db.exec(sql);
  await db.exec("SET ROLE parikshaa_app");
};
/** A learner a year old with a confirmed address, unless a test says otherwise. */
async function join(name: string, about: { fresh?: boolean; unverified?: boolean } = {}): Promise<{ token: string; id: string }> {
  const email = `${name.toLowerCase().replace(/ /g, ".")}@example.com`;
  const { token } = await ok("POST", null, `${S}/signup`, { name, email, password: PASSWORD });
  const { id } = (await store.learnerByEmail(ORG, email))!;
  await asOwner(`UPDATE learners SET created_at = '${about.fresh === true ? new Date(clock - 3_600_000).toISOString() : "2026-01-01"}', email_verified_at = ${about.unverified === true ? "NULL" : "'2026-01-01'"} WHERE id = '${id}'`);
  return { token, id };
}
async function features(...on: LearnFeatureId[]) {
  await ok("PUT", owner, `${A}/learn-config`, { config: { ...DEFAULT_LEARN_CONFIG, features: { ...DEFAULT_LEARN_CONFIG.features, ...Object.fromEntries(on.map((id) => [id, true])) } }, version });
  version++;
}
async function staffIn(email: string, role: Parameters<typeof addStaff>[3], name: string) {
  await db.exec("RESET ROLE");
  await addStaff(lanes.base.identity as never, ORG, email, role, name);
  await db.exec("SET ROLE parikshaa_app");
  const token = await signIn(app, email);
  await enrolTotp(app, token, clock);
  return token;
}

const question = (kind: "code" | "mcq", stem: string): Question =>
  (kind === "code"
    ? { id: questionId("q"), kind, stem, maxScore: 10, rubric: [], language: "cpp", tests: [{ id: "t0", input: "2\n", expected: "2\n", hidden: false, weight: 1 }] }
    : { id: questionId("q"), kind, stem, maxScore: 1, rubric: [], options: ["a", "b"], correctIndex: 1 }) as Question;
const draft = (slug: string, difficulty: "easy" | "medium" | "hard" = "easy", kind: "code" | "mcq" = "code"): ProblemDraft =>
  ({ slug, title: slug, question: question(kind, slug), difficulty, tags: [], editorial: "## Idea\n\nCount.", hint: "", fromBank: null, position: 0, published: true }) as ProblemDraft;
const solve = (learner: string, problemId: string, at = clock, status: "passed" | "wrong_answer" = "passed") =>
  store.addSubmission(practiceLearner(ORG, learner), { problemId, contestId: null, language: "cpp", answer: "{}", status, passed: 1, total: 1, timeMs: 5, memoryKb: 900 }, new Date(at));

let key = 0;
const D = () => `${S}/discussion/problem/${problem.slug}`;
const say = (token: string, body: string, more: object = {}, on = D()) => ok("POST", token, on, { body, spoiler: false, clientKey: `press-${++key}-abc`, ...more });
const trySay = (token: string, body: string, more: object = {}, on = D()) => refused("POST", token, on, { body, spoiler: false, clientKey: `press-${++key}-abc`, ...more });
const threads = async (token: string, query = "", on = D()) => (await ok("GET", token, `${on}${query}`)).threads;
const later = (minutes: number) => (clock += minutes * 60_000);

beforeEach(async () => {
  clock = START;
  version = 0;
  db = await freshDatabase();
  const wired = await wire(pgliteExecutor(db), { client: {} as unknown as Anthropic, now: () => clock });
  app = wired.app;
  lanes = wired.learnLanes;
  const org = await addOrganisation(wired.identity, "org-a", "NIT Trichy");
  await addStaff(wired.identity, org, "owner@nit.test", "owner", "Ravi Kumar");
  await addStaff(wired.identity, org, "mod@nit.test", "moderator", "Mo Moderator");
  await db.exec(`SET ROLE parikshaa_app`);
  owner = await signIn(app, "owner@nit.test");
  await enrolTotp(app, owner, clock);
  mod = await signIn(app, "mod@nit.test");
  await enrolTotp(app, mod, clock);
  await ok("PUT", owner, `${A}/site`, { slug: "nit-practice", title: "NIT Practice", welcome: "", open: true });
  store = new PracticeStore(pgliteExecutor(db));
  prep = new PrepStore(pgliteExecutor(db));
  problem = await store.addProblem(ORG, draft("two-sum"));
  lesson = await ok("POST", owner, `${A}/lessons`, { title: "Queues", body: "First in, first out.", estMinutes: 5, published: true });
});
afterEach(async () => {
  await app.close();
  await db.close();
});

describe("while they are off, as a site starts", () => {
  it("every route refuses, and leaving or deleting still works", async () => {
    const asha = await join("Asha Rao");
    for (const [method, url, body] of [
      ["GET", "/board"], ["PUT", "/board/me", { name: "Night Owl", adult: true, noticeVersion: 3 }],
      ["GET", "/discussion/problem/two-sum"], ["POST", "/discussion/problem/two-sum", { body: "Hello", spoiler: false, clientKey: "12345678" }], ["GET", "/discussion-posts/x"],
      ["PATCH", "/discussion-posts/x", { body: "Hello", spoiler: false }], ["PUT", "/discussion-posts/x/like", { on: true }], ["POST", "/discussion-posts/x/report", { reason: "rude" }],
      ["GET", "/problems/two-sum/comments"], ["POST", "/problems/two-sum/comments", { body: "Hello" }],
    ] as const) expect(await refused(method, asha.token, `${S}${url}`, body), url).toEqual([403, "off"]);
    expect((await call("DELETE", asha.token, `${S}/board/me`)).statusCode).toBe(204);
    expect(await refused("DELETE", asha.token, `${S}/discussion-posts/x`)).toEqual([404, "not_found"]);
  });

  it("and while on, only for one who signed in", async () => {
    await features("leaderboard", "discussion");
    for (const url of ["/board", "/discussion/problem/two-sum", "/discussion-posts/x", "/problems/two-sum/comments"]) expect((await call("GET", null, `${S}${url}`)).statusCode, url).toBe(401);
  });
});

describe("the leaderboard", () => {
  beforeEach(async () => {
    await features("leaderboard");
    await ok("PUT", mod, `${A}/social/settings`, { minMembers: 3, readOnly: false, houseRules: "", version: 0 });
  });
  const enter = (token: string, name: string) => ok("PUT", token, `${S}/board/me`, { name, adult: true, noticeVersion: 3 });
  const board = (token: string, query = "") => ok("GET", token, `${S}/board${query}`);

  it("has only those who joined, under the name they typed, ranked by points with ties together", async () => {
    const hard = await store.addProblem(ORG, draft("hard-one", "hard"));
    const quiz = await store.addProblem(ORG, draft("a-quiz", "easy", "mcq"));
    const [asha, ravi, meena, zoya] = [await join("Asha Rao"), await join("Ravi Iyer"), await join("Meena Shah"), await join("Zoya Khan")];
    for (const who of [asha, ravi, zoya]) await solve(who.id, problem.id);
    await solve(meena.id, hard.id);
    await solve(ravi.id, quiz.id);
    await enter(asha.token, "Night Owl");
    await enter(ravi.token, "Blue Fox");
    // Two of the three: nobody is named yet, and each still sees their own points.
    expect(await board(asha.token)).toMatchObject({ open: false, rows: [], me: { joined: true, name: "Night Owl", points: 4, days: 1, rank: null } });
    await enter(meena.token, "Quiet Cat");
    const page = await board(asha.token);
    expect(page).toMatchObject({ period: "week", from: "2026-12-21", to: "2026-12-27", open: true, pages: 1, me: { rank: 2, points: 4 } });
    expect(page.rows).toEqual([
      { rank: 1, name: "Quiet Cat", points: 10, days: 1, you: false },
      { rank: 2, name: "Blue Fox", points: 4, days: 1, you: false },
      { rank: 2, name: "Night Owl", points: 4, days: 1, you: true },
    ]);
    // One who has not joined sees the board, and that they are not on it; no name or address of an account is anywhere.
    const seen = await call("GET", zoya.token, `${S}/board`);
    expect(seen.json().me).toEqual({ joined: false, name: null, points: null, days: null, rank: null, pastEnd: false, hiddenReason: null, ageLocked: false, renameFrom: null, ratingShown: false, projectsShown: false });
    for (const secret of ["Asha", "Ravi", "Meena", "Zoya", "example.com", asha.id, meena.id]) expect(seen.payload).not.toContain(secret);
    expect(seen.headers["cache-control"]).toBe("private, no-store");
  });

  it("ranks by contest rating only those who agreed to that, by name and title, with the learner's own place", async () => {
    const who = [await join("Asha Rao"), await join("Ravi Iyer"), await join("Meena Shah"), await join("Zoya Khan"), await join("Kabir Sen")];
    const [asha, ravi, meena, zoya, kabir] = who as [typeof who[0], typeof who[0], typeof who[0], typeof who[0], typeof who[0]];
    const rating = (token: string, query = "") => ok("GET", token, `${S}/board/rating${query}`);
    // Contest ratings are a switch of their own.
    expect(await refused("GET", asha.token, `${S}/board/rating`)).toEqual([403, "off"]);
    await features("leaderboard", "contestRating");
    expect(await refused("GET", null, `${S}/board/rating`)).toEqual([401, "sign_in_required"]);
    await enter(asha.token, "Night Owl");
    await enter(ravi.token, "Blue Fox");
    await enter(zoya.token, "Old Friend");
    const rows = [["c1", asha, 1500, 1450], ["c2", asha, 1450, 1520], ["c1", ravi, 1500, 1640], ["c1", meena, 1500, 1700], ["c1", zoya, 1500, 2300], ["c1", kabir, 1500, 1520]] as const;
    await asOwner(`INSERT INTO contests (org_id, id, slug, title, starts_at, ends_at, problem_ids) SELECT 'org-a', c, c, c, '2026-11-01', '2026-11-02', '{x}' FROM unnest(ARRAY['c1', 'c2']) c;
      ${rows.map(([c, l, before, after]) => `INSERT INTO prep_ratings (org_id, contest_id, learner_id, rank, before, after, rated_at) VALUES ('org-a', '${c}', '${l.id}', 1, ${before}, ${after}, '2026-11-0${c === "c1" ? 3 : 4}')`).join(";")};
      UPDATE learn_board_members SET notice_version = 1 WHERE name = 'Old Friend'`);
    clock += 61_000;
    // Three are needed. Meena never joined, and Zoya joined before the rating was among what others see.
    expect(await rating(asha.token)).toMatchObject({ open: false, people: 0, rows: [], top: [], me: { joined: true, shown: true, rating: 1520, title: "Coder", contests: 2, rank: null, next: { name: "Expert", toGo: 80 } } });
    expect(await rating(meena.token)).toMatchObject({ me: { joined: false, shown: false, rating: 1700, rank: null } });
    await enter(kabir.token, "Quiet Cat");
    const page = await rating(asha.token);
    expect(page).toMatchObject({ open: true, people: 3, found: 3, page: 1, pages: 1, me: { rank: 2, page: 1 } });
    expect(page.rows).toEqual([
      { rank: 1, name: "Blue Fox", rating: 1640, title: "Expert", change: 140, contests: 1, you: false },
      { rank: 2, name: "Night Owl", rating: 1520, title: "Coder", change: 70, contests: 2, you: true },
      { rank: 2, name: "Quiet Cat", rating: 1520, title: "Coder", change: 20, contests: 1, you: false },
    ]);
    expect(page.titles.map((t: { name: string; learners: number }) => [t.name, t.learners])).toEqual([["Grandmaster", 0], ["Master", 0], ["Expert", 1], ["Coder", 2], ["Learner", 0], ["Newbie", 0]]);
    // A search and a title keep the places of the whole board.
    expect((await rating(asha.token, "?q=quiet%20c")).rows).toMatchObject([{ rank: 2, name: "Quiet Cat" }]);
    expect((await rating(asha.token, "?title=Expert")).rows).toMatchObject([{ rank: 1, name: "Blue Fox" }]);
    expect(await refused("GET", asha.token, `${S}/board/rating?title=King`)).toEqual([400, "invalid_request"]);
    // The points board says who has not agreed yet; the same name sent again with today's words agrees.
    expect((await board(zoya.token)).me).toMatchObject({ joined: true, ratingShown: false, projectsShown: false });
    await enter(zoya.token, "Old Friend");
    expect((await board(zoya.token)).me.ratingShown).toBe(true);
    expect(await rating(zoya.token)).toMatchObject({ people: 4, top: [{ name: "Old Friend", title: "Grandmaster" }, {}, {}], me: { shown: true, rank: 1, next: null } });
    // Hidden by a moderator, or gone: at once.
    await ok("POST", mod, `${A}/board/members/${ravi.id}/hide`, { reason: "The name is rude to others." });
    expect((await rating(asha.token)).rows.map((r: { name: string }) => r.name)).toEqual(["Old Friend", "Night Owl", "Quiet Cat"]);
    expect((await call("DELETE", kabir.token, `${S}/board/me`)).statusCode).toBe(204);
    expect(await rating(asha.token)).toMatchObject({ open: false, rows: [] });
  });

  it("counts a step once, however often it is told, and never one who has not joined", async () => {
    const asha = await join("Asha Rao");
    const ravi = await join("Ravi Iyer");
    await enter(asha.token, "Night Owl");
    for (const who of [asha, ravi]) {
      await solve(who.id, problem.id);
      for (let i = 0; i < 2; i++) await lanes.social.board.stepped(ORG, who.id);
    }
    expect((await board(asha.token)).me).toMatchObject({ points: 4, days: 1 });
    await db.exec("RESET ROLE");
    expect((await db.query(`SELECT learner_id FROM learn_board_points`)).rows).toEqual([{ learner_id: asha.id }]);
    // A lesson told through the API itself.
    await db.exec("SET ROLE parikshaa_app");
    await ok("POST", asha.token, `${S}/lessons/${lesson.slug}/done`);
    expect((await board(asha.token)).me.points).toBe(7);
  });

  it("changes week on Monday in India, and works out last week for one who joins now", async () => {
    const asha = await join("Asha Rao");
    // Sunday 23:59 and Monday 00:00 in India.
    await solve(asha.id, problem.id, Date.parse("2026-12-20T18:29:00Z"));
    await solve(asha.id, (await store.addProblem(ORG, draft("mid", "medium"))).id, Date.parse("2026-12-20T18:30:00Z"));
    await enter(asha.token, "Night Owl");
    const points = async (q: string) => (await board(asha.token, q)).me.points;
    expect([await points(""), await points("?period=last-week"), await points("?period=month")]).toEqual([7, 4, 11]);
  });

  it("takes a proper name, once in thirty days, from an adult with a confirmed address", async () => {
    const asha = await join("Asha Rao");
    const ravi = await join("Ravi Iyer");
    const put = (token: string, body: object) => refused("PUT", token, `${S}/board/me`, body);
    expect(await put(asha.token, { name: "Night Owl", adult: false, noticeVersion: 3 })).toEqual([400, expect.any(String)]);
    for (const name of ["Admin", "asha.rao", "NIT Practice", "o\u202ewl"]) expect(await put(asha.token, { name, adult: true, noticeVersion: 3 }), name).toEqual([422, "invalid_name"]);
    expect(await put(asha.token, { name: "Night Owl", adult: true, noticeVersion: 1 })).toEqual([409, "stale"]);
    await enter(asha.token, "Night Owl");
    expect(await put(ravi.token, { name: "night  owl", adult: true, noticeVersion: 3 })).toEqual([409, "name_taken"]);
    expect(await put(asha.token, { name: "Day Owl", adult: true, noticeVersion: 3 })).toEqual([409, "too_soon"]);
    expect((await board(asha.token)).me.renameFrom).toBe(new Date(START + 30 * 86_400_000).toISOString());
    await ok("POST", mod, `${A}/board/members/${asha.id}/rename`);
    expect((await enter(asha.token, "Day Owl")).me.name).toBe("Day Owl");
    const fresh = await join("Fresh Face", { unverified: true });
    expect(await put(fresh.token, { name: "New Star", adult: true, noticeVersion: 3 })).toEqual([403, "email_not_verified"]);
  });

  it("does not change a name for one who leaves and joins again, or after a lost press", async () => {
    const asha = await join("Asha Rao");
    const put = (name: string) => refused("PUT", asha.token, `${S}/board/me`, { name, adult: true, noticeVersion: 3 });
    await enter(asha.token, "Night Owl");
    expect((await call("DELETE", asha.token, `${S}/board/me`)).statusCode).toBe(204);
    const until = new Date(START + 30 * 86_400_000).toISOString();
    expect((await board(asha.token)).me).toMatchObject({ joined: false, name: null, renameFrom: until });
    expect(await put("Second Name")).toEqual([409, "too_soon"]);
    // What a step or the join itself missed comes with the next join.
    await solve(asha.id, problem.id);
    expect((await enter(asha.token, "Night Owl")).me).toMatchObject({ name: "Night Owl", renameFrom: until });
    await asOwner(`DELETE FROM learn_board_points`);
    await enter(asha.token, "Night Owl");
    expect((await board(asha.token)).me.points).toBe(4);
    expect(await put("Call 98765 43210")).toEqual([422, "invalid_name"]);
    expect(await put("\ufdfa".repeat(20))).toEqual([422, "invalid_name"]);
  });

  it("says so when a place is past the last one worked out", async () => {
    const asha = await join("Asha Rao");
    await solve(asha.id, problem.id);
    await enter(asha.token, "Night Owl");
    await asOwner(`INSERT INTO learners (org_id, id, email, name, password_hash) SELECT 'org-a', 'x-' || i, 'x' || i || '@example.com', 'X', 'x' FROM generate_series(1, 1000) i;
      INSERT INTO learn_board_members (org_id, learner_id, name, name_key, adult_at, notice_version) SELECT 'org-a', 'x-' || i, 'Member ' || i, 'member' || i, now(), 1 FROM generate_series(1, 1000) i;
      INSERT INTO learn_board_points SELECT 'org-a', 'x-' || i, '2026-12-22', 9 FROM generate_series(1, 1000) i`);
    clock += 61_000;
    expect(await board(asha.token)).toMatchObject({ open: true, pages: 40, me: { rank: null, pastEnd: true, points: 4 } });
  });

  it("keeps out one who said in a contest that they are under 18, before joining or after", async () => {
    const [asha, ravi, meena] = [await join("Asha Rao"), await join("Ravi Iyer"), await join("Meena Shah")];
    const underage = (id: string) => asOwner(`SET session_replication_role = replica; INSERT INTO contest_registrations (org_id, id, contest_id, learner_id, display_name, adult_declared, birth_year, rules_version, eligibility_basis)
      VALUES ('org-a', 'r-${id}', 'c-1', '${id}', 'Someone ${id.slice(0, 8)}', false, 2010, '${"a".repeat(64)}', 'open'); SET session_replication_role = DEFAULT`);
    await underage(asha.id);
    expect(await refused("PUT", asha.token, `${S}/board/me`, { name: "Night Owl", adult: true, noticeVersion: 3 })).toEqual([403, "age_locked"]);
    expect((await board(asha.token)).me.ageLocked).toBe(true);
    for (const [who, name] of [[ravi, "Blue Fox"], [meena, "Quiet Cat"], [await join("Zoya Khan"), "Red Kite"]] as const) {
      await solve(who.id, problem.id);
      await enter(who.token, name);
    }
    expect((await board(asha.token)).rows).toHaveLength(3);
    await underage(ravi.id);
    clock += 61_000;
    expect(await board(ravi.token)).toMatchObject({ open: false, rows: [], me: { joined: true, rank: null, ageLocked: true } });
  });

  it("drops one who leaves, is hidden or deletes their account at once; a hide outlives leaving", async () => {
    const people = [];
    for (const [who, name] of [["Asha Rao", "Night Owl"], ["Ravi Iyer", "Blue Fox"], ["Meena Shah", "Quiet Cat"], ["Zoya Khan", "Red Kite"], ["Om Das", "Old Oak"], ["Lila Sen", "Lime Tree"]] as const) {
      const p = await join(who);
      await solve(p.id, problem.id);
      await enter(p.token, name);
      people.push(p);
    }
    const [asha, ravi, meena, zoya] = people as [typeof people[0], ...typeof people];
    const names = async () => (await board(zoya!.token)).rows.map((r: { name: string }) => r.name).sort();
    expect(await names()).toHaveLength(6);
    expect((await call("DELETE", asha!.token, `${S}/board/me`)).statusCode).toBe(204);
    expect(await names()).not.toContain("Night Owl");
    await ok("POST", mod, `${A}/board/members/${ravi!.id}/hide`, { reason: "The name is rude to others." });
    await ok("DELETE", meena!.token, `${S}/me`);
    expect(await names()).toEqual(["Lime Tree", "Old Oak", "Red Kite"]);
    expect((await board(ravi!.token)).me).toMatchObject({ hiddenReason: "The name is rude to others.", rank: null });
    await call("DELETE", ravi!.token, `${S}/board/me`);
    await enter(ravi!.token, "Nice Fox");
    expect((await board(ravi!.token)).me.hiddenReason).not.toBeNull();
    expect(await names()).not.toContain("Nice Fox");
    const listed = await ok("GET", mod, `${A}/board/members?q=ravi`);
    expect(listed.members).toEqual([expect.objectContaining({ name: "Nice Fox", learner: "Ravi Iyer", state: "hidden", hiddenBy: "Mo Moderator" })]);
    await ok("POST", mod, `${A}/board/members/${ravi!.id}/show`);
    expect(await names()).toContain("Nice Fox");
  });

  it("is not read in a loop, and names are not tried out one after another", async () => {
    const asha = await join("Asha Rao");
    for (let i = 0; i < 10; i++) expect((await refused("PUT", asha.token, `${S}/board/me`, { name: "Admin", adult: true, noticeVersion: 3 }))[1]).toBe("invalid_name");
    expect(await refused("PUT", asha.token, `${S}/board/me`, { name: "Night Owl", adult: true, noticeVersion: 3 })).toEqual([429, "too_many"]);
    for (let i = 0; i < 120; i++) await board(asha.token);
    expect((await call("GET", asha.token, `${S}/board`)).statusCode).toBe(429);
  });

  it("repairs in the sweep what a step missed", async () => {
    const asha = await join("Asha Rao");
    await enter(asha.token, "Night Owl");
    await solve(asha.id, problem.id);
    expect((await board(asha.token)).me.points).toBe(0);
    await lanes.sweep();
    expect((await board(asha.token)).me.points).toBe(4);
    // For one who just joined, from the first day the board shows: joining itself may have failed half way.
    await solve(asha.id, (await store.addProblem(ORG, draft("mid", "medium"))).id, Date.parse("2026-12-10T06:00:00Z"));
    await lanes.sweep();
    expect((await board(asha.token, "?period=month")).me.points).toBe(11);
  });
});

describe("a discussion", () => {
  let asha: { token: string; id: string };
  let ravi: { token: string; id: string };
  beforeEach(async () => {
    await features("discussion");
    [asha, ravi] = [await join("Asha Rao"), await join("Ravi Iyer")];
  });

  it("has threads and replies on a problem and on a lesson, for people named only by a number", async () => {
    const thread = await say(asha.token, "Why does the map come first?");
    expect(thread).toMatchObject({ author: { name: "Learner 1", username: null, team: false }, mine: true, state: "up", canEdit: true, likes: 0, locked: false });
    later(1);
    for (const [who, text] of [[ravi, "So a pair is met once."], [asha, "I see, thanks."], [ravi, "One more thing."]] as const) {
      await say(who.token, text, { parentId: thread.id });
      later(1);
    }
    const page = await ok("GET", ravi.token, D());
    expect(page).toMatchObject({ total: 1, next: null, cannotPost: null, username: null, houseRules: expect.stringContaining("Be kind") });
    expect(page.threads[0]).toMatchObject({ mine: false, canEdit: false, moreReplies: 1, replies: [{ author: { name: "Learner 2" }, mine: true }, { author: { name: "Learner 1" }, mine: false }] });
    const whole = await ok("GET", ravi.token, `${S}/discussion-posts/${page.threads[0].replies[0].id}`);
    expect(whole).toMatchObject({ kind: "problem", slug: "two-sum" });
    expect(whole.thread.replies.map((r: { body: string }) => r.body)).toEqual(["So a pair is met once.", "I see, thanks.", "One more thing."]);
    // A reply is not a thread.
    expect(await trySay(asha.token, "Deeper", { parentId: whole.thread.replies[0].id })).toEqual([409, "thread_closed"]);

    const L = `${S}/discussion/lesson/${lesson.slug}`;
    await say(asha.token, "Is a queue fair?", {}, L);
    expect(await threads(ravi.token, "", L)).toHaveLength(1);
    const quiz = await store.addProblem(ORG, draft("a-quiz", "easy", "mcq"));
    expect(await refused("GET", asha.token, `${S}/discussion/problem/${quiz.slug}`)).toEqual([404, "not_found"]);
  });

  it("names someone only for a post they said so for, while their profile is public", async () => {
    await say(asha.token, "Before my profile was public.", { asProfile: true });
    await ok("PUT", asha.token, `${S}/profile`, { username: "asha-k", public: true });
    later(1);
    await say(asha.token, "After, but not named.");
    later(1);
    await say(asha.token, "After, and named.", { asProfile: true });
    const names = async () => (await threads(ravi.token)).map((t: { author: { name: string; username: string | null } }) => [t.author.name, t.author.username]);
    expect(await names()).toEqual([["asha-k", "asha-k"], ["Learner 1", null], ["Learner 1", null]]);
    // The older pages link a name to its profile's page, where the site has those.
    const old = async () => (await ok("GET", ravi.token, `${S}/problems/two-sum/comments`)).comments.map((c: { authorName: string; username: string | null }) => [c.authorName, c.username]).at(-1);
    expect(await old()).toEqual(["asha-k", null]);
    await features("discussion", "publicProfile");
    expect(await old()).toEqual(["asha-k", "asha-k"]);
    expect((await ok("GET", asha.token, D())).username).toBe("asha-k");
    await ok("PUT", asha.token, `${S}/profile`, { username: "asha-k", public: false });
    // What was read under the name has no number now: it would say whose the others are.
    expect(await names()).toEqual([["Learner", null], ["Learner 1", null], ["Learner 1", null]]);
    const all = await call("GET", ravi.token, D());
    for (const secret of ["Asha", "Rao", "asha-k", asha.id]) expect(all.payload).not.toContain(secret);
  });

  it("numbers those without a name alone, so that no number tells whose place a name holds", async () => {
    await ok("PUT", asha.token, `${S}/profile`, { username: "asha-k", public: true });
    const top = await say(asha.token, "I start, by name.", { asProfile: true });
    later(1);
    await say(ravi.token, "I answer first.", { parentId: top.id });
    later(1);
    await say(asha.token, "And I, not named.", { parentId: top.id });
    const [thread] = await threads(ravi.token);
    expect([thread.author.name, ...thread.replies.map((r: { author: { name: string } }) => r.author.name)]).toEqual(["asha-k", "Learner 1", "Learner 2"]);
  });

  it("names one whose Learn profile is open and the older one is not, and keeps no wish made before either", async () => {
    await features("discussion", "publicProfile");
    await db.exec(`RESET ROLE; UPDATE learn_settings SET config = jsonb_set(config, '{screens}', (SELECT jsonb_agg(CASE WHEN s->>'id' = 'profile' THEN s || '{"state":"on"}' ELSE s END) FROM jsonb_array_elements(config->'screens') s)); SET ROLE parikshaa_app`);
    later(1);
    await say(asha.token, "Named too soon.", { asProfile: true });
    later(1);
    await ok("PUT", asha.token, `${S}/space/profile/open`, { on: true, username: "asha-k", adult: true });
    expect((await ok("GET", asha.token, D())).username).toBe("asha-k");
    expect((await say(asha.token, "Named.", { asProfile: true })).author.username).toBe("asha-k");
    expect((await threads(ravi.token)).map((t: { author: { username: string | null } }) => t.author.username)).toEqual(["asha-k", null]);
    // The feature off again: the profile is not open, so neither is its name.
    await features("discussion");
    expect((await threads(ravi.token)).map((t: { author: { username: string | null } }) => t.author.username)).toEqual([null, null]);
  });

  it("takes a username off a post for its author, and never puts one on by a change", async () => {
    await ok("PUT", asha.token, `${S}/profile`, { username: "asha-k", public: true });
    const post = await say(asha.token, "My way", { asProfile: true });
    expect(post.author.username).toBe("asha-k");
    const change = (more: object) => ok("PATCH", asha.token, `${S}/discussion-posts/${post.id}`, { body: "My way", spoiler: false, ...more });
    expect((await change({})).author.username).toBe("asha-k");
    expect((await change({ unname: true })).author).toEqual({ name: "Learner 1", username: null, team: false });
    expect((await change({ unname: false })).author.username).toBeNull();
  });

  it("pages by newest or most liked, every thread once", async () => {
    await asOwner(`INSERT INTO practice_comments (org_id, id, problem_id, learner_id, author_name, body, created_at, like_count)
      SELECT 'org-a', 't-' || n, '${problem.id}', '${asha.id}', 'Learner', 'Thread ' || n, timestamptz '2026-12-01' + (n / 3) * interval '1 microsecond', n % 4 FROM generate_series(1, 47) n`);
    for (const sort of ["new", "liked"]) {
      const seen: string[] = [];
      let next: string | null = "";
      while (next !== null) {
        const page: { threads: { id: string; likes: number }[]; next: string | null } = await ok("GET", ravi.token, `${D()}?sort=${sort}${next === "" ? "" : `&cursor=${next}`}`);
        if (sort === "liked" && next === "") expect(page.threads.slice(0, 11).every((t) => t.likes === 3)).toBe(true);
        seen.push(...page.threads.map((t) => t.id));
        next = page.next;
      }
      expect(new Set(seen).size).toBe(47);
      expect(seen).toHaveLength(47);
    }
    expect(await refused("GET", ravi.token, `${D()}?cursor=nonsense`)).toEqual([422, "invalid"]);
  });

  it("refuses a page mark that names no moment or no count", async () => {
    const mark = (...parts: unknown[]) => `${D()}?cursor=${Buffer.from(JSON.stringify(parts)).toString("base64url")}`;
    for (const url of [mark("2026-13-45 99:99:99", "a", 0), mark("2026-02-30 00:00:00", "a", 0), mark("0000-01-01 00:00:00", "a", 0), mark("2026-12-23 06:00:00", "a\u0000", 0), `${mark("2026-12-23 06:00:00", "a", 99999999999)}&sort=liked`, `${mark("2026-12-23 06:00:00", "a", -1)}&sort=liked`]) {
      expect(await refused("GET", asha.token, url)).toEqual([422, "invalid"]);
    }
    expect((await call("GET", asha.token, mark("2026-12-23 06:00:00.123456", "a", 2147483647))).statusCode).toBe(200);
  });

  it("keeps a solution on the server until the reader solved the problem or failed it three times", async () => {
    const thread = await say(asha.token, "Use a map from value to index, SECRET", { spoiler: true });
    await say(asha.token, "SECRET as a reply", { spoiler: true, parentId: thread.id });
    const read = async () => {
      const answers = await Promise.all([call("GET", ravi.token, D()), call("GET", ravi.token, `${S}/discussion-posts/${thread.id}`), call("GET", ravi.token, `${S}/problems/two-sum/comments`)]);
      return answers.map((a) => a.payload.includes("SECRET"));
    };
    expect(await read()).toEqual([false, false, false]);
    expect((await threads(ravi.token))[0]).toMatchObject({ locked: true, spoiler: true, body: null });
    expect((await threads(asha.token))[0]).toMatchObject({ locked: false, body: expect.stringContaining("SECRET") });
    for (let i = 0; i < 3; i++) await solve(ravi.id, problem.id, clock, "wrong_answer");
    expect(await read()).toEqual([true, true, false]);
    expect((await ok("GET", ravi.token, `${S}/problems/two-sum/comments`)).comments[0].body).toBe("This post has a solution. Open the new site to read it.");
  });

  it("closes on every verb while a contest with the problem runs, of either kind, and never stops a delete", async () => {
    const post = await say(asha.token, "Is there a trick?");
    const verbs = async (error: string) => {
      const one = `${S}/discussion-posts/${post.id}`;
      for (const [method, url, body, who] of [
        ["GET", D(), undefined, ravi], ["POST", D(), { body: "Yes: a map", spoiler: false, clientKey: "12345678" }, ravi], ["GET", one, undefined, ravi], ["PATCH", one, { body: "Changed", spoiler: false }, asha],
        ["PUT", `${one}/like`, { on: true }, ravi], ["POST", `${one}/report`, { reason: "rude" }, ravi], ["GET", `${S}/problems/two-sum/comments`, undefined, ravi], ["POST", `${S}/problems/two-sum/comments`, { body: "Yes: a map" }, ravi],
      ] as const) expect(await refused(method, who.token, url, body), `${method} ${url}`).toEqual([403, error]);
      expect(await refused("POST", mod, `${A}/discussion/posts/${post.id}/reply`, { body: "Yes" })).toEqual([403, error]);
    };
    await ok("POST", owner, `${A}/contests`, { title: "Weekly 1", description: "", startsAt: new Date(clock).toISOString(), endsAt: new Date(clock + 3_600_000).toISOString(), problemIds: [problem.id] });
    await verbs("contest_running");
    later(61);
    expect(await threads(ravi.token)).toHaveLength(1);
    // A proctored contest made from it.
    lanes.base.practice.liveContestProblems = async () => new Set([problem.id]);
    await verbs("contest_running");
    lanes.base.practice.liveContestProblems = async () => {
      throw new Error("no answer");
    };
    expect(await refused("GET", ravi.token, D())).toEqual([403, "contest_running"]);
    expect((await call("DELETE", asha.token, `${S}/discussion-posts/${post.id}`)).statusCode).toBe(204);
  });

  it("refuses what gives a person away, repeats, floods and links on the first day; one press is one post", async () => {
    expect(await trySay(asha.token, "Call me on 98765 43210")).toEqual([422, "personal_details"]);
    expect(await trySay(asha.token, "\u200b ")).toEqual([422, "invalid"]);
    const body = { body: "Take the answer mod 1000000007", spoiler: false, clientKey: "same-press-1" };
    const [one, two] = await Promise.all([ok("POST", asha.token, D(), body), ok("POST", asha.token, D(), body)]);
    expect(one.id).toBe(two.id);
    // The first words stay, whatever comes with the same key: the page then changes the post itself.
    expect(await ok("POST", asha.token, D(), { ...body, body: "Other words" })).toMatchObject({ id: one.id, body: body.body });
    expect(await trySay(asha.token, "Take the answer mod 1000000007")).toEqual([409, "same_again"]);
    later(5);
    for (let i = 0; i < 5; i++) await say(asha.token, `Question ${i}`);
    expect(await trySay(asha.token, "One too many")).toEqual([429, "too_many"]);
    for (let i = 6; i < 30; i++) {
      later(1);
      await say(asha.token, `Question ${i}`);
    }
    later(5);
    expect(await trySay(asha.token, "The thirty-first")).toEqual([429, "too_many"]);

    const fresh = await join("Fresh Face", { fresh: true });
    expect(await trySay(fresh.token, "See https://example.com")).toEqual([422, "invalid"]);
    for (let i = 0; i < 5; i++) await say(fresh.token, `New here ${i}`);
    later(5);
    expect(await trySay(fresh.token, "And a sixth")).toEqual([429, "too_many"]);
    const unverified = await join("No Mail", { unverified: true });
    expect(await trySay(unverified.token, "Hello all")).toEqual([403, "email_not_verified"]);
    expect((await ok("GET", unverified.token, D())).cannotPost).toEqual({ why: "email_not_verified" });
  });

  it("is liked once by each other learner, and that can be taken back", async () => {
    const post = await say(asha.token, "Sort first?");
    const like = (token: string, on: boolean) => ok("PUT", token, `${S}/discussion-posts/${post.id}/like`, { on });
    expect(await Promise.all([like(ravi.token, true), like(ravi.token, true)])).toEqual([{ likes: 1, liked: true }, { likes: 1, liked: true }]);
    expect((await threads(ravi.token))[0]).toMatchObject({ likes: 1, liked: true });
    expect(await refused("PUT", asha.token, `${S}/discussion-posts/${post.id}/like`, { on: true })).toEqual([403, "own"]);
    expect(await like(ravi.token, false)).toEqual({ likes: 0, liked: false });
    await like(ravi.token, true);
    await ok("DELETE", ravi.token, `${S}/me`);
    expect((await threads(asha.token))[0].likes).toBe(0);
  });

  it("is edited and deleted by its author alone; a deleted one leaves the page, or a mark while it has replies", async () => {
    const thread = await say(asha.token, "First words");
    expect(await refused("PATCH", ravi.token, `${S}/discussion-posts/${thread.id}`, { body: "Mine now", spoiler: false })).toEqual([404, "not_found"]);
    expect(await ok("PATCH", asha.token, `${S}/discussion-posts/${thread.id}`, { body: "Better words", spoiler: true })).toMatchObject({ body: "Better words", spoiler: true, editedAt: expect.any(String) });
    later(1);
    const reply = await say(ravi.token, "A reply", { parentId: thread.id });
    expect((await call("DELETE", ravi.token, `${S}/discussion-posts/${thread.id}`)).statusCode).toBe(404);
    expect((await call("DELETE", asha.token, `${S}/discussion-posts/${thread.id}`)).statusCode).toBe(204);
    const [mark] = await threads(asha.token);
    expect(mark).toMatchObject({ state: "deleted", body: null, spoiler: false, replies: [{ body: "A reply", author: { name: "Learner 2" } }] });
    await ok("DELETE", ravi.token, `${S}/me`);
    expect(await threads(asha.token)).toEqual([]);
    expect(reply.id).not.toBe(thread.id);
    await db.exec("RESET ROLE");
    expect((await db.query(`SELECT DISTINCT body, author_name FROM practice_comments`)).rows).toEqual([{ body: "Deleted", author_name: "Learner" }]);
  });

  it("closes to new posts when staff say so, and still shows", async () => {
    await say(asha.token, "Still here");
    await ok("PUT", mod, `${A}/social/settings`, { minMembers: 10, readOnly: true, houseRules: "Be kind.", version: 0 });
    expect(await ok("GET", ravi.token, D())).toMatchObject({ houseRules: "Be kind.", cannotPost: { why: "read_only" }, total: 1 });
    expect(await trySay(ravi.token, "No")).toEqual([403, "read_only"]);
    expect(await refused("PUT", mod, `${A}/social/settings`, { minMembers: 10, readOnly: false, houseRules: "", version: 0 })).toEqual([409, "stale"]);
  });

  describe("and its moderators", () => {
    const report = (token: string, id: string, reason: string, note = "") => call("POST", token, `${S}/discussion-posts/${id}/report`, { reason, note });
    const seenBy = async (token: string) => (await threads(token)).map((t: { state: string; body: string | null }) => [t.state, t.body]);

    it("get a post three learners reported, or one for personal details, which nobody else sees meanwhile", async () => {
      const post = await say(asha.token, "You are all wrong");
      const [meena, zoya, fresh] = [await join("Meena Shah"), await join("Zoya Khan"), await join("Fresh Face", { fresh: true })];
      expect((await report(asha.token, post.id, "rude")).statusCode).toBe(403);
      for (const who of [ravi, ravi, meena, fresh]) expect((await report(who.token, post.id, "rude", "Not kind")).statusCode).toBe(202);
      // Two that count: one learner twice is one, and an account of its first day none.
      expect(await seenBy(ravi.token)).toEqual([["up", "You are all wrong"]]);
      // Its author may not change it now.
      expect(await refused("PATCH", asha.token, `${S}/discussion-posts/${post.id}`, { body: "I said nothing", spoiler: false })).toEqual([409, "reported"]);
      expect((await threads(asha.token))[0].canEdit).toBe(false);
      await report(zoya.token, post.id, "spam");
      expect(await seenBy(ravi.token)).toEqual([]);
      expect(await seenBy(asha.token)).toEqual([["held", "You are all wrong"]]);
      expect(await ok("GET", mod, `${A}/discussion/summary`)).toMatchObject({ on: true, open: 1, held: 1, oldestAt: expect.any(String) });
      const queue = await ok("GET", mod, `${A}/discussion`);
      expect(queue.posts).toEqual([expect.objectContaining({ id: post.id, author: { learnerId: asha.id, name: "Asha Rao", team: false }, slug: "two-sum", state: "held" })]);
      expect(queue.posts[0].reports).toHaveLength(4);
      expect(JSON.stringify(queue)).not.toContain("example.com");

      // Kept: up again, and the same reports do not count twice.
      await ok("POST", mod, `${A}/discussion/posts/${post.id}/keep`);
      expect(await seenBy(ravi.token)).toHaveLength(1);
      await report(ravi.token, post.id, "rude");
      expect((await ok("GET", mod, `${A}/discussion/summary`)).open).toBe(0);

      later(1);
      const phone = await say(asha.token, "My number is nine eight seven six");
      await report(ravi.token, phone.id, "personal_details");
      expect((await threads(ravi.token)).map((t: { id: string }) => t.id)).toEqual([post.id]);
    });

    it("hide with a reason its author reads, show again, mark a spoiler, answer as the team, and every step is written down", async () => {
      const thread = await say(asha.token, "Here is my whole code");
      later(1);
      const reply = await say(ravi.token, "And mine", { parentId: thread.id });
      const M = `${A}/discussion/posts`;
      expect(await refused("POST", mod, `${M}/${thread.id}/hide`, { reason: "short" })).toEqual([400, expect.any(String)]);
      await ok("POST", mod, `${M}/${thread.id}/hide`, { reason: "It gives the answer away." });
      expect((await threads(ravi.token))[0]).toMatchObject({ state: "gone", body: null, replies: [{ body: "And mine" }] });
      expect((await threads(asha.token))[0]).toMatchObject({ state: "hidden", hiddenReason: "It gives the answer away.", body: "Here is my whole code" });
      expect(await trySay(ravi.token, "Hello?", { parentId: thread.id })).toEqual([409, "thread_closed"]);
      expect(await refused("POST", mod, `${M}/${thread.id}/reply`, { body: "See the editorial" })).toEqual([409, "thread_closed"]);
      await ok("POST", mod, `${M}/${thread.id}/show`);
      await ok("POST", mod, `${M}/${thread.id}/spoiler`, { on: true });
      later(1);
      await ok("POST", mod, `${M}/${reply.id}/reply`, { body: "See the editorial." });
      const [t] = await threads(ravi.token);
      expect(t).toMatchObject({ locked: true, replies: [{ body: "And mine" }, { author: { name: "NIT Practice team", team: true, username: null }, body: "See the editorial." }] });
      // Hiding a reply takes it off the count and the page.
      await ok("POST", mod, `${M}/${reply.id}/hide`, { reason: "It gives the answer away." });
      expect((await threads(asha.token))[0].replies).toHaveLength(1);
      await db.exec("RESET ROLE");
      const audit = (await db.query<{ action: string; detail: unknown }>(`SELECT action, detail FROM audit_log WHERE action LIKE 'learn.post%' ORDER BY at, id`)).rows;
      expect(audit.map((a) => a.action)).toEqual(["learn.post_hidden", "learn.post_shown", "learn.post_spoiler", "learn.post_replied", "learn.post_hidden"]);
      expect(JSON.stringify(audit)).not.toContain("whole code");
    });

    it("still read a reported post its author deleted, until they decide", async () => {
      const post = await say(asha.token, "Something nasty");
      await report(ravi.token, post.id, "rude");
      await call("DELETE", asha.token, `${S}/discussion-posts/${post.id}`);
      expect(await threads(asha.token)).toEqual([]);
      expect((await ok("GET", mod, `${A}/discussion`)).posts[0]).toMatchObject({ state: "deleted", body: "Something nasty" });
      await ok("POST", mod, `${A}/discussion/posts/${post.id}/keep`);
      expect((await ok("GET", mod, `${A}/discussion/posts/${post.id}`)).post.body).toBe("Deleted");
    });

    it("mute a learner for some days, who is told until when and why", async () => {
      await ok("POST", mod, `${A}/discussion/mutes`, { learnerId: asha.id, days: 7, reason: "Rude replies, again and again." });
      const res = await call("POST", asha.token, D(), { body: "Hello", spoiler: false, clientKey: "12345678" });
      expect(res.json()).toEqual({ error: "muted", message: "You cannot post until 30 December: Rude replies, again and again." });
      expect((await ok("GET", asha.token, D())).cannotPost).toEqual({ why: "muted", until: "2026-12-30T06:00:00.000Z", reason: "Rude replies, again and again." });
      const { mutes } = await ok("GET", mod, `${A}/discussion/mutes`);
      expect(mutes).toEqual([expect.objectContaining({ learnerId: asha.id, name: "Asha Rao", by: "Mo Moderator" })]);
      await ok("POST", mod, `${A}/discussion/mutes/${mutes[0].id}/lift`);
      await say(asha.token, "Back, and kinder");
    });

    it("are a Moderator or the owner, signed in with two steps, and nobody else", async () => {
      const post = await say(asha.token, "Hello");
      const urls = [["GET", `${A}/discussion`], ["GET", `${A}/discussion/summary`], ["GET", `${A}/discussion/mutes`], ["GET", `${A}/board/members`], ["GET", `${A}/social/settings`], ["POST", `${A}/discussion/posts/${post.id}/keep`]] as const;
      for (const [method, url] of urls) for (const token of [owner, mod]) expect((await call(method, token, url)).statusCode, url).toBe(200);
      for (const role of ["author", "recruiter", "viewer", "content_reviewer"] as const) {
        const token = await staffIn(`${role}@nit.test`, role, role);
        for (const [method, url] of urls) expect((await call(method, token, url)).statusCode, `${role} ${url}`).toBe(403);
        expect((await call("POST", token, `${A}/discussion/posts/${post.id}/hide`, { reason: "Not a kind reply." })).statusCode).toBe(403);
      }
      // What learners share elsewhere is a moderator's to decide too, each with its line in the audit log.
      await ok("PUT", owner, `${A}/learn-config`, { config: { ...DEFAULT_LEARN_CONFIG, peerSolutions: "on" }, version: version++ });
      const passed = await store.addSubmission(practiceLearner(ORG, asha.id), { problemId: problem.id, contestId: null, language: "cpp", answer: JSON.stringify({ kind: "code", language: "cpp", source: "int main(){}" }), status: "passed", passed: 1, total: 1, timeMs: 5, memoryKb: 900 }, new Date(clock));
      await asOwner(`INSERT INTO prep_code_shares (org_id, id, learner_id, problem_id, language, source, submission_id, listed) VALUES ('org-a', 'share-0001-abcdefgh', '${asha.id}', '${problem.id}', 'cpp', 'int main(){}', '${passed.id}', true);
        INSERT INTO prep_stories (org_id, id, learner_id, company, role, story, author_name) VALUES ('org-a', 'st-1', '${asha.id}', 'Acme', 'SDE', 'I practised daily for five months, and the rounds went as I had hoped.', 'Asha')`);
      const viewer = await staffIn("v2@nit.test", "viewer", "Vi");
      expect(await ok("GET", mod, `${A}/solutions/problems`)).toEqual({ problems: [{ id: problem.id, slug: "two-sum", title: "two-sum", listed: 1 }] });
      expect((await ok("GET", mod, `${A}/solutions?problem=${problem.id}`)).solutions).toHaveLength(1);
      expect((await ok("GET", mod, `${A}/experiences/flags`)).flagged).toEqual([]);
      expect((await ok("GET", mod, `${A}/stories?status=pending`)).stories).toHaveLength(1);
      expect(await ok("GET", mod, `${A}/discussion/summary`)).toMatchObject({ stories: { open: 1, oldestAt: expect.any(String) } });
      const steps = [["PUT", `${A}/solutions/share-0001-abcdefgh`, { hidden: true, reason: "Copied from another site." }], ["POST", `${A}/stories/st-1/decision`, { status: "rejected" }]] as const;
      for (const [method, url, body] of steps) {
        expect((await call(method, viewer, url, body)).statusCode, url).toBe(403);
        await ok(method, mod, url, body);
      }
      expect((await call("GET", viewer, `${A}/solutions/problems`)).statusCode).toBe(403);
      expect((await call("POST", mod, `${A}/experiences/none/flags`, { keep: true })).statusCode).toBe(404);
      // Publishing a write-up pays coins: that stays with those who write the site's content.
      expect((await call("POST", mod, `${A}/experiences/none/decision`, { status: "published" })).statusCode).toBe(403);
      await db.exec("RESET ROLE");
      expect((await db.query<{ action: string }>(`SELECT action FROM audit_log WHERE action LIKE 'prep.solution%' OR action LIKE 'prep.story%' ORDER BY action`)).rows.map((r) => r.action)).toEqual(["prep.solution_hidden", "prep.story_rejected"]);
      await db.exec("SET ROLE parikshaa_app");
      // Without their second step they are told that, not that it is another role's.
      await db.exec("RESET ROLE");
      await addStaff(lanes.base.identity as never, ORG, "new@nit.test", "moderator", "New Mod");
      await db.exec("SET ROLE parikshaa_app");
      expect(await refused("GET", await signIn(app, "new@nit.test"), `${A}/stories`)).toEqual([403, "two_factor_required"]);
      // A moderator has nothing else of the site's.
      for (const url of [`${A}/problems`, `${A}/learners`, `${A}/learn-config`]) expect((await call("GET", mod, url)).statusCode, url).toBe(403);
    });
  });
});

describe("a learner's name", () => {
  it("is in no answer another learner or a visitor gets, on the new pages or the old", async () => {
    await features("leaderboard", "discussion", "publicProfile");
    const secret = await join("Xanthippe Quill");
    await solve(secret.id, problem.id);
    await say(secret.token, "A question of mine");
    await prep.markLessonDone(practiceLearner(ORG, secret.id), lesson.id).catch(() => undefined);
    const contest = await ok("POST", owner, `${A}/contests`, { title: "Past", description: "", startsAt: new Date(clock - 7_200_000).toISOString(), endsAt: new Date(clock - 3_600_000).toISOString(), problemIds: [problem.id] });
    await asOwner(`INSERT INTO practice_submissions (org_id, id, learner_id, problem_id, contest_id, language, answer, status, passed, total, created_at) VALUES ('org-a', 'in-contest', '${secret.id}', '${problem.id}', '${contest.id}', 'cpp', '{}', 'passed', 1, 1, '${new Date(clock - 5_400_000).toISOString()}')`);
    const other = await join("Someone Else");
    const urls = ["/leaderboard", "/rating", `/contests/${contest.slug}`, "/board", "/problems/two-sum/comments", "/discussion/problem/two-sum", "/problems", "/problems/two-sum", "/experiences", "/progress"];
    for (const url of urls) {
      for (const who of [null, other.token]) {
        const { payload } = await call("GET", who, `${S}${url}`);
        expect(payload, url).not.toMatch(/Xanthippe|Quill/i);
      }
    }
  });
});
