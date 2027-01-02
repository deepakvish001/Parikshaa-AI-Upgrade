import { PGlite } from "@electric-sql/pglite";
import { afterAll, beforeAll, beforeEach, describe, expect, it } from "vitest";
import type { OrgId } from "@parikshaa/core";
import { learnScoped } from "./learn-catalog-store.js";
import { LEARN_PROJECTS_DATA, LearnProjectsStore, PROJECT_SUBMISSIONS, type ProjectAskLimits, type ProjectAskRefusal, type ProjectDraft, type ProjectRun } from "./learn-projects-store.js";
import { migrate } from "./migrate.js";
import { practiceLearner, practiceStaff } from "./practice-store.js";
import { pgliteExecutor, type SqlExecutor } from "./sql.js";

/** Projects' rows (0155), as `parikshaa_app`: the clock, what is sent, and who may read what. */
const A = "org-a" as OrgId;
const B = "org-b" as OrgId;
const at = (minute: number, second = 0) => new Date(Date.UTC(2026, 11, 29, 10, minute, second));
const DAY = { from: at(-300), most: 3 };
const draft = (more: Partial<ProjectDraft> = {}): ProjectDraft => ({
  id: "prj-seat-hold", version: 1, title: "Seat Hold", summary: "Hold a seat.", textLanguage: "en", texts: { "hi-Latn": { title: "Seat Hold", summary: "Seat roko." } },
  kind: "build", difficulty: "medium", minutes: 45, topics: ["state"], languages: ["node", "python"], item: { secret: "a hidden check" }, ...more,
});
const START = { projectId: "prj-seat-hold", version: 1, language: "node", minutes: 45, files: { "seats.js": "start" } };
let db: PGlite;
let sql: SqlExecutor;
let store: LearnProjectsStore;

beforeAll(async () => {
  db = new PGlite();
  sql = pgliteExecutor(db);
  await migrate(sql);
  await sql.exec(`
    INSERT INTO organisations (id, name) VALUES ('org-a', 'A'), ('org-b', 'B');
    INSERT INTO learners (org_id, id, email, name, password_hash) VALUES ('org-a', 'l-1', 'one@example.com', 'One', 'x'), ('org-a', 'l-2', 'two@example.com', 'Two', 'x'), ('org-b', 'l-3', 'three@example.com', 'Three', 'x');`);
  await db.exec(`SET ROLE parikshaa_app`);
  store = new LearnProjectsStore(sql);
  await store.save(A, draft());
}, 60_000);
afterAll(() => db.close());
beforeEach(async () => {
  for (const id of ["l-1", "l-2"]) await learnScoped(sql, practiceStaff(A), (tx) => LEARN_PROJECTS_DATA.erase(tx, A, id));
});

const done = <T extends object>(got: T): Exclude<T, { readonly refused: ProjectAskRefusal }> => {
  expect(got).not.toHaveProperty("refused");
  return got as Exclude<T, { readonly refused: ProjectAskRefusal }>;
};
const start = async (who = "l-1", when = at(0)): Promise<ProjectRun> => done(await store.start(A, who, START, when, DAY)).run;
const one = async (id: string, now: Date) => (await store.runs(A, "l-1", now, { id }))[0]!;

