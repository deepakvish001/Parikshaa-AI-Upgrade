import { crc32, deflateSync } from "node:zlib";
import type Anthropic from "@anthropic-ai/sdk";
import type { PGlite } from "@electric-sql/pglite";
import type { FastifyInstance } from "fastify";
import { strToU8, zipSync } from "fflate";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { orgId } from "@parikshaa/core";
import { CandidateStore, DataKeys, HireApplicationStore, HirePrivacyStore, IdentityStore, pgliteExecutor, PrivacyStore, type OutboxItem, type SqlExecutor } from "@parikshaa/store";
import type { EmailMessage } from "./delivery.js";
import { HireMessages } from "./hire-messages.js";
import { HirePrivacy } from "./hire-privacy.js";
import { addOrganisation, addStaff, bearer, DATA_KEY, freshDatabase, signIn, wire } from "./testing/harness.js";

/**
 * Inviting people, erasing with the account, and retention, over HTTP and in
 * the sweep (docs/HIRE-V2.md §10 S2, S3, S9, S18, F4, P11, B18–B20; H2d).
 */

const ACME = "acme";
const BETA = "beta";
const sealing = () => new DataKeys(DATA_KEY);
const T0 = Date.parse("2026-10-12T10:00:00Z");
const DAY = 86_400_000;

let db: PGlite;
let sql: SqlExecutor;
let app: FastifyInstance;
const staff = { author: "", viewer: "", beta: "" };
let sent: EmailMessage[];
let clock: number;

const as = (token: string, method: "GET" | "POST" | "PUT" | "DELETE", url: string, payload?: object) =>
  app.inject({ method, url, headers: bearer(token), ...(payload === undefined ? {} : { payload }) });
const asOwner = async (statement: string, params: unknown[] = []) => {
  await db.exec("RESET ROLE");
  const rows = await sql.query<Record<string, unknown>>(statement, params);
  await db.exec("SET ROLE parikshaa_app");
  return rows;
};
const verify = (org: string) => asOwner(`UPDATE organisations SET verified_at = now(), verified_by = 'test' WHERE id = $1`, [org]);

async function job(over: object = {}, token = staff.author) {
  const made = await as(token, "POST", "/hire/jobs", { title: "Backend engineer", description: "Build the payments API.", ...over });
  expect(made.statusCode, made.payload).toBe(201);
  const open = await as(token, "POST", `/hire/jobs/${made.json().id}/publish`);
  expect(open.statusCode, open.payload).toBe(200);
  return open.json() as { id: string; publicCode: string };
}

const code = (to: string) => /^(\d{6}) is/.exec(sent.filter((m) => m.to === to && / is your Parikshaa code$/.test(m.subject)).at(-1)?.subject ?? "")?.[1] ?? "";
async function candidate(email: string, name = "Asha Rao") {
  await app.inject({ method: "POST", url: "/candidate/code", payload: { email } });
  const { token } = (await app.inject({ method: "POST", url: "/candidate/verify", payload: { email, code: code(email), keep: false } })).json() as { token: string };
  expect((await as(token, "PUT", "/candidate/profile", { name, phone: "9876543210", details: { headline: "Payments" } })).statusCode).toBe(200);
  const docx = zipSync(
    {
      "[Content_Types].xml": strToU8('<Types><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/></Types>'),
      "word/document.xml": strToU8("<w:document><w:body><w:p><w:r><w:t>Go, SQL and Kafka for three years at a payments company in Pune.</w:t></w:r></w:p></w:body></w:document>"),
    },
    { mtime: new Date(2026, 0, 1) }, // The same words are the same file, whenever they are packed.
  );
  const up = await as(token, "PUT", "/candidate/resume", { name: "cv.docx", file: Buffer.from(docx).toString("base64") });
  expect(up.statusCode, up.payload).toBe(200);
  return token;
}

