import type Anthropic from "@anthropic-ai/sdk";
import type { PGlite } from "@electric-sql/pglite";
import type { FastifyInstance } from "fastify";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { DEFAULT_ENGAGE_RULES, DEFAULT_LEARN_CONFIG, LEARN_FEATURE_IDS, type LearnFeatureId, type OrgId } from "@parikshaa/core";
import { pgliteExecutor, practiceStaff, PracticeStore, readLearnerData } from "@parikshaa/store";
import type { LearnLanes } from "./learn-lanes.js";
import { addOrganisation, addStaff, bearer, enrolTotp, freshDatabase, signIn, wire } from "./testing/harness.js";

/**
 * TP2 lane A over the HTTP API (docs/learn/launch/tp2/TP2-PLAN.md §5 to §7): one streak everywhere, badges stored once, milestones,
 * and a claim from the learner to Finance and back. As `parikshaa_app`, so row-level security is live. The clock is the test's.
 */
const DAY = 86_400_000;
const START = Date.parse("2026-10-05T04:00:00Z"); // Monday, 09:30 in India
const PASSWORD = "a long enough password";
const S = "/practice/nit-practice";
const E = "/practice-admin/engagement";
const O = "/practice-admin/orders";

let clock = START;
let db: PGlite;
let app: FastifyInstance;
let lanes: LearnLanes;
let owner: string;
let finance: string;
let org: OrgId;

type Method = "GET" | "POST" | "PUT" | "DELETE";
const call = (method: Method, token: string | null, url: string, payload?: object) => app.inject({ method, url, headers: token === null ? {} : bearer(token), ...(payload === undefined ? {} : { payload }) });
async function ok(method: Method, token: string | null, url: string, payload?: object) {
  const res = await call(method, token, url, payload);
  expect(res.statusCode, `${method} ${url}: ${res.payload}`).toBeLessThan(300);
  return res.payload === "" ? null : res.json();
}
const refused = async (status: number, error: string, method: Method, token: string | null, url: string, payload?: object) => {
  const res = await call(method, token, url, payload);
  expect([res.statusCode, res.json().error], res.payload).toEqual([status, error]);
};
async function admin(sql: string, params: unknown[] = []) {
  await db.exec("RESET ROLE");
  const { rows } = await db.query<Record<string, unknown>>(sql, params);
  await db.exec("SET ROLE parikshaa_app");
  return rows;
}
async function turnOn(...features: LearnFeatureId[]) {
  const { version } = await ok("GET", owner, "/practice-admin/learn-config");
  await ok("PUT", owner, "/practice-admin/learn-config", {
    config: {
      ...DEFAULT_LEARN_CONFIG,
      screens: DEFAULT_LEARN_CONFIG.screens.map((s) => (s.id === "achievements" ? { ...s, state: "on" } : s)),
      features: Object.fromEntries(LEARN_FEATURE_IDS.map((id) => [id, features.includes(id)])),
    },
    version,
  });
}
async function signUp(email = "asha@example.com", name = "Asha") {
  const { token } = await ok("POST", null, `${S}/signup`, { name, email, password: PASSWORD });
  return { token: token as string, id: (await ok("GET", token, `${S}/me`)).id as string };
}

/** Code problems and quiz questions straight in the bank: judging code is another suite's. */
let made = 0;
async function problem(kind: "code" | "mcq" = "code", over: { difficulty?: string; tags?: string[] } = {}): Promise<string> {
  made += 1;
  const id = `p-${made}`;
  const question = kind === "code" ? { kind, stem: "Add", maxScore: 1, rubric: [], language: "python", languages: ["python"], tests: [] } : { kind, stem: "Pick", maxScore: 1, rubric: [], options: ["a", "b"], correctIndex: 1 };
  await admin(`INSERT INTO practice_problems (org_id, id, slug, title, question, difficulty, tags, position, published) VALUES ($1, $2, $2, $2, $3, $4, $5, $6, true)`, [org, id, JSON.stringify(question), over.difficulty ?? "easy", over.tags ?? [], made]);
  return id;
}
/** An accepted answer at the test's clock, told to the lanes as `afterSubmit` does. */
async function solve(who: { id: string }, problemId: string, at = clock, first = true) {
  const store = new PracticeStore(pgliteExecutor(db));
  await store.addSubmission({ orgId: org, actor: "learner", learnerId: who.id }, { problemId, contestId: null, language: "python", answer: "x", status: "passed", passed: 1, total: 1, timeMs: null, memoryKb: null }, new Date(at));
  const [brief] = await store.problemBriefsByIds(practiceStaff(org), [problemId]);
  await lanes.badges.onStep({ kind: "solve", site: (await store.siteOf(org))!, learner: (await store.learnerById(org, who.id))!, refId: problemId, first, question: brief!.kind, difficulty: brief!.difficulty, potd: false, at: new Date(clock) });
}
const streak = (token: string) => ok("GET", token, `${S}/streak`);
const kinds = async (id: string) => (await admin(`SELECT to_char(day, 'YYYY-MM-DD') AS day, kind, way FROM learn_streak_days WHERE learner_id = $1 ORDER BY day`, [id])).map((r) => `${String(r["day"]).slice(5)} ${String(r["way"] ?? r["kind"])}`);
const coins = async (id: string, rule: string) => (await admin(`SELECT key, amount FROM prep_coins WHERE learner_id = $1 AND rule = $2 ORDER BY amount`, [id, rule])).map((r) => [r["key"], Number(r["amount"])]);

beforeEach(async () => {
  clock = START;
  made = 0;
  db = await freshDatabase();
  const wired = await wire(pgliteExecutor(db), { client: {} as unknown as Anthropic, now: () => clock });
  ({ app, learnLanes: lanes } = wired);
  org = await addOrganisation(wired.identity, "org-a", "NIT");
  await addStaff(wired.identity, org, "owner@nit.test", "owner", "Ravi");
  await addStaff(wired.identity, org, "finance@nit.test", "finance", "Meena");
  await db.exec(`SET ROLE parikshaa_app`);
  owner = await signIn(app, "owner@nit.test");
  await enrolTotp(app, owner, clock);
  finance = await signIn(app, "finance@nit.test");
  await enrolTotp(app, finance, clock);
  await ok("PUT", owner, "/practice-admin/site", { slug: "nit-practice", title: "NIT", welcome: "", open: true });
});
afterEach(async () => {
  await app.close();
  await db.close();
});

