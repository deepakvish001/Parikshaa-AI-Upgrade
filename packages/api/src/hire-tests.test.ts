import type { PGlite } from "@electric-sql/pglite";
import type { FastifyInstance } from "fastify";
import { strToU8, zipSync } from "fflate";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { DataKeys, HireApplicationStore, IdentityStore, OutboxStore, pgliteExecutor, type OutboxItem, type SqlExecutor } from "@parikshaa/store";
import type { EmailMessage } from "./delivery.js";
import { DeliveryWorker } from "./delivery.js";
import { fakeModel } from "./fake-model.js";
import { HireMessages } from "./hire-messages.js";
import { InviteCodes } from "./invite-codes.js";
import { addOrganisation, addStaff, bearer, DATA_KEY, freshDatabase, signIn, TOKEN_SECRET, wire } from "./testing/harness.js";

/** A job's online test (docs/HIRE-V2.md §5, §10 P4–P6, P15, F9, F21, M3, B23, B24; H4a), over HTTP. */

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

/** Each person has a phone and a resume of their own: two who share one are a sign (H5a). */
async function candidate(email: string): Promise<string> {
  const phone = `98${[...email].reduce((n, c) => (n * 31 + c.charCodeAt(0)) % 100_000_000, 7).toString().padStart(8, "0")}`;
  await call(null, "POST", "/candidate/code", { email });
  const code = /^(\d{6}) is/.exec(sent.filter((m) => m.to === email && /^\d{6} is/.test(m.subject)).at(-1)!.subject)![1]!;
  const token = (await call(null, "POST", "/candidate/verify", { email, code, keep: true })).json().token as string;
  await call(token, "PUT", "/candidate/profile", { name: "Asha Rao", phone, details: {} });
  const docx = zipSync(
    {
      "[Content_Types].xml": strToU8('<Types><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/></Types>'),
      "word/document.xml": strToU8(`<w:document><w:body><w:p><w:r><w:t>Go and SQL ${email.split("@")[0]}</w:t></w:r></w:p></w:body></w:document>`),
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

/** Open the test signed in, answer, and hand it in. */
async function sit(token: string, id: string, answers: [string, string]) {
  const opened = await call(token, "POST", `/candidate/applications/${id}/test`, {});
  expect(opened.statusCode, opened.payload).toBe(200);
  const attempt = opened.json() as { token: string; attemptId: string };
  await settle();
  await call(attempt.token, "POST", "/attempts/me/answers", { questionId: "q1", answer: answers[0] });
  await call(attempt.token, "POST", "/attempts/me/answers", { questionId: "q2", answer: answers[1] });
  expect((await call(attempt.token, "POST", "/attempts/me/submit")).statusCode).toBe(200);
  await settle();
  return attempt;
}
const grade = async (attemptId: string) => {
  expect((await call(staff["owner"]!, "POST", `/attempts/${attemptId}/grade`)).statusCode).toBe(200);
  await settle();
};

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
  await addStaff(wiring.identity, beta, "owner@beta.test", "owner");
  await db.exec("SET ROLE parikshaa_app");
  staff["owner"] = await signIn(app, "owner@acme.test");
  staff["reviewer"] = await signIn(app, "reviewer@acme.test");
  staff["beta"] = await signIn(app, "owner@beta.test");
  company = (await wiring.identity.getOrganisation(acme))!.publicId;
  const exam = await call(staff["owner"]!, "POST", "/exams", {
    id: "java",
    title: "Java test",
    questions: [
      { id: "q1", kind: "mcq", stem: "2 + 2?", maxScore: 1, rubric: [], options: ["3", "4"], correctIndex: 1 },
      { id: "q2", kind: "mcq", stem: "3 + 3?", maxScore: 1, rubric: [], options: ["6", "5"], correctIndex: 0 },
    ],
    policy: { durationMs: HOUR, allowRevision: true, vivaTriggerRatio: 0.99, cutoff: { percent: 60 } },
  });
  expect(exam.statusCode, exam.payload).toBe(201);
});

afterEach(async () => {
  await app.close();
  await db.close();
});

describe("a job's online test", () => {
  it("is sent, opened signed in, handed in, marked, and its marks come back to the round", async () => {
    const j = await job();
    expect((await call(null, "GET", `/hire/public/jobs/${company}/${j.publicCode}`)).json().steps[0]).toMatchObject({ kind: "assessment", aiRule: "limited" });
    const asha = await candidate("asha@example.com");
    const id = await apply(asha, j.publicCode);
    expect((await mine(asha, id)).test).toBeNull();
    expect((await call(asha, "POST", `/candidate/applications/${id}/test`, {})).json().problems).toEqual(["no_test"]);

    expect((await act(j.id, "send-test", { ids: [id, "nobody"] })).json()).toEqual({ done: [id], refused: [{ id: "nobody", reason: "not_found" }], before: [] });
    expect((await act(j.id, "send-test", { ids: [id] })).json().refused).toEqual([{ id, reason: "already_sent" }]);
    const portal = await mine(asha, id);
    expect(portal.test).toEqual({ opensAt: new Date(T0).toISOString(), closesAt: new Date(T0 + 2 * DAY).toISOString(), minutes: 60, started: false });
    expect(portal.steps[0]).toMatchObject({ state: "your_turn", current: true, aiRule: "limited" });
    const brief = (await call(asha, "GET", `/candidate/applications/${id}/test`)).json();
    expect(brief).toMatchObject({ title: "Java test", started: false, questionCount: 2 });

    const { attemptId } = await sit(asha, id, ["1", "0"]);
    expect((await drawer(id)).results[0]).toMatchObject({ status: "done", score: null, attemptId, detail: { graded: false } });
    expect((await mine(asha, id)).test).toBeNull();
    expect((await call(asha, "POST", `/candidate/applications/${id}/test`, {})).json().problems).toEqual(["no_test"]);
    await grade(attemptId);
    const seen = await drawer(id);
    expect(seen.results[0]).toMatchObject({ status: "done", score: 100, detail: { graded: true, voided: false, qualified: true, minutes: 60 } });
    expect(seen.timeline.map((e: { kind: string }) => e.kind)).toEqual(["applied", "test_sent", "test_done"]);
    // Never a mark to the candidate, and nothing here moved them on.
    // Without the ids: a random one may hold any three digits (CI, 29 Dec 2026).
    const theirs = JSON.stringify(await mine(asha, id)).replace(/[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}/g, "");
    expect(theirs).not.toMatch(/score|100|qualified/);
    expect(seen.status).toBe("active");
  });

  it("gives the candidate their own part of the record, and tells them that the rest is the company's", async () => {
    const j = await job();
    const asha = await candidate("asha@example.com");
    const id = await apply(asha, j.publicCode);
    await act(j.id, "send-test", { ids: [id] });
    const { token, attemptId } = await sit(asha, id, ["1", "1"]);
    const own = (await call(token, "GET", "/attempts/me/ledger")).json();
    await grade(attemptId);
    sent.length = 0;
    const released = await call(staff["owner"]!, "POST", "/exams/java/results/release", { outcome: true });
    expect(released.statusCode, released.payload).toBe(202);
    await settle();
    expect(released.json().sent).toBe(0);

    const record = await call(token, "GET", "/attempts/me/ledger");
    expect(record.statusCode, record.payload).toBe(200);
    const ledger = record.json() as { head: string; length: number; note: string; entries: { seq: number; type: string; event: object; hash: string; withheld?: boolean }[] };
    // What they did stands as it was, entry by entry; the chain is as long as it is.
    const theirs = ledger.entries.filter((e) => e.withheld !== true);
    expect(theirs.map((e) => e.type)).toEqual(expect.arrayContaining(["attempt_started", "answer_submitted", "attempt_submitted"]));
    expect(theirs).toEqual(own.entries);
    expect(ledger.entries).toHaveLength(ledger.length);
    expect(ledger.entries.at(-1)!.hash).toBe(ledger.head);
    expect(ledger.entries.length).toBeGreaterThan(theirs.length);
    for (const e of ledger.entries.filter((x) => x.withheld === true)) expect(e).toMatchObject({ type: "withheld", event: null });
    expect(record.payload).not.toMatch(/question_scored|attempt_graded|"score"|"total"/);
    expect(ledger.note).toMatch(/Marks, .* are the company's/);

    const result = await call(token, "GET", "/attempts/me/result");
    expect(result.json()).toEqual({ released: false, note: expect.stringMatching(/are the company's/) });
    expect((await call(token, "GET", "/attempts/me/scorecard.pdf")).statusCode).toBe(409);
    expect((await call(token, "POST", "/attempts/me/rechecks", { questionId: "q2", reason: "I think that this is right" })).statusCode).toBe(409);

    const data = await call(token, "GET", "/attempts/me/data");
    expect(data.statusCode, data.payload).toBe(200);
    expect(data.json()).toMatchObject({ answers: [{ questionId: "q1", answer: "1" }, { questionId: "q2", answer: "1" }], note: expect.stringMatching(/are the company's/) });
    expect(data.payload).not.toMatch(/graded|score/);
    // Staff read it whole.
    expect((await call(staff["owner"]!, "GET", `/attempts/${attemptId}/review`)).json()).toMatchObject({ state: "graded", total: 1 });
  });

  it("marks itself a while after it is handed in, but waits for a person where an answer has to be read", async () => {
    const j = await job();
    const asha = await candidate("asha@example.com");
    const id = await apply(asha, j.publicCode);
    await act(j.id, "send-test", { ids: [id] });
    const { attemptId } = await sit(asha, id, ["1", "1"]);
    // It can still be given back, if they handed it in by mistake.
    clock += 14 * 60_000;
    expect(await wiring.hireTests.tick()).toEqual({ expired: 0, marked: 0 });
    clock += 60_000;
    expect(await Promise.all([wiring.hireTests.tick(), wiring.hireTests.tick()])).toEqual([{ expired: 0, marked: 1 }, { expired: 0, marked: 1 }]);
    await settle();
    expect((await drawer(id)).results[0]).toMatchObject({ status: "done", score: 50, detail: { graded: true, qualified: false } });
    expect(await asOwner(`SELECT actor_kind, detail FROM audit_log WHERE action = 'attempt.graded'`)).toEqual([{ actor_kind: "system", detail: { total: 1 } }]);
    expect(await wiring.hireTests.tick()).toEqual({ expired: 0, marked: 0 });
    // The people's own way to mark is refused now, as for any marked attempt.
    expect((await call(staff["owner"]!, "POST", `/attempts/${attemptId}/grade`)).statusCode).toBe(409);

    // Code with no tests is read by a model, which costs: nobody but a person asks for that.
    const read = await call(staff["owner"]!, "POST", "/exams", {
      id: "read",
      title: "Read by someone",
      questions: [
        { id: "q1", kind: "mcq", stem: "2 + 2?", maxScore: 1, rubric: [], options: ["3", "4"], correctIndex: 1 },
        { id: "q2", kind: "code", stem: "Find a duplicate.", maxScore: 10, rubric: [{ id: "r1", description: "Finds it", weight: 1 }], language: "python" },
      ],
      policy: { durationMs: HOUR, allowRevision: true, vivaTriggerRatio: 0.99 },
    });
    expect(read.statusCode, read.payload).toBe(201);
    const other = await job({}, "read");
    const second = await apply(asha, other.publicCode);
    await act(other.id, "send-test", { ids: [second] });
    await sit(asha, second, ["1", "print(1)"]);
    clock += HOUR;
    expect((await wiring.hireTests.tick()).marked).toBe(0);
    expect((await drawer(second)).results[0]).toMatchObject({ status: "done", score: null, detail: { graded: false, marking: "person" } });
    expect(await asOwner(`SELECT count(*)::int AS n FROM model_usage`)).toEqual([{ n: 0 }]);
  });

  it("opens for nobody but the applicant: not by a code, not for another candidate, and staff get no link to pass on", async () => {
    const j = await job();
    const asha = await candidate("asha@example.com");
    const ravi = await candidate("ravi@example.com");
    const id = await apply(asha, j.publicCode);
    await act(j.id, "send-test", { ids: [id] });
    const [{ id: invitation }] = (await asOwner(`SELECT id FROM invitations`)) as [{ id: string }];
    const byCode = await call(null, "POST", "/invitations/redeem", { code: new InviteCodes(TOKEN_SECRET).issue("acme", invitation) });
    expect([byCode.statusCode, byCode.json().error]).toEqual([409, "use_hire_portal"]);
    expect((await call(ravi, "POST", `/candidate/applications/${id}/test`, {})).statusCode).toBe(404);
    expect((await call(ravi, "GET", `/candidate/applications/${id}/test`)).statusCode).toBe(404);
    expect((await call(null, "POST", `/candidate/applications/${id}/test`, {})).statusCode).toBe(401);
    expect((await call(staff["owner"]!, "GET", "/exams/java/invitations/links.csv")).payload).not.toContain("invite=");
    expect((await call(staff["owner"]!, "POST", `/invitations/${invitation}/resend`, { channels: ["email"] })).statusCode).toBe(409);
    expect(await asOwner(`SELECT attempt_id FROM invitations`)).toEqual([{ attempt_id: null }]);
  });

  it("goes only to those in a test round, from staff who may start tests, for a round that has one", async () => {
    const none = await job({}, null);
    const asha = await candidate("asha@example.com");
    const id = await apply(asha, none.publicCode);
    expect((await act(none.id, "send-test", { ids: [id] })).json().problems).toEqual(["no_test"]);
    expect((await act(none.id, "send-test", { ids: [id] }, "reviewer")).statusCode).toBe(403);
    expect((await act(none.id, "send-test", { ids: [id] }, "beta")).statusCode).toBe(404);
    await act(none.id, "move", { ids: [id], to: "next" });
    expect((await act(none.id, "send-test", { ids: [id] })).json().refused).toEqual([{ id, reason: "not_in_test_round" }]);
  });

  it("counts the tests already out against what the company has bought, and says so to it, not to the candidate", async () => {
    const j = await job();
    const people = [];
    for (const n of ["one", "two"]) people.push(await apply(await candidate(`${n}@example.com`), j.publicCode));
    await asOwner(`INSERT INTO billing_accounts (org_id, mode, price_paise, credits) VALUES ('acme', 'prepaid', 10000, 1)`);
    const short = await act(j.id, "send-test", { ids: people });
    expect([short.statusCode, short.json().problems]).toEqual([409, ["out_of_credits"]]);
    expect((await act(j.id, "send-test", { ids: [people[0]!] })).json().done).toEqual([people[0]]);
    expect((await act(j.id, "send-test", { ids: [people[1]!] })).json().problems).toEqual(["out_of_credits"]);

    await asOwner(`UPDATE billing_accounts SET credits = 0`);
    const one = await candidate("one@example.com");
    const refused = await call(one, "POST", `/candidate/applications/${people[0]}/test`, {});
    expect(refused.statusCode).toBe(402);
    await call(one, "POST", `/candidate/applications/${people[0]}/test`, {});
    const timeline = (await drawer(people[0]!)).timeline.filter((e: { kind: string }) => e.kind === "test_blocked");
    expect(timeline).toHaveLength(1);
    expect(timeline[0].candidateVisible).toBe(false);
  });

  it("asks before the same test is sat for a second job: take the result, or sit it again for a reason", async () => {
    const first = await job();
    const second = await job({ title: "Platform engineer" });
    const asha = await candidate("asha@example.com");
    const a = await apply(asha, first.publicCode);
    await act(first.id, "send-test", { ids: [a] });
    const b = await apply(asha, second.publicCode);
    expect((await act(second.id, "send-test", { ids: [b] })).json()).toMatchObject({ done: [], before: [{ id: b, reason: "has_this_test", jobTitle: "Backend engineer" }] });
    expect((await act(second.id, `${b}/test-again`, { how: "reuse" })).json().problems).toEqual(["not_taken"]);
    const { attemptId } = await sit(asha, a, ["1", "1"]);
    await grade(attemptId);
    expect((await act(second.id, "send-test", { ids: [b] })).json().before).toEqual([{ id: b, reason: "took_this_test", jobTitle: "Backend engineer" }]);

    expect((await act(second.id, `${b}/test-again`, { how: "reuse" })).statusCode).toBe(200);
    expect((await drawer(b)).results[0]).toMatchObject({ status: "done", score: 50 });
    expect((await act(second.id, `${b}/test-again`, { how: "retake", reason: "again" })).json().problems).toEqual(["reason_needed"]);
    expect((await act(second.id, `${b}/test-again`, { how: "retake", reason: "Their power went out half way" })).statusCode).toBe(200);
    expect((await drawer(b)).results[0]).toMatchObject({ status: "invited", score: null });
    expect((await mine(asha, b)).test).toMatchObject({ started: false });
    const again = await sit(asha, b, ["1", "0"]);
    await grade(again.attemptId);
    expect([(await drawer(a)).results[0].score, (await drawer(b)).results[0].score]).toEqual([50, 100]);
    expect(await asOwner(`SELECT detail ->> 'reason' AS r FROM audit_log WHERE action = 'hire.retake'`)).toEqual([{ r: "Their power went out half way" }]);
  });

  it("runs out unopened, comes back with more days, and reminds no one who has begun", async () => {
    const j = await job();
    const asha = await candidate("asha@example.com");
    const id = await apply(asha, j.publicCode);
    await act(j.id, "send-test", { ids: [id] });
    const identity = new IdentityStore(sql);
    const messages = new HireMessages({ applications: new HireApplicationStore(sql, new DataKeys(DATA_KEY).records("hire")), identity, mailer: { send: async (m) => void sent.push(m) }, publicUrl: "https://app.test", now: () => clock });
    const mail = async (purpose: string) => {
      const rows = (await asOwner(`SELECT id, org_id AS "orgId", kind, subject, purpose, send_after FROM outbox WHERE purpose = $1 ORDER BY send_after`, [purpose])) as unknown as (OutboxItem & { send_after: Date })[];
      return rows;
    };
    const [first] = await mail("mail_test");
    expect(await messages.deliver(first!)).toBe("sent");
    expect(sent.at(-1)!.subject).toBe("Your test is ready: Backend engineer at Acme Fintech");
    expect(sent.at(-1)!.text).toContain("https://app.test/my");
    expect(sent.at(-1)!.text).not.toContain("invite=");
    const closing = await mail("mail_test_closing");
    expect(closing.map((c) => (T0 + 2 * DAY - c.send_after.getTime()) / HOUR)).toEqual([24, 3]);

    expect((await act(j.id, "nudge-test", { ids: [id] })).json().done).toEqual([id]);
    expect((await act(j.id, "nudge-test", { ids: [id] })).json()).toEqual({ done: [], refused: [{ id, reason: "not_waiting" }] });

    clock = T0 + 2 * DAY + HOUR;
    expect((await mine(asha, id)).test).toBeNull();
    expect(await wiring.hireTests.tick()).toEqual({ expired: 1, marked: 0 });
    staff["owner"] = await signIn(app, "owner@acme.test");
    expect((await drawer(id)).results[0].status).toBe("expired");
    expect((await mine(asha, id)).steps[0].state).toBe("not_moving_forward");
    expect((await act(j.id, "extend-test", { ids: [id], days: 3 })).json().done).toEqual([id]);
    expect((await mine(asha, id)).test).toMatchObject({ closesAt: new Date(clock + 3 * DAY).toISOString() });
    // The reminder written for the old closing time says nothing now.
    expect(await messages.deliver(closing[0]!)).toEqual({ skip: "The test closes at another time now" });

    await sit(asha, id, ["1", "0"]);
    expect(await messages.deliver((await mail("mail_test_extended"))[0]!)).toEqual({ skip: "The test has been opened, or has closed" });
    expect((await act(j.id, "extend-test", { ids: [id], days: 3 })).json().refused).toEqual([{ id, reason: "not_waiting" }]);
  });

  it("leaves with the application when it is erased, unless another application stands on it", async () => {
    const first = await job();
    const second = await job({ title: "Platform engineer" });
    const asha = await candidate("asha@example.com");
    const a = await apply(asha, first.publicCode);
    await act(first.id, "send-test", { ids: [a] });
    const { attemptId } = await sit(asha, a, ["1", "0"]);
    await grade(attemptId);
    const b = await apply(asha, second.publicCode);
    await act(second.id, `${b}/test-again`, { how: "reuse" });

    await wiring.hirePrivacy.eraseApplication("acme" as never, a, "retention");
    expect((await drawer(b)).results[0]).toMatchObject({ status: "done", score: 100 });
    expect(await asOwner(`SELECT name FROM invitations`)).toEqual([{ name: "Asha Rao" }]);

    await wiring.hirePrivacy.eraseApplication("acme" as never, b, "retention");
    expect(await asOwner(`SELECT name, email, phone, source, candidate_ref LIKE 'erased%' AS gone FROM invitations`)).toEqual([{ name: "", email: null, phone: null, source: null, gone: true }]);
    expect(await asOwner(`SELECT count(*)::int AS n FROM exam_ledger WHERE event ->> 'type' = 'data_erased'`)).toEqual([{ n: 1 }]);
    expect(await asOwner(`SELECT count(*)::int AS n FROM hire_round_results WHERE attempt_id IS NOT NULL OR invitation_id IS NOT NULL`)).toEqual([{ n: 0 }]);
  });

  it("leaves a test still being written until its time is over", async () => {
    const j = await job();
    const asha = await candidate("asha@example.com");
    const id = await apply(asha, j.publicCode);
    await act(j.id, "send-test", { ids: [id] });
    await call(asha, "POST", `/candidate/applications/${id}/test`, {});
    await wiring.hirePrivacy.eraseApplication("acme" as never, id, "account_deleted");
    expect(await wiring.hireTests.eraseLeft("acme" as never)).toBe(0);
    clock += 2 * HOUR;
    expect(await wiring.hireTests.eraseLeft("acme" as never)).toBe(1);
    expect(await wiring.hireTests.eraseLeft("acme" as never)).toBe(0);
  });
});
