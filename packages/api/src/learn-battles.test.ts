import type Anthropic from "@anthropic-ai/sdk";
import type { PGlite } from "@electric-sql/pglite";
import type { FastifyInstance } from "fastify";
import { afterAll, beforeAll, beforeEach, describe, expect, it } from "vitest";
import { BATTLE_AWAY_S, computerTries, DEFAULT_LEARN_CONFIG, EMPTY_PROBLEM_EXTRAS, type BattleInvite, type BattleLobby, type BattleView, type CodeQuestion, type OrgId } from "@parikshaa/core";
import { RunnerUnavailable, type CodeRunner, type RunRequest, type RunResult } from "@parikshaa/runner";
import { learnScoped, pgliteExecutor, PracticeStore, practiceStaff, readLearnerData } from "@parikshaa/store";
import type { LearnLanes } from "./learn-lanes.js";
import { addOrganisation, addStaff, bearer, enrolTotp, freshDatabase, signIn, wire } from "./testing/harness.js";

/**
 * Battles over the HTTP API, as `parikshaa_app`, so row-level security is live: finding each other, a friend's link, the
 * computer; the clock and the problem that opens by it; who won and by what; the rating; what each side may know; and
 * what a battle leaves in the rest of Learn.
 */
const S = "/practice/nit-practice";
const B = `${S}/battles`;
let now = Date.parse("2027-01-04T10:00:00Z");
const after = (seconds: number) => void (now += seconds * 1000);

/** `N` in the code: that many of the 4 tests pass; without one all do. While `held`, the judge does not answer. */
let held: Promise<void> | null = null;
let down = false;
const runner: CodeRunner = {
  run: async (request: RunRequest): Promise<RunResult> => {
    if (down) throw new RunnerUnavailable("away");
    const wait = request.source.includes("SLOW") ? held : null;
    if (wait !== null) await wait;
    const passes = Number(/PASS(\d)/.exec(request.source)?.[1] ?? request.tests.length);
    const tests = request.tests.map((t, i) => ({ id: t.id, status: i < passes ? ("passed" as const) : ("wrong_answer" as const), timeMs: 5, memoryKb: 100, stdout: "", stderr: "" }));
    return { compiled: true, tests: tests.slice(0, passes + 1) };
  },
};

let db: PGlite;
let app: FastifyInstance;
let lanes: LearnLanes;
let org: OrgId;
let owner = "";
let practice: PracticeStore;
const token: Record<string, string> = {};
const learnerId: Record<string, string> = {};
let made = 0;

const call = (method: string, url: string, who: string | null, body?: object) =>
  app.inject({ method: method as "GET", url, headers: who === null ? {} : bearer(who), ...(body === undefined ? {} : { payload: body }) });
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const ok = async <A = any>(method: string, url: string, who: string | null, body?: object): Promise<A> => {
  const res = await call(method, url, who, body);
  expect(res.statusCode, `${method} ${url}: ${res.payload}`).toBeLessThan(300);
  return res.payload === "" ? (null as A) : (res.json() as A);
};
const refused = async (status: number, error: string, method: string, url: string, who: string | null, body?: object) => {
  const res = await call(method, url, who, body);
  expect([res.statusCode, (res.json() as { error: string }).error], `${method} ${url}: ${res.payload}`).toEqual([status, error]);
};
/** Learners of a test's own, so that no test meets another's battles, ratings or solved problems. */
const learner = async (name: string): Promise<string> => {
  const who = `${name}${++made}`;
  // Each from an address of their own: sign-ups are few from one.
  const res = await app.inject({ method: "POST", url: `${S}/signup`, remoteAddress: `10.0.${made >> 8}.${made & 255}`, payload: { name: who, email: `${who.toLowerCase()}@example.com`, password: "a long enough password" } });
  expect(res.statusCode, res.payload).toBeLessThan(300);
  const session = res.json() as { token: string; learner: { id: string } };
  token[who] = session.token;
  learnerId[who] = session.learner.id;
  return who;
};
const start = (who: string, more: object = {}) => ok<BattleView>("POST", B, token[who]!, { kind: "quick", topic: null, level: "easy", minutes: 10, ...more });
const read = (who: string, id: string) => ok<BattleView>("GET", `${B}/${id}`, token[who]!);
const act = (who: string, id: string, what: string, body?: object) => ok<BattleView>("POST", `${B}/${id}/${what}`, token[who]!, body);
const submit = (who: string, id: string, answer = "print(1)") => call("POST", `${B}/${id}/submit`, token[who]!, { answer, language: "python" });
const lobby = (who: string | null) => ok<BattleLobby>("GET", B, who === null ? null : token[who]!);