describe("what is published", () => {
  it("keeps every version, and a project off the list stays off when a new one comes", async () => {
    await store.save(A, draft({ id: "prj-other", item: { v: 1 } }));
    expect((await store.projects(A)).map((p) => p.id)).toEqual(["prj-seat-hold", "prj-other"]);
    expect(await store.publish(A, "prj-other", false)).toBe(true);
    expect(await store.publish(A, "prj-none", false)).toBe(false);
    await store.save(A, draft({ id: "prj-other", version: 2, title: "Other", item: { v: 2 } }));
    expect((await store.projects(A)).map((p) => p.id)).toEqual(["prj-seat-hold"]);
    expect((await store.projects(A, { all: true }))[1]).toMatchObject({ title: "Other", version: 2, published: false });
    expect([await store.item(A, "prj-other", 1), await store.item(A, "prj-other", 2), await store.item(B, "prj-other", 1)]).toEqual([{ v: 1 }, { v: 2 }, null]);
    expect(await store.projects(B, { all: true })).toEqual([]);
  });

  it("tells a learner's own scope nothing of the checks, nor of another's run, and lets it write nothing", async () => {
    const run = await start();
    done(await store.submit(A, "l-1", run.id, { files: { "seats.js": "a" }, saves: 0 }, at(1)));
    await store.say(A, "l-1", run.id, 0, { answer: "mine" }, at(2));
    const count = (who: string, table: string) => learnScoped(sql, practiceLearner(A, who), async (tx) => (await tx.query(`SELECT 1 FROM ${table}`)).length);
    expect(await count("l-1", "learn_project_versions")).toBe(0);
    expect(await count("l-1", "learn_projects")).toBe(1);
    for (const table of ["learn_project_runs", "learn_project_submissions", "learn_project_steps", "learn_project_words"]) {
      expect([table, (await count("l-1", table)) > 0, await count("l-2", table)]).toEqual([table, true, 0]);
    }
    const write = (text: string) => learnScoped(sql, practiceLearner(A, "l-1"), (tx) => tx.query(text));
    expect(await write(`UPDATE learn_project_runs SET ends_at = ends_at + interval '1 day' RETURNING id`)).toEqual([]);
    expect(await write(`UPDATE learn_project_submissions SET points = 100, status = 'judged' RETURNING id`)).toEqual([]);
    await expect(write(`INSERT INTO learn_project_steps (org_id, run_id, learner_id, at, kind) VALUES ('org-a', '${run.id}', 'l-1', now(), 'x')`)).rejects.toThrow(/row-level security/);
    await expect(learnScoped(sql, practiceStaff(A), (tx) => tx.query(`DELETE FROM learn_project_steps`))).rejects.toThrow(/permission denied/);
  });
});

describe("a run's clock", () => {
  it("is one for a learner, however often it is started, and three runs a day", async () => {
    const both = await Promise.all([store.start(A, "l-1", START, at(0), DAY), store.start(A, "l-1", START, at(0), DAY)]);
    expect(both.map((r) => done(r).fresh).sort()).toEqual([false, true]);
    const [first] = await store.runs(A, "l-1", at(1));
    expect(first).toMatchObject({ endsAt: at(45).toISOString(), finishedAt: null, files: { "seats.js": "start" }, saves: 0 });
    for (const minute of [2, 4]) {
      await store.end(A, "l-1", (await store.runs(A, "l-1", at(minute)))[0]!.id, at(minute));
      expect(done(await store.start(A, "l-1", START, at(minute + 1), DAY)).fresh).toBe(true);
    }
    expect(await store.started(A, "l-1", DAY.from)).toBe(3);
    await store.end(A, "l-1", (await store.runs(A, "l-1", at(6)))[0]!.id, at(6));
    expect(await store.start(A, "l-1", START, at(7), DAY)).toEqual({ refused: "too_many" });
    expect(done(await store.start(A, "l-2", START, at(7), DAY)).fresh).toBe(true);
  });

  it("is lengthened three times and no more, and not once it has run out", async () => {
    const run = await start();
    for (const n of [1, 2, 3]) expect(done(await store.extend(A, "l-1", run.id, 15, 3, at(1)))).toMatchObject({ extended: n, endsAt: at(45 + 15 * n).toISOString() });
    expect(await store.extend(A, "l-1", run.id, 15, 3, at(1))).toEqual({ refused: "no_more_time" });
    const other = await start("l-2");
    expect(await store.extend(A, "l-2", other.id, 15, 3, at(45))).toEqual({ refused: "no_more_time" });
    expect(await store.extend(A, "l-2", run.id, 15, 3, at(1))).toEqual({ refused: "not_found" });
  });

  it("sends what the learner had when it runs out, at that moment, and only what is new", async () => {
    const run = await start();
    done(await store.saveFiles(A, "l-1", run.id, { files: { "seats.js": "half" }, saves: 0 }, at(44)));
    expect(await one(run.id, at(50))).toMatchObject({ finishedAt: at(45).toISOString(), closedAt: null });
    const [sent, ...more] = await store.submissions(A, "l-1", run.id);
    expect([sent, more]).toMatchObject([{ sentBy: "clock", late: false, createdAt: at(45).toISOString(), points: null }, []]);
    // What is saved after it is not what was sent.
    done(await store.saveFiles(A, "l-1", run.id, { files: { "seats.js": "whole" }, saves: 1 }, at(51)));
    const take = (minute: number) => store.claim(A, at(minute), at(minute - 2), run.id);
    expect(await take(51)).toMatchObject([{ id: sent!.id, files: { "seats.js": "half" }, learnerId: "l-1", run: { id: run.id } }]);
    // It is one server's for two minutes, unless that lets go of it.
    expect(await take(52)).toEqual([]);
    expect(await take(54)).toHaveLength(1);
    await store.letGo(A, sent!.id, at(50));
    expect(await store.claim(A, at(54), at(52))).toHaveLength(1);

    const untouched = await start("l-2");
    expect(await store.stopClocks(A, at(46))).toBe(1);
    expect((await store.runs(A, "l-2", at(46)))[0]).toMatchObject({ id: untouched.id, finishedAt: at(45).toISOString() });
    expect(await store.submissions(A, "l-2")).toEqual([]);
  });

  it("goes on without one until the learner ends it or starts again", async () => {
    const run = await start();
    const late = done(await store.submit(A, "l-1", run.id, { files: { "seats.js": "late" }, saves: 0 }, at(45)));
    expect(late).toMatchObject({ late: true, sentBy: "learner" });
    const next = await start("l-1", at(50));
    expect(await one(run.id, at(50))).toMatchObject({ closedAt: at(50).toISOString() });
    expect(await store.saveFiles(A, "l-1", run.id, { files: {}, saves: 1 }, at(51))).toEqual({ refused: "over" });
    done(await store.saveFiles(A, "l-1", next.id, { files: { "seats.js": "last" }, saves: 0 }, at(51)));
    expect(done(await store.end(A, "l-1", next.id, at(52)))).toMatchObject({ finishedAt: at(52).toISOString(), closedAt: at(52).toISOString() });
    expect(await store.submissions(A, "l-1", next.id)).toMatchObject([{ sentBy: "learner", late: false }]);
    expect(done(await store.end(A, "l-1", next.id, at(59))).finishedAt).toBe(at(52).toISOString());
  });
});