describe("the streak", () => {
  it("is off, and refused, until staff turn it on; a visitor is asked to sign in", async () => {
    const asha = await signUp();
    await refused(403, "off", "GET", asha.token, `${S}/streak`);
    await refused(403, "off", "GET", asha.token, `${S}/achievements`);
    await refused(403, "off", "GET", null, `${S}/whats-new`);
    await refused(403, "off", "POST", asha.token, `${S}/rewards/streak-3/claim`);
    await refused(401, "sign_in_required", "GET", null, `${S}/streak`);
  });

  it("counts a new problem, not the same code again; the same number on every page", async () => {
    await turnOn("streakPanel");
    const asha = await signUp();
    const [a, b] = [await problem(), await problem()];
    expect(await streak(asha.token)).toMatchObject({ current: 0, todayState: "open", dayOff: { left: 2, today: true, yesterday: null }, next: { days: 3, toGo: 3 } });
    await solve(asha, a);
    clock += DAY;
    await solve(asha, a, clock, false);
    expect(await streak(asha.token)).toMatchObject({ current: 1, todayState: "open" });
    await solve(asha, b);
    const now = await streak(asha.token);
    expect(now).toMatchObject({ current: 2, longest: 2, todayState: "practised" });
    expect(now.week.map((d: { state: string }) => d.state)).toEqual(["practised", "practised", "ahead", "ahead", "ahead", "ahead", "ahead"]);
    expect(await ok("GET", asha.token, `${S}/progress`)).toMatchObject({ streak: 2, longestStreak: 2 });
    expect(await ok("GET", asha.token, `${S}/home`)).toMatchObject({ streak: 2, longestStreak: 2 });
    await turnOn("streakPanel", "publicProfile");
    await ok("PUT", asha.token, `${S}/profile`, { username: "asha", public: true });
    expect((await ok("GET", null, `${S}/u/asha`)).streak).toEqual({ current: 2, longest: 2 });
    expect(await kinds(asha.id)).toEqual(["10-05 solve", "10-06 solve"]);
  });

  it("counts a problem solved again after a week, a lesson, and five quiz questions, as the rules say", async () => {
    await turnOn("streakPanel");
    const asha = await signUp();
    const a = await problem();
    await solve(asha, a);
    clock += 7 * DAY;
    await solve(asha, a, clock, false);
    clock += DAY;
    const quiz = await Promise.all([1, 2, 3, 4, 5].map(() => 0)).then(async (l) => { const out = []; for (const _ of l) out.push(await problem("mcq")); return out; });
    for (const q of quiz.slice(0, 4)) await solve(asha, q);
    expect((await streak(asha.token)).todayState).toBe("open");
    await solve(asha, quiz[4]!);
    expect((await streak(asha.token)).todayState).toBe("practised");
    const lesson = await ok("POST", owner, "/practice-admin/lessons", { title: "Queues", body: "First in, first out.", estMinutes: 5, published: true });
    clock += DAY;
    await ok("POST", asha.token, `${S}/lessons/${lesson.slug}/done`);
    expect(await kinds(asha.id)).toEqual(["10-05 solve", "10-12 revision", "10-13 quiz", "10-14 lesson"]);
    await ok("PUT", owner, `${E}/rules`, { rules: { ...DEFAULT_ENGAGE_RULES, revision: false }, version: 0 });
    await refused(409, "stale", "PUT", owner, `${E}/rules`, { rules: DEFAULT_ENGAGE_RULES, version: 0 });
    await refused(422, "invalid", "PUT", owner, `${E}/rules`, { rules: { ...DEFAULT_ENGAGE_RULES, quizRight: 99 }, version: 1 });
    clock += 8 * DAY;
    await solve(asha, a, clock, false);
    expect((await streak(asha.token)).todayState).toBe("open");
  });

  it("belongs to the day the answer came in, though it was judged after midnight", async () => {
    await turnOn("streakPanel");
    const asha = await signUp();
    await solve(asha, await problem());
    clock = Date.parse("2026-10-06T18:31:00Z"); // 00:01 on the 7th in India
    await solve(asha, await problem(), Date.parse("2026-10-06T18:29:00Z"));
    expect(await kinds(asha.id)).toEqual(["10-05 solve", "10-06 solve"]);
    expect(await streak(asha.token)).toMatchObject({ current: 2, todayState: "open" });
  });

  it("keeps what a learner had before: the old rule for the past, without a 400-day end, and nothing announced or paid", async () => {
    await turnOn("streakPanel");
    const asha = await signUp();
    const q = await problem("mcq");
    // Twelve days in 2025 of one quiz question sent again and again, then five up to today with a day off between.
    for (let i = 0; i < 12; i += 1) await admin(`INSERT INTO practice_submissions (org_id, id, learner_id, problem_id, answer, status, passed, total, created_at) VALUES ($1, $2, $3, $4, '1', 'passed', 1, 1, $5)`, [org, `old-${i}`, asha.id, q, new Date(Date.parse("2025-03-01T06:00:00Z") + i * DAY).toISOString()]);
    for (const i of [1, 2, 4]) await admin(`INSERT INTO practice_submissions (org_id, id, learner_id, problem_id, answer, status, passed, total, created_at) VALUES ($1, $2, $3, $4, '1', 'passed', 1, 1, $5)`, [org, `new-${i}`, asha.id, q, new Date(clock - i * DAY).toISOString()]);
    await admin(`INSERT INTO prep_freezes (org_id, learner_id, day) VALUES ($1, $2, '2026-10-02')`, [org, asha.id]);
    await lanes.badges.sweep();
    expect(await streak(asha.token)).toMatchObject({ current: 3, longest: 12, newBadges: [], reached: null, next: { days: 21 } });
    expect(await coins(asha.id, "milestone")).toEqual([]);
    const held = await admin(`SELECT badge_id, source, to_char(earned_at, 'YYYY-MM-DD') AS on, seen_at IS NOT NULL AS seen FROM learn_badge_awards WHERE learner_id = $1 ORDER BY 1`, [asha.id]);
    expect(held).toEqual([
      { badge_id: "ten-in-a-row", source: "history", on: "2025-03-10", seen: true },
      { badge_id: "warm-start", source: "history", on: "2025-03-03", seen: true },
    ]);
    // Again changes nothing.
    await lanes.badges.sweep();
    expect(await admin(`SELECT count(*)::int AS n FROM learn_streak_days`)).toEqual([{ n: 16 }]);
  });

  it("takes a day off for yesterday until midnight, once, and within the month's limit", async () => {
    await turnOn("streakPanel");
    const asha = await signUp();
    await solve(asha, await problem());
    await refused(409, "limit_reached", "POST", asha.token, `${S}/streak/freeze`, { day: "today" });
    await refused(409, "limit_reached", "POST", asha.token, `${S}/streak/freeze`, { day: "yesterday" });
    clock += DAY;
    await solve(asha, await problem());
    clock += 2 * DAY;
    await solve(asha, await problem());
    expect(await streak(asha.token)).toMatchObject({ current: 1, dayOff: { left: 2, yesterday: { saves: 2 } } });
    const both = await Promise.all([1, 2].map(() => call("POST", asha.token, `${S}/streak/freeze`, { day: "yesterday" })));
    expect(both.map((r) => r.json())).toEqual([{ day: "2026-10-07", freezesLeft: 1, moved: 0 }, { day: "2026-10-07", freezesLeft: 1, moved: 0 }]);
    expect(await streak(asha.token)).toMatchObject({ current: 3, dayOff: { left: 1, yesterday: null } });
    clock += DAY;
    await ok("POST", asha.token, `${S}/streak/freeze`);
    clock += DAY;
    await refused(409, "limit_reached", "POST", asha.token, `${S}/streak/freeze`);
  });
});

