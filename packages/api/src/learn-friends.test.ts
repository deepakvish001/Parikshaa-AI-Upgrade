import type Anthropic from "@anthropic-ai/sdk";
import type { PGlite } from "@electric-sql/pglite";
import type { FastifyInstance } from "fastify";
import { afterAll, beforeAll, beforeEach, describe, expect, it } from "vitest";
import { DEFAULT_LEARN_CONFIG, EMPTY_PROBLEM_EXTRAS, messageText, type BattleBoard, type BattleView, type CodeQuestion, type FriendReport, type FriendsBell, type FriendsPage, type FriendTalk, type OrgId } from "@parikshaa/core";
import type { CodeRunner, RunRequest, RunResult } from "@parikshaa/runner";
import { learnScoped, pgliteExecutor, PracticeStore, practiceStaff, readLearnerData } from "@parikshaa/store";
import type { LearnLanes } from "./learn-lanes.js";
import type { PushMessage } from "./push.js";
import { addOrganisation, addStaff, bearer, enrolTotp, freshDatabase, signIn, wire } from "./testing/harness.js";

/**
 * Friends in Battles over the HTTP API, as `parikshaa_app`, so row-level security is live: the leaderboard; asking,
 * saying yes, ending it and blocking; messages, who may write and when; a battle offered to a friend and the bell that
 * tells of it; reports; and what goes with an account.
 */
const S = "/practice/nit-practice";
const B = `${S}/battles`;
const F = `${B}/friends`;
let now = Date.parse("2027-01-04T10:00:00Z");
const after = (seconds: number) => void (now += seconds * 1000);
const runner: CodeRunner = { run: async (request: RunRequest): Promise<RunResult> => ({ compiled: true, tests: request.tests.map((t) => ({ id: t.id, status: "passed" as const, timeMs: 5, memoryKb: 100, stdout: "", stderr: "" })) }) };

let db: PGlite;
let app: FastifyInstance;
let lanes: LearnLanes;
let org: OrgId;
let owner = "";
const pushed: { to: string; message: PushMessage }[] = [];
const token: Record<string, string> = {};
const learnerId: Record<string, string> = {};
const code: Record<string, string> = {};
let made = 0;

const call = (method: string, url: string, who: string | null, body?: object) => app.inject({ method: method as "GET", url, headers: who === null ? {} : bearer(who), ...(body === undefined ? {} : { payload: body }) });
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const ok = async <A = any>(method: string, url: string, who: string | null, body?: object): Promise<A> => {
  const res = await call(method, url, who, body);
  expect(res.statusCode, `${method} ${url}: ${res.payload}`).toBeLessThan(300);
  return res.payload === "" || res.payload === "null" ? (null as A) : (res.json() as A);
};
const refused = async (status: number, error: string, method: string, url: string, who: string | null, body?: object) => {
  const res = await call(method, url, who, body);
  expect([res.statusCode, (res.json() as { error: string }).error], `${method} ${url}: ${res.payload}`).toEqual([status, error]);
};
/** Learners of a test's own, each with the code others ask them by. */
const learner = async (name: string): Promise<string> => {
  const who = `${name}${++made}`;
  const res = await app.inject({ method: "POST", url: `${S}/signup`, remoteAddress: `10.0.${made >> 8}.${made & 255}`, payload: { name: who, email: `${who.toLowerCase()}@example.com`, password: "a long enough password" } });
  expect(res.statusCode, res.payload).toBeLessThan(300);
  const session = res.json() as { token: string; learner: { id: string } };
  token[who] = session.token;
  learnerId[who] = session.learner.id;
  code[who] = (await page(who)).me.person;
  return who;
};
const page = (who: string) => ok<FriendsPage>("GET", F, token[who]!);
const bell = (who: string) => ok<FriendsBell>("GET", `${B}/bell`, token[who]!);
const ask = (who: string, whom: string) => ok<{ state: string }>("POST", `${F}/${code[whom]}`, token[who]!);
const agree = (who: string) => ok("PUT", `${B}/chat`, token[who]!, { adult: true, noticeVersion: 1 });
let keys = 0;
const write = (who: string, whom: string, text: string, clientKey = `key-${++keys}-long`) => call("POST", `${F}/${code[whom]}/messages`, token[who]!, { text, clientKey });
const talk = (who: string, whom: string, before = "") => ok<FriendTalk>("GET", `${F}/${code[whom]}/messages${before === "" ? "" : `?before=${before}`}`, token[who]!);
const start = (who: string, more: object = {}) => ok<BattleView>("POST", B, token[who]!, { kind: "quick", topic: null, level: "easy", minutes: 10, ...more });
/** Two who are friends, and may write to each other. */
const friends = async (): Promise<[string, string]> => {
  const [a, b] = [await learner("Asha"), await learner("Bala")];
  await ask(a, b);
  expect(await ask(b, a)).toEqual({ state: "friends" });
  await agree(a);
  await agree(b);
  return [a, b];
};
const settled = () => new Promise((r) => setTimeout(r, 30));