const question = (stem: string): CodeQuestion => ({
  id: stem as never,
  kind: "code",
  stem,
  maxScore: 100,
  rubric: [],
  language: "python",
  languages: ["python", "cpp", "java"],
  tests: [1, 2, 3, 4].map((n) => ({ id: `t${n}`, input: n === 1 ? "1" : `HIDDEN${n}`, expected: "1", hidden: n > 1, weight: 1 })),
});
const add = (slug: string, more: { difficulty?: "easy" | "medium"; tags?: string[]; published?: boolean; reserved?: boolean; question?: object } = {}) =>
  practice.addProblem(org, {
    slug,
    title: `The ${slug}`,
    question: (more.question ?? question(slug)) as CodeQuestion,
    difficulty: more.difficulty ?? "easy",
    tags: more.tags ?? ["two-pointers"],
    editorial: `How ${slug} is solved.`,
    hint: `A hint for ${slug}`,
    fromBank: null,
    position: 0,
    published: more.published ?? true,
    reserved: more.reserved ?? false,
    extras: { ...EMPTY_PROBLEM_EXTRAS, hints: [`A hint for ${slug}`] },
  } as never);

/** Two in a battle whose problem is open. */
const pair = async (names: readonly [string, string] = ["Asha", "Bala"], more: object = {}): Promise<{ a: string; b: string; id: string }> => {
  const [a, b] = [await learner(names[0]), await learner(names[1])];
  const waits = await start(a, more);
  expect(waits.state).toBe("waiting");
  const found = await start(b, more);
  expect([found.id, found.state]).toEqual([waits.id, "ready"]);
  after(6);
  await read(a, found.id);
  await read(b, found.id);
  return { a, b, id: found.id };
};

beforeAll(async () => {
  db = await freshDatabase();
  const sql = pgliteExecutor(db);
  const wired = await wire(sql, { client: {} as unknown as Anthropic, runner, now: () => now });
  ({ app, learnLanes: lanes } = wired);
  org = await addOrganisation(wired.identity, "org-a", "NIT");
  await addStaff(wired.identity, org, "owner@nit.test", "owner");
  await db.exec(`SET ROLE parikshaa_app`);
  owner = await signIn(app, "owner@nit.test");
  await enrolTotp(app, owner, now);
  await ok("PUT", "/practice-admin/site", owner, { slug: "nit-practice", title: "NIT", welcome: "", open: true });
  practice = new PracticeStore(sql);
  for (let i = 1; i <= 6; i++) await add(`easy-${i}`);
  await add("stack-1", { tags: ["stack"] });
  await add("medium-1", { difficulty: "medium" });
  // Never in a battle: kept for a stage test, not published, a query, one language's own, another family's.
  await add("kept-1", { published: false, reserved: true });
  await add("draft-1", { published: false });
  await add("sql-1", { question: { ...question("sql-1"), language: "sql", languages: ["sql"] } });
  await add("c-only-1", { question: { ...question("c-only-1"), language: "c", languages: ["c"] } });
  await add("python-only-1", { question: { ...question("python-only-1"), languages: undefined } });
  await add("ml-1");
}, 60_000);
afterAll(() => app?.close());
beforeEach(async () => {
  down = false;
  held = null;
  // Whoever a test before left waiting is not there any more.
  after(120);
});

const setScreen = async (state: "on" | "off") => {
  const { version } = await ok("GET", "/practice-admin/learn-config", owner);
  await ok("PUT", "/practice-admin/learn-config", owner, { version, config: { ...DEFAULT_LEARN_CONFIG, screens: DEFAULT_LEARN_CONFIG.screens.map((s) => (s.id === "battles" ? { ...s, state } : s)) } });
};

describe("the switch", () => {
  it("is off until staff turn it on: every address says so", async () => {
    expect(DEFAULT_LEARN_CONFIG.screens.find((s) => s.id === "battles")?.state).toBe("off");
    const who = await learner("Early");
    await refused(403, "off", "GET", B, null);
    await refused(403, "off", "POST", B, token[who]!, { kind: "computer", level: "easy", minutes: 10 });
    await refused(403, "off", "GET", `${B}/invites/abcdefghjk`, null);
    await setScreen("on");
    // The settings are kept for half a minute.
    after(60);
    const open = await lobby(null);
    expect(open.me).toBeNull();
    // Published code of the main family alone, by the site's patterns.
    expect(open.topics[0]).toEqual({ name: null, easy: 7, medium: 1, hard: 0 });
    expect(open.topics.slice(1)).toEqual([{ name: "Two pointers", easy: 6, medium: 1, hard: 0 }, { name: "Stacks and queues", easy: 1, medium: 0, hard: 0 }]);
  });
});

