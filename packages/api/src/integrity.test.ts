import { PGlite } from "@electric-sql/pglite";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { attemptId, candidateId, examId, orgId, type Exam, type Timestamp } from "@parikshaa/core";
import { DataKeys, IdentityStore, IntegrityStore, LedgerStore, PracticeStore, ProctorStore, migrate, pgliteExecutor, staffScope, type SqlExecutor } from "@parikshaa/store";
import type { EmailMessage } from "./delivery.js";
import { IntegrityService } from "./integrity.js";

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
    audit: async () => undefined,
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

  it("reaches an erased learner's contest data: a finished attempt at once, one still open once it closes, every registration, their cases unnamed", async () => {
    await events("att-1", "voice", 3, START + 10 * 60_000);
    await service.evaluate(ORG, "att-1");
    await raw(`INSERT INTO contest_devices (org_id, attempt_id, device_hash, state, first_seen_at, last_seen_at, ip_hmac, ua_hash, origin_sealed)
               VALUES ('org-a', 'att-1', '${HASH}', 'active', now(), now(), '0123456789abcdef', '0123456789abcdef', 'sealed')`);
    await new PracticeStore(sql).eraseLearner(ORG, "l-1");
    await new PracticeStore(sql).eraseLearner(ORG, "l-2");

    expect(await service.sweep()).toMatchObject({ erasedLearners: 2 });
    expect(await raw(`SELECT id, erased_at IS NOT NULL AS erased FROM attempts ORDER BY id`)).toEqual([
      { id: "att-1", erased: true },
      { id: "att-2", erased: false },
    ]);
    expect(await raw(`SELECT id, display_name FROM contest_registrations ORDER BY id`)).toEqual([
      { id: "reg-att-1", display_name: "Deleted -att-1" },
      { id: "reg-att-2", display_name: "Deleted -att-2" },
      { id: "reg-next01", display_name: "Deleted next01" },
    ]);
    expect(await raw(`SELECT attempt_id FROM contest_devices`)).toEqual([]);
    expect(await raw(`SELECT DISTINCT learner_id FROM integrity_cases`)).toEqual([{ learner_id: null }]);

    // Still being sat: left until it closes, then reached by a later sweep.
    expect(await service.sweep()).toMatchObject({ erasedLearners: 1 });
    await ledger.append(S, attemptId("att-2"), { type: "attempt_submitted", attemptId: attemptId("att-2") });
    await service.sweep();
    expect(await raw(`SELECT erased_at IS NOT NULL AS erased FROM attempts WHERE id = 'att-2'`)).toEqual([{ erased: true }]);
    expect(await service.sweep()).toMatchObject({ erasedLearners: 0 });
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
