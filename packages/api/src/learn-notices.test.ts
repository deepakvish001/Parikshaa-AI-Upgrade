import type Anthropic from "@anthropic-ai/sdk";
import type { PGlite } from "@electric-sql/pglite";
import type { FastifyInstance } from "fastify";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { DEFAULT_LEARN_CONFIG, questionId, type LearnConfig, type OrgId, type Question } from "@parikshaa/core";
import { IdentityStore, InvitationStore, learnScoped, LedgerStore, OutboxStore, pgliteExecutor, practiceLearner, practiceStaff, PracticeStore, readLearnerData, type ProblemDraft, type SqlExecutor } from "@parikshaa/store";
import { DeliveryWorker, PermanentFailure, type EmailMessage, type Mailer } from "./delivery.js";
import type { LearnLanes } from "./learn-lanes.js";
import type { PushMessage, PushSender } from "./push.js";
import { addOrganisation, addStaff, bearer, enrolTotp, freshDatabase, signIn, wire } from "./testing/harness.js";

/**
 * Replies are told to the learner (migration 0112): the counts `GET /me` carries, and one message by e-mail and push for a
 * help desk's answer, a discussion's reply, a moderator's decision and a contest's editorials. As `parikshaa_app`, so
 * row-level security is live. The clock is the test's: 21 December 2026, 11:30 in India.
 */
const START = Date.parse("2026-12-21T06:00:00Z");
const MINUTE = 60_000;
/** Longer than a window and its wait: whatever was noted by now is due. */
const LATER = 13 * MINUTE;
let clock = START;
const S = "/practice/nit-practice";
const A = "/practice-admin";

let db: PGlite;
let sql: SqlExecutor;
let app: FastifyInstance;
let lanes: LearnLanes;
let store: PracticeStore;
let org: OrgId;
let owner: string;
let version = 0;
let sent: EmailMessage[] = [];
let pushes: PushMessage[] = [];
let mailFails: Error | null = null;
let problem: { id: string; slug: string };

const mailer: Mailer = {
  async send(message) {
    if (mailFails !== null) throw mailFails;
    if (!message.subject.startsWith("Confirm")) sent.push(message);
  },
};
const push: PushSender = {
  publicKey: "test-public-key",
  async send(_, message) {
    pushes.push(message);
    return "sent";
  },
};

type Method = "GET" | "POST" | "PUT" | "PATCH" | "DELETE";
const call = (method: Method, token: string | null, url: string, payload?: object) => app.inject({ method, url, headers: token === null ? {} : bearer(token), ...(payload === undefined ? {} : { payload }) });
async function ok(method: Method, token: string | null, url: string, payload?: object) {
  const res = await call(method, token, url, payload);
  expect(res.statusCode, `${method} ${url} ${res.payload}`).toBeLessThan(300);
  return res.payload === "" ? null : res.json();
}
const asOwner = async (text: string) => {
  await db.exec("RESET ROLE");
  try {
    return (await db.query(text)).rows;
  } finally {
    await db.exec("SET ROLE parikshaa_app");
  }
};
async function join(name: string, about: { unverified?: boolean } = {}): Promise<{ token: string; id: string }> {
  const email = `${name.toLowerCase()}@example.com`;
  const { token } = await ok("POST", null, `${S}/signup`, { name, email, password: "a long enough password" });
  const { id } = (await store.learnerByEmail(org, email))!;
  await asOwner(`UPDATE learners SET created_at = '2026-01-01', email_verified_at = ${about.unverified === true ? "NULL" : "'2026-01-01'"} WHERE id = '${id}'`);
  return { token, id };
}
async function settings(change: Partial<LearnConfig["notices"]> = {}, off: { discussion?: false; reports?: false } = {}) {
  const on = new Set(["reports", "posts", "experiences", "contests", "account", ...(off.reports === false ? [] : [])]);
  if (off.reports === false) on.delete("reports");
  const config: LearnConfig = {
    ...DEFAULT_LEARN_CONFIG,
    screens: DEFAULT_LEARN_CONFIG.screens.map((s) => (on.has(s.id) ? { ...s, state: "on" } : { ...s, state: s.id === "reports" ? "off" : s.state })),
    features: { ...DEFAULT_LEARN_CONFIG.features, reportProblem: true, discussion: off.discussion !== false },
    notices: { ...DEFAULT_LEARN_CONFIG.notices, ...change },
  };
  version = (await ok("PUT", owner, `${A}/learn-config`, { config, version })).version;
}
const worker = () =>
  new DeliveryWorker({ outbox: new OutboxStore(sql), invitations: new InvitationStore(sql), store: new LedgerStore(sql), identity: new IdentityStore(sql), link: () => "", mailer, sms: null, handlers, now: () => clock });
