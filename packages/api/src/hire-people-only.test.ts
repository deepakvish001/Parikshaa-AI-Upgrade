import type { PGlite } from "@electric-sql/pglite";
import type { FastifyInstance } from "fastify";
import { strToU8, zipSync } from "fflate";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { OutboxStore, pgliteExecutor, type SqlExecutor } from "@parikshaa/store";
import { DeliveryWorker, type EmailMessage } from "./delivery.js";
import { fakeModel } from "./fake-model.js";
import { addOrganisation, addStaff, bearer, freshDatabase, signIn, wire } from "./testing/harness.js";

/**
 * The notice's box, "have a person do all of this without AI" (docs/HIRE-V2.md §10 S8): for whoever ticks it nothing of a
 * job's test goes to an AI, not the answers, nor the photos, nor by a member of staff pressing a button.
 */
const T0 = Date.parse("2026-12-01T06:00:00Z");
let db: PGlite;
let sql: SqlExecutor;
let app: FastifyInstance;
let sent: EmailMessage[];
let handlers: Awaited<ReturnType<typeof wire>>["handlers"];
let owner: string;
let company: string;
/** What was sent to the model, call by call. */
let told: string[];
let job: { id: string; code: string };

type Method = "GET" | "POST" | "PUT" | "DELETE";
const call = (token: string | null, method: Method, url: string, payload?: object) => app.inject({ method, url, ...(token === null ? {} : { headers: bearer(token) }), ...(payload === undefined ? {} : { payload }) });
const ok = async (token: string | null, method: Method, url: string, payload?: object) => {
  const r = await call(token, method, url, payload);
  expect(r.statusCode, `${method} ${url}: ${r.payload.slice(0, 300)}`).toBeLessThan(300);
  return r.json();
};
const jpeg = (n: number) => `data:image/jpeg;base64,${Buffer.from([0xff, 0xd8, 0xff, 0xe0, ...Array<number>(200).fill(n)]).toString("base64")}`;

beforeEach(async () => {
  sent = [];
  told = [];
  db = await freshDatabase();
  sql = pgliteExecutor(db);
  const { client } = fakeModel({ rubricScore: 7 });
  const messages = client.messages as unknown as Record<string, (request: unknown) => unknown>;
  for (const way of ["create", "parse", "stream"]) {
    const real = messages[way]?.bind(messages);
    if (real !== undefined) messages[way] = (request) => (told.push(JSON.stringify(request)), real(request));
  }
  const wiring = await wire(sql, { client, mailer: { send: async (m) => void sent.push(m) }, now: () => T0 });
  app = wiring.app;
  handlers = wiring.handlers;
  const acme = await addOrganisation(wiring.identity, "acme", "Acme Fintech");
  await addStaff(wiring.identity, acme, "owner@acme.test", "owner");
  await db.exec("RESET ROLE");
  await sql.query(`UPDATE organisations SET verified_at = now(), verified_by = 'test'`, []);
  await db.exec("SET ROLE parikshaa_app");
  owner = await signIn(app, "owner@acme.test");
  company = (await wiring.identity.getOrganisation(acme))!.publicId;
  await ok(owner, "POST", "/exams", {
    id: "go",
    title: "Go test",
    questions: [
      { id: "q1", kind: "short", stem: "Binary search?", maxScore: 10, rubric: [{ id: "r1", description: "Halves", weight: 1 }], expectedPoints: ["halves"] },
      { id: "q2", kind: "mcq", stem: "2 + 2?", maxScore: 10, rubric: [], options: ["3", "4"], correctIndex: 1 },
    ],
    policy: { durationMs: 3_600_000, allowRevision: true, vivaTriggerRatio: 0, proctoring: { identity: true, snapshotEverySeconds: 60, browserEvents: true } },
  });
  const made = await ok(owner, "POST", "/hire/jobs", { title: "Go engineer", rounds: [{ kind: "assessment", title: "Test", config: { examId: "go", daysToComplete: 5 } }, { kind: "offer", title: "Offer", config: {} }] });
  job = { id: made.id, code: (await ok(owner, "POST", `/hire/jobs/${made.id}/publish`)).publicCode };
});
afterEach(async () => {
  await app.close();
  await db.close();
});