beforeAll(async () => {
  db = await freshDatabase();
  const sql = pgliteExecutor(db);
  const wired = await wire(sql, { client: {} as unknown as Anthropic, runner, now: () => now });
  ({ app, learnLanes: lanes } = wired);
  lanes.friends.usePush(async (to, message) => void pushed.push({ to: to.id, message }));
  org = await addOrganisation(wired.identity, "org-a", "NIT");
  await addStaff(wired.identity, org, "owner@nit.test", "owner");
  await db.exec(`SET ROLE parikshaa_app`);
  owner = await signIn(app, "owner@nit.test");
  await enrolTotp(app, owner, now);
  await ok("PUT", "/practice-admin/site", owner, { slug: "nit-practice", title: "NIT", welcome: "", open: true });
  const practice = new PracticeStore(sql);
  for (let i = 1; i <= 6; i++)
    await practice.addProblem(org, {
      slug: `easy-${i}`,
      title: `Easy ${i}`,
      question: { id: `easy-${i}`, kind: "code", stem: "Print it.", maxScore: 1, rubric: [], language: "python", languages: ["python", "cpp", "java"], tests: [{ id: "t", input: "1", expected: "1", hidden: false, weight: 1 }] } as unknown as CodeQuestion,
      difficulty: "easy",
      tags: ["arrays"],
      editorial: "",
      hint: "",
      fromBank: null,
      position: i,
      published: true,
      reserved: false,
      extras: EMPTY_PROBLEM_EXTRAS,
    } as never);
  await settings(true, false);
}, 60_000);
afterAll(() => app?.close());
beforeEach(() => {
  pushed.length = 0;
  after(200);
});

const settings = async (screen: boolean, chat: boolean) => {
  const { version } = await ok("GET", "/practice-admin/learn-config", owner);
  await ok("PUT", "/practice-admin/learn-config", owner, {
    version,
    config: { ...DEFAULT_LEARN_CONFIG, features: { ...DEFAULT_LEARN_CONFIG.features, battleChat: chat }, screens: DEFAULT_LEARN_CONFIG.screens.map((s) => (s.id === "battles" ? { ...s, state: screen ? "on" : "off" } : s)) },
  });
  // The settings are kept for half a minute.
  after(60);
};

describe("the switches", () => {
  it("friends come with Battles; messages wait for a switch of their own", async () => {
    const [a, b] = [await learner("Asha"), await learner("Bala")];
    expect(DEFAULT_LEARN_CONFIG.features.battleChat).toBe(false);
    await ask(a, b);
    await ask(b, a);
    expect((await page(a)).chat).toBe("off");
    await refused(403, "chat_closed", "PUT", `${B}/chat`, token[a]!, { adult: true, noticeVersion: 1 });
    await refused(403, "chat_closed", "GET", `${F}/${code[b]}/messages`, token[a]!);
    await settings(false, true);
    for (const url of [F, `${B}/bell`, `${B}/board`]) await refused(403, "off", "GET", url, token[a]!);
    await settings(true, true);
    expect((await page(a)).chat).toBe("agree");
    await refused(401, "sign_in_required", "GET", F, null);
  });
});

