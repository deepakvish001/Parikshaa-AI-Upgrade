import { PGlite } from "@electric-sql/pglite";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { attemptId, candidateId, examId, orgId, type Exam, type Timestamp } from "@parikshaa/core";
import { DataKeys, IdentityStore, IntegrityStore, LedgerStore, PracticeStore, ProctorStore, migrate, pgliteExecutor, staffScope, type SqlExecutor } from "@parikshaa/store";
import type { EmailMessage } from "./delivery.js";
import { ContestError } from "./contest-errors.js";
import { IntegrityService, JUDGE_WAIT_MS } from "./integrity.js";
import type { Actor } from "./staff-auth.js";

/**
 * The review's service with time passing (docs/learn/CONTEST.md §5.10, §7.5, §9.5 #18, #21; lane C1c): the rules open
 * cases from the counts, a decided case is never changed (new evidence opens the next round), the sweep tells
 * learners, makes cases final and clears those whose evidence ran out, and an erased learner's contest data goes
 * (attempts that closed at once, one still open once it closes), their cases staying with the organisation unnamed.
 */

const ORG = orgId("org-a");
const S = staffScope(ORG);
const HASH = "a".repeat(64);
const DAY = 86_400_000;
const START = Date.parse("2026-12-20T10:00:00Z");

let db: PGlite;
let sql: SqlExecutor;
let ledger: LedgerStore;
let store: IntegrityStore;
let service: IntegrityService;
let clock = START + 3 * 3_600_000;
const sent: EmailMessage[] = [];
const audited: { action: string; actor: string; detail: Record<string, unknown> }[] = [];
const staff = (id: string): Actor => ({ kind: "user", id, orgId: ORG, role: "owner", name: id, email: `${id}@a.in` });

async function raw<Row>(text: string, params: unknown[] = []): Promise<Row[]> {
  await db.exec(`RESET ROLE`);
  try {
    return (await db.query<Row>(text, params)).rows;
  } finally {
    await db.exec(`SET ROLE parikshaa_app`);
  }
}

const EXAM: Exam = {
  id: examId("exam-1"),
  title: "Cup",
  questions: [],
  policy: { durationMs: 2 * 3_600_000, allowRevision: true, vivaTriggerRatio: 0.5, mode: "contest", proctoring: { identity: true, snapshotEverySeconds: 60, browserEvents: true } },
};

beforeEach(async () => {
  clock = START + 3 * 3_600_000;
  sent.length = 0;
  audited.length = 0;
  db = new PGlite();
  sql = pgliteExecutor(db);
  await migrate(sql);
  await sql.query(`INSERT INTO organisations (id, name) VALUES ($1, 'A')`, [ORG]);
  const keys = new DataKeys(Buffer.alloc(32, 3).toString("base64"));
  ledger = new LedgerStore(sql, { keys, clock: () => clock as Timestamp });
  await ledger.createExam(S, EXAM);
  await ledger.createExam(S, { ...EXAM, id: examId("exam-2"), title: "Later cup" });
  await db.exec(`
    INSERT INTO practice_sites (org_id, slug, title, open) VALUES ('org-a', 'nit-practice', 'NIT', true);
    INSERT INTO learners (id, org_id, email, name, password_hash) VALUES ('l-1', 'org-a', 'one@x.in', 'One', 'x'), ('l-2', 'org-a', 'two@x.in', 'Two', 'x');
    INSERT INTO exam_contests (org_id, id, exam_id, slug, title, state, starts_at, ends_at, preset, created_by)
      VALUES ('org-a', 'ct-1', 'exam-1', 'cup', 'Cup', 'reviewing', '2026-12-20T10:00:00Z', '2026-12-20T12:00:00Z', 'strict', 'u-1'),
             ('org-a', 'ct-2', 'exam-2', 'later-cup', 'Later cup', 'scheduled', '2027-01-20T10:00:00Z', '2027-01-20T12:00:00Z', 'strict', 'u-1');
  `);
  for (const [id, learner] of [
    ["att-1", "l-1"],
    ["att-2", "l-2"],
  ] as const) {
    await ledger.createAttempt(S, attemptId(id), EXAM.id, candidateId(`learner:${learner}`));
    await ledger.append(S, attemptId(id), { type: "attempt_started", attemptId: attemptId(id), examId: EXAM.id, candidateId: candidateId(`learner:${learner}`) });
    await db.query(
      `INSERT INTO contest_registrations (org_id, id, contest_id, learner_id, display_name, adult_declared, rules_version, eligibility_basis, invitation_id, attempt_id)
       VALUES ('org-a', $1, 'ct-1', $2, $3, true, $4, 'open', $5, $6)`,
      [`reg-${id}`, learner, `Coder ${learner}`, HASH, `inv-${id}`, id],
    );
  }
  // att-1 has finished; att-2 is still being sat. l-1 has registered for the next contest too.
  await ledger.append(S, attemptId("att-1"), { type: "attempt_submitted", attemptId: attemptId("att-1") });
  await db.query(
    `INSERT INTO contest_registrations (org_id, id, contest_id, learner_id, display_name, adult_declared, rules_version, eligibility_basis)
     VALUES ('org-a', 'reg-next01', 'ct-2', 'l-1', 'Coder l-1', true, $1, 'open')`,
    [HASH],
  );
  await db.exec(`SET ROLE parikshaa_app`);
  store = new IntegrityStore(sql);
  service = new IntegrityService({
    store,
    ledger,
    proctor: new ProctorStore(sql, keys),
    practice: new PracticeStore(sql),
    identity: new IdentityStore(sql),
    mailer: { send: async (m) => void sent.push(m) },
    audit: async (actor, action, _target, detail) => void audited.push({ action, actor: actor.id, detail }),
    publicUrl: "https://exam.test",
    now: () => clock,
  });
}, 120_000); // every migration on a fresh PGlite: slow when the machine is shared