async function apply(token: string, publicCode: string, org = ACME) {
  const [{ public_id: company }] = (await asOwner(`SELECT public_id FROM organisations WHERE id = $1`, [org])) as [{ public_id: string }];
  const page = await app.inject({ method: "GET", url: `/hire/public/jobs/${company}/${publicCode}` });
  return as(token, "POST", "/candidate/applications", { company, code: publicCode, noticeHash: page.json().notice.hash, adult: true });
}

beforeEach(async () => {
  clock = T0;
  sent = [];
  db = await freshDatabase();
  sql = pgliteExecutor(db);
  const wiring = await wire(sql, { client: {} as unknown as Anthropic, mailer: { send: async (m) => void sent.push(m) }, now: () => clock });
  app = wiring.app;
  const acme = await addOrganisation(wiring.identity, ACME, "Acme Fintech");
  const beta = await addOrganisation(wiring.identity, BETA, "Beta");
  await addStaff(wiring.identity, acme, "author@acme.test", "owner");
  await addStaff(wiring.identity, acme, "viewer@acme.test", "viewer");
  await addStaff(wiring.identity, beta, "owner@beta.test", "owner");
  await db.exec("SET ROLE parikshaa_app");
  staff.author = await signIn(app, "author@acme.test");
  staff.viewer = await signIn(app, "viewer@acme.test");
  staff.beta = await signIn(app, "owner@beta.test");
});

afterEach(async () => {
  await app.close();
  await db.close();
});

