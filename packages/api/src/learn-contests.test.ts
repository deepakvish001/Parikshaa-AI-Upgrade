import type Anthropic from "@anthropic-ai/sdk";
import type { PGlite } from "@electric-sql/pglite";
import type { FastifyInstance } from "fastify";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { DEFAULT_LEARN_CONFIG, DEVICE_HEADER, LEARN_FEATURE_IDS, RATING_BANDS, type CodeQuestion, type LearnFeatureId, type OrgId } from "@parikshaa/core";
import type { CodeRunner, RunRequest, RunResult } from "@parikshaa/runner";
import { MemoryBlobs, PracticeStore, practiceStaff, pgliteExecutor, readLearnerData, learnScoped } from "@parikshaa/store";
import type { LearnLanes } from "./learn-lanes.js";
import { CONTEST_RANK_COINS, titleOf } from "./prep-community.js";
import { addOrganisation, addStaff, bearer, enrolTotp, freshDatabase, signIn, wire } from "./testing/harness.js";

/**
 * TP6, lane F, over the HTTP API: a proctored contest taken by three learners and published joins the rating the
 * practice contests keep, once, with its coins; staff take it back and rate it again; its problems and editorials are
 * released; a learner takes it again against its clock; and both kinds are in one list. Off until switched on. As
 * `parikshaa_app`, so row-level security is live. The clock is the test's.
 */
const MIN = 60_000;
const START = Date.parse("2026-12-20T10:00:00Z");
const END = START + 60 * MIN;
const S = "/practice/nit-practice";
const CUP = `${S}/proctored-contests/december-cup`;
const AFTER = `${S}/contest-after/proctored/december-cup`;
let now = START - 60 * MIN;

/** WRONG fails, anything else passes. */
const runner: CodeRunner = {
  run: async (request: RunRequest): Promise<RunResult> => ({
    compiled: true,
    tests: request.tests.map((t) => ({ id: t.id, status: request.source.includes("WRONG") ? ("wrong_answer" as const) : ("passed" as const), timeMs: 5, memoryKb: 100, stdout: "", stderr: "" })),
  }),
};

let db: PGlite;
let app: FastifyInstance;
let lanes: LearnLanes;
let org: OrgId;
let owner = "";
let viewer = "";
let practice: PracticeStore;
let cup = "";
const token: Record<string, string> = {};
const attempt: Record<string, string> = {};
const problem: Record<string, string> = {};

const call = (method: string, url: string, who: string | null, body?: object, device?: string) =>
  app.inject({ method: method as "GET", url, headers: { ...(who === null ? {} : bearer(who)), ...(device === undefined ? {} : { [DEVICE_HEADER]: device }) }, ...(body === undefined ? {} : { payload: body }) });
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const ok = async (method: string, url: string, who: string | null, body?: object, device?: string): Promise<any> => {
  const res = await call(method, url, who, body, device);
  expect(res.statusCode, `${method} ${url}: ${res.payload}`).toBeLessThan(300);
  return res.payload === "" ? null : res.json();
};
const refused = async (status: number, error: string, method: string, url: string, who: string | null, body?: object) => {
  const res = await call(method, url, who, body);
  expect([res.statusCode, res.json().error], res.payload).toEqual([status, error]);
};
const asOwner = async (text: string, params: unknown[] = []) => {
  await db.exec("RESET ROLE");
  try {
    return (await db.query<Record<string, unknown>>(text, params)).rows;
  } finally {
    await db.exec("SET ROLE parikshaa_app");
  }
};
/** The settings are kept 30 s: the test's clock moves past them. */
const turnOn = async (...features: LearnFeatureId[]) => {
  const { version } = await ok("GET", "/practice-admin/learn-config", owner);
  await ok("PUT", "/practice-admin/learn-config", owner, { config: { ...DEFAULT_LEARN_CONFIG, socialProofFloor: 1, features: Object.fromEntries(LEARN_FEATURE_IDS.map((f) => [f, features.includes(f)])) }, version });
};
const question = (stem: string): CodeQuestion => ({
  id: stem as never,
  kind: "code",
  stem,
  maxScore: 100,
  rubric: [],
  language: "python",
  languages: ["python"],
  tests: [{ id: "s1", input: "1", expected: "1", hidden: false, weight: 1 }, { id: "h2", input: "SECRET", expected: "2", hidden: true, weight: 1 }],
});
const coins = async (name: string) => (await asOwner(`SELECT c.amount FROM prep_coins c JOIN learners l ON l.id = c.learner_id WHERE l.name = $1 AND c.rule = 'contest_rank' ORDER BY c.amount`, [name])).map((r) => Number(r["amount"]));
const ratings = async () => (await asOwner(`SELECT l.name, r.rank, r.before, r.after FROM prep_ratings r JOIN learners l ON l.id = r.learner_id WHERE r.proctored ORDER BY r.rank, l.name`)).map((r) => [r["name"], r["rank"], r["before"], r["after"]]);