afterEach(async () => {
  await db.close();
});

/** `n` events of a kind, a minute apart from `from`, and their count. */
async function events(attempt: string, kind: string, n: number, from: number) {
  for (let i = 0; i < n; i++) {
    await raw(`INSERT INTO proctor_events (org_id, attempt_id, id, kind, at) VALUES ('org-a', $1, $2, $3, $4)`, [attempt, `${attempt}-${kind}-${from + i}`, kind, new Date(from + i * 60_000).toISOString()]);
  }
  await raw(
    `INSERT INTO proctor_event_counts (org_id, attempt_id, kind, n, first_at, last_at) VALUES ('org-a', $1, $2, $3, $4, $4)
     ON CONFLICT (org_id, attempt_id, kind) DO UPDATE SET n = proctor_event_counts.n + EXCLUDED.n, last_at = EXCLUDED.last_at`,
    [attempt, kind, n, new Date(from).toISOString()],
  );
}

describe("the rules", () => {
  it("open a case when crossed, and the identity photos not taken when asked for; a decided case's new evidence is the next round", async () => {
    await events("att-1", "voice", 3, START + 10 * 60_000);
    const first = await service.evaluate(ORG, "att-1");
    expect(first.map((c) => [c.kind, c.severity, c.round]).sort()).toEqual([
      ["identity", "high", 1],
      ["voice", "warn", 1],
    ]);
    const voice = first.find((c) => c.kind === "voice")!;
    expect(voice.evidence.filter((e) => e.type === "event")).toHaveLength(3);
    expect(voice.evidenceUntil).toBe(new Date(Date.parse("2026-12-20T12:00:00Z") + 180 * DAY).toISOString());

    await store.decide(S, voice.id, "clear", "u-rev", "A fan, heard on every photo's timeline.", new Date(clock));
    expect(await service.evaluate(ORG, "att-1")).toEqual([]);
    await events("att-1", "voice", 1, START + 90 * 60_000);
    const next = await service.evaluate(ORG, "att-1");
    expect(next).toEqual([expect.objectContaining({ kind: "voice", round: 2, state: "open" })]);
    expect(await store.get(S, voice.id)).toMatchObject({ state: "cleared", round: 1 });
  });

  it("are not run on an attempt that is not a contest's", async () => {
    expect(await service.evaluate(ORG, "att-none")).toEqual([]);
  });

  it("name the attempts whose identity a person must still look at before results: the top ones and those with a serious case", async () => {
    await events("att-2", "second_screen", 1, START + 5 * 60_000);
    await service.evaluate(ORG, "att-2");
    expect(await service.identitiesPending(ORG, "ct-1", ["att-1"])).toEqual(["att-1", "att-2"]);
    expect(await service.identitiesPending(ORG, "ct-1", [])).toEqual(["att-2"]);
  });

  it("ask nothing of a contest that took no identity photos, and wait for those taken and not yet looked at", async () => {
    await ledger.createExam(S, { ...EXAM, id: examId("exam-3"), title: "Open cup", policy: { ...EXAM.policy, proctoring: { identity: false, snapshotEverySeconds: 60, browserEvents: true } } });
    await raw(`INSERT INTO exam_contests (org_id, id, exam_id, slug, title, state, starts_at, ends_at, preset, created_by)
               VALUES ('org-a', 'ct-3', 'exam-3', 'open-cup', 'Open cup', 'reviewing', '2026-12-20T10:00:00Z', '2026-12-20T12:00:00Z', 'standard', 'u-1')`);
    await ledger.createAttempt(S, attemptId("att-3"), examId("exam-3"), candidateId("learner:l-1"));
    await ledger.append(S, attemptId("att-3"), { type: "attempt_started", attemptId: attemptId("att-3"), examId: examId("exam-3"), candidateId: candidateId("learner:l-1") });
    await raw(
      `INSERT INTO contest_registrations (org_id, id, contest_id, learner_id, display_name, adult_declared, rules_version, eligibility_basis, invitation_id, attempt_id)
       VALUES ('org-a', 'reg-att-3', 'ct-3', 'l-1', 'Coder l-1', true, $1, 'open', 'inv-att-3', 'att-3')`,
      [HASH],
    );
    expect(await service.identitiesPending(ORG, "ct-3", ["att-3"])).toEqual([]);
    // The contest that asked for them: not taken is pending.
    expect(await service.identitiesPending(ORG, "ct-1", ["att-1"])).toEqual(["att-1"]);
  });

  it("do not call identity photos missing while the attempt is still being sat: its lobby may not have reached them", async () => {
    const hook = service.sweepHook();
    await hook.live(ORG, { id: "ct-1" }, ["att-2"], clock);
    expect(await store.cases(S, { attemptId: "att-2", kind: "identity" })).toEqual([]);
    await ledger.append(S, attemptId("att-2"), { type: "attempt_submitted", attemptId: attemptId("att-2") });
    expect((await service.evaluate(ORG, "att-2")).map((c) => c.kind)).toEqual(["identity"]);
  });

  it("give a result page a count of what is still with reviewers, and only the cases a learner may see", async () => {
    await events("att-1", "voice", 3, START + 10 * 60_000);
    const opened = await service.evaluate(ORG, "att-1");
    expect(await service.resultSummary(ORG, "att-1")).toEqual({ inReview: 2, integrity: [] });
    const voice = opened.find((c) => c.kind === "voice")!;
    await store.decide(S, voice.id, "confirm", "u-a", "Someone answered questions aloud, three times.", new Date(clock));
    expect((await service.resultSummary(ORG, "att-1")).inReview).toBe(2);
    await store.countersign(S, voice.id, "u-b", true, "Agreed.", new Date(clock));
    expect(await service.resultSummary(ORG, "att-1")).toEqual({ inReview: 1, integrity: [{ id: voice.id, kind: "voice", state: "confirmed", appealDeadline: null }] });
  });
});