describe("what is saved and sent", () => {
  it("refuses a page that has not seen the last save", async () => {
    const run = await start();
    const save = (files: Record<string, string>, saves: number) => store.saveFiles(A, "l-1", run.id, { files, saves }, at(1));
    expect(done(await save({ "seats.js": "one" }, 0)).saves).toBe(1);
    expect(done(await save({ "seats.js": "one" }, 1)).saves).toBe(1); // The same again is no new save.
    expect(await save({ "seats.js": "two" }, 0)).toEqual({ refused: "stale" });
    expect(await store.submit(A, "l-1", run.id, { files: { "seats.js": "two" }, saves: 0 }, at(1))).toEqual({ refused: "stale" });
    expect((await one(run.id, at(1))).files).toEqual({ "seats.js": "one" });
  });

  it("has one with the judge at a time, judged once, and holds a run to its number", async () => {
    const run = await start();
    const send = (text: string, saves: number) => store.submit(A, "l-1", run.id, { files: { "seats.js": text }, saves }, at(1));
    const first = done(await send("a", 0));
    expect(done(await send("a", 1)).id).toBe(first.id);
    expect(await send("b", 1)).toEqual({ refused: "waiting" });
    await store.judged(A, first.id, { points: 55, checks: [{ id: "x", status: "passed", said: "{}" }] });
    await store.judged(A, first.id, { points: 0, checks: [] });
    expect(await store.submissions(A, "l-1", run.id)).toMatchObject([{ points: 55, checks: [{ id: "x" }], files: {} }]);
    expect((await store.submissions(A, "l-1"))[0]!.checks).toEqual([]);
    await learnScoped(sql, practiceStaff(A), (tx) =>
      tx.query(`INSERT INTO learn_project_submissions (org_id, id, run_id, learner_id, created_at, sent_by, files, status, points) SELECT 'org-a', 'many-' || n, $1, 'l-1', now(), 'learner', '{}', 'judged', 0 FROM generate_series(2, ${PROJECT_SUBMISSIONS}) n`, [run.id]),
    );
    expect(await send("b", 1)).toEqual({ refused: "too_many" });
    expect(await store.use(A)).toEqual([{ id: "prj-seat-hold", learners: 1, runs: 1, solved: 0 }]);
  });

  it("marks what comes after our answer was opened, in every later run too", async () => {
    const run = await start();
    await store.reference(A, "l-2", run.id, at(1));
    expect((await one(run.id, at(1))).referenceAt).toBeNull();
    await store.reference(A, "l-1", run.id, at(2));
    await store.reference(A, "l-1", run.id, at(3));
    expect((await one(run.id, at(3))).referenceAt).toBe(at(2).toISOString());
    await store.end(A, "l-1", run.id, at(4));
    const next = await start("l-1", at(5));
    expect(done(await store.submit(A, "l-1", next.id, { files: { "seats.js": "a" }, saves: 0 }, at(6))).afterReference).toBe(true);
    const other = await start("l-2", at(5));
    expect(done(await store.submit(A, "l-2", other.id, { files: { "seats.js": "a" }, saves: 0 }, at(6))).afterReference).toBe(false);
    expect(await store.steps(A, "l-1", run.id)).toEqual({ start: 1, reference: 1, end: 1 });
  });

  it("keeps the learner's words, whose mark goes when they change", async () => {
    const run = await start();
    expect(await store.say(A, "l-1", run.id, 0, { mark: 1 }, at(1))).toBe(false);
    expect(await store.say(A, "l-2", run.id, 0, { answer: "not mine" }, at(1))).toBe(false);
    await store.say(A, "l-1", run.id, 0, { answer: "one" }, at(1));
    expect(await store.say(A, "l-1", run.id, 0, { mark: 1 }, at(2))).toBe(true);
    await store.say(A, "l-1", run.id, 0, { answer: "one" }, at(3));
    expect(await store.words(A, "l-1", run.id)).toEqual([{ question: 0, answer: "one", mark: 1 }]);
    await store.say(A, "l-1", run.id, 0, { answer: "two" }, at(4));
    expect(await store.words(A, "l-1", run.id)).toEqual([{ question: 0, answer: "two", mark: null }]);
  });
});

