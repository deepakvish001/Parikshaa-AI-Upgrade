import { readFileSync } from "node:fs";
import type { PGlite } from "@electric-sql/pglite";
import type { FastifyInstance } from "fastify";
import { strToU8, zipSync } from "fflate";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { MemoryBlobs, pgliteExecutor, type SqlExecutor } from "@parikshaa/store";
import type { EmailMessage } from "./delivery.js";
import { fakeModel } from "./fake-model.js";
import { FakeLiveVideo } from "./live-video-provider.js";
import { addOrganisation, addStaff, bearer, freshDatabase, signIn, wire } from "./testing/harness.js";

/**
 * Every one of Hire's routes, asked by everyone who has no business with it (docs/HIRE-V2.md §10 S1, S7). The routes are
 * read from docs/openapi.json, so a new one is asked too: nobody has to remember to add it here.
 */

const T0 = Date.parse("2026-12-01T06:00:00Z");
const MINUTE = 60_000;
const AT = T0 + 24 * 60 * MINUTE;
const NAME = "Ashalata Devarakonda";
const EMAIL = "ashalata@example.com";
const PHONE = "9876501234";
const RESUME = "kohinoorledger";
const ANSWER = "narrowgaugerailway";
const SECRETS = [NAME, EMAIL, PHONE, RESUME, ANSWER];

type Method = "GET" | "POST" | "PUT" | "DELETE";
interface Schema {
  readonly $ref?: string;
  readonly type?: string | readonly string[];
  readonly enum?: readonly unknown[];
  readonly const?: unknown;
  readonly anyOf?: readonly Schema[];
  readonly oneOf?: readonly Schema[];
  readonly properties?: Readonly<Record<string, Schema>>;
  readonly required?: readonly string[];
  readonly items?: Schema;
  readonly minItems?: number;
  readonly minLength?: number;
  readonly minimum?: number;
  readonly exclusiveMinimum?: number;
  readonly pattern?: string;
  readonly format?: string;
}
interface Operation {
  readonly security?: readonly Record<string, unknown>[];
  readonly requestBody?: { readonly content: Record<string, { readonly schema: Schema }> };
}
const doc = JSON.parse(readFileSync(new URL("../../../docs/openapi.json", import.meta.url), "utf8")) as { paths: Record<string, Record<string, Operation>> };
const deref = (s: Schema): Schema => (s.$ref === undefined ? s : deref(s.$ref.slice(2).split("/").reduce((at: unknown, key) => (at as Record<string, unknown>)[key], doc) as Schema));
const routesFor = (scheme: string, path: RegExp) =>
  Object.entries(doc.paths).flatMap(([url, methods]) =>
    path.test(url) ? Object.entries(methods).flatMap(([method, op]) => ((op.security ?? []).some((s) => scheme in s) ? [{ method: method.toUpperCase() as Method, url, op }] : [])) : [],
  );

let db: PGlite;
let sql: SqlExecutor;
let app: FastifyInstance;
let wiring: Awaited<ReturnType<typeof wire>>;
const sent: EmailMessage[] = [];
let clock = T0;
let company: string;
const tokens: Record<string, string> = {};
const ids: Record<string, string> = {};

const call = (token: string | null, method: Method, url: string, payload?: unknown) =>
  app.inject({ method, url, ...(token === null ? {} : { headers: bearer(token) }), ...(payload === undefined ? {} : { payload: payload as object }) });
const ok = async (token: string | null, method: Method, url: string, payload?: unknown) => {
  const r = await call(token, method, url, payload);
  expect(r.statusCode, `${method} ${url}: ${r.payload.slice(0, 300)}`).toBeLessThan(300);
  return r.json();
};
const asOwner = async <T extends object = Record<string, unknown>>(statement: string, params: unknown[] = []) => {
  await db.exec("RESET ROLE");
  const rows = await sql.query<T>(statement, params);
  await db.exec("SET ROLE parikshaa_app");
  return rows;
};