describe("the streak at the edges", () => {
  it("repairs what an older server wrote without the ledger: a day solved, and a day off", async () => {
    const asha = await signUp();
    for (let i = 0; i < 4; i += 1) {
      await solve(asha, await problem());
      clock += DAY;
    }
    // 9 Oct: the older server takes the day off, and writes nothing in the ledger.
    await admin(`INSERT INTO prep_freezes (org_id, learner_id, day) VALUES ($1, $2, '2026-10-09')`, [org, asha.id]);
    clock += DAY;
    await solve(asha, await problem());
    expect((await ok("GET", asha.token, `${S}/home`)).streak).toBe(1);
    expect(await lanes.badges.streak.repair(org, "2026-10-05")).toBe(1);
    expect(await kinds(asha.id)).toEqual(["10-05 solve", "10-06 solve", "10-07 solve", "10-08 solve", "10-09 day_off", "10-10 solve"]);
    expect((await ok("GET", asha.token, `${S}/home`)).streak).toBe(5);
    expect(await lanes.badges.streak.repair(org, "2026-10-05")).toBe(0);
    // The hourly sweep does the same for the last two days, and a day staff took out stays out.
    clock += DAY;
    await admin(`INSERT INTO prep_freezes (org_id, learner_id, day) VALUES ($1, $2, '2026-10-11')`, [org, asha.id]);
    clock += DAY;
    await lanes.badges.sweep();
    expect((await kinds(asha.id)).at(-1)).toBe("10-11 day_off");
    await ok("POST", owner, `${E}/learners/${asha.id}/streak-day`, { day: "2026-10-11", to: "remove", reason: "Taken by mistake, asked by mail" });
    expect(await lanes.badges.streak.repair(org, "2026-10-05")).toBe(0);
    expect((await kinds(asha.id)).at(-1)).toBe("10-11 removed");
  });

  it("leaves the ledger alone with ENGAGE_WORKER=off", async () => {
    const asha = await signUp();
    process.env["ENGAGE_WORKER"] = "off";
    try {
      await lanes.badges.sweep();
      expect(await admin(`SELECT 1 FROM learn_streaks WHERE learner_id = $1`, [asha.id])).toEqual([]);
    } finally {
      delete process.env["ENGAGE_WORKER"];
    }
    await lanes.badges.sweep();
    expect(await admin(`SELECT 1 FROM learn_streaks WHERE learner_id = $1`, [asha.id])).toHaveLength(1);
  });

  it("tells home whether today counts already, so no page offers a day off it would refuse", async () => {
    const asha = await signUp();
    expect(await ok("GET", asha.token, `${S}/home`)).toMatchObject({ todayKept: false, frozenToday: false });
    await solve(asha, await problem());
    expect(await ok("GET", asha.token, `${S}/home`)).toMatchObject({ todayKept: true, frozenToday: false });
    clock += DAY;
    expect(await ok("GET", asha.token, `${S}/home`)).toMatchObject({ todayKept: false });
    await ok("POST", asha.token, `${S}/streak/freeze`);
    expect(await ok("GET", asha.token, `${S}/home`)).toMatchObject({ todayKept: true, frozenToday: true });
  });

  it("offers a day off for yesterday from yesterday's month", async () => {
    await turnOn("streakPanel");
    clock = Date.parse("2026-10-27T04:00:00Z");
    const [asha, ravi] = [await signUp(), await signUp("ravi@example.com", "Ravi")];
    await solve(ravi, await problem());
    for (const day of [28, 29]) {
      clock = Date.parse(`2026-10-${day}T04:00:00Z`);
      await ok("POST", asha.token, `${S}/streak/freeze`);
    }
    clock = Date.parse("2026-10-30T04:00:00Z");
    for (const who of [asha, ravi]) await solve(who, await problem());
    // 31 October missed. Asha took October's two days off; Ravi took none.
    clock = Date.parse("2026-11-01T04:00:00Z");
    expect((await streak(asha.token)).dayOff).toMatchObject({ left: 2, yesterday: null });
    await refused(409, "limit_reached", "POST", asha.token, `${S}/streak/freeze`, { day: "yesterday" });
    expect((await streak(ravi.token)).dayOff).toMatchObject({ left: 2, yesterday: { saves: 1 } });
    // November's own used up: October's still saves October's day.
    await admin(`INSERT INTO prep_freezes (org_id, learner_id, day) VALUES ($1, $2, '2026-11-28'), ($1, $2, '2026-11-29')`, [org, ravi.id]);
    expect((await streak(ravi.token)).dayOff).toMatchObject({ left: 0, yesterday: { saves: 1 } });
    await ok("POST", ravi.token, `${S}/streak/freeze`, { day: "yesterday" });
  });

  it("starts on the day of joining in India, not in London", async () => {
    await turnOn("streakPanel");
    const asha = await signUp();
    await admin(`UPDATE learners SET created_at = '2026-10-07T19:00:00Z' WHERE id = $1`, [asha.id]);
    clock = Date.parse("2026-10-07T19:30:00Z"); // Thursday 8 October, 01:00 in India
    expect((await streak(asha.token)).week.slice(0, 5).map((d: { state: string }) => d.state)).toEqual(["before", "before", "before", "open", "ahead"]);
  });
});