let handlers: ConstructorParameters<typeof DeliveryWorker>[0]["handlers"] & object;
/** Time passes, and the worker sends what is due. */
const tick = async (ms = LATER) => {
  clock += ms;
  await worker().tick();
};
const news = async (token: string) => (await ok("GET", token, `${S}/me`)).news;
const outcomes = async () => (await asOwner(`SELECT status, last_error FROM outbox WHERE purpose = 'learn_notice' ORDER BY created_at, id`)).map((r) => [(r as { status: string }).status, (r as { last_error: string | null }).last_error]);
const choose = (token: string, ...kinds: readonly string[]) => Promise.all(kinds.map((kind) => ok("PUT", token, `${S}/notices`, { kind, on: true })));
let form = 0;
const report = async (token: string) => (await ok("POST", token, `${S}/reports`, { key: `form-${++form}-000000`, kind: "problem", slug: problem.slug, topic: "tests", body: "The third test is wrong", device: false })).id as string;
const answer = (id: string, body: string, internal = false) => ok("POST", owner, `${A}/reports/${id}/messages`, { body, internal });
let keys = 0;
const post = async (token: string, body: string, parentId: string | null = null, spoiler = false) =>
  (await ok("POST", token, `${S}/discussion/problem/${problem.slug}`, { body, spoiler, parentId, clientKey: `key-${++keys}-00000000`, asProfile: false })).id as string;

const code: Question = { id: questionId("q"), kind: "code", stem: "Two sum", maxScore: 10, rubric: [], language: "cpp", tests: [{ id: "t0", input: "2\n", expected: "2\n", hidden: false, weight: 1 }] } as Question;

beforeEach(async () => {
  clock = START;
  version = 0;
  [sent, pushes, mailFails] = [[], [], null];
  db = await freshDatabase();
  sql = pgliteExecutor(db);
  const wired = await wire(sql, { client: {} as unknown as Anthropic, mailer, push, now: () => clock });
  ({ app, learnLanes: lanes, handlers } = wired);
  org = await addOrganisation(wired.identity, "org-a", "NIT");
  await addStaff(wired.identity, org, "owner@nit.test", "owner", "Ravi Kumar");
  await db.exec(`SET ROLE parikshaa_app`);
  owner = await signIn(app, "owner@nit.test");
  await enrolTotp(app, owner, clock);
  store = new PracticeStore(sql);
  await ok("PUT", owner, `${A}/site`, { slug: "nit-practice", title: "NIT", welcome: "", open: true });
  problem = await store.addProblem(org, { slug: "two-sum", title: "Two Sum", question: code, difficulty: "easy", tags: [], editorial: "Count.", hint: "", fromBank: null, position: 0, published: true } as ProblemDraft);
  await settings();
}, 120_000);
afterEach(async () => {
  await app.close();
  await db.close();
});

