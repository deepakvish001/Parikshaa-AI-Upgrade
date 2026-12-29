import type { PGlite } from "@electric-sql/pglite";
import type { FastifyInstance } from "fastify";
import { strToU8, zipSync } from "fflate";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { orgId } from "@parikshaa/core";
import { DataKeys, HireApplicationStore, MemoryBlobs, OutboxStore, pgliteExecutor, ProctorStore, staffScope, type SqlExecutor } from "@parikshaa/store";
import { DeliveryWorker, type EmailMessage } from "./delivery.js";
import { fakeModel } from "./fake-model.js";
import { FakeLiveVideo } from "./live-video-provider.js";
import { addOrganisation, addStaff, bearer, DATA_KEY, freshDatabase, signIn, wire } from "./testing/harness.js";
import { jsRunner } from "./testing/js-runner.js";

/**
 * What is left of a person once they delete their Jobs account (docs/HIRE-V2.md §10 S3): one goes through every kind of
 * round, and then every table and every stored file is searched for them. A new table is searched too, without being named here.
 */

const T0 = Date.parse("2026-12-01T06:00:00Z");
const MINUTE = 60_000;
const DAY = 24 * 60 * MINUTE;
const AT = T0 + DAY;
const NAME = "Ashalata Devarakonda";
const EMAIL = "ashalata@example.com";
/** Words of theirs, or about them, each put in another place. */
const WORDS = { phone: "9876501234", resume: "kohinoorledger", answer: "narrowgaugerailway", referrer: "Uncle Venkatadri", note: "quietcandidatenote", message: "messagetoashalata", chat: "chattingaboutmangoes", code: "printmangoes", input: "inputofmangoes", spoken: "monsoonqueues", scorecard: "cardsaysthoughtful", offer: "relocationofsixty", testAnswer: "halvestheinterval", card: "keptnoteintegrity", employer: "Dakshin Weavers", asked: "whydidyoutypefast", reply: "becauseofpractice", second: "secondproblemmangoes", wrote: "writtentothecompany" };

type Method = "GET" | "POST" | "PUT" | "DELETE";
let db: PGlite;
let sql: SqlExecutor;
let app: FastifyInstance;
let wiring: Awaited<ReturnType<typeof wire>>;
let blobs: MemoryBlobs;
let sent: EmailMessage[];
let clock: number;
let company: string;
const staff: Record<string, string> = {};
const ids: Record<string, string> = {};

