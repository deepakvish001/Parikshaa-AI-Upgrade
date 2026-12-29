import type { PGlite } from "@electric-sql/pglite";
import type { FastifyInstance } from "fastify";
import { strToU8, zipSync } from "fflate";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { pgliteExecutor, type SqlExecutor } from "@parikshaa/store";
import type { EmailMessage } from "./delivery.js";
import { fakeModel } from "./fake-model.js";
import { addOrganisation, addStaff, bearer, freshDatabase, signIn, wire } from "./testing/harness.js";

/** "Find a job": one public list of every company's open jobs (docs/HIRE-V2.md §10 B48), over HTTP. */

const T0 = Date.parse("2026-10-12T06:00:00Z");
let db: PGlite;
let sql: SqlExecutor;
let app: FastifyInstance;
let sent: EmailMessage[];
let clock: number;
const staff: Record<string, string> = {};
const company: Record<string, string> = {};

const call = (token: string | null, method: "GET" | "POST" | "PUT", url: string, payload?: object, ip = "10.0.0.1") =>
  app.inject({ method, url, remoteAddress: ip, ...(token === null ? {} : { headers: bearer(token) }), ...(payload === undefined ? {} : { payload }) });
const ok = async (...args: Parameters<typeof call>) => {
  const res = await call(...args);
  expect(res.statusCode, `${args[1]} ${args[2]}: ${res.payload}`).toBeLessThan(300);
  return res.json();
};
const asOwner = async (statement: string, params: unknown[] = []) => {
  await db.exec("RESET ROLE");
  await sql.query(statement, params);
  await db.exec("SET ROLE parikshaa_app");
};
interface Found {
  readonly jobs: readonly { readonly title: string; readonly company: { readonly name: string; readonly publicId: string }; readonly code: string }[];
  readonly more: boolean;
}
const find = async (query = "") => (await ok(null, "GET", `/hire/public/jobs${query}`)) as Found;
const titles = async (query = "") => (await find(query)).jobs.map((j) => j.title);

async function job(who: string, title: string, over: object = {}): Promise<{ id: string; publicCode: string }> {
  clock += 60_000;
  const made = await ok(staff[who]!, "POST", "/hire/jobs", { title, description: "Own the payments service.", rounds: [{ kind: "offer", title: "Offer", config: {} }], ...over });
  return ok(staff[who]!, "POST", `/hire/jobs/${made.id}/publish`);
}

beforeEach(async () => {
  clock = T0;
  sent = [];
  db = await freshDatabase();
  sql = pgliteExecutor(db);
  const wiring = await wire(sql, { client: fakeModel().client, mailer: { send: async (m) => void sent.push(m) }, now: () => clock });
  app = wiring.app;
  for (const [id, name] of [["acme", "Acme Fintech"], ["beta", "Beta Health"], ["newco", "Newco"]] as const) {
    const org = await addOrganisation(wiring.identity, id, name);
    await addStaff(wiring.identity, org, `owner@${id}.test`, "owner");
    company[id] = (await wiring.identity.getOrganisation(org))!.publicId;
  }
  await db.exec("SET ROLE parikshaa_app");
  for (const id of ["acme", "beta", "newco"]) staff[id] = await signIn(app, `owner@${id}.test`);
  await asOwner(`UPDATE organisations SET verified_at = now(), verified_by = 'test' WHERE id IN ('acme', 'beta')`);
});
afterEach(async () => {
  await app.close();
  await db.close();
});

