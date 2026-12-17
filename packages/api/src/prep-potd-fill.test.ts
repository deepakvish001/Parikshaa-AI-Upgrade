import type Anthropic from "@anthropic-ai/sdk";
import type { PGlite } from "@electric-sql/pglite";
import type { FastifyInstance } from "fastify";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { pgliteExecutor } from "@parikshaa/store";
import type { ServerOptions } from "./server.js";
import { addOrganisation, addStaff, bearer, enrolTotp, freshDatabase, signIn, wire } from "./testing/harness.js";

/**
 * The console's bulk problem-of-the-day fill (TP1 L5b, `POST /practice-admin/potd/fill`), as `parikshaa_app`. Wired
 * without the dashboard's routes, whose seam stub answered the address until the lanes join (server.ts registers
 * Prep's own once nothing else answers it).
 */

const clock = Date.parse("2026-10-05T04:00:00Z"); // 5 Oct 2026, IST
const mcq = (stem: string) => ({ kind: "mcq", stem, maxScore: 1, rubric: [], options: ["one", "two", "three"], correctIndex: 1 });

let db: PGlite;
let app: FastifyInstance;
let owner: string;
let viewer: string;
const ids: string[] = [];

type Method = "GET" | "POST" | "PUT";
function call(method: Method, token: string | null, url: string, payload?: object) {
  const headers = token === null ? {} : bearer(token);
  return payload === undefined ? app.inject({ method, url, headers }) : app.inject({ method, url, headers, payload });
}
async function ok(method: Method, token: string | null, url: string, payload?: object, status = method === "POST" ? 201 : 200) {
  const res = await call(method, token, url, payload);
  expect(res.statusCode, res.payload).toBe(status);
  return res.json();
}

beforeEach(async () => {
  ids.length = 0;
  db = await freshDatabase();
  let identity;
  ({ app, identity } = await wire(pgliteExecutor(db), { client: {} as unknown as Anthropic, now: () => clock, server: { learnHome: undefined } as unknown as Partial<ServerOptions> }));
  const org = await addOrganisation(identity, "org-a", "NIT Trichy");
  await addStaff(identity, org, "owner@nit.test", "owner", "Ravi Kumar");
  await addStaff(identity, org, "viewer@nit.test", "viewer");
  await db.exec(`SET ROLE parikshaa_app`);
  owner = await signIn(app, "owner@nit.test");
  await enrolTotp(app, owner, clock);
  viewer = await signIn(app, "viewer@nit.test");
  await ok("PUT", owner, "/practice-admin/site", { slug: "nit-practice", title: "NIT Practice", welcome: "", open: true }, 200);
  for (let i = 0; i < 4; i++) {
    const q = await ok("POST", owner, "/bank", { question: mcq(`Question ${i + 1} asks what`), difficulty: "easy" });
    ids.push((await ok("POST", owner, "/practice-admin/problems", { bankQuestionId: q.id, published: i < 3 })).id);
  }
});

afterEach(async () => {
  await app.close();
  await db.close();
});

const fill = (token: string, body: object) => call("POST", token, "/practice-admin/potd/fill", body);

describe("problem of the day: bulk fill", () => {
  it("fills the empty days in order from the list, skips days already set, and is audit logged once", async () => {
    await ok("PUT", owner, "/practice-admin/potd/2026-10-07", { problemId: ids[2] }, 200);
    const res = await fill(owner, { from: "2026-10-06", days: 5, problemIds: [ids[0], ids[1], ids[0]] });
    expect(res.statusCode, res.payload).toBe(200);
    // Each problem once; the list runs out after two empty days.
    expect(res.json()).toEqual({
      set: [
        { day: "2026-10-06", problemId: ids[0] },
        { day: "2026-10-08", problemId: ids[1] },
      ],
      skipped: ["2026-10-07"],
    });
    const schedule = await ok("GET", owner, "/practice-admin/potd");
    expect(schedule.days).toEqual([
      { day: "2026-10-06", problemId: ids[0] },
      { day: "2026-10-07", problemId: ids[2] },
      { day: "2026-10-08", problemId: ids[1] },
    ]);
    const audit = JSON.stringify(await ok("GET", owner, "/audit"));
    expect(audit).toContain("prep.potd_filled");
    expect(audit).toContain(`2026-10-08: ${ids[1]}`);
  });

  it("is for staff who may publish, and keeps to the schedule's window and the site's published problems", async () => {
    expect((await fill(viewer, { from: "2026-10-06", days: 3, problemIds: [ids[0]] })).statusCode).toBe(403);
    expect((await call("POST", null, "/practice-admin/potd/fill", { from: "2026-10-06", days: 3, problemIds: [ids[0]] })).statusCode).toBe(401);
    // A draft, an unknown problem, outside 30 back / 60 ahead, a bad day, too many days.
    expect((await fill(owner, { from: "2026-10-06", days: 3, problemIds: [ids[3]] })).statusCode).toBe(422);
    expect((await fill(owner, { from: "2026-10-06", days: 3, problemIds: ["nope"] })).statusCode).toBe(422);
    expect((await fill(owner, { from: "2026-12-01", days: 10, problemIds: [ids[0]] })).statusCode).toBe(422);
    expect((await fill(owner, { from: "2026-09-01", days: 2, problemIds: [ids[0]] })).statusCode).toBe(422);
    expect((await fill(owner, { from: "2026-10-6", days: 2, problemIds: [ids[0]] })).statusCode).toBe(400);
    expect((await fill(owner, { from: "2026-10-06", days: 61, problemIds: [ids[0]] })).statusCode).toBe(400);
    // The last day of the window is allowed.
    expect((await ok("POST", owner, "/practice-admin/potd/fill", { from: "2026-12-04", days: 1, problemIds: [ids[0]] }, 200)).set).toEqual([{ day: "2026-12-04", problemId: ids[0] }]);
    // Nothing set: no audit line.
    expect((await ok("POST", owner, "/practice-admin/potd/fill", { from: "2026-12-04", days: 1, problemIds: [ids[1]] }, 200))).toEqual({ set: [], skipped: ["2026-12-04"] });
  });
});