beforeAll(async () => {
  db = await freshDatabase();
  const sql = pgliteExecutor(db);
  const wired = await wire(sql, { client: {} as unknown as Anthropic, runner, now: () => now, testBlobs: new MemoryBlobs(), mailer: { send: async () => undefined } });
  ({ app, learnLanes: lanes } = wired);
  org = await addOrganisation(wired.identity, "org-a", "NIT");
  await addStaff(wired.identity, org, "owner@nit.test", "owner");
  await addStaff(wired.identity, org, "viewer@nit.test", "viewer");
  await addStaff(wired.identity, org, "reviewer@nit.test", "content_reviewer");
  await db.exec(`UPDATE organisations SET integrity_min_reviewers = 1 WHERE id = 'org-a'`);
  await db.exec(`SET ROLE parikshaa_app`);
  owner = await signIn(app, "owner@nit.test");
  viewer = await signIn(app, "viewer@nit.test");
  await enrolTotp(app, owner, now);
  await ok("PUT", "/practice-admin/site", owner, { slug: "nit-practice", title: "NIT", welcome: "", open: true });
  await ok("PUT", "/privacy", owner, { controllerName: "NIT", grievanceName: "Officer", grievanceEmail: "g@nit.test", purpose: "To run contests fairly.", retentionDays: 365 });
  for (const name of ["Asha", "Bala", "Chitra", "Dev"]) token[name] = (await ok("POST", `${S}/signup`, null, { name, email: `${name.toLowerCase()}@example.com`, password: "a long enough password" })).token;
  await asOwner(`UPDATE learners SET email_verified_at = now()`);
  practice = new PracticeStore(sql);
  const add = async (slug: string, editorial: string) => (await practice.addProblem(org, { slug, title: `The ${slug}`, question: question(slug), difficulty: "easy", tags: [], editorial, fromBank: null, position: 0, published: false })).id;
  problem["A"] = await add("lift", "Count the floors.\n\n[[visual: floors]]");
  problem["B"] = await add("queue", "");
  problem["C"] = await add("chai", "Boil it.");

  // The contest, end to end: scheduled, three enter, two submit, results published.
  const at = (ms: number) => new Date(ms).toISOString();
  cup = (await ok("POST", "/contests", owner, { slug: "december-cup", title: "December Cup", startsAt: at(START), endsAt: at(END), preset: "standard", languages: ["python"], identityReviewTop: 0 })).id;
  await ok("POST", `/contests/${cup}/problems`, owner, { problems: [{ problemId: problem["A"], letter: "A", points: 100 }, { problemId: problem["B"], letter: "B", points: 200 }] });
  await ok("POST", `/contests/${cup}/schedule`, owner);
  const { rulesVersion } = await ok("GET", CUP, token["Asha"]!);
  now = START - 20 * MIN;
  for (const name of ["Asha", "Bala", "Chitra"]) {
    await ok("POST", `${CUP}/registration`, token[name]!, { displayName: name, adult: true, rulesVersion });
    const enter = { deviceId: `device-${name}`, camera: false };
    const asking = await call("POST", `${CUP}/enter`, token[name]!, enter);
    const { notice } = asking.json() as { notice: { version: number; hash: string } };
    attempt[name] = (await ok("POST", `${CUP}/enter`, token[name]!, { ...enter, consent: { noticeVersion: notice.version, noticeHash: notice.hash } })).attemptToken;
  }
  const submit = (name: string, minute: number, letter: string, source: string) => {
    now = START + minute * MIN;
    return ok("POST", "/attempts/me/contest/submit", attempt[name]!, { letter, language: "python", source }, `device-${name}`);
  };
  await submit("Bala", 5, "A", "WRONG");
  await submit("Asha", 10, "A", "print(1)");
  await submit("Bala", 12, "A", "print(2)");
  now = END + MIN;
  await asOwner(`UPDATE exam_contests SET state = 'ended' WHERE id = $1`, [cup]);
}, 60_000);

