import type { PGlite } from "@electric-sql/pglite";
import type { FastifyInstance } from "fastify";
import { strToU8, zipSync } from "fflate";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { OutboxStore, pgliteExecutor, type SqlExecutor } from "@parikshaa/store";
import type { EmailMessage } from "./delivery.js";
import { DeliveryWorker } from "./delivery.js";
import { fakeModel } from "./fake-model.js";
import { overall } from "./hire-overall.js";
import { addOrganisation, addStaff, bearer, freshDatabase, signIn, wire } from "./testing/harness.js";

/** The checks after a test, applicants compared, a job's report and the final check's papers (docs/HIRE-V2.md §3, §10 P7, P8, P15, M2, B37–B39; H5b). */

const T0 = Date.parse("2026-10-12T06:00:00Z");
const HOUR = 3_600_000;
const DAY = 24 * HOUR;

let db: PGlite;
let sql: SqlExecutor;
let app: FastifyInstance;
let wiring: Awaited<ReturnType<typeof wire>>;
let sent: EmailMessage[];
let model: ReturnType<typeof fakeModel>;
let clock: number;
let company: string;
const staff: Record<string, string> = {};
const ids: Record<string, string> = {};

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
  await call(token, "PUT", "/candidate/profile", { name: "Asha Rao", phone, details: phone === "9876543210" ? { experienceYears: 2 } : {} });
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

const CODE = `def find(values):
    seen = set()
    for position, value in enumerate(values):
        if value in seen:
            return position, value
        seen.add(value)
    return None

def total(values):
    result = 0
    for value in values:
        result = result + value * 2 - 1
    return result
`;
const OTHER = `import collections

class Finder:
    def __init__(self, items):
        self.counts = collections.Counter(items)

    def first(self):
        return next((k for k, n in self.counts.items() if n > 1), -1)

print(Finder([int(x) for x in input().split()]).first())
`;
const jpeg = (fill: number) => Buffer.concat([Buffer.from([0xff, 0xd8, 0xff, 0xe0]), Buffer.alloc(400, fill)]).toString("base64");

/** Open the test from a network and browser with these photos, do what is asked, answer, and hand it in. */
async function sit(token: string, id: string, o: { selfie: number; ip?: string; agent?: string; code?: string }) {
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
  await call(attempt.token, "POST", "/attempts/me/answers", { questionId: "q1", answer: "1" });
  await call(attempt.token, "POST", "/attempts/me/answers", { questionId: "code", answer: o.code ?? CODE });
  expect((await call(attempt.token, "POST", "/attempts/me/submit")).statusCode).toBe(200);
  await settle();
  return attempt;
}

beforeEach(async () => {
  clock = T0;
  model = fakeModel();
  sent = [];
  db = await freshDatabase();
  sql = pgliteExecutor(db);
  wiring = await wire(sql, { client: model.client, mailer: { send: async (m) => void sent.push(m) }, now: () => clock });
  app = wiring.app;
  const acme = await addOrganisation(wiring.identity, "acme", "Acme Fintech");
  const beta = await addOrganisation(wiring.identity, "beta", "Beta");
  await addStaff(wiring.identity, acme, "owner@acme.test", "owner");
  await addStaff(wiring.identity, acme, "reviewer@acme.test", "reviewer");
  ids["manager"] = await addStaff(wiring.identity, acme, "manager@acme.test", "hiring_manager");
  await addStaff(wiring.identity, acme, "other@acme.test", "hiring_manager");
  await addStaff(wiring.identity, beta, "owner@beta.test", "owner");
  await db.exec("SET ROLE parikshaa_app");
  staff["owner"] = await signIn(app, "owner@acme.test");
  for (const who of ["reviewer", "manager", "other"]) staff[who] = await signIn(app, `${who}@acme.test`);
  staff["beta"] = await signIn(app, "owner@beta.test");
  company = (await wiring.identity.getOrganisation(acme))!.publicId;
  const exam = await call(staff["owner"]!, "POST", "/exams", {
    id: "java",
    title: "Java test",
    questions: [
      { id: "q1", kind: "mcq", stem: "2 + 2?", maxScore: 1, rubric: [], options: ["3", "4"], correctIndex: 1 },
      { id: "code", kind: "code", stem: "Find a duplicate in an array.", maxScore: 10, rubric: [{ id: "r1", description: "Finds a duplicate", weight: 1 }], language: "python" },
    ],
    policy: { durationMs: HOUR, allowRevision: true, vivaTriggerRatio: 0.99, cutoff: { percent: 60 }, proctoring: { identity: true, snapshotEverySeconds: 60, browserEvents: true } },
  });
  expect(exam.statusCode, exam.payload).toBe(201);
});