describe("inviting people", () => {
  it("checks a sheet first, then invites everyone in it once", async () => {
    await verify(ACME);
    const { id } = await job();
    const url = `/hire/jobs/${id}/invitations/import`;
    const bad = (await as(staff.author, "POST", url, { csv: "name,email\nAsha,asha@example.com\n,ravi@example.com\nAsha Two,a.sha+x@example.com\nAsha Three,ASHA@example.com\nMeena,meena" })).json();
    expect(bad.problems.map((p: { row: number }) => p.row)).toEqual([3, 5, 6]);
    expect(bad).toMatchObject({ dryRun: true, ready: 0, invited: 0 });

    const csv = "Name,Email,Phone\nAsha Rao,asha@example.com,98765 43210\nRavi Kumar,ravi@example.com,\n";
    expect((await as(staff.author, "POST", url, { csv })).json()).toMatchObject({ dryRun: true, ready: 2, invited: 0, problems: [] });
    expect(await asOwner(`SELECT count(*)::int AS n FROM hire_applications`)).toEqual([{ n: 0 }]);
    expect((await as(staff.author, "POST", url, { csv, dryRun: false })).json()).toMatchObject({ invited: 2 });
    expect((await as(staff.author, "POST", url, { csv, dryRun: false })).json()).toMatchObject({ invited: 0, alreadyInvited: 2 });
    expect(await asOwner(`SELECT count(*)::int AS n FROM outbox WHERE purpose = 'mail_invited'`)).toEqual([{ n: 2 }]);
    // The audit says how many, never who.
    const audit = await asOwner(`SELECT detail FROM audit_log WHERE action = 'hire.invited'`);
    expect(audit).toEqual([{ detail: { count: 2 } }]);
  });

  it("refuses a sheet without its columns, a job that is not open, a viewer, an API key's reach and another company", async () => {
    const { id } = await job();
    const url = `/hire/jobs/${id}/invitations`;
    const one = { name: "Asha", email: "asha@example.com" };
    expect((await as(staff.author, "POST", `${url}/import`, { csv: "who,where\na,b" })).json().problems[0].message).toMatch(/"name" and "email"/);
    expect((await as(staff.viewer, "POST", url, one)).statusCode).toBe(403);
    expect((await as(staff.beta, "POST", url, one)).statusCode).toBe(404);
    expect((await as(staff.author, "POST", url, { ...one, email: "nope" })).statusCode).toBe(422);
    expect((await as(staff.author, "POST", url, one)).json()).toEqual({ outcome: "invited" });
    await as(staff.author, "POST", `/hire/jobs/${id}/pause`);
    expect((await as(staff.author, "POST", url, { ...one, email: "b@example.com" })).json().problems).toEqual(["not_open"]);
  });

  it("holds an unverified company to a hundred people a job", async () => {
    const { id } = await job();
    const csv = `name,email\n${Array.from({ length: 101 }, (_, i) => `P${i},p${i}@example.com`).join("\n")}`;
    const over = await as(staff.author, "POST", `/hire/jobs/${id}/invitations/import`, { csv });
    expect(over.statusCode).toBe(409);
    expect(over.json().problems).toEqual(["unverified"]);
  });

  it("shows the invitation to its address alone, and applying takes it up", async () => {
    await verify(ACME);
    const { id, publicCode } = await job({ maxApplicants: 1, applyBy: "2026-10-13" });
    await as(staff.author, "POST", `/hire/jobs/${id}/invitations`, { name: "A. Rao", email: "asha@example.com" });
    const ravi = await candidate("ravi@example.com", "Ravi Kumar");
    expect((await as(ravi, "GET", "/candidate/invitations")).json()).toEqual({ invitations: [] });
    expect((await apply(ravi, publicCode)).statusCode).toBe(201);

    // The job is full and its last day is over: the person it invited may still apply.
    clock += 3 * DAY;
    const asha = await candidate("asha@example.com");
    const [mine] = (await as(asha, "GET", "/candidate/invitations")).json().invitations;
    expect(mine).toMatchObject({ job: { title: "Backend engineer", code: publicCode } });
    const made = await apply(asha, publicCode);
    expect(made.statusCode, made.payload).toBe(201);
    expect(made.json()).toEqual({ id: mine.id, status: "active" });
    expect((await as(asha, "GET", "/candidate/invitations")).json()).toEqual({ invitations: [] });
    const portal = (await as(asha, "GET", "/candidate/applications")).json().applications;
    expect(portal).toHaveLength(1);
    expect(portal[0].timeline.map((e: { kind: string }) => e.kind)).toEqual(["claimed"]);
    const drawer = (await as(staff.author, "GET", `/hire/applications/${mine.id}`)).json();
    expect(drawer).toMatchObject({ name: "Asha Rao", status: "active", source: "manual" });
    expect((await apply(asha, publicCode)).json().problems).toEqual(["past_apply_by"]);
    expect((await app.inject({ method: "GET", url: "/candidate/invitations" })).statusCode).toBe(401);
  });

  it("mails the job's link, and says nothing once the invitation is over", async () => {
    const { id, publicCode } = await job();
    await as(staff.author, "POST", `/hire/jobs/${id}/invitations`, { name: "Asha Rao", email: "asha@example.com" });
    const identity = new IdentityStore(sql);
    const messages = new HireMessages({ applications: new HireApplicationStore(sql, sealing().records("hire")), identity, mailer: { send: async (m) => void sent.push(m) }, publicUrl: "https://app.test", now: () => clock });
    const [row] = await asOwner(`SELECT id, org_id AS "orgId", kind, subject, purpose FROM outbox WHERE purpose = 'mail_invited'`);
    const item = { ...row, attempts: 0 } as unknown as OutboxItem;
    expect(await messages.deliver(item)).toBe("sent");
    const [{ public_id: company }] = (await asOwner(`SELECT public_id FROM organisations WHERE id = $1`, [ACME])) as [{ public_id: string }];
    expect(sent.at(-1)).toMatchObject({ to: "asha@example.com" });
    expect(sent.at(-1)!.text).toContain(`https://app.test/jobs/${company}.${publicCode}`);
    expect(sent.at(-1)!.text).toContain("You have not applied yet");
    await asOwner(`UPDATE hire_applications SET status = 'not_claimed', claim_hash = NULL`);
    expect(await messages.deliver(item)).toEqual({ skip: "The invitation is over" });
  });
});

