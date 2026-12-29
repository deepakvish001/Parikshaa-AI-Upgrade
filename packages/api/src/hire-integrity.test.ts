import type { PGlite } from "@electric-sql/pglite";
import type { FastifyInstance } from "fastify";
import { strToU8, zipSync } from "fflate";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { LARGE_PASTE } from "@parikshaa/core";
import { OutboxStore, pgliteExecutor, type IntegrityFacts, type IntegrityReason, type SqlExecutor } from "@parikshaa/store";
import type { EmailMessage } from "./delivery.js";
import { DeliveryWorker } from "./delivery.js";
import { fakeModel } from "./fake-model.js";
import { EVENT_REASONS, levelOf, signsOf, type TestRecord } from "./hire-integrity.js";
import { addOrganisation, addStaff, bearer, freshDatabase, signIn, wire } from "./testing/harness.js";

/** Whether an applicant is who they say (docs/HIRE-V2.md §6, §10 S14, P2, P9, F15, F18–F20, B34–B36; H5a). */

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

/** Tell the listeners what has happened to attempts, as the delivery worker does (events are queued by the real clock). */
const settle = async () => {
  const worker = new DeliveryWorker({ outbox: new OutboxStore(sql), handlers: { webhook: wiring.handlers.webhook }, now: () => Date.now() + HOUR } as unknown as ConstructorParameters<typeof DeliveryWorker>[0]);
  while ((await worker.tick()) > 0);
};

