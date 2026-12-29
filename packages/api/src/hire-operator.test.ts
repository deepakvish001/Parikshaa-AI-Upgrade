import type { PGlite } from "@electric-sql/pglite";
import type { FastifyInstance } from "fastify";
import { strToU8, zipSync } from "fflate";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { OutboxStore, pgliteExecutor, type SqlExecutor } from "@parikshaa/store";
import type { EmailMessage } from "./delivery.js";
import { DeliveryWorker } from "./delivery.js";
import { fakeModel } from "./fake-model.js";
import { addOrganisation, addStaff, bearer, freshDatabase, signIn, wire } from "./testing/harness.js";

/** Hire for Parikshaa's operators, and reporting a job (docs/HIRE-V2.md §8, §10 F1, S11, S18, B40–B42; H7). */

const T0 = Date.parse("2026-10-12T06:00:00Z");
const HOUR = 3_600_000;
const DAY = 24 * HOUR;

let db: PGlite;
let sql: SqlExecutor;
let app: FastifyInstance;
let wiring: Awaited<ReturnType<typeof wire>>;
let sent: EmailMessage[];
let clock: number;
let company: string;
const staff: Record<string, string> = {};

const call = (token: string | null, method: "GET" | "POST" | "PUT" | "DELETE", url: string, payload?: object) =>
  app.inject({ method, url, ...(token === null ? {} : { headers: bearer(token) }), ...(payload === undefined ? {} : { payload }) });
const asOwner = async (statement: string, params: unknown[] = []) => {
  await db.exec("RESET ROLE");
  const rows = await sql.query<Record<string, unknown>>(statement, params);
  await db.exec("SET ROLE parikshaa_app");
  return rows;
};

async function job(over: object = {}) {
  const made = await call(staff["owner"]!, "POST", "/hire/jobs", {
    title: "Backend engineer",
    rounds: [
      { kind: "review", title: "Review", config: {} },
      { kind: "offer", title: "Offer", config: {} },
    ],
    ...over,
  });
  expect(made.statusCode, made.payload).toBe(201);
  return (await call(staff["owner"]!, "POST", `/hire/jobs/${made.json().id}/publish`)).json() as { id: string; publicCode: string; rounds: { id: string }[] };
}

async function candidate(email: string, phone = "9876543210", words = "Go and SQL"): Promise<string> {
  await call(null, "POST", "/candidate/code", { email });
  const code = /^(\d{6}) is/.exec(sent.filter((m) => m.to === email && /^\d{6} is/.test(m.subject)).at(-1)!.subject)![1]!;
  const token = (await call(null, "POST", "/candidate/verify", { email, code, keep: true })).json().token as string;
  await call(token, "PUT", "/candidate/profile", { name: "Asha Rao", phone, details: {} });
  const docx = zipSync(
    {
      "[Content_Types].xml": strToU8('<Types><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/></Types>'),
      "word/document.xml": strToU8(`<w:document><w:body><w:p><w:r><w:t>${words}</w:t></w:r></w:p></w:body></w:document>`),
    },
    { mtime: new Date(2026, 0, 1) }, // The same words are the same file, whenever they are packed.
  );
  await call(token, "PUT", "/candidate/resume", { name: "cv.docx", file: Buffer.from(docx).toString("base64") });
  return token;
}
async function apply(token: string, code: string): Promise<string> {
  const page = (await call(null, "GET", `/hire/public/jobs/${company}/${code}`)).json();
  const made = await call(token, "POST", "/candidate/applications", { company, code, noticeHash: page.notice.hash, adult: true });
  expect(made.statusCode, made.payload).toBe(201);
  return made.json().id as string;
}

const act = (jobId: string, what: string, body: object, who = "owner") => call(staff[who]!, "POST", `/hire/jobs/${jobId}/applications/${what}`, body);
const drawer = async (id: string) => (await call(staff["owner"]!, "GET", `/hire/applications/${id}`)).json();
const mine = async (token: string, id: string) => (await call(token, "GET", `/candidate/applications/${id}`)).json();

