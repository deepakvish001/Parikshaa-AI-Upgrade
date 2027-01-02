import type { PGlite } from "@electric-sql/pglite";
import type { FastifyInstance } from "fastify";
import { strToU8, zipSync } from "fflate";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import type { OrgId } from "@parikshaa/core";
import { pgliteExecutor, type SqlExecutor } from "@parikshaa/store";
import type { EmailMessage } from "./delivery.js";
import { fakeModel } from "./fake-model.js";
import { addOrganisation, addStaff, bearer, freshDatabase, signIn, wire } from "./testing/harness.js";

/**
 * One person in Learn and Jobs (docs/HIRE-V2.md §10 M1; tracker row 192; docs/hire/lanes/L5.md). Written as what must never
 * happen, before the code: Jobs holds a resume, a phone number and offers, and Learn is where anyone may make an account in
 * any address's name.
 */

const T0 = Date.parse("2026-12-20T06:00:00Z");
const DAY = 86_400_000;
const PASSWORD = "a long enough password";
const LEARN = "/practice/learn";

let db: PGlite;
let sql: SqlExecutor;
let app: FastifyInstance;
let wiring: Awaited<ReturnType<typeof wire>>;
let sent: EmailMessage[];
let clock: number;
let learnOrg: OrgId;
let company: string;
let jobCode: string;
let jobId: string;
const staff: Record<string, string> = {};

type Method = "GET" | "POST" | "PUT" | "DELETE";
const call = (token: string | null, method: Method, url: string, payload?: object) => app.inject({ method, url, ...(token === null ? {} : { headers: bearer(token) }), ...(payload === undefined ? {} : { payload }) });
async function ok(token: string | null, method: Method, url: string, payload?: object) {
  const res = await call(token, method, url, payload);
  expect(res.statusCode, `${method} ${url} ${res.payload}`).toBeLessThan(300);
  return res.payload === "" ? null : res.json();
}
const asOwner = async (statement: string, params: unknown[] = []) => {
  await db.exec("RESET ROLE");
  const rows = await sql.query<Record<string, unknown>>(statement, params);
  await db.exec("SET ROLE parikshaa_app");
  return rows;
};

const codeFor = (email: string) => /^(\d{6}) is/.exec(sent.filter((m) => m.to === email && /^\d{6} is/.test(m.subject)).at(-1)!.subject)![1]!;
/** A candidate, by the code mailed to them. */
async function jobs(email: string, keep = true): Promise<string> {
  await ok(null, "POST", "/candidate/code", { email });
  return (await ok(null, "POST", "/candidate/verify", { email, code: codeFor(email), keep })).token as string;
}
/** A Learn account by a password, as anyone can make in any address's name. */
async function signUp(email: string, site = LEARN): Promise<string> {
  return (await ok(null, "POST", `${site}/signup`, { name: "Asha Kumari", email, password: PASSWORD })).token as string;
}
const passwordIn = async (email: string) => call(null, "POST", `${LEARN}/signin`, { email, password: PASSWORD });
/** The link in the confirmation mail, opened. */
const confirm = (email: string) => asOwner(`UPDATE learners SET email_verified_at = now() WHERE lower(email) = lower($1)`, [email]);
/** A Learn account signed in to with Google, which says whose address it is. */
async function google(email: string, orgId = learnOrg): Promise<{ readonly token: string; readonly id: string }> {
  const { practice } = wiring.learnLanes.base;
  const site = (await practice.siteFor(orgId))!;
  const session = await wiring.practiceIdentity.signInProven(site, { email, name: "Asha Kumari" }, { method: "google", userAgent: "Chrome", address: "10.0.0.1" });
  return { token: session.token, id: session.learner.id };
}
async function apply(token: string, over: object = {}): Promise<string> {
  await ok(token, "PUT", "/candidate/profile", { name: "Asha Kumari", phone: "9876543210", details: {} });
  const docx = zipSync({
    "[Content_Types].xml": strToU8('<Types><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/></Types>'),
    "word/document.xml": strToU8("<w:document><w:body><w:p><w:r><w:t>Go and SQL</w:t></w:r></w:p></w:body></w:document>"),
  });
  await ok(token, "PUT", "/candidate/resume", { name: "cv.docx", file: Buffer.from(docx).toString("base64") });
  const page = await ok(null, "GET", `/hire/public/jobs/${company}/${jobCode}`);
  return (await ok(token, "POST", "/candidate/applications", { company, code: jobCode, noticeHash: page.notice.hash, adult: true, ...over })).id as string;
}
const record = (id: string, who = "owner") => call(staff[who]!, "GET", `/hire/applications/${id}/learn-record`);
const seen = async (id: string) => (await record(id)).json() as { shared: boolean; record?: Record<string, unknown> };
const share = (token: string, id: string, on: boolean) => call(token, "PUT", `/candidate/applications/${id}/learn-share`, { share: on });