describe("two learners who look for somebody", () => {
  it("find each other; the problem opens for both at the same moment, by the server's clock", async () => {
    const [a, b] = [await learner("Asha"), await learner("Bala")];
    const waits = await start(a);
    expect(waits).toMatchObject({ state: "waiting", kind: "quick", them: null, problem: null, code: null, total: 0 });
    expect((await lobby(b)).waiting).toEqual([{ id: waits.id, name: waits.me.name, rating: 1200, topic: null, level: "easy", minutes: 10 }]);
    expect((await lobby(a)).waiting).toEqual([]);
    after(4);
    const found = await start(b, { topic: "Two pointers" });
    expect(found).toMatchObject({ id: waits.id, state: "ready", problem: null, total: 4 });
    await refused(409, "not_yet", "GET", `${B}/${found.id}/problem`, token[b]!);
    await refused(409, "not_yet", "POST", `${B}/${found.id}/submit`, token[b]!, { answer: "x", language: "python" });
    after(6);
    const [forA, forB] = [await read(a, found.id), await read(b, found.id)];
    expect(forA.state).toBe("running");
    expect(forA.problem).toEqual(forB.problem);
    expect(forA.them?.name).toBe(forB.me.name);
    expect(Date.parse(forA.endsAt!) - Date.parse(forA.startsAt!)).toBe(600_000);
    // A public username or a number: never the learner's own name or address.
    expect(forA.them?.name).toMatch(/^Player \d{5}$/);
    expect(JSON.stringify(forA)).not.toMatch(/Bala|example\.com/);
  });

  it("only for the same level and length, on a topic both would take, and never themselves", async () => {
    const [a, b, c] = [await learner("Asha"), await learner("Bala"), await learner("Chitra")];
    const waits = await start(a, { topic: "Stacks and queues" });
    expect((await start(b, { topic: "Two pointers" })).state).toBe("waiting");
    expect((await start(c, { minutes: 20 })).state).toBe("waiting");
    // Asked again, the same is the same battle; another ask calls the first off.
    expect((await start(a, { topic: "Stacks and queues" })).id).toBe(waits.id);
    const other = await start(a, { topic: "Stacks and queues", level: "easy", minutes: 30 });
    expect(other.id).not.toBe(waits.id);
    expect((await read(a, waits.id)).state).toBe("cancelled");
    // C changes their mind: any topic, ten minutes. B waits for that.
    const met = await start(c);
    expect(met).toMatchObject({ state: "ready", topic: "Two pointers" });
    expect((await lobby(b)).mine).toMatchObject({ id: met.id, state: "ready" });
  });

  it("not with one whose page has closed", async () => {
    const [a, b] = [await learner("Asha"), await learner("Bala")];
    const waits = await start(a);
    after(13);
    expect((await start(b)).state).toBe("waiting");
    // Back again, A is found by B, who came later: B goes on to A's.
    const back = await read(a, waits.id);
    expect(back.state === "ready" || back.movedTo !== null).toBe(true);
  });

  it("far apart in rating: only after a wait, and then from the page that waits", async () => {
    const [a, b] = [await learner("Asha"), await learner("Bala")];
    await db.exec("RESET ROLE");
    // A has a rated battle behind them.
    await db.query(`INSERT INTO prep_battles (org_id, id, kind, status, difficulty, minutes, problem_id, tests, created_at, starts_at, ends_at, finished_at, winner, ended_by)
      SELECT $1, $2, 'quick', 'over', 'medium', 10, id, 4, now() - interval '9 years', now() - interval '9 years', now() - interval '8 years', now() - interval '8 years', 1, 'solved' FROM practice_problems WHERE org_id = $1 AND slug = 'medium-1'`, [org, `old-${a}`]);
    await db.query(`INSERT INTO prep_battle_players (org_id, battle_id, side, learner_id, name, open, seen_at, rating, rating_after) VALUES ($1, $2, 1, $3, 'x', false, now(), 1500, 1520)`, [org, `old-${a}`, learnerId[a]]);
    await db.exec("SET ROLE parikshaa_app");
    const waits = await start(a);
    expect(waits.me.rating).toBe(1520);
    const later = await start(b);
    expect(later.state).toBe("waiting");
    for (let i = 0; i < 2; i++) {
      after(10);
      await read(a, waits.id);
      expect((await read(b, later.id)).state).toBe("waiting");
    }
    after(10);
    const found = await read(a, waits.id);
    // A's page found B's battle, and goes on to it.
    expect(found.id === later.id || found.movedTo === later.id).toBe(true);
    expect(await read(b, later.id)).toMatchObject({ state: "ready", them: { rating: 1520 } });
    expect((await lobby(a)).mine).toMatchObject({ id: later.id, state: "ready" });
  });

  it("joins one from the list; the second who tries comes too late", async () => {
    const [a, b, c] = [await learner("Asha"), await learner("Bala"), await learner("Chitra")];
    const waits = await start(a, { topic: "Two pointers" });
    const [one, two] = await Promise.all([call("POST", `${B}/${waits.id}/join`, token[b]!), call("POST", `${B}/${waits.id}/join`, token[c]!)]);
    expect([one.statusCode, two.statusCode].sort()).toEqual([200, 409]);
    const late = one.statusCode === 409 ? one : two;
    expect(late.json()).toMatchObject({ error: "battle_gone" });
  });

  it("two starts at once are one battle", async () => {
    const a = await learner("Asha");
    const both = await Promise.all([start(a, { kind: "computer" }), start(a, { kind: "computer" })]);
    expect(both[0]!.id).toBe(both[1]!.id);
  });
});