afterEach(async () => {
  await app.close();
  await db.close();
});

const grade = async (attemptId: string) => {
  expect((await call(staff["owner"]!, "POST", `/attempts/${attemptId}/grade`)).statusCode).toBe(200);
  await settle();
};
const checks = async () => {
  let n = 0;
  for (let i = await wiring.hireChecks.tick(); i > 0; i = await wiring.hireChecks.tick()) n += i;
  return n;
};

describe("the checks after a test", () => {
  it("compare the photos by themselves, once, and say what was seen", async () => {
    model.script.identity = { idMatchesSelfie: "same", snapshots: [{ photo: 1, person: "different", otherPeople: false }], summary: "Someone else in photo 1." };
    const j = await job();
    const asha = await candidate("asha@example.com", "9876543210", "Go");
    const id = await apply(asha, j.publicCode);
    await act(j.id, "send-test", { ids: [id] });
    const { attemptId } = await sit(asha, id, { selfie: 1 });
    expect((await integrity(id)).coverage.face).toBe("not_run");
    expect(await checks()).toBe(1);
    expect(await integrity(id)).toMatchObject({ level: "review", coverage: { face: "flagged" }, reasons: [{ code: "face_check", severity: "warn", source: "ai", detail: "The AI compared the photos: Someone else answering in photo 1" }] });
    expect(await asOwner(`SELECT checked_by FROM identity_checks`)).toEqual([{ checked_by: "Parikshaa (automatic)" }]);
    // Marked later, it is not looked at again.
    await grade(attemptId);
    expect(await checks()).toBe(0);
  });

  it("never show the AI the photos of someone who asked for no AI, or was not told of it", async () => {
    const j = await job();
    const asha = await candidate("asha@example.com", "9876543210", "Go");
    const ravi = await candidate("ravi@example.com", "9876543211", "Rust");
    const page = (await call(null, "GET", `/hire/public/jobs/${company}/${j.publicCode}`)).json();
    expect(page.notice.en.join(" ")).toContain("compare them with each other and with your photo ID");
    const a = (await call(asha, "POST", "/candidate/applications", { company, code: j.publicCode, noticeHash: page.notice.hash, adult: true, aiOptOut: true })).json().id as string;
    const b = await apply(ravi, j.publicCode);
    await asOwner(`UPDATE hire_applications SET consent_version = 'hire-1' WHERE id = $1`, [b]);
    await act(j.id, "send-test", { ids: [a, b] });
    await sit(asha, a, { selfie: 1 });
    await sit(ravi, b, { selfie: 2 });
    expect(await asOwner(`SELECT count(*)::int AS n FROM outbox WHERE purpose = 'hire_face_check'`)).toEqual([{ n: 0 }]);
    clock += HOUR;
    await checks();
    expect(await asOwner(`SELECT count(*)::int AS n FROM identity_checks`)).toEqual([{ n: 0 }]);
  });

  it("compare the code of a job's applicants, and of nobody else's", async () => {
    const j = await job();
    const elsewhere = await job({ title: "Platform engineer" });
    const people = [];
    for (const [n, [where, code]] of ([[j, CODE], [j, CODE.replace(/values/g, "items").replace(/seen/g, "known")], [j, OTHER], [elsewhere, CODE]] as const).entries()) {
      const token = await candidate(`person${n}@example.com`, `987654321${n}`, `CV ${n}`);
      const id = await apply(token, where.publicCode);
      await act(where.id, "send-test", { ids: [id] });
      await sit(token, id, { selfie: n + 1, code });
      people.push(id);
    }
    const similar = async (id: string) => (await integrity(id)).coverage.similar_code;
    expect(await similar(people[0]!)).toBe("not_run");
    clock += HOUR;
    await checks();
    const first = await integrity(people[0]!);
    expect(first.reasons).toEqual([expect.objectContaining({ code: "similar_code", severity: "warn", source: "pattern", detail: "Code 100% alike with another applicant's of this job" })]);
    expect(await similar(people[1]!)).toBe("flagged");
    expect(await similar(people[2]!)).toBe("passed");
    // The only one of their job: there was nobody to compare them with.
    expect(await similar(people[3]!)).toBe("not_run");
  });
});