describe("friends", () => {
  it("one asks, the other says yes; each sees it, and no id, name or address of an account", async () => {
    const [a, b] = [await learner("Asha"), await learner("Bala")];
    expect(await ask(a, b)).toEqual({ state: "asked" });
    expect(await ask(a, b)).toEqual({ state: "asked" });
    expect((await page(a)).asked).toEqual([expect.objectContaining({ person: code[b], rating: 1200 })]);
    expect((await page(b)).asks).toEqual([expect.objectContaining({ person: code[a] })]);
    expect((await bell(b)).asks).toBe(1);
    expect((await ok("GET", `${F}/${code[a]}`, token[b]!)).state).toBe("asks");
    expect(await ask(b, a)).toEqual({ state: "friends" });
    const [mine, theirs] = [await page(a), await page(b)];
    expect(mine.friends).toEqual([expect.objectContaining({ person: code[b], online: true, unread: 0, last: null, chat: false })]);
    expect([mine.asked, theirs.asks]).toEqual([[], []]);
    const said = JSON.stringify([mine, theirs]);
    for (const secret of [learnerId[a]!, learnerId[b]!, a, b, "example.com"]) expect(said).not.toContain(secret);
    await refused(422, "invalid", "POST", `${F}/${code[a]}`, token[a]!);
    await refused(404, "not_found", "POST", `${F}/aaaaaaaaaa`, token[a]!);
  });

  it("two who ask each other at once are friends", async () => {
    const [a, b] = [await learner("Asha"), await learner("Bala")];
    const said = await Promise.all([ask(a, b), ask(b, a)]);
    expect(said.map((s) => s.state).sort()).toEqual(["asked", "friends"]);
  });

  it("a request can be taken back or turned down, and a friendship ended, without telling", async () => {
    const [a, b] = [await learner("Asha"), await learner("Bala")];
    await ask(a, b);
    await ok("DELETE", `${F}/${code[a]}`, token[b]!);
    expect((await page(a)).asked).toEqual([]);
    await ask(b, a);
    await ask(a, b);
    await ok("DELETE", `${F}/${code[b]}`, token[a]!);
    expect((await page(b)).friends).toEqual([]);
  });

  it("a block ends it both ways; the one blocked is never told", async () => {
    const [a, b] = await friends();
    await write(b, a, "Hello");
    await ok("PUT", `${F}/${code[b]}/block`, token[a]!);
    expect(await page(a)).toMatchObject({ friends: [], blocked: [{ person: code[b] }] });
    expect(await page(b)).toMatchObject({ friends: [], blocked: [] });
    expect((await bell(a)).unread).toBe(0);
    // It looks asked, and nobody hears of it.
    pushed.length = 0;
    after(200);
    expect(await ask(b, a)).toEqual({ state: "asked" });
    await settled();
    expect([(await page(a)).asks, (await bell(a)).asks, pushed]).toEqual([[], 0, []]);
    // Every page of theirs says the same: asked.
    expect((await ok("GET", `${F}/${code[a]}`, token[b]!)).state).toBe("asked");
    expect((await page(b)).asked).toMatchObject([{ person: code[a] }]);
    expect((await ok("GET", `${F}/${code[b]}`, token[a]!)).state).toBe("blocked");
    await refused(409, "not_friends", "POST", `${F}/${code[b]}`, token[a]!);
    await refused(409, "not_friends", "GET", `${F}/${code[a]}/messages`, token[b]!);
    // Let back in, the one who blocked finds the request that waited.
    await ok("DELETE", `${F}/${code[b]}/block`, token[a]!);
    expect((await page(a)).asks).toMatchObject([{ person: code[b] }]);
    expect(await ask(a, b)).toEqual({ state: "friends" });
  });

  it("a request goes to the browsers of somebody who is away, not of somebody who is here", async () => {
    const [a, b, c] = [await learner("Asha"), await learner("Bala"), await learner("Chitra")];
    await bell(c);
    await ask(a, b);
    await ask(a, c);
    await settled();
    expect(pushed).toEqual([{ to: learnerId[b], message: { title: "NIT", body: expect.stringMatching(/^Player \d{5} wants to be friends$/), url: "/practice/nit-practice/battles/friends", tag: `friends:${code[a]}` } }]);
  });
});

