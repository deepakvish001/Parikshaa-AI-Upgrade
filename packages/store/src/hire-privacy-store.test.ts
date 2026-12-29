import { PGlite } from "@electric-sql/pglite";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { orgId, type OrgId } from "@parikshaa/core";
import { MemoryBlobs } from "./blobs.js";
import { CandidateStore } from "./candidate-store.js";
import { HireApplicationStore, type NewApplication } from "./hire-application-store.js";
import { HirePipelineStore } from "./hire-pipeline-store.js";
import { HirePrivacyStore, INVITATION_DAYS, invitedBefore, type InvitedPerson } from "./hire-privacy-store.js";
import { HireStore, type JobFields } from "./hire-store.js";
import { migrate } from "./migrate.js";
import { DataKeys } from "./sealing.js";
import { pgliteExecutor, type SqlExecutor } from "./sql.js";

/** Erasing applications, their retention, and invitations (docs/HIRE-V2.md §10 S2, S3, S8, S9, P11; H2d). As `parikshaa_app`. */

const A = orgId("org-a");
const B = orgId("org-b");
const T0 = new Date("2026-10-12T10:00:00Z");
const DAY = 86_400_000;
const later = (days: number) => new Date(T0.getTime() + days * DAY);
// Unsealed, so a search of the whole database would find anything left behind.
const FIELDS: JobFields = {
  title: "Backend engineer", roleId: null, department: "", location: "Pune", workMode: "hybrid", employment: "full_time", expMin: 0, expMax: null, ctcMinLpa: null, ctcMaxLpa: null, showCtc: false,
  openings: 1, skillsMust: [], skillsNice: [], description: "", questions: [], noteToCandidates: "", rejectionLine: "", contactEmail: null, applyBy: null, autoScreen: false, screenThreshold: 60,
  screenDailyMax: 200, maxApplicants: null, reapplyAfterDays: 90, reviewSlaDays: 2, listed: true, managers: [],
};

let db: PGlite;
let sql: SqlExecutor;
let blobs: MemoryBlobs;
let jobs: HireStore;
let applications: HireApplicationStore;
let pipeline: HirePipelineStore;
let privacy: HirePrivacyStore;
let accounts: CandidateStore;
let ids = 0;

async function openJob(org: OrgId = A, id = "job-1", over: Partial<JobFields> = {}) {
  await jobs.createJob(org, { id, fields: { ...FIELDS, ...over }, rounds: [{ kind: "screen", title: "Screening", config: {} }, { kind: "offer", title: "Offer", config: {} }], createdBy: null, now: T0 });
  await jobs.setStatus(org, id, { status: "open", now: T0, publicCode: `CODE-${id}` });
}

const application = (id: string, candidate = "c1", over: Partial<NewApplication> = {}): NewApplication => ({
  id, jobId: "job-1", candidateId: candidate, ref: `A${candidate.toUpperCase()}`,
  snapshot: {
    name: "Zubeida Quraishi", email: "zubeida@example.com", phone: "+919811122233", profile: { headline: "Kafka plumber" }, answers: { q1: "Lucknow mornings" },
    resume: { text: "Shipped the mithai ledger", file: new Uint8Array([37, 80, 68, 70, 45, 90]), name: "zubeida-cv.pdf", type: "pdf" },
  },
  hashes: { email: `e-${candidate}`, emailCanonical: `ec-${candidate}`, phone: `p-${candidate}`, resume: `r-${candidate}` },
  source: "referral", sourceTag: null, referrer: "Bilal from accounts", consent: { version: "hire-1", noticeHash: "n1" }, aiOptOut: false, deviceReady: true, knockedOut: [], now: T0, outbox: [], ...over,
});

const person = (n: string, over: Partial<InvitedPerson> = {}): InvitedPerson => ({
  id: `inv-${n}`, ref: `R${n}`, name: `Person ${n}`, email: `${n}@example.com`, phone: null, hashes: { email: `e-${n}`, emailCanonical: `ec-${n}`, phone: null }, claimHash: `claim-${n}`,
  outbox: [{ kind: "hire", subject: { applicationId: `inv-${n}` }, purpose: "mail_invited" }], ...over,
});