describe("coins", () => {
  const lessons = async (n: number) => {
    const made = [];
    for (let i = 0; i < n; i += 1) made.push(await ok("POST", owner, "/practice-admin/lessons", { title: `Lesson ${i}`, body: "Read me.", estMinutes: 5, published: true }));
    return made as { id: string; slug: string }[];
  };
  const track = (title: string, items: { id: string }[]) => ok("POST", owner, "/practice-admin/tracks", { title, description: "", published: true, modules: [{ title: "One", items: items.map((l) => ({ lessonId: l.id, estMinutes: 5 })) }] });
  const paid = async (id: string) => Object.fromEntries((await admin(`SELECT rule, sum(amount)::int AS n FROM prep_coins WHERE learner_id = $1 GROUP BY rule`, [id])).map((r) => [r["rule"], r["n"]]));
  const done = (token: string, slug: string) => ok("POST", token, `${S}/lessons/${slug}/done`);

  it("stop at the day's cap, whatever comes at once", async () => {
    const { version } = await ok("GET", owner, "/practice-admin/learn-config");
    await ok("PUT", owner, "/practice-admin/learn-config", { config: { ...DEFAULT_LEARN_CONFIG, coins: { ...DEFAULT_LEARN_CONFIG.coins, dailyCap: 12 } }, version });
    const all = await lessons(5);
    const asha = await signUp();
    await Promise.all(all.map((l) => done(asha.token, l.slug)));
    expect(await paid(asha.id)).toEqual({ lesson: 12 });
  });

  it("for a module wait 30 minutes from its first item, and for a track 7 days of something new", async () => {
    const all = await lessons(9);
    await track("Basics", all.slice(0, 8));
    const asha = await signUp();
    for (const l of all.slice(0, 8)) await done(asha.token, l.slug);
    expect(await paid(asha.id)).toEqual({ lesson: 40 });
    clock += 30 * 60_000;
    await done(asha.token, all[8]!.slug);
    expect(await paid(asha.id)).toEqual({ lesson: 45, module: 100 });
    for (let i = 0; i < 6; i += 1) {
      expect((await paid(asha.id))["track"]).toBeUndefined();
      clock += DAY;
      await solve(asha, await problem());
      await ok("GET", asha.token, `${S}/home`);
    }
    expect(await paid(asha.id)).toMatchObject({ module: 100, track: 1000 });
    await ok("GET", asha.token, `${S}/home`);
    expect(await paid(asha.id)).toMatchObject({ module: 100, track: 1000 });
  });

  it("for a short track wait only for as many days as it has items", async () => {
    const [one] = await lessons(1);
    await track("Short", [one!]);
    const asha = await signUp();
    await done(asha.token, one!.slug);
    clock += 30 * 60_000;
    expect((await ok("GET", asha.token, `${S}/home`)).coins).toBe(5 + 1 + 100 + 1000);
  });
});

describe("milestones", () => {
  it("pay once, at once, and never again; a day off they give is used after the month's own", async () => {
    await turnOn("streakPanel");
    await ok("PUT", owner, `${E}/milestones/streak-3`, { milestone: { days: 3, title: "3 days", line: "", translations: {}, coins: 10, daysOff: 1, badgeId: "first-contest", itemId: null, claimDays: null, enabled: true }, version: 1 });
    const asha = await signUp();
    for (let i = 0; i < 3; i += 1) {
      if (i > 0) clock += DAY;
      const p = await problem();
      // Twice at once, as two servers would.
      await Promise.all([solve(asha, p), solve(asha, p, clock + 1, false)]);
    }
    expect(await coins(asha.id, "milestone")).toEqual([["milestone:streak-3", 10]]);
    expect(await streak(asha.token)).toMatchObject({ current: 3, reached: { days: 3, coins: 10, daysOff: 1 }, dayOff: { left: 3, extra: 1 }, next: { days: 10, toGo: 7 } });
    expect((await streak(asha.token)).newBadges.map((b: { id: string }) => b.id).sort()).toEqual(["first-contest", "first-pass", "warm-start"]);
    // Lost and reached again: nothing more.
    clock += 5 * DAY;
    for (let i = 0; i < 3; i += 1) {
      await solve(asha, await problem());
      clock += DAY;
    }
    expect(await coins(asha.id, "milestone")).toHaveLength(1);
    for (const left of [2, 1, 0]) {
      expect((await ok("POST", asha.token, `${S}/streak/freeze`)).freezesLeft).toBe(left);
      clock += DAY;
    }
    await refused(409, "limit_reached", "POST", asha.token, `${S}/streak/freeze`);
    // Reached by a streak: its days stay, its coins may change.
    const same = { title: "3 days", line: "", translations: {}, coins: 20, daysOff: 0, badgeId: null, itemId: null, claimDays: null, enabled: true };
    await refused(409, "limit_reached", "PUT", owner, `${E}/milestones/streak-3`, { milestone: { ...same, days: 4 }, version: 2 });
    await ok("PUT", owner, `${E}/milestones/streak-3`, { milestone: { ...same, days: 3 }, version: 2 });
  });

  it("a module or a visit that pays nothing does not fail the learner", async () => {
    const { version } = await ok("GET", owner, "/practice-admin/learn-config");
    await ok("PUT", owner, "/practice-admin/learn-config", { config: { ...DEFAULT_LEARN_CONFIG, coins: { ...DEFAULT_LEARN_CONFIG.coins, module: 0, track: 0, checkin: 0 } }, version });
    const lesson = await ok("POST", owner, "/practice-admin/lessons", { title: "Queues", body: "First in, first out.", estMinutes: 5, published: true });
    await ok("POST", owner, "/practice-admin/tracks", { title: "Basics", description: "", published: true, modules: [{ title: "One", items: [{ lessonId: lesson.id, estMinutes: 5 }] }] });
    const asha = await signUp();
    expect((await call("POST", asha.token, `${S}/lessons/${lesson.slug}/done`)).statusCode).toBe(200);
    expect((await call("GET", asha.token, `${S}/home`)).statusCode).toBe(200);
  });
});

