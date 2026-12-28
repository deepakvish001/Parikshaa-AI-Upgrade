import type Anthropic from "@anthropic-ai/sdk";
import type { PGlite } from "@electric-sql/pglite";
import type { FastifyInstance } from "fastify";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { LedgerStore, pgliteExecutor, PracticeStore, PrepStore } from "@parikshaa/store";
import { DEFAULT_LEARN_CONFIG } from "@parikshaa/core";
import type { LearnLanes } from "./learn-lanes.js";
import { fillPotdFrom, inTurn, POTD_TRACK } from "./learn-potd.js";
import { POTD_FILL_MAX_DAYS, PrepService } from "./prep.js";
import type { ServerOptions } from "./server.js";
import { addOrganisation, addStaff, bearer, enrolTotp, freshDatabase, signIn, wire } from "./testing/harness.js";

/** Filling the days ahead from a track (learn-potd.ts, the Staging admin workflow's potd-fill), as `parikshaa_app`. */

const START = Date.parse("2026-10-05T04:00:00Z"); // 5 Oct 2026, IST
const DAY = 86_400_000;
let clock = START;
const code = (stem: string) => ({ kind: "code", stem, maxScore: 1, rubric: [], language: "python", tests: [{ id: "t0", input: "1", expected: "1", hidden: true, weight: 1 }] });
const mcq = (stem: string) => ({ kind: "mcq", stem, maxScore: 1, rubric: [], options: ["one", "two", "three"], correctIndex: 1 });

let db: PGlite;
let app: FastifyInstance;
let owner: string;
let lanes: LearnLanes;
const id: Record<string, string> = {};

async function ok(method: "GET" | "POST" | "PUT", url: string, payload?: object, status = method === "POST" ? 201 : 200) {
  const res = await app.inject({ method, url, headers: bearer(owner), ...(payload === undefined ? {} : { payload }) });
  expect(res.statusCode, res.payload).toBe(status);
  return res.json();
}

beforeEach(async () => {
  clock = START;
  db = await freshDatabase();
  let identity;
  ({ app, identity, learnLanes: lanes } = await wire(pgliteExecutor(db), { client: {} as unknown as Anthropic, now: () => clock, server: { learnHome: undefined } as unknown as Partial<ServerOptions> }));
  await addStaff(identity, await addOrganisation(identity, "org-a", "NIT Trichy"), "owner@nit.test", "owner", "Ravi Kumar");
  await db.exec(`SET ROLE parikshaa_app`);
  owner = await signIn(app, "owner@nit.test");
  await enrolTotp(app, owner, clock);
  await ok("PUT", "/practice-admin/site", { slug: "demo", title: "Demo", welcome: "", open: true });
  const make = async (name: string, question: object, published = true) => {
    const q = await ok("POST", "/bank", { question, difficulty: "easy" });
    id[name] = (await ok("POST", "/practice-admin/problems", { bankQuestionId: q.id, published })).id;
  };
  for (const name of ["Arrays one", "Arrays two", "Trees one", "Graphs one"]) await make(name, code(`${name} asks for a number`));
  await make("Quiz", mcq("Quiz asks what"));
  await make("Draft", code("Draft asks for a number"), false);
  const module = (title: string, names: string[]) => ({ title, items: names.map((name) => ({ problemId: id[name]! })) });
  await ok("POST", "/practice-admin/tracks", { title: "Every pattern once", slug: POTD_TRACK, description: "", published: true, modules: [module("Arrays", ["Arrays one", "Quiz", "Arrays two"]), module("Trees", ["Draft", "Trees one"]), module("Graphs", ["Graphs one"])] });
});
afterEach(async () => {
  await app.close();
  await db.close();
});

const run = (dryRun: boolean, over: { readonly site?: string; readonly track?: string } = {}) => {
  const sql = pgliteExecutor(db);
  const [practice, store] = [new PracticeStore(sql), new PrepStore(sql)];
  return fillPotdFrom({ practice, store, prep: new PrepService({ practice, store, now: () => clock }), ledger: new LedgerStore(sql) }, { site: "demo", track: POTD_TRACK, ...over, dryRun });
};
const days = async () => (await ok("GET", "/practice-admin/potd")).days as { day: string; problemId: string }[];