/** Every text in every table, as one string. */
async function everything(): Promise<string> {
  await db.exec("RESET ROLE");
  const tables = await sql.query<{ t: string }>(`SELECT table_name AS t FROM information_schema.tables WHERE table_schema = 'public' AND table_type = 'BASE TABLE'`);
  const all: string[] = [];
  for (const { t } of tables) all.push(JSON.stringify(await sql.query(`SELECT to_jsonb(x) AS row FROM "${t}" x`)));
  await db.exec("SET ROLE parikshaa_app");
  return all.join("\n");
}

const asOwner = async (statement: string, params: unknown[] = []) => {
  await db.exec("RESET ROLE");
  const rows = await sql.query(statement, params);
  await db.exec("SET ROLE parikshaa_app");
  return rows as Record<string, unknown>[];
};
const row = async (id: string) => (await asOwner(`SELECT * FROM hire_applications WHERE id = $1`, [id]))[0]!;

beforeEach(async () => {
  db = new PGlite();
  sql = pgliteExecutor(db);
  await migrate(sql);
  await sql.query(`INSERT INTO organisations (id, name) VALUES ($1, 'A'), ($2, 'B')`, [A, B]);
  await sql.query(`INSERT INTO candidate_accounts (id, email) VALUES ('c1', 'c1@example.com'), ('c2', 'c2@example.com')`);
  await db.exec(`SET ROLE parikshaa_app`);
  ids = 0;
  blobs = new MemoryBlobs();
  const newId = () => `x-${++ids}`;
  jobs = new HireStore(sql, { newId });
  applications = new HireApplicationStore(sql, undefined, { newId, blobs });
  pipeline = new HirePipelineStore(sql, undefined, { newId, blobs });
  privacy = new HirePrivacyStore(sql, undefined, { newId, blobs });
  accounts = new CandidateStore(sql, undefined, { newId });
});

afterEach(async () => {
  await db.close();
});

describe("erasing an application", () => {
  it("leaves nothing of the person anywhere in the database or the file storage", async () => {
    await openJob();
    await applications.apply(A, application("app-1"), { maxApplicants: null, reapplyAfterDays: 90 });
    await accounts.link("c1", A, "app-1", T0);
    await pipeline.note(A, "app-1", "Zubeida spoke of Aligarh", "u1", T0);
    await pipeline.message(A, "app-1", "Dear Zubeida, come on Friday", "u1", T0);
    await asOwner(`INSERT INTO hire_screenings (org_id, application_id, status, score, recommendation, reason, result) VALUES ($1, 'app-1', 'done', 70, 'advance', 'mithai', '{"q":"mithai ledger"}')`, [A]);
    await asOwner(`INSERT INTO hire_integrity (org_id, application_id, level, reasons, note) VALUES ($1, 'app-1', 'review', '[{"code":"paste","severity":"warn","detail":"Zubeida pasted"}]', 'asked Zubeida')`, [A]);
    await asOwner(`INSERT INTO hire_offers (org_id, id, application_id, candidate_id, ctc_lpa, expires_on, note, created_by) VALUES ($1, 'o1', 'app-1', 'c1', 12, '2026-12-01', 'For Zubeida', 'u1')`, [A]);
    const words = ["Zubeida", "zubeida", "9811122233", "Kafka plumber", "Lucknow", "mithai", "Bilal", "Aligarh"];
    const before = await everything();
    for (const w of words) expect(before, w).toContain(w);
    expect([...blobs.objects.keys()]).toHaveLength(1);

    expect(await privacy.erase(A, "app-1", "retention", later(1))).toBe(true);

    const after = await everything();
    for (const w of words) expect(after, w).not.toContain(w);
    expect([...blobs.objects.keys()]).toHaveLength(0);
    expect(await row("app-1")).toMatchObject({ status: "withdrawn", erased_reason: "retention", candidate_id: null, email_hash: "erased:app-1" });
    expect(await accounts.links("c1")).toEqual([]);
    // Which sign it was is still counted; the offer that stood is withdrawn.
    expect((await asOwner(`SELECT reasons FROM hire_integrity`))[0]!["reasons"]).toEqual([{ code: "paste", severity: "warn" }]);
    expect((await asOwner(`SELECT status FROM hire_offers`))[0]!["status"]).toBe("withdrawn");
    expect((await asOwner(`SELECT count(*)::int AS n FROM hire_events WHERE candidate_id IS NOT NULL OR detail <> '{}'`))[0]!["n"]).toBe(0);
    expect((await pipeline.pipeline(A, "job-1", {}, later(1))).total).toBe(0);
    // Once only, and the person may apply again.
    expect(await privacy.erase(A, "app-1", "retention", later(2))).toBe(false);
    expect((await applications.apply(A, application("app-2"), { maxApplicants: null, reapplyAfterDays: 90 })).outcome).toBe("created");
  });

  it("keeps someone the company hired by name, without their contact details", async () => {
    await openJob();
    await applications.apply(A, application("app-1"), { maxApplicants: null, reapplyAfterDays: 90 });
    await asOwner(`UPDATE hire_applications SET status = 'hired' WHERE id = 'app-1'`);
    expect(await privacy.erase(A, "app-1", "account_deleted", later(1))).toBe(true);
    const kept = await pipeline.application(A, "app-1");
    expect(kept).toMatchObject({ name: "Zubeida Quraishi", status: "hired", erased: true, email: "", phone: null, resume: null, answers: {} });
    expect((await pipeline.pipeline(A, "job-1", {}, later(1))).rows.map((r) => r.name)).toEqual(["Zubeida Quraishi"]);
    const all = await everything();
    for (const w of ["9811122233", "zubeida@", "mithai", "Bilal"]) expect(all).not.toContain(w);
  });

  it("is only ever the organisation's own", async () => {
    await openJob();
    await applications.apply(A, application("app-1"), { maxApplicants: null, reapplyAfterDays: 90 });
    expect(await privacy.erase(B, "app-1", "operator", later(1))).toBe(false);
    expect((await row("app-1"))["erased_at"]).toBeNull();
  });
});