describe("the sweep", () => {
  it("tells the learner of a countersigned case, makes it final when the appeal time ends, and clears an open case its evidence outlived", async () => {
    await events("att-1", "voice", 3, START + 10 * 60_000);
    await events("att-2", "voice", 3, START + 10 * 60_000);
    const [one] = (await service.evaluate(ORG, "att-1")).filter((c) => c.kind === "voice");
    await service.evaluateContest(ORG, "ct-1");
    await store.decide(S, one!.id, "confirm", "u-a", "Someone answered questions aloud, three times.", new Date(clock));
    await store.countersign(S, one!.id, "u-b", true, "Agreed.", new Date(clock));

    expect(await service.sweep()).toMatchObject({ notified: 1, finalised: 0 });
    expect(sent).toEqual([expect.objectContaining({ to: "one@x.in" })]);
    expect(sent[0]!.text).toContain("https://exam.test/practice/nit-practice/contest/cup/integrity/");
    expect(await service.sweep()).toMatchObject({ notified: 0 });

    clock += 7 * DAY;
    expect(await service.sweep()).toMatchObject({ finalised: 1 });
    expect(await store.get(S, one!.id)).toMatchObject({ state: "confirmed", finalAt: new Date(clock).toISOString() });

    clock = Date.parse("2026-12-20T12:00:00Z") + 180 * DAY;
    expect((await service.sweep()).expired).toBeGreaterThanOrEqual(1);
    expect((await store.cases(S, { attemptId: "att-2", kind: "voice" }))[0]).toMatchObject({ state: "cleared", decidedBy: "system" });
  });

  it("reaches an erased learner's contest data: names at once, an attempt once its contest's review no longer rests on it and it has closed", async () => {
    await events("att-1", "voice", 3, START + 10 * 60_000);
    const opened = await service.evaluate(ORG, "att-1");
    await raw(`INSERT INTO contest_devices (org_id, attempt_id, device_hash, state, first_seen_at, last_seen_at, ip_hmac, ua_hash, origin_sealed)
               VALUES ('org-a', 'att-1', '${HASH}', 'active', now(), now(), '0123456789abcdef', '0123456789abcdef', 'sealed')`);
    await new PracticeStore(sql).eraseLearner(ORG, "l-1");
    await new PracticeStore(sql).eraseLearner(ORG, "l-2");

    // The contest is still in review: names, guardians and cases go now; the attempts wait for the review.
    expect(await service.sweep()).toMatchObject({ erasedLearners: 2 });
    expect(await raw(`SELECT id, display_name FROM contest_registrations ORDER BY id`)).toEqual([
      { id: "reg-att-1", display_name: "Deleted #reg-att-1" },
      { id: "reg-att-2", display_name: "Deleted #reg-att-2" },
      { id: "reg-next01", display_name: "Deleted #reg-next01" },
    ]);
    expect(await raw(`SELECT DISTINCT learner_id FROM integrity_cases`)).toEqual([{ learner_id: null }]);
    expect(await raw(`SELECT id, erased_at IS NOT NULL AS erased FROM attempts ORDER BY id`)).toEqual([
      { id: "att-1", erased: false },
      { id: "att-2", erased: false },
    ]);
    expect(await raw(`SELECT attempt_id FROM contest_devices`)).toEqual([{ attempt_id: "att-1" }]);
    // Waiting learners do not sit in the sweep's batch.
    expect(await service.sweep()).toMatchObject({ erasedLearners: 0 });

    // Results published, but cases on att-1 are still open: it waits; cleared, it goes.
    await raw(`UPDATE exam_contests SET results_published_at = $1 WHERE id = 'ct-1'`, [new Date(clock).toISOString()]);
    expect(await service.sweep()).toMatchObject({ erasedLearners: 1 });
    expect(await raw(`SELECT erased_at IS NOT NULL AS erased FROM attempts WHERE id = 'att-1'`)).toEqual([{ erased: false }]);
    for (const c of opened) await store.decide(S, c.id, "clear", "u-a", "Nothing in it.", new Date(clock));
    await service.sweep();
    expect(await raw(`SELECT id, erased_at IS NOT NULL AS erased FROM attempts ORDER BY id`)).toEqual([
      { id: "att-1", erased: true },
      { id: "att-2", erased: false },
    ]);
    expect(await raw(`SELECT attempt_id FROM contest_devices`)).toEqual([]);

    // Still being sat: left until it closes, then reached by a later sweep.
    await ledger.append(S, attemptId("att-2"), { type: "attempt_submitted", attemptId: attemptId("att-2") });
    await service.sweep();
    expect(await raw(`SELECT erased_at IS NOT NULL AS erased FROM attempts WHERE id = 'att-2'`)).toEqual([{ erased: true }]);
    expect(await service.sweep()).toMatchObject({ erasedLearners: 0 });
  });

  it("keeps a throwaway account's attempt for the similarity run, and its code readable, until the review; never past 180 days", async () => {
    await new PracticeStore(sql).eraseLearner(ORG, "l-1");
    await raw(`UPDATE exam_contests SET state = 'live' WHERE id = 'ct-1'`);
    await service.sweep();
    expect(await raw(`SELECT erased_at IS NOT NULL AS erased FROM attempts WHERE id = 'att-1'`)).toEqual([{ erased: false }]);
    expect(await service.eraseLearner(ORG, "l-1")).toEqual({ erased: 0, waiting: 1 });

    clock = Date.parse("2026-12-20T12:00:00Z") + 180 * DAY;
    expect(await service.eraseLearner(ORG, "l-1")).toEqual({ erased: 1, waiting: 0 });
  });

  it("goes on past a learner or an organisation whose step fails, and says so", async () => {
    const warned: string[] = [];
    class Failing extends IntegrityStore {
      override attemptsOfLearner(scope: Parameters<IntegrityStore["attemptsOfLearner"]>[0], learnerId: string, now: Date) {
        if (learnerId === "l-1") return Promise.reject(new TypeError("a row that cannot be written"));
        return super.attemptsOfLearner(scope, learnerId, now);
      }
    }
    const shaky = new IntegrityService({
      store: new Failing(sql),
      ledger,
      proctor: new ProctorStore(sql, new DataKeys(Buffer.alloc(32, 3).toString("base64"))),
      practice: new PracticeStore(sql),
      identity: new IdentityStore(sql),
      mailer: null,
      audit: async () => undefined,
      publicUrl: "https://exam.test",
      now: () => clock,
      warn: (line) => void warned.push(line),
    });
    await new PracticeStore(sql).eraseLearner(ORG, "l-1");
    await new PracticeStore(sql).eraseLearner(ORG, "l-2");
    expect(await shaky.sweep()).toMatchObject({ erasedLearners: 1 });
    expect(warned).toEqual(["integrity sweep: erased learner l-1 of org-a failed (TypeError)"]);
    expect(await raw(`SELECT display_name FROM contest_registrations WHERE id = 'reg-att-2'`)).toEqual([{ display_name: "Deleted #reg-att-2" }]);
  });

  it("never lets notices that can go nowhere hold up one that can", async () => {
    await events("att-1", "voice", 3, START + 10 * 60_000);
    const [voice] = (await service.evaluate(ORG, "att-1")).filter((c) => c.kind === "voice");
    await store.decide(S, voice!.id, "confirm", "u-a", "Someone answered questions aloud, three times.", new Date(clock));
    await store.countersign(S, voice!.id, "u-b", true, "Agreed.", new Date(clock));
    await raw(`UPDATE integrity_cases SET notify_tries = 1 WHERE id = $1`, [voice!.id]);
    // Sixty countersigned cases, older, of learners whose accounts are gone (or going: the account is erased, not yet the case).
    await raw(
      `INSERT INTO integrity_cases (org_id, id, contest_id, exam_id, attempt_id, learner_id, kind, round, severity, origin, summary, evidence_until,
                                    state, decided_at, decided_by, decision_reason, countersigned_at, countersigned_by)
       SELECT 'org-a', 'gone-' || n, 'ct-1', 'exam-1', 'att-2', CASE WHEN n % 2 = 0 THEN NULL ELSE 'l-2' END, 'manual', n, 'warn', 'person', 'Seen.',
              '2027-06-01T00:00:00Z', 'confirmed', $1, 'u-a', 'Seen.', $1, 'u-b'
         FROM generate_series(1, 60) AS n`,
      [new Date(clock - DAY).toISOString()],
    );
    await new PracticeStore(sql).eraseLearner(ORG, "l-2");
    await service.sweep();
    expect(sent.map((m) => m.to)).toEqual(["one@x.in"]);
    // Those whose learner was still named were tried once and given up at once: staff's list says so.
    expect(await raw(`SELECT count(*)::int AS n FROM integrity_cases WHERE id LIKE 'gone-%' AND notify_tries = 3`)).toEqual([{ n: 30 }]);
  });
});

