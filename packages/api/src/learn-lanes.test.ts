import type Anthropic from "@anthropic-ai/sdk";
import type { PGlite } from "@electric-sql/pglite";
import type { FastifyInstance } from "fastify";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import type { OrgId } from "@parikshaa/core";
import { learnerDataParts, LEARN_BADGES_DATA, pgliteExecutor, readLearnerData } from "@parikshaa/store";
import type { LaneService, LearnerStep } from "./learn-lane-base.js";
import type { LearnLanes } from "./learn-lanes.js";
import { addOrganisation, addStaff, bearer, enrolTotp, freshDatabase, signIn, wire } from "./testing/harness.js";

/**
 * TP2 to TP8's seam (docs/learn/launch/tp-all/SEAM.md): what a learner finishes is told to each lane, a lane that fails
 * never fails the learner, a sweep goes on past one, and an account's deletion and download reach every lane's rows.
 */

const PASSWORD = "a long enough password";
const S = "/practice/nit-practice";
let db: PGlite;
let app: FastifyInstance;
let lanes: LearnLanes;
let owner: string;
let org: OrgId;

type Method = "GET" | "POST" | "PUT" | "DELETE";
async function ok(method: Method, token: string | null, url: string, payload?: object) {
  const res = await app.inject({ method, url, headers: token === null ? {} : bearer(token), ...(payload === undefined ? {} : { payload }) });
  expect(res.statusCode, res.payload).toBeLessThan(300);
  return res.payload === "" ? null : res.json();
}
/** A lane as it will be: with a step or a sweep of its own. */
const lane = (part: keyof LearnLanes) => lanes[part] as unknown as { -readonly [K in keyof LaneService]: LaneService[K] };

const learner = async () => (await ok("POST", null, `${S}/signup`, { name: "Asha", email: "asha@example.com", password: PASSWORD })).token as string;

beforeEach(async () => {
  db = await freshDatabase();
  const wired = await wire(pgliteExecutor(db), { client: {} as unknown as Anthropic });
  ({ app, learnLanes: lanes } = wired);
  org = await addOrganisation(wired.identity, "org-a", "NIT");
  await addStaff(wired.identity, org, "owner@nit.test", "owner");
  await db.exec(`SET ROLE parikshaa_app`);
  owner = await signIn(app, "owner@nit.test");
  await enrolTotp(app, owner);
  await ok("PUT", owner, "/practice-admin/site", { slug: "nit-practice", title: "NIT", welcome: "", open: true });
});
afterEach(async () => {
  await app.close();
  await db.close();
});

describe("the lanes' wiring", () => {
  it("tells each lane what a learner finished, once it is stored; a lane that fails does not fail the learner", async () => {
    const q = await ok("POST", owner, "/bank", { question: { kind: "mcq", stem: "BFS uses", maxScore: 1, rubric: [], options: ["a stack", "a queue"], correctIndex: 1 }, difficulty: "easy" });
    const problem = await ok("POST", owner, "/practice-admin/problems", { bankQuestionId: q.id });
    const lesson = await ok("POST", owner, "/practice-admin/lessons", { title: "Queues", body: "First in, first out.", estMinutes: 5, published: true });
    const token = await learner();
    const steps: LearnerStep[] = [];
    lane("badges").onStep = async () => {
      throw new TypeError("no");
    };
    lane("social").onStep = async (step) => steps.push(step);
    const submit = (answer: string) => ok("POST", token, `${S}/problems/${problem.slug}/submit`, { answer });
    await submit("0");
    expect(steps).toEqual([]);
    // Right only the second time, so no coins (the settings' `coins.mcq`); it is a step all the same.
    expect(await submit("1")).toMatchObject({ status: "passed", firstSolve: true, reward: { coins: 0, reasons: [] } });
    expect((await ok("GET", token, `${S}/coins`)).history).toEqual([]);
    await submit("1");
    expect((await ok("POST", token, `${S}/lessons/${lesson.slug}/done`)).coins).toBeGreaterThan(0);
    await ok("POST", token, `${S}/lessons/${lesson.slug}/done`);
    expect(steps.map((s) => [s.kind, s.refId, s.first, s.question])).toEqual([
      ["solve", problem.id, true, "mcq"],
      ["solve", problem.id, false, "mcq"],
      ["lesson", lesson.id, true, undefined],
    ]);
    expect(steps[0]).toMatchObject({ difficulty: "easy", potd: false });
  });

  it("goes on sweeping past a lane that fails", async () => {
    const swept = vi.fn(async () => undefined);
    lane("badges").sweep = async () => {
      throw new TypeError("no");
    };
    lane("public").sweep = swept;
    await lanes.sweep();
    expect(swept).toHaveBeenCalledTimes(1);
  });
});

describe("a learner's rows in the lanes' tables", () => {
  it("are each part's own, under a key of its own", () => {
    const keys = learnerDataParts().map((p) => p.key);
    expect(new Set(keys).size).toBe(keys.length);
  });

  it("go with the account, and into the download", async () => {
    const erase = vi.spyOn(LEARN_BADGES_DATA, "erase");
    const read = vi.spyOn(LEARN_BADGES_DATA, "read").mockResolvedValue([{ badge: "first" }]);
    const sql = pgliteExecutor(db);
    expect(await sql.transaction((tx) => readLearnerData(tx, org, "l-1"), {})).toEqual({ badges: [{ badge: "first" }] });
    expect(read).toHaveBeenCalledWith(expect.anything(), org, "l-1");
    const token = await learner();
    const me = await ok("GET", token, `${S}/me`);
    await ok("DELETE", token, `${S}/me`);
    expect(erase).toHaveBeenCalledWith(expect.anything(), org, me.id);
    vi.restoreAllMocks();
  });
});