describe("retention", () => {
  const cutoffs = (days: number, keepDays = 60) => ({ now: later(days), keepDays, shortDays: 30 });

  it("counts from the decision, never past what the candidate was told", async () => {
    await openJob();
    await applications.apply(A, application("told-60", "c1", { keepDays: 60 }), { maxApplicants: null, reapplyAfterDays: 90 });
    await applications.apply(A, application("told-180", "c2", { keepDays: 180 }), { maxApplicants: null, reapplyAfterDays: 90 });
    await pipeline.reject(A, "job-1", ["told-60", "told-180"], "skills", "u1", T0, { mail: false });
    expect(await privacy.due(A, cutoffs(59), 10)).toEqual([]);
    // The company went from 60 days to 365: the first was told 60.
    expect(await privacy.due(A, cutoffs(61, 365), 10)).toEqual(["told-60"]);
    expect(await privacy.due(A, cutoffs(181, 365), 10)).toEqual(["told-180", "told-60"].sort());
    // And from 180 to 60: shorter holds for everyone.
    expect(await privacy.due(A, cutoffs(61, 60), 10)).toEqual(["told-180", "told-60"].sort());
    expect(await privacy.due(B, cutoffs(400), 10)).toEqual([]);
  });

  it("gives the withdrawn thirty days, ends what a closed job still holds, and never takes the hired", async () => {
    await openJob();
    await applications.apply(A, application("w", "c1"), { maxApplicants: null, reapplyAfterDays: 90 });
    await applications.apply(A, application("open", "c2"), { maxApplicants: null, reapplyAfterDays: 90 });
    await applications.withdraw(A, "c1", "w", T0, []);
    expect(await privacy.due(A, cutoffs(29), 10)).toEqual([]);
    expect(await privacy.due(A, cutoffs(31), 10)).toEqual(["w"]);
    expect(await privacy.due(A, cutoffs(500), 10)).toEqual(["w"]);
    await jobs.setStatus(A, "job-1", { status: "closed", now: T0 });
    expect(await privacy.due(A, cutoffs(61), 10)).toEqual(["open", "w"]);
    await asOwner(`UPDATE hire_applications SET status = 'hired' WHERE id = 'open'`);
    expect(await privacy.due(A, cutoffs(500), 10)).toEqual(["w"]);
  });

  it("closes a job ninety days past its last day to apply, and keeps the period the company sets", async () => {
    await openJob(A, "job-1", { applyBy: "2026-10-20" });
    await openJob(A, "job-2");
    expect(await privacy.closeStale(A, new Date("2027-01-18T10:00:00Z"), 90)).toBe(0);
    expect(await privacy.closeStale(A, new Date("2027-01-19T10:00:00Z"), 90)).toBe(1);
    expect((await jobs.job(A, "job-1"))!.status).toBe("closed");
    expect((await jobs.job(A, "job-2"))!.status).toBe("open");
    expect(await privacy.keepDays(A)).toBeNull();
    await privacy.setKeepDays(A, 90);
    expect([await privacy.keepDays(A), await privacy.keepDays(B)]).toEqual([90, null]);
  });
});