describe("find a job", () => {
  it("lists every checked company's open jobs, newest first, for anyone", async () => {
    const first = await job("acme", "Backend engineer", { skillsMust: ["Go"], location: "Pune", ctcMinLpa: 10, ctcMaxLpa: 14, showCtc: true, applyBy: "2026-10-30" });
    await job("beta", "QA engineer");
    // A company nobody has checked is not in it, though its page opens for whoever has the link.
    const unchecked = await job("newco", "Route planner");
    expect((await call(null, "GET", `/hire/public/jobs/${company["newco"]}/${unchecked.publicCode}`)).statusCode).toBe(200);

    const { jobs, more } = await find();
    expect(jobs.map((j) => [j.title, j.company.name])).toEqual([["QA engineer", "Beta Health"], ["Backend engineer", "Acme Fintech"]]);
    expect(more).toBe(false);
    expect(jobs[1]).toEqual({
      company: { name: "Acme Fintech", publicId: company["acme"] },
      code: first.publicCode,
      title: "Backend engineer",
      location: "Pune",
      workMode: "onsite",
      employment: "full_time",
      expMin: 0,
      expMax: null,
      ctc: { minLpa: 10, maxLpa: 14 },
      openings: 1,
      skills: ["Go"],
      applyBy: "2026-10-30",
      publishedAt: expect.any(String),
    });
  });

  it("says pay only where the company shows it, and never finds by what is hidden", async () => {
    await job("acme", "Backend engineer", { ctcMinLpa: 10, ctcMaxLpa: 14, showCtc: false, description: "The secret word is marigold.", noteToCandidates: "marigold" });
    const res = await call(null, "GET", "/hire/public/jobs");
    expect(res.json().jobs[0].ctc).toBeNull();
    expect(res.payload).not.toMatch(/14|marigold|owner@/);
    expect(await titles("?q=marigold")).toEqual([]);
  });

  it("leaves out a job the moment it cannot be applied to", async () => {
    const j = await job("acme", "Backend engineer", { applyBy: "2026-10-14" });
    const act = (what: string) => ok(staff["acme"]!, "POST", `/hire/jobs/${j.id}/${what}`);
    expect(await titles()).toEqual(["Backend engineer"]);
    await ok(staff["acme"]!, "POST", "/hire/jobs", { title: "A draft" });
    expect(await titles()).toEqual(["Backend engineer"]);
    await act("pause");
    expect(await titles()).toEqual([]);
    await act("publish");
    expect(await titles()).toEqual(["Backend engineer"]);

    // Its last day is over at midnight in India, not in Greenwich.
    clock = Date.parse("2026-10-14T18:29:00Z");
    expect(await titles()).toEqual(["Backend engineer"]);
    clock = Date.parse("2026-10-14T18:31:00Z");
    expect(await titles()).toEqual([]);
    clock = T0;

    for (const [off, on] of [
      [`UPDATE organisations SET suspended_at = now(), suspended_reason = 'x' WHERE id = 'acme'`, `UPDATE organisations SET suspended_at = NULL, suspended_reason = NULL WHERE id = 'acme'`],
      [`UPDATE organisations SET verified_at = NULL, verified_by = NULL WHERE id = 'acme'`, `UPDATE organisations SET verified_at = now(), verified_by = 't' WHERE id = 'acme'`],
      [`UPDATE hire_jobs SET taken_down_at = now(), taken_down_reason = 'x' WHERE org_id = 'acme'`, `UPDATE hire_jobs SET taken_down_at = NULL, taken_down_reason = NULL WHERE org_id = 'acme'`],
      [`UPDATE hire_jobs SET status = 'held' WHERE org_id = 'acme' AND title = 'Backend engineer'`, `UPDATE hire_jobs SET status = 'open' WHERE org_id = 'acme' AND title = 'Backend engineer'`],
    ] as const) {
      await asOwner(off);
      expect(await titles(), off).toEqual([]);
      await asOwner(on);
      expect(await titles(), on).toEqual(["Backend engineer"]);
    }
    await act("close");
    expect(await titles()).toEqual([]);
  });

  it("leaves out a job that has all the applications it can take", async () => {
    const j = await job("acme", "Backend engineer", { maxApplicants: 1 });
    const email = "asha@example.com";
    await ok(null, "POST", "/candidate/code", { email });
    const code = /^(\d{6}) is/.exec(sent.at(-1)!.subject)![1]!;
    const { token } = await ok(null, "POST", "/candidate/verify", { email, code });
    await ok(token, "PUT", "/candidate/profile", { name: "Asha Rao", phone: null, details: {} });
    const docx = zipSync({
      "[Content_Types].xml": strToU8('<Types><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/></Types>'),
      "word/document.xml": strToU8("<w:document><w:body><w:p><w:r><w:t>Asha Rao, Go.</w:t></w:r></w:p></w:body></w:document>"),
    });
    await ok(token, "PUT", "/candidate/resume", { name: "cv.docx", file: Buffer.from(docx).toString("base64") });
    expect(await titles()).toEqual(["Backend engineer"]);
    const page = await ok(null, "GET", `/hire/public/jobs/${company["acme"]}/${j.publicCode}`);
    await ok(token, "POST", "/candidate/applications", { company: company["acme"], code: j.publicCode, noticeHash: page.notice.hash, adult: true });
    expect(await titles()).toEqual([]);
  });

  it("keeps a job off the list when its company says so, and its link works all the same", async () => {
    const j = await job("acme", "Backend engineer", { listed: false });
    expect(await titles()).toEqual([]);
    expect((await call(null, "GET", `/hire/public/jobs/${company["acme"]}/${j.publicCode}`)).statusCode).toBe(200);
    expect((await ok(null, "GET", `/hire/public/careers/${company["acme"]}`)).jobs).toHaveLength(1);
    // Changed by a program that does not know the setting, it stays off; a copy does too.
    const kept = await ok(staff["acme"]!, "GET", `/hire/jobs/${j.id}`);
    expect(kept.listed).toBe(false);
    const saved = await ok(staff["acme"]!, "PUT", `/hire/jobs/${j.id}`, { title: "Backend engineer II" });
    expect(saved.listed).toBe(false);
    expect((await ok(staff["acme"]!, "POST", `/hire/jobs/${j.id}/duplicate`)).listed).toBe(false);
    await ok(staff["acme"]!, "PUT", `/hire/jobs/${j.id}`, { title: "Backend engineer II", listed: true });
    expect(await titles()).toEqual(["Backend engineer II"]);
  });

  it("finds by words, place, work mode, experience and skills, all of them together", async () => {
    await job("acme", "Backend engineer", { location: "Bengaluru", workMode: "hybrid", expMin: 2, expMax: 4, skillsMust: ["Node.js", "SQL"], skillsNice: ["Kafka"] });
    await job("beta", "Data analyst", { location: "Pune", workMode: "remote", expMin: 0, expMax: 1, skillsMust: ["SQL"] });
    const q = (query: Record<string, string>) => titles(`?${new URLSearchParams(query)}`);
    expect(await q({ q: "ENGINEER beng" })).toEqual(["Backend engineer"]);
    expect(await q({ q: "beta" })).toEqual(["Data analyst"]);
    expect(await q({ q: "sql" })).toEqual(["Data analyst", "Backend engineer"]);
    expect(await q({ place: "pune" })).toEqual(["Data analyst"]);
    expect(await q({ mode: "hybrid" })).toEqual(["Backend engineer"]);
    expect(await q({ years: "0" })).toEqual(["Data analyst"]);
    expect(await q({ years: "3" })).toEqual(["Backend engineer"]);
    expect(await q({ skill: "kafka" })).toEqual(["Backend engineer"]);
    // A skill is whole: "Node" is not "Node.js".
    expect(await q({ skill: "Node" })).toEqual([]);
    expect(await titles("?skill=SQL&skill=Kafka")).toEqual(["Backend engineer"]);
    expect(await q({ q: "sql", place: "pune", mode: "hybrid" })).toEqual([]);
    // Signs that mean something to a database are letters here.
    for (const odd of ["%", "_", "\\", "'; --"]) expect(await q({ q: odd }), odd).toEqual([]);
  });

  it("goes by pages of twenty, and stops a network that asks without end", async () => {
    await job("acme", "Job 0");
    await asOwner(
      `INSERT INTO hire_jobs (org_id, id, title, status, public_code, published_at)
       SELECT 'acme', 'n' || n, 'Job ' || n, 'open', 'CODE' || n, timestamptz '2026-10-12T07:00:00Z' + n * interval '1 minute' FROM generate_series(1, 20) n`,
    );
    const first = await find();
    expect([first.jobs.length, first.more, first.jobs[0]!.title]).toEqual([20, true, "Job 20"]);
    const second = await find("?page=2");
    expect([second.jobs.map((j) => j.title), second.more]).toEqual([["Job 0"], false]);
    for (const wrong of ["?page=0", "?page=51", "?mode=anywhere", "?years=-1", `?q=${"x".repeat(101)}`]) expect((await call(null, "GET", `/hire/public/jobs${wrong}`)).statusCode, wrong).toBe(400);

    let last = 200;
    for (let i = 0; i < 125 && last === 200; i++) last = (await call(null, "GET", "/hire/public/jobs?q=none", undefined, "10.0.0.9")).statusCode;
    expect(last).toBe(429);
    expect((await call(null, "GET", "/hire/public/jobs", undefined, "10.0.0.10")).statusCode).toBe(200);
  });
});