async function candidate(email: string, name: string, phone: string, words: string): Promise<string> {
  await call(null, "POST", "/candidate/code", { email });
  const code = /^(\d{6}) is/.exec(sent.filter((m) => m.to === email && /^\d{6} is/.test(m.subject)).at(-1)!.subject)![1]!;
  const token = (await ok(null, "POST", "/candidate/verify", { email, code, keep: true })).token as string;
  await ok(token, "PUT", "/candidate/profile", { name, phone, details: {} });
  const docx = zipSync({
    "[Content_Types].xml": strToU8('<Types><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/></Types>'),
    "word/document.xml": strToU8(`<w:document><w:body><w:p><w:r><w:t>${words}</w:t></w:r></w:p></w:body></w:document>`),
  });
  await ok(token, "PUT", "/candidate/resume", { name: "cv.docx", file: Buffer.from(docx).toString("base64") });
  return token;
}
async function job(owner: string, title: string, managers: readonly string[], round: object): Promise<{ id: string; code: string }> {
  const made = await ok(owner, "POST", "/hire/jobs", {
    title,
    description: "Own the payments service.",
    skillsMust: ["Go"],
    managers,
    questions: [{ id: "built", text: "What have you built?", kind: "text", required: true }],
    rounds: [
      round,
      { kind: "offer", title: "Offer", config: {} },
    ],
  });
  return { id: made.id, code: (await ok(owner, "POST", `/hire/jobs/${made.id}/publish`)).publicCode };
}
async function apply(token: string, of: string, code: string): Promise<string> {
  const page = await ok(null, "GET", `/hire/public/jobs/${of}/${code}`);
  return (await ok(token, "POST", "/candidate/applications", { company: of, code, noticeHash: page.notice.hash, adult: true, answers: { built: ANSWER } })).id;
}

/** What a stranger might send: the least the route takes, with the ids of someone else's things in it. */
function body(schema: Schema | undefined, name = "", application = ids["application"]): unknown {
  if (schema === undefined) return undefined;
  const s = deref(schema);
  const either = s.anyOf ?? s.oneOf;
  if (either !== undefined) return body(either[0], name, application);
  if (s.const !== undefined) return s.const;
  if (s.enum !== undefined) return s.enum[0];
  const type = [s.type].flat()[0];
  if (type === "object" || s.properties !== undefined) return Object.fromEntries((s.required ?? []).map((k) => [k, body(s.properties?.[k], k, application)]));
  if (type === "array") return name === "ids" ? [application] : Array.from({ length: s.minItems ?? 0 }, () => body(s.items, name, application));
  if (name === "days") return 14;
  if (type === "integer" || type === "number") return Math.max(s.minimum ?? 0, (s.exclusiveMinimum ?? -1) + 1, 1);
  if (type === "boolean") return true;
  if (type === "null") return null;
  if (/At$/.test(name) || s.format === "date-time") return new Date(AT + 3 * 60 * MINUTE).toISOString();
  if (/On$|Date$/.test(name) || s.format === "date") return "2027-01-05";
  if (name === "code") return "123456";
  if (name === "email") return EMAIL;
  // The company's own address, not the applicant's.
  if (name === "replyTo") return "jobs@beta.test";
  if (name === "applicationId") return application;
  return "x".repeat(Math.max(s.minLength ?? 1, 3));
}
const fill = (url: string, over: Record<string, string> = {}) =>
  url.replace(/\{(\w+)\}/g, (_, key: string) => {
    const id = over[key] ?? { jobId: ids["job"], applicationId: ids["application"], interviewId: ids["interview"], recordingId: ids["recording"], publicId: company, draftId: ids["job"], photoId: ids["job"], attemptId: ids["job"], userId: ids["reviewer"], questionId: "built", n: "1" }[key];
    if (id === undefined) throw new Error(`No id for {${key}} in ${url}: give this test one`);
    return id;
  });

/** Every row of every table, but for what being asked leaves by itself: sessions used, when someone was last here, and the audit. */
async function everything(): Promise<string> {
  const tables = await asOwner<{ t: string }>(`SELECT table_name AS t FROM information_schema.tables WHERE table_schema = 'public' AND table_type = 'BASE TABLE' ORDER BY 1`);
  const out: string[] = [];
  for (const { t } of tables) {
    if (/session|audit|rate|staff_users|api_keys/.test(t)) continue;
    const [row] = await asOwner<{ n: string }>(`SELECT count(*) || ':' || coalesce(md5(string_agg(j, '|' ORDER BY j)), '') AS n FROM (SELECT (to_jsonb(x) - 'last_seen_at')::text AS j FROM "${t}" x) y`);
    out.push(`${t} ${row!.n}`);
  }
  return out.join("\n");
}