describe("a battle", () => {
  it("goes to the first who passes every test; the solve is a solve, and the ratings move", async () => {
    const { a, b, id } = await pair();
    const slug = (await read(a, id)).problem!.slug;
    const problem = await ok("GET", `${B}/${id}/problem`, token[a]!);
    expect(problem).toMatchObject({ slug, tags: [], hints: [], editorial: null });
    expect(JSON.stringify(problem)).not.toMatch(/HIDDEN|How easy/);
    // Its own page gives no help either, for the two of them.
    expect((await ok("GET", `${S}/problems/${slug}`, token[a]!)).hints).toEqual([]);

    after(20);
    const wrong = await submit(a, id, "PASS2");
    expect(wrong.json()).toMatchObject({ status: "wrong_answer", passed: 2, total: 4 });
    const seen = await read(b, id);
    expect(seen.them).toMatchObject({ best: 2, tries: [{ at: 20, passed: 2 }] });
    expect(seen.me.best).toBe(0);
    // Submit is shut for 30 seconds, for A alone; Run is not.
    expect(Date.parse((await read(a, id)).submitOpensAt!) - now).toBe(30_000);
    await refused(409, "submit_closed", "POST", `${B}/${id}/submit`, token[a]!, { answer: "print(1)", language: "python" });
    await ok("POST", `${B}/${id}/run`, token[a]!, { language: "python", source: "print(1)" });
    after(29);
    await refused(409, "submit_closed", "POST", `${B}/${id}/submit`, token[a]!, { answer: "print(1)", language: "python" });
    after(1);
    expect((await read(a, id)).submitOpensAt).toBeNull();
    const right = await submit(a, id);
    expect(right.json()).toMatchObject({ status: "passed", firstSolve: true });
    expect((right.json() as { reward: { coins: number } }).reward.coins).toBeGreaterThan(0);

    const [won, lost] = [await read(a, id), await read(b, id)];
    expect(won).toMatchObject({ state: "over", result: { outcome: "won", by: "solved", seconds: 50 }, me: { change: 16 }, them: { change: -16 } });
    expect(lost).toMatchObject({ state: "over", result: { outcome: "lost", by: "solved", seconds: 50 }, me: { change: -16 } });
    await refused(409, "test_over", "POST", `${B}/${id}/submit`, token[b]!, { answer: "print(1)", language: "python" });
    await refused(409, "test_over", "POST", `${B}/${id}/run`, token[b]!, { language: "python", source: "print(1)" });
    // The editorial is open to both now, here.
    expect((await ok("GET", `${B}/${id}/problem`, token[b]!)).editorial).toBe(`How ${slug} is solved.`);
    // Not while a contest with the problem runs: it is shut here as on the problem's own page.
    const { practice } = lanes.base;
    const kept = practice.contestLocked;
    practice.contestLocked = async () => true;
    try {
      expect((await ok("GET", `${B}/${id}/problem`, token[b]!)).editorial).toBeNull();
    } finally {
      practice.contestLocked = kept;
    }
    expect((await ok("GET", `${S}/problems/${slug}/submissions`, token[a]!)).submissions).toHaveLength(1);
    expect((await ok("GET", `${S}/problems/${slug}/submissions`, token[b]!)).submissions).toHaveLength(0);

    const mine = await lobby(a);
    expect(mine.me).toMatchObject({ rating: 1216, rated: 1, won: 1, lost: 0, drawn: 0, history: [1216] });
    expect(mine.recent).toEqual([expect.objectContaining({ id, outcome: "won", change: 16, mine: 4, theirs: 0, total: 4, problem: `The ${slug}` })]);
    expect(mine.mine).toBeNull();
    expect((await lobby(b)).me).toMatchObject({ rating: 1184, lost: 1 });
  });

  it("counts by when the code came in: a slow judge takes nobody's win", async () => {
    const { a, b, id } = await pair();
    let release = () => undefined as void;
    held = new Promise((done) => (release = done));
    after(10);
    const first = submit(a, id, "SLOW print(1)");
    await expect.poll(async () => (await read(b, id)).them?.checking).toBe(true);
    await refused(409, "submit_closed", "POST", `${B}/${id}/submit`, token[a]!, { answer: "print(2)", language: "python" });
    after(5);
    await submit(b, id);
    // B's has passed, but A's came in before it: nobody has won.
    expect((await read(b, id)).state).toBe("running");
    release();
    await first;
    expect(await read(b, id)).toMatchObject({ state: "over", result: { outcome: "lost", by: "solved", seconds: 10 } });
  });

  it("one that the judge had no room for was never a try", async () => {
    const { a, id } = await pair();
    down = true;
    expect((await submit(a, id)).statusCode).toBe(503);
    down = false;
    expect(await read(a, id)).toMatchObject({ submitOpensAt: null, me: { tries: [], checking: false } });
    expect((await submit(a, id)).json()).toMatchObject({ status: "passed" });
  });

  it("ends by the clock: more tests wins, as many is a draw", async () => {
    const one = await pair();
    await submit(one.a, one.id, "PASS1");
    await submit(one.b, one.id, "PASS3");
    for (let i = 0; i < 10; i++) {
      after(60);
      await Promise.all([read(one.a, one.id), read(one.b, one.id)]);
    }
    expect(await read(one.b, one.id)).toMatchObject({ result: { outcome: "won", by: "time", seconds: 600 }, them: { change: -16 } });

    const two = await pair();
    await submit(two.a, two.id, "PASS2");
    await submit(two.b, two.id, "PASS2");
    after(60);
    await Promise.all([read(two.a, two.id), read(two.b, two.id)]);
    // Then both leave: neither has won for that, and the hourly sweep ends it.
    after(3600);
    await lanes.battles.sweep();
    expect((await lobby(two.a)).recent[0]).toMatchObject({ id: two.id, outcome: "draw", change: 0 });
    expect(await read(two.b, two.id)).toMatchObject({ result: { outcome: "draw", by: "time", seconds: 600 } });
  });

  it("goes to the one who stays: the other gave up, or left", async () => {
    const one = await pair();
    after(30);
    expect(await act(one.a, one.id, "quit")).toMatchObject({ result: { outcome: "lost", by: "quit", seconds: 30 } });
    expect(await read(one.b, one.id)).toMatchObject({ result: { outcome: "won", by: "quit" } });

    const two = await pair();
    after(20);
    expect((await read(two.a, two.id)).them?.awayFor).toBe(BATTLE_AWAY_S - 20);
    for (let gone = 20; gone < BATTLE_AWAY_S - 5; gone += 5) {
      after(5);
      expect((await read(two.a, two.id)).state).toBe("running");
    }
    after(5);
    expect(await read(two.a, two.id)).toMatchObject({ result: { outcome: "won", by: "away" } });
  });

  it("the words there are, the codes once both would swap them, and nobody else's eyes", async () => {
    const { a, b, id } = await pair();
    const c = await learner("Chitra");
    await act(a, id, "say", { words: 1 });
    expect((await read(b, id)).them?.said).toMatchObject({ words: 1 });
    after(10);
    expect((await read(b, id)).them?.said).toBeNull();
    expect((await call("POST", `${B}/${id}/say`, token[a]!, { words: 99 })).statusCode).toBe(400);
    await refused(409, "not_yet", "POST", `${B}/${id}/swap`, token[a]!);
    await refused(404, "not_found", "GET", `${B}/${id}`, token[c]!);
    await refused(404, "not_found", "GET", `${B}/${id}/problem`, token[c]!);
    await refused(404, "not_found", "POST", `${B}/${id}/quit`, token[c]!);
    await refused(401, "sign_in_required", "GET", `${B}/${id}`, null);
    await submit(b, id, "PASS1 # mine");
    after(31);
    await read(a, id);
    await submit(b, id, "print('best')");
    expect((await act(a, id, "swap")).swap).toEqual({ mine: true, theirs: false, code: null });
    expect((await read(b, id)).swap).toEqual({ mine: false, theirs: true, code: null });
    // A submitted nothing: B sees that there is none.
    expect((await act(b, id, "swap")).swap).toEqual({ mine: true, theirs: true, code: null });
    expect((await read(a, id)).swap?.code).toEqual({ language: "python", answer: "print('best')" });
  });

  it("nobody is in two: a start while one runs answers that one", async () => {
    const { a, b, id } = await pair();
    expect((await call("POST", B, token[a]!, { kind: "computer", level: "easy", minutes: 10 })).statusCode).toBe(200);
    expect((await start(a, { kind: "computer" })).id).toBe(id);
    const c = await learner("Chitra");
    const link = await start(c, { kind: "friend" });
    await refused(409, "battle_running", "POST", `${B}/invites/${link.code}/accept`, token[b]!);
  });

  it("never on a problem one of them has met", async () => {
    const [a, b] = [await learner("Asha"), await learner("Bala")];
    await ok("POST", `${S}/problems/medium-1/submit`, token[a]!, { answer: "PASS0", language: "python" });
    await refused(409, "no_battle_problem", "POST", B, token[a]!, { kind: "quick", level: "medium", minutes: 20 });
    // B may wait for it, and nobody is found who has met it.
    expect((await start(b, { level: "medium", minutes: 20 })).state).toBe("waiting");
    await refused(409, "no_battle_problem", "POST", `${B}/${(await lobby(b)).mine!.id}/join`, token[a]!);
    await refused(422, "invalid", "POST", B, token[a]!, { kind: "quick", topic: "Cooking", level: "easy", minutes: 10 });
    expect((await call("POST", B, token[a]!, { kind: "quick", level: "easy", minutes: 7 })).statusCode).toBe(400);
  });
});