async function serve(learnSite: string | null) {
  wiring = await wire(sql, { client: fakeModel().client, mailer: { send: async (m) => void sent.push(m) }, now: () => clock, learnSite });
  app = wiring.app;
}

beforeEach(async () => {
  clock = T0;
  sent = [];
  db = await freshDatabase();
  sql = pgliteExecutor(db);
  await serve("learn");
  const identity = wiring.identity;
  learnOrg = await addOrganisation(identity, "parikshaa", "Parikshaa");
  const college = await addOrganisation(identity, "college", "A College");
  const acme = await addOrganisation(identity, "acme", "Acme Fintech");
  const beta = await addOrganisation(identity, "beta", "Beta");
  await addStaff(identity, learnOrg, "owner@parikshaa.test", "owner");
  await addStaff(identity, college, "owner@college.test", "owner");
  await addStaff(identity, acme, "owner@acme.test", "owner");
  await addStaff(identity, acme, "viewer@acme.test", "viewer");
  await addStaff(identity, beta, "owner@beta.test", "owner");
  await db.exec("SET ROLE parikshaa_app");
  await ok(await signIn(app, "owner@parikshaa.test"), "PUT", "/practice-admin/site", { slug: "learn", title: "Parikshaa Learn", welcome: "", open: true });
  await ok(await signIn(app, "owner@college.test"), "PUT", "/practice-admin/site", { slug: "college", title: "College practice", welcome: "", open: true });
  staff["owner"] = await signIn(app, "owner@acme.test");
  staff["viewer"] = await signIn(app, "viewer@acme.test");
  staff["beta"] = await signIn(app, "owner@beta.test");
  company = (await identity.getOrganisation(acme))!.publicId;
  const made = await ok(staff["owner"]!, "POST", "/hire/jobs", { title: "Backend engineer", rounds: [{ kind: "offer", title: "Offer", config: {} }] });
  ({ publicCode: jobCode, id: jobId } = await ok(staff["owner"]!, "POST", `/hire/jobs/${made.id}/publish`));
  await asOwner(`INSERT INTO practice_problems (org_id, id, slug, title, question, difficulty, tags, position, published) VALUES ('parikshaa', 'p-1', 'two-sum', 'Two sum', '{"kind": "code"}', 'easy', '{arrays}', 1, true)`);
});
afterEach(async () => {
  await app.close();
  await db.close();
});
const solved = (learnerId: string) => asOwner(`INSERT INTO practice_submissions (org_id, id, learner_id, problem_id, language, answer, status, created_at) VALUES ('parikshaa', $1, $2, 'p-1', 'cpp', '', 'passed', '2026-12-01T10:00:00Z')`, [`s-${learnerId}`, learnerId]);

describe("from Learn into Jobs", () => {
  it("opens for someone who signed in with their address proved, as the same candidate a mailed code signs in", async () => {
    const { token } = await google("asha@example.com");
    const opened = await ok(token, "POST", "/candidate/from-learn", { keep: true });
    expect(opened).toMatchObject({ kept: true, account: { email: "asha@example.com" } });
    expect((await ok(opened.token, "GET", "/candidate/me")).id).toBe((await ok(await jobs("asha@example.com"), "GET", "/candidate/me")).id);
  });

  it("does not open for an address nobody has confirmed: anyone may sign up in another's name", async () => {
    const victim = await jobs("asha@example.com");
    await apply(victim);
    const stranger = await signUp("asha@example.com");
    const no = await call(stranger, "POST", "/candidate/from-learn", { keep: false });
    expect(no.statusCode).toBe(403);
    expect(no.json().error).toBe("email_not_verified");
    // Nor does Jobs show the stranger's account as hers.
    expect(await ok(victim, "GET", "/candidate/learn")).toMatchObject({ state: "unconfirmed", record: null });
  });

  it("asks for a mailed code when all that was shown is a password: someone else may have set it before she confirmed", async () => {
    await signUp("asha@example.com");
    await confirm("asha@example.com");
    const { token } = (await passwordIn("asha@example.com")).json();
    const no = await call(token, "POST", "/candidate/from-learn", { keep: false });
    expect(no.statusCode).toBe(403);
    expect(no.json().error).toBe("code_needed");
    expect(await asOwner(`SELECT id FROM candidate_accounts`)).toEqual([]);
  });

  it("opens only from the Learn site of this platform, never from a college's own", async () => {
    const { token } = await google("asha@example.com", "college" as OrgId);
    expect((await call(token, "POST", "/candidate/from-learn", {})).statusCode).toBe(401);
    for (const wrong of [null, "pl_made-up", staff["owner"]!, await jobs("asha@example.com")]) expect((await call(wrong, "POST", "/candidate/from-learn", {})).statusCode).toBe(401);
  });
});