beforeAll(async () => {
  db = await freshDatabase();
  sql = pgliteExecutor(db);
  wiring = await wire(sql, { client: fakeModel().client, mailer: { send: async (m) => void sent.push(m) }, now: () => clock, liveVideo: new FakeLiveVideo(), blobs: new MemoryBlobs() });
  app = wiring.app;
  const acme = await addOrganisation(wiring.identity, "acme", "Acme Fintech");
  const beta = await addOrganisation(wiring.identity, "beta", "Beta");
  await addStaff(wiring.identity, acme, "owner@acme.test", "owner");
  for (const [who, role] of [["reviewer", "reviewer"], ["viewer", "viewer"], ["manager", "hiring_manager"], ["other", "hiring_manager"], ["invigilator", "invigilator"]] as const) ids[who] = await addStaff(wiring.identity, acme, `${who}@acme.test`, role);
  await addStaff(wiring.identity, beta, "owner@beta.test", "owner");
  await db.exec("SET ROLE parikshaa_app");
  for (const who of ["owner", "reviewer", "viewer", "manager", "other", "invigilator"]) tokens[who] = await signIn(app, `${who}@acme.test`);
  tokens["beta"] = await signIn(app, "owner@beta.test");
  company = (await wiring.identity.getOrganisation(acme))!.publicId;
  await asOwner(`UPDATE organisations SET verified_at = now(), verified_by = 'test'`);
  tokens["key"] = (await ok(tokens["owner"]!, "POST", "/api-keys", { name: "ATS", role: "recruiter" })).secret;
  const talk = { kind: "interview", title: "Tech talk", config: { minutes: 60, criteria: ["Go"], panel: [ids["reviewer"]!] } };
  const mine = await job(tokens["owner"]!, "Backend engineer", [ids["manager"]!], talk);
  const theirs = await job(tokens["owner"]!, "Shop manager", [ids["other"]!], talk);
  const byAi = await job(tokens["owner"]!, "Data engineer", [ids["manager"]!], { kind: "ai_interview", title: "AI interview", config: { minutes: 20, questions: 4, topics: ["Go"] } });
  Object.assign(ids, { job: mine.id, otherJob: theirs.id, aiJob: byAi.id });
  tokens["candidate"] = await candidate(EMAIL, NAME, PHONE, `${NAME}. ${RESUME}`);
  tokens["stranger"] = await candidate("bala@example.com", "Bala Iyer", "9876509999", "Shops.");
  ids["application"] = await apply(tokens["candidate"], company, mine.code);
  ids["aiApplication"] = await apply(tokens["candidate"], company, byAi.code);
  const asked = await ok(tokens["owner"]!, "POST", `/hire/jobs/${byAi.id}/applications/send-ai-interview`, { ids: [ids["aiApplication"]] });
  expect(asked.done, JSON.stringify(asked)).toEqual([ids["aiApplication"]]);
  ids["otherApplication"] = await apply(tokens["stranger"], company, theirs.code);
  ids["interview"] = (await ok(tokens["owner"]!, "POST", `/hire/jobs/${mine.id}/applications/${ids["application"]}/interview`, { scheduledAt: new Date(AT).toISOString(), evenIfBusy: true })).interviewId;
  await ok(tokens["owner"]!, "PUT", `/hire/jobs/${mine.id}/interview-recording`, { record: true, keepDays: 10 });
  const video = `/candidate/applications/${ids["application"]}/interview/video`;
  await ok(tokens["candidate"], "POST", `${video}/recording`, { agree: true, noticeHash: (await ok(tokens["candidate"], "GET", video)).recording.notice.hash });
  clock = AT;
  await ok(tokens["reviewer"]!, "POST", `/hire/interviews/${ids["interview"]}/recording`);
  await ok(tokens["reviewer"]!, "DELETE", `/hire/interviews/${ids["interview"]}/recording`);
  ids["recording"] = (await ok(tokens["owner"]!, "GET", `/hire/applications/${ids["application"]}/recordings`)).recordings[0].id;
  ids["aiInterview"] = (await ok(tokens["owner"]!, "GET", "/ai-interviews")).interviews[0].id;
}, 120_000);
afterAll(async () => {
  await app.close();
  await db.close();
});

