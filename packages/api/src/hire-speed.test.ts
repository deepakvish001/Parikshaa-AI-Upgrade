import type { PGlite } from "@electric-sql/pglite";
import type { FastifyInstance } from "fastify";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { pgliteExecutor, type SqlExecutor } from "@parikshaa/store";
import { fakeModel } from "./fake-model.js";
import { addOrganisation, addStaff, bearer, freshDatabase, signIn, wire } from "./testing/harness.js";

/**
 * Hire's pages go to the database as often for a company of many jobs as for one of few (scripts/hire-speed-bench.mjs
 * measures the time): each trip is a wait, and once there was one, or four, for every job.
 */

let db: PGlite;
let app: FastifyInstance;
let trips = 0;
const tokens: Record<string, string> = {};

const counted = (sql: SqlExecutor): SqlExecutor => ({
  query: (text, params) => (trips++, sql.query(text, params)),
  exec: (text) => sql.exec(text),
  transaction: (fn, settings) => sql.transaction((tx) => fn(counted(tx)), settings),
});

/** Jobs from..to, each with two rounds and three applicants: one waiting in each round, one with an open sign. */
async function fill(from: number, to: number, manager: string): Promise<void> {
  await db.exec("RESET ROLE");
  await db.exec(`
    INSERT INTO hire_jobs (org_id, id, title, status, managers, created_at)
      SELECT 'acme', 'j' || j, 'Job ' || j, 'open', CASE WHEN j % 2 = 1 THEN ARRAY['${manager}'] ELSE '{}' END, timestamptz '2026-12-01' + make_interval(hours => j) FROM generate_series(${from}, ${to}) j;
    INSERT INTO hire_rounds (org_id, id, job_id, position, kind, title)
      SELECT 'acme', 'j' || j || '-r' || r, 'j' || j, r, (ARRAY['screen', 'interview'])[r + 1], 'Round ' || r FROM generate_series(${from}, ${to}) j CROSS JOIN generate_series(0, 1) r;
    INSERT INTO hire_applications (org_id, id, job_id, ref, name, email, email_hash, email_canonical_hash, source, status, round_id)
      SELECT 'acme', 'j' || j || '-a' || n, 'j' || j, 'A' || j || n, 'Person ' || n, 'e', j || '-' || n, j || '-' || n, 'link', 'active', 'j' || j || '-r' || least(n, 1) FROM generate_series(${from}, ${to}) j CROSS JOIN generate_series(0, 2) n;
    INSERT INTO hire_round_results (org_id, application_id, round_id, status) SELECT org_id, id, round_id, 'pending' FROM hire_applications WHERE id LIKE '%-a_' ON CONFLICT DO NOTHING;
    INSERT INTO hire_integrity (org_id, application_id, level) SELECT org_id, id, 'review' FROM hire_applications WHERE id LIKE '%-a2' ON CONFLICT DO NOTHING;
  `);
  await db.exec("SET ROLE parikshaa_app");
}

beforeEach(async () => {
  db = await freshDatabase();
  const wiring = await wire(counted(pgliteExecutor(db)), { client: fakeModel().client });
  app = wiring.app;
  const acme = await addOrganisation(wiring.identity, "acme", "Acme Fintech");
  await addStaff(wiring.identity, acme, "owner@acme.test", "owner");
  const manager = await addStaff(wiring.identity, acme, "manager@acme.test", "hiring_manager");
  await fill(1, 2, manager);
  tokens["owner"] = await signIn(app, "owner@acme.test");
  tokens["manager"] = await signIn(app, "manager@acme.test");
  tokens["managerId"] = manager;
});
afterEach(async () => {
  await app.close();
  await db.close();
});

describe("Hire with many jobs", () => {
  it("asks the database no more often than with few, and sees the right jobs", async () => {
    const pages = [
      ["owner", "/hire/home"],
      ["manager", "/hire/home"],
      ["owner", "/hire/jobs"],
      ["manager", "/hire/jobs"],
      ["owner", "/hire/applications?kind=interview"],
      ["manager", "/hire/applications?kind=interview"],
    ] as const;
    const read = async (who: string, url: string) => {
      trips = 0;
      const answer = await app.inject({ method: "GET", url, headers: bearer(tokens[who]!) });
      expect(answer.statusCode, answer.payload).toBe(200);
      return { trips, body: answer.json() };
    };
    const few = [];
    for (const [who, url] of pages) few.push((await read(who, url)).trips);
    await fill(3, 30, tokens["managerId"]!);
    const many = [];
    for (const [who, url] of pages) many.push(await read(who, url));
    expect(many.map((m) => m.trips)).toEqual(few);

    // All thirty for the owner; the fifteen odd ones for their manager, newest first.
    const mine = Array.from({ length: 15 }, (_, i) => `j${29 - 2 * i}`);
    expect(many[0]!.body.jobs).toHaveLength(30);
    expect(many[1]!.body.jobs.map((j: { id: string }) => j.id)).toEqual(mine);
    expect(many[1]!.body.jobs[0].asks.find((a: { ask: string }) => a.ask === "signs")).toMatchObject({ n: 1 });
    expect(many[2]!.body.jobs).toHaveLength(30);
    expect(many[3]!.body.jobs.map((j: { id: string }) => j.id)).toEqual(mine);
    expect(many[4]!.body).toMatchObject({ total: 60 });
    expect(many[4]!.body.jobs).toHaveLength(30);
    expect(many[5]!.body).toMatchObject({ total: 30 });
    expect(new Set(many[5]!.body.rows.map((r: { jobId: string }) => r.jobId))).toEqual(new Set(mine));
  });
});