describe("keeping and erasing", () => {
  it("lets the company choose how long, says it in the notice, and holds to what each candidate was told", async () => {
    await verify(ACME);
    const { publicCode } = await job();
    expect((await as(staff.author, "GET", "/hire/settings")).json()).toMatchObject({ keepDays: 180, ownKeepDays: null });
    expect((await as(staff.author, "PUT", "/hire/settings", { keepDays: 7 })).statusCode).toBe(400);
    expect((await as(staff.viewer, "PUT", "/hire/settings", { keepDays: 90 })).statusCode).toBe(403);
    expect((await as(staff.author, "PUT", "/hire/settings", { keepDays: 60 })).json()).toMatchObject({ keepDays: 60, ownKeepDays: 60 });
    const asha = await candidate("asha@example.com");
    const { id } = (await apply(asha, publicCode)).json();
    expect(await asOwner(`SELECT keep_days FROM hire_applications WHERE id = $1`, [id])).toEqual([{ keep_days: 60 }]);
    expect((await as(staff.beta, "GET", "/hire/settings")).json()).toMatchObject({ ownKeepDays: null });
  });

  it("says the company's own words where a job has none, and shows its line and logo once it is verified", async () => {
    const png = (width: number, height: number) => {
      const chunk = (type: string, data: Buffer) => {
        const body = Buffer.concat([Buffer.from(type), data]);
        const out = Buffer.alloc(body.length + 8);
        out.writeUInt32BE(data.length, 0);
        body.copy(out, 4);
        out.writeUInt32BE(crc32(body), body.length + 4);
        return out;
      };
      const head = Buffer.alloc(13);
      head.writeUInt32BE(width, 0);
      head.writeUInt32BE(height, 4);
      head.set([8, 0, 0, 0, 0], 8);
      return Buffer.concat([Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]), chunk("IHDR", head), chunk("IDAT", deflateSync(Buffer.alloc((width + 1) * height))), chunk("IEND", Buffer.alloc(0))]).toString("base64");
    };
    const said = { line: " We pay  shops before breakfast. ", replyTo: "hire@acme.test", rejectionLine: "Thank you for your time.", videoDays: 7 };
    const save = (token: string, body: object = said) => as(token, "PUT", "/hire/settings/company", body);
    const logo = (token: string, picture: string | null) => as(token, "PUT", "/hire/settings/logo", { logo: picture });
    expect((await save(staff.viewer)).statusCode).toBe(403);
    expect((await logo(staff.viewer, null)).statusCode).toBe(403);
    expect((await save(staff.author, { ...said, videoDays: 400 })).statusCode).toBe(422);
    expect((await save(staff.author)).json().company).toEqual({ ...said, line: "We pay shops before breakfast.", logoAt: null });
    expect((await logo(staff.author, png(300, 200))).json().message).toMatch(/^Choose a square logo.*300 × 200/);
    expect((await logo(staff.author, Buffer.from("<svg onload=alert(1)>").toString("base64"))).statusCode).toBe(422);
    expect((await logo(staff.author, png(256, 256))).statusCode).toBe(200);
    expect((await as(staff.beta, "GET", "/hire/settings")).json().company).toMatchObject({ line: "", logoAt: null });

    const { id, publicCode } = await job({ contactEmail: null });
    const [{ public_id: company }] = (await asOwner(`SELECT public_id FROM organisations WHERE id = $1`, [ACME])) as [{ public_id: string }];
    const page = async () => (await app.inject({ method: "GET", url: `/hire/public/careers/${company}` })).json().company;
    expect(await page()).toMatchObject({ verified: false, line: "", logo: null });
    expect((await app.inject({ method: "GET", url: `/hire/public/careers/${company}/logo` })).statusCode).toBe(404);
    await verify(ACME);
    const shown = await page();
    expect(shown).toMatchObject({ line: "We pay shops before breakfast.", logo: expect.stringContaining(`/hire/public/careers/${company}/logo?v=`) });
    expect((await app.inject({ method: "GET", url: `/hire/public/jobs/${company}/${publicCode}` })).json().company).toEqual(shown);
    const picture = await app.inject({ method: "GET", url: shown.logo });
    expect([picture.headers["content-type"], picture.headers["x-content-type-options"], picture.rawPayload.toString("base64")]).toEqual(["image/png", "nosniff", png(256, 256)]);
    expect((await as(staff.author, "GET", `/hire/jobs/${id}/interview-recording`)).json()).toMatchObject({ record: false, keepDays: 7 });
    expect((await logo(staff.author, null)).json().company.logoAt).toBeNull();
    expect((await page()).logo).toBeNull();

    // The mail of a job with no words of its own.
    const asha = await candidate("asha@example.com");
    const application = (await apply(asha, publicCode)).json().id as string;
    const facts = await new HireApplicationStore(sql, sealing().records("hire")).mailFacts(orgId(ACME), application, {});
    expect(facts!.job).toMatchObject({ contactEmail: "hire@acme.test", rejectionLine: "Thank you for your time." });
  });

  it("deletes a candidate's applications at every company with their account", async () => {
    await verify(ACME);
    await verify(BETA);
    const a = await job();
    const b = await job({}, staff.beta);
    const asha = await candidate("asha@example.com", "Zubeida Quraishi");
    expect((await apply(asha, a.publicCode)).statusCode).toBe(201);
    expect((await apply(asha, b.publicCode, BETA)).statusCode).toBe(201);
    await as(asha, "POST", "/candidate/step-up");
    expect((await as(asha, "DELETE", "/candidate/me", { code: code("asha@example.com") })).statusCode).toBe(200);
    const rows = await asOwner(`SELECT name, status, erased_reason, candidate_id, resume_text FROM hire_applications`);
    expect(rows).toEqual(Array.from({ length: 2 }, () => ({ name: "Erased", status: "withdrawn", erased_reason: "account_deleted", candidate_id: null, resume_text: null })));
    expect((await as(staff.author, "GET", `/hire/jobs/${a.id}/applications`)).json().total).toBe(0);
    expect(sent.at(-1)!.text).toContain("your applications and your sessions are gone");
  });

  it("sweeps: stale jobs close, invitations lapse, and what is past its time is erased, company by company", async () => {
    await verify(ACME);
    const { id, publicCode } = await job({ applyBy: "2026-10-20" });
    await as(staff.author, "POST", `/hire/jobs/${id}/invitations`, { name: "Ravi", email: "ravi@example.com" });
    const asha = await candidate("asha@example.com");
    const { id: applied } = (await apply(asha, publicCode)).json();
    await as(asha, "POST", `/candidate/applications/${applied}/withdraw`);
    const seal = sealing().records("hire");
    const warnings: string[] = [];
    const store = new HirePrivacyStore(sql, seal);
    const make = (over: Partial<ConstructorParameters<typeof HirePrivacy>[0]> = {}) =>
      new HirePrivacy({ store, accounts: new CandidateStore(sql), identity: new IdentityStore(sql), privacy: new PrivacyStore(sql), recordAudit: async () => undefined, warn: (m) => warnings.push(m), now: () => clock, ...over });

    clock = T0 + 15 * DAY;
    expect(await make().sweep()).toEqual({ erased: 0, lapsed: 1, closed: 0 });
    clock = T0 + 31 * DAY;
    expect(await make().sweep()).toEqual({ erased: 1, lapsed: 0, closed: 0 });
    clock = T0 + 120 * DAY;
    expect(await make().sweep()).toEqual({ erased: 1, lapsed: 0, closed: 1 });
    expect(await make().sweep()).toEqual({ erased: 0, lapsed: 0, closed: 0 });
    expect(warnings).toEqual([]);

    // One company failing does not keep the others from their sweep.
    const failing = Object.assign(Object.create(store) as HirePrivacyStore, {
      closeStale: async (org: string) => {
        if (org === orgId(ACME)) throw new TypeError("row: asha@example.com");
        return 1;
      },
      lapse: async () => 0,
      keepDays: async () => 30,
      due: async () => [],
    });
    expect((await make({ store: failing }).sweep()).closed).toBeGreaterThan(0);
    expect(warnings).toEqual([`hire sweep: organisation ${ACME} failed (TypeError)`]);
  });
});
