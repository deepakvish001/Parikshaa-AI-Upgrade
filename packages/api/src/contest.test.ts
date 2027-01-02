import type Anthropic from "@anthropic-ai/sdk";
import type { PGlite } from "@electric-sql/pglite";
import type { FastifyInstance } from "fastify";
import { afterAll, beforeAll, describe, expect, it, vi } from "vitest";
import { DEVICE_HEADER, attemptId as toAttemptId, candidateId, examId as toExamId, orgId, type CodeQuestion, type CodeTest, type Exam } from "@parikshaa/core";
import { MAX_TESTS, RunnerUnavailable, type CodeRunner, type RunRequest, type RunResult } from "@parikshaa/runner";
import { MemoryBlobs, PracticeStore, pgliteExecutor, type IdentityStore } from "@parikshaa/store";
import type { EmailMessage } from "./delivery.js";
import type { ContestServices } from "./contest-wiring.js";
import { GUARDIAN_LINK_MS, weightedPoints } from "./contest.js";
import { InviteCodes } from "./invite-codes.js";
import type { ExamService } from "./service.js";
import type { Actor } from "./staff-auth.js";
import { TestSets } from "./test-sets.js";
import { addOrganisation, addStaff, bearer, enrolTotp, freshDatabase, signIn, TOKEN_SECRET, wire } from "./testing/harness.js";
import { getDocumentProxy } from "unpdf";

/**
 * A proctored contest from the console's draft to the published results (docs/learn/CONTEST.md §2, §5, §9.5; lane
 * C1a): set up, problems copied from the private practice pool under random ids, checked, scheduled; a Learn learner
 * registers, enters the lobby through the exam's consent, sees nothing before the start, then Runs and Submits; the
 * judge stops at the first failure and tells nothing of a hidden test; the exam's own routes refuse the contest; the
 * board ranks; publishing waits on pairs and identities. Runs as `parikshaa_app`, so row-level security is live.
 */

const START = Date.parse("2026-12-20T10:00:00Z");
const END = Date.parse("2026-12-20T12:00:00Z");
let now = START - 2 * 60 * 60_000;
const SITE = "/practice/nit-practice";

/** What the judge was asked, newest last. */
const asked: RunRequest[] = [];
/** What was emailed. */
const mailed: EmailMessage[] = [];
/** While true, the judge is down: every program is refused as a busy judge's would be. */
let judgeDown = false;
/** While true, every test passes whatever the source says (a rejudge that changes verdicts). */
let allPass = false;
/**
 * A runner that judges by what the source says: COMPILE_ERROR does not compile; WRONG_AT_<n> fails test n (the number in
 * its id: s1, h2, …, sample-1; else its place) and every one after it; anything else passes. It runs every test it is given, as Judge0 would: the service applies the stop rule.
 * It refuses what the real runner refuses (runner/src/server.ts): more than 100 tests without a stop rule's wallMs.
 */
const runner: CodeRunner = {
  run: async (request: RunRequest): Promise<RunResult> => {
    if (judgeDown) throw new RunnerUnavailable("The judge is down");
    if (request.tests.length > MAX_TESTS && request.stop?.wallMs === undefined) throw new RunnerUnavailable("The code runner answered 400: At most 100 tests, or 4000 with a stop rule's wallMs", 400);
    asked.push(request);
    if (request.source.includes("COMPILE_ERROR")) return { compiled: false, compileOutput: "error: expected ';'" };
    const failAt = allPass ? undefined : /WRONG_AT_(\d+)/.exec(request.source)?.[1];
    return {
      compiled: true,
      tests: request.tests.map((t, i) => ({
        id: t.id,
        status: failAt !== undefined && (Number(/\d+$/.exec(t.id)?.[0] ?? i + 1) >= Number(failAt)) ? ("wrong_answer" as const) : ("passed" as const),
        timeMs: 123 + i,
        memoryKb: 5000 + i,
        stdout: `printed ${t.input}`,
        stderr: "",
      })),
    };
  },
};

const sample = (n: number): CodeTest => ({ id: `s${n}`, input: `sample-input-${n}`, expected: `sample-output-${n}`, hidden: false, weight: 1 });
const hidden = (n: number): CodeTest => ({ id: `h${n}`, input: `HIDDEN-INPUT-${n}`, expected: `HIDDEN-OUTPUT-${n}`, hidden: true, weight: 1 });

const codeQuestion = (id: string, tests: readonly CodeTest[] | null, stored?: CodeQuestion["storedTests"]): CodeQuestion => ({
  id: id as never,
  kind: "code",
  stem: `Solve ${id}.`,
  maxScore: 100,
  rubric: [],
  language: "python",
  languages: ["python", "cpp"],
  limits: { timeMs: 3000, timeMsByLanguage: { python: 3000, cpp: 1000 } },
  aiAssist: true,
  ...(tests === null ? {} : { tests }),
  ...(stored === undefined ? {} : { storedTests: stored }),
});