describe("messages", () => {
  it("go between friends who both said they are 18 or older; read once the other opens them", async () => {
    const [a, b] = [await learner("Asha"), await learner("Bala")];
    expect((await write(a, b, "Hi")).json()).toMatchObject({ error: "not_friends" });
    await ask(a, b);
    await ask(b, a);
    expect((await write(a, b, "Hi")).json()).toMatchObject({ error: "chat_agree" });
    await refused(400, "invalid_request", "PUT", `${B}/chat`, token[a]!, { adult: false, noticeVersion: 1 });
    await refused(409, "changed_elsewhere", "PUT", `${B}/chat`, token[a]!, { adult: true, noticeVersion: 7 });
    await agree(a);
    expect((await write(a, b, "Hi")).json()).toMatchObject({ error: "chat_closed" });
    await agree(b);
    const sent = await write(a, b, "  Two pointers?\u0007 <b>yes</b>  ", "same-key-1");
    expect([sent.statusCode, sent.json()]).toEqual([201, { id: expect.any(String), mine: true, text: "Two pointers? <b>yes</b>", at: expect.any(String), read: false }]);
    // A slow phone sends it again.
    expect((await write(a, b, "Two pointers?", "same-key-1")).json().id).toBe(sent.json().id);
    after(1);
    await write(a, b, "Or a set");
    expect((await bell(b)).unread).toBe(2);
    expect((await page(b)).friends[0]).toMatchObject({ unread: 2, chat: true, last: { text: "Or a set", mine: false } });
    const seen = await talk(b, a);
    expect(seen.messages.map((m) => [m.mine, m.text])).toEqual([[false, "Two pointers? <b>yes</b>"], [false, "Or a set"]]);
    expect((await bell(b)).unread).toBe(0);
    expect((await talk(a, b)).messages.every((m) => m.read)).toBe(true);
  });

  it("the push says who wrote, never what", async () => {
    const [a, b] = await friends();
    after(200);
    await write(a, b, "the secret plan");
    await settled();
    expect(pushed.at(-1)).toEqual({ to: learnerId[b], message: { title: "NIT", body: expect.stringMatching(/^Player \d{5} sent you a message$/), url: `/practice/nit-practice/battles/friends/${code[a]}`, tag: `chat:${code[a]}` } });
  });

  it("older ones come page by page, each once", async () => {
    const [a, b] = await friends();
    for (let i = 1; i <= 45; i++) {
      after(4);
      expect((await write(a, b, `n${i}`)).statusCode).toBe(201);
    }
    const last = await talk(b, a);
    expect([last.messages.length, last.messages[0]!.text, last.messages.at(-1)!.text, last.more]).toEqual([40, "n6", "n45", true]);
    const first = await talk(b, a, last.messages[0]!.id);
    expect([first.messages.map((m) => m.text), first.more]).toEqual([["n1", "n2", "n3", "n4", "n5"], false]);
  });

  it("nobody else reads them, and too many at once wait", async () => {
    const [a, b] = await friends();
    const c = await learner("Chitra");
    await write(a, b, "Between us");
    await refused(409, "not_friends", "GET", `${F}/${code[b]}/messages`, token[c]!);
    const many = await Promise.all(Array.from({ length: 25 }, (_, i) => write(a, b, `m${i}`)));
    expect(many.filter((r) => r.statusCode === 429).length).toBeGreaterThan(3);
    expect(many.find((r) => r.statusCode === 429)!.headers["retry-after"]).toBeDefined();
  });

  it("in a battle, only with the one I play; none while a contest runs", async () => {
    const [a, b] = await friends();
    const c = await learner("Chitra");
    await ask(a, c);
    await ask(c, a);
    await agree(c);
    const mine = await start(a, { kind: "friend", to: code[b] });
    await ok("POST", `${B}/invites/${mine.code}/accept`, token[b]!);
    after(7);
    expect((await write(a, b, "Good luck")).statusCode).toBe(201);
    expect((await write(a, c, "What is the trick?")).json()).toMatchObject({ error: "in_battle" });
    // Theirs waits, unread, until the end.
    expect((await write(c, a, "Use a heap")).statusCode).toBe(201);
    await refused(409, "in_battle", "GET", `${F}/${code[c]}/messages`, token[a]!);
    expect((await page(a)).friends.find((f) => f.person === code[c])).toMatchObject({ unread: 1, last: null });
    expect((await page(a)).friends.find((f) => f.person === code[b])).toMatchObject({ last: { text: "Good luck", mine: true } });
    await ok("POST", `${B}/${mine.id}/quit`, token[a]!);
    expect((await talk(a, c)).messages.at(-1)!.text).toBe("Use a heap");
    const kept = lanes.base.practice.liveContestProblems;
    lanes.base.practice.liveContestProblems = async () => new Set(["p"]);
    try {
      expect((await write(a, b, "Q3?")).json()).toMatchObject({ error: "chat_closed" });
      expect((await page(a)).friends.map((f) => f.last)).toEqual([null, null]);
    } finally {
      lanes.base.practice.liveContestProblems = kept;
    }
  });

  it("stay closed for one who told a contest that they are under 18, whenever they said so", async () => {
    const [a, b] = await friends();
    await write(a, b, "Hi");
    // As registering for a contest keeps it; the contest's own rows do not matter here.
    await db.exec(`RESET ROLE; SET session_replication_role = replica;
      INSERT INTO contest_registrations (org_id, id, contest_id, learner_id, display_name, adult_declared, birth_year, rules_version, eligibility_basis) VALUES ('org-a', 'r-${b}', 'ct-none', '${learnerId[b]}', '${b}', false, 2011, '${"a".repeat(64)}', 'open');
      SET session_replication_role = origin; SET ROLE parikshaa_app`);
    await refused(403, "chat_closed", "PUT", `${B}/chat`, token[b]!, { adult: true, noticeVersion: 1 });
    expect((await write(a, b, "Still there?")).json()).toMatchObject({ error: "chat_closed" });
    expect((await write(b, a, "Yes")).json()).toMatchObject({ error: "chat_agree" });
    expect((await page(a)).friends[0]).toMatchObject({ chat: false });
  });

  it("are plain text of at most 500 letters", () => {
    expect(messageText("  a\r\nb  ")).toBe("a\nb");
    expect([messageText(" \u200b "), messageText("x".repeat(501)), messageText("😀".repeat(500))]).toEqual([null, null, "😀".repeat(500)]);
    // The joiners Hindi needs stay.
    expect(messageText("क्\u200dष")).toBe("क्\u200dष");
  });
});