describe("two different addresses", () => {
  it("are never one person, however alike: a tag, a dot, a different domain, a letter that only looks the same", async () => {
    const lookalike = "\u0430sha@example.com"; // a Cyrillic letter first
    for (const [learnEmail, jobsEmail] of [
      ["asha+jobs@gmail.com", "asha@gmail.com"],
      ["a.sha@gmail.com", "asha@gmail.com"],
      ["asha@googlemail.com", "asha@gmail.com"],
      [lookalike, "asha@example.com"],
    ] as const) {
      const { token } = await google(learnEmail);
      const candidate = await jobs(jobsEmail);
      const through = await ok(token, "POST", "/candidate/from-learn", {});
      expect((await ok(through.token, "GET", "/candidate/me")).id, learnEmail).not.toBe((await ok(candidate, "GET", "/candidate/me")).id);
      expect((await ok(candidate, "GET", "/candidate/learn")).state, learnEmail).toBe("none");
      await asOwner(`UPDATE learners SET erased_at = now(), email = id || '@erased.invalid' WHERE email = $1`, [learnEmail]);
    }
  });

  it("are one when only capitals differ: that is one mailbox, as both sides keep it", async () => {
    const { token } = await google("Asha@Example.com");
    const candidate = await jobs("asha@example.com");
    expect((await ok(candidate, "GET", "/candidate/learn")).state).toBe("same");
    const through = await ok(token, "POST", "/candidate/from-learn", {});
    expect((await ok(through.token, "GET", "/candidate/me")).id).toBe((await ok(candidate, "GET", "/candidate/me")).id);
  });

  it("stop being one the moment an address changes", async () => {
    const learner = await google("asha@example.com");
    const candidate = await jobs("asha@example.com");
    const id = await apply(candidate, { shareLearn: true });
    expect((await seen(id)).shared).toBe(true);
    await asOwner(`UPDATE learners SET email = 'other@example.com' WHERE id = $1`, [learner.id]);
    expect(await seen(id)).toEqual({ shared: false });
    expect((await ok(candidate, "GET", "/candidate/learn")).state).toBe("none");
  });
});

describe("from Jobs into Learn", () => {
  it("opens the Learn account of the address, and makes one where there is none", async () => {
    const candidate = await jobs("asha@example.com");
    const first = await ok(candidate, "POST", "/candidate/learn/session", { name: "Asha Kumari" });
    expect(first).toMatchObject({ created: true, site: "learn", learner: { name: "Asha Kumari", email: "asha@example.com", emailVerified: true } });
    expect((await ok(first.token, "GET", `${LEARN}/me`)).email).toBe("asha@example.com");
    expect(await ok(candidate, "POST", "/candidate/learn/session", {})).toMatchObject({ created: false, learner: { id: first.learner.id } });
  });

  it("takes an account a stranger opened in her name from them: their password and their sessions end", async () => {
    const stranger = await signUp("asha@example.com");
    const candidate = await jobs("asha@example.com");
    const mine = await ok(candidate, "POST", "/candidate/learn/session", {});
    expect((await call(stranger, "GET", `${LEARN}/me`)).statusCode).toBe(401);
    expect((await passwordIn("asha@example.com")).statusCode).toBe(401);
    expect((await call(mine.token, "GET", `${LEARN}/me`)).statusCode).toBe(200);
  });

  it("keeps the two tokens apart: neither opens the other's pages", async () => {
    const candidate = await jobs("asha@example.com");
    const { token } = await ok(candidate, "POST", "/candidate/learn/session", { name: "Asha" });
    expect((await call(candidate, "GET", `${LEARN}/me`)).statusCode).toBe(401);
    expect((await call(token, "GET", "/candidate/me")).statusCode).toBe(401);
  });
});