describe("the counts in Learn", () => {
  it("say how many reports and discussions have news, until each is read, and come with who is signed in", async () => {
    const asha = await join("Asha");
    const bina = await join("Bina");
    expect(await news(asha.token)).toEqual({ reports: 0, posts: 0 });
    const mine = await report(asha.token);
    await answer(mine, "Only for the desk", true);
    expect(await news(asha.token)).toEqual({ reports: 0, posts: 0 });
    clock += MINUTE;
    await answer(mine, "Thank you, it is fixed");
    const thread = await post(asha.token, "Why is this linear?");
    clock += MINUTE;
    // Her own reply is no news to her; another's is, and one thread counts once.
    await post(asha.token, "I mean the time it takes", thread);
    expect(await news(asha.token)).toEqual({ reports: 1, posts: 0 });
    clock += MINUTE;
    const first = await post(bina.token, "Each number is read once", thread);
    clock += MINUTE;
    const second = await post(bina.token, "And a map lookup is constant", thread);
    expect(await news(asha.token)).toEqual({ reports: 1, posts: 1 });
    expect(await news(bina.token)).toEqual({ reports: 0, posts: 0 });

    // Both pages say which.
    const page = await ok("GET", asha.token, `${S}/discussion/problem/two-sum`);
    expect(page.threads.map((t: { news: boolean }) => t.news)).toEqual([true]);
    expect((await ok("GET", bina.token, `${S}/discussion/problem/two-sum`)).threads[0].news).toBe(false);
    expect((await ok("GET", asha.token, `${S}/space/posts`)).posts.map((p: { news: boolean }) => p.news)).toEqual([true, true]);

    // Read up to the first: the second is still new. Then all of it.
    await ok("POST", asha.token, `${S}/discussion-posts/${thread}/seen`, { upTo: first });
    expect((await news(asha.token)).posts).toBe(1);
    await ok("POST", asha.token, `${S}/discussion-posts/${thread}/seen`, { upTo: second });
    await ok("POST", asha.token, `${S}/reports/${mine}/seen`);
    expect(await news(asha.token)).toEqual({ reports: 0, posts: 0 });
    // A reader's own thread, and a post of that thread, or nothing.
    for (const [who, id, upTo] of [[bina, thread, second], [asha, thread, "elsewhere"], [asha, second, second]] as const) expect((await call("POST", who.token, `${S}/discussion-posts/${id}/seen`, { upTo })).statusCode).toBe(404);
    expect((await call("POST", null, `${S}/discussion-posts/${thread}/seen`, { upTo: second })).statusCode).toBe(401);
  });

  it("leave out a hidden reply, a thread the learner left, an unpublished problem, and what is switched off", async () => {
    const asha = await join("Asha");
    const bina = await join("Bina");
    const thread = await post(bina.token, "How do I start?");
    clock += MINUTE;
    const own = await post(asha.token, "Try two loops first", thread);
    clock += MINUTE;
    const reply = await post(bina.token, "That is too slow", thread);
    expect((await news(asha.token)).posts).toBe(1);
    // Who writes in a thread has read it.
    expect((await news(bina.token)).posts).toBe(0);
    await ok("POST", owner, `${A}/discussion/posts/${reply}/hide`, { reason: "Off the point" });
    expect((await news(asha.token)).posts).toBe(0);
    await ok("POST", owner, `${A}/discussion/posts/${reply}/show`);
    expect((await news(asha.token)).posts).toBe(1);
    await asOwner(`UPDATE practice_problems SET published = false`);
    expect((await news(asha.token)).posts).toBe(0);
    await asOwner(`UPDATE practice_problems SET published = true`);
    await ok("DELETE", asha.token, `${S}/discussion-posts/${own}`);
    expect((await news(asha.token)).posts).toBe(0);

    await answer(await report(bina.token), "Looking");
    clock += MINUTE;
    await settings({}, { discussion: false, reports: false });
    expect(await news(bina.token)).toEqual({ reports: 0, posts: 0 });
    expect((await call("POST", bina.token, `${S}/discussion-posts/${thread}/seen`, { upTo: own })).json().error).toBe("off");
  });
});