/** Send what is due by now, as the delivery worker does. */
const deliver = async () => {
  const worker = new DeliveryWorker({ outbox: new OutboxStore(sql), handlers: wiring.handlers, now: () => clock } as unknown as ConstructorParameters<typeof DeliveryWorker>[0]);
  while ((await worker.tick()) > 0);
};

beforeEach(async () => {
  clock = T0;
  sent = [];
  db = await freshDatabase();
  sql = pgliteExecutor(db);
  wiring = await wire(sql, { client: fakeModel().client, mailer: { send: async (m) => void sent.push(m) }, now: () => clock, operators: ["ops@parikshaa.test"], operatorNetworks: ["127.0.0.0/8"] });
  app = wiring.app;
  const acme = await addOrganisation(wiring.identity, "acme", "Acme Fintech");
  const beta = await addOrganisation(wiring.identity, "beta", "Beta");
  await addStaff(wiring.identity, acme, "owner@acme.test", "owner");
  await addStaff(wiring.identity, acme, "reviewer@acme.test", "reviewer");
  await addStaff(wiring.identity, beta, "owner@beta.test", "owner");
  await db.exec("SET ROLE parikshaa_app");
  staff["owner"] = await signIn(app, "owner@acme.test");
  staff["reviewer"] = await signIn(app, "reviewer@acme.test");
  staff["beta"] = await signIn(app, "owner@beta.test");
  company = (await wiring.identity.getOrganisation(acme))!.publicId;
  const home = await addOrganisation(wiring.identity, "parikshaa", "Parikshaa");
  await db.exec("RESET ROLE");
  const opsId = await addStaff(wiring.identity, home, "ops@parikshaa.test", "owner", "Ops");
  await db.exec("SET ROLE parikshaa_app");
  staff["ops"] = await signIn(app, "ops@parikshaa.test");
  // The second factor, set in the store after signing in: how it is enrolled is security.test.ts's.
  await wiring.identity.setPendingTotp(opsId, "sealed");
  await wiring.identity.enableTotp(opsId, 0, []);
});

afterEach(async () => {
  await app.close();
  await db.close();
});

const ops = (method: "GET" | "POST", url: string, body?: object) => call(staff["ops"]!, method, `/operator/hire/${url}`, body);
const report = (code: string, body: object, token: string | null = null, ip = "203.0.113.7") =>
  app.inject({ method: "POST", url: `/hire/public/jobs/${company}/${code}/report`, remoteAddress: ip, ...(token === null ? {} : { headers: bearer(token) }), payload: body });
const SEEN = { website: "https://acme.example", workEmailMatches: true, registration: "27aapfu0939f1zv", linkedin: null, spokeToOwner: false, note: "" };
const actions = async (org: string) => (await asOwner(`SELECT action FROM audit_log WHERE org_id = $1 AND action ~ '^(operator|org|hire)' ORDER BY at, id`, [org])).map((r) => r["action"]);