describe("the computer", () => {
  it("starts at once, passes tests by its pace, is called what it is, and moves no rating", async () => {
    const a = await learner("Asha");
    const battle = await start(a, { kind: "computer", pace: "fast" });
    expect(battle).toMatchObject({ state: "ready", kind: "computer", pace: "fast", them: { name: "Computer", computer: true, rating: null, tries: [] } });
    const tries = computerTries(battle.id, "fast", 10, 4);
    after(6);
    for (const t of tries.slice(0, -1)) {
      // My page asks on meanwhile: away for 90 seconds, I would have lost.
      const next = Date.parse(battle.startsAt!) + t.at * 1000 - 1;
      for (; now < next; now = Math.min(next, now + 60_000)) await read(a, battle.id);
      expect((await read(a, battle.id)).them!.tries).not.toContainEqual(t);
      after(1);
      expect((await read(a, battle.id)).them!.tries.at(-1)).toEqual(t);
    }
    const last = Date.parse(battle.startsAt!) + tries.at(-1)!.at * 1000 + 700;
    for (; now < last - 60_000; now += 60_000) await read(a, battle.id);
    await read(a, battle.id);
    now = last;
    // I was away meanwhile: it is over at its own time, not when I looked.
    expect(await read(a, battle.id)).toMatchObject({ result: { outcome: "lost", by: "solved", seconds: tries.at(-1)!.at }, me: { change: null }, swap: null, rematch: null });
    const { me, recent } = await lobby(a);
    expect(me).toMatchObject({ rating: 1200, rated: 0, won: 0, lost: 0 });
    expect(recent[0]).toMatchObject({ kind: "computer", them: "Computer", outcome: "lost", change: null, theirs: 4 });
    // Again: another battle, on another problem.
    const again = await act(a, battle.id, "rematch");
    expect(again).toMatchObject({ kind: "computer", pace: "fast", state: "ready" });
    expect(again.id).not.toBe(battle.id);
  });

  it("is beaten by code that passes first", async () => {
    const a = await learner("Asha");
    const battle = await start(a, { kind: "computer", pace: "relaxed" });
    after(8);
    await submit(a, battle.id);
    expect(await read(a, battle.id)).toMatchObject({ result: { outcome: "won", by: "solved", seconds: 2 }, them: { computer: true } });
  });
});