describe("the message", () => {
  it("tells a learner of the desk's answers in one e-mail, once, and never of a private note", async () => {
    const asha = await join("Asha");
    const mine = await report(asha.token);
    await answer(mine, "Ask the author about this", true);
    clock += MINUTE;
    await answer(mine, "Thank you. **Which** browser is it?\nWe are looking.");
    clock += MINUTE;
    const { report: now } = await answer(mine, "Found it: see https://evil.example/x for the fix");
    await ok("PATCH", owner, `${A}/reports/${mine}`, { version: now.version, status: "fixed" });
    await worker().tick();
    expect(sent).toEqual([]);
    clock += LATER;
    // Two workers at once, and again later: one message.
    await Promise.all([worker().tick(), worker().tick()]);
    await tick();
    expect(sent.map((m) => [m.to, m.subject])).toEqual([["asha@example.com", "2 replies from us to your report on Two Sum, now: Fixed"]]);
    expect(sent[0]!.text).toContain('"Found it: see (link) for the fix"');
    expect(sent[0]!.text).toContain(`${S}/reports/${mine}`);
    expect(sent[0]!.text).not.toMatch(/Ask the author|evil|Which|Ravi/);
    expect(await outcomes()).toEqual([["sent", null]]);
    // Taking it over says nothing to the learner, nor does the same status again.
    const { report: at } = await ok("GET", owner, `${A}/reports/${mine}`);
    await ok("PATCH", owner, `${A}/reports/${mine}`, { version: at.version, status: "fixed", assigned: "me" });
    expect(await outcomes()).toHaveLength(1);
  });

  it("says nothing to someone who read it first, turned it off, or never confirmed the address", async () => {
    const asha = await join("Asha");
    const bina = await join("Bina");
    const chitra = await join("Chitra", { unverified: true });
    const ids = { asha: await report(asha.token), bina: await report(bina.token), chitra: await report(chitra.token) };
    await ok("PUT", bina.token, `${S}/notices`, { kind: "help", on: false });
    clock += MINUTE;
    for (const id of Object.values(ids)) await answer(id, "It is fixed");
    clock += MINUTE;
    await ok("POST", asha.token, `${S}/reports/${ids.asha}/seen`);
    await tick();
    expect(sent).toEqual([]);
    expect((await outcomes()).map((o) => o[1]).sort()).toEqual(["No browser to notify", "Read already, or gone"]);
    // Hers still shows in Learn.
    expect((await news(chitra.token)).reports).toBe(1);
  });

  it("still tells of an answer that came while the learner was opening the report: what was on the page is read, no more", async () => {
    const asha = await join("Asha");
    const mine = await report(asha.token);
    clock += MINUTE;
    await answer(mine, "Which browser is it?");
    clock += MINUTE;
    const shown = (await ok("GET", asha.token, `${S}/reports/${mine}`)).report;
    clock += 1000;
    await answer(mine, "Never mind, found it");
    clock += 1000;
    await ok("POST", asha.token, `${S}/reports/${mine}/seen`, { upTo: shown.updatedAt });
    expect((await news(asha.token)).reports).toBe(1);
    await tick();
    expect(sent.map((m) => m.subject)).toEqual(["Our reply to your report on Two Sum"]);
    expect(sent[0]!.text).toContain("Never mind, found it");
    // A time to come reads nothing that is not there yet, and an older page, which sends none, reads what is there.
    await ok("POST", asha.token, `${S}/reports/${mine}/seen`, { upTo: "2030-01-01T00:00:00.000Z" });
    expect((await news(asha.token)).reports).toBe(0);
    clock += MINUTE;
    await answer(mine, "One more thing");
    expect((await news(asha.token)).reports).toBe(1);
    await ok("POST", asha.token, `${S}/reports/${mine}/seen`);
    expect((await news(asha.token)).reports).toBe(0);
    expect((await call("POST", asha.token, `${S}/reports/${mine}/seen`, { upTo: "soon" })).statusCode).toBe(400);
  });

  it("goes to the browsers that take the reminder too, and there alone while the address is not confirmed", async () => {
    const asha = await join("Asha", { unverified: true });
    await ok("POST", asha.token, `${S}/push`, { endpoint: "https://fcm.googleapis.com/fcm/send/abc", keys: { p256dh: "B".repeat(87), auth: "a".repeat(22) } });
    const mine = await report(asha.token);
    clock += MINUTE;
    await answer(mine, "It is fixed");
    await tick();
    expect(sent).toEqual([]);
    expect(pushes).toEqual([{ title: "NIT", body: "Our reply to your report on Two Sum\nIt is fixed", url: `${S}/reports/${mine}`, tag: "notices:nit-practice" }]);
    await asOwner(`UPDATE learners SET email_verified_at = now()`);
    await answer(mine, "Fixed again");
    await tick();
    expect([sent.length, pushes.length]).toEqual([1, 2]);
  });

  it("tries again what the mail server refused for now, without a second push, and gives up on a refusal for good", async () => {
    const asha = await join("Asha");
    await ok("POST", asha.token, `${S}/push`, { endpoint: "https://fcm.googleapis.com/fcm/send/abc", keys: { p256dh: "B".repeat(87), auth: "a".repeat(22) } });
    const mine = await report(asha.token);
    clock += MINUTE;
    await answer(mine, "It is fixed");
    mailFails = new Error("421 try later");
    await tick();
    expect(await outcomes()).toEqual([["pending", "421 try later"]]);
    mailFails = null;
    await tick();
    await tick();
    expect([sent.length, pushes.length, await outcomes()]).toEqual([1, 1, [["sent", null]]]);
    mailFails = new PermanentFailure("550 no such mailbox");
    clock += MINUTE;
    await answer(mine, "Again");
    await tick();
    expect((await outcomes()).at(-1)).toEqual(["failed", "550 no such mailbox"]);
  });

  it("keeps to the day's limit, and sends what waited as one message the next morning", async () => {
    await settings({ perDay: 2 });
    const asha = await join("Asha");
    const mine = await report(asha.token);
    for (const words of ["One", "Two", "Three", "Four"]) {
      clock += MINUTE;
      await answer(mine, words);
      await tick();
    }
    expect(sent.map((m) => /"(\w+)"/.exec(m.text)![1])).toEqual(["One", "Two"]);
    // 08:00 in India, 22 December.
    clock = Date.parse("2026-12-22T02:29:00Z");
    await worker().tick();
    expect(sent).toHaveLength(2);
    clock += 2 * MINUTE;
    await worker().tick();
    expect(sent.map((m) => m.subject).slice(2)).toEqual(["2 replies from us to your report on Two Sum"]);
  });

  it("tells the others in a discussion of a reply, if they asked to hear: not its writer, not a solution's words, nothing of a hidden one", async () => {
    const asha = await join("Asha");
    const bina = await join("Bina");
    const chitra = await join("Chitra");
    const dev = await join("Dev");
    // Only the desk's answers are on until a learner says so.
    expect((await ok("GET", asha.token, `${S}/reminders`)).notices).toEqual([{ kind: "help", on: true }, { kind: "replies", on: false }, { kind: "decisions", on: false }, { kind: "editorials", on: false }]);
    await choose(asha.token, "replies");
    await choose(bina.token, "replies");
    const thread = await post(asha.token, "Why is this linear?");
    clock += MINUTE;
    await post(chitra.token, "I wonder too", thread);
    clock += MINUTE;
    await post(bina.token, "# Each number is read [once](https://spam.example)\nMore here", thread);
    await tick();
    // Bina was told of nothing after her own words; Chitra did not ask.
    expect(sent.map((m) => [m.to, m.subject])).toEqual([["asha@example.com", "2 new replies in a discussion on Two Sum"]]);
    expect(sent[0]!.text).toContain('"Each number is read once"');
    expect(sent[0]!.text).not.toMatch(/spam|More here|Bina|bina|Chitra/);
    sent = [];
    clock += MINUTE;
    await post(dev.token, "The whole answer is a map from value to place", thread, true);
    await tick();
    expect(sent.map((m) => m.to).sort()).toEqual(["asha@example.com", "bina@example.com"]);
    expect(sent.some((m) => m.text.includes("whole answer") || m.html.includes("whole answer"))).toBe(false);
    sent = [];
    clock += MINUTE;
    const rude = await post(dev.token, "You are all slow", thread);
    await ok("POST", owner, `${A}/discussion/posts/${rude}/hide`, { reason: "Rude to others" });
    await tick();
    expect(sent).toEqual([]);
    // The site's own answer is told as any other's.
    await ok("POST", owner, `${A}/discussion/posts/${thread}/reply`, { body: "Read the second example again", spoiler: false });
    await tick();
    expect(sent.map((m) => m.to).sort()).toEqual(["asha@example.com", "bina@example.com"]);
  });

  it("tells a learner what a moderator decided on their post and their write-up, once, without the post's words", async () => {
    const asha = await join("Asha");
    await choose(asha.token, "decisions");
    const mine = await post(asha.token, "My number is in here somewhere");
    clock += MINUTE;
    // Kept, and never off the page: nothing changed for its author.
    await ok("POST", owner, `${A}/discussion/posts/${mine}/keep`);
    await tick();
    expect(await outcomes()).toEqual([]);
    await ok("POST", owner, `${A}/discussion/posts/${mine}/hide`, { reason: "It has a phone number" });
    await ok("POST", owner, `${A}/discussion/posts/${mine}/hide`, { reason: "It has a phone number" });
    await tick();
    expect(sent.map((m) => m.subject)).toEqual(["Your comment on Two Sum was hidden by our team: It has a phone number"]);
    expect(sent[0]!.text).not.toContain("somewhere");
    // Hidden and shown again within the window: it stands as it was, so nobody is told.
    sent = [];
    await ok("POST", owner, `${A}/discussion/posts/${mine}/show`);
    await ok("POST", owner, `${A}/discussion/posts/${mine}/hide`, { reason: "It has a phone number" });
    await ok("POST", owner, `${A}/discussion/posts/${mine}/show`);
    await tick();
    expect(sent.map((m) => m.subject)).toEqual(["Your comment on Two Sum can be read by others again"]);
    sent = [];
    await ok("POST", owner, `${A}/companies`, { name: "Acme" });
    await ok("POST", asha.token, `${S}/experiences`, { company: "acme", role: "Analyst", interviewed: "2026-11", verdict: "waiting", rounds: [{ kind: "HR", asked: "Why us?" }] });
    const { experiences } = await ok("GET", owner, `${A}/experiences`);
    await ok("POST", owner, `${A}/experiences/${experiences[0].id}/decision`, { status: "published" });
    await tick();
    expect(sent.map((m) => m.subject)).toEqual(["Your interview write-up (Acme, Analyst) is published"]);
  });

  it("tells those who took part when a contest's editorials are out, once", async () => {
    const asha = await join("Asha");
    const bina = await join("Bina");
    const chitra = await join("Chitra");
    for (const who of [asha, chitra]) await choose(who.token, "editorials");
    const contest = await ok("POST", owner, `${A}/contests`, { title: "Weekly 1", description: "", startsAt: new Date(clock).toISOString(), endsAt: new Date(clock + 30 * MINUTE).toISOString(), problemIds: [problem.id] });
    clock += MINUTE;
    for (const who of [asha, bina]) await store.addSubmission(practiceLearner(org, who.id), { problemId: problem.id, contestId: contest.id, language: "cpp", answer: "{}", status: "passed", passed: 1, total: 1, timeMs: 5, memoryKb: 900 }, new Date(clock));
    clock += 40 * MINUTE;
    const release = () => lanes.contests.release(org, "practice", contest.id, "Ravi Kumar");
    await Promise.all([release(), release()]);
    await release();
    await tick();
    expect(sent.map((m) => [m.to, m.subject])).toEqual([["asha@example.com", "The problems and editorials of Weekly 1 are out"]]);
    expect(sent[0]!.text).toContain(`${S}/contest/practice/${contest.slug}`);
  });
});