describe("observations from people", () => {
  it("add a second invigilator's note to the open case, keeping the first one's words, and log each with who wrote it", async () => {
    const first = await service.openManual(staff("inv-a"), "ct-1", { attemptId: "att-2", summary: "A phone face down on the desk", evidence: [] });
    const second = await service.openManual(staff("inv-b"), "ct-1", { attemptId: "att-2", summary: "Someone spoke to them at 10:40", evidence: [] });
    expect(second.id).toBe(first.id);
    expect(second.summary).toBe("A phone face down on the desk; Someone spoke to them at 10:40");
    expect(audited.filter((a) => a.action === "integrity.case_opened").map((a) => [a.actor, a.detail["added"], a.detail["summary"]])).toEqual([
      ["inv-a", false, "A phone face down on the desk"],
      ["inv-b", true, "Someone spoke to them at 10:40"],
    ]);
  });
});

describe("similarity runs", () => {
  it("one at a time in a contest, and a person's at most once a minute", async () => {
    const results = await Promise.allSettled([service.runSimilarity(ORG, "ct-1", staff("rev-a")), service.runSimilarity(ORG, "ct-1")]);
    expect(results.map((r) => r.status).sort()).toEqual(["fulfilled", "rejected"]);
    const refused = results.find((r) => r.status === "rejected") as PromiseRejectedResult;
    expect(refused.reason).toMatchObject({ status: 409, code: "similarity_running" });

    await expect(service.runSimilarity(ORG, "ct-1", staff("rev-b"))).rejects.toMatchObject({ status: 429, code: "too_often" });
    expect(await service.runSimilarity(ORG, "ct-1")).toEqual({ pairs: 0, added: 0 });
    clock += 60_000;
    expect(await service.runSimilarity(ORG, "ct-1", staff("rev-b"))).toEqual({ pairs: 0, added: 0 });
  });
});