/** Applies, and hands in the test with photos taken. */
async function sat(email: string, aiOptOut: boolean): Promise<{ readonly id: string; readonly attemptId: string; readonly probe: string }> {
  await call(null, "POST", "/candidate/code", { email });
  const code = /^(\d{6}) is/.exec(sent.filter((m) => m.to === email).at(-1)!.subject)![1]!;
  const { token } = await ok(null, "POST", "/candidate/verify", { email, code });
  await ok(token, "PUT", "/candidate/profile", { name: "Asha Rao", phone: null, details: {} });
  const docx = zipSync({
    "[Content_Types].xml": strToU8('<Types><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/></Types>'),
    "word/document.xml": strToU8(`<w:document><w:body><w:p><w:r><w:t>Go, by ${email}</w:t></w:r></w:p></w:body></w:document>`),
  });
  await ok(token, "PUT", "/candidate/resume", { name: "cv.docx", file: Buffer.from(docx).toString("base64") });
  const page = await ok(null, "GET", `/hire/public/jobs/${company}/${job.code}`);
  const { id } = await ok(token, "POST", "/candidate/applications", { company, code: job.code, noticeHash: page.notice.hash, adult: true, aiOptOut });
  await ok(owner, "POST", `/hire/jobs/${job.id}/applications/send-test`, { ids: [id] });
  const door = `/candidate/applications/${id}/test`;
  const { notice } = await ok(token, "GET", door);
  const attempt = await ok(token, "POST", door, { ...(notice === null ? {} : { consent: { noticeVersion: notice.version } }), camera: true });
  await ok(attempt.token, "POST", "/attempts/me/identity", { selfie: jpeg(1), id: jpeg(2) });
  await ok(attempt.token, "POST", "/attempts/me/answers", { questionId: "q1", answer: "It halves the interval." });
  await ok(attempt.token, "POST", "/attempts/me/answers", { questionId: "q2", answer: "1" });
  const probe = (await call(attempt.token, "GET", "/attempts/me/probe?stream=0")).payload;
  await ok(attempt.token, "POST", "/attempts/me/submit");
  return { id, attemptId: attempt.attemptId, probe };
}
/** Tell Hire what has happened to a test, as the delivery worker does. */
const settle = async () => {
  const worker = new DeliveryWorker({ outbox: new OutboxStore(sql), handlers: { webhook: handlers.webhook }, now: () => Date.now() + 3_600_000 } as unknown as ConstructorParameters<typeof DeliveryWorker>[0]);
  while ((await worker.tick()) > 0);
};
const result = async (id: string) => (await settle(), await ok(owner, "GET", `/hire/applications/${id}`)).results[0] as { score: number | null; detail: Record<string, unknown> };

describe("someone who asked for people instead of AI", () => {
  it("has nothing of a test read by one: no question of its own, no marks, no photos compared", async () => {
    const asha = await sat("asha@example.com", true);
    expect(asha.probe).not.toContain("worst case");
    expect(told).toEqual([]);
    const compare = await call(owner, "POST", `/attempts/${asha.attemptId}/identity/compare`);
    expect([compare.statusCode, compare.json().error]).toEqual([409, "photos_not_agreed"]);
    await call(owner, "POST", "/exams/go/identity/compare", {});
    await ok(owner, "POST", `/attempts/${asha.attemptId}/grade`);
    await call(owner, "POST", "/exams/go/grade-submitted", {});
    expect(told).toEqual([]);
  });

  it("has no result until a person has read what they wrote, and then that person's", async () => {
    const asha = await sat("asha@example.com", true);
    await ok(owner, "POST", `/attempts/${asha.attemptId}/grade`);
    // An answer nobody has read yet is not a wrong one.
    expect(await result(asha.id)).toMatchObject({ score: null, detail: { graded: false, qualified: null, toMark: 1 } });
    const { jobId } = await ok(owner, "GET", `/hire/applications/${asha.id}`);
    const inList = async () => (await ok(owner, "GET", `/hire/jobs/${jobId}/applications`)).rows[0].current;
    expect(await inList()).toEqual({ status: "done", score: null, toMark: 1 });
    const marking = await ok(owner, "GET", "/exams/go/marking");
    expect(marking.items).toEqual([expect.objectContaining({ attemptId: asha.attemptId, questionId: "q1", reviewed: false })]);
    await ok(owner, "POST", "/exams/go/marking", { attemptId: asha.attemptId, questionId: "q1", score: 8 });
    expect(await result(asha.id)).toMatchObject({ score: 90, detail: { graded: true, toMark: 0 } });
    expect(await inList()).toEqual({ status: "done", score: 90 });
  });

  it("may be given nothing for an answer, read and marked so", async () => {
    const asha = await sat("asha@example.com", true);
    await ok(owner, "POST", `/attempts/${asha.attemptId}/grade`);
    await ok(owner, "POST", "/exams/go/marking", { attemptId: asha.attemptId, questionId: "q1", score: 0 });
    expect(await result(asha.id)).toMatchObject({ score: 50, detail: { graded: true, toMark: 0 } });
  });

  it("is told apart from everyone else, whose test goes as it always did", async () => {
    const ravi = await sat("ravi@example.com", false);
    expect(ravi.probe).toContain("worst case");
    await ok(owner, "POST", `/attempts/${ravi.attemptId}/grade`);
    await ok(owner, "POST", `/attempts/${ravi.attemptId}/identity/compare`);
    expect(told.length).toBeGreaterThanOrEqual(2);
    expect(await result(ravi.id)).toMatchObject({ score: 85, detail: { graded: true } });
  });
});