describe("the switches", () => {
  it("staff turn a kind off for everyone, and it is neither offered nor sent", async () => {
    const asha = await join("Asha");
    const mine = await report(asha.token);
    clock += MINUTE;
    await answer(mine, "It is fixed");
    await settings({ help: false });
    clock += MINUTE;
    await tick();
    expect(sent).toEqual([]);
    expect(await outcomes()).toEqual([["skipped", "Turned off"]]);
    expect((await ok("GET", asha.token, `${S}/reminders`)).notices.map((n: { kind: string }) => n.kind)).toEqual(["replies", "decisions", "editorials"]);
    expect((await call("PUT", asha.token, `${S}/notices`, { kind: "help", on: true })).statusCode).toBe(404);
    expect((await call("PUT", asha.token, `${S}/notices`, { kind: "gossip", on: true })).statusCode).toBe(400);
    expect((await call("PUT", null, `${S}/notices`, { kind: "replies", on: true })).statusCode).toBe(401);
    const wrong = { ...DEFAULT_LEARN_CONFIG, notices: { ...DEFAULT_LEARN_CONFIG.notices, perDay: 50 } };
    expect((await call("PUT", owner, `${A}/learn-config`, { config: wrong, version })).payload).toContain("notices.perDay");
  });

  it("a message's link stops its own kinds without signing in, and the reminder's link still stops the reminder", async () => {
    const asha = await join("Asha");
    await choose(asha.token, "replies");
    const mine = await report(asha.token);
    clock += MINUTE;
    await answer(mine, "It is fixed");
    await tick();
    const token = decodeURIComponent(/reminders\?off=(\S+)/.exec(sent[0]!.text)![1]!);
    for (const bad of [`${token}x`, token.replace("help", "replies"), `${token.split(".")[0]}.help.${"A".repeat(32)}`]) expect((await call("POST", null, `${S}/reminders/off`, { token: bad })).statusCode, bad).toBe(422);
    expect(await ok("POST", null, `${S}/reminders/off`, { token })).toEqual({ off: true, what: "notices" });
    const on = async () => (await ok("GET", asha.token, `${S}/reminders`)).notices.filter((n: { on: boolean }) => n.on).map((n: { kind: string }) => n.kind);
    expect(await on()).toEqual(["replies"]);
    await ok("PUT", asha.token, `${S}/reminders`, { enabled: true, hour: 8 });
    expect(await ok("POST", null, `${S}/reminders/off`, { token: `${asha.id}.${"A".repeat(32)}` }).catch(() => "refused")).toBe("refused");
    expect((await ok("GET", asha.token, `${S}/reminders`)).enabled).toBe(true);
  });

  it("goes with the account, and is in the download", async () => {
    const asha = await join("Asha");
    const bina = await join("Bina");
    await choose(asha.token, "replies");
    const thread = await post(bina.token, "Why is this linear?");
    clock += MINUTE;
    await post(asha.token, "Each number is read once", thread);
    clock += MINUTE;
    await post(bina.token, "Thank you", thread);
    await tick();
    const read = () => learnScoped(sql, practiceStaff(org), (tx) => readLearnerData(tx, org, asha.id));
    expect((await read())["notices"]).toMatchObject({ choices: { replies: true }, notices: [{ kind: "replies", about: "post" }], messages: [{ emailed_at: expect.anything() }], threadsRead: [{ thread }] });
    await ok("DELETE", asha.token, `${S}/me`);
    expect((await read())["notices"]).toBeUndefined();
    // A reply after that is told to nobody who is gone.
    sent = [];
    await post(bina.token, "Is anyone here?", thread);
    await tick();
    expect(sent).toEqual([]);
    await lanes.notices.sweep();
  });
});