const call = (token: string | null, method: Method, url: string, payload?: object) => app.inject({ method, url, ...(token === null ? {} : { headers: bearer(token) }), ...(payload === undefined ? {} : { payload }) });
const ok = async (token: string | null, method: Method, url: string, payload?: object) => {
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
const deliver = async () => {
  const worker = new DeliveryWorker({ outbox: new OutboxStore(sql), handlers: wiring.handlers, now: () => clock } as unknown as ConstructorParameters<typeof DeliveryWorker>[0]);
  while ((await worker.tick()) > 0);
};
const mailedCode = () => /^(\d{6}) is/.exec(sent.filter((m) => m.to === EMAIL && /^\d{6} is/.test(m.subject)).at(-1)!.subject)![1]!;
const jpeg = (n: number) => `data:image/jpeg;base64,${Buffer.from([0xff, 0xd8, 0xff, 0xe0, ...Array<number>(200).fill(n)]).toString("base64")}`;

async function job(title: string, round: object): Promise<{ id: string; code: string }> {
  const made = await ok(staff["owner"]!, "POST", "/hire/jobs", {
    title, description: "Own the payments service.", skillsMust: ["Go"],
    questions: [{ id: "built", text: "What have you built?", kind: "text", required: true }],
    rounds: [round, { kind: "offer", title: "Offer", config: {} }],
  });
  return { id: made.id, code: (await ok(staff["owner"]!, "POST", `/hire/jobs/${made.id}/publish`)).publicCode };
}
async function apply(token: string, code: string): Promise<string> {
  const page = await ok(null, "GET", `/hire/public/jobs/${company}/${code}`);
  return (await ok(token, "POST", "/candidate/applications", { company, code, noticeHash: page.notice.hash, adult: true, answers: { built: WORDS.answer }, source: "referral", referrer: WORDS.referrer })).id;
}

beforeEach(async () => {
  clock = T0;
  sent = [];
  blobs = new MemoryBlobs();
  db = await freshDatabase();
  sql = pgliteExecutor(db);
  wiring = await wire(sql, { client: fakeModel().client, mailer: { send: async (m) => void sent.push(m) }, now: () => clock, liveVideo: new FakeLiveVideo(), blobs, runner: jsRunner });
  app = wiring.app;
  const acme = await addOrganisation(wiring.identity, "acme", "Acme Fintech");
  await addStaff(wiring.identity, acme, "owner@acme.test", "owner");
  ids["reviewer"] = await addStaff(wiring.identity, acme, "reviewer@acme.test", "reviewer", "Ravi Reviewer");
  await db.exec("SET ROLE parikshaa_app");
  for (const who of ["owner", "reviewer"]) staff[who] = await signIn(app, `${who}@acme.test`);
  company = (await wiring.identity.getOrganisation(acme))!.publicId;
  await asOwner(`UPDATE organisations SET verified_at = now(), verified_by = 'test'`);
});
afterEach(async () => {
  await app.close();
  await db.close();
});

/** Asha, through a test, an AI interview, a live interview that was recorded, and an offer turned down. */
async function whole(): Promise<{ readonly token: string; readonly applications: readonly string[] }> {
  const owner = staff["owner"]!;
  await call(null, "POST", "/candidate/code", { email: EMAIL });
  const token = (await ok(null, "POST", "/candidate/verify", { email: EMAIL, code: mailedCode(), keep: true })).token as string;
  await ok(token, "PUT", "/candidate/profile", { name: NAME, phone: WORDS.phone, details: { currentCompany: WORDS.employer } });
  const docx = zipSync({
    "[Content_Types].xml": strToU8('<Types><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/></Types>'),
    "word/document.xml": strToU8(`<w:document><w:body><w:p><w:r><w:t>${NAME}. ${WORDS.resume} in Go.</w:t></w:r></w:p></w:body></w:document>`),
  });
  await ok(token, "PUT", "/candidate/resume", { name: "ashalata-cv.docx", file: Buffer.from(docx).toString("base64") });
  await ok(owner, "POST", "/exams", { id: "go", title: "Go test", questions: [{ id: "q1", kind: "short", stem: "Binary search?", maxScore: 4, rubric: [{ id: "r1", description: "Halves", weight: 1 }], expectedPoints: ["halves"] }], policy: { durationMs: 3_600_000, allowRevision: true, vivaTriggerRatio: 0.99 } });

  const [test, ai, live, offered] = [
    await job("Go engineer", { kind: "assessment", title: "Test", config: { examId: "go", daysToComplete: 5, proctoring: "secure" } }),
    await job("Data engineer", { kind: "ai_interview", title: "AI interview", config: { minutes: 20, questions: 2 } }),
    await job("Backend engineer", { kind: "interview", title: "Talk", config: { minutes: 60, criteria: ["Go"], panel: [ids["reviewer"]!] } }),
    await job("Shop engineer", { kind: "review", title: "Review", config: {} }),
  ];
  const a = { test: await apply(token, test!.code), ai: await apply(token, ai!.code), live: await apply(token, live!.code), offered: await apply(token, offered!.code) };
  for (const [j, id] of [[test!, a.test], [live!, a.live]] as const) await ok(owner, "POST", `/hire/jobs/${j.id}/applications/screen`, { ids: [id] });
  for (let i = 0; i < 4; i++) await wiring.hireScreening.tick();
  await ok(owner, "POST", `/hire/applications/${a.live}/notes`, { text: WORDS.note });
  await ok(owner, "POST", `/hire/applications/${a.live}/messages`, { text: WORDS.message });

  // The test.
  await ok(owner, "POST", `/hire/jobs/${test!.id}/applications/send-test`, { ids: [a.test] });
  const door = `/candidate/applications/${a.test}/test`;
  const { notice } = await ok(token, "GET", door);
  const attempt = await ok(token, "POST", door, { consent: { noticeVersion: notice.version, ...(notice.hash === undefined ? {} : { noticeHash: notice.hash }) }, camera: true, deviceId: "device-0123456789" });
  await call(attempt.token, "POST", "/attempts/me/identity", { selfie: jpeg(1), id: jpeg(2) });
  await call(attempt.token, "POST", "/attempts/me/snapshots", { image: jpeg(3) });
  await ok(attempt.token, "POST", "/attempts/me/answers", { questionId: "q1", answer: WORDS.testAnswer });
  await ok(attempt.token, "POST", "/attempts/me/submit");
  ids["attempt"] = attempt.attemptId;

  // The AI interview.
  await ok(owner, "POST", `/hire/jobs/${ai!.id}/applications/send-ai-interview`, { ids: [a.ai] });
  await ok(token, "POST", `/candidate/applications/${a.ai}/ai-interview/start`);
  for (let i = 0; i < 2; i++) await ok(token, "POST", `/candidate/applications/${a.ai}/ai-interview/answer`, { text: `${WORDS.spoken} ${i}`, signals: { pastes: 1, pastedChars: 5, awayMs: 2000 } });

  // The live interview.
  const booked = (await ok(owner, "POST", `/hire/jobs/${live!.id}/applications/${a.live}/interview`, { scheduledAt: new Date(AT).toISOString(), evenIfBusy: true })).interviewId;
  await ok(owner, "PUT", `/hire/jobs/${live!.id}/interview-recording`, { record: true, keepDays: 30 });
  await deliver();
  clock = AT;
  const room = `/candidate/applications/${a.live}/interview`;
  await ok(token, "POST", `${room}/video/recording`, { agree: true, noticeHash: (await ok(token, "GET", `${room}/video`)).recording.notice.hash });
  await ok(staff["reviewer"]!, "POST", `/hire/interviews/${booked}/recording`);
  await ok(staff["reviewer"]!, "DELETE", `/hire/interviews/${booked}/recording`);
  const link = (await ok(token, "POST", `${room}/video/phone`)).url.split("#")[1];
  await ok(null, "POST", "/interview-phone/claim", { link, deviceId: "device-0123456789" });
  await ok(token, "POST", `${room}/video/outside`, { outside: true });
  await ok(token, "PUT", `${room}/room/code`, { code: `console.log("${WORDS.code}")`, language: "javascript" });
  await ok(token, "POST", `${room}/room/run`, { code: `console.log("${WORDS.code}")`, language: "javascript", input: WORDS.input });
  await ok(token, "POST", `${room}/room/messages`, { text: WORDS.chat });
  await ok(staff["reviewer"]!, "PUT", `/hire/interviews/${booked}/problems/1`, { problem: "Reverse a list" });
  await ok(token, "PUT", `${room}/room/problems/1/code`, { code: `console.log("${WORDS.second}")`, language: "javascript" });
  const asked = await ok(owner, "POST", `/hire/applications/${a.live}/questions`, { question: WORDS.asked });
  const questionId = asked.id ?? asked.questions?.at(-1)?.id;
  await ok(token, "POST", `/candidate/applications/${a.live}/questions/${questionId}/answer`, { answer: WORDS.reply });
  await ok(token, "POST", `/candidate/applications/${a.live}/messages`, { text: WORDS.wrote });
  await ok(staff["reviewer"]!, "POST", `/interviews/${booked}/scorecard`, { criteria: [{ name: "Go", score: 4 }], recommendation: "yes", summary: WORDS.scorecard });

  // The offer.
  await ok(owner, "POST", `/hire/jobs/${offered!.id}/applications/move`, { ids: [a.offered], to: "next" });
  const offer = await ok(owner, "POST", `/hire/applications/${a.offered}/offer`, { ctcLpa: 18, joiningDate: "2027-01-16", location: "Pune", expiresOn: "2026-12-20", note: WORDS.offer });
  await ok(token, "POST", "/candidate/step-up");
  await ok(token, "POST", `/candidate/applications/${a.offered}/offer/answer`, { offerId: offer.id, accept: false, reason: "location", code: mailedCode() });
  await call(owner, "POST", `/hire/applications/${a.live}/integrity/refresh`);
  await call(owner, "POST", `/hire/applications/${a.live}/integrity/review`, { verdict: "genuine", note: WORDS.card });
  await deliver();
  return { token, applications: Object.values(a) };
}

const rows = async () => {
  const out: { t: string; j: string }[] = [];
  for (const { t } of await asOwner<{ t: string }>(`SELECT table_name AS t FROM information_schema.tables WHERE table_schema = 'public' AND table_type = 'BASE TABLE' ORDER BY 1`))
    out.push(...(await asOwner<{ t: string; j: string }>(`SELECT '${t}' AS t, to_jsonb(x)::text AS j FROM "${t}" x`)));
  return out;
};

describe("a candidate who deletes their account", () => {
  it("leaves nothing of themselves in any table or file: not their words, nor what was said of them", async () => {
    const { token, applications } = await whole();
    const id = (await ok(token, "GET", "/candidate/me")).id as string;
    const had = await rows();
    // So that a table nobody wrote to is not taken for one that was emptied.
    const theirs = (all: typeof had) => new Set(all.filter((r) => [id, ids["attempt"]!, ...applications].some((w) => r.j.includes(w))).map((r) => r.t));
    expect([...theirs(had)]).toEqual(expect.arrayContaining(["ai_interviews", "hire_applications", "hire_attempt_rules", "hire_offers", "hire_screenings", "interview_phones", "interview_recording_answers", "interview_recordings", "interviews", "invitations", "proctor_media"]));
    for (const t of ["ai_interview_signals", "hire_questions", "interview_problems", "interview_log", "interview_calls_outside", "interview_scores"]) expect(had.filter((r) => r.t === t).length, t).toBeGreaterThan(0);
    expect(blobs.objects.size).toBeGreaterThan(7);

    await ok(token, "POST", "/candidate/step-up");
    await ok(token, "DELETE", "/candidate/me", { code: mailedCode() });
    // As the server does each hour.
    await wiring.hirePrivacy.sweep();
    await new ProctorStore(sql, new DataKeys(DATA_KEY), { blobs }).emptyTrash(staffScope(orgId("acme")));

    const left = await rows();
    const words = [NAME, EMAIL, "shalata", ...Object.values(WORDS)].map((w) => w.toLowerCase());
    expect(left.filter((r) => words.some((w) => r.j.toLowerCase().includes(w)))).toEqual([]);
    // Whose an application was is not to be found out either: the emptied account and its ended sessions name only themselves.
    expect(new Set(left.filter((r) => r.j.includes(id)).map((r) => r.t))).toEqual(new Set(["candidate_accounts", "candidate_sessions"]));
    // What is sealed cannot be searched. An application's address is a sealed nothing; the test's ledger stays for its
    // chain, and its key is gone.
    expect(left.filter((r) => r.t === "attempt_keys").map((r) => (JSON.parse(r.j) as { wrapped_key: unknown }).wrapped_key)).toEqual([null]);
    const sealed = left.flatMap((r) => Object.entries(JSON.parse(r.j) as Record<string, unknown>).flatMap(([k, v]) => (JSON.stringify(v ?? null).includes("enc:v1:") ? [`${r.t}.${k}`] : [])));
    expect(new Set(sealed)).toEqual(new Set(["exam_ledger.event", "exam_ledger.preimage", "hire_applications.email"]));
    const none = new DataKeys(DATA_KEY).records("hire");
    for (const r of left.filter((x) => x.t === "hire_applications")) {
      const a = JSON.parse(r.j) as { id: string; email: string };
      expect(none.open(a.email, HireApplicationStore.aad("acme", a.id, "email"))).toBe("");
    }
    expect([...blobs.objects.keys()]).toEqual([]);
  }, 120_000);
});