it("a learner's rows go with the account and are in the download, theirs alone", async () => {
  const mine = await start();
  done(await store.submit(A, "l-1", mine.id, { files: { "seats.js": "mine" }, saves: 0 }, at(1)));
  await store.say(A, "l-1", mine.id, 0, { answer: "my words" }, at(1));
  await start("l-2");
  await learnScoped(sql, practiceStaff(A), async (tx) => {
    expect(await LEARN_PROJECTS_DATA.read(tx, A, "l-1")).toMatchObject([{ project: "Seat Hold", files: { "seats.js": "mine" }, submissions: [{ points: null }], steps: [{ kind: "start" }, { kind: "submit" }], explained: [{ question: 1, answer: "my words" }] }]);
    await LEARN_PROJECTS_DATA.erase(tx, A, "l-1");
    expect(await LEARN_PROJECTS_DATA.read(tx, A, "l-1")).toBeNull();
    expect(await LEARN_PROJECTS_DATA.read(tx, A, "l-2")).not.toBeNull();
  });
});

describe("what others did and say", () => {
  /** A run of `who` begun at `minute`, with these points after so many minutes. */
  const did = async (who: string, minute: number, after: number, points: number, projectId = "prj-seat-hold") => {
    const { run } = done(await store.start(A, who, { ...START, projectId }, at(minute), DAY));
    const sent = done(await store.submit(A, who, run.id, { files: { "seats.js": `${who} ${minute}` }, saves: 0 }, at(minute + after)));
    await store.judged(A, sent.id, { points, checks: [] });
    done(await store.end(A, who, run.id, at(minute + after, 30)));
    return run;
  };
  const join = (who: string, name: string, notice = 3) =>
    learnScoped(sql, practiceStaff(A), (tx) => tx.query(`INSERT INTO learn_board_members (org_id, learner_id, name, name_key, name_changed_at, adult_at, notice_version, joined_at) VALUES ($1, $2, $3, lower($3), now(), now(), $4, now()) ON CONFLICT (org_id, learner_id) DO UPDATE SET notice_version = $4, hidden_at = NULL`, [A, who, name, notice]));
  const board = () => store.board(A, "prj-seat-hold", 3, 50);

  it("puts more points first, then less time, of each learner's best run, and nobody who has not agreed", async () => {
    await did("l-1", 0, 20, 85);
    await did("l-1", 60, 30, 100);
    await did("l-2", 0, 12, 100);
    expect(await board()).toEqual({ people: 0, places: [] });
    await join("l-1", "Owl");
    await join("l-2", "Kite", 2);
    expect(await board()).toEqual({ people: 1, places: [{ learnerId: "l-1", rank: 1, name: "Owl", points: 100, seconds: 30 * 60, language: "node" }] });
    await join("l-2", "Kite");
    expect((await board()).places.map((p) => [p.rank, p.name, p.points, p.seconds])).toEqual([[1, "Kite", 100, 720], [2, "Owl", 100, 1800]]);
    await learnScoped(sql, practiceStaff(A), (tx) => tx.query(`UPDATE learn_board_members SET hidden_at = now(), hidden_reason = 'x', hidden_by = 'mod' WHERE org_id = $1 AND learner_id = 'l-2'`, [A]));
    expect((await board()).places.map((p) => p.name)).toEqual(["Owl"]);
    expect(await store.ownBest(A, "l-2", "prj-seat-hold")).toEqual({ points: 100, seconds: 720 });
  });

  it("leaves out what came late or after our answer: on the board, on a profile, and for coins", async () => {
    const run = await did("l-1", 0, 10, 60);
    await store.reference(A, "l-1", run.id, at(20));
    await did("l-1", 60, 5, 100);
    expect(await store.ownBest(A, "l-1", "prj-seat-hold")).toEqual({ points: 60, seconds: 600 });
    expect((await store.done(A, "l-1", 60)).map((d) => [d.title, d.points])).toEqual([["Seat Hold", 60]]);
    expect(await store.done(A, "l-1", 61)).toEqual([]);
    expect(await store.unpaid(A, at(0))).toEqual([]);
    await did("l-2", 0, 10, 100);
    expect(await store.unpaid(A, at(0))).toEqual([{ learnerId: "l-2", projectId: "prj-seat-hold", withAi: false }]);
    expect(await store.unpaid(A, at(30))).toEqual([]);
    await learnScoped(sql, practiceStaff(A), (tx) => tx.query(`INSERT INTO prep_coins (org_id, id, learner_id, rule, amount, key, created_at) VALUES ($1, 'c-1', 'l-2', 'project', 20, 'project:prj-seat-hold', now())`, [A]));
    expect(await store.unpaid(A, at(0))).toEqual([]);
  });

  it("counts a learner's word once, takes it back, and hears nobody who has submitted nothing", async () => {
    expect(await store.vote(A, "l-1", "prj-seat-hold", { helpful: true, interview: null }, at(0))).toBe(false);
    await did("l-1", 0, 5, 30);
    await did("l-2", 0, 5, 0);
    expect(await store.vote(A, "l-1", "prj-seat-hold", { helpful: true, interview: true }, at(9))).toBe(true);
    await store.vote(A, "l-2", "prj-seat-hold", { helpful: false, interview: null }, at(9));
    expect(await store.votes(A, "prj-seat-hold", "l-2")).toEqual({ helpful: { yes: 1, of: 2 }, interview: { yes: 1, of: 1 }, mine: { helpful: false, interview: null } });
    expect(await learnScoped(sql, practiceLearner(A, "l-2"), (tx) => tx.query(`SELECT learner_id FROM learn_project_votes`))).toEqual([{ learner_id: "l-2" }]);
    await store.vote(A, "l-2", "prj-seat-hold", { helpful: null, interview: null }, at(10));
    expect(await store.votes(A, "prj-seat-hold", null)).toEqual({ helpful: { yes: 1, of: 1 }, interview: { yes: 1, of: 1 }, mine: { helpful: null, interview: null } });
    expect(await learnScoped(sql, practiceStaff(A), (tx) => LEARN_PROJECTS_DATA.read(tx, A, "l-1"))).toMatchObject([{ said: { helpful: true, interview: true } }]);
    await learnScoped(sql, practiceStaff(A), (tx) => LEARN_PROJECTS_DATA.erase(tx, A, "l-1"));
    expect((await store.votes(A, "prj-seat-hold", null)).helpful.of).toBe(0);
  });
});