describe("signing out", () => {
  it("of the side that was signed in to ends what was opened from it, however that session ended", async () => {
    const learner = await google("asha@example.com");
    const inJobs = await ok(learner.token, "POST", "/candidate/from-learn", { keep: true });
    await ok(learner.token, "POST", `${LEARN}/signout`);
    expect((await call(inJobs.token, "GET", "/candidate/me")).statusCode).toBe(401);

    const candidate = await jobs("asha@example.com");
    const inLearn = await ok(candidate, "POST", "/candidate/learn/session", {});
    await ok(candidate, "POST", "/candidate/signout-everywhere");
    expect((await call(inLearn.token, "GET", `${LEARN}/me`)).statusCode).toBe(401);
  });

  it("of Jobs ends the Learn it was opened from too, so the next person at the device cannot go on with either", async () => {
    for (const way of ["/candidate/signout", "/candidate/signout-everywhere"]) {
      const learner = await google("asha@example.com");
      const other = await google("asha@example.com");
      const inJobs = await ok(learner.token, "POST", "/candidate/from-learn", { keep: false });
      await ok(inJobs.token, "POST", way);
      expect((await call(learner.token, "GET", `${LEARN}/me`)).statusCode, way).toBe(401);
      expect((await call(learner.token, "POST", "/candidate/from-learn", { keep: false })).statusCode, way).toBe(401);
      // Learn on another device of theirs goes on.
      expect((await call(other.token, "GET", `${LEARN}/me`)).statusCode, way).toBe(200);
    }
  });

  it("stays signed out after the old session's row is swept away", async () => {
    const candidate = await jobs("asha@example.com");
    const inLearn = await ok(candidate, "POST", "/candidate/learn/session", { name: "Asha" });
    await ok(candidate, "POST", "/candidate/signout");
    clock += 8 * DAY;
    await wiring.candidates.sweep();
    expect(await asOwner(`SELECT 1 FROM candidate_sessions`)).toEqual([]);
    expect((await call(inLearn.token, "GET", `${LEARN}/me`)).statusCode).toBe(401);
  });

  it("does not let one stolen session breed another: what was opened from a side cannot open that side again", async () => {
    const candidate = await jobs("asha@example.com");
    const inLearn = await ok(candidate, "POST", "/candidate/learn/session", { name: "Asha" });
    const back = await ok(inLearn.token, "POST", "/candidate/from-learn", { keep: true });
    await ok(candidate, "POST", "/candidate/signout");
    for (const [token, url] of [[inLearn.token, `${LEARN}/me`], [back.token, "/candidate/me"]] as const) expect((await call(token, "GET", url)).statusCode, url).toBe(401);
  });

  it("lasts no longer than what it was opened from, on a shared computer", async () => {
    const candidate = await jobs("asha@example.com", false);
    const inLearn = await ok(candidate, "POST", "/candidate/learn/session", { name: "Asha" });
    expect(Date.parse(inLearn.expiresAt)).toBeLessThanOrEqual(T0 + 12 * 3_600_000);
  });

  it("does not open Jobs again from the Learn left behind there, once the tab of Jobs is closed", async () => {
    const inLearn = await ok(await jobs("asha@example.com", false), "POST", "/candidate/learn/session", { name: "Asha" });
    const back = await call(inLearn.token, "POST", "/candidate/from-learn", {});
    expect([back.statusCode, back.json().error]).toEqual([403, "code_needed"]);
  });
});

describe("what a company sees of the Learn record", () => {
  it("is nothing until the candidate shares it, what they were shown while they do, and nothing the moment they stop", async () => {
    const learner = await google("asha@example.com");
    await solved(learner.id);
    const candidate = await jobs("asha@example.com");
    const id = await apply(candidate);
    expect(await seen(id)).toEqual({ shared: false });
    const { record: mine } = await ok(candidate, "GET", "/candidate/learn");
    expect(mine).toMatchObject({ solved: { total: 1, easy: 1 }, contests: null });
    expect((await share(candidate, id, true)).statusCode).toBe(200);
    expect(await seen(id)).toEqual({ shared: true, record: mine });
    expect((await ok(candidate, "GET", "/candidate/learn")).sharedWith).toEqual([id]);
    expect((await share(candidate, id, false)).statusCode).toBe(200);
    expect(await seen(id)).toEqual({ shared: false });
    // Nothing of it was copied into what the company keeps.
    const kept = JSON.stringify(await asOwner(`SELECT a.*, (SELECT json_agg(e) FROM hire_events e WHERE e.application_id = a.id) AS events FROM hire_applications a WHERE a.id = $1`, [id]));
    expect(kept).not.toContain(learner.id);
  });

  it("names no Learn account: no id, username or address", async () => {
    const learner = await google("asha@example.com");
    const id = await apply(await jobs("asha@example.com"), { shareLearn: true });
    const payload = (await record(id)).payload;
    for (const secret of [learner.id, "asha@example.com", "username", "learnerId"]) expect(payload).not.toContain(secret);
  });

  it("is for those who decide on that application, in that company", async () => {
    await google("asha@example.com");
    const id = await apply(await jobs("asha@example.com"), { shareLearn: true });
    expect((await record(id, "viewer")).statusCode).toBe(403);
    expect((await record(id, "beta")).statusCode).toBe(404);
    expect((await call(null, "GET", `/hire/applications/${id}/learn-record`)).statusCode).toBe(401);
  });

  it("can be shared only by the candidate whose application it is, and only when the account is theirs", async () => {
    await google("asha@example.com");
    const asha = await jobs("asha@example.com");
    const id = await apply(asha);
    const ravi = await jobs("ravi@example.com");
    expect((await share(ravi, id, true)).statusCode).toBe(404);
    // Ravi has no Learn account, and then one nobody has confirmed.
    const his = await apply(ravi);
    expect((await share(ravi, his, true)).json()).toMatchObject({ error: "conflict", problems: ["no_learn_record"] });
    await signUp("ravi@example.com");
    expect((await share(ravi, his, true)).statusCode).toBe(409);
    expect(await seen(his)).toEqual({ shared: false });
  });

  it("ends with the application, and stopping everywhere ends all of it", async () => {
    await google("asha@example.com");
    const candidate = await jobs("asha@example.com");
    const id = await apply(candidate, { shareLearn: true });
    expect((await seen(id)).shared).toBe(true);
    expect(await ok(candidate, "POST", "/candidate/learn/stop-sharing")).toEqual({ stopped: 1 });
    expect(await seen(id)).toEqual({ shared: false });
    await share(candidate, id, true);
    await ok(candidate, "POST", `/candidate/applications/${id}/withdraw`);
    expect(await seen(id)).toEqual({ shared: false });
    expect((await share(candidate, id, true)).statusCode).toBe(409);
  });
});