describe("a battle offered to a friend", () => {
  it("is told at once on every page and to their browsers, and starts when they take it", async () => {
    const [a, b] = await friends();
    after(200);
    const mine = await start(a, { kind: "friend", topic: null, to: code[b] });
    await settled();
    expect(pushed.at(-1)).toEqual({ to: learnerId[b], message: { title: "NIT", body: `${mine.me.name} wants a battle: any topic, 10 min`, url: `/practice/nit-practice/battles/join/${mine.code}`, tag: `battle:${mine.id}` } });
    expect((await bell(b)).invite).toEqual({ id: mine.id, code: mine.code, from: mine.me.name, topic: null, level: "easy", minutes: 10 });
    expect(await ok("GET", `${B}/${mine.id}/offered`, token[a]!)).toEqual({ to: { name: expect.any(String), online: true, declined: false } });
    expect((await ok<BattleView>("POST", `${B}/invites/${mine.code}/accept`, token[b]!)).state).toBe("ready");
    expect((await bell(b)).invite).toBeNull();
    expect((await ok("GET", `${B}/${mine.id}/opponent`, token[b]!)).them).toMatchObject({ person: code[a], state: "friends", chat: true });
  });

  it("not now is said to the one who asked; one who has gone is not waited for; a stranger cannot be asked", async () => {
    const [a, b] = await friends();
    const mine = await start(a, { kind: "friend", to: code[b] });
    await refused(404, "not_found", "POST", `${B}/${mine.id}/decline`, token[a]!);
    await ok("POST", `${B}/${mine.id}/decline`, token[b]!);
    expect((await bell(b)).invite).toBeNull();
    expect((await ok("GET", `${B}/${mine.id}/offered`, token[a]!)).to.declined).toBe(true);
    await ok("POST", `${B}/${mine.id}/cancel`, token[a]!);
    expect(await ok("GET", `${B}/${mine.id}/offered`, token[a]!)).toEqual({ to: null });
    const next = await start(a, { kind: "friend", to: code[b] });
    after(100);
    expect((await bell(b)).invite).toBeNull();
    // Who is here is for friends: the challenge tells no more once they are not.
    await ok("DELETE", `${F}/${code[a]}`, token[b]!);
    expect(await ok("GET", `${B}/${next.id}/offered`, token[a]!)).toEqual({ to: null });
    const c = await learner("Chitra");
    await refused(409, "not_friends", "POST", B, token[a]!, { kind: "friend", level: "easy", minutes: 10, to: code[c] });
  });
});