async function job(over: object = {}, examId: string | null = "java") {
  const made = await call(staff["owner"]!, "POST", "/hire/jobs", {
    title: "Backend engineer",
    rounds: [
      { kind: "assessment", title: "Online test", config: { ...(examId === null ? {} : { examId }), daysToComplete: 2, aiRule: "limited" } },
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
const integrity = async (id: string, what = "") => (await call(staff["owner"]!, what === "" ? "GET" : "POST", `/hire/applications/${id}/integrity${what}`)).json();
const codes = (i: { reasons: { code: string }[] }) => i.reasons.map((r) => r.code);

const jpeg = (fill: number) => Buffer.concat([Buffer.from([0xff, 0xd8, 0xff, 0xe0]), Buffer.alloc(400, fill)]).toString("base64");

/** Open the test from a network and browser with these photos, do what is asked, answer, and hand it in. */
async function sit(token: string, id: string, o: { selfie: number; ip?: string; agent?: string; during?: (attempt: string) => Promise<unknown> }) {
  const opened = await app.inject({
    method: "POST",
    url: `/candidate/applications/${id}/test`,
    remoteAddress: o.ip ?? `198.51.100.${o.selfie}`,
    headers: { ...bearer(token), "user-agent": o.agent ?? "Chrome/129" },
    payload: { camera: true },
  });
  expect(opened.statusCode, opened.payload).toBe(200);
  const attempt = opened.json() as { token: string; attemptId: string };
  expect((await call(attempt.token, "POST", "/attempts/me/identity", { selfie: jpeg(o.selfie), id: jpeg(o.selfie + 100) })).statusCode).toBeLessThan(300);
  await call(attempt.token, "POST", "/attempts/me/snapshots", { image: jpeg(5) });
  await o.during?.(attempt.token);
  await call(attempt.token, "POST", "/attempts/me/answers", { questionId: "q1", answer: "1" });
  await call(attempt.token, "POST", "/attempts/me/answers", { questionId: "q2", answer: "0" });
  expect((await call(attempt.token, "POST", "/attempts/me/submit")).statusCode).toBe(200);
  await settle();
  return attempt;
}

beforeEach(async () => {
  clock = T0;
  sent = [];
  db = await freshDatabase();
  sql = pgliteExecutor(db);
  wiring = await wire(sql, { client: fakeModel().client, mailer: { send: async (m) => void sent.push(m) }, now: () => clock });
  app = wiring.app;
  const acme = await addOrganisation(wiring.identity, "acme", "Acme Fintech");
  const beta = await addOrganisation(wiring.identity, "beta", "Beta");
  await addStaff(wiring.identity, acme, "owner@acme.test", "owner");
  await addStaff(wiring.identity, acme, "reviewer@acme.test", "reviewer");
  await addStaff(wiring.identity, acme, "viewer@acme.test", "viewer");
  await addStaff(wiring.identity, beta, "owner@beta.test", "owner");
  await db.exec("SET ROLE parikshaa_app");
  staff["owner"] = await signIn(app, "owner@acme.test");
  staff["reviewer"] = await signIn(app, "reviewer@acme.test");
  staff["viewer"] = await signIn(app, "viewer@acme.test");
  staff["beta"] = await signIn(app, "owner@beta.test");
  company = (await wiring.identity.getOrganisation(acme))!.publicId;
  const exam = await call(staff["owner"]!, "POST", "/exams", {
    id: "java",
    title: "Java test",
    questions: [
      { id: "q1", kind: "mcq", stem: "2 + 2?", maxScore: 1, rubric: [], options: ["3", "4"], correctIndex: 1 },
      { id: "q2", kind: "mcq", stem: "3 + 3?", maxScore: 1, rubric: [], options: ["6", "5"], correctIndex: 0 },
    ],
    policy: { durationMs: HOUR, allowRevision: true, vivaTriggerRatio: 0.99, cutoff: { percent: 60 }, proctoring: { identity: true, snapshotEverySeconds: 60, browserEvents: true } },
  });
  expect(exam.statusCode, exam.payload).toBe(201);
});

afterEach(async () => {
  await app.close();
  await db.close();
});

const TEST: NonNullable<IntegrityFacts["test"]> = { attemptId: "at", durationMs: 1_800_000, others: [], events: {}, sameNetwork: 0, sameDevice: 0, samePhoto: 0, faceCheck: null, snapshots: 3 };
const FACTS: IntegrityFacts = { applicationId: "a", jobId: "j", ref: "R", twins: [], results: [], screening: null, aiConcerns: [], room: null, test: TEST };
const RECORD: TestRecord = { identity: "pending", watches: { identity: true, snapshots: true, browser: true }, percent: 90, sections: [], viva: { asked: 0, replied: 0, verdicts: {} }, largePastes: [] };
const interview = (samePerson: string) => [{ kind: "final_check" as const, status: "done", score: 80, detail: { samePerson }, attemptId: null, aiInterviewId: null }];

describe("the signs", () => {
  const SKILL = { skill: "Java", must: true, level: "strong" as const, quotes: [], unverified: false };
  const screening = (over: object) => ({ skills: [], experienceYears: null, experienceFit: "unknown" as const, answered: { given: 0, asked: 0 }, flags: [], signs: [], summary: "", ...over });
  const cases: readonly [string, IntegrityReason["severity"], Partial<IntegrityFacts>, Partial<TestRecord>][] = [
    ["same_phone", "high", { twins: [{ applicationId: "b", same: "phone" }] }, {}],
    ["same_resume", "high", { twins: [{ applicationId: "b", same: "resume" }] }, {}],
    ["same_photo", "high", { test: { ...TEST, samePhoto: 1 } }, {}],
    ["identity_rejected", "high", {}, { identity: "rejected" }],
    ["not_same_person", "high", { results: interview("no") }, {}],
    ["not_sure_same_person", "warn", { results: interview("unsure") }, {}],
    ["resume_injection", "warn", { screening: screening({ signs: [{ code: "resume_injection", detail: "words to an AI" }] }) }, {}],
    ["same_device", "warn", { test: { ...TEST, sameNetwork: 2, sameDevice: 1 } }, {}],
    ["same_network", "info", { test: { ...TEST, sameNetwork: 3 } }, {}],
    ["face_check", "warn", { test: { ...TEST, faceCheck: { flagged: true, flags: ["Another person in photo 1"] } } }, {}],
    ["no_identity_photo", "warn", {}, { identity: "not_taken" }],
    ["code_large_paste", "warn", {}, { largePastes: [640, 250] }],
    ["very_fast", "warn", { test: { ...TEST, durationMs: 300_000, others: [1_800_000, 1_700_000, 2_000_000, 1_900_000, 2_100_000] } }, {}],
    ["viva_inconsistent", "warn", {}, { viva: { asked: 2, replied: 2, verdicts: { inconsistent: 1 } } }],
    ["viva_shallow", "warn", {}, { viva: { asked: 2, replied: 2, verdicts: { shallow: 2 } } }],
    ["viva_unanswered", "warn", {}, { viva: { asked: 2, replied: 1, verdicts: {} } }],
    ["claim_not_shown", "warn", { screening: screening({ skills: [SKILL] }) }, { sections: [{ title: "Core Java", percent: 20 }] }],
    ["similar_code", "warn", { test: { ...TEST, similar: { percent: 91, people: 1 } } }, {}],
    ["ai_paste", "warn", { room: { pastedChars: 400, awayMs: 0, fastest: 0 } }, {}],
    ["ai_away", "warn", { room: { pastedChars: 0, awayMs: 45_000, fastest: 0 } }, {}],
    ["ai_fast", "warn", { room: { pastedChars: 0, awayMs: 0, fastest: 40 } }, {}],
    ["ai_interview_concern", "warn", { aiConcerns: ["Reads as pasted"] }, {}],
  ];
  it.each(cases)("%s is %s, by itself", (code, severity, facts, record) => {
    const { reasons } = signsOf({ ...FACTS, ...facts }, { ...RECORD, ...record });
    expect(reasons.map((r) => [r.code, r.severity])).toEqual([[code, severity]]);
    // Only what is certain, or what a person said, is ever high (S14).
    if (reasons[0]!.source === "ai" || reasons[0]!.source === "pattern") expect(severity).not.toBe("high");
  });

  it("finds nothing in a clean record, and takes no event as a sign until there are enough of it", () => {
    expect(signsOf(FACTS, RECORD).reasons).toEqual([]);
    for (const [kind, rule] of Object.entries(EVENT_REASONS)) {
      const at = (n: number) => signsOf({ ...FACTS, test: { ...TEST, events: { [kind]: n } } }, RECORD).reasons.map((r) => [r.code, r.severity]);
      expect(at(rule!.over), kind).toEqual([]);
      expect(at(rule!.over + 1), kind).toEqual([[rule!.code, "warn"]]);
    }
    expect(signsOf({ ...FACTS, test: { ...TEST, events: { code_run: 99, something_new: 9 } } }, RECORD).reasons).toEqual([]);
    // Fast is only fast against enough others, and with high marks.
    expect(signsOf({ ...FACTS, test: { ...TEST, durationMs: 1000, others: [1_800_000, 1_900_000] } }, RECORD).reasons).toEqual([]);
    expect(signsOf({ ...FACTS, test: { ...TEST, durationMs: 1000, others: Array(9).fill(1_800_000) } }, { ...RECORD, percent: 40 }).reasons).toEqual([]);
  });

  it("says clear only when the checks that matter have run", () => {
    const level = (facts: Partial<IntegrityFacts>, identity: TestRecord["identity"], watched = true) => {
      const { reasons, coverage } = signsOf({ ...FACTS, ...facts }, { ...RECORD, identity });
      return levelOf(reasons, coverage, identity, watched);
    };
    expect(level({}, "pending")).toEqual({ level: "not_checked", score: null });
    expect(level({}, "verified")).toEqual({ level: "clear", score: 100 });
    expect(level({}, "verified", false).level).toBe("not_checked");
    expect(level({ test: { ...TEST, faceCheck: { flagged: false, flags: [] } } }, "pending").level).toBe("clear");
    expect(level({ results: interview("yes") }, "pending").level).toBe("clear");
    expect(level({ aiConcerns: ["one", "two"] }, "verified")).toEqual({ level: "review", score: 80 });
    expect(level({ twins: [{ applicationId: "b", same: "phone" }] }, "verified")).toEqual({ level: "high", score: 70 });
  });
});

describe("an applicant's integrity", () => {
  it("is read when the test is handed in: the same photo, network and pastes, on both people", async () => {
    const j = await job();
    const asha = await candidate("asha@example.com", "9876543210", "Go");
    const ravi = await candidate("ravi@example.com", "9876543211", "Rust");
    const [a, b] = [await apply(asha, j.publicCode), await apply(ravi, j.publicCode)];
    await act(j.id, "send-test", { ids: [a, b] });
    expect((await drawer(a)).integrity).toEqual({ level: "not_checked", verdict: null });
    await sit(asha, a, { selfie: 1, ip: "203.0.113.7" });
    expect(codes(await integrity(a))).toEqual([]);
    expect((await integrity(a)).coverage).toMatchObject({ identity: "passed", same_photo: "passed", browser: "passed", face: "not_run", met: "not_run", viva: "not_run" });

    await sit(ravi, b, { selfie: 1, ip: "203.0.113.7", during: (t) => call(t, "POST", "/attempts/me/proctor-events", { events: Array(4).fill("paste") }) });
    const second = await integrity(b);
    expect(codes(second)).toEqual(["same_photo", "same_device", "pasted"]);
    expect(second).toMatchObject({ level: "high", score: 50, coverage: { same_photo: "flagged", network: "flagged", browser: "flagged" } });
    expect((await drawer(b)).integrity.level).toBe("high");
    // The first is not told by itself; reading again finds it there too.
    expect(codes(await integrity(a, "/refresh"))).toEqual(["same_photo", "same_device"]);
    // The candidate sees nothing of it.
    expect(JSON.stringify(await mine(ravi, b))).not.toMatch(/same_|integrity|high/);
    expect((await act(j.id, "move", { ids: [b], to: "next" })).json().refused).toEqual([{ id: b, reason: "override_needs_reason" }]);
  });

  it("knows two people of one phone or one resume as soon as they apply, and one person of two jobs as one", async () => {
    const first = await job({}, null);
    const second = await job({ title: "Platform engineer" }, null);
    const asha = await candidate("asha@example.com", "9876543210", "Go");
    const a = await apply(asha, first.publicCode);
    const again = await apply(asha, second.publicCode);
    expect(codes(await integrity(again))).toEqual([]);
    const other = await apply(await candidate("someone@example.com", "9876543210", "Rust"), second.publicCode);
    expect(await integrity(other)).toMatchObject({ level: "high", reasons: [{ code: "same_phone", source: "record", severity: "high" }] });
    for (const id of [a, again]) expect((await drawer(id)).integrity.level).toBe("high");
    const copy = await apply(await candidate("third@example.com", "9876500000", "Rust"), first.publicCode);
    expect(codes(await integrity(copy))).toEqual(["same_resume"]);
  });

  it("keeps what a person says: a sign confirmed is high, a verdict lets them on, and something new asks again", async () => {
    const j = await job();
    const asha = await candidate("asha@example.com", "9876543210", "Go");
    const id = await apply(asha, j.publicCode);
    await act(j.id, "send-test", { ids: [id] });
    const { attemptId } = await sit(asha, id, { selfie: 1, during: (t) => call(t, "POST", "/attempts/me/proctor-events", { events: Array(4).fill("paste") }) });
    expect((await integrity(id)).level).toBe("review");
    const post = (what: string, body: object, who = "owner") => call(staff[who]!, "POST", `/hire/applications/${id}/integrity/${what}`, body);
    expect((await post("confirm", { code: "voice", note: "Heard someone talking" })).statusCode).toBe(404);
    expect((await post("confirm", { code: "pasted", note: "short" })).json().problems).toEqual(["note"]);
    expect((await post("review", { verdict: "genuine", note: "Spoke to them on a call" }, "beta")).statusCode).toBe(404);
    const confirmed = (await post("confirm", { code: "pasted", note: "Seen in the third photo" })).json();
    expect(confirmed).toMatchObject({ level: "high", score: 70, reasons: [{ code: "pasted", severity: "warn", confirmedBy: expect.any(String), note: "Seen in the third photo" }] });
    // Read again, the confirmation stays.
    expect((await integrity(id, "/refresh")).level).toBe("high");

    expect((await post("review", { verdict: "genuine", note: "Spoke to them: a TV behind" })).json()).toMatchObject({ verdict: "genuine", note: "Spoke to them: a TV behind" });
    expect((await integrity(id, "/refresh")).verdict).toBe("genuine");
    expect((await drawer(id)).timeline.at(-1)).toMatchObject({ kind: "integrity_reviewed", candidateVisible: false });
    expect(JSON.stringify(await asOwner(`SELECT note FROM hire_integrity`))).not.toContain("a TV behind");
    expect(JSON.stringify(await asOwner(`SELECT detail FROM audit_log WHERE action LIKE 'hire.%'`))).not.toContain("a TV behind");
    expect((await act(j.id, "move", { ids: [id], to: "next" })).json().done).toEqual([id]);

    // A person rejects the photos since: something certain they had not seen.
    expect((await call(staff["owner"]!, "POST", `/attempts/${attemptId}/identity/review`, { outcome: "rejected", reason: "Not the person on the ID" })).statusCode).toBeLessThan(300);
    expect(await integrity(id, "/refresh")).toMatchObject({ level: "high", verdict: null });
  });

  it("finds a long paste in how the code was typed, and forgets the words when the application is erased", async () => {
    expect(signsOf(FACTS, { ...RECORD, largePastes: [LARGE_PASTE] }).reasons[0]!.detail).toBe("Pasted 200 characters into the code at once");
    const j = await job({}, null);
    const a = await apply(await candidate("asha@example.com", "9876543210", "Go"), j.publicCode);
    await apply(await candidate("ravi@example.com", "9876543210", "Rust"), j.publicCode);
    await call(staff["owner"]!, "POST", `/hire/applications/${a}/integrity/review`, { verdict: "not_genuine", note: "Zubeida told us so" });
    await wiring.hirePrivacy.eraseApplication("acme" as never, a, "retention");
    const [row] = await asOwner(`SELECT note, reasons::text AS reasons FROM hire_integrity WHERE application_id = $1`, [a]);
    expect(row!["note"]).toBeNull();
    expect(JSON.parse(row!["reasons"] as string)).toEqual([{ code: "same_phone", severity: "high" }]);
  });
});

describe("a question to the applicant", () => {
  const ask = (id: string, body: object, who = "owner") => call(staff[who]!, "POST", `/hire/applications/${id}/questions`, body);
  const asked = async (id: string, who = "owner") => call(staff[who]!, "GET", `/hire/applications/${id}/questions`);
  const answer = (token: string, id: string, question: string, words: string) => call(token, "POST", `/candidate/applications/${id}/questions/${question}/answer`, { answer: words });
  const mail = async () => {
    const worker = new DeliveryWorker({ outbox: new OutboxStore(sql), handlers: { hire: wiring.handlers.hire }, now: () => clock } as unknown as ConstructorParameters<typeof DeliveryWorker>[0]);
    while ((await worker.tick()) > 0);
  };
  const HOW = "How did you write your answer to the second question?";

  async function handedIn() {
    const j = await job();
    const asha = await candidate("asha@example.com", "9876543210", "Go");
    const a = await apply(asha, j.publicCode);
    await act(j.id, "send-test", { ids: [a] });
    await sit(asha, a, { selfie: 1, during: (t) => call(t, "POST", "/attempts/me/proctor-events", { events: Array(4).fill("paste") }) });
    return { j, asha, a };
  }

  it("is read signed in, says nothing of the sign, and is answered once", async () => {
    const { asha, a } = await handedIn();
    const made = await ask(a, { question: `  ${HOW} `, code: "pasted" });
    expect(made.statusCode, made.payload).toBe(200);
    expect(made.json().questions).toMatchObject([{ code: "pasted", question: HOW, askedBy: expect.any(String), answer: null, state: "waiting", answerBy: new Date(clock + 24 * HOUR).toISOString() }]);
    await mail();
    const letter = sent.at(-1)!;
    expect(letter.subject).toBe("A question from Acme Fintech about Backend engineer");
    // The mail does not repeat the question: it is read signed in.
    expect(letter.text).toContain("not held against you by itself");
    expect(letter.text).not.toMatch(/second question|past|integrity|sign you|camera/i);

    const portal = await mine(asha, a);
    const id = portal.questions[0].id as string;
    expect(portal.questions).toEqual([{ id, question: HOW, askedAt: expect.any(String), answerBy: expect.any(String), answer: null, answeredAt: null, open: true }]);
    expect(JSON.stringify(portal)).not.toMatch(/pasted|integrity|question_asked/);
    // Sealed where it lies.
    expect(JSON.stringify(await asOwner(`SELECT question FROM hire_questions`))).not.toContain("second question");

    expect((await ask(a, { question: "And what about the first question?" })).json().problems).toEqual(["waiting"]);
    expect((await answer(asha, a, id, "   ")).statusCode).toBe(422);
    expect((await answer(asha, a, "another", "Hello")).statusCode).toBe(404);
    const done = await answer(asha, a, id, "I wrote it in my notes first.");
    expect(done.statusCode, done.payload).toBe(200);
    expect(done.json().questions[0]).toMatchObject({ answer: "I wrote it in my notes first.", open: false });
    expect((await answer(asha, a, id, "No, wait")).json().problems).toEqual(["answered"]);
    expect((await asked(a)).json().questions).toMatchObject([{ state: "answered", answer: "I wrote it in my notes first." }]);
    expect((await drawer(a)).timeline.map((e: { kind: string }) => e.kind)).toEqual(expect.arrayContaining(["question_asked", "question_answered"]));
    // The signs are as they were: an answer changes nothing by itself.
    expect(codes(await integrity(a, "/refresh"))).toEqual(["pasted"]);
  });

  it("is over after a day, which is no sign, and at most five are asked", async () => {
    const { asha, a } = await handedIn();
    const before = codes(await integrity(a));
    await ask(a, { question: HOW });
    const id = (await mine(asha, a)).questions[0].id as string;
    clock += 24 * HOUR;
    await mail();
    expect(sent.some((m) => m.subject.startsWith("A question from"))).toBe(false);
    expect((await mine(asha, a)).questions[0].open).toBe(false);
    expect((await answer(asha, a, id, "Late")).json()).toMatchObject({ problems: ["over"], message: expect.stringContaining("not held against you") });
    expect((await asked(a)).json().questions[0].state).toBe("not_answered");
    expect(codes(await integrity(a, "/refresh"))).toEqual(before);
    for (let i = 1; i < 5; i++) {
      expect((await ask(a, { question: HOW })).statusCode).toBe(200);
      clock += 24 * HOUR;
    }
    expect((await ask(a, { question: HOW })).json().problems).toEqual(["too_many"]);
  });

  it("asks only what happened, of an application that is going, by someone who decides on it", async () => {
    const { j, asha, a } = await handedIn();
    for (const question of ["Did you cheat in the test?", "We detected a paste. Explain it.", "The proctoring flagged you, why?"]) expect((await ask(a, { question })).json().problems, question).toEqual(["question", "judges"]);
    expect((await ask(a, { question: "Will you pay a registration fee of ₹999 to go on?" })).json().problems).toEqual(["question", "asks_for_money"]);
    expect((await ask(a, { question: "Why?" })).statusCode).toBe(422);
    expect((await ask(a, { question: HOW, code: "same_phone" })).statusCode).toBe(404);
    expect((await ask(a, { question: HOW }, "beta")).statusCode).toBe(404);
    expect((await ask(a, { question: HOW }, "viewer")).statusCode).toBe(403);
    expect((await asked(a, "beta")).statusCode).toBe(404);
    const ravi = await candidate("ravi@example.com", "9876543211", "Rust");
    await ask(a, { question: HOW });
    const id = (await mine(asha, a)).questions[0].id as string;
    expect((await answer(ravi, a, id, "Not mine")).statusCode).toBe(404);
    // Turned down, and not told yet: the page is as it was, and so is their answer.
    await act(j.id, "reject", { ids: [a], rejectReason: "skills", mail: true });
    expect((await mine(asha, a)).questions[0].open).toBe(true);
    expect((await answer(asha, a, id, "On paper first.")).statusCode).toBe(200);
    expect((await ask(a, { question: HOW })).json().problems).toEqual(["not_active"]);
  });

  it("tells whoever asked once, of an answer or that the day is over, and only that there is something to read", async () => {
    const { j, asha, a } = await handedIn();
    const told = () => sent.filter((m) => m.to === "owner@acme.test" && m.subject.startsWith("Something to read"));
    await ask(a, { question: HOW, code: "pasted" });
    await mail();
    expect(told()).toEqual([]);
    clock += HOUR;
    await answer(asha, a, (await mine(asha, a)).questions[0].id, "On paper first.");
    await mail();
    expect(told()).toHaveLength(1);
    expect(told()[0]!.subject).toBe("Something to read: Backend engineer");
    expect(told()[0]!.text).toContain(`/console/?hire=${j.id}&application=${a}&page=case`);
    // Neither who, nor what was asked or said, nor of which sign.
    expect(told()[0]!.text).not.toMatch(/Asha|paper|second question|past|answer/i);
    clock += 24 * HOUR;
    await mail();
    expect(told()).toHaveLength(1);

    // Nobody answers: one mail once the day is over, in the same words.
    await ask(a, { question: HOW });
    clock += 23 * HOUR;
    await mail();
    expect(told()).toHaveLength(1);
    clock += HOUR;
    await mail();
    await mail();
    expect(told()).toHaveLength(2);
    expect(told()[1]).toEqual(told()[0]);

    // Nothing to read once the application has ended without an answer.
    await ask(a, { question: HOW });
    await call(asha, "POST", `/candidate/applications/${a}/withdraw`);
    clock += 24 * HOUR;
    await mail();
    expect(told()).toHaveLength(2);
  });

  it("goes when the application is erased", async () => {
    const { asha, a } = await handedIn();
    await ask(a, { question: HOW });
    await answer(asha, a, (await mine(asha, a)).questions[0].id, "On paper first.");
    await wiring.hirePrivacy.eraseApplication("acme" as never, a, "retention");
    expect(await asOwner(`SELECT * FROM hire_questions`)).toEqual([]);
  });

  it("shows the test on one line of time, to someone who may read answers", async () => {
    const j = await job();
    const asha = await candidate("asha@example.com", "9876543210", "Go");
    const a = await apply(asha, j.publicCode);
    const read = (who = "owner") => call(staff[who]!, "GET", `/hire/applications/${a}/integrity/timeline`);
    expect((await read()).json()).toEqual({ timeline: null });
    await act(j.id, "send-test", { ids: [a] });
    const { attemptId } = await sit(asha, a, { selfie: 1, during: (t) => call(t, "POST", "/attempts/me/proctor-events", { events: [...Array(4).fill("paste"), "tab_hidden"] }) });
    const { timeline } = (await read()).json();
    expect(timeline).toMatchObject({ attemptId, photos: { camera: [{ at: expect.any(String) }], screen: [], phone: [] }, more: 0 });
    // Leaving the tab once made no sign, so it is not among the moments.
    expect(timeline.moments.map((m: { code: string }) => m.code)).toEqual(Array(4).fill("pasted"));
    expect((await read("beta")).statusCode).toBe(404);
    expect((await read("viewer")).statusCode).toBe(403);
  });
});