describe("deleting one side", () => {
  it("of Learn: Jobs stays, sharing ends, and a new Learn account in the same address is not shared by an old yes", async () => {
    const learner = await google("asha@example.com");
    const candidate = await jobs("asha@example.com");
    const id = await apply(candidate, { shareLearn: true });
    const said = await ok(learner.token, "GET", `${LEARN}/me/jobs`);
    expect(said).toMatchObject({ jobs: true });
    expect(said.ifDeleted.en).toContain("Your Jobs account stays");
    expect(said.ifDeleted.hi).toMatch(/[\u0900-\u097f]/);
    await ok(learner.token, "DELETE", `${LEARN}/me`);
    expect(await seen(id)).toEqual({ shared: false });
    expect(await ok(candidate, "GET", "/candidate/learn")).toMatchObject({ state: "none", sharedWith: [] });
    const again = await google("asha@example.com");
    await solved(again.id);
    expect(await seen(id)).toEqual({ shared: false });
  });

  it("of Jobs: Learn stays, what was shared is gone, and both are said before and after", async () => {
    const learner = await google("asha@example.com");
    const candidate = await jobs("asha@example.com");
    await apply(candidate, { shareLearn: true });
    const said = await ok(candidate, "GET", "/candidate/learn");
    expect(said.ifDeleted.en).toContain("Your Learn account stays");
    await ok(candidate, "POST", "/candidate/step-up");
    await ok(candidate, "DELETE", "/candidate/me", { code: codeFor("asha@example.com") });
    expect((await call(learner.token, "GET", `${LEARN}/me`)).statusCode).toBe(200);
    expect(sent.at(-1)!.text).toContain("Your Learn account stays");
    expect(await asOwner(`SELECT * FROM candidate_learn_shares`)).toEqual([]);
    // Someone with no Learn account is not told of one.
    const ravi = await jobs("ravi@example.com");
    expect((await ok(ravi, "GET", "/candidate/learn")).ifDeleted).toBeNull();
  });

  it("says nothing of Jobs to a Learn account whose address nobody confirmed", async () => {
    await jobs("asha@example.com");
    const stranger = await signUp("asha@example.com");
    expect(await ok(stranger, "GET", `${LEARN}/me/jobs`)).toEqual({ jobs: false, ifDeleted: null });
  });
});

describe("a server with no Learn site named for Jobs", () => {
  it("joins nothing, and says so", async () => {
    await app.close();
    await serve(null);
    const { token } = await google("asha@example.com");
    expect((await call(token, "POST", "/candidate/from-learn", {})).statusCode).toBe(404);
    const candidate = await jobs("asha@example.com");
    expect(await ok(candidate, "GET", "/candidate/learn")).toEqual({ site: null, state: "none", record: null, sharedWith: [], ifDeleted: null });
    expect((await call(candidate, "POST", "/candidate/learn/session", { name: "Asha" })).statusCode).toBe(404);
    void jobId;
  });
});