describe("badges", () => {
  it("are earned once, shown by group with progress, marked seen, and kept when a rule changes", async () => {
    await turnOn("streakPanel");
    const asha = await signUp();
    await solve(asha, await problem("code", { difficulty: "hard" }));
    const view = await ok("GET", asha.token, `${S}/achievements?textLang=hi-Latn`);
    expect(view.groups.map((g: { id: string; earned: number; total: number }) => [g.id, g.earned, g.total])).toEqual([["consistency", 0, 6], ["solving", 2, 8], ["courses", 0, 4], ["taking-part", 0, 6]]);
    const solving = view.groups[1].badges;
    expect(solving[0]).toMatchObject({ id: "first-pass", title: "Pehla pass", state: "earned", isNew: true });
    expect(solving[1]).toMatchObject({ id: "fifteen-down", state: "started", have: 1, need: 15, unit: "problems" });
    await ok("POST", asha.token, `${S}/achievements/seen`, { ids: ["first-pass"] });
    expect((await streak(asha.token)).newBadges.map((b: { id: string }) => b.id)).toEqual(["first-hard-one"]);
    const { badges } = await ok("GET", owner, `${E}/badges`);
    const first = badges.find((b: { id: string }) => b.id === "first-pass");
    expect(first).toMatchObject({ holders: 1, builtin: true });
    const { category, title, line, translations, art, tone } = first;
    const saved = await ok("PUT", owner, `${E}/badges/first-pass`, { badge: { category, title, line, translations, art, tone, rule: { type: "solved", count: 5 }, enabled: true }, version: 1 });
    expect(saved.version).toBe(2);
    await refused(409, "stale", "PUT", owner, `${E}/badges/first-pass`, { badge: { category, title, line, translations, art, tone, rule: { type: "solved", count: 5 }, enabled: true }, version: 1 });
    await refused(422, "invalid", "PUT", owner, `${E}/badges/first-pass`, { badge: { category, title, line, translations, art, tone, rule: { type: "solved", count: 0 }, enabled: true }, version: 2 });
    expect((await ok("GET", asha.token, `${S}/achievements`)).groups[1].badges[0].state).toBe("earned");
  });

  it("one staff add reaches learners who already meet it with the sweep; a quiz question is no problem solved", async () => {
    await turnOn("streakPanel");
    const asha = await signUp();
    await solve(asha, await problem("code", { tags: ["Graphs"] }));
    await solve(asha, await problem("mcq", { tags: ["Graphs"] }));
    const badge = (count: number) => ({ category: "solving", title: `Graph ${count}`, line: "Graph problems", translations: {}, art: "graph", tone: "pen", rule: { type: "solved", count, tag: "graphs" }, enabled: true });
    expect((await ok("POST", owner, `${E}/badges`, { badge: badge(1) })).id).toBe("graph-1");
    await ok("POST", owner, `${E}/badges`, { badge: badge(2) });
    await lanes.badges.sweep();
    expect((await streak(asha.token)).newBadges.map((b: { id: string }) => b.id)).toEqual(["first-pass", "graph-1"]);
    const ids = (await ok("GET", owner, `${E}/badges`)).badges.filter((b: { category: string }) => b.category === "solving").map((b: { id: string }) => b.id);
    await ok("PUT", owner, `${E}/badge-order`, { category: "solving", ids: [...ids].reverse() });
    expect((await ok("GET", asha.token, `${S}/achievements`)).groups[1].badges[0].id).toBe("graph-2");
    await refused(409, "limit_reached", "PUT", owner, `${E}/badge-order`, { category: "solving", ids: ids.slice(1) });
  });

  it("for the day's problem need it to have been the day's when it was solved, not put there afterwards", async () => {
    await turnOn("streakPanel");
    const asha = await signUp();
    const [first, second] = [await problem(), await problem()];
    await solve(asha, first);
    clock += DAY;
    await ok("PUT", owner, "/practice-admin/potd/2026-10-05", { problemId: first });
    await ok("PUT", owner, "/practice-admin/potd/2026-10-06", { problemId: second });
    const potd = async () => (await ok("GET", asha.token, `${S}/achievements`)).groups.flatMap((g: { badges: { id: string }[] }) => g.badges).find((b: { id: string }) => b.id === "on-the-day");
    expect(await potd()).toMatchObject({ state: "open", have: 0 });
    clock += 60_000;
    await solve(asha, second);
    expect(await potd()).toMatchObject({ state: "earned" });
  });

  it("for a course come with its last item, though a module pays nothing; home names the nearest one", async () => {
    await turnOn("streakPanel");
    const { version, config } = await ok("GET", owner, "/practice-admin/learn-config");
    await ok("PUT", owner, "/practice-admin/learn-config", { config: { ...config, coins: { ...DEFAULT_LEARN_CONFIG.coins, module: 0, track: 0 } }, version });
    const lesson = await ok("POST", owner, "/practice-admin/lessons", { title: "Queues", body: "First in, first out.", estMinutes: 5, published: true });
    const p = await problem();
    await ok("POST", owner, "/practice-admin/tracks", { title: "Basics", description: "", published: true, modules: [{ title: "One", items: [{ lessonId: lesson.id, estMinutes: 5 }, { problemId: p }] }] });
    await admin(`INSERT INTO learn_catalog_nodes (org_id, id, kind, slug, title, source, position, published, updated_by) VALUES ($1, 'n-basics', 'course', 'basics-course', 'Basics', '{"type": "track", "track": "basics", "from": null, "to": null}', 99, true, 'Test')`, [org]);
    const asha = await signUp();
    const news = async () => (await streak(asha.token)).newBadges.map((b: { id: string }) => b.id);
    await ok("POST", asha.token, `${S}/lessons/${lesson.slug}/done`);
    expect(await news()).not.toContain("course-closed");
    await solve(asha, p);
    expect(await news()).toContain("course-closed");
    expect((await ok("GET", asha.token, `${S}/achievements/next?textLang=hi-Latn`)).badge).toMatchObject({ have: 1, unit: expect.any(String) });
  });

  it("staff give one and take it back, with a reason, on the audit log; a rule does not give back what they took", async () => {
    await turnOn("streakPanel");
    const asha = await signUp();
    await solve(asha, await problem());
    const at = `${E}/learners/${asha.id}`;
    await refused(400, "invalid_request", "POST", owner, `${at}/badges`, { badgeId: "top-three", reason: "short" });
    await ok("POST", owner, `${at}/badges`, { badgeId: "top-three", reason: "Won the campus round in person" });
    await refused(409, "limit_reached", "POST", owner, `${at}/badges`, { badgeId: "top-three", reason: "Won the campus round in person" });
    const part = (await ok("GET", asha.token, `${S}/achievements`)).groups[3].badges.find((b: { id: string }) => b.id === "top-three");
    expect(part).toMatchObject({ state: "earned", reason: "Won the campus round in person" });
    await ok("POST", owner, `${at}/badges/first-pass/take-back`, { reason: "The answer was someone else's" });
    await solve(asha, await problem());
    await lanes.badges.sweep();
    expect((await ok("GET", asha.token, `${S}/achievements`)).groups[1].earned).toBe(0);
    await ok("POST", owner, `${at}/badges`, { badgeId: "first-pass", reason: "Checked again: it was their own" });
    expect((await ok("GET", owner, at)).badges.map((b: { badgeId: string; source: string }) => [b.badgeId, b.source])).toEqual([["first-pass", "staff"], ["top-three", "staff"]]);
    expect((await lanes.badges.earned(org, asha.id, "hi-Latn")).map((b) => b.title).sort()).toEqual(["Pehla pass", "Top teen"]);
    const log = (await admin(`SELECT action FROM audit_log WHERE action LIKE 'learn.badge%' ORDER BY action`)).map((r) => r["action"]);
    expect(log).toEqual(["learn.badge_given", "learn.badge_given", "learn.badge_taken_back"]);
  });
});