describe("the operator's hiring pages", () => {
  it("are not there for a company's staff, nor from another network", async () => {
    for (const url of ["companies", "held", "reports", "weeks"]) {
      expect((await call(staff["owner"]!, "GET", `/operator/hire/${url}`)).statusCode, url).toBe(404);
      expect((await app.inject({ method: "GET", url: `/operator/hire/${url}`, remoteAddress: "198.51.100.9", headers: bearer(staff["ops"]!) })).statusCode, url).toBe(404);
      expect((await ops("GET", url)).statusCode, url).toBe(200);
    }
    expect((await app.inject({ method: "GET", url: "/operator/companies", remoteAddress: "198.51.100.9", headers: bearer(staff["ops"]!) })).statusCode).toBe(404);
    expect((await call(staff["owner"]!, "POST", `/operator/hire/companies/${company}/verify`, SEEN)).statusCode).toBe(404);
  });

  it("say that a company is real, once it has been looked at, and take it back", async () => {
    await asOwner(`UPDATE organisations SET kind = 'company' WHERE id IN ('acme', 'beta')`);
    const listed = async () => (await ops("GET", "companies")).json().companies.map((c: { name: string; verified: unknown }) => [c.name, c.verified !== null]);
    expect(await listed()).toEqual([["Acme Fintech", false], ["Beta", false]]);
    const verify = (body: object) => ops("POST", `companies/${company}/verify`, body);
    expect((await verify({ ...SEEN, registration: "12345" })).statusCode).toBe(422);
    expect((await verify({ ...SEEN, workEmailMatches: false })).json().message).toContain("speak to them");
    expect((await verify({ ...SEEN, website: "http://acme.example" })).statusCode).toBe(422);
    const done = (await verify(SEEN)).json();
    expect(done).toMatchObject({ publicId: company, verification: { registration: "27AAPFU0939F1ZV", workEmailMatches: true }, openJobs: 0 });
    expect(await listed()).toEqual([["Beta", false], ["Acme Fintech", true]]);
    expect((await ops("POST", `companies/${company}/unverify`, { reason: "no" })).statusCode).toBe(422);
    expect((await ops("POST", `companies/${company}/unverify`, { reason: "The number is another company's" })).json().verified).toBeNull();
    expect((await actions("acme")).filter((a) => String(a).startsWith("org."))).toEqual(["org.verified", "org.unverified"]);
    expect((await actions("parikshaa")).filter((a) => String(a).startsWith("operator."))).toEqual(["operator.company_verified", "operator.company_unverified"]);
  });

  it("say who is in a test now, what is left of a plan, and the company's own limit on the AI", async () => {
    await asOwner(`UPDATE organisations SET kind = 'company', monthly_spend_cap_micro_usd = 5000000 WHERE id = 'acme'`);
    const exam = await call(staff["owner"]!, "POST", "/exams", {
      id: "java",
      title: "Java test",
      questions: [{ id: "q1", kind: "mcq", stem: "2 + 2?", maxScore: 1, rubric: [], options: ["3", "4"], correctIndex: 1 }],
      policy: { durationMs: 3_600_000, allowRevision: true, vivaTriggerRatio: 0.99 },
    });
    expect(exam.statusCode, exam.payload).toBe(201);
    const j = await job({ rounds: [{ kind: "assessment", title: "Online test", config: { examId: "java", daysToComplete: 2, aiRule: "off" } }, { kind: "offer", title: "Offer", config: {} }] });
    const people = [await candidate("asha@example.com", "9876543210", "Go"), await candidate("ravi@example.com", "9876543211", "Rust")];
    const ids = [await apply(people[0]!, j.publicCode), await apply(people[1]!, j.publicCode)];
    await act(j.id, "send-test", { ids });
    const seen = async () => (await ops("GET", "companies")).json().companies.find((c: { name: string }) => c.name === "Acme Fintech");
    expect(await seen()).toMatchObject({ inTests: 0, inAiInterviews: 0, tests30d: 0, plan: null, aiCapMicroUsd: 5_000_000 });
    const events = async () => {
      const worker = new DeliveryWorker({ outbox: new OutboxStore(sql), handlers: { webhook: wiring.handlers.webhook }, now: () => Date.now() + DAY } as unknown as ConstructorParameters<typeof DeliveryWorker>[0]);
      while ((await worker.tick()) > 0);
    };
    const opened = [];
    for (const [i, id] of ids.entries()) opened.push((await call(people[i]!, "POST", `/candidate/applications/${id}/test`, {})).json() as { token: string });
    await events();
    expect(await seen()).toMatchObject({ inTests: 2, tests30d: 0 });
    await call(opened[0]!.token, "POST", "/attempts/me/answers", { questionId: "q1", answer: "1" });
    expect((await call(opened[0]!.token, "POST", "/attempts/me/submit")).statusCode).toBe(200);
    // Handed in, it is no longer running, before anyone has been told of it too.
    expect((await seen()).inTests).toBe(1);
    await events();
    expect(await seen()).toMatchObject({ inTests: 1, tests30d: 1 });
    // One left open is not running for ever.
    clock += 2 * 3_600_000;
    expect((await seen()).inTests).toBe(0);
    await db.exec("RESET ROLE");
    await db.query(`INSERT INTO billing_accounts (org_id, mode, price_paise, credits) VALUES ('acme', 'prepaid', 4000, 12)`);
    await db.exec("SET ROLE parikshaa_app");
    expect((await seen()).plan).toEqual({ mode: "prepaid", pricePaise: 4000, testsLeft: 12 });
    await asOwner(`UPDATE billing_accounts SET mode = 'invoiced'`);
    expect((await seen()).plan).toMatchObject({ mode: "invoiced", testsLeft: null });
  });

  it("read a job held for its wording: open it, or send it back to be changed", async () => {
    const asks = { description: "Pay a registration fee of Rs 999 to confirm your slot." };
    const one = await job({ title: "Trainee", ...asks });
    const two = await job({ title: "Packer", ...asks });
    const held = (await ops("GET", "held")).json().jobs;
    expect(held.map((j: { title: string; company: { name: string } }) => [j.title, j.company.name])).toEqual([["Trainee", "Acme Fintech"], ["Packer", "Acme Fintech"]]);
    expect((await ops("POST", `held/${company}/${one.id}`, { open: true })).json()).toMatchObject({ status: "open", publicCode: expect.any(String) });
    expect((await ops("POST", `held/${company}/${two.id}`, { open: false, reason: "short" })).statusCode).toBe(422);
    await ops("POST", `held/${company}/${two.id}`, { open: false, reason: "Take out the fee: nobody may be asked to pay" });
    expect((await call(staff["owner"]!, "GET", `/hire/jobs/${two.id}`)).json()).toMatchObject({ status: "draft", heldReason: "Take out the fee: nobody may be asked to pay" });
    expect((await ops("GET", "held")).json().jobs).toEqual([]);
    expect((await ops("POST", `held/${company}/${one.id}`, { open: true })).statusCode).toBe(404);
  });
});