describe("the contest sweep's hook", () => {
  it("runs the rules on a live contest a round every five minutes, on every attempt once it ends, and the rest at most a minute apart", async () => {
    const hook = service.sweepHook();
    await events("att-1", "voice", 3, START + 10 * 60_000);
    await hook.live(ORG, { id: "ct-1" }, ["att-1"], clock);
    expect(await store.cases(S, { attemptId: "att-1", kind: "voice" })).toHaveLength(1);

    // A round has begun and is done: nothing new until five minutes after it began.
    await events("att-2", "voice", 3, START + 10 * 60_000);
    await hook.live(ORG, { id: "ct-1" }, ["att-1", "att-2"], clock + 60_000);
    expect(await store.cases(S, { attemptId: "att-2" })).toEqual([]);
    await hook.live(ORG, { id: "ct-1" }, ["att-1", "att-2"], clock + 5 * 60_000);
    expect(await store.cases(S, { attemptId: "att-2", kind: "voice" })).toHaveLength(1);

    // Ended: every attempt of the contest, whether or not it was open.
    await events("att-1", "second_screen", 1, START + 20 * 60_000);
    await hook.ended(ORG, { id: "ct-1" });
    expect(await store.cases(S, { attemptId: "att-1", kind: "second_screen" })).toHaveLength(1);

    // Submissions still with the judge at the end: the contest waits for them (the sweep comes back), up to JUDGE_WAIT_MS.
    await raw(`INSERT INTO contest_submissions (org_id, id, contest_id, attempt_id, letter, question_id, at, language, code_sha256, verdict)
               VALUES ('org-a', 'sub-late', 'ct-1', 'att-2', 'A', 'q_A', $1, 'cpp', $2, 'pending')`, [new Date(clock).toISOString(), HASH]);
    const waited = await hook.ended(ORG, { id: "ct-1" }).catch((error: unknown) => error);
    expect(waited).toBeInstanceOf(ContestError);
    expect(waited).toMatchObject({ status: 409, code: "judging" });
    await raw(`UPDATE contest_submissions SET verdict = 'accepted', judged_at = now() WHERE id = 'sub-late'`);
    await hook.ended(ORG, { id: "ct-1" });
    await raw(`UPDATE contest_submissions SET verdict = 'pending', judged_at = NULL WHERE id = 'sub-late'`);
    await expect(hook.ended(ORG, { id: "ct-1" })).rejects.toMatchObject({ code: "judging" });
    clock += JUDGE_WAIT_MS;
    await hook.ended(ORG, { id: "ct-1" });

    // Notices and the rest: on a tick, at most a minute apart.
    const [one] = await store.cases(S, { attemptId: "att-1", kind: "voice" });
    const [two] = await store.cases(S, { attemptId: "att-2", kind: "voice" });
    for (const c of [one!, two!]) {
      await store.decide(S, c.id, "confirm", "u-a", "Someone answered questions aloud, three times.", new Date(clock));
      await store.countersign(S, c.id, "u-b", true, "Agreed.", new Date(clock));
      await hook.tick(clock + (c === one ? 0 : 30_000));
    }
    expect(sent.map((m) => m.to)).toEqual(["one@x.in"]);
    await hook.tick(clock + 60_000);
    expect(sent.map((m) => m.to)).toEqual(["one@x.in", "two@x.in"]);
  });
});