describe("staff's corrections", () => {
  it("count, keep, take out and put back a day, reach a milestone, and are shown to the learner", async () => {
    await turnOn("streakPanel");
    const asha = await signUp();
    await solve(asha, await problem());
    clock += 2 * DAY;
    await solve(asha, await problem());
    const at = `${E}/learners/${asha.id}/streak-day`;
    const reason = "The site was down that evening";
    await refused(422, "invalid", "POST", owner, at, { day: "2026-10-07", to: "count", reason });
    await ok("POST", owner, at, { day: "2026-10-06", to: "count", reason });
    expect(await streak(asha.token)).toMatchObject({ current: 3, fixed: { day: "2026-10-06", note: reason }, reached: { days: 3 } });
    expect(await coins(asha.id, "milestone")).toEqual([["milestone:streak-3", 10]]);
    await ok("POST", owner, at, { day: "2026-10-06", to: "keep", reason });
    expect(await streak(asha.token)).toMatchObject({ current: 2 });
    await ok("POST", owner, at, { day: "2026-10-05", to: "remove", reason });
    expect(await streak(asha.token)).toMatchObject({ current: 1 });
    await ok("POST", owner, at, { day: "2026-10-05", to: "restore", reason });
    expect(await kinds(asha.id)).toEqual(["10-05 solve", "10-06 staff_kept", "10-07 solve"]);
    // A repair keeps what staff set.
    await lanes.badges.sweep();
    expect(await kinds(asha.id)).toEqual(["10-05 solve", "10-06 staff_kept", "10-07 solve"]);
    expect((await ok("GET", owner, `${E}/learners?q=asha`)).learners).toEqual([{ id: asha.id, name: "Asha", email: "asha@example.com" }]);
    expect(await coins(asha.id, "milestone")).toHaveLength(1);
  });

  it("are the owner's alone, and never for their own learner account", async () => {
    const mine = await signUp("owner@nit.test", "Ravi");
    await refused(409, "limit_reached", "POST", owner, `${E}/learners/${mine.id}/badges`, { badgeId: "top-three", reason: "Because I would like to" });
    for (const url of [`${E}/badges`, `${E}/milestones`, `${E}/learners?q=ra`, `${E}/learners/${mine.id}`]) await refused(403, "forbidden", "GET", finance, url);
    const unenrolled = await signIn(app, "owner@nit.test").catch(() => null);
    expect(unenrolled).toBeNull();
  });
});