describe("an AI interview's room", () => {
  it("counts pastes, time away and speed, beside the transcript", async () => {
    await asOwner(`UPDATE organisations SET verified_at = now(), verified_by = 'test' WHERE id = 'acme'`);
    const j = await job({ rounds: [{ kind: "ai_interview", title: "Chat", config: { questions: 2, minutes: 20 } }, { kind: "offer", title: "Offer", config: {} }] });
    const asha = await candidate("asha@example.com", "9876543210", "Go");
    const id = await apply(asha, j.publicCode);
    await act(j.id, "send-ai-interview", { ids: [id] });
    await call(asha, "POST", `/candidate/applications/${id}/ai-interview/start`);
    const say = (text: string, signals?: object) => call(asha, "POST", `/candidate/applications/${id}/ai-interview/answer`, { text, ...(signals === undefined ? {} : { signals }) });
    clock += 10_000;
    expect((await say("x".repeat(500), { pastes: 0, pastedChars: 0, awayMs: 0 })).statusCode).toBe(200);
    clock += 60_000;
    await say("y".repeat(300), { pastes: 1, pastedChars: 300, awayMs: 40_000 });
    clock += 60_000;
    await say("A short one", { pastes: 0, pastedChars: 0, awayMs: 1_000 });
    expect((await say("Bad", { pastes: -1, pastedChars: 0, awayMs: 0 })).statusCode).toBe(400);
    expect((await say("The last")).json().status).toBe("done");
    const seen = await integrity(id);
    expect(codes(seen)).toEqual(["ai_paste", "ai_away", "ai_fast"]);
    expect(seen.reasons.map((r: { detail: string }) => r.detail)).toEqual([
      "Pasted 300 characters into answers of the AI interview",
      "Away from the AI interview's page for 41 seconds in all",
      "An answer in the AI interview was written at 50 characters a second, faster than people type",
    ]);
    const [{ id: ai }] = (await asOwner(`SELECT id FROM ai_interviews`)) as [{ id: string }];
    expect((await call(staff["owner"]!, "GET", `/ai-interviews/${ai}`)).json().transcriptIntact).toBe(true);
    await wiring.hirePrivacy.eraseApplication("acme" as never, id, "retention");
    expect(await asOwner(`SELECT count(*)::int AS n FROM ai_interview_signals`)).toEqual([{ n: 0 }]);
  });
});

describe("the marks over a whole job", () => {
  it("are the mean of the rounds that have some, by weight, with a company's own weights before ours", () => {
    const rounds = [{ id: "s", kind: "screen", config: {} }, { id: "t", kind: "assessment", config: {} }, { id: "i", kind: "interview", config: { weight: 60 } }, { id: "f", kind: "final_check", config: {} }] as const;
    const of = (scores: Record<string, number>, screen: number | null = null) => overall(rounds, (id) => scores[id], screen);
    expect(of({})).toBeNull();
    expect(of({ f: 100 })).toBeNull();
    expect(of({ t: 70 })).toBe(70);
    expect(of({ t: 70 }, 40)).toBe(60);
    expect(of({ t: 70, i: 80, f: 0 }, 40)).toBe(70);
  });
});