const STAFF = routesFor("staffAuth", /^\/hire\//);
const MINE = routesFor("candidateAuth", /\{applicationId\}/);
/** What a list needs asked of it. */
const QUERY: Readonly<Record<string, () => string>> = {
  "/hire/applications": () => "?kind=interview",
  "/hire/jobs/{jobId}/compare": () => `?ids=${ids["application"]},${ids["otherApplication"]}`,
};
/** Their own company's, or their own: nothing here is of the applicant. */
const OWN = ["GET /hire/jobs", "GET /hire/home", "GET /hire/settings", "GET /hire/settings/place", "GET /hire/applications", "GET /hire/morning-mail", "PUT /hire/morning-mail"];
/** Said to anyone of a company, and empty but for who may see them. */
const EMPTY = ["GET /hire/applications/{applicationId}/recordings"];

/** Ask every route as `who`. `answered`: those that did not refuse; `wrong`: said something of the applicant, changed a row, or broke. */
async function askAll(who: string | null, routes: typeof STAFF, over: Record<string, string> = {}, hidden: readonly string[] = SECRETS): Promise<{ readonly answered: string[]; readonly wrong: string[] }> {
  const answered: string[] = [];
  const wrong: string[] = [];
  let before = await everything();
  for (const { method, url, op } of routes) {
    // An act by itself on one application, and on many by their ids.
    const payload = body(op.requestBody?.content["application/json"]?.schema, "", over["applicationId"]);
    const r = await call(who === null ? null : tokens[who]!, method, fill(url, over) + (method === "GET" ? (QUERY[url]?.() ?? "") : ""), payload);
    const said = `${method} ${url}`;
    const heard = `${said}: ${r.statusCode} ${r.payload.slice(0, 160)}`;
    if (r.statusCode === 400 || r.statusCode === 429 || r.statusCode >= 500) wrong.push(`${heard} to ${JSON.stringify(payload)}`);
    // Asked of many: each one refused by itself is a refusal.
    const each = r.statusCode < 300 && r.payload.startsWith("{") ? (r.json() as { done?: unknown[]; refused?: unknown[] }) : {};
    if (r.statusCode < 400 && !(each.done?.length === 0 && (each.refused?.length ?? 0) > 0)) answered.push(said);
    for (const words of hidden) if (r.payload.includes(words)) wrong.push(`${said} says ${words}`);
    if (method !== "GET") {
      const now = await everything();
      if (now !== before) wrong.push(`${said} changed ${now.split("\n").filter((l) => !before.includes(l)).join(", ")}`);
      before = now;
    }
  }
  return { answered, wrong };
}

describe("an applicant, and everyone with no business with them", () => {
  it("is nothing to someone not signed in, to staff outside hiring, or to a candidate at the company's own pages", async () => {
    expect(STAFF.length).toBeGreaterThan(60);
    expect(MINE.length).toBeGreaterThan(25);
    expect(await askAll(null, [...STAFF, ...MINE])).toEqual({ answered: [], wrong: [] });
    expect(await askAll("invigilator", STAFF)).toEqual({ answered: [], wrong: [] });
    expect(await askAll("candidate", STAFF)).toEqual({ answered: [], wrong: [] });
  }, 120_000);

  it("is not found by another company, whose own pages stay its own", async () => {
    const routes = STAFF.filter((r) => !(r.method === "POST" && r.url === "/hire/jobs") && !(r.method !== "GET" && r.url.startsWith("/hire/settings")));
    const { answered, wrong } = await askAll("beta", routes);
    expect(wrong).toEqual([]);
    expect(answered.filter((r) => !OWN.includes(r) && !EMPTY.includes(r))).toEqual([]);
  }, 120_000);

  it.each([
    ["by its own address", () => ({})],
    ["through a job of theirs", () => ({ jobId: ids["otherJob"]! })],
    ["in an AI interview", () => ({ jobId: ids["aiJob"]!, applicationId: ids["aiApplication"]! })],
  ])("is not found by a hiring manager of another job, %s", async (_, over) => {
    const at = over();
    // Inviting someone to the job they do manage is theirs to do.
    const routes = STAFF.filter((r) => !("jobId" in at && at.jobId === ids["otherJob"] && r.url === "/hire/jobs/{jobId}/invitations"));
    const { answered, wrong } = await askAll("other", routes, at);
    expect(wrong).toEqual([]);
    // Their own job's pages, which have nobody of this one.
    const theirs = ["GET /hire/jobs/{jobId}", "GET /hire/jobs/{jobId}/applications", "GET /hire/jobs/{jobId}/report", "GET /hire/jobs/{jobId}/interview-recording", "POST /hire/jobs/{jobId}/invitations/import", "POST /hire/jobs/{jobId}/applications/screen"];
    expect(answered.filter((r) => !OWN.includes(r) && !EMPTY.includes(r) && !("jobId" in at && at.jobId === ids["otherJob"] && theirs.includes(r)))).toEqual([]);
  }, 120_000);

  it("is a name and marks to a viewer and to an integration's key, which change nothing", async () => {
    for (const who of ["viewer", "key"]) {
      const routes = STAFF.filter((r) => who === "viewer" || r.method === "GET");
      const { wrong } = await askAll(who, routes, {}, SECRETS.filter((x) => x !== NAME));
      expect(wrong, who).toEqual([]);
    }
  }, 120_000);

  it("is not found by another candidate, nor by staff at the candidate's own pages", async () => {
    expect(await askAll("stranger", MINE)).toEqual({ answered: [], wrong: [] });
    expect(await askAll("stranger", MINE, { applicationId: ids["aiApplication"]! })).toEqual({ answered: [], wrong: [] });
    expect(await askAll("owner", MINE)).toEqual({ answered: [], wrong: [] });
  }, 120_000);

  it("is not to be reached from the company's other pages by those Hire keeps it from", async () => {
    const others = routesFor("staffAuth", /^\/(?!hire\/|operator|practice|content|contest|bank|library)/).filter((r) => r.method === "GET");
    const wrong: string[] = [];
    for (const who of ["viewer", "key", "invigilator", "other", "beta"])
      for (const id of [ids["interview"]!, ids["aiInterview"]!, ids["application"]!]) {
        for (const { url } of others) {
          const r = await call(tokens[who]!, "GET", url.replace(/\{\w+\}/g, id));
          for (const words of SECRETS.filter((x) => x !== NAME || who === "beta" || who === "other")) if (r.payload.includes(words)) wrong.push(`${who} GET ${url} says ${words}`);
        }
      }
    expect([...new Set(wrong)]).toEqual([]);
  }, 120_000);

  it("is not looked up by a company's staff at Parikshaa's own pages, nor is a bank's draft by those who write no questions", async () => {
    const operator = routesFor("staffAuth", /^\/operator\/hire/);
    const drafts = routesFor("staffAuth", /^\/bank\/drafts/);
    expect([operator.length > 9, drafts.length > 4]).toEqual([true, true]);
    for (const who of ["owner", "beta", "viewer", "key", "candidate", null]) expect(await askAll(who, operator), String(who)).toEqual({ answered: [], wrong: [] });
    for (const who of ["other", "viewer", "invigilator", "candidate", null]) expect(await askAll(who, drafts), String(who)).toEqual({ answered: [], wrong: [] });
  }, 120_000);

  // Last: it ends with the applicant taking back what is theirs.
  it("is out of reach of a company that is suspended, and can still read, withdraw and delete", async () => {
    const watch = (await ok(tokens["owner"]!, "POST", `/hire/recordings/${ids["recording"]}/watch`)).path as string;
    expect((await call(null, "GET", watch)).statusCode).toBeLessThan(300);
    const link = ((await ok(tokens["candidate"]!, "POST", `/candidate/applications/${ids["application"]}/interview/video/phone`)).url as string).split("#")[1]!;
    const { phone } = await ok(null, "POST", "/interview-phone/claim", { link, deviceId: "device-0123456789" });
    expect((await call(null, "POST", "/interview-phone/pass", { phone })).statusCode).toBe(200);
    await asOwner(`UPDATE organisations SET suspended_at = now(), suspended_reason = 'test' WHERE id = 'acme'`);
    // Links and codes given out before stop too.
    expect((await call(null, "GET", watch)).statusCode).toBe(404);
    expect((await call(null, "POST", "/interview-phone/pass", { phone })).statusCode).toBe(404);
    for (const who of ["owner", "reviewer", "manager", "viewer", "key"]) expect(await askAll(who, STAFF), who).toEqual({ answered: [], wrong: [] });
    const { answered } = await askAll("candidate", MINE);
    expect(answered).toEqual(["GET /candidate/applications/{applicationId}", "POST /candidate/applications/{applicationId}/withdraw", "GET /candidate/applications/{applicationId}/recordings", "DELETE /candidate/applications/{applicationId}/recordings"]);
  }, 120_000);
});