describe("a claim", () => {
  const address = { name: "Asha R", lines: "12 Lake Road", city: "Trichy", state: "Tamil Nadu", pin: "620015", phone: "", agrees: true };
  async function reached(kind: "physical" | "digital" | "plus" = "physical", stock: number | null = 1) {
    await turnOn("streakPanel", "rewards");
    const item = await ok("POST", owner, `${E}/items`, { title: "Notebook", description: "", kind, stock, plusDays: kind === "plus" ? 30 : 0 });
    const m = await ok("POST", owner, `${E}/milestones`, { milestone: { days: 2, title: "A notebook", line: "Two days", translations: { "hi-Latn": { title: "Ek notebook", line: "Do din" } }, coins: 0, daysOff: 0, badgeId: null, itemId: item.id, claimDays: 5, enabled: true } });
    const people = [];
    for (const [email, name] of [["asha@example.com", "Asha"], ["ravi@example.com", "Ravi"]] as const) people.push(await signUp(email, name));
    for (let i = 0; i < 2; i += 1) {
      clock += DAY;
      for (const who of people) await solve(who, await problem());
    }
    return { m: m.id as string, item: item.id as string, asha: people[0]!, ravi: people[1]! };
  }
  const verify = (id: string) => admin(`UPDATE learners SET email_verified_at = now(), created_at = '2026-09-01' WHERE id = $1`, [id]);
  const path = async (token: string, id: string) => (await ok("GET", token, `${S}/rewards`)).milestones.find((m: { id: string }) => m.id === id);

  it("goes from being checked to approved, an address, and sent; the address is seen once, on the log, and forgotten", async () => {
    const { m, asha } = await reached();
    await refused(403, "email_not_verified", "POST", asha.token, `${S}/rewards/${m}/claim`);
    await admin(`UPDATE learners SET email_verified_at = now(), created_at = $2 WHERE id = $1`, [asha.id, new Date(clock - 2 * DAY).toISOString()]);
    await refused(403, "too_new", "POST", asha.token, `${S}/rewards/${m}/claim`);
    await verify(asha.id);
    await refused(404, "not_found", "POST", asha.token, `${S}/rewards/streak-10/claim`);
    const claim = await ok("POST", asha.token, `${S}/rewards/${m}/claim`);
    expect(claim).toMatchObject({ state: "checking", needsAddress: false });
    await refused(409, "limit_reached", "POST", asha.token, `${S}/rewards/${m}/claim`);
    await refused(409, "limit_reached", "PUT", asha.token, `${S}/rewards/claims/${claim.id}/address`, address);

    // Finance: the queue and how the streak was kept, without an address anywhere.
    const { orders, counts } = await ok("GET", finance, O);
    expect(orders).toMatchObject([{ id: claim.id, learnerName: "Asha", title: "Notebook", state: "checking", source: "milestone", hasAddress: false }]);
    expect(counts).toEqual({ check: 1, send: 0 });
    expect(await ok("GET", finance, `${O}/${claim.id}`)).toMatchObject({ ways: { solve: 2 }, learner: { verified: true }, streak: { current: 2 } });
    await refused(409, "limit_reached", "POST", finance, `${O}/${claim.id}/sent`, {});
    await ok("POST", finance, `${O}/${claim.id}/approve`);
    await refused(409, "limit_reached", "POST", finance, `${O}/${claim.id}/approve`);
    await refused(409, "limit_reached", "POST", finance, `${O}/${claim.id}/sent`, {});

    // Rewards switched off: a claim under way still gets its address.
    await turnOn("streakPanel");
    expect(await ok("GET", asha.token, `${S}/achievements`)).toMatchObject({ openClaims: 1, tabs: { rewards: false } });
    expect((await ok("GET", asha.token, `${S}/rewards?textLang=hi-Latn`)).milestones).toMatchObject([{ id: m, title: "Ek notebook", claim: { state: "approved", needsAddress: true } }]);
    await refused(400, "invalid_request", "PUT", asha.token, `${S}/rewards/claims/${claim.id}/address`, { ...address, pin: "012" });
    expect(await ok("PUT", asha.token, `${S}/rewards/claims/${claim.id}/address`, address)).toMatchObject({ needsAddress: false });
    expect((await ok("GET", finance, `${O}?view=send`)).orders[0]).toMatchObject({ hasAddress: true });
    expect((await ok("POST", finance, `${O}/${claim.id}/address`)).address).toContain("620015");
    await ok("POST", finance, `${O}/${claim.id}/sent`, { courier: "India Post", tracking: "EX123" });
    await ok("POST", finance, `${O}/${claim.id}/tracking`, { courier: "India Post", tracking: "EX124" });
    const log = JSON.stringify(await admin(`SELECT action, detail FROM audit_log WHERE action LIKE 'learn.order%' ORDER BY action`));
    expect(log).toContain("learn.order_address_viewed");
    expect(log).not.toMatch(/Lake Road|EX12|620015/);
    expect(JSON.stringify((await ok("GET", finance, `${O}?view=sent`)).orders)).not.toContain("Lake Road");

    clock += 29 * DAY;
    await lanes.badges.sweep();
    expect(await admin(`SELECT address <> '' AS kept, tracking FROM prep_store_orders`)).toEqual([{ kept: true, tracking: "EX124" }]);
    clock += 2 * DAY;
    await lanes.badges.sweep();
    expect(await admin(`SELECT address, tracking, courier FROM prep_store_orders`)).toEqual([{ address: "", tracking: null, courier: null }]);
  });

  it("the last one goes to one of two; taking it back puts it on the shelf; a refusal says why and may be opened again", async () => {
    const { m, item, asha, ravi } = await reached();
    await verify(asha.id);
    await verify(ravi.id);
    const both = await Promise.all([asha, ravi].map((w) => call("POST", w.token, `${S}/rewards/${m}/claim`)));
    expect(both.map((r) => r.statusCode).sort()).toEqual([201, 409]);
    const winner = both[0]!.statusCode === 201 ? asha : ravi;
    const other = winner === asha ? ravi : asha;
    const id = both.find((r) => r.statusCode === 201)!.json().id as string;
    const stock = async () => Number((await admin(`SELECT stock FROM prep_store_items WHERE id = $1`, [item]))[0]!["stock"]);
    expect(await stock()).toBe(0);
    expect((await path(other.token, m)).item.available).toBe(false);
    await refused(404, "not_found", "DELETE", other.token, `${S}/rewards/claims/${id}`);
    // The learner takes it back while Finance approves: one wins, and the stock goes back at most once.
    const race = await Promise.all([call("DELETE", winner.token, `${S}/rewards/claims/${id}`), call("POST", finance, `${O}/${id}/refuse`, { reason: "The streak was kept by a script" })]);
    expect(race.map((r) => r.statusCode < 300).filter(Boolean)).toHaveLength(1);
    expect(await stock()).toBe(1);
    const state = (await path(winner.token, m)).claim;
    if (state === null) await ok("POST", finance, `${O}/${(await ok("POST", winner.token, `${S}/rewards/${m}/claim`)).id}/refuse`, { reason: "The streak was kept by a script" });
    expect((await path(winner.token, m)).claim).toMatchObject({ state: "refused", reason: "The streak was kept by a script" });
    await refused(409, "limit_reached", "POST", winner.token, `${S}/rewards/${m}/claim`);
    const refusedId = (await path(winner.token, m)).claim.id;
    await ok("POST", finance, `${O}/${refusedId}/reopen`);
    expect(await stock()).toBe(0);
    expect((await path(winner.token, m)).claim.state).toBe("checking");
    expect(await admin(`SELECT count(*)::int AS n FROM prep_coins WHERE rule = 'store_refund'`)).toEqual([{ n: 0 }]);
    // Refused again, and then the account is deleted: nothing is opened for someone who is not there.
    await ok("POST", finance, `${O}/${refusedId}/refuse`, { reason: "The streak was kept by a script" });
    await ok("DELETE", winner.token, `${S}/me`, { password: PASSWORD });
    await refused(409, "limit_reached", "POST", finance, `${O}/${refusedId}/reopen`);
    expect(await stock()).toBe(1);
  });

  it("a day or a time the calendar does not have is refused, not a fault", async () => {
    const asha = await signUp();
    for (const day of ["2026-11-31", "2026-13-01"]) expect((await call("POST", owner, `${E}/learners/${asha.id}/streak-day`, { day, to: "count", reason: "A day that is not there" })).statusCode).toBe(400);
    for (const cursor of ["1~x", "2026-10-05~x", "x"]) await refused(422, "invalid", "GET", finance, `${O}?view=check&cursor=${encodeURIComponent(cursor)}`);
    const window = { name: "Streaks", slides: [{ title: "Your streak", body: "See it at the top.", art: "flame" }], audience: "signed_in", startsAt: "1", endsAt: null, enabled: true };
    await refused(422, "invalid", "POST", owner, "/practice-admin/whats-new", { window });
  });

  it("is over after its days, and an item that gives itself is given at once", async () => {
    const { m, asha, ravi } = await reached("plus", null);
    await verify(asha.id);
    await verify(ravi.id);
    expect(await ok("POST", asha.token, `${S}/rewards/${m}/claim`)).toMatchObject({ state: "sent" });
    expect(await admin(`SELECT count(*)::int AS n FROM prep_plus WHERE learner_id = $1`, [asha.id])).toEqual([{ n: 1 }]);
    clock += 6 * DAY;
    await refused(409, "limit_reached", "POST", ravi.token, `${S}/rewards/${m}/claim`);
    // Its days and item are fixed now; the coin store never lists it.
    await refused(409, "limit_reached", "PUT", owner, `${E}/milestones/${m}`, { milestone: { days: 5, title: "A notebook", line: "", translations: {}, coins: 5, daysOff: 0, badgeId: null, itemId: null, claimDays: null, enabled: true }, version: 1 });
    expect((await ok("GET", asha.token, `${S}/store`)).items).toEqual([]);
    expect((await ok("GET", owner, "/practice-admin/store/items")).items).toEqual([]);
  });

  it("goes with the account: the stock back, no address, and everything in the download until then", async () => {
    const { m, item, asha } = await reached();
    await verify(asha.id);
    const claim = await ok("POST", asha.token, `${S}/rewards/${m}/claim`);
    await ok("POST", finance, `${O}/${claim.id}/approve`);
    await ok("PUT", asha.token, `${S}/rewards/claims/${claim.id}/address`, address);
    const sql = pgliteExecutor(db);
    const read = () => sql.transaction((tx) => readLearnerData(tx, org, asha.id), { "parikshaa.org_id": org, "parikshaa.actor": "staff", "parikshaa.attempt_id": "", "parikshaa.learner_id": "" });
    expect((await read())["badges"]).toMatchObject({ streak: { current: 2 }, orders: [{ title: "Notebook", address: expect.stringContaining("Lake Road") }], days: [{ kind: "practice" }, { kind: "practice" }] });
    await ok("DELETE", asha.token, `${S}/me`, { password: PASSWORD });
    for (const table of ["learn_streak_days", "learn_streaks", "learn_badge_awards", "learn_milestones_reached"]) expect(await admin(`SELECT count(*)::int AS n FROM ${table} WHERE learner_id = $1`, [asha.id]), table).toEqual([{ n: 0 }]);
    expect(await admin(`SELECT status, address FROM prep_store_orders`)).toEqual([{ status: "cancelled", address: "" }]);
    expect(await admin(`SELECT stock FROM prep_store_items WHERE id = $1`, [item])).toEqual([{ stock: 1 }]);
  });
});