describe("deciding between applicants", () => {
  it("shows them side by side, with the final check's papers and the job's report", async () => {
    const j = await job();
    const asha = await candidate("asha@example.com", "9876543210", "Go");
    const ravi = await candidate("ravi@example.com", "9876543211", "Rust");
    const a = await apply(asha, j.publicCode);
    clock += 60_000;
    const b = await apply(ravi, j.publicCode);
    const other = await job({ title: "Designer", rounds: [{ kind: "screen", title: "Screening", config: {} }, { kind: "offer", title: "Offer", config: {} }] });
    const c = await apply(ravi, other.publicCode);
    const papers = (id: string, who = "owner") => call(staff[who]!, "GET", `/hire/applications/${id}/final-check`);
    expect((await papers(a)).json()).toMatchObject({ name: "Asha Rao", test: null });
    await act(j.id, "send-test", { ids: [a] });
    clock += DAY;
    const { attemptId } = await sit(asha, a, { selfie: 1 });
    await grade(attemptId);

    const compare = (ids: string[], who = "owner") => call(staff[who]!, "GET", `/hire/jobs/${j.id}/compare?ids=${ids.join(",")}`);
    const both = await compare([b, a]);
    expect(both.statusCode, both.payload).toBe(200);
    const [second, first] = both.json().applicants;
    expect(first).toMatchObject({ id: a, name: "Asha Rao", overall: expect.any(Number), rounds: [{ title: "Online test", status: "done", score: expect.any(Number) }, { title: "Offer", status: null }], integrity: { level: "not_checked", signs: [] } });
    expect(first.integrity.passed).toContain("same_photo");
    expect(second).toMatchObject({ id: b, overall: null, experienceYears: null });
    expect(first.experienceYears).toBe(2);
    expect(both.payload).not.toMatch(/example\.com|98765/);
    expect((await call(staff["owner"]!, "GET", `/hire/jobs/${j.id}/applications`)).json().rows.map((r: { overall: number | null }) => r.overall)).toEqual([first.overall, null]);
    expect((await drawer(a)).overall).toBe(first.overall);
    // Screening has no mark of its own: the AI's reading of the resume is its mark.
    const d = await apply(asha, other.publicCode);
    await asOwner(`INSERT INTO hire_screenings (org_id, application_id, status, score, recommendation) VALUES ('acme', $1, 'done', 81, 'advance')`, [d]);
    const screened = (await call(staff["owner"]!, "GET", `/hire/jobs/${other.id}/compare?ids=${c},${d}`)).json().applicants;
    expect(screened.map((x: { rounds: { kind: string; score: number | null }[] }) => x.rounds.find((r) => r.kind === "screen")!.score)).toEqual([null, 81]);
    expect((await compare([a])).json().problems).toEqual(["applications"]);
    expect((await compare([a, c])).statusCode).toBe(404);
    expect((await compare([a, b], "beta")).statusCode).toBe(404);

    const seen = (await papers(a)).json();
    expect(seen.test).toMatchObject({ attemptId, code: [{ question: "Find a duplicate in an array.", language: "python", source: CODE }] });
    const photo = await call(staff["owner"]!, "GET", `/attempts/${attemptId}/proctoring/photos/${seen.test.photos.selfie}`);
    expect(photo.rawPayload.toString("base64")).toBe(jpeg(1));
    expect((await papers(a, "beta")).statusCode).toBe(404);

    await act(j.id, "move", { ids: [a], to: "next" });
    await act(j.id, "reject", { ids: [b], rejectReason: "skills", mail: false });
    const report = (await call(staff["owner"]!, "GET", `/hire/jobs/${j.id}/report`)).json();
    expect(report).toMatchObject({
      applied: 2,
      byStatus: { active: 1, rejected: 1 },
      rounds: [{ title: "Online test", reached: 2, passed: 1, waiting: 0, rejected: 1, medianDays: 1 }, { title: "Offer", reached: 1, passed: 0, waiting: 1, rejected: 0, medianDays: null }],
      sources: [{ source: "link", tag: null, applied: 2, offered: 0, hired: 0, far: 1 }],
      farRound: "Offer",
      medianDaysToLive: null,
      signs: { cases: expect.any(Number), decided: 0 },
      skills: [],
      offers: { made: 0 },
      medianDaysToHire: null,
      rejectReasons: { skills: 1 },
    });
    expect(JSON.stringify(report)).not.toMatch(/Asha|example/);
    expect((await call(staff["beta"]!, "GET", `/hire/jobs/${j.id}/report`)).statusCode).toBe(404);
  });

  it("reports the days to a live interview, how far each source gets, the cases, and the parts of the test against what was asked for", async () => {
    const q = (id: string) => ({ id, kind: "mcq", stem: `${id}?`, maxScore: 1, rubric: [], options: ["a", "b"], correctIndex: 1 });
    const made = await call(staff["owner"]!, "POST", "/exams", {
      id: "parts",
      title: "In parts",
      questions: [],
      sections: [{ id: "maps", title: "Hash maps", pool: [q("m1"), q("m2")], pick: 2 }, { id: "tests", title: "Testing", pool: [q("t1")], pick: 1 }],
      policy: { durationMs: HOUR, allowRevision: true, vivaTriggerRatio: 0.99, cutoff: { percent: 40, sections: { maps: 60 } } },
    });
    expect(made.statusCode, made.payload).toBe(201);
    const rounds = [
      { kind: "assessment", title: "Online test", config: { examId: "parts", daysToComplete: 2, aiRule: "off" } },
      { kind: "interview", title: "Talk", config: { questions: 3 } },
      { kind: "offer", title: "Offer", config: {} },
    ];
    const j = await job({ rounds });
    const [a, b] = [await apply(await candidate("asha@example.com"), j.publicCode), await apply(await candidate("ravi@example.com", "9876543211", "Rust"), j.publicCode)];
    const read = async () => (await call(staff["owner"]!, "GET", `/hire/jobs/${j.id}/report`)).json();
    expect(await read()).toMatchObject({ farRound: "Talk", sources: [{ applied: 2, far: 0 }], medianDaysToLive: null, signs: { cases: 0, decided: 0 }, skills: [] });
    const marks = (id: string, maps: number, tests: number | null) =>
      asOwner(`UPDATE hire_round_results SET status = 'done', score = 50, exam_id = 'parts', detail = $2 WHERE application_id = $1`, [id, JSON.stringify({ sections: [{ title: "Hash maps", percent: maps }, { title: "Testing", percent: tests }] })]);
    await marks(a, 50, 100);
    await marks(b, 0, null);
    await asOwner(`INSERT INTO hire_integrity (org_id, application_id, level, verdict) VALUES ('acme', $1, 'high', NULL), ('acme', $2, 'review', 'genuine') ON CONFLICT (org_id, application_id) DO UPDATE SET level = EXCLUDED.level, verdict = EXCLUDED.verdict`, [a, b]);
    clock += 3 * DAY;
    const moved = await act(j.id, "move", { ids: [b], to: "next" });
    expect(moved.statusCode, moved.payload).toBe(200);
    expect(await read()).toMatchObject({
      sources: [{ applied: 2, far: 1 }],
      medianDaysToLive: 3,
      signs: { cases: 2, decided: 1 },
      skills: [{ title: "Hash maps", people: 2, percent: 25, need: 60 }, { title: "Testing", people: 1, percent: 100, need: null }],
    });
    // Another test in the round: what was made of the old one's parts is not said of it.
    await asOwner(`UPDATE hire_rounds SET config = config || '{"examId": "java"}' WHERE id = $1`, [j.rounds[0]!.id]);
    expect((await read()).skills).toEqual([]);
  });
});