describe("reporting a job", () => {
  it("reaches Parikshaa alone, once a person, and a job taken down is gone for good", async () => {
    const j = await job();
    const asha = await candidate("asha@example.com", "9876543210", "Go");
    const id = await apply(asha, j.publicCode);
    const body = { reason: "asks_for_money", note: "They called and asked Asha for Rs 1,500" };
    expect((await report(j.publicCode, body, asha)).statusCode).toBe(202);
    expect((await report(j.publicCode, { reason: "other" }, asha)).statusCode).toBe(202);
    clock += 1000;
    expect((await report(j.publicCode, { reason: "not_real" })).statusCode).toBe(202);
    // The same answer for a job that is not there.
    expect((await report("ZZZZZZ", body)).json()).toEqual({ ok: true });
    expect((await report(j.publicCode, { reason: "rude" })).statusCode).toBe(400);

    const [r] = (await ops("GET", "reports")).json().jobs;
    expect(r).toMatchObject({ people: 2, job: { title: "Backend engineer", applicants: 1, company: { name: "Acme Fintech" } } });
    expect(r.reports.map((x: { reason: string; note: string }) => [x.reason, x.note])).toEqual([["asks_for_money", body.note], ["not_real", ""]]);
    // Nobody else's scope reads them, and what was written is sealed.
    expect(JSON.stringify(await asOwner(`SELECT note, reporter FROM hire_job_reports`))).not.toMatch(/1,500|203\.0\.113/);
    await db.exec("SELECT set_config('parikshaa.actor', 'staff', false), set_config('parikshaa.org_id', 'acme', false)");
    expect((await db.query(`SELECT * FROM hire_job_reports`)).rows).toEqual([]);
    expect(JSON.stringify((await call(staff["owner"]!, "GET", `/hire/jobs/${j.id}`)).json())).not.toContain("report");

    const decide = (outcome: string, reason: string) => ops("POST", `reports/${company}/${j.id}`, { outcome, reason });
    expect((await decide("taken_down", "")).statusCode).toBe(422);
    expect((await decide("taken_down", "Applicants were asked for money")).json()).toEqual({ reports: 2 });
    expect((await ops("GET", "reports")).json().jobs).toEqual([]);
    expect((await call(null, "GET", `/hire/public/jobs/${company}/${j.publicCode}`)).statusCode).toBe(404);
    expect((await call(staff["owner"]!, "GET", `/hire/jobs/${j.id}`)).json()).toMatchObject({ status: "closed", takenDown: { reason: "Applicants were asked for money" } });
    expect((await call(staff["owner"]!, "POST", `/hire/jobs/${j.id}/publish`)).json().problems).toEqual(["taken_down"]);
    await deliver();
    const mail = sent.find((m) => m.subject.startsWith("A job you applied to is closed"))!;
    expect(mail.to).toBe("asha@example.com");
    expect(mail.text).toContain("1930");
    expect(mail.text).not.toContain("asked for money");
    expect((await mine(asha, id)).job.closed).toBe(true);
  });

  it("says nothing to a company whose job is kept, and is slowed from one network", async () => {
    const j = await job();
    await report(j.publicCode, { reason: "not_as_said" });
    expect((await ops("POST", `reports/${company}/${j.id}`, { outcome: "kept" })).json()).toEqual({ reports: 1 });
    expect((await call(null, "GET", `/hire/public/jobs/${company}/${j.publicCode}`)).statusCode).toBe(200);
    expect(await actions("acme")).not.toContain("operator.job_kept");
    expect(await actions("parikshaa")).toContain("operator.job_kept");
    for (let i = 0; i < 9; i++) expect((await report(j.publicCode, { reason: "other" })).statusCode).toBe(202);
    expect((await report(j.publicCode, { reason: "other" })).statusCode).toBe(429);
    expect((await report(j.publicCode, { reason: "other" }, null, "198.51.100.7")).statusCode).toBe(202);
    clock += 366 * DAY;
    expect(await wiring.hireOperator.sweep()).toBe(1);
  });
});