afterAll(async () => {
  await app.close();
  await db.close();
});

describe("contests, the rest", () => {
  it("is off until switched on, and its staff calls keep their permissions", async () => {
    await refused(403, "off", "GET", `${S}/contest-list`, null);
    await refused(403, "off", "GET", `${S}/contest-rating`, token["Asha"]!);
    await refused(403, "off", "GET", AFTER, token["Asha"]!);
    await refused(403, "off", "POST", `${AFTER}/runs`, token["Asha"]!);
    await refused(401, "sign_in_required", "GET", `${S}/contest-rating`, null);
    await refused(403, "forbidden", "POST", `/practice-admin/contest-learn/proctored/${cup}/release`, viewer);
    await refused(403, "forbidden", "PUT", "/practice-admin/contest-learn/settings", viewer, { title: "x", lede: "", autoRate: true, minField: 2, rankCoins: [], version: 0 });
    await lanes.contests.sweep();
    expect(await ratings()).toEqual([]);
  });

  it("rates a contest once its results are published: those who submitted, with the first places' coins, once", async () => {
    await turnOn("contestRating");
    now += MIN;
    expect(await ok("GET", `${S}/contest-rating`, token["Asha"]!)).toMatchObject({ rating: null, title: "Unrated", contests: 0, history: [] });
    await refused(409, "not_published", "POST", `/practice-admin/contest-ratings/${cup}/rate`, owner);
    await ok("POST", `/contests/${cup}/results/publish`, owner);
    now += 2 * MIN;
    // Many at once, and the sweep beside them: one rating, one payment.
    await Promise.all([...["Asha", "Bala", "Chitra"].map((n) => ok("GET", `${S}/contest-rating`, token[n]!)), lanes.contests.sweep()]);
    // Chitra opened it and sent nothing: not rated.
    expect(await ratings()).toEqual([["Asha", 1, 1500, 1532], ["Bala", 2, 1500, 1468]]);
    expect([await coins("Asha"), await coins("Bala"), await coins("Chitra")]).toEqual([[CONTEST_RANK_COINS[0]], [CONTEST_RANK_COINS[1]], []]);
    const mine = await ok("GET", `${S}/contest-rating`, token["Asha"]!);
    expect(mine).toMatchObject({ rating: 1532, title: "Coder", best: 1532, contests: 1, next: { name: "Expert", toGo: 68 }, history: [{ kind: "proctored", slug: "december-cup", title: "December Cup", rank: 1, field: 2 }] });
    expect(JSON.stringify(mine)).not.toContain("Bala");
    // The practice pages' own rating reads the same history: the first-contest badge comes with it.
    const old = await ok("GET", `${S}/rating`, token["Asha"]!);
    expect(old.me).toMatchObject({ rating: 1532, history: [{ contest: "December Cup", kind: "proctored", slug: "december-cup", rank: 1 }] });
    // Its table is closed, and whoever has no public profile has neither a name nor a title to show elsewhere.
    for (const who of [null, token["Bala"]!]) expect((await ok("GET", `${S}/rating`, who)).board).toEqual([]);
    const ids = (await asOwner(`SELECT id FROM learners WHERE name IN ('Asha', 'Bala')`)).map((r) => String(r["id"]));
    expect([ids.length, (await lanes.contests.base.community.people(org, ids)).size]).toEqual([2, 0]);
    expect(old.me.achievements.find((a: { id: string }) => a.id === "first_contest").earned).toBe(true);
    // A page of hers that others read names an open and listed contest; one for a list, or unlisted, goes without its name.
    const shown = async () => (await lanes.contests.base.community.contestsOf(org, asha)).history.map((h) => [h.contest, h.slug, h.rank]);
    const [{ id: asha }] = (await asOwner(`SELECT id FROM learners WHERE name = 'Asha'`)) as [{ id: string }];
    expect(await shown()).toEqual([["December Cup", "december-cup", 1]]);
    for (const [hide, back] of [[`eligibility = '{"kind":"list","emails":["asha@example.com"]}'`, `eligibility = '{"kind":"open"}'`], [`visibility = 'unlisted'`, `visibility = 'listed'`]]) {
      await asOwner(`UPDATE exam_contests SET ${hide} WHERE id = $1`, [cup]);
      expect(await shown()).toEqual([["Contest", "", 1]]);
      expect((await ok("GET", `${S}/rating`, token["Asha"]!)).me.history).toMatchObject([{ contest: "December Cup" }]);
      await asOwner(`UPDATE exam_contests SET ${back} WHERE id = $1`, [cup]);
    }
  });

  it("starts the next practice contest from the rating a proctored one left", async () => {
    const T = now + 10 * MIN;
    const weekly = await ok("POST", "/practice-admin/contests", owner, { title: "Weekly", description: "", startsAt: new Date(T).toISOString(), endsAt: new Date(T + 30 * MIN).toISOString(), problemIds: [problem["C"]] });
    const send = (name: string, minute: number, answer: string) => {
      now = T + minute * MIN;
      return ok("POST", `${S}/problems/chai/submit`, token[name]!, { answer, language: "python", contest: weekly.slug });
    };
    await send("Bala", 1, "print(1)");
    await send("Asha", 2, "print(1)");
    // Just over, an answer that came in on time may still be with the judge: its ranks are settled a few minutes on.
    now = T + 31 * MIN;
    expect((await ok("GET", `${S}/contest-rating`, token["Bala"]!)).history).toHaveLength(1);
    now = T + 36 * MIN;
    const { history } = await ok("GET", `${S}/contest-rating`, token["Bala"]!);
    expect(history.map((h: { kind: string; before: number }) => [h.kind, h.before])).toEqual([["proctored", 1500], ["practice", 1468]]);
    // A later contest rests on the cup's rating: it cannot be taken back.
    await refused(409, "later_rated", "POST", `/practice-admin/contest-ratings/${cup}/undo`, owner);
    await asOwner(`DELETE FROM prep_ratings WHERE NOT proctored`);
    await asOwner(`UPDATE contests SET starts_at = now() + interval '900 days', ends_at = now() + interval '901 days' WHERE id = $1`, [weekly.id]);
  });

  it("counts a practice contest that ended before a proctored one was rated but is rated after it", async () => {
    const T = now + 10 * MIN;
    const late = await ok("POST", "/practice-admin/contests", owner, { title: "Late", description: "", startsAt: new Date(T).toISOString(), endsAt: new Date(T + 30 * MIN).toISOString(), problemIds: [problem["C"]] });
    for (const [name, minute] of [["Bala", 1], ["Asha", 2]] as const) {
      now = T + minute * MIN;
      await ok("POST", `${S}/problems/chai/submit`, token[name]!, { answer: "print(1)", language: "python", contest: late.slug });
    }
    // As if the cup's rating had been written a minute after it ended.
    await asOwner(`UPDATE prep_ratings SET rated_at = $1`, [new Date(T + 31 * MIN)]);
    now = T + 36 * MIN;
    const { history, rating } = await ok("GET", `${S}/contest-rating`, token["Bala"]!);
    expect(history.map((h: { kind: string; before: number }) => [h.kind, h.before])).toEqual([["proctored", 1500], ["practice", 1468]]);
    expect(rating).toBe(history[1].after);
    expect(rating).toBeGreaterThan(1468);
    await refused(409, "later_rated", "POST", `/practice-admin/contest-ratings/${cup}/undo`, owner);
    await asOwner(`DELETE FROM prep_ratings WHERE NOT proctored`);
    await asOwner(`DELETE FROM prep_coins WHERE key = $1`, [`contest_rank:${late.id}`]);
    await asOwner(`UPDATE contests SET starts_at = now() + interval '900 days', ends_at = now() + interval '901 days' WHERE id = $1`, [late.id]);
  });

  it("lets staff take a rating back, hold it, and rate again; coins are never paid twice", async () => {
    expect(await ok("POST", `/practice-admin/contest-ratings/${cup}/undo`, owner)).toEqual({ learners: 2 });
    await lanes.contests.sweep();
    expect(await ratings()).toEqual([]);
    await refused(409, "not_rated", "POST", `/practice-admin/contest-ratings/${cup}/undo`, owner);
    expect(await ok("POST", `/practice-admin/contest-ratings/${cup}/rate`, owner)).toEqual({ field: 2 });
    await refused(409, "already_rated", "POST", `/practice-admin/contest-ratings/${cup}/rate`, owner);
    expect(await ratings()).toHaveLength(2);
    // 75: her second place in the practice contest.
    expect(await coins("Asha")).toEqual([75, 100]);
    expect((await ok("GET", `/practice-admin/contest-ratings/${cup}`, owner)).changes).toEqual([{ name: "Asha", rank: 1, before: 1500, after: 1532 }, { name: "Bala", rank: 2, before: 1500, after: 1468 }]);
    // A person's to read, as all of a proctored contest is: a viewer may, and a viewer's key may not.
    expect((await ok("GET", `/practice-admin/contest-ratings/${cup}`, viewer)).changes).toHaveLength(2);
    const { secret } = await ok("POST", "/api-keys", owner, { name: "Reports", role: "viewer" });
    await refused(403, "forbidden", "GET", `/practice-admin/contest-ratings/${cup}`, secret);
    const audit = (await asOwner(`SELECT action FROM audit_log WHERE action LIKE 'contest.rat%' ORDER BY at`)).map((r) => r["action"]);
    expect(audit).toEqual(["contest.rating_undone", "contest.rated"]);
  });

  it("keeps staff's settings, refuses wrong ones and a stale save", async () => {
    const url = "/practice-admin/contest-learn/settings";
    const draft = { title: "Contests", lede: "Real rounds.", autoRate: false, minField: 5, rankCoins: [50, 20] };
    expect(await ok("PUT", url, owner, { ...draft, version: 0 })).toMatchObject({ ...draft, version: 1, updatedBy: expect.any(String) });
    await refused(409, "stale", "PUT", url, owner, { ...draft, version: 0 });
    await refused(422, "invalid", "PUT", url, owner, { ...draft, rankCoins: [20, 50], version: 1 });
    await ok("PUT", url, owner, { ...draft, autoRate: true, minField: 2, version: 1 });
    // The coins are the owner's to change; a reviewer saves the rest.
    const reviewer = await signIn(app, "reviewer@nit.test");
    await enrolTotp(app, reviewer, now);
    await refused(403, "forbidden", "PUT", url, reviewer, { ...draft, rankCoins: [1000, 1000], version: 2 });
    await ok("PUT", url, reviewer, { ...draft, autoRate: true, minField: 2, version: 2 });
  });

  it("releases the problems and editorials once the contest is over, never while another contest has one", async () => {
    await turnOn("contestRating", "contestVirtual", "contestOneList");
    now += MIN;
    const before = await ok("GET", AFTER, token["Asha"]!);
    expect(before).toMatchObject({ released: false, took: true, minutes: 60, runs: { closed: "problems", mine: [] } });
    expect(before.problems).toEqual([
      { letter: "A", points: 100, title: "The lift", slug: null, difficulty: null, editorial: false, status: null, inContest: true },
      { letter: "B", points: 200, title: "The queue", slug: null, difficulty: null, editorial: false, status: null, inContest: false },
    ]);
    await refused(404, "not_found", "GET", `${AFTER}/editorials/A`, token["Asha"]!);
    await refused(409, "runs_closed", "POST", `${AFTER}/runs`, token["Asha"]!);
    expect((await ok("GET", `${CUP}/result`, token["Asha"]!)).problems.map((p: { editorial: unknown }) => p.editorial)).toEqual([null, null]);

    const release = `/practice-admin/contest-learn/proctored/${cup}/release`;
    await asOwner(`UPDATE contests SET problem_ids = array_append(problem_ids, $1)`, [problem["B"]]);
    await refused(409, "in_other_contest", "POST", release, owner);
    await asOwner(`UPDATE contests SET problem_ids = array_remove(problem_ids, $1)`, [problem["B"]]);
    // A multiple-choice question is kept by where it was copied from: a contest still to come has it as much.
    const next = await ok("POST", "/contests", owner, { slug: "next-cup", title: "Next Cup", startsAt: new Date(now + 600 * MIN).toISOString(), endsAt: new Date(now + 660 * MIN).toISOString(), preset: "standard", languages: ["python"] });
    await asOwner(`INSERT INTO learn_contest_mcq_sources (org_id, contest_id, question_id, problem_id) VALUES ('org-a', $1, 'q_copied', $2)`, [next.id, problem["A"]]);
    expect((await call("POST", release, owner)).json()).toMatchObject({ error: "in_other_contest", message: expect.stringContaining("Next Cup") });
    await asOwner(`DELETE FROM learn_contest_mcq_sources WHERE contest_id = $1`, [next.id]);
    expect(await ok("POST", release, owner)).toEqual({ shown: 2, problems: 2 });
    expect(await ok("POST", release, owner)).toEqual({ shown: 0, problems: 2 });
    const open = await ok("GET", AFTER, null);
    expect(open.problems.map((p: { slug: string; editorial: boolean }) => [p.slug, p.editorial])).toEqual([["lift", true], ["queue", false]]);
    expect(open.took).toBe(false);
    // Its editorial is for everyone now, a picture's marker given as words; nothing of a hidden test.
    const editorial = await ok("GET", `${AFTER}/editorials/A`, null);
    expect(editorial.editorial).toContain("Count the floors.");
    expect(editorial.editorial).not.toContain("[[");
    // Used again in a contest that runs now: shut, to one who took the cup and to a visitor.
    const again = await ok("POST", "/practice-admin/contests", owner, { title: "Uses the lift", description: "", startsAt: new Date(now + MIN).toISOString(), endsAt: new Date(now + 10 * MIN).toISOString(), problemIds: [problem["A"]] });
    now += 2 * MIN;
    for (const who of [null, token["Asha"]!]) await refused(409, "contest_running", "GET", `${AFTER}/editorials/A`, who);
    await asOwner(`DELETE FROM contests WHERE id = $1`, [again.id]);
    now += 10 * MIN;
    await ok("GET", `${AFTER}/editorials/A`, null);
    expect((await ok("GET", `${CUP}/result`, token["Asha"]!)).problems.map((p: { editorial: unknown }) => p.editorial)).toEqual(["lift", "queue"]);
    // Read before the problem is solved in practice, the editorial leaves half the solve's coins.
    await ok("GET", `${AFTER}/editorials/A`, token["Bala"]!);
    const solve = async (name: string) => (await ok("POST", `${S}/problems/lift/submit`, token[name]!, { answer: "print(1)", language: "python" })).reward.reasons;
    expect([await solve("Bala"), await solve("Chitra")]).toEqual([expect.arrayContaining(["solve_after_solution"]), expect.arrayContaining(["solve"])]);
    const view = await ok("GET", "/practice-admin/contest-learn", owner);
    expect(view.contests).toEqual([expect.objectContaining({ kind: "proctored", id: cup, ratedField: 2, problems: { total: 2, inBank: 2, shown: 2, withEditorial: 1, noEditorial: ["The queue"] } })]);
    expect(view.spread).toEqual([{ from: 1400, learners: 1 }, { from: 1500, learners: 1 }]);
    expect(JSON.stringify(view)).not.toContain("SECRET");
  });

  it("lets a learner take it again against its clock, one run at a time, and says the place it would have had", async () => {
    const dev = token["Dev"]!;
    const started = await ok("POST", `${AFTER}/runs`, dev);
    expect(started.runs.mine).toMatchObject([{ solved: 0, of: 2, place: null, finishedAt: null }]);
    // The refusal names the run, and the older list's page reads it on its own.
    expect((await call("POST", `${AFTER}/runs`, dev)).json()).toMatchObject({ error: "run_open", run: { id: started.runs.mine[0].id, kind: "proctored", slug: "december-cup", title: "December Cup" } });
    expect((await ok("GET", `${S}/contest-runs`, dev)).runs).toMatchObject([{ slug: "december-cup" }]);
    expect((await ok("GET", `${S}/contest-runs`, token["Asha"]!)).runs).toEqual([]);
    await refused(401, "sign_in_required", "GET", `${S}/contest-runs`, null);
    await refused(409, "run_open", "GET", `${AFTER}/editorials/A`, dev);
    // Each of its problems' pages carries the run and the server's clock, for this learner alone.
    const page = async (slug: string, who: string | null) => (await ok("GET", `${S}/problems/${slug}`, who)).run;
    const clock = { id: started.runs.mine[0].id, kind: "proctored", slug: "december-cup", title: "December Cup", endsAt: started.runs.mine[0].endsAt, now: new Date(now).toISOString() };
    expect(await page("lift", dev)).toEqual({ ...clock, letter: "A" });
    expect(await page("queue", dev)).toEqual({ ...clock, letter: "B" });
    await asOwner(`UPDATE practice_problems SET published = true WHERE slug = 'chai'`);
    expect([await page("chai", dev), await page("lift", token["Asha"]!), await page("lift", null)]).toEqual([null, null, null]);
    await asOwner(`UPDATE practice_problems SET published = false WHERE slug = 'chai'`);
    const from = now;
    // Outside a contest a submission is stamped by the database: set to the test's clock.
    const send = async (minute: number, slug: string, answer: string) => {
      now = from + minute * MIN;
      await ok("POST", `${S}/problems/${slug}/submit`, dev, { answer, language: "python" });
      await asOwner(`UPDATE practice_submissions SET created_at = $1 WHERE id = (SELECT id FROM practice_submissions ORDER BY created_at DESC LIMIT 1)`, [new Date(now)]);
    };
    await send(4, "lift", "WRONG");
    await send(6, "lift", "print(1)");
    now += MIN;
    // Another learner's run is nobody else's to end or see.
    const id = started.runs.mine[0].id;
    await refused(404, "not_found", "POST", `${S}/contest-runs/${id}/finish`, token["Asha"]!);
    expect((await ok("GET", AFTER, token["Asha"]!)).runs.mine).toEqual([]);
    expect((await ok("GET", `${S}/contest-list`, dev)).runs).toMatchObject([{ id, slug: "december-cup", kind: "proctored" }]);
    await ok("POST", `${S}/contest-runs/${id}/finish`, dev);
    await ok("POST", `${S}/contest-runs/${id}/finish`, dev);
    expect(await page("lift", dev)).toBeNull();
    await send(8, "queue", "print(1)");
    const done = await ok("GET", AFTER, dev);
    // Asha: 1 solved, 10 minutes. Dev: 1 solved, 6 + 20. Bala: 1 solved, 12 + 20. What came after the end does not count.
    expect(done.runs.mine).toMatchObject([{ solved: 1, penalty: 26, place: { rank: 2, of: 4 }, problems: [{ letter: "A", minute: 6, wrong: 1 }, { letter: "B", minute: null, wrong: 0 }] }]);
    expect(done.problems.map((p: { status: string }) => p.status)).toEqual(["solved", "solved"]);
    expect(await ratings()).toHaveLength(2);
    // Two starts at the same moment: one run.
    const both = await Promise.all([call("POST", `${AFTER}/runs`, dev), call("POST", `${AFTER}/runs`, dev)]);
    expect(both.map((r) => r.statusCode).sort()).toEqual([201, 409]);
    // A clock that ran out is over by itself, and the next run can start.
    now = Date.parse(both.find((r) => r.statusCode === 201)!.json().runs.mine[0].endsAt) - 1;
    expect(await page("lift", dev)).not.toBeNull();
    now += 2;
    expect(await page("lift", dev)).toBeNull();
    now += 1 * MIN;
    expect((await ok("GET", AFTER, dev)).runs.mine[0].finishedAt).not.toBeNull();
    await ok("PUT", `/practice-admin/contest-learn/proctored/${cup}/runs`, owner, { open: false });
    await refused(409, "runs_closed", "POST", `${AFTER}/runs`, dev);
  });

  it("lists both kinds together, with the learner's own standing and real counts through the floor", async () => {
    await asOwner(`INSERT INTO contests (org_id, id, slug, title, description, starts_at, ends_at, problem_ids) VALUES ('org-a', 'old', 'old-one', 'Old One', '', $1, $2, ARRAY[$3])`, [new Date(now - 90 * MIN), new Date(now - 30 * MIN), problem["A"]]);
    const list = await ok("GET", `${S}/contest-list`, token["Asha"]!);
    expect(list).toMatchObject({ title: "Contests", lede: "Real rounds." });
    const by = Object.fromEntries(list.contests.map((c: { slug: string }) => [c.slug, c]));
    expect(by["december-cup"]).toMatchObject({ kind: "proctored", when: "past", mine: "registered", entered: true, people: 3, result: { rank: 1, field: 2, change: 32 }, after: { released: true, practice: true } });
    expect(by["old-one"]).toMatchObject({ kind: "practice", when: "past", mine: null, entered: false, people: null, result: null, after: { released: false, practice: true } });
    expect((await ok("GET", `${S}/contest-list`, null)).contests.every((c: { mine: unknown; result: unknown }) => c.mine === null && c.result === null)).toBe(true);
    // A practice contest over is taken again too: its problems are published already.
    expect(await ok("GET", `${S}/contest-after/practice/old-one`, null)).toMatchObject({ runs: { closed: null }, problems: [{ letter: "A", slug: "lift", editorial: false }] });
    await refused(409, "not_over", "GET", `${S}/contest-after/practice/weekly`, null);
    await refused(404, "not_found", "GET", `${S}/contest-after/proctored/nothing-here`, null);
  });

  it("has what it keeps of a learner in their download, and takes it with the account", async () => {
    const [{ id }] = (await asOwner(`SELECT id FROM learners WHERE name = 'Dev'`)) as [{ id: string }];
    const read = () => learnScoped(pgliteExecutor(db), practiceStaff(org), (tx) => readLearnerData(tx, org, id));
    expect((await read())["contests"]).toMatchObject({ runs: [{ contest: "December Cup" }, { contest: "December Cup" }], rating: [] });
    await practice.eraseLearner(org, id);
    expect((await read())["contests"]).toBeUndefined();
  });

  it("leaves an account deleted before the rating out of it: no coins, no place, no part in the smallest field", async () => {
    const [{ id }] = (await asOwner(`SELECT id FROM learners WHERE name = 'Asha'`)) as [{ id: string }];
    await ok("POST", `/practice-admin/contest-ratings/${cup}/undo`, owner);
    await asOwner(`DELETE FROM prep_coins`);
    await practice.eraseLearner(org, id);
    // Bala alone is left of the two who submitted: too few.
    expect(await ok("POST", `/practice-admin/contest-ratings/${cup}/rate`, owner)).toEqual({ field: 0 });
    expect(await asOwner(`SELECT rule FROM prep_coins`)).toEqual([]);

    // With Chitra's submission there are two, and Bala's second place is the first.
    await asOwner(`INSERT INTO contest_submissions (org_id, id, contest_id, attempt_id, letter, question_id, at, language, code_sha256, verdict, passed, total, verdicts, judged_at)
      SELECT s.org_id, 'chitra-1', s.contest_id, r.attempt_id, s.letter, s.question_id, s.at, s.language, s.code_sha256, s.verdict, s.passed, s.total, s.verdicts, s.judged_at
        FROM contest_submissions s, contest_registrations r JOIN learners l ON l.id = r.learner_id WHERE l.name = 'Chitra' AND s.verdict = 'wrong_answer' LIMIT 1`);
    await ok("POST", `/practice-admin/contest-ratings/${cup}/undo`, owner);
    expect(await ok("POST", `/practice-admin/contest-ratings/${cup}/rate`, owner)).toEqual({ field: 2 });
    expect((await ratings()).map(([name, rank]) => [name, rank])).toEqual([["Bala", 1], ["Chitra", 2]]);
    expect([await coins("Bala"), await coins("Chitra")]).toEqual([[50], []]);
  });

  it("names a rating's bands as the practice pages do", () => {
    for (const band of RATING_BANDS) expect(titleOf(band.from)).toBe(band.name);
    expect(titleOf(1599)).toBe("Coder");
  });
});