describe("what is asked of Sahayak", () => {
  const LIMITS: ProjectAskLimits = { asks: 3, cost: 1_000, day: { from: at(-300), asks: 4, cost: 1_500 }, gone: at(-10) };
  const CHANGE = { path: "seats.js", edits: [{ find: "start", replace: "better" }], why: "It was not right" };
  const ask = (id: string, when: Date, more: Partial<ProjectAskLimits> = {}, saves = 0, who = "l-1") => store.ask(A, who, id, { ask: "Why does it fail?", saves, model: "m" }, { ...LIMITS, ...more }, when);
  const put = (files: Readonly<Record<string, string>>, c: typeof CHANGE) => (files[c.path]?.includes("start") === true ? { ...files, [c.path]: files[c.path]!.replace("start", "better") } : null);
  const decide = (id: string, n: number, yes: boolean, saves: number, when = at(5)) => store.decide(A, "l-1", id, n, { yes, reason: "I read it", saves }, put as never, when);

  it("goes one at a time, and the next waits for a yes or no to the last change", async () => {
    const run = await start();
    expect(await ask(run.id, at(1), {}, 7)).toEqual({ refused: "stale" });
    expect(await ask("no-such-run", at(1))).toEqual({ refused: "not_found" });
    expect(await ask(run.id, at(1), {}, 0, "l-2")).toEqual({ refused: "not_found" });
    const first = done(await ask(run.id, at(1)));
    expect([first.n, first.run.files, first.before]).toEqual([1, START.files, []]);
    expect(await ask(run.id, at(1))).toEqual({ refused: "asking" });
    expect(await store.askGoes(A, run.id, 1, [{ did: "read", what: "seats.js" }], 40)).toBe(true);
    await store.answered(A, "l-1", run.id, 1, { answer: "Change this.", change: CHANGE }, at(2));
    expect(await ask(run.id, at(3))).toEqual({ refused: "undecided" });
    expect((await one(run.id, at(3))).files).toEqual(START.files);
    const after = done(await decide(run.id, 1, true, 0));
    expect([after.files, after.saves]).toEqual([{ "seats.js": "better" }, 1]);
    expect(done(await ask(run.id, at(6), {}, 1)).before).toMatchObject([{ n: 1, state: "answered", said: "accepted", reason: "I read it", looked: [{ did: "read", what: "seats.js" }] }]);
    expect(await store.steps(A, "l-1", run.id)).toEqual({ start: 1, ask: 1, accept: 1 });
  });

  it("takes a yes once, never over what the learner has changed since, and a no leaves the files", async () => {
    const run = await start();
    done(await ask(run.id, at(1)));
    expect(await decide(run.id, 1, true, 0)).toEqual({ refused: "not_found" });
    await store.answered(A, "l-1", run.id, 1, { answer: "", change: CHANGE }, at(2));
    expect(await decide(run.id, 1, true, 3)).toEqual({ refused: "stale" });
    done(await store.saveFiles(A, "l-1", run.id, { files: { "seats.js": "my own" }, saves: 0 }, at(3)));
    expect(await decide(run.id, 1, true, 1)).toEqual({ refused: "moved" });
    expect((await store.asks(A, "l-1", run.id))[0]!.said).toBeNull();
    done(await store.saveFiles(A, "l-1", run.id, { files: { "seats.js": "start, mine" }, saves: 1 }, at(4)));
    expect(done(await decide(run.id, 1, true, 2)).files).toEqual({ "seats.js": "better, mine" });
    // Sent twice, from a slow phone: as it was.
    expect(done(await decide(run.id, 1, true, 2)).saves).toBe(3);
    expect(await decide(run.id, 1, false, 3)).toEqual({ refused: "decided" });
    done(await ask(run.id, at(6), {}, 3));
    await store.answered(A, "l-1", run.id, 2, { answer: "", change: CHANGE }, at(7));
    expect(done(await decide(run.id, 2, false, 0)).files).toEqual({ "seats.js": "better, mine" });
    expect(await store.steps(A, "l-1", run.id)).toMatchObject({ ask: 2, accept: 1, reject: 1 });
  });

  it("is held to the run's messages, the day's, and what they may cost; one that failed counts only its cost", async () => {
    const run = await start();
    const go = async (n: number, cost: number, ok = true) => {
      done(await ask(run.id, at(n)));
      await store.askGoes(A, run.id, n, [], cost);
      await store.answered(A, "l-1", run.id, n, ok ? { answer: "Yes.", change: null } : null, at(n, 30));
    };
    await go(1, 10);
    await go(2, 10, false);
    await go(3, 10);
    expect(await store.askUse(A, "l-1", run.id, LIMITS)).toEqual({ asks: 2, asksToday: 2, spent: false });
    expect(await ask(run.id, at(4), { asks: 2 })).toEqual({ refused: "no_asks" });
    expect(await ask(run.id, at(4), { day: { ...LIMITS.day, asks: 2 } })).toEqual({ refused: "no_asks_today" });
    expect(await ask(run.id, at(4), { cost: 30 })).toEqual({ refused: "spent" });
    expect(await ask(run.id, at(4), { day: { ...LIMITS.day, cost: 30 } })).toEqual({ refused: "spent" });
    // The day before is another day's.
    expect((await store.askUse(A, "l-1", run.id, { ...LIMITS, day: { ...LIMITS.day, from: at(3) } })).asksToday).toBe(1);
    done(await ask(run.id, at(4)));
  });

  it("gives up one whose server is gone, and what comes of it later changes nothing", async () => {
    const run = await start();
    done(await ask(run.id, at(1)));
    expect(done(await ask(run.id, at(20), { gone: at(10) })).n).toBe(2);
    expect(await store.askGoes(A, run.id, 1, [], 5)).toBe(false);
    await store.answered(A, "l-1", run.id, 1, { answer: "Late.", change: CHANGE }, at(21));
    expect((await store.asks(A, "l-1", run.id)).map((a) => [a.n, a.state, a.answer])).toEqual([[1, "failed", ""], [2, "working", ""]]);
  });

  it("marks what is sent after an answer, and no board names it", async () => {
    const run = await start();
    const send = async (text: string, minute: number, saves: number) => done(await store.submit(A, "l-1", run.id, { files: { "seats.js": text }, saves }, at(minute)));
    const before = await send("a", 1, 0);
    await store.judged(A, before.id, { points: 40, checks: [] });
    done(await ask(run.id, at(2), {}, 1));
    await store.answered(A, "l-1", run.id, 1, { answer: "Yes.", change: null }, at(3));
    const after = await send("b", 4, 1);
    await store.judged(A, after.id, { points: 100, checks: [] });
    expect([before.withAi, after.withAi]).toEqual([false, true]);
    expect(await store.ownBest(A, "l-1", "prj-seat-hold")).toMatchObject({ points: 40 });
    expect(await store.unpaid(A, at(0))).toEqual([{ learnerId: "l-1", projectId: "prj-seat-hold", withAi: true }]);
    // In another run of the project too: what the answer said goes along with the learner.
    done(await store.end(A, "l-1", run.id, at(5)));
    const again = await start("l-1", at(10));
    expect(done(await store.submit(A, "l-1", again.id, { files: { "seats.js": "c" }, saves: 0 }, at(11))).withAi).toBe(true);
  });

  it("is the learner's alone to read, nobody's to write but the service's, and goes with the account", async () => {
    const run = await start();
    done(await ask(run.id, at(1)));
    await store.answered(A, "l-1", run.id, 1, { answer: "Yes.", change: null }, at(2));
    const as = (who: string, text: string) => learnScoped(sql, practiceLearner(A, who), (tx) => tx.query(text));
    expect([(await as("l-1", `SELECT 1 FROM learn_project_asks`)).length, (await as("l-2", `SELECT 1 FROM learn_project_asks`)).length]).toEqual([1, 0]);
    expect(await as("l-1", `UPDATE learn_project_asks SET cost_micro_usd = 0 RETURNING n`)).toEqual([]);
    await expect(as("l-1", `INSERT INTO learn_project_asks (org_id, run_id, n, learner_id, asked_at, ask, model) VALUES ('org-a', '${run.id}', 9, 'l-1', now(), 'x', 'm')`)).rejects.toThrow();
    const data = (who: string) => learnScoped(sql, practiceStaff(A), (tx) => LEARN_PROJECTS_DATA.read(tx, A, who));
    expect(await data("l-1")).toMatchObject([{ sahayak: [{ asked: "Why does it fail?", answer: "Yes.", said: null }] }]);
    await learnScoped(sql, practiceStaff(A), (tx) => LEARN_PROJECTS_DATA.erase(tx, A, "l-1"));
    expect((await learnScoped(sql, practiceStaff(A), (tx) => tx.query(`SELECT 1 FROM learn_project_asks`))).length).toBe(0);
  });
});