describe("a proctored contest, from its draft to its published results", () => {
  let db: PGlite;
  let app: FastifyInstance;
  let identity: IdentityStore;
  let service: ExamService;
  let contests: ContestServices;
  let owner = "";
  let ownerOneStep = "";
  let invigilator = "";
  let recruiter = "";
  let learnerA = "";
  let learnerB = "";
  let learnerC = "";
  let learnerD = "";
  let learnerE = "";
  let contestId = "";
  let examId = "";
  let attemptToken = "";
  let attemptId = "";
  /** The guardian's notice as Chitra's guardian agreed to it. */
  let guardianNotice = { version: 0, hash: "" };
  const problems: Record<string, string> = {};
  const blobs = new MemoryBlobs();

  /** The device id each attempt's token entered with: its requests carry it, as the tab does (the session lock, §5.9). */
  const devices = new Map<string, string>();
  const withDevice = (token: string): Record<string, string> => {
    const device = devices.get(token);
    return device === undefined ? {} : { [DEVICE_HEADER]: device };
  };
  const call = async (method: string, url: string, token: string | null, body?: object, headers: Record<string, string> = {}) => {
    const device = token === null ? undefined : devices.get(token);
    const res = await app.inject({
      method: method as "GET",
      url,
      headers: { ...(token === null ? {} : bearer(token)), ...(device === undefined ? {} : { [DEVICE_HEADER]: device }), ...headers },
      ...(body === undefined ? {} : { payload: body }),
    });
    const deviceId = (body as { deviceId?: unknown } | undefined)?.deviceId;
    if (typeof deviceId === "string" && res.statusCode < 300) {
      const entered = (res.json() as { attemptToken?: unknown }).attemptToken;
      if (typeof entered === "string") devices.set(entered, deviceId);
    }
    return res;
  };
  const ok = async <T = Record<string, unknown>>(method: string, url: string, token: string | null, body?: object, status = 200): Promise<T> => {
    const res = await call(method, url, token, body);
    expect(res.statusCode, `${method} ${url} ${res.payload}`).toBe(status);
    return (res.payload === "" ? null : res.json()) as T;
  };
  const refused = async (method: string, url: string, token: string | null, body: object | undefined, status: number, error: string) => {
    const res = await call(method, url, token, body);
    expect(res.statusCode, `${method} ${url} ${res.payload}`).toBe(status);
    expect(res.json(), `${method} ${url}`).toMatchObject({ error });
  };
  /** Read as the database's owner (no row-level security), then back to the application's role. */
  const asOwner = async <T>(text: string, params: unknown[] = []): Promise<T[]> => {
    await db.exec(`RESET ROLE`);
    try {
      return (await db.query<T>(text, params)).rows;
    } finally {
      await db.exec(`SET ROLE parikshaa_app`);
    }
  };
  const ownerActor = (): Actor => ({ kind: "user", id: "owner", orgId: orgId("org-a"), role: "owner", name: "Owner", email: "owner@nit.test" }) as Actor;

  beforeAll(async () => {
    db = await freshDatabase();
    const sql = pgliteExecutor(db);
    ({ app, identity, service, contests } = await wire(sql, { client: {} as unknown as Anthropic, runner, now: () => now, testBlobs: blobs, mailer: { send: async (m) => void mailed.push(m) } }));
    const org = await addOrganisation(identity, "org-a", "NIT Trichy");
    await addStaff(identity, org, "owner@nit.test", "owner");
    await addStaff(identity, org, "owner2@nit.test", "owner");
    await addStaff(identity, org, "invigilator@nit.test", "invigilator");
    await addStaff(identity, org, "recruiter@nit.test", "recruiter");
    await db.exec(`UPDATE organisations SET integrity_min_reviewers = 1 WHERE id = 'org-a'`);
    await db.exec(`SET ROLE parikshaa_app`);
    owner = await signIn(app, "owner@nit.test");
    ownerOneStep = await signIn(app, "owner2@nit.test");
    invigilator = await signIn(app, "invigilator@nit.test");
    recruiter = await signIn(app, "recruiter@nit.test");
    await enrolTotp(app, owner, now);
    await ok("PUT", "/practice-admin/site", owner, { slug: "nit-practice", title: "NIT Practice", welcome: "", open: true });
    await ok("PUT", "/privacy", owner, { controllerName: "NIT Trichy", grievanceName: "Grievance Officer", grievanceEmail: "grievance@nit.test", purpose: "To run proctored contests fairly.", retentionDays: 365 });
    for (const [name, email] of [
      ["Asha", "asha@example.com"],
      ["Bala", "bala@example.com"],
      ["Chitra", "chitra@example.com"],
      ["Dev", "dev@example.com"],
      ["Esha", "esha@example.com"],
    ] as const) {
      const signup = await ok<{ token: string }>("POST", `${SITE}/signup`, null, { name, email, password: "a long enough password" }, 201);
      if (name === "Asha") learnerA = signup.token;
      else if (name === "Bala") learnerB = signup.token;
      else if (name === "Chitra") learnerC = signup.token;
      else if (name === "Dev") learnerD = signup.token;
      else learnerE = signup.token;
    }
    await db.exec(`RESET ROLE`);
    await db.exec(`UPDATE learners SET email_verified_at = now()`);
    await db.exec(`SET ROLE parikshaa_app`);

    // The private pool: A inline (one sample, two hidden), B with 150 tests kept in storage; P published.
    const practice = new PracticeStore(sql);
    const stored = await new TestSets({ blobs, inlineMax: 1024 }).keep(org, [sample(1), ...Array.from({ length: 149 }, (_, i) => hidden(i + 2))]);
    expect("storedTests" in stored).toBe(true);
    const add = async (slug: string, question: CodeQuestion, published: boolean) =>
      (await practice.addProblem(org, { slug, title: slug.toUpperCase(), question, difficulty: "easy", tags: [], editorial: "", fromBank: null, position: 0, published })).id;
    problems["A"] = await add("two-sum-private", codeQuestion("two-sum-private", [sample(1), hidden(2), hidden(3)]), false);
    problems["B"] = await add("big-tests", codeQuestion("big-tests", null, "storedTests" in stored ? stored.storedTests : undefined), false);
    problems["P"] = await add("published-one", codeQuestion("published-one", [sample(1), hidden(2)]), true);
    // Private when a contest takes it, published on Learn afterwards.
    problems["L"] = await add("later-public", codeQuestion("later-public", [sample(1), hidden(2)]), false);
  });

  afterAll(async () => {
    await app.close();
    await db.close();
  });

  it("is set up from the console: a draft, problems from the private pool under random ids, each checked", async () => {
    const draft = await ok<{ id: string; examId: string; state: string; checklist: { item: string; ok: boolean }[] }>(
      "POST",
      "/contests",
      owner,
      { slug: "december-cup", title: "December Cup", startsAt: new Date(START).toISOString(), endsAt: new Date(END).toISOString(), preset: "strict", languages: ["python", "cpp"] },
      201,
    );
    contestId = draft.id;
    examId = draft.examId;
    expect(draft.state).toBe("draft");
    expect(draft.checklist.find((c) => c.item === "problems")?.ok).toBe(false);
    // A contest's exam is not in the exam list.
    const exams = await ok<{ exams: { id: string }[] }>("GET", "/exams", owner);
    expect(exams.exams.map((e) => e.id)).not.toContain(examId);

    // A rated contest refuses a published problem: it could have been solved on Learn already.
    await refused("POST", `/contests/${contestId}/problems`, owner, { problems: [{ problemId: problems["P"], letter: "A", points: 100 }] }, 409, "problem_public");
    const view = await ok<{ problems: { letter: string; questionId: string; title: string; testCount: number }[] }>("POST", `/contests/${contestId}/problems`, owner, {
      problems: [
        { problemId: problems["A"], letter: "A", points: 100 },
        { problemId: problems["B"], letter: "B", points: 200 },
      ],
    });
    expect(view.problems.map((p) => [p.letter, p.title, p.testCount])).toEqual([
      ["A", "TWO-SUM-PRIVATE", 3],
      ["B", "BIG-TESTS", 150],
    ]);
    for (const p of view.problems) {
      expect(p.questionId).toMatch(/^q_[A-Za-z0-9_-]{22}$/);
      expect(p.questionId).not.toContain("two-sum");
    }

    // A problem with tests is enough: no reference run is asked before scheduling (owner, 16 Dec).
    const draftView = await ok<{ checklist: { item: string; ok: boolean }[] }>("GET", `/contests/${contestId}`, owner);
    expect(draftView.checklist.find((c) => c.item === "problems_tested")?.ok).toBe(true);
    expect(draftView.checklist.map((c) => c.item)).not.toContain("problems_checked");

    // A reference on every test: B's 150 stored tests reach the runner, at each language's own time limit, in requests of
    // at most 100 (no stop rule: a check runs every test, and the runner takes more than 100 only with a wallMs).
    asked.length = 0;
    const checkB = await ok<{ passed: number; total: number; checkedAt: string | null; cases: { number: number; status: string }[] }>("POST", `/contests/${contestId}/problems/B/check`, owner, { language: "cpp", source: "int main() {}" });
    expect(checkB).toMatchObject({ passed: 150, total: 150 });
    expect(checkB.checkedAt).not.toBeNull();
    expect(asked.map((r) => r.tests.length)).toEqual([100, 50]);
    expect(asked.flatMap((r) => r.tests.map((t) => t.id))).toEqual(Array.from({ length: 150 }, (_, i) => (i === 0 ? "s1" : `h${i + 1}`)));
    expect(checkB.cases.map((c) => c.status)).toEqual(Array.from({ length: 150 }, () => "passed"));
    expect(asked.at(-1)!.limits?.timeMs).toBe(1000);
    // A failure in the second part is found where it is.
    const lateFail = await ok<{ passed: number; checkedAt: string | null; cases: { number: number; status: string }[] }>("POST", `/contests/${contestId}/problems/B/check`, owner, { language: "cpp", source: "WRONG_AT_140" });
    expect(lateFail.passed).toBe(139);
    expect(lateFail.cases.find((c) => c.status !== "passed")?.number).toBe(140);
    expect(lateFail.checkedAt).toBeNull();
    await ok("POST", `/contests/${contestId}/problems/A/check`, owner, { language: "python", source: "print(1)" });
    expect(asked.at(-1)!.limits?.timeMs).toBe(3000);
    const failing = await ok<{ passed: number; checkedAt: string | null }>("POST", `/contests/${contestId}/problems/A/check`, owner, { language: "python", source: "WRONG_AT_3" });
    expect(failing.passed).toBe(2);
    expect(failing.checkedAt).toBeNull();
  });

  it("is scheduled by a person with two-step sign-in, and its window set from the lobby's opening", async () => {
    await refused("POST", `/contests/${contestId}/schedule`, ownerOneStep, undefined, 403, "two_factor_required");
    await refused("POST", `/contests/${contestId}/schedule`, invigilator, undefined, 403, "forbidden");
    const scheduled = await ok<{ state: string; lobbyOpensAt: string }>("POST", `/contests/${contestId}/schedule`, owner);
    expect(scheduled.state).toBe("scheduled");
    expect(scheduled.lobbyOpensAt).toBe(new Date(START - 30 * 60_000).toISOString());
    // The exam's own window route refuses it: it is the contest's.
    await refused("PUT", `/exams/${examId}/window`, owner, { opensAt: new Date(START).toISOString(), closesAt: new Date(END).toISOString(), hardClose: true }, 409, "managed_by_contest");
  });

  it("lets a learner register by a name of their own, unique in the contest, against the rules they read", async () => {
    const list = await ok<{ contests: { slug: string; mine: unknown }[] }>("GET", `${SITE}/proctored-contests`, learnerA);
    expect(list.contests.map((c) => c.slug)).toEqual(["december-cup"]);
    const brief = await ok<{ rulesVersion: string; problems: { letter: string; title: string | null }[]; notice: { hash: string } | null; eligibility: { eligible: boolean } }>(
      "GET",
      `${SITE}/proctored-contests/december-cup`,
      learnerA,
    );
    expect(brief.problems).toEqual([
      { letter: "A", points: 100, title: null },
      { letter: "B", points: 200, title: null },
    ]);
    expect(brief.eligibility.eligible).toBe(true);
    await refused("POST", `${SITE}/proctored-contests/december-cup/registration`, learnerA, { displayName: "Asha K", adult: true, rulesVersion: "0".repeat(64) }, 409, "rules_changed");
    const mine = await ok<{ state: string; displayName: string }>("POST", `${SITE}/proctored-contests/december-cup/registration`, learnerA, { displayName: "Asha K", adult: true, rulesVersion: brief.rulesVersion }, 201);
    expect(mine).toMatchObject({ state: "registered", displayName: "Asha K" });
    await refused("POST", `${SITE}/proctored-contests/december-cup/registration`, learnerB, { displayName: "asha k", adult: true, rulesVersion: brief.rulesVersion }, 409, "name_taken");
    await refused("POST", `${SITE}/proctored-contests/december-cup/registration`, learnerB, { displayName: "\u202eBala", adult: true, rulesVersion: brief.rulesVersion }, 422, "invalid_name");
    await ok("POST", `${SITE}/proctored-contests/december-cup/registration`, learnerB, { displayName: "Bala", adult: true, rulesVersion: brief.rulesVersion }, 201);
    await ok("POST", `${SITE}/proctored-contests/december-cup/check`, learnerA, { ok: true, items: [{ key: "camera", status: "pass" }], browser: "Chrome 131", screenWidth: 1440, latencyMs: 40, uploadKbps: 5000 }, 204);
  });

  it("lets a learner under 18 in only once a guardian agrees, on their own page, from a link sent to them (§12.2)", async () => {
    const brief = await ok<{ rulesVersion: string }>("GET", `${SITE}/proctored-contests/december-cup`, learnerC);
    await refused("POST", `${SITE}/proctored-contests/december-cup/registration`, learnerC, { displayName: "Chitra", adult: false, rulesVersion: brief.rulesVersion }, 422, "birth_year_required");
    const mine = await ok<{ guardian: { required: boolean; state: string } | null }>("POST", `${SITE}/proctored-contests/december-cup/registration`, learnerC, { displayName: "Chitra", adult: false, birthYear: 2011, rulesVersion: brief.rulesVersion }, 201);
    expect(mine.guardian).toMatchObject({ required: true, state: "none" });
    // By email alone: a phone would wait for a message nobody sends.
    await refused("POST", `${SITE}/proctored-contests/december-cup/guardian`, learnerC, { channel: "phone", contact: "+919999999999", guardianName: "Meena" }, 400, "invalid_request");
    // The learner's own address, or another learner's, is not a guardian's.
    await refused("POST", `${SITE}/proctored-contests/december-cup/guardian`, learnerC, { channel: "email", contact: "chitra@example.com", guardianName: "Me" }, 422, "guardian_contact_is_learner");
    await refused("POST", `${SITE}/proctored-contests/december-cup/guardian`, learnerC, { channel: "email", contact: "asha@example.com", guardianName: "Asha" }, 422, "guardian_contact_is_learner");
    mailed.length = 0;
    const asked = await ok<{ state: string; contactMasked: string; notice: { version: number; hash: string } }>("POST", `${SITE}/proctored-contests/december-cup/guardian`, learnerC, { channel: "email", contact: "parent@example.com", guardianName: "Meena" }, 201);
    expect(asked).toMatchObject({ state: "pending", contactMasked: "p…@example.com" });
    expect(mailed.map((m) => m.to)).toEqual(["parent@example.com"]);
    const token = /\/contest\/guardian\/([A-Za-z0-9._~-]+)/.exec(mailed[0]!.text)![1]!;
    // A made-up link, or one used wrong, is refused; the right one shows whose request it is.
    await refused("GET", `${SITE}/guardian-consent/${token.split(".")[0]}.notTheRightOneAtAllxx`, null, undefined, 404, "invalid_link");
    const page = await ok<{ state: string; learnerName: string; displayName: string; notice: { version: number; hash: string } }>("GET", `${SITE}/guardian-consent/${token}`, null);
    expect(page).toMatchObject({ state: "pending", learnerName: "Chitra", displayName: "Chitra" });
    await refused("POST", `${SITE}/guardian-consent/${token}/agree`, null, { noticeVersion: page.notice.version, noticeHash: "e".repeat(64), guardian: true }, 409, "notice_changed");
    const agreed = await ok<{ state: string }>("POST", `${SITE}/guardian-consent/${token}/agree`, null, { noticeVersion: page.notice.version, noticeHash: page.notice.hash, guardian: true });
    expect(agreed.state).toBe("given");
    guardianNotice = page.notice;
    expect(await ok("GET", `${SITE}/proctored-contests/december-cup/guardian`, learnerC)).toMatchObject({ state: "given" });
    await refused("POST", `${SITE}/guardian-consent/${token}/refuse`, null, undefined, 409, "decided");
  });

  it("enters the lobby through the contest's notice: consent commits to its hash, and nothing opens before the start", async () => {
    const enter = { deviceId: "device-asha-1", camera: true };
    await refused("POST", `${SITE}/proctored-contests/december-cup/enter`, learnerA, enter, 403, "lobby_closed");
    now = START - 20 * 60_000;
    const asking = await call("POST", `${SITE}/proctored-contests/december-cup/enter`, learnerA, enter);
    expect(asking.statusCode, asking.payload).toBe(409);
    const notice = (asking.json() as { error: string; notice: { version: number; hash: string; contest: { lines: string[]; hi: { lines: string[] } } } }).notice;
    expect(asking.json()).toMatchObject({ error: "consent_required" });
    // A Strict contest's notice is lane C1c's (contest-wiring.ts): it names the screen pictures and the one reviewer this
    // organisation has, in English and Hindi, and the consent below commits to that hash.
    expect(notice.contest.lines.some((l) => /screen/i.test(l))).toBe(true);
    expect(notice.contest.hi.lines.length).toBe(notice.contest.lines.length);
    await refused("POST", `${SITE}/proctored-contests/december-cup/enter`, learnerA, { ...enter, consent: { noticeVersion: notice.version, noticeHash: "f".repeat(64) } }, 409, "consent_required");
    const entered = await ok<{ attemptToken: string; attemptId: string; revealAt: string; endsAt: string; resumed: boolean }>("POST", `${SITE}/proctored-contests/december-cup/enter`, learnerA, {
      ...enter,
      consent: { noticeVersion: notice.version, noticeHash: notice.hash },
    });
    attemptToken = entered.attemptToken;
    attemptId = entered.attemptId;
    expect(entered).toMatchObject({ resumed: false, revealAt: new Date(START).toISOString(), endsAt: new Date(END).toISOString() });
    // The consent in the ledger is to the contest's notice, by its hash.
    const ledger = await service.ledger(ownerActor(), toAttemptId(attemptId));
    const consent = ledger.map((e) => e.event).find((e) => e.type === "consent_given");
    expect(consent).toMatchObject({ noticeHash: notice.hash });
    // Entering again resumes the same attempt.
    expect(await ok("POST", `${SITE}/proctored-contests/december-cup/enter`, learnerA, enter)).toMatchObject({ attemptId, resumed: true });
    // Once in the lobby, no withdrawing.
    await refused("DELETE", `${SITE}/proctored-contests/december-cup/registration`, learnerA, undefined, 409, "lobby_open");

    // Chitra, under 18, enters with her guardian's consent given: it is on her attempt's own chain, by its notice's hash.
    const chitra = await ok<{ attemptId: string }>("POST", `${SITE}/proctored-contests/december-cup/enter`, learnerC, {
      deviceId: "device-chitra-1",
      camera: true,
      consent: { noticeVersion: notice.version, noticeHash: notice.hash },
    });
    const chain = (await service.ledger(ownerActor(), toAttemptId(chitra.attemptId))).map((e) => e.event);
    expect(chain.find((e) => e.type === "guardian_consent_given")).toMatchObject({ noticeVersion: guardianNotice.version, noticeHash: guardianNotice.hash, channel: "email" });
    // Once: entering again does not record it twice.
    await ok("POST", `${SITE}/proctored-contests/december-cup/enter`, learnerC, { deviceId: "device-chitra-1", camera: true });
    expect((await service.ledger(ownerActor(), toAttemptId(chitra.attemptId))).filter((e) => e.event.type === "guardian_consent_given")).toHaveLength(1);
    expect(await service.projection(ownerActor(), toAttemptId(chitra.attemptId))).toMatchObject({ guardianConsent: { noticeHash: guardianNotice.hash } });

    // Before the start: letters and points only, and the same 403 for a right and a wrong question id.
    const view = await ok<{ started: boolean; problems: { letter: string; question: unknown }[] }>("GET", "/attempts/me/contest", attemptToken);
    expect(view.started).toBe(false);
    expect(view.problems.map((p) => [p.letter, p.question])).toEqual([
      ["A", null],
      ["B", null],
    ]);
    const exam = await ok<{ exam: { questions: unknown[] } }>("GET", "/attempts/me", attemptToken);
    expect(exam.exam.questions).toEqual([]);
    const realId = (await asOwner<{ question_id: string }>(`SELECT question_id FROM exam_contest_problems WHERE contest_id = $1 AND letter = 'A'`, [contestId]))[0]!.question_id;
    for (const id of [realId, "q_notarealquestionidxxxx"]) await refused("PUT", `/attempts/me/drafts/${id}`, attemptToken, { answer: "x" }, 403, "contest_not_started");
    await refused("POST", "/attempts/me/contest/run", attemptToken, { letter: "A", language: "python", source: "print(1)" }, 403, "contest_not_started");
    await refused("POST", "/attempts/me/contest/run", attemptToken, { letter: "Z", language: "python", source: "print(1)" }, 403, "contest_not_started");
  });

  it("refuses the exam's own code, answer, assistant and probe routes on a contest attempt, and the exam's own mutators", async () => {
    const realId = (await asOwner<{ question_id: string }>(`SELECT question_id FROM exam_contest_problems WHERE contest_id = $1 AND letter = 'A'`, [contestId]))[0]!.question_id;
    const routes: [string, string, object | undefined][] = [
      ["POST", "/attempts/me/run", { questionId: realId, language: "python", source: "print(1)" }],
      ["POST", "/attempts/me/code/submit", { questionId: realId, language: "python", source: "print(1)" }],
      ["POST", "/attempts/me/answers", { questionId: realId, answer: "x" }],
      ["POST", "/attempts/me/assist", { questionId: realId, prompt: "help", code: null }],
      ["GET", `/attempts/me/code/${realId}/submissions`, undefined],
      ["GET", "/attempts/me/probe?stream=0", undefined],
    ];
    for (const [method, url, body] of routes) {
      const res = await call(method, url, attemptToken, body);
      expect(res.statusCode, `${method} ${url} ${res.payload}`).toBe(409);
      expect(res.json(), url).toMatchObject({ error: "use_contest_route" });
    }
    // The exam side: its lab, results, links, grading, reopening, and replacing it.
    await refused("PUT", `/exams/${examId}/lab`, owner, { networks: [], startTogether: false }, 409, "managed_by_contest");
    await refused("POST", `/exams/${examId}/results/release`, owner, { outcome: false, dryRun: true }, 409, "managed_by_contest");
    await refused("GET", `/exams/${examId}/invitations/links.csv`, owner, undefined, 409, "managed_by_contest");
    await refused("POST", `/attempts/${attemptId}/grade`, owner, undefined, 409, "managed_by_contest");
    await refused("POST", `/attempts/${attemptId}/reopen`, owner, { minutes: 10, reason: "Asked to reopen it" }, 409, "managed_by_contest");
    const exam = await ok<Record<string, unknown>>("GET", `/exams/${examId}`, owner);
    await refused("POST", "/exams", owner, exam, 409, "managed_by_contest");
    // Its invitations: importing more, and sending or revoking a learner's, are the contest's own.
    const invitationId = (await asOwner<{ invitation_id: string }>(`SELECT invitation_id FROM contest_registrations WHERE attempt_id = $1`, [attemptId]))[0]!.invitation_id;
    await refused("POST", `/exams/${examId}/invitations/import`, owner, { csv: "ref,name,email\nx1,Ravi,ravi@example.com\n", dryRun: true }, 409, "managed_by_contest");
    await refused("POST", `/invitations/${invitationId}/resend`, owner, { channels: ["email"] }, 409, "managed_by_contest");
    await refused("POST", `/invitations/${invitationId}/revoke`, owner, undefined, 409, "managed_by_contest");
    // The open redeem route: a contest's invitation opens only through its lobby.
    const code = new InviteCodes(TOKEN_SECRET).issue("org-a", invitationId);
    await refused("POST", "/invitations/redeem", null, { code }, 409, "use_contest_entry");
  });

  it("opens the problems at the start, judges on every test, stops at the first failure, and tells nothing of a hidden test", async () => {
    now = START + 5 * 60_000;
    const view = await ok<{ started: boolean; problems: { letter: string; question: { stem: string } | null; submitsLeft: number }[] }>("GET", "/attempts/me/contest", attemptToken);
    expect(view.started).toBe(true);
    expect(view.problems[0]!.question?.stem).toBe("Solve two-sum-private.");
    const payload = JSON.stringify(view);
    for (const leak of ["HIDDEN-INPUT", "HIDDEN-OUTPUT", "storedTests", "\"aiAssist\":true", "\"tests\""]) expect(payload).not.toContain(leak);

    const run = await ok<{ compiled: boolean; results: { input: string }[] }>("POST", "/attempts/me/contest/run", attemptToken, { letter: "A", language: "python", source: "print(1)" });
    expect(run.results.map((r) => r.input)).toEqual(["sample-input-1"]);

    asked.length = 0;
    const wrong = await ok<Record<string, unknown>>("POST", "/attempts/me/contest/submit", attemptToken, { letter: "A", language: "python", source: "WRONG_AT_2" });
    expect(wrong).toMatchObject({ verdict: "wrong_answer", firstFailed: 2, passed: 1, total: 3, queued: false, penaltyMinutes: 20, maxTimeBucket: null, maxMemoryBucket: null });
    expect(asked.at(-1)!.stop).toMatchObject({ afterFailures: 1 });
    const told = JSON.stringify(wrong);
    // Hidden test 2's time (124 ms) and memory (5001 KB) as values: not in a random id's digits.
    for (const leak of ["HIDDEN-INPUT", "HIDDEN-OUTPUT", "printed HIDDEN", ":124", ":5001"]) expect(told).not.toContain(leak);
    expect((wrong["samples"] as { input: string }[]).map((s) => s.input)).toEqual(["sample-input-1"]);
    expect(wrong).not.toHaveProperty("statuses");

    // One in the judge at a time: a pending one refuses the next.
    await asOwner(
      `INSERT INTO contest_submissions (org_id, id, contest_id, attempt_id, letter, question_id, at, language, code_sha256, verdict) VALUES ('org-a', 'held', $1, $2, 'B', 'q', now(), 'cpp', $3, 'pending')`,
      [contestId, attemptId, "a".repeat(64)],
    );
    await refused("POST", "/attempts/me/contest/submit", attemptToken, { letter: "A", language: "python", source: "print(1)" }, 409, "judging");
    await db.exec(`RESET ROLE`);
    await db.query(`DELETE FROM contest_submissions WHERE id = 'held'`);
    await db.exec(`SET ROLE parikshaa_app`);

    now = START + 12 * 60_000;
    const accepted = await ok<Record<string, unknown>>("POST", "/attempts/me/contest/submit", attemptToken, { letter: "A", language: "python", source: "print(1)" });
    // What the tests took, hidden ones too, is told once they all pass.
    expect(accepted).toMatchObject({ verdict: "accepted", passed: 3, total: 3, penaltyMinutes: null, maxTimeBucket: 100, maxMemoryBucket: 4 });
    await refused("POST", "/attempts/me/contest/submit", attemptToken, { letter: "A", language: "java", source: "x" }, 409, "language_not_offered");
    const compileError = await ok<Record<string, unknown>>("POST", "/attempts/me/contest/submit", attemptToken, { letter: "B", language: "cpp", source: "COMPILE_ERROR" });
    expect(compileError).toMatchObject({ verdict: "compile_error", compileOutput: "error: expected ';'" });

    const own = await ok<{ submissions: { letter: string; verdict: string; firstFailed?: number | null }[] }>("GET", "/attempts/me/contest/submissions", attemptToken);
    expect(own.submissions.map((s) => [s.letter, s.verdict])).toEqual([
      ["B", "compile_error"],
      ["A", "accepted"],
      ["A", "wrong_answer"],
    ]);
    expect(JSON.stringify(own)).not.toContain("timesMs");
  });

  it("keeps the contest's report, results, attempts, similarity and exam from a key and a recruiter on the exam's older routes too (§5.1)", async () => {
    const keyOf = async (role: string) => (await ok<{ secret: string }>("POST", "/api-keys", owner, { name: `${role} key`, role }, 201)).secret;
    const reviewerKey = await keyOf("reviewer");
    const recruiterKey = await keyOf("recruiter");
    const reads = [
      `/attempts/${attemptId}/report`,
      `/attempts/${attemptId}/review`,
      `/exams/${examId}/results`,
      `/exams/${examId}/results.csv`,
      `/exams/${examId}/attempts`,
      `/exams/${examId}/similarity`,
      `/exams/${examId}`,
      // Every other staff route that names the exam or the attempt: the staff gate's rule, not each route's.
      `/exams/${examId}/invitations`,
      `/exams/${examId}/live`,
      `/exams/${examId}/seats`,
      `/exams/${examId}/marking`,
      `/exams/${examId}/proxy-report`,
      `/exams/${examId}/window`,
      `/attempts/${attemptId}/proctoring`,
      `/attempts/${attemptId}/scorecard.pdf`,
    ];
    for (const [who, token] of [
      ["recruiter", recruiter],
      ["reviewer key", reviewerKey],
      ["recruiter key", recruiterKey],
      ["viewer key", await keyOf("viewer")],
    ] as const) {
      for (const url of reads) {
        const res = await call("GET", url, token);
        expect(res.statusCode, `${who} GET ${url} ${res.payload}`).toBe(403);
        for (const leak of ["asha@example.com", "WRONG_AT", "HIDDEN-INPUT", "Asha"]) expect(res.payload, `${who} GET ${url}`).not.toContain(leak);
      }
    }
    // A key is told why: a contest is people's, in the console.
    const keyed = await call("GET", `/attempts/${attemptId}/report`, reviewerKey);
    expect(keyed.json()).toMatchObject({ error: "forbidden", message: expect.stringContaining("run by people in the console") });

    // A person who sees contests reads them in the console; the files that leave go from Contests, Downloads.
    const report = await ok<{ candidate: { email: string | null } }>("GET", `/attempts/${attemptId}/report`, owner);
    expect(report.candidate.email).toBe("asha@example.com");
    await ok("GET", `/attempts/${attemptId}/review`, owner);
    await ok("GET", `/exams/${examId}/attempts`, owner);
    await ok("GET", `/exams/${examId}/similarity`, owner);
    const invited = await ok<{ invitations: { email: string | null }[] }>("GET", `/exams/${examId}/invitations`, owner);
    expect(invited.invitations.map((i) => i.email)).toContain("asha@example.com");
    // An invigilator sees contests: the live view and the seats are theirs.
    await ok("GET", `/exams/${examId}/live`, invigilator);
    await refused("GET", `/exams/${examId}/results.csv`, owner, undefined, 409, "managed_by_contest");
    await refused("GET", `/exams/${examId}/results.xlsx`, owner, undefined, 409, "managed_by_contest");
    await refused("GET", `/attempts/${attemptId}/report.pdf`, owner, undefined, 409, "managed_by_contest");
    await refused("POST", `/attempts/${attemptId}/report-link`, owner, { days: 7 }, 409, "managed_by_contest");
  });

  it("counts Submits in the database, one count for every API process; a busy judge leaves one waiting; Runs share the judge budget", async () => {
    // A second API process on the same database: limits and caches of its own, the same counts.
    const second = await wire(pgliteExecutor(db), { client: {} as unknown as Anthropic, runner, now: () => now, testBlobs: blobs, mailer: { send: async (m) => void mailed.push(m) } });
    const onSecond = (url: string, body: object) => second.app.inject({ method: "POST", url, headers: { ...bearer(attemptToken), ...withDevice(attemptToken) }, payload: body });
    try {
      // A guardian who has agreed is not asked again, and the answer does not say whose an address is.
      for (const contact of ["asha@example.com", "nobody@example.com"]) {
        const again = await second.app.inject({ method: "POST", url: `${SITE}/proctored-contests/december-cup/guardian`, headers: bearer(learnerC), payload: { channel: "email", contact, guardianName: "Mum" } });
        expect([again.statusCode, again.json().error]).toEqual([409, "already_given"]);
      }

      // B has one Submit from the first process; at most three: a second and a third here, and a fourth is refused.
      await asOwner(`UPDATE exam_contests SET max_submits_per_problem = 3 WHERE id = $1`, [contestId]);
      const compileError = { letter: "B", language: "cpp", source: "COMPILE_ERROR" };
      expect((await onSecond("/attempts/me/contest/submit", compileError)).json()).toMatchObject({ verdict: "compile_error", submitsLeft: 1 });
      expect((await onSecond("/attempts/me/contest/submit", compileError)).json()).toMatchObject({ verdict: "compile_error", submitsLeft: 0 });
      const over = await onSecond("/attempts/me/contest/submit", compileError);
      expect(over.statusCode, over.payload).toBe(429);
      expect(over.json()).toMatchObject({ error: "too_many_runs" });
      const view = await ok<{ problems: { letter: string; submitsLeft: number }[] }>("GET", "/attempts/me/contest", attemptToken);
      expect(view.problems.find((p) => p.letter === "B")?.submitsLeft).toBe(0);

      // The judge down: the Submit is committed and waits, timed as now; the next is refused while it waits.
      judgeDown = true;
      const waiting = await onSecond("/attempts/me/contest/submit", { letter: "A", language: "python", source: "WRONG_AT_1" });
      expect(waiting.statusCode, waiting.payload).toBe(200);
      expect(waiting.json()).toMatchObject({ verdict: "pending", queued: true });
      const held = (waiting.json() as { submissionId: string }).submissionId;
      const busy = await onSecond("/attempts/me/contest/submit", { letter: "A", language: "python", source: "print(1)" });
      expect(busy.statusCode, busy.payload).toBe(409);
      expect(busy.json()).toMatchObject({ error: "judging" });
      // Back up: a rejudge judges it from the code in the ledger.
      judgeDown = false;
      expect(await ok("POST", `/contests/${contestId}/problems/A/rejudge`, owner, { reason: "The judge was down", submissionId: held }, 202)).toEqual({ queued: 1 });
      let verdict = "pending";
      for (let i = 0; i < 50 && verdict === "pending"; i++) {
        await new Promise((r) => setTimeout(r, 20));
        verdict = (await ok<{ submissions: { submissionId: string; verdict: string }[] }>("GET", "/attempts/me/contest/submissions?letter=A", attemptToken)).submissions.find((s) => s.submissionId === held)!.verdict;
      }
      expect(verdict).toBe("wrong_answer");

      // The judge budget: the submissions' runner time, and the Runs' too.
      await asOwner(
        `INSERT INTO contest_submissions (org_id, id, contest_id, attempt_id, letter, question_id, at, language, code_sha256, verdict, runner_ms, judged_at)
         VALUES ('org-a', 'budget', $1, $2, 'B', 'q', now(), 'cpp', $3, 'compile_error', $4, now())`,
        [contestId, attemptId, "b".repeat(64), 20 * 60_000],
      );
      const run = { letter: "A", language: "python", source: "print(1)" };
      const spent = await onSecond("/attempts/me/contest/run", run);
      expect(spent.statusCode, spent.payload).toBe(429);
      expect(spent.json()).toMatchObject({ error: "judge_budget_spent" });
      // 100 ms of it left, with the attempt's other submissions' time.
      await asOwner(
        `UPDATE contest_submissions SET runner_ms = $2 - (SELECT coalesce(sum(runner_ms), 0) FROM contest_submissions WHERE attempt_id = $3 AND id <> 'budget')
          WHERE id = 'budget' AND contest_id = $1`,
        [contestId, 20 * 60_000 - 100, attemptId],
      );
      expect((await onSecond("/attempts/me/contest/run", run)).statusCode).toBe(200);
      // That Run's 123 ms took it past the budget.
      expect((await onSecond("/attempts/me/contest/run", run)).json()).toMatchObject({ error: "judge_budget_spent" });
    } finally {
      judgeDown = false;
      await asOwner(`DELETE FROM contest_submissions WHERE id = 'budget' AND contest_id = $1`, [contestId]);
      await asOwner(`UPDATE exam_contests SET max_submits_per_problem = 50 WHERE id = $1`, [contestId]);
      await second.app.close();
    }
  });

  it("tells a judge's error when a problem's stored tests cannot be read, and never holds the attempt's next Submit (§5.5.1)", async () => {
    // A process that keeps no test set in memory, and B's stored tests changed under it: their hash no longer matches.
    const third = await wire(pgliteExecutor(db), { client: {} as unknown as Anthropic, runner, now: () => now, testBlobs: blobs, testCacheBytes: 0, mailer: { send: async (m) => void mailed.push(m) } });
    const onThird = (method: string, url: string, token: string, body?: object) =>
      third.app.inject({ method: method as "POST", url, headers: { ...bearer(token), ...withDevice(token) }, ...(body === undefined ? {} : { payload: body }) });
    const kept = new Map(blobs.objects);
    try {
      for (const key of blobs.objects.keys()) blobs.objects.set(key, Buffer.from("not the tests that were kept"));
      const broken = await onThird("POST", "/attempts/me/contest/submit", attemptToken, { letter: "B", language: "cpp", source: "int main() {}" });
      expect(broken.statusCode, broken.payload).toBe(200);
      expect(broken.json()).toMatchObject({ verdict: "judge_error", queued: false });
      const brokenId = (broken.json() as { submissionId: string }).submissionId;
      // A rejudge while they still cannot be read: a judge's error again, never left pending.
      expect((await onThird("POST", `/contests/${contestId}/problems/B/rejudge`, owner, { reason: "Storage was down", submissionId: brokenId })).statusCode).toBe(202);
      let verdict = "pending";
      for (let i = 0; i < 50 && verdict === "pending"; i++) {
        await new Promise((r) => setTimeout(r, 20));
        verdict = (await ok<{ submissions: { submissionId: string; verdict: string }[] }>("GET", "/attempts/me/contest/submissions?letter=B", attemptToken)).submissions.find((s) => s.submissionId === brokenId)!.verdict;
      }
      expect(verdict).toBe("judge_error");
      // Nothing is pending: the attempt's next Submit is judged, not refused with 409 judging.
      for (const [key, bytes] of kept) blobs.objects.set(key, bytes);
      const next = await onThird("POST", "/attempts/me/contest/submit", attemptToken, { letter: "B", language: "cpp", source: "COMPILE_ERROR" });
      expect(next.statusCode, next.payload).toBe(200);
      expect(next.json()).toMatchObject({ verdict: "compile_error" });
    } finally {
      for (const [key, bytes] of kept) blobs.objects.set(key, bytes);
      await third.app.close();
    }
  });

  it("ranks the board: a solve at its minute and the penalty of the wrong try before it; compile errors cost nothing", async () => {
    const board = await ok<{ rows: { displayName: string; rank: number; solved: number; penalty: number; me: boolean }[]; mine: { rank: number } | null; frozen: boolean; rated: boolean; version: string }>(
      "GET",
      "/attempts/me/contest/board",
      attemptToken,
    );
    expect(board.frozen).toBe(false);
    // Rated: no "Unrated" badge on this board.
    expect(board.rated).toBe(true);
    expect(board.rows.map((r) => [r.displayName, r.rank, r.solved, r.penalty, r.me])).toEqual([
      ["Asha K", 1, 1, 32, true],
      ["Chitra", 2, 0, 0, false],
    ]);
    expect(board.mine?.rank).toBe(1);
    const staff = await ok<{ rows: { learnerEmail: string; solved: number }[]; version: string }>("GET", `/contests/${contestId}/board`, owner);
    // The public board's version is a mark alone: none of the counts and verdicts behind the staff's.
    expect(board.version).toMatch(/^[\w-]{22}$/);
    expect(staff.version.split(".")).toHaveLength(8);
    expect(staff.rows.map((r) => [r.learnerEmail, r.solved])).toEqual([
      ["asha@example.com", 1],
      ["chitra@example.com", 0],
    ]);

    // Staff read the code and every test's time; a void takes the solve off the board.
    const subs = await ok<{ submissions: { id: string; verdict: string; timesMs: number[] | null }[] }>("GET", `/contests/${contestId}/submissions?letter=A`, owner);
    const acceptedId = subs.submissions.find((s) => s.verdict === "accepted")!.id;
    const detail = await ok<{ source: string; cases: { number: number; visible: boolean; timeMs: number | null }[] }>("GET", `/contests/${contestId}/submissions/${acceptedId}`, owner);
    expect(detail.source).toBe("print(1)");
    expect(detail.cases.map((c) => [c.number, c.visible, c.timeMs])).toEqual([
      [1, true, 123],
      [2, false, 124],
      [3, false, 125],
    ]);
    await ok("POST", `/contests/${contestId}/submissions/${acceptedId}/void`, owner, { reason: "Copied from a shared file" }, 204);
    const after = await ok<{ rows: { solved: number }[] }>("GET", "/attempts/me/contest/board", attemptToken);
    expect(after.rows.map((r) => r.solved)).toEqual([0, 0]);
    const judge = await ok<{ pending: number }>("GET", `/contests/${contestId}/judge`, owner);
    expect(judge.pending).toBe(0);
  });

  it("moves the board's version on when a rejudge changes verdicts, so pages fetch it again (§5.8)", async () => {
    type Board = { version: string; rows: { learnerEmail: string; solved: number }[] };
    const before = await ok<Board>("GET", `/contests/${contestId}/board`, owner);
    expect(before.rows.find((r) => r.learnerEmail === "asha@example.com")?.solved).toBe(0);
    allPass = true;
    try {
      // The checker was wrong: Asha's wrong answers on A pass when judged again. Every count ends where it started.
      expect(await ok("POST", `/contests/${contestId}/problems/A/rejudge`, owner, { reason: "The checker compared spaces" }, 202)).toMatchObject({ queued: 2 });
      let after = before;
      for (let i = 0; i < 100 && after.rows.find((r) => r.learnerEmail === "asha@example.com")?.solved !== 1; i++) {
        await new Promise((r) => setTimeout(r, 20));
        after = await ok<Board>("GET", `/contests/${contestId}/board`, owner);
      }
      for (let i = 0; i < 100 && (await ok<{ pending: number }>("GET", `/contests/${contestId}/judge`, owner)).pending > 0; i++) await new Promise((r) => setTimeout(r, 20));
      after = await ok<Board>("GET", `/contests/${contestId}/board`, owner);
      expect(after.rows.find((r) => r.learnerEmail === "asha@example.com")?.solved).toBe(1);
      expect(after.version).not.toBe(before.version);
    } finally {
      allPass = false;
    }
  });

  it("downloads the whole board and a candidate's report with the address they came from, through the joined lanes' stores", async () => {
    // Lane C5a's files read lane C1a's board and lane C1b's sealed addresses (contest-wiring.ts ExportWiring).
    const csv = await call("GET", `/contests/${contestId}/board.csv`, owner);
    expect(csv.statusCode, csv.payload).toBe(200);
    expect(csv.payload).toContain("asha@example.com");
    expect(csv.payload).toContain("chitra@example.com");
    const xlsx = await call("GET", `/contests/${contestId}/board.xlsx`, owner);
    expect(xlsx.statusCode, xlsx.payload).toBe(200);
    const pdf = await call("GET", `/contests/${contestId}/candidates/${attemptId}/report.pdf`, owner);
    expect(pdf.statusCode, pdf.payload.slice(0, 200)).toBe(200);
    const doc = await getDocumentProxy(new Uint8Array(pdf.rawPayload), { stopAtErrors: false });
    let text = "";
    for (let i = 1; i <= doc.numPages; i++) text += `${(await (await doc.getPage(i)).getTextContent()).items.map((item) => ("str" in item ? item.str : "")).join(" ")}\n`;
    // The address the learner's device entered from, as the lock kept it sealed (app.inject's own).
    expect(text).toContain("127.0.0.1");
    expect(text).not.toMatch(/cannot be read on this server/);
  });

  it("disqualifies at once, and publishes results only when every pair and the identities due are decided", async () => {
    const registrations = await ok<{ registrations: { id: string; learnerEmail: string; attemptId: string | null }[]; counts: { entered: number } }>("GET", `/contests/${contestId}/registrations`, owner);
    expect(registrations.counts.entered).toBe(2);
    const bala = registrations.registrations.find((r) => r.learnerEmail === "bala@example.com")!;
    await ok("POST", `/contests/${contestId}/registrations/${bala.id}/disqualify`, owner, { reason: "Registered twice under two accounts" }, 204);
    await refused("POST", `${SITE}/proctored-contests/december-cup/enter`, learnerB, { deviceId: "device-bala-1", camera: true }, 403, "disqualified");

    await refused("POST", `/contests/${contestId}/results/publish`, owner, undefined, 409, "invalid_state");
    await db.exec(`RESET ROLE`);
    await db.query(`UPDATE exam_contests SET state = 'ended' WHERE id = $1`, [contestId]);
    // A pair of two of the contest's submissions (a < b), waiting for a decision.
    await db.query(
      `INSERT INTO contest_similarity (org_id, contest_id, letter, a_submission, b_submission, similarity, shared)
       SELECT 'org-a', $1, 'A', min(id), max(id), 0.9, 40 FROM contest_submissions WHERE contest_id = $1`,
      [contestId],
    );
    await db.exec(`SET ROLE parikshaa_app`);
    await refused("POST", `/contests/${contestId}/results/publish`, owner, undefined, 409, "pairs_pending");
    await db.exec(`RESET ROLE`);
    await db.query(`UPDATE contest_similarity SET decision = 'cleared', decided_by = 'owner', decided_at = now() WHERE contest_id = $1`, [contestId]);
    await db.exec(`SET ROLE parikshaa_app`);
    // Rated: the top identityReviewTop's identities are reviewed first.
    await refused("POST", `/contests/${contestId}/results/publish`, owner, undefined, 409, "identities_pending");
    await db.exec(`RESET ROLE`);
    await db.query(`UPDATE exam_contests SET identity_review_top = 0 WHERE id = $1`, [contestId]);
    await db.exec(`SET ROLE parikshaa_app`);
    const published = await ok<{ state: string; resultsPublishedBy: string | null }>("POST", `/contests/${contestId}/results/publish`, owner);
    expect(published.state).toBe("published");
    const result = await ok<{ provisional: boolean; rank: number | null; problems: { letter: string; title: string }[] }>("GET", `${SITE}/proctored-contests/december-cup/result`, learnerA);
    expect(result.provisional).toBe(false);
    expect(result.problems.map((p) => p.title)).toEqual(["TWO-SUM-PRIVATE", "BIG-TESTS"]);
  });

  it("is postponed, or cancelled, before it starts; and refuses all_verdicts on a rated contest", async () => {
    now = START - 3 * 60 * 60_000;
    const other = await ok<{ id: string; updatedAt: string }>(
      "POST",
      "/contests",
      owner,
      { slug: "weekly-2", title: "Weekly 2", startsAt: new Date(START + 86_400_000).toISOString(), endsAt: new Date(END + 86_400_000).toISOString(), preset: "standard", languages: ["python"] },
      201,
    );
    await refused("PUT", `/contests/${other.id}`, owner, { seen: other.updatedAt, feedback: "all_verdicts" }, 422, "feedback_leaks_tests");
    const changed = await ok<{ title: string; updatedAt: string }>("PUT", `/contests/${other.id}`, owner, { seen: other.updatedAt, title: "Weekly Two" });
    expect(changed.title).toBe("Weekly Two");
    await refused("PUT", `/contests/${other.id}`, owner, { seen: other.updatedAt, title: "Stale" }, 409, "stale");
    await ok("POST", `/contests/${other.id}/problems`, owner, { problems: [{ problemId: problems["A"], letter: "A", points: 100 }] });
    await ok("POST", `/contests/${other.id}/problems/A/check`, owner, { language: "python", source: "print(1)" });
    await ok("POST", `/contests/${other.id}/schedule`, owner);
    const postponed = await ok<{ startsAt: string; endsAt: string }>("POST", `/contests/${other.id}/postpone`, owner, { minutes: 30, reason: "The judge needs a restart" });
    expect(postponed.startsAt).toBe(new Date(START + 86_400_000 + 30 * 60_000).toISOString());
    expect(postponed.endsAt).toBe(new Date(END + 86_400_000 + 30 * 60_000).toISOString());
    // Postponed again, longer than one extension may be, with an attempt made in its lobby: it gets every minute.
    // (Bala: Asha has used up her entries' rate for now.)
    const brief = await ok<{ rulesVersion: string }>("GET", `${SITE}/proctored-contests/weekly-2`, learnerB);
    await ok("POST", `${SITE}/proctored-contests/weekly-2/registration`, learnerB, { displayName: "Bala", adult: true, rulesVersion: brief.rulesVersion }, 201);
    now = START + 86_400_000 + 10 * 60_000;
    const asking = await call("POST", `${SITE}/proctored-contests/weekly-2/enter`, learnerB, { deviceId: "device-bala-2", camera: false });
    expect(asking.statusCode, asking.payload).toBe(409);
    const weeklyNotice = (asking.json() as { notice: { version: number; hash: string } }).notice;
    const lobby = await ok<{ attemptToken: string; endsAt: string }>("POST", `${SITE}/proctored-contests/weekly-2/enter`, learnerB, {
      deviceId: "device-bala-2",
      camera: false,
      consent: { noticeVersion: weeklyNotice.version, noticeHash: weeklyNotice.hash },
    });
    expect(lobby.endsAt).toBe(new Date(END + 86_400_000 + 30 * 60_000).toISOString());
    const later = await ok<{ startsAt: string; endsAt: string }>("POST", `/contests/${other.id}/postpone`, owner, { minutes: 300, reason: "The venue's power is out until the afternoon" });
    expect(later.endsAt).toBe(new Date(END + 86_400_000 + 330 * 60_000).toISOString());
    expect((await ok<{ endsAt: string; started: boolean }>("GET", "/attempts/me/contest", lobby.attemptToken)).endsAt).toBe(later.endsAt);
    const cancelled = await ok<{ state: string; endReason: string }>("POST", `/contests/${other.id}/cancel`, owner, { reason: "Clashes with an exam" });
    expect(cancelled).toMatchObject({ state: "cancelled", endReason: "Clashes with an exam" });
  });

  it("closes a cancelled contest's lobby: nothing opens at the old start, its attempts are void and invitations revoked", async () => {
    now = START - 3 * 60 * 60_000;
    const T = START + 2 * 86_400_000;
    const iso = (ms: number) => new Date(ms).toISOString();
    const made = await ok<{ id: string; examId: string }>("POST", "/contests", owner, { slug: "weekly-3", title: "Weekly 3", startsAt: iso(T), endsAt: iso(T + 2 * 60 * 60_000), preset: "standard", languages: ["python"] }, 201);
    await ok("POST", `/contests/${made.id}/problems`, owner, { problems: [{ problemId: problems["A"], letter: "A", points: 100 }] });
    await ok("POST", `/contests/${made.id}/problems/A/check`, owner, { language: "python", source: "print(1)" });
    await ok("POST", `/contests/${made.id}/schedule`, owner);
    const registration = `${SITE}/proctored-contests/weekly-3/registration`;
    const { rulesVersion } = await ok<{ rulesVersion: string }>("GET", `${SITE}/proctored-contests/weekly-3`, learnerD);
    await ok("POST", registration, learnerD, { displayName: "Dev", adult: true, rulesVersion }, 201);

    // Under 18, and the guardian said no: registering again as an adult does not step round it (§12.2).
    await ok("POST", registration, learnerE, { displayName: "Esha", adult: false, birthYear: 2011, rulesVersion }, 201);
    mailed.length = 0;
    await ok("POST", `${SITE}/proctored-contests/weekly-3/guardian`, learnerE, { channel: "email", contact: "esha.parent@example.com", guardianName: "Ravi" }, 201);
    const link = /\/contest\/guardian\/([A-Za-z0-9._~-]+)/.exec(mailed.at(-1)!.text)![1]!;
    expect(await ok("POST", `${SITE}/guardian-consent/${link}/refuse`, null)).toMatchObject({ state: "refused" });
    // Nor, once staff let her ask again, does another spelling of her own mailbox, or two addresses in one.
    const eshas = (await ok<{ registrations: { id: string; displayName: string }[] }>("GET", `/contests/${made.id}/registrations`, owner)).registrations.find((r) => r.displayName === "Esha")!;
    await ok("POST", `/contests/${made.id}/registrations/${eshas.id}/guardian-again`, owner, undefined, 204);
    await refused("POST", `${SITE}/proctored-contests/weekly-3/guardian`, learnerE, { channel: "email", contact: "esha+mum@example.com", guardianName: "Mum" }, 422, "guardian_contact_is_learner");
    await refused("POST", `${SITE}/proctored-contests/weekly-3/guardian`, learnerE, { channel: "email", contact: "x,esha@example.com", guardianName: "Mum" }, 422, "invalid_contact");
    await refused("POST", registration, learnerE, { displayName: "Esha R", adult: true, rulesVersion }, 409, "age_locked");
    await refused("POST", registration, learnerE, { displayName: "Esha", adult: true, rulesVersion }, 409, "age_locked");
    // A change of year is saved, never answered as if it were.
    expect(await ok("POST", registration, learnerE, { displayName: "Esha", adult: false, birthYear: 2010, rulesVersion }, 201)).toMatchObject({ adultDeclared: false, birthYear: 2010 });

    // An invigilator's exam-side arrangement on the contest's exam gives no time past the contest's end (§5.6 rule 1).
    const devId = (await asOwner<{ id: string }>(`SELECT id FROM learners WHERE email = 'dev@example.com'`))[0]!.id;
    // The exam side refuses one on a contest's exam (409 managed_by_contest); one there all the same (made before the
    // guard, or by hand) is never applied to the contest's attempt.
    await refused("PUT", `/exams/${made.examId}/accommodations/learner:${devId}`, invigilator, { extraPercent: 100, scribe: false, largeText: false, note: "" }, 409, "managed_by_contest");
    await refused("DELETE", `/exams/${made.examId}/accommodations/learner:${devId}`, invigilator, undefined, 409, "managed_by_contest");
    await asOwner(
      `INSERT INTO accommodations (org_id, exam_id, candidate_ref, extra_percent, scribe, large_text, note, set_by_id, set_by_name, set_at)
       VALUES ('org-a', $1, $2, 100, false, false, '', 'invigilator', 'Invigilator', now())`,
      [made.examId, `learner:${devId}`],
    );
    now = T - 10 * 60_000;
    const enter = `${SITE}/proctored-contests/weekly-3/enter`;
    const asking = await call("POST", enter, learnerD, { deviceId: "device-dev-1", camera: false });
    expect(asking.statusCode, asking.payload).toBe(409);
    const notice = (asking.json() as { notice: { version: number; hash: string } }).notice;
    const lobby = await ok<{ attemptToken: string; attemptId: string; endsAt: string }>("POST", enter, learnerD, {
      deviceId: "device-dev-1",
      camera: false,
      consent: { noticeVersion: notice.version, noticeHash: notice.hash },
    });
    expect(lobby.endsAt).toBe(iso(T + 2 * 60 * 60_000));

    // Cancelled in the lobby (a problem leaked, say): at the old start nothing of it opens, on any route.
    expect(await ok("POST", `/contests/${made.id}/cancel`, owner, { reason: "A problem was seen before the start" })).toMatchObject({ state: "cancelled" });
    now = T + 60_000;
    await refused("GET", "/attempts/me/contest", lobby.attemptToken, undefined, 409, "contest_cancelled");
    await refused("POST", "/attempts/me/contest/run", lobby.attemptToken, { letter: "A", language: "python", source: "print(1)" }, 409, "contest_cancelled");
    await refused("POST", "/attempts/me/contest/submit", lobby.attemptToken, { letter: "A", language: "python", source: "print(1)" }, 409, "contest_cancelled");
    expect((await call("GET", "/attempts/me", lobby.attemptToken)).payload).not.toContain("Solve two-sum-private.");
    const realId = (await asOwner<{ question_id: string }>(`SELECT question_id FROM exam_contest_problems WHERE contest_id = $1 AND letter = 'A'`, [made.id]))[0]!.question_id;
    expect((await call("PUT", `/attempts/me/drafts/${realId}`, lobby.attemptToken, { answer: "x" })).statusCode).not.toBe(200);
    // Its attempt is void with the reason, and its invitation revoked: entering again opens nothing.
    const chain = (await service.ledger(ownerActor(), toAttemptId(lobby.attemptId))).map((e) => e.event);
    expect(chain.find((e) => e.type === "attempt_voided")).toMatchObject({ reason: "Weekly 3 was cancelled: A problem was seen before the start" });
    const invitation = await asOwner<{ revoked_at: Date | null }>(`SELECT i.revoked_at FROM invitations i JOIN contest_registrations r ON r.invitation_id = i.id AND r.org_id = i.org_id WHERE r.attempt_id = $1`, [lobby.attemptId]);
    expect(invitation[0]?.revoked_at).not.toBeNull();
    await refused("POST", enter, learnerD, { deviceId: "device-dev-1", camera: false }, 404, "not_found");

    // Dev deletes the account (practice.ts deleteAccount, joined to C1c's eraseLearner in contest-wiring.ts): the name
    // on every registration goes at once, as one nobody may choose (§7.5).
    await ok("DELETE", `${SITE}/me`, learnerD);
    const names = await asOwner<{ display_name: string }>(
      `SELECT r.display_name FROM contest_registrations r JOIN learners l ON l.id = r.learner_id AND l.org_id = r.org_id WHERE l.email LIKE '%@erased.invalid'`,
    );
    expect(names.length).toBeGreaterThan(0);
    for (const { display_name } of names) expect(display_name).toMatch(/^Deleted #/);
  });

  it("keeps a guardian's refusal until staff let the learner ask once more; a link that ran out needs no one's leave (§12.2)", async () => {
    now = START - 3 * 60 * 60_000;
    const T = START + 4 * 86_400_000;
    const iso = (ms: number) => new Date(ms).toISOString();
    const made = await ok<{ id: string }>("POST", "/contests", owner, { slug: "weekly-4", title: "Weekly 4", startsAt: iso(T), endsAt: iso(T + 2 * 60 * 60_000), preset: "standard", languages: ["python"] }, 201);
    await ok("POST", `/contests/${made.id}/problems`, owner, { problems: [{ problemId: problems["A"], letter: "A", points: 100 }] });
    await ok("POST", `/contests/${made.id}/schedule`, owner);
    const farah = (await ok<{ token: string }>("POST", `${SITE}/signup`, null, { name: "Farah", email: "farah@example.com", password: "a long enough password" }, 201)).token;
    await asOwner(`UPDATE learners SET email_verified_at = now() WHERE email = 'farah@example.com'`);
    const at = `${SITE}/proctored-contests/weekly-4`;
    const { rulesVersion } = await ok<{ rulesVersion: string }>("GET", at, farah);
    await ok("POST", `${at}/registration`, farah, { displayName: "Farah", adult: false, birthYear: 2011, rulesVersion }, 201);
    const ask = (contact: string) => ({ channel: "email", contact, guardianName: "Parent" });
    const link = () => /\/contest\/guardian\/([A-Za-z0-9._~-]+)/.exec(mailed.at(-1)!.text)![1]!;
    const registration = async () => (await ok<{ registrations: { id: string; guardian: string; guardianAskAgain: boolean }[] }>("GET", `/contests/${made.id}/registrations`, invigilator)).registrations[0]!;
    const { id } = await registration();
    const again = `/contests/${made.id}/registrations/${id}/guardian-again`;

    // A link nobody answered in its two days: she asks another address by herself.
    expect(await ok("POST", `${at}/guardian`, farah, ask("slow@example.com"), 201)).toMatchObject({ state: "pending", mayAsk: true });
    await refused("POST", again, owner, undefined, 409, "nothing_refused");
    now += GUARDIAN_LINK_MS + 60_000;
    await refused("GET", `${SITE}/guardian-consent/${link()}`, null, undefined, 410, "link_expired");
    await ok("POST", `${at}/guardian`, farah, ask("parent@example.com"), 201);
    await ok("POST", `${SITE}/guardian-consent/${link()}/refuse`, null);

    // Refused: no address is asked, and her page says so.
    const sent = mailed.length;
    await refused("POST", `${at}/guardian`, farah, ask("other@example.com"), 409, "guardian_refused");
    expect(mailed.length).toBe(sent);
    expect(await ok("GET", `${at}/guardian`, farah)).toMatchObject({ state: "refused", mayAsk: false });
    expect(await registration()).toMatchObject({ guardian: "refused", guardianAskAgain: false });

    // Those who may set a registration aside decide it, and it is on the record.
    await refused("POST", again, invigilator, undefined, 403, "forbidden");
    await refused("POST", again, farah, undefined, 401, "staff_auth_required");
    await refused("POST", `/contests/${contestId}/registrations/${id}/guardian-again`, owner, undefined, 404, "not_found");
    await ok("POST", again, owner, undefined, 204);
    await refused("POST", again, owner, undefined, 409, "nothing_refused");
    expect(await asOwner(`SELECT actor_id, detail->>'registrationId' AS registration FROM audit_log WHERE action = 'contest.guardian_ask_again' AND target = $1`, [made.id])).toEqual([{ actor_id: expect.any(String), registration: id }]);
    expect(await ok("GET", `${at}/guardian`, farah)).toMatchObject({ state: "refused", mayAsk: true });
    expect(await registration()).toMatchObject({ guardian: "refused", guardianAskAgain: true });

    // Once more, and the next refusal stands again. (Three asks at once are all a learner has; these come ten minutes on.)
    now += 10 * 60_000;
    const clock = vi.spyOn(Date, "now").mockReturnValue(Date.now() + 10 * 60_000);
    try {
      expect(await ok("POST", `${at}/guardian`, farah, ask("other@example.com"), 201)).toMatchObject({ state: "pending" });
      await ok("POST", `${SITE}/guardian-consent/${link()}/refuse`, null);
      await refused("POST", `${at}/guardian`, farah, ask("third@example.com"), 409, "guardian_refused");
    } finally {
      clock.mockRestore();
    }
    expect(await registration()).toMatchObject({ guardian: "refused", guardianAskAgain: false });
  });

  it("runs a classroom contest: scheduled with no reference run, entered only with the invigilator's start PIN", async () => {
    now = START - 3 * 60 * 60_000;
    const T = START + 3 * 86_400_000;
    const iso = (ms: number) => new Date(ms).toISOString();
    const made = await ok<{ id: string; preset: string; proctoring: { startPin?: boolean; shuffle?: boolean } }>(
      "POST",
      "/contests",
      owner,
      { slug: "class-1", title: "Class test 1", startsAt: iso(T), endsAt: iso(T + 60 * 60_000), preset: "classroom", languages: ["python"] },
      201,
    );
    expect(made.preset).toBe("classroom");
    expect(made.proctoring).toMatchObject({ startPin: true, shuffle: true });
    await ok("POST", `/contests/${made.id}/problems`, owner, { problems: [{ problemId: problems["A"], letter: "A", points: 100 }] });
    // The start PIN alone could be texted out of the room: the room's network is asked for first.
    const before = await ok<{ updatedAt: string; checklist: { item: string; ok: boolean; message: string }[] }>("GET", `/contests/${made.id}`, owner);
    expect(before.checklist.find((c) => c.item === "room_network")).toMatchObject({ ok: false, message: expect.stringMatching(/^Add the room's network/) });
    await refused("POST", `/contests/${made.id}/schedule`, owner, undefined, 409, "not_ready");
    await ok("PUT", `/contests/${made.id}`, owner, { seen: before.updatedAt, labNetworks: ["127.0.0.0/8"] });
    await ok("POST", `/contests/${made.id}/schedule`, owner);
    const pin = await ok<{ pin: string; required: boolean }>("GET", `/contests/${made.id}/start-pin`, invigilator);
    expect(pin.required).toBe(true);
    expect(pin.pin).toMatch(/^\d{6}$/);
    expect((await ok<{ pin: string }>("GET", `/contests/${made.id}/start-pin`, owner)).pin).toBe(pin.pin);
    const { rulesVersion } = await ok<{ rulesVersion: string }>("GET", `${SITE}/proctored-contests/class-1`, learnerC);
    await ok("POST", `${SITE}/proctored-contests/class-1/registration`, learnerC, { displayName: "Chitra C", adult: true, rulesVersion }, 201);
    now = T - 5 * 60_000;
    const enter = `${SITE}/proctored-contests/class-1/enter`;
    const wrong = pin.pin === "000000" ? "111111" : "000000";
    await refused("POST", enter, learnerC, { deviceId: "device-chitra-class", camera: false, pin: wrong }, 403, "start_pin_required");
    const asking = await call("POST", enter, learnerC, { deviceId: "device-chitra-class", camera: false, pin: pin.pin });
    expect(asking.statusCode, asking.payload).toBe(409);
    const notice = (asking.json() as { notice: { version: number; hash: string } }).notice;
    const entered = await ok<{ attemptId: string }>("POST", enter, learnerC, { deviceId: "device-chitra-class", camera: false, pin: pin.pin, consent: { noticeVersion: notice.version, noticeHash: notice.hash } });
    expect(entered.attemptId).toBeTruthy();

    // From outside the room's network a right PIN and a wrong one get the one answer. In the room, a registration has
    // ten wrong tries, then one a minute; its own alone, and a page that asks without a PIN spends none.
    const { rulesVersion: rules } = await ok<{ rulesVersion: string }>("GET", `${SITE}/proctored-contests/class-1`, learnerB);
    now = T - 2 * 60 * 60_000;
    await ok("POST", `${SITE}/proctored-contests/class-1/registration`, learnerB, { displayName: "Bala C", adult: true, rulesVersion: rules }, 201);
    now = T - 5 * 60_000;
    const store = new PracticeStore(pgliteExecutor(db));
    const site = (await store.siteBySlug("nit-practice"))!;
    const [bala] = await asOwner<{ id: string }>(`SELECT id FROM learners WHERE email = 'bala@example.com'`);
    const learner = (await store.learnerById(site.orgId, bala!.id))!;
    const tryPin = (pin: string | undefined, ip: string) =>
      contests.contest!.enter({ site, learner }, "class-1", { deviceId: "device-bala-class", camera: false, pin }, { ip, userAgent: "" }).then(
        () => "entered",
        (e: unknown) => (e as { code?: string }).code ?? String(e),
      );
    expect([await tryPin(pin.pin, "203.0.113.9"), await tryPin(wrong, "203.0.113.9")]).toEqual(["outside_network", "outside_network"]);
    for (let i = 0; i < 12; i++) expect(await tryPin(undefined, "127.0.0.1")).toBe("start_pin_required");
    for (let i = 0; i < 10; i++) expect(await tryPin(wrong, "127.0.0.1")).toBe("start_pin_required");
    expect(await tryPin(pin.pin, "127.0.0.1")).toBe("too_many_requests");
    now += 60_000;
    expect(await tryPin(pin.pin, "127.0.0.1")).toBe("consent_required");
  });

  it("gives a place of a contest with a capacity to whoever asks first, those who withdrew included", async () => {
    now = START - 3 * 60 * 60_000;
    const T = START + 4 * 86_400_000;
    const made = await ok<{ id: string }>("POST", "/contests", owner, { slug: "small-cup", title: "Small Cup", capacity: 1, startsAt: new Date(T).toISOString(), endsAt: new Date(T + 60 * 60_000).toISOString(), preset: "standard", languages: ["python"] }, 201);
    await ok("POST", `/contests/${made.id}/problems`, owner, { problems: [{ problemId: problems["A"], letter: "A", points: 100 }] });
    await ok("POST", `/contests/${made.id}/schedule`, owner);
    const { rulesVersion } = await ok<{ rulesVersion: string }>("GET", `${SITE}/proctored-contests/small-cup`, learnerB);
    const store = new PracticeStore(pgliteExecutor(db));
    const site = (await store.siteBySlug("nit-practice"))!;
    const who = async (name: string) => (await store.learnerById(site.orgId, (await asOwner<{ id: string }>(`SELECT id FROM learners WHERE email = $1`, [`${name}@example.com`]))[0]!.id))!;
    const [bala, chitra] = [await who("bala"), await who("chitra")];
    const register = (learner: typeof bala, displayName: string) =>
      contests.contest!.register({ site, learner }, "small-cup", { displayName, adult: true, rulesVersion }).then(
        (r) => r.state,
        (e: unknown) => (e as { code?: string }).code ?? String(e),
      );
    expect(await register(bala, "Bala S")).toBe("registered");
    // Theirs already: a new name takes no second place.
    expect(await register(bala, "Bala T")).toBe("registered");
    expect(await register(chitra, "Chitra S")).toBe("full");
    await contests.contest!.withdraw({ site, learner: bala }, "small-cup");
    // Both ask at once for the one place.
    expect((await Promise.all([register(chitra, "Chitra S"), register(bala, "Bala S")])).sort()).toEqual(["full", "registered"]);

    // Scheduled, its words are an editor's alone; everything that was agreed needs content:publish.
    const { updatedAt } = await ok<{ updatedAt: string }>("GET", `/contests/${made.id}`, owner);
    for (const change of [{ identityReviewTop: 0 }, { results: "live" }, { adultsOnly: true }, { capacity: null }, { appealDays: 3 }, { mediaKeepDays: 30 }]) {
      await refused("PUT", `/contests/${made.id}`, ownerOneStep, { seen: updatedAt, ...change }, 403, "two_factor_required");
    }
    expect(await ok("PUT", `/contests/${made.id}`, ownerOneStep, { seen: updatedAt, description: "Bring your own pen." })).toMatchObject({ identityReviewTop: 100 });
    await ok("POST", `/contests/${made.id}/cancel`, owner, { reason: "Only a test" });
  });

  it("with samples only, tells how the samples went and nothing that rests on a hidden test, on the board too, until it is over", async () => {
    now = START - 3 * 60 * 60_000;
    const T = START + 6 * 86_400_000;
    const made = await ok<{ id: string }>("POST", "/contests", owner, { slug: "blind-cup", title: "Blind Cup", feedback: "samples_only", startsAt: new Date(T).toISOString(), endsAt: new Date(T + 60 * 60_000).toISOString(), preset: "standard", languages: ["python"] }, 201);
    await ok("POST", `/contests/${made.id}/problems`, owner, { problems: [{ problemId: problems["A"], letter: "A", points: 100 }] });
    await ok("POST", `/contests/${made.id}/schedule`, owner);
    const store = new PracticeStore(pgliteExecutor(db));
    const site = (await store.siteBySlug("nit-practice"))!;
    const learner = (await store.learnerById(site.orgId, (await asOwner<{ id: string }>(`SELECT id FROM learners WHERE email = 'bala@example.com'`))[0]!.id))!;
    const service = contests.contest!;
    const { rulesVersion, rules } = await ok<{ rulesVersion: string; rules: string[] }>("GET", `${SITE}/proctored-contests/blind-cup`, learnerB);
    expect(rules.join(" ")).toContain("on the samples only, and the board stays frozen until the contest ends");
    await service.register({ site, learner }, "blind-cup", { displayName: "Bala B", adult: true, rulesVersion });
    now = T - 10 * 60_000;
    const body = { deviceId: "device-bala-blind", camera: false };
    const from = { ip: "127.0.0.1", userAgent: "" };
    const notice = (await service.enter({ site, learner }, "blind-cup", body, from).catch((e: unknown) => (e as { detail: { notice: { version: number; hash: string } } }).detail.notice)) as { version: number; hash: string };
    const entered = await service.enter({ site, learner }, "blind-cup", { ...body, consent: { noticeVersion: notice.version, noticeHash: notice.hash } }, from);
    now = T + 60_000;
    const claims = { orgId: site.orgId, examId: (await asOwner<{ exam_id: string }>(`SELECT exam_id FROM exam_contests WHERE id = $1`, [made.id]))[0]!.exam_id, attemptId: entered.attemptId } as unknown as Parameters<typeof service.submit>[0];
    const send = async (source: string) => {
      const { submissionId: _id, at: _at, submitsLeft: _left, ...told } = await service.submit(claims, { letter: "A", language: "python", source });
      return told;
    };
    // A wrong answer on a sample is told as any is.
    expect(await send("WRONG_AT_1")).toMatchObject({ verdict: "wrong_answer", penaltyMinutes: 20, passed: null, total: null, firstFailed: null, score: null, maxTimeBucket: null, maxMemoryBucket: null });
    // One that fails a hidden test and one that passes them all are told alike, to the letter.
    const failing = await send("WRONG_AT_2");
    expect(failing).toMatchObject({ verdict: "samples_passed", penaltyMinutes: null, passed: null, total: null, score: null, maxTimeBucket: null, maxMemoryBucket: null });
    expect(await send("print(1)")).toEqual(failing);
    expect((await service.ownSubmissions(claims)).submissions.map((s) => s.verdict)).toEqual(["samples_passed", "samples_passed", "wrong_answer"]);
    const board = await service.attemptBoard(claims);
    expect(board.frozen).toBe(true);
    expect(board.mine).toMatchObject({ solved: 0, penalty: 0, cells: [{ letter: "A", solved: false, wrong: 0, frozen: 3 }] });
    expect((await service.attemptView(claims)).standing).toMatchObject({ solved: 0 });
    // Over, the board and the result say it all.
    await asOwner(`UPDATE exam_contests SET state = 'ended' WHERE id = $1`, [made.id]);
    now = T + 61 * 60_000;
    expect((await service.attemptBoard(claims)).mine).toMatchObject({ solved: 1, cells: [{ solved: true, wrong: 2, frozen: 0 }] });
  });

  it("keeps a rated contest's problems private: made rated, or a source published after it was added, it is refused", async () => {
    now = START - 3 * 60 * 60_000;
    const T = START + 3 * 86_400_000;
    const times = { startsAt: new Date(T).toISOString(), endsAt: new Date(T + 2 * 60 * 60_000).toISOString(), preset: "standard", languages: ["python"] };
    // Unrated, it may take a published problem; made rated, it may not.
    const unrated = await ok<{ id: string }>("POST", "/contests", owner, { slug: "open-cup", title: "Open Cup", rated: false, ...times }, 201);
    await ok("POST", `/contests/${unrated.id}/problems`, owner, { problems: [{ problemId: problems["P"], letter: "A", points: 100 }] });
    const current = await ok<{ updatedAt: string }>("GET", `/contests/${unrated.id}`, owner);
    const flipped = await call("PUT", `/contests/${unrated.id}`, owner, { seen: current.updatedAt, rated: true });
    expect(flipped.statusCode, flipped.payload).toBe(409);
    expect(flipped.json()).toMatchObject({ error: "problem_public", message: expect.stringMatching(/^A is published on Learn/) });
    expect(await ok("GET", `/contests/${unrated.id}`, owner)).toMatchObject({ rated: false });

    // Rated, with a private problem published on Learn after it was copied in: the checklist says so; scheduling refuses.
    const rated = await ok<{ id: string }>("POST", "/contests", owner, { slug: "rated-cup", title: "Rated Cup", ...times }, 201);
    await ok("POST", `/contests/${rated.id}/problems`, owner, { problems: [{ problemId: problems["L"], letter: "A", points: 100 }] });
    await ok("POST", `/contests/${rated.id}/problems/A/check`, owner, { language: "python", source: "print(1)" });
    expect((await ok<{ checklist: { item: string; ok: boolean }[] }>("GET", `/contests/${rated.id}`, owner)).checklist.find((c) => c.item === "problems_private")?.ok).toBe(true);
    await asOwner(`UPDATE practice_problems SET published = true WHERE id = $1`, [problems["L"]]);
    expect((await ok<{ checklist: { item: string; ok: boolean }[] }>("GET", `/contests/${rated.id}`, owner)).checklist.find((c) => c.item === "problems_private")?.ok).toBe(false);
    await refused("POST", `/contests/${rated.id}/schedule`, owner, undefined, 409, "problem_public");
  });

  it("refuses practice's Run and Submit on a live contest's problem, a published one of an unrated contest too (§8.4 #9)", async () => {
    now = START - 3 * 60 * 60_000;
    const T = START + 5 * 86_400_000;
    const iso = (ms: number) => new Date(ms).toISOString();
    const made = await ok<{ id: string }>("POST", "/contests", owner, { slug: "open-round", title: "Open Round", startsAt: iso(T), endsAt: iso(T + 60 * 60_000), preset: "standard", languages: ["python"], rated: false }, 201);
    await ok("POST", `/contests/${made.id}/problems`, owner, { problems: [{ problemId: problems["P"], letter: "A", points: 100 }] });
    const attempt = { language: "python", source: "print(1)" };
    // Before it runs, practice is open on it.
    expect((await call("POST", `${SITE}/problems/published-one/run`, learnerA, attempt)).statusCode).not.toBe(403);
    await asOwner(`UPDATE exam_contests SET state = 'live' WHERE id = $1`, [made.id]);
    // The wiring keeps an organisation's live problems 5 s: a new process reads them at once.
    const fresh = await wire(pgliteExecutor(db), { client: {} as unknown as Anthropic, runner, now: () => now, testBlobs: blobs, mailer: { send: async (m) => void mailed.push(m) } });
    try {
      const onFresh = (url: string, body: object) => fresh.app.inject({ method: "POST", url, headers: bearer(learnerA), payload: body });
      for (const [url, body] of [
        [`${SITE}/problems/published-one/run`, attempt],
        [`${SITE}/problems/published-one/submit`, { answer: "print(1)", language: "python" }],
      ] as const) {
        const res = await onFresh(url, body);
        expect(res.statusCode, res.payload).toBe(403);
        expect(res.json()).toMatchObject({ error: "in_live_contest" });
      }
    } finally {
      await asOwner(`UPDATE exam_contests SET state = 'cancelled' WHERE id = $1`, [made.id]);
      await fresh.app.close();
    }
  });

  it("invites a list's addresses once each, and shows the contest in Learn only to them, mailed or not", async () => {
    now = START - 3 * 60 * 60_000;
    const T = START + 5 * 86_400_000;
    const iso = (ms: number) => new Date(ms).toISOString();
    const made = await ok<{ id: string; updatedAt: string }>(
      "POST",
      "/contests",
      owner,
      {
        slug: "invite-cup",
        title: "Invite Cup",
        rated: false,
        visibility: "unlisted",
        eligibility: { kind: "list", emails: ["ASHA@example.com", "zoya@example.com"] },
        startsAt: iso(T),
        endsAt: iso(T + 2 * 60 * 60_000),
        preset: "standard",
        languages: ["python"],
      },
      201,
    );
    await ok("POST", `/contests/${made.id}/problems`, owner, { problems: [{ problemId: problems["P"], letter: "A", points: 100 }] });
    await ok("POST", `/contests/${made.id}/problems/A/check`, owner, { language: "python", source: "print(1)" });
    const slugs = async (token: string | null) => (await ok<{ contests: { slug: string }[] }>("GET", `${SITE}/proctored-contests`, token)).contests.map((c) => c.slug);
    // A draft shows to nobody.
    expect(await slugs(learnerA)).not.toContain("invite-cup");
    mailed.length = 0;
    await ok("POST", `/contests/${made.id}/schedule`, owner);
    expect(mailed.map((m) => m.to).sort()).toEqual(["ASHA@example.com", "zoya@example.com"]);
    expect(mailed[0]!.subject).toBe("Invitation: Invite Cup");
    expect(mailed[0]!.text).toContain(`${SITE}/contest/invite-cup`);
    expect(mailed[0]!.text).toContain("(IST)");
    // Unlisted, yet Asha (on the list, in another case) finds it in Learn; Bala and a signed-out visitor do not.
    expect(await slugs(learnerA)).toContain("invite-cup");
    expect(await slugs(learnerB)).not.toContain("invite-cup");
    expect(await slugs(null)).not.toContain("invite-cup");
    const list = await call("GET", `${SITE}/proctored-contests`, learnerA);
    expect(list.payload).not.toContain("zoya@example.com");
    // The link alone shows nothing: signed out, the page asks for the invited address; Bala (signed in, not on the list)
    // finds no contest there, nor its scoreboard; Asha reads the brief.
    await refused("GET", `${SITE}/proctored-contests/invite-cup`, null, undefined, 403, "invited_only");
    await refused("GET", `${SITE}/proctored-contests/invite-cup`, learnerB, undefined, 404, "not_found");
    await refused("GET", `${SITE}/proctored-contests/invite-cup/board`, learnerB, undefined, 404, "not_found");
    expect(await ok<{ eligibility: { eligible: boolean } }>("GET", `${SITE}/proctored-contests/invite-cup`, learnerA)).toMatchObject({ title: "Invite Cup", eligibility: { eligible: true } });
    // An address on the list counts only once confirmed: anyone can sign up with it without owning it. (A breath first:
    // a learner may browse 2 pages a second, in bursts of 4.)
    await new Promise((r) => setTimeout(r, 1_600));
    await asOwner(`UPDATE learners SET email_verified_at = NULL WHERE email = 'asha@example.com'`);
    try {
      expect(await slugs(learnerA)).not.toContain("invite-cup");
      await refused("GET", `${SITE}/proctored-contests/invite-cup`, learnerA, undefined, 403, "email_not_verified");
    } finally {
      await asOwner(`UPDATE learners SET email_verified_at = now() WHERE email = 'asha@example.com'`);
    }
    // Once scheduled, the list (who is mailed and who sees it) changes only with content:publish: two-step sign-in.
    const before = await ok<{ updatedAt: string }>("GET", `/contests/${made.id}`, owner);
    await refused("PUT", `/contests/${made.id}`, ownerOneStep, { seen: before.updatedAt, eligibility: { kind: "list", emails: ["asha@example.com", "mallory@example.com"] } }, 403, "two_factor_required");
    await refused("PUT", `/contests/${made.id}`, ownerOneStep, { seen: before.updatedAt, visibility: "listed" }, 403, "two_factor_required");
    // Bala added later: only Bala is mailed.
    mailed.length = 0;
    const current = await ok<{ updatedAt: string }>("GET", `/contests/${made.id}`, owner);
    await ok("PUT", `/contests/${made.id}`, owner, { seen: current.updatedAt, eligibility: { kind: "list", emails: ["asha@example.com", "zoya@example.com", "bala@example.com"] } });
    expect(mailed.map((m) => m.to)).toEqual(["bala@example.com"]);
    expect(await slugs(learnerB)).toContain("invite-cup");
    // Send again: everyone on the list, once each; again within 10 minutes is refused, after them it goes.
    mailed.length = 0;
    expect(await ok("POST", `/contests/${made.id}/invites`, owner)).toEqual({ sent: 3, failed: 0, mailer: true, queued: 0 });
    expect(mailed).toHaveLength(3);
    await refused("POST", `/contests/${made.id}/invites`, owner, undefined, 429, "invites_too_soon");
    expect(mailed).toHaveLength(3);
    now += 10 * 60_000;
    expect(await ok("POST", `/contests/${made.id}/invites`, owner)).toMatchObject({ sent: 3 });
    await refused("POST", `/contests/${made.id}/invites`, ownerOneStep, undefined, 403, "two_factor_required");
    await ok("POST", `/contests/${made.id}/cancel`, owner, { reason: "Only a test" });
    await refused("POST", `/contests/${made.id}/invites`, owner, undefined, 409, "invalid_state");
  });

  it("grades a hiring exam's question with stored tests by those tests, never by sending it to a model (§5.4)", async () => {
    // The client is an empty object: a model call would throw. The question keeps its tests in storage only.
    const stored = await new TestSets({ blobs, inlineMax: 1024 }).keep(orgId("org-a"), [sample(1), ...Array.from({ length: 119 }, (_, i) => hidden(i + 2))]);
    const question = { ...codeQuestion("stored-q", null, "storedTests" in stored ? stored.storedTests : undefined), aiAssist: false };
    const exam: Exam = { id: toExamId("hiring-stored"), title: "Hiring round", questions: [question], policy: { durationMs: 3_600_000, allowRevision: true, vivaTriggerRatio: 1 } };
    const actor = ownerActor();
    await service.createExam(actor, exam);
    const id = await service.startAttempt(actor, exam.id, candidateId("c-1"));
    const access = { orgId: orgId("org-a"), attemptId: id };
    await service.submitAnswer(access, question.id, JSON.stringify({ language: "python", source: "print(1)" }));
    await service.submitAttempt(access);
    asked.length = 0;
    expect(await service.grade(actor, id)).toBe(100);
    // Read from storage: all 120 tests ran, in requests the runner takes (at most 100 without a stop rule's time).
    expect(asked.map((r) => r.tests.length)).toEqual([100, 20]);
  });
});

describe("IOI without groups (§5.5.7)", () => {
  it("scores by the tests' weights, a test never run counted as not passed", () => {
    const tests = [
      { id: "a", weight: 1 },
      { id: "b", weight: 3 },
      { id: "c", weight: 6 },
    ];
    expect(weightedPoints(100, tests, [{ id: "a", status: "passed" }, { id: "b", status: "passed" }, { id: "c", status: "wrong_answer" }])).toBe(40);
    // Stopped by the wall before b and c ran: only a's weight.
    expect(weightedPoints(100, tests, [{ id: "a", status: "passed" }])).toBe(10);
    expect(weightedPoints(200, tests, [{ id: "c", status: "passed" }])).toBe(120);
    expect(weightedPoints(100, [], [])).toBe(0);
  });
});