describe("What's new", () => {
  const window = { name: "Streaks", slides: [{ title: "Your streak", body: "See it at the top.", art: "flame" }], audience: "signed_in", startsAt: null, endsAt: null, enabled: true };
  it("shows the newest window once to each learner, to the audience staff chose, while it is on", async () => {
    await turnOn("whatsNew");
    const made = await ok("POST", owner, "/practice-admin/whats-new", { window });
    const asha = await signUp();
    const read = async (token: string | null) => (await ok("GET", token, `${S}/whats-new`)).window;
    expect(await read(null)).toBeNull();
    expect(await read(asha.token)).toEqual({ id: made.id, slides: window.slides });
    await ok("POST", asha.token, `${S}/whats-new/${made.id}/seen`);
    await ok("POST", asha.token, `${S}/whats-new/${made.id}/seen`);
    expect(await read(asha.token)).toBeNull();
    const second = await ok("POST", owner, "/practice-admin/whats-new", { window: { ...window, audience: "all", startsAt: new Date(clock + DAY).toISOString() } });
    expect(await read(null)).toBeNull();
    clock += 2 * DAY;
    expect((await read(null)).id).toBe(second.id);
    await refused(409, "stale", "PUT", owner, `/practice-admin/whats-new/${second.id}`, { window, version: 9 });
    await refused(422, "invalid", "POST", owner, "/practice-admin/whats-new", { window: { ...window, slides: [] } });
    await ok("DELETE", owner, `/practice-admin/whats-new/${second.id}`);
    expect(await read(null)).toBeNull();
    await refused(403, "forbidden", "GET", finance, "/practice-admin/whats-new");
  });
});