describe("the days ahead, filled from a track", () => {
  it("takes the lists in turn", () => {
    expect(inTurn([[1, 2, 3], [4], [], [5, 6]])).toEqual([1, 4, 5, 2, 6, 3]);
    expect(inTurn([])).toEqual([]);
  });

  it("says in a dry run what it would do and writes nothing; then a new topic each day, code alone, and never a draft", async () => {
    const dry = await run(true);
    expect(await days()).toEqual([]);
    const done = await run(false);
    expect(done).toEqual(dry);
    expect(done).toMatchObject({ kind: "done", had: 0, short: POTD_FILL_MAX_DAYS - 4 });
    // Today first: arrays, trees, graphs, then arrays again. The quiz question and the draft are passed over.
    expect(await days()).toEqual([
      { day: "2026-10-05", problemId: id["Arrays one"] },
      { day: "2026-10-06", problemId: id["Trees one"] },
      { day: "2026-10-07", problemId: id["Graphs one"] },
      { day: "2026-10-08", problemId: id["Arrays two"] },
    ]);
    const { today } = (await app.inject({ url: "/practice/demo/potd" })).json();
    expect(today).toMatchObject({ day: "2026-10-05" });
    const audit = JSON.stringify(await ok("GET", "/audit"));
    expect(audit).toContain("prep.potd_filled");
    expect(audit).toContain("learn-potd-cli");
  });

  it("keeps a day staff chose, does not use its problem again, and changes nothing the second time", async () => {
    await ok("PUT", "/practice-admin/potd/2026-10-06", { problemId: id["Arrays one"] });
    expect(await run(false)).toMatchObject({ had: 1, set: [{ day: "2026-10-05" }, { day: "2026-10-07" }, { day: "2026-10-08" }] });
    const after = await days();
    expect(after.filter((d) => d.problemId === id["Arrays one"])).toEqual([{ day: "2026-10-06", problemId: id["Arrays one"] }]);
    expect(await run(false)).toMatchObject({ set: [], had: 4 });
    expect(await days()).toEqual(after);
  });

  it("says when there is no such site or track", async () => {
    expect(await run(true, { site: "nowhere" })).toEqual({ kind: "no_site" });
    expect(await run(true, { track: "nothing" })).toEqual({ kind: "no_track" });
  });
});

describe("a filled calendar goes on by itself", () => {
  const screen = (state: "on" | "off") =>
    ok("PUT", "/practice-admin/learn-config", { config: { ...DEFAULT_LEARN_CONFIG, screens: DEFAULT_LEARN_CONFIG.screens.map((s) => (s.id === "potd" ? { ...s, state } : s)) }, version: 0 });
  const listed = async () => (await days()).map((d) => d.day);

  it("goes on from the last day once a month or less is left, and says in the audit log that nobody did it", async () => {
    await screen("on");
    await ok("PUT", "/practice-admin/potd/2026-11-09", { problemId: id["Arrays one"] });
    await lanes.sweep();
    expect(await listed()).toEqual(["2026-11-09"]); // 35 days ahead: enough.
    clock += 10 * DAY; // 25 days left. "Arrays one" is on the calendar still, so the other three go after it.
    await lanes.sweep();
    expect(await days()).toEqual([
      { day: "2026-11-09", problemId: id["Arrays one"] },
      { day: "2026-11-10", problemId: id["Arrays two"] },
      { day: "2026-11-11", problemId: id["Trees one"] },
      { day: "2026-11-12", problemId: id["Graphs one"] },
    ]);
    expect(JSON.stringify(await ok("GET", "/audit"))).toContain("learn-potd sweep");
    const after = await days();
    await lanes.sweep();
    expect(await days()).toEqual(after);
  });

  it("starts today when the calendar has run dry, and leaves a day staff emptied empty", async () => {
    await screen("on");
    await ok("PUT", "/practice-admin/potd/2026-10-05", { problemId: id["Arrays one"] });
    await ok("PUT", "/practice-admin/potd/2026-10-07", { problemId: id["Trees one"] });
    await lanes.sweep();
    expect(await listed()).toEqual(["2026-10-05", "2026-10-07", "2026-10-08", "2026-10-09"]);
    clock += 28 * DAY; // 2 Nov: the calendar ended weeks ago, and what it used then is still too near to use again.
    await lanes.sweep();
    expect(await listed()).toEqual(["2026-10-05", "2026-10-07", "2026-10-08", "2026-10-09"]);
    clock += 5 * DAY; // 7 Nov: "Arrays one" was asked more than a month ago.
    await lanes.sweep();
    expect(await days()).toContainEqual({ day: "2026-11-07", problemId: id["Arrays one"] });
  });

  it("leaves a site alone whose screen is off, or for which nobody ever chose a day", async () => {
    await lanes.sweep();
    expect(await days()).toEqual([]);
    await ok("PUT", "/practice-admin/potd/2026-10-05", { problemId: id["Arrays one"] });
    await screen("off");
    await lanes.sweep();
    expect(await listed()).toEqual(["2026-10-05"]);
  });
});