describe("the leaderboard", () => {
  it("has everyone who finished a battle against a learner, by rating, and my friends among themselves", async () => {
    const [a, b, c] = [await learner("Asha"), await learner("Bala"), await learner("Chitra")];
    const waits = await start(a);
    expect((await start(b)).id).toBe(waits.id);
    after(7);
    await ok("POST", `${B}/${waits.id}/submit`, token[a]!, { answer: "print(1)", language: "python" });
    // Against the computer: not on it.
    const alone = await start(c, { kind: "computer", pace: "fast" });
    await ok("POST", `${B}/${alone.id}/quit`, token[c]!);
    const all = await ok<BattleBoard>("GET", `${B}/board`, token[b]!);
    const at = (who: string) => all.rows.find((r) => r.person === code[who]);
    expect(at(a)).toMatchObject({ rank: 1, rating: 1216, won: 1, lost: 0, state: "none" });
    expect(all.me).toMatchObject({ person: code[b], rating: 1184, lost: 1, state: "me" });
    expect(at(c)).toBeUndefined();
    expect([...all.rows].sort((x, y) => x.rank - y.rank)).toEqual(all.rows);
    await ask(b, a);
    await ask(a, b);
    const ours = await ok<BattleBoard>("GET", `${B}/board?of=friends`, token[b]!);
    expect(ours.rows.map((r) => [r.rank, r.person, r.state])).toEqual([[1, code[a], "friends"], [2, code[b], "me"]]);
    expect(ours.total).toBe(2);
    const visitor = await ok<BattleBoard>("GET", `${B}/board`, null);
    expect([visitor.me, visitor.rows[0]!.state]).toEqual([null, "none"]);
    expect(JSON.stringify(visitor)).not.toContain(learnerId[a]!);
  });
});

describe("reports", () => {
  it("a moderator reads that message alone, and can stop its writer; everything else stays between the two", async () => {
    const [a, b] = await friends();
    await write(a, b, "Something else");
    after(1);
    await write(a, b, "Something rude");
    const { messages } = await talk(b, a);
    const rude = messages.at(-1)!;
    await refused(404, "not_found", "POST", `${B}/messages/${rude.id}/report`, token[a]!, { reason: "rude" });
    await ok("POST", `${B}/messages/${rude.id}/report`, token[b]!, { reason: "rude" });
    await ok("POST", `${B}/messages/${rude.id}/report`, token[b]!, { reason: "spam" });
    await refused(401, "staff_auth_required", "GET", "/practice-admin/friend-reports", null);
    const { reports } = await ok<{ reports: FriendReport[] }>("GET", "/practice-admin/friend-reports", owner);
    expect(reports).toEqual([expect.objectContaining({ reason: "rude", text: "Something rude", against: { id: learnerId[a], name: a, stopped: false }, reporter: { id: learnerId[b], name: b }, decision: null })]);
    await ok("POST", `/practice-admin/friend-reports/${reports[0]!.id}/decide`, owner, { decision: "stopped" });
    await refused(404, "not_found", "POST", `/practice-admin/friend-reports/${reports[0]!.id}/decide`, owner, { decision: "fine" });
    expect((await write(a, b, "Again")).json()).toMatchObject({ error: "chat_closed" });
    expect((await page(a)).chat).toBe("stopped");
    expect((await ok("GET", "/practice-admin/friend-reports?open=0", owner)).reports[0]).toMatchObject({ decision: "stopped", against: { stopped: true } });
    await ok("POST", `/practice-admin/friend-reports/allow/${learnerId[a]}`, owner);
    expect((await write(a, b, "Sorry")).statusCode).toBe(201);
  });
});

describe("what is kept", () => {
  it("messages for 90 days; a deleted account takes its friends, messages and requests with it", async () => {
    const [a, b] = await friends();
    await write(a, b, "Mine to keep");
    after(1);
    await write(b, a, "Theirs to keep");
    const { messages } = await talk(b, a);
    await ok("POST", `${B}/messages/${messages[0]!.id}/report`, token[b]!, { reason: "other" });
    const mine = await learnScoped(lanes.base.sql, practiceStaff(org), (tx) => readLearnerData(tx, org, learnerId[a]!));
    expect(mine["friends"]).toMatchObject({ code: code[a], friends: 1, written: [{ text: "Mine to keep" }] });
    expect(JSON.stringify(mine["friends"])).not.toContain("Theirs");
    const [c, d] = await friends();
    await write(c, d, "Old");
    await ok("DELETE", `${S}/me`, token[a]!);
    expect((await page(b)).friends).toEqual([]);
    await refused(404, "not_found", "GET", `${F}/${code[a]}`, token[b]!);
    expect((await ok("GET", "/practice-admin/friend-reports", owner)).reports.at(-1)).toMatchObject({ text: "Mine to keep", against: null });
    after(91 * 86_400);
    await lanes.friends.sweep();
    token[d] = (await ok("POST", `${S}/signin`, null, { email: `${d.toLowerCase()}@example.com`, password: "a long enough password" })).token;
    expect((await talk(d, c)).messages).toEqual([]);
  });
});