describe("a friend's link", () => {
  it("says who asks and for what, and starts the battle for whoever opens it first", async () => {
    const [a, b, c] = [await learner("Asha"), await learner("Bala"), await learner("Chitra")];
    const mine = await start(a, { kind: "friend", topic: "Two pointers", minutes: 20 });
    expect(mine.code).toMatch(/^[a-z0-9]{10}$/);
    const url = `${B}/invites/${mine.code}`;
    expect(await ok<BattleInvite>("GET", url, null)).toEqual({ from: mine.me.name, topic: "Two pointers", level: "easy", minutes: 20, state: "open", id: null, here: true });
    expect(await ok<BattleInvite>("GET", url, token[a]!)).toMatchObject({ state: "mine", id: mine.id });
    // Nobody who looks for an opponent gets it.
    expect((await lobby(b)).waiting).toEqual([]);
    const begun = await ok<BattleView>("POST", `${url}/accept`, token[b]!);
    expect(begun).toMatchObject({ id: mine.id, state: "ready", kind: "friend", code: null });
    expect((await ok<BattleView>("POST", `${url}/accept`, token[b]!)).id).toBe(mine.id);
    await refused(409, "battle_gone", "POST", `${url}/accept`, token[c]!);
    expect(await ok<BattleInvite>("GET", url, token[c]!)).toMatchObject({ state: "gone", id: null });
    after(8);
    await submit(b, mine.id);
    // With a friend: no rating.
    expect(await read(a, mine.id)).toMatchObject({ result: { outcome: "lost" }, me: { change: null }, them: { change: null } });
  });

  it("waits while the friend is away, and is no use a day later or once called off", async () => {
    const [a, b] = [await learner("Asha"), await learner("Bala")];
    const mine = await start(a, { kind: "friend" });
    const url = `${B}/invites/${mine.code}`;
    after(200);
    expect(await ok("GET", url, token[b]!)).toMatchObject({ state: "open", here: false });
    await refused(409, "friend_away", "POST", `${url}/accept`, token[b]!);
    await read(a, mine.id);
    expect((await ok<BattleView>("POST", `${url}/accept`, token[b]!)).state).toBe("ready");

    const c = await learner("Chitra");
    const late = await start(c, { kind: "friend" });
    after(25 * 3600);
    expect(await ok("GET", `${B}/invites/${late.code}`, token[b]!)).toMatchObject({ state: "gone" });
    const off = await start(c, { kind: "friend" });
    await call("POST", `${B}/${off.id}/cancel`, token[c]!);
    expect(await ok("GET", `${B}/invites/${off.code}`, null)).toMatchObject({ state: "gone" });
    await refused(404, "not_found", "GET", `${B}/invites/aaaaaaaaaa`, null);
  });

  it("a rematch: asked for by one, shown to the other, and taken by either way in", async () => {
    const { a, b, id } = await pair();
    await act(a, id, "quit");
    const asked = await act(a, id, "rematch");
    expect(asked).toMatchObject({ kind: "friend", state: "waiting" });
    expect((await act(a, id, "rematch")).id).toBe(asked.id);
    expect((await read(b, id)).rematch).toEqual({ code: asked.code, id: asked.id, mine: false });
    expect((await read(a, id)).rematch).toMatchObject({ mine: true });
    expect(await act(b, id, "rematch")).toMatchObject({ id: asked.id, state: "ready" });
  });
});