describe("inviting", () => {
  it("makes an application nobody holds, found only by the address it was sent to", async () => {
    await openJob();
    await openJob(B, "job-b");
    expect(await privacy.invite(A, "job-1", person("c1"), "import", "u1", T0)).toBe("invited");
    expect(await privacy.invite(A, "job-1", person("c1", { id: "again" }), "import", "u1", T0)).toBe("already_invited");
    expect(await privacy.invite(B, "job-b", person("c1", { id: "inv-b" }), "manual", "u2", later(1))).toBe("invited");
    expect((await privacy.waiting("c1", "claim-c1")).map((w) => [w.orgId, w.applicationId, w.jobTitle])).toEqual([["org-b", "inv-b", "Backend engineer"], ["org-a", "inv-c1", "Backend engineer"]]);
    expect(await privacy.waiting("c2", "claim-c2")).toEqual([]);
    expect(await applications.taken(A, "job-1")).toBe(0);
    expect(await privacy.held(A, "job-1")).toBe(1);
    expect((await asOwner(`SELECT purpose, subject FROM outbox WHERE org_id = 'org-a'`))).toEqual([{ purpose: "mail_invited", subject: { applicationId: "inv-c1" } }]);
  });

  it("becomes the person's application when they apply, whatever the job's limit", async () => {
    await openJob();
    await privacy.invite(A, "job-1", person("c1"), "import", "u1", T0);
    const rules = { maxApplicants: 0, reapplyAfterDays: 90 };
    expect(await applications.apply(A, application("other"), rules)).toEqual({ outcome: "duplicate", id: "inv-c1", candidateId: null });
    expect(await applications.apply(A, application("inv-c1", "c1", { claims: true, now: later(3) }), rules)).toEqual({ outcome: "created", id: "inv-c1", status: "active" });
    expect(await row("inv-c1")).toMatchObject({ status: "active", candidate_id: "c1", claim_hash: null, source: "import", name: "Zubeida Quraishi" });
    expect((await pipeline.application(A, "inv-c1"))!.events.map((e) => e.kind)).toEqual(["invited", "claimed"]);
    expect(await privacy.waiting("c1", "claim-c1")).toEqual([]);
    // An id that is someone's application already is never written over.
    expect((await applications.apply(A, application("inv-c1", "c2", { claims: true, now: later(4) }), { maxApplicants: null, reapplyAfterDays: 90 }).catch(() => ({ outcome: "failed" }))).outcome).not.toBe("created");
    expect((await row("inv-c1"))["candidate_id"]).toBe("c1");
  });

  it("lapses after two weeks, and can be sent again", async () => {
    await openJob();
    await privacy.invite(A, "job-1", person("c1"), "manual", "u1", T0);
    expect(await privacy.lapse(A, invitedBefore(later(INVITATION_DAYS)), later(INVITATION_DAYS))).toBe(0);
    expect(await privacy.lapse(A, invitedBefore(later(15)), later(15))).toBe(1);
    expect(await row("inv-c1")).toMatchObject({ status: "not_claimed", claim_hash: null });
    expect(await privacy.waiting("c1", "claim-c1")).toEqual([]);
    expect(await privacy.due(A, { now: later(46), keepDays: 180, shortDays: 30 }, 10)).toEqual(["inv-c1"]);
    expect(await privacy.invite(A, "job-1", person("c1", { id: "new", name: "Person One" }), "manual", "u1", later(20))).toBe("invited");
    expect(await row("inv-c1")).toMatchObject({ status: "invited", name: "Person One", decided_at: null });
  });
});