describe("one candidate who asks for help", () => {
  it("is found by the whole address and for a reason, which is written down; and signed out, or erased", async () => {
    const j = await job();
    const asha = await candidate("asha@example.com", "9876543210", "Go");
    const id = await apply(asha, j.publicCode);
    const ask = (what: string, email = "asha@example.com", reason = "Asked us to delete the account") => ops("POST", `candidates/${what}`, { email, reason });
    expect((await ask("look-up", "asha@example.com", "why")).statusCode).toBe(422);
    const found = await ask("look-up", "Asha@Example.com");
    expect(found.json()).toMatchObject({ sessions: 1, applications: 1, companies: 1 });
    expect(found.payload).not.toMatch(/Acme|Asha|98765/);
    const nobody = await ask("look-up", "nobody@example.com");
    expect([nobody.statusCode, nobody.json()]).toEqual([404, { error: "nobody", message: "Nobody has an account with that address" }]);
    const log = await asOwner(`SELECT action, target, detail::text AS detail FROM audit_log WHERE action = 'operator.candidate_viewed' ORDER BY at`);
    expect(log).toHaveLength(2);
    expect(JSON.stringify(log)).not.toContain("example.com");

    expect((await ask("sign-out")).json()).toEqual({ sessions: 1 });
    expect((await call(asha, "GET", "/candidate/applications")).statusCode).toBe(401);
    expect((await ask("erase")).json()).toEqual({ ok: true });
    expect((await ask("look-up")).statusCode).toBe(404);
    expect((await call(staff["owner"]!, "GET", `/hire/applications/${id}`)).statusCode).toBe(404);
    expect(sent.at(-1)).toMatchObject({ to: "asha@example.com", subject: "Your Parikshaa account is deleted" });
  });

  it("adds every company's hiring up by week", async () => {
    const j = await job();
    await apply(await candidate("asha@example.com", "9876543210", "Go"), j.publicCode);
    const { weeks } = (await ops("GET", "weeks")).json();
    expect(weeks).toHaveLength(12);
    expect(weeks.at(-1)).toMatchObject({ week: "2026-10-12", candidates: 1, jobs: 1, applications: 1, tests: 0, offers: 0, hires: 0 });
    expect(weeks[0].week).toBe("2026-07-27");
  });
});