describe("the rest of Learn", () => {
  it("closes the tutor while a battle runs, and opens it after", async () => {
    const { a, id } = await pair();
    const who = { orgId: org, id: learnerId[a]! } as never;
    const site = { orgId: org } as never;
    expect((await lanes.runningPaper(site, who))?.size).toBe(1);
    await act(a, id, "quit");
    expect(await lanes.runningPaper(site, who)).toBeNull();
  });

  it("no battle starts while a proctored contest runs", async () => {
    const a = await learner("Asha");
    const kept = lanes.base.practice.liveContestProblems;
    lanes.base.practice.liveContestProblems = async () => new Set(["p"]);
    try {
      expect((await lobby(a)).closed).toBe(true);
      await refused(403, "battles_closed", "POST", B, token[a]!, { kind: "computer", level: "easy", minutes: 10 });
    } finally {
      lanes.base.practice.liveContestProblems = kept;
    }
    // Whatever its questions were made from: one of questions written in the contest has no practice problem to name.
    const any = lanes.base.practice.liveContest;
    lanes.base.practice.liveContest = async () => true;
    try {
      expect((await lobby(a)).closed).toBe(true);
      await refused(403, "battles_closed", "POST", B, token[a]!, { kind: "computer", level: "easy", minutes: 10 });
    } finally {
      lanes.base.practice.liveContest = any;
    }
    expect((await lobby(a)).closed).toBe(false);
  });

  it("while a battle runs, its problem is submitted in the battle alone, and its editorial's dry runs are shut on every page", async () => {
    const { a, id } = await pair();
    const { slug } = (await read(a, id)).problem!;
    const at = `${S}/problems/${slug}`;
    const problem = (await practice.problemBySlug(practiceStaff(org), slug))!;
    for (let i = 0; i < 3; i++) await practice.addSubmission({ orgId: org, actor: "learner", learnerId: learnerId[a]! }, { problemId: problem.id, contestId: null, language: "python", answer: "x", status: "wrong_answer", passed: 0, total: 4, timeMs: null, memoryKb: null });
    await refused(409, "battle_running", "POST", `${at}/submit`, token[a]!, { answer: "print(1)", language: "python" });
    await refused(403, "editorial_locked", "GET", `${at}/visuals/walk`, token[a]!);
    await act(a, id, "quit");
    // Over, three wrong tries open it as ever: there is just no dry run by that name.
    await refused(404, "not_found", "GET", `${at}/visuals/walk`, token[a]!);
    await ok("POST", `${at}/submit`, token[a]!, { answer: "print(1)", language: "python" });
  });

  it("a problem whose battle was given up pays half when it is solved after, as one whose editorial was open", async () => {
    const coins = async (who: string, slug: string) => (await ok("POST", `${S}/problems/${slug}/submit`, token[who]!, { answer: "print(1)", language: "python" })).reward as { coins: number; reasons: string[] };
    const a = await learner("Asha");
    const battle = await start(a, { kind: "computer" });
    after(6);
    const { slug } = (await read(a, battle.id)).problem!;
    await act(a, battle.id, "quit");
    const given = await coins(a, slug);
    const plain = await coins(await learner("Bala"), slug);
    expect(given.reasons).toContain("solve_after_solution");
    expect(plain.reasons).toContain("solve");
    // Solved in the battle, it pays as any solve.
    const c = await learner("Chitra");
    const won = await start(c, { kind: "computer" });
    after(6);
    await read(c, won.id);
    expect((await submit(c, won.id)).json().reward.reasons).toContain("solve");
  });

  it("the other one's solution is shut while a contest with the problem runs", async () => {
    const { a, b, id } = await pair();
    await submit(a, id, "print('mine')");
    await act(a, id, "swap");
    expect((await act(b, id, "swap")).swap).toMatchObject({ code: { answer: "print('mine')" } });
    const problem = (await practice.problemBySlug(practiceStaff(org), (await read(b, id)).problem!.slug))!;
    const kept = lanes.base.practice.liveContestProblems;
    lanes.base.practice.liveContestProblems = async () => new Set([problem.id]);
    try {
      expect((await read(b, id)).swap).toEqual({ mine: true, theirs: true, code: null });
    } finally {
      lanes.base.practice.liveContestProblems = kept;
    }
    expect((await read(b, id)).swap!.code).not.toBeNull();
  });

  it("while questions on my code are open, no program of mine runs: not in a battle, nor on a problem's page", async () => {
    const { a, id } = await pair();
    const kept = lanes.base.practice.questionsOpen;
    lanes.base.practice.questionsOpen = async (_org, who) => who === learnerId[a];
    try {
      const code = { source: "print(1)", language: "python" };
      await refused(409, "questions_open", "POST", `${B}/${id}/run`, token[a]!, code);
      await refused(409, "questions_open", "POST", `${B}/${id}/submit`, token[a]!, { answer: "print(1)", language: "python" });
      await refused(409, "questions_open", "POST", `${S}/problems/medium-1/run`, token[a]!, code);
      await refused(409, "questions_open", "POST", `${S}/problems/medium-1/submit`, token[a]!, { answer: "print(1)", language: "python" });
    } finally {
      lanes.base.practice.questionsOpen = kept;
    }
    // Refused before it was kept: it cost no try, and no wait.
    expect((await submit(a, id)).statusCode).toBe(200);
  });

  it("a deleted account leaves the other one's battle, without name or code; the download has the learner's own", async () => {
    const { a, b, id } = await pair();
    await submit(a, id, "print('kept')");
    const [c, d] = [await learner("Chitra"), await learner("Dev")];
    const waits = await start(c);
    const run = await start(d);
    expect(run.id).toBe(waits.id);
    after(6);
    const mine = await learnScoped(lanes.base.sql, practiceStaff(org), (tx) => readLearnerData(tx, org, learnerId[a]!));
    expect(mine["battles"]).toEqual([expect.objectContaining({ against: "a learner", result: "won", rating: 1216, submissions: [expect.objectContaining({ answer: "print('kept')" })] })]);
    expect(JSON.stringify(mine["battles"])).not.toContain(learnerId[b]!);

    await act(a, id, "swap");
    await act(b, id, "swap");
    for (const who of [a, c]) await ok("DELETE", `${S}/me`, token[who]!);
    const left = await read(b, id);
    expect(left).toMatchObject({ them: { name: "A former learner", tries: [] }, result: { outcome: "lost" }, swap: { theirs: false, code: null } });
    expect(await read(d, run.id)).toMatchObject({ result: { outcome: "won", by: "quit" }, me: { change: null } });
  });
});