describe("the final check's papers for a hiring manager (B47)", () => {
  it("open for an applicant of their own job once they reach the final check: its photos, and no other", async () => {
    const j = await job({
      managers: [ids["manager"]!],
      rounds: [
        { kind: "assessment", title: "Online test", config: { examId: "java", daysToComplete: 2, aiRule: "off" } },
        { kind: "final_check", title: "Final check", config: { minutes: 15 } },
        { kind: "offer", title: "Offer", config: {} },
      ],
    });
    const asha = await candidate("asha@example.com", "9876543210", "Go");
    const a = await apply(asha, j.publicCode);
    await act(j.id, "send-test", { ids: [a] });
    const { attemptId } = await sit(asha, a, { selfie: 1 });
    await grade(attemptId);
    const get = (who: string, what = "") => call(staff[who]!, "GET", `/hire/applications/${a}/final-check${what}`);
    expect((await get("manager")).json().problems).toEqual(["not_in_final_check"]);
    // The test itself is theirs to read as soon as it is sat, by the application and not by the attempt's own address.
    const read = (who: string, what = "", application = a, attempt = attemptId) => call(staff[who]!, "GET", `/hire/applications/${application}/tests/${attempt}${what}`);
    const test = await read("manager");
    expect(test.statusCode, test.payload).toBe(200);
    expect(test.json()).toMatchObject({ report: { result: { state: "graded" } }, watched: { snapshots: [expect.anything()] }, playback: [], assists: [] });
    const shot = test.json().watched.snapshots[0].id as string;
    expect((await read("manager", `/photos/${shot}`)).rawPayload.toString("base64")).toBe(jpeg(5));
    expect((await read("manager", "/photos/none")).statusCode).toBe(404);
    for (const who of ["other", "beta"]) for (const what of ["", `/photos/${shot}`]) expect((await read(who, what)).statusCode, `${who} ${what}`).toBe(404);
    for (const url of ["report", "playback", "proctoring", "review", `proctoring/photos/${shot}`]) expect((await call(staff["manager"]!, "GET", `/attempts/${attemptId}/${url}`)).statusCode, url).toBe(403);
    const early = (await get("owner")).json().test.photos.selfie as string;
    expect((await get("manager", `/photos/${early}`)).statusCode).toBe(409);

    await act(j.id, "move", { ids: [a], to: "next" }, "manager");
    const papers = await get("manager");
    expect(papers.statusCode, papers.payload).toBe(200);
    const { photos, code } = papers.json().test;
    expect(code).toHaveLength(1);
    for (const id of [photos.selfie, photos.id, ...photos.during]) expect((await get("manager", `/photos/${id}`)).statusCode).toBe(200);
    const selfie = await get("manager", `/photos/${photos.selfie}`);
    expect([selfie.headers["content-type"], selfie.rawPayload.toString("base64")]).toEqual(["image/jpeg", jpeg(1)]);

    // Not by the attempt's own address, not a photo of someone else's test, and not a manager of another job.
    expect((await call(staff["manager"]!, "GET", `/attempts/${attemptId}/proctoring/photos/${photos.selfie}`)).statusCode).toBe(403);
    expect((await call(staff["manager"]!, "GET", `/attempts/${attemptId}/report`)).statusCode).toBe(403);
    const ravi = await candidate("ravi@example.com", "9876543211", "Rust");
    const b = await apply(ravi, j.publicCode);
    await act(j.id, "send-test", { ids: [b] });
    const hisTest = (await sit(ravi, b, { selfie: 2 })).attemptId;
    // An attempt is read under its own application alone.
    expect((await read("manager", "", a, hisTest)).statusCode).toBe(404);
    expect((await read("manager", "", b, hisTest)).statusCode).toBe(200);
    const his = (await call(staff["owner"]!, "GET", `/hire/applications/${b}/final-check`)).json().test.photos.selfie as string;
    expect((await get("manager", `/photos/${his}`)).statusCode).toBe(404);
    for (const what of ["", `/photos/${photos.selfie}`]) for (const who of ["other", "beta"]) expect((await get(who, what)).statusCode, `${who} ${what}`).toBe(404);
  }, 30_000);
});
