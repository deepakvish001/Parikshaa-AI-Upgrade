import { createHash, randomBytes } from "node:crypto";
import {
  EVIDENCE_AROUND_MS,
  SINGLE_REVIEW_APPEAL_WAIT_MS,
  allQuestions,
  decodeCodeAnswer,
  evaluateRules,
  evidenceUntil,
  examId as toExamId,
  foldAttempt,
  isSingleReview,
  orgId as toOrgId,
  reviewRefusal,
  type CaseEvidence,
  type CaseSeverity,
  type CaseState,
  type CodeQuestion,
  type IntegrityKind,
  type LedgerEntry,
  type OrgId,
  type ProctoringPolicy,
  type RuleContext,
  type Timestamp,
} from "@parikshaa/core";
import {
  AppealExists,
  AppendRefused,
  practiceLearner,
  staffScope,
  type AppealRecord,
  type CaseRecord,
  type IdentityStore,
  type IntegrityStore,
  type LearnerCaseRecord,
  type LedgerStore,
  type PairDecision,
  type PairRecord,
  type PairSide,
  type PracticeStore,
  type ProctorStore,
  type ReviewContest,
} from "@parikshaa/store";
import { contestPairsAsync, type ContestCode } from "./contest-similarity.js";
import { ContestError } from "./contest-errors.js";
import type { Mailer } from "./delivery.js";
import { closedOnly } from "./privacy.js";
import type { Actor } from "./staff-auth.js";

/**
 * A proctored contest's review (docs/learn/CONTEST.md §5.10, §5.11, §7.5, §12.1; lane C1c): similarity across the
 * contest and a person's decision on each pair, integrity cases from a rule's observation to a final decision, a
 * learner's view of their own and their appeal, the organisation's number of reviewers, and erasure.
 *
 * Signals are observations; nothing here decides anything about a learner by itself. A rule opens a case for a person
 * to look at; a reviewer confirms or clears it with a reason; a second person countersigns or disagrees (it is open
 * again); only then is the learner told, by email or by opening it first, and their appeal days begin; a third person
 * hears an appeal. How many different people that takes is the organisation's setting (core reviewRefusal). Nothing
 * reaches a public record before {@link publicEligible} (core) says so, and an unrated contest's never.
 */

/** The proctoring events each kind of case is evidence of (§5.10): the rule's own counts, as events a reviewer can see. */
export const EVIDENCE_EVENTS: Readonly<Record<IntegrityKind, readonly string[]>> = {
  tab_switches: ["tab_hidden", "blur"],
  fullscreen_exits: ["fullscreen_exit"],
  paste_outside: ["paste_blocked", "large_paste"],
  devtools: ["devtools", "devtools_key"],
  no_face: ["no_face"],
  many_faces: ["many_faces"],
  face_turned: ["face_turned"],
  face_check: ["face_check_unavailable"],
  camera: ["camera_off", "camera_blocked", "virtual_camera", "frozen_camera"],
  screen_share: ["screen_share_off", "screen_missing"],
  second_screen: ["second_screen"],
  voice: ["voice"],
  sessions: ["session_takeover", "device_changed", "device_cloned", "network_changed"],
  third_eye: ["third_eye_lost"],
  offline: ["offline"],
  typing: ["typing_burst"],
  late_entry: ["late_entry"],
  // The identity photos are the evidence of these two.
  identity: [],
  proxy: [],
  similarity: [],
  manual: [],
};

/** Events (and as many photos around them) a rule's case keeps at a time. */
const EVIDENCE_LIMIT = 40;
/** Notices sent in one sweep of one organisation, and erased learners reached. */
const NOTIFY_BATCH = 50;
const ERASE_BATCH = 20;

// --- what the routes are given --------------------------------------------------------------------------------------------------

export interface PairView {
  readonly letter: string;
  readonly a: PairSide;
  readonly b: PairSide;
  readonly similarity: number;
  readonly shared: number;
  readonly kind: "copy" | "probe";
  readonly decision: PairDecision;
  readonly decidedBy: string | null;
  readonly decidedAt: string | null;
  readonly reason: string | null;
  readonly foundAt: string;
}

export interface CaseSummaryView {
  readonly id: string;
  readonly contestId: string | null;
  readonly attemptId: string;
  readonly displayName: string;
  readonly kind: IntegrityKind;
  readonly round: number;
  readonly severity: CaseSeverity;
  readonly origin: "rule" | "similarity" | "person";
  readonly summary: string;
  readonly state: CaseState;
  readonly openedAt: string;
  readonly decidedAt: string | null;
  readonly countersignedAt: string | null;
  readonly appealDeadline: string | null;
  readonly notifiedAt: string | null;
  readonly notifyTries: number;
  readonly finalAt: string | null;
}

export interface CaseView extends CaseSummaryView {
  readonly examId: string;
  readonly learnerId: string | null;
  readonly rule: string | null;
  readonly evidence: readonly CaseEvidence[];
  readonly evidenceUntil: string;
  readonly history: CaseRecord["history"];
  readonly openedBy: string | null;
  readonly decidedBy: string | null;
  readonly decisionReason: string | null;
  readonly countersignedBy: string | null;
  readonly appeal: AppealRecord | null;
  readonly minReviewers: number;
  readonly singleReview: boolean;
}

export interface LearnerCaseSummary {
  readonly id: string;
  readonly contest: { readonly slug: string; readonly title: string } | null;
  readonly kind: IntegrityKind;
  readonly round: number;
  readonly severity: CaseSeverity;
  readonly summary: string;
  readonly state: Exclude<CaseState, "open" | "cleared">;
  readonly decidedAt: string;
  readonly appealDeadline: string | null;
  readonly finalAt: string | null;
}

export interface LearnerCaseView extends LearnerCaseSummary {
  readonly decisionReason: string;
  readonly countersignedAt: string;
  readonly notifiedAt: string | null;
  readonly singleReview: boolean;
  readonly found: readonly { readonly kind: string; readonly at: string; readonly count: number }[];
  readonly photos: readonly { readonly mediaId: string; readonly kind: "selfie" | "id" | "snapshot" | "screen" | "phone" | "room"; readonly takenAt: string }[];
  readonly appeal: Omit<AppealRecord, "decidedBy" | "caseId" | "learnerId"> | null;
  readonly canAppeal: boolean;
  readonly appealLate: boolean;
}

export interface IntegrityServiceOptions {
  readonly store: IntegrityStore;
  readonly ledger: LedgerStore;
  readonly proctor: ProctorStore;
  readonly practice: PracticeStore;
  readonly identity: IdentityStore;
  readonly mailer: Mailer | null;
  /** A staff action into the audit log (ExamService.recordAudit). */
  readonly audit: (actor: Actor, action: string, target: string, detail: Record<string, unknown>) => Promise<void>;
  readonly publicUrl: string;
  readonly now?: () => Timestamp | number;
  readonly newId?: () => string;
  readonly warn?: (line: string) => void;
}

/** While a contest is live, a round of its rules begins this often (§5.10: every five minutes, and once it ends). */
export const LIVE_RULES_MS = 5 * 60_000;
/** Attempts a tick runs the rules on, of a live contest's round: two thousand in five minutes of 15-second ticks. */
export const LIVE_RULES_BATCH = 100;
/** Notices, final cases, expired ones and erased learners are looked for this often, not on every 15-second tick. */
export const SWEEP_EVERY_MS = 60_000;
/**
 * An ended contest waits this long for the judge's last submissions before similarity runs without them (the judge
 * stuck): those made in the last minutes and after the end are the first to look at (§5.11), so they are waited for.
 */
export const JUDGE_WAIT_MS = 30 * 60_000;
/** A person runs similarity on one contest at most this often (it is heavy work, and the sweep runs it at the end). */
export const SIMILARITY_RUN_EVERY_MS = 60_000;

/**
 * The review's part of the contest sweep, in the shape of contest-sweep.ts's SweepHook (lane C1b): every tick, each
 * live contest's open attempts, and a contest that has ended.
 */
export interface IntegritySweepHook {
  readonly name: string;
  tick(now: number): Promise<void>;
  live(orgId: OrgId, contest: { readonly id: string }, attemptIds: readonly string[], now: number): Promise<void>;
  ended(orgId: OrgId, contest: { readonly id: string }): Promise<void>;
}

/** What a sweep did, for the operator's log. */
export interface IntegritySweep {
  readonly notified: number;
  readonly finalised: number;
  readonly expired: number;
  readonly erasedLearners: number;
}

const notFound = (what: string) => new ContestError(404, "not_found", `No such ${what}`);
const escapeHtml = (text: string) => text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const sha256 = (text: string) => createHash("sha256").update(text, "utf8").digest("hex");

/** The words a refusal of a step says: who else may take it. */
const SAME_PERSON: Record<"decide" | "countersign" | "appeal", string> = {
  decide: "Someone who has not decided or disputed this case before decides it now",
  countersign: "A countersign is someone else's than the decider's",
  appeal: "An appeal is heard by someone who did not decide or countersign the case",
};

export class IntegrityService {
  readonly #o: Required<Omit<IntegrityServiceOptions, "now" | "newId" | "warn">>;
  readonly #now: () => number;
  readonly #newId: () => string;
  readonly #warn: (line: string) => void;
  /** Contests whose similarity is being looked for now, in this process; and when a person last asked, by contest. */
  readonly #similarityRunning = new Set<string>();
  readonly #similarityAskedAt = new Map<string, number>();

  constructor(options: IntegrityServiceOptions) {
    this.#o = options;
    const now = options.now;
    this.#now = now === undefined ? () => Date.now() : () => Number(now());
    this.#newId = options.newId ?? (() => randomBytes(12).toString("base64url"));
    this.#warn = options.warn ?? (() => undefined);
  }

  // --- similarity (§5.11) ---------------------------------------------------------------------------------------------------

  async similarity(actor: Actor, contestId: string, filter: { readonly letter?: string; readonly decision?: PairDecision } = {}): Promise<readonly PairView[]> {
    const scope = staffScope(actor.orgId);
    await this.#contest(actor.orgId, contestId);
    const pairs = await this.#o.store.similarity(scope, contestId, filter);
    const sides = await this.#o.store.sides(scope, contestId, [...new Set(pairs.flatMap((p) => [p.a, p.b]))]);
    return pairs.map((p) => this.#pairView(p, sides));
  }

  /**
   * Look for similar submissions again, across the contest (by a person from the console, or by the sweep once the
   * contest ends). Pairs found before keep their decisions. `pairs`: how many are found now; `added`: how many are new.
   * One run a contest at a time (409 similarity_running), and a person's at most every {@link SIMILARITY_RUN_EVERY_MS}
   * (429 too_often); the work yields to the server's other work as it goes.
   */
  async runSimilarity(orgId: OrgId, contestId: string, actor: Actor | null = null): Promise<{ readonly pairs: number; readonly added: number }> {
    const key = `${orgId}\u0000${contestId}`;
    if (this.#similarityRunning.has(key)) throw new ContestError(409, "similarity_running", "Similarity is being looked for in this contest already: its pairs come when it ends");
    const now = this.#now();
    if (actor !== null) {
      const last = this.#similarityAskedAt.get(key);
      if (last !== undefined && now - last < SIMILARITY_RUN_EVERY_MS) {
        const notBefore = new Date(last + SIMILARITY_RUN_EVERY_MS).toISOString();
        throw new ContestError(429, "too_often", `Similarity was looked for a moment ago: again from ${notBefore}`, { notBefore });
      }
      this.#similarityAskedAt.set(key, now);
    }
    this.#similarityRunning.add(key);
    try {
      return await this.#runSimilarity(orgId, contestId, actor);
    } finally {
      this.#similarityRunning.delete(key);
    }
  }

  async #runSimilarity(orgId: OrgId, contestId: string, actor: Actor | null): Promise<{ readonly pairs: number; readonly added: number }> {
    const scope = staffScope(orgId);
    const contest = await this.#contest(orgId, contestId);
    const inputs = await this.#o.store.similarityInputs(scope, contestId);
    if (inputs.length < 2) return { pairs: 0, added: 0 };
    const exam = await this.#o.ledger.loadExam(scope, toExamId(contest.examId));
    const questions = new Map((exam === null ? [] : allQuestions(exam)).filter((q): q is CodeQuestion => q.kind === "code").map((q) => [q.id as string, q]));
    const letterOf = new Map(inputs.map((s) => [s.letter, s.questionId]));
    const sources = await this.#sources(orgId, contest, inputs, questions);
    const codes: ContestCode[] = inputs.flatMap((s) => {
      const source = sources.get(s.id);
      return source === undefined ? [] : [{ id: s.id, attemptId: s.attemptId, letter: s.letter, language: s.language, verdict: s.verdict, seq: s.seq, afterEnd: s.afterEnd, source }];
    });
    // In steps, the server's other work between them: a contest's beats and submissions are never held up for long.
    const pairs = await contestPairsAsync(codes, (letter, language) => {
      const question = questions.get(letterOf.get(letter) ?? "");
      return question === undefined ? null : (question.starters?.[language] ?? question.starter ?? null);
    });
    const added = await this.#o.store.upsertPairs(scope, contestId, pairs, new Date(this.#now()));
    if (actor !== null) await this.#o.audit(actor, "contest.similarity_run", contestId, { contestId, pairs: pairs.length, added });
    return { pairs: pairs.length, added };
  }

  /**
   * Each submission's code, from its attempt's ledger (answer_submitted): the one whose SHA-256 (of the source, or of the
   * answer as the ledger holds it) is the submission's; failing that, an attempt's answers to a question in order, when
   * there are as many as its submissions. An erased attempt's code cannot be read, and is not compared.
   */
  async #sources(
    orgId: OrgId,
    contest: ReviewContest,
    inputs: readonly { readonly id: string; readonly attemptId: string; readonly questionId: string; readonly codeSha256: string; readonly seq: number }[],
    questions: ReadonlyMap<string, CodeQuestion>,
  ): Promise<ReadonlyMap<string, string>> {
    const out = new Map<string, string>();
    const byAttempt = new Map<string, (typeof inputs)[number][]>();
    for (const s of inputs) byAttempt.set(s.attemptId, [...(byAttempt.get(s.attemptId) ?? []), s]);
    for (const [attemptId, submissions] of byAttempt) {
      // One attempt's at a time, dropped before the next is read: together they are every program anyone handed in.
      const entries: readonly LedgerEntry[] = await this.#o.ledger.load(staffScope(orgId), attemptId as never);
      const answers = new Map<string, { readonly answer: string; readonly source: string }[]>();
      const byHash = new Map<string, string>();
      for (const { event } of entries) {
        if (event.type !== "answer_submitted") continue;
        const question = questions.get(event.response.questionId);
        const source = question === undefined ? event.response.answer : decodeCodeAnswer(event.response.answer, question).source;
        answers.set(event.response.questionId, [...(answers.get(event.response.questionId) ?? []), { answer: event.response.answer, source }]);
        byHash.set(sha256(source), source);
        byHash.set(sha256(event.response.answer), source);
      }
      const byQuestion = new Map<string, (typeof inputs)[number][]>();
      for (const s of submissions) byQuestion.set(s.questionId, [...(byQuestion.get(s.questionId) ?? []), s]);
      for (const [questionId, mine] of byQuestion) {
        const given = answers.get(questionId) ?? [];
        const inOrder = [...mine].sort((x, y) => x.seq - y.seq);
        inOrder.forEach((s, i) => {
          const source = byHash.get(s.codeSha256) ?? (given.length === inOrder.length ? given[i]!.source : undefined);
          if (source !== undefined) out.set(s.id, source);
        });
      }
    }
    return out;
  }

  /**
   * A person's decision on a pair (§5.11): cleared; void one side, the other or both (their submissions stop counting);
   * or a case on each side. The route has asked the permissions each needs.
   */
  async decidePair(actor: Actor, contestId: string, letter: string, a: string, b: string, decision: Exclude<PairDecision, "pending">, reason: string): Promise<void> {
    const scope = staffScope(actor.orgId);
    const contest = await this.#contest(actor.orgId, contestId);
    const pair = await this.#o.store.pair(scope, contestId, a, b);
    if (pair === null || pair.letter !== letter) throw notFound("pair");
    if (pair.decision !== "pending") throw new ContestError(409, "pair_decided", "This pair has been decided already");
    const at = new Date(this.#now());
    if (!(await this.#o.store.decidePair(scope, contestId, a, b, decision, actor.id, reason, at))) {
      throw new ContestError(409, "pair_decided", "This pair has been decided already");
    }
    if (decision === "case") {
      const sides = await this.#o.store.sides(scope, contestId, [a, b]);
      const entrants = await this.#o.store.entrants(scope, contestId);
      const learnerOf = new Map(entrants.map((e) => [e.attemptId, e.learnerId]));
      const percent = Math.round(pair.similarity * 100);
      for (const [mine, theirs] of [
        [a, b],
        [b, a],
      ] as const) {
        const side = sides.get(mine);
        const other = sides.get(theirs);
        if (side === undefined) continue;
        const summary =
          pair.kind === "probe"
            ? `Problem ${letter}: a wrong answer much like another entrant's accepted one that came after it (${percent}% alike)`
            : `Problem ${letter}: code much like another entrant's (${percent}% alike)`;
        const { record, opened } = await this.#o.store.open(scope, {
          id: this.#newId(),
          contestId,
          examId: contest.examId,
          attemptId: side.attemptId,
          learnerId: learnerOf.get(side.attemptId) ?? null,
          kind: "similarity",
          severity: "high",
          origin: "similarity",
          rule: null,
          summary,
          evidence: [
            { type: "pair", id: `${letter}:${a}:${b}`, at: pair.foundAt },
            { type: "submission", id: mine, at: side.at },
            ...(other === undefined ? [] : [{ type: "submission" as const, id: theirs, at: other.at }]),
          ],
          evidenceUntil: new Date(evidenceUntil(Date.parse(contest.endsAt))),
          openedBy: actor.id,
          at,
        });
        // Opened, or added to the open one of its attempt: either way what was observed is in the log, with who did it.
        await this.#o.audit(actor, "integrity.case_opened", record.id, { contestId, attemptId: side.attemptId, kind: "similarity", origin: "similarity", added: !opened, summary });
      }
    }
    await this.#o.audit(actor, "contest.similarity_decided", contestId, { contestId, letter, a, b, decision, reason });
  }

  #pairView(p: PairRecord, sides: ReadonlyMap<string, PairSide>): PairView {
    const side = (id: string): PairSide => sides.get(id) ?? { submissionId: id, attemptId: "", displayName: "", language: "", verdict: "judge_error", at: p.foundAt, afterEnd: false };
    return { letter: p.letter, a: side(p.a), b: side(p.b), similarity: p.similarity, shared: p.shared, kind: p.kind, decision: p.decision, decidedBy: p.decidedBy, decidedAt: p.decidedAt, reason: p.reason, foundAt: p.foundAt };
  }

  // --- rules: from counts to cases (§5.10) ---------------------------------------------------------------------------------------

  /**
   * Run the rules on one attempt of a contest (the sweep: every five minutes while it is live, and once it ends). A rule
   * crossed opens a case, or adds evidence to the open one of its kind; a decided case is never changed (new evidence is
   * the next round). Returns the cases opened.
   */
  async evaluate(orgId: OrgId, attemptId: string): Promise<readonly CaseRecord[]> {
    const scope = staffScope(orgId);
    const entrant = await this.#o.store.entrantOf(scope, attemptId);
    if (entrant === null) return [];
    const contest = await this.#contest(orgId, entrant.contestId);
    const exam = await this.#o.ledger.loadExam(scope, toExamId(contest.examId));
    const policy: ProctoringPolicy | null = exam?.policy.proctoring ?? null;
    const entries = await this.#o.ledger.load(scope, attemptId as never);
    const folded = foldAttempt(entries);
    const projection = folded.ok ? folded.projection : null;
    if (projection?.erasedAt !== null && projection?.erasedAt !== undefined) return [];
    const ended = entries.filter((e) => e.event.type === "attempt_submitted").at(-1)?.timestamp ?? null;
    const now = this.#now();
    const ruleNow = ended === null ? now : Math.min(now, Number(ended));

    // The identity check as a person decided it; unknown (no rule) when the ledger could not be read.
    const review = projection?.identity?.review?.outcome ?? null;
    // "Not taken" only once the attempt has closed: while it is being sat, its lobby may not have reached the photos yet.
    const identity: RuleContext["identity"] =
      projection === null
        ? undefined
        : policy?.identity === true
          ? projection.identity === null
            ? ended === null
              ? undefined
              : "not_taken"
            : (review ?? "pending")
          : review === "rejected"
            ? "rejected"
            : undefined;
    const [counts, near] = await Promise.all([this.#o.store.counts(scope, attemptId), this.#o.store.neighbours(scope, contest.id, attemptId)]);
    const base: RuleContext = { policy, ...(identity === undefined ? {} : { identity }), lateEntryShared: near.sharedEarlier, proxy: { samePhoto: false, sameOriginWithOtherSignal: false } };
    const others = evaluateRules(counts, base, ruleNow).filter((h) => h.kind !== "proxy");
    const hits = evaluateRules(counts, { ...base, proxy: { samePhoto: near.samePhoto, sameOriginWithOtherSignal: near.sameOrigin && others.length > 0 } }, ruleNow);

    const opened: CaseRecord[] = [];
    const at = new Date(now);
    for (const hit of hits) {
      const evidence = await this.#o.store.ruleEvidence(scope, attemptId, EVIDENCE_EVENTS[hit.kind], EVIDENCE_AROUND_MS, EVIDENCE_LIMIT);
      const { record, opened: isNew } = await this.#o.store.open(scope, {
        id: this.#newId(),
        contestId: contest.id,
        examId: contest.examId,
        attemptId,
        learnerId: entrant.learnerId,
        kind: hit.kind,
        severity: hit.severity,
        origin: "rule",
        rule: hit.rule,
        summary: hit.summary,
        evidence,
        evidenceUntil: new Date(evidenceUntil(Date.parse(contest.endsAt))),
        openedBy: null,
        at,
      });
      if (isNew) {
        opened.push(record);
        await this.#o.ledger.appendAudit(scope, { actorKind: "system", actorId: null, action: "integrity.case_opened", target: record.id, detail: { contestId: contest.id, attemptId, kind: hit.kind, rule: hit.rule, round: record.round } });
      }
    }
    return opened;
  }

  /** The rules on every attempt of a contest. Returns how many cases were opened. */
  async evaluateContest(orgId: OrgId, contestId: string): Promise<number> {
    let opened = 0;
    for (const entrant of await this.#o.store.entrants(staffScope(orgId), contestId)) {
      if (entrant.state === "withdrawn") continue;
      opened += (await this.evaluate(orgId, entrant.attemptId)).length;
    }
    return opened;
  }

  // --- cases, for staff ---------------------------------------------------------------------------------------------------------

  async cases(actor: Actor, contestId: string, filter: { readonly state?: CaseState; readonly kind?: IntegrityKind; readonly severity?: CaseSeverity } = {}): Promise<readonly CaseSummaryView[]> {
    const scope = staffScope(actor.orgId);
    await this.#contest(actor.orgId, contestId);
    const [cases, entrants] = await Promise.all([this.#o.store.cases(scope, { ...filter, contestId }), this.#o.store.entrants(scope, contestId)]);
    const names = new Map(entrants.map((e) => [e.attemptId, e.displayName]));
    return cases.map((c) => summaryOf(c, names.get(c.attemptId) ?? ""));
  }

  async get(actor: Actor, contestId: string, caseId: string): Promise<CaseView> {
    const record = await this.#case(actor.orgId, contestId, caseId);
    return this.#view(actor.orgId, record);
  }

  /** An invigilator's observation (kind manual, warn): a case for a reviewer, never a finding by itself. */
  async openManual(actor: Actor, contestId: string, body: { readonly attemptId: string; readonly summary: string; readonly evidence: readonly CaseEvidence[] }): Promise<CaseView> {
    const scope = staffScope(actor.orgId);
    const contest = await this.#contest(actor.orgId, contestId);
    const entrant = await this.#o.store.entrantOf(scope, body.attemptId);
    if (entrant === null || entrant.contestId !== contestId) throw notFound("attempt in this contest");
    const at = new Date(this.#now());
    const { record, opened } = await this.#o.store.open(scope, {
      id: this.#newId(),
      contestId,
      examId: contest.examId,
      attemptId: body.attemptId,
      learnerId: entrant.learnerId,
      kind: "manual",
      severity: "warn",
      origin: "person",
      rule: null,
      summary: body.summary,
      evidence: body.evidence.map((e) => ({ type: e.type, id: e.id, at: new Date(e.at).toISOString() })),
      evidenceUntil: new Date(evidenceUntil(Date.parse(contest.endsAt))),
      openedBy: actor.id,
      at,
    });
    // A second observation on an attempt with a case open is added to it: the log keeps each one's words and who wrote them.
    await this.#o.audit(actor, "integrity.case_opened", record.id, { contestId, attemptId: body.attemptId, kind: "manual", origin: "person", added: !opened, summary: body.summary });
    return this.#view(actor.orgId, record);
  }

  /** A reviewer clears or confirms an open case. A cleared one is closed and never reaches the learner. */
  async decide(actor: Actor, contestId: string, caseId: string, outcome: "clear" | "confirm", reason: string): Promise<CaseView> {
    const before = await this.#case(actor.orgId, contestId, caseId);
    if (before.state !== "open") throw new ContestError(409, "case_not_open", "This case has been decided already");
    await this.#refuse("decide", actor, before);
    const record = await this.#o.store.decide(staffScope(actor.orgId), caseId, outcome, actor.id, reason, new Date(this.#now()));
    if (record === null) throw new ContestError(409, "case_not_open", "This case has been decided already");
    await this.#o.audit(actor, "integrity.case_decided", caseId, { contestId, attemptId: record.attemptId, kind: record.kind, round: record.round, outcome, reason });
    return this.#view(actor.orgId, record);
  }

  /**
   * A second person countersigns a confirmed case, or disagrees with it (it is open again, the decision kept in its
   * history, for someone else to decide). Countersigned, the learner is told now if an email can go.
   */
  async countersign(actor: Actor, contestId: string, caseId: string, agree: boolean, reason: string): Promise<CaseView> {
    const before = await this.#case(actor.orgId, contestId, caseId);
    if (before.state !== "confirmed" || before.countersignedAt !== null) throw new ContestError(409, "not_awaiting_countersign", "Only a confirmed case not yet countersigned can be countersigned");
    await this.#refuse("countersign", actor, before);
    let record = await this.#o.store.countersign(staffScope(actor.orgId), caseId, actor.id, agree, reason, new Date(this.#now()));
    if (record === null) throw new ContestError(409, "not_awaiting_countersign", "Only a confirmed case not yet countersigned can be countersigned");
    await this.#o.audit(actor, agree ? "integrity.case_countersigned" : "integrity.case_disputed", caseId, { contestId, attemptId: record.attemptId, kind: record.kind, reason });
    if (agree) record = (await this.notify(actor.orgId, record)) ?? (await this.#o.store.get(staffScope(actor.orgId), caseId)) ?? record;
    return this.#view(actor.orgId, record);
  }

  /** A third person hears the learner's appeal: upheld or overturned, and final. The learner is told by email. */
  async decideAppeal(actor: Actor, contestId: string, caseId: string, outcome: "upheld" | "overturned", reason: string): Promise<CaseView> {
    const before = await this.#case(actor.orgId, contestId, caseId);
    if (before.state !== "appealed") throw new ContestError(409, "case_not_appealed", "This case has no appeal waiting");
    const appeal = await this.#o.store.appeal(staffScope(actor.orgId), caseId);
    if (appeal === null) throw new ContestError(409, "case_not_appealed", "This case has no appeal waiting");
    await this.#refuse("appeal", actor, before, Date.parse(appeal.filedAt));
    const record = await this.#o.store.decideAppeal(staffScope(actor.orgId), caseId, actor.id, outcome, reason, new Date(this.#now()));
    if (record === null) throw new ContestError(409, "case_not_appealed", "This case has no appeal waiting");
    await this.#o.audit(actor, "integrity.appeal_decided", caseId, { contestId, attemptId: record.attemptId, outcome, reason });
    await this.#tell(actor.orgId, record, "appeal").catch((error: unknown) => this.#warn(`The appeal's outcome could not be emailed for case ${caseId}: ${String(error)}`));
    return this.#view(actor.orgId, record);
  }

  async #refuse(step: "decide" | "countersign" | "appeal", actor: Actor, record: CaseRecord, filedAt: number | null = null): Promise<void> {
    const min = await this.#o.store.minReviewers(actor.orgId);
    const refusal = reviewRefusal(step, actor.id, deciders(record), min, filedAt === null ? null : { filedAt, now: this.#now() });
    if (refusal === "same_person") throw new ContestError(403, "same_person", SAME_PERSON[step], { minReviewers: min });
    if (refusal === "too_soon") {
      const notBefore = new Date((filedAt ?? 0) + SINGLE_REVIEW_APPEAL_WAIT_MS).toISOString();
      throw new ContestError(409, "too_soon", `With a single reviewer an appeal is decided no sooner than a day after it was made: from ${notBefore}`, { notBefore });
    }
  }

  // --- telling the learner (§5.10) ----------------------------------------------------------------------------------------------

  /**
   * Email the learner of a countersigned case; once it went, they are told and their appeal days begin. Without a mail
   * server, or for a learner whose account is gone, nothing is tried: they are told when they open it themselves. An
   * email that fails counts a try; after three the queue says the notice did not reach them, and at once when there is
   * nobody to email (the learner or the site gone). Returns the case as told, or null when it was not told now.
   */
  async notify(orgId: OrgId, record: CaseRecord): Promise<CaseRecord | null> {
    if (record.state !== "confirmed" || record.countersignedAt === null || record.notifiedAt !== null) return null;
    if (this.#o.mailer === null || record.learnerId === null) return null;
    const scope = staffScope(orgId);
    let sent: boolean;
    try {
      sent = await this.#tell(orgId, record, "notice");
    } catch (error) {
      const tries = await this.#o.store.notifyFailed(scope, record.id);
      this.#warn(`An integrity notice could not be emailed (case ${record.id}, try ${tries}): ${String(error)}`);
      return null;
    }
    if (!sent) {
      // Nobody to send to (the account or the site is gone): no later try can do better, so it leaves the queue.
      if (await this.#o.store.notifyGaveUp(scope, record.id)) this.#warn(`An integrity notice has nobody to go to (case ${record.id}): staff's list says it did not reach them`);
      return null;
    }
    const contest = record.contestId === null ? null : await this.#o.store.contest(scope, record.contestId);
    const told = await this.#o.store.markNotified(scope, record.id, new Date(this.#now()), contest?.appealDays ?? 7);
    if (told !== null) await this.#o.ledger.appendAudit(scope, { actorKind: "system", actorId: null, action: "integrity.case_notified", target: record.id, detail: { by: "email", appealDeadline: told.appealDeadline } });
    return told;
  }

  /** The email itself: the notice of a countersigned case, or an appeal's outcome. False when there is nobody to send to. */
  async #tell(orgId: OrgId, record: CaseRecord, what: "notice" | "appeal"): Promise<boolean> {
    if (this.#o.mailer === null || record.learnerId === null || record.contestId === null) return false;
    const [learner, site, contest] = await Promise.all([
      this.#o.practice.learnerById(orgId, record.learnerId),
      this.#o.practice.siteOf(orgId),
      this.#o.store.contest(staffScope(orgId), record.contestId),
    ]);
    if (learner === null || site === null || contest === null) return false;
    const link = `${this.#o.publicUrl.replace(/\/$/, "")}/practice/${site.slug}/contest/${contest.slug}/integrity/${record.id}`;
    const single = isSingleReview(record);
    const lines =
      what === "notice"
        ? [
            `Hello ${learner.name},`,
            `A reviewer looked at what was recorded during ${contest.title} and found that a contest rule was broken: ${record.summary}.`,
            single ? "This was a single review: the organisation has one reviewer, who decided it and confirmed it." : "A second reviewer looked at it too and agreed.",
            `You can see what was found, the reviewer's reason and your own photos of the time, and appeal within ${contest.appealDays} days of this email: ${link}`,
            "Nothing is shown publicly before your appeal is heard, or the appeal time ends.",
          ]
        : [
            `Hello ${learner.name},`,
            `Your appeal about ${contest.title} has been heard: the finding was ${record.state === "overturned" ? "overturned. It is withdrawn and will not be shown anywhere." : "upheld."}`,
            `The reason, and everything about it: ${link}`,
          ];
    await this.#o.mailer.send({
      to: learner.email,
      subject: what === "notice" ? `${contest.title}: a review finding, and how to appeal` : `${contest.title}: your appeal has been heard`,
      text: lines.join("\n\n"),
      html: lines.map((l) => `<p>${escapeHtml(l)}</p>`).join(""),
    });
    return true;
  }

  // --- a learner's own cases (§5.2 #63-#66) -------------------------------------------------------------------------------------

  async forLearner(orgId: OrgId, learnerId: string): Promise<readonly LearnerCaseSummary[]> {
    const cases = await this.#o.store.forLearner(practiceLearner(orgId, learnerId));
    return cases.flatMap((c) => (learnerSummary(c) === null ? [] : [learnerSummary(c)!]));
  }

  /** One of the learner's cases. Opening it the first time, with no email having reached them, tells them: the appeal days start now. */
  async learnerCase(orgId: OrgId, learnerId: string, caseId: string): Promise<LearnerCaseView> {
    let record = await this.#learnerRecord(orgId, learnerId, caseId);
    if (record.notifiedAt === null && record.state === "confirmed") {
      const contest = record.contestId === null ? null : await this.#o.store.contest(staffScope(orgId), record.contestId);
      const told = await this.#o.store.markNotified(staffScope(orgId), caseId, new Date(this.#now()), contest?.appealDays ?? 7);
      if (told !== null) {
        await this.#o.ledger.appendAudit(staffScope(orgId), { actorKind: "system", actorId: null, action: "integrity.case_notified", target: caseId, detail: { by: "learner_opened" } });
        record = await this.#learnerRecord(orgId, learnerId, caseId);
      }
    }
    return this.#learnerView(orgId, learnerId, record);
  }

  /** One of their own photos in a case's evidence; null when the case does not name it, or it is no longer kept. */
  async evidenceImage(orgId: OrgId, learnerId: string, caseId: string, mediaId: string): Promise<{ readonly image: Buffer; readonly type: string } | null> {
    const record = await this.#learnerRecord(orgId, learnerId, caseId);
    if (!record.evidence.some((e) => e.type === "media" && e.id === mediaId)) return null;
    const opened = await this.#o.proctor.open(staffScope(orgId), record.attemptId, mediaId).catch(() => null);
    if (opened === null) return null;
    const png = opened.image.subarray(0, 4).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47]));
    return { image: opened.image, type: png ? "image/png" : "image/jpeg" };
  }

  /** The learner appeals: after the deadline too, marked late (the reason is in what they wrote). One appeal a case. */
  async appeal(orgId: OrgId, learnerId: string, caseId: string, body: string): Promise<LearnerCaseView> {
    let record = await this.#learnerRecord(orgId, learnerId, caseId);
    if (record.notifiedAt === null) {
      await this.learnerCase(orgId, learnerId, caseId);
      record = await this.#learnerRecord(orgId, learnerId, caseId);
    }
    if (record.state !== "confirmed") throw new ContestError(409, "not_appealable", record.state === "appealed" ? "This case has been appealed already" : "This case can no longer be appealed");
    const now = this.#now();
    const late = record.appealDeadline !== null && now > Date.parse(record.appealDeadline);
    try {
      await this.#o.store.fileAppeal(practiceLearner(orgId, learnerId), { id: this.#newId(), caseId, body, late }, new Date(now));
    } catch (error) {
      if (error instanceof AppealExists) throw new ContestError(409, "not_appealable", "This case has been appealed already");
      throw error;
    }
    await this.#o.ledger.appendAudit(staffScope(orgId), { actorKind: "system", actorId: null, action: "integrity.appeal_filed", target: caseId, detail: { learnerId, late } });
    return this.#learnerView(orgId, learnerId, await this.#learnerRecord(orgId, learnerId, caseId));
  }

  async #learnerRecord(orgId: OrgId, learnerId: string, caseId: string): Promise<LearnerCaseRecord> {
    const record = await this.#o.store.learnerCase(practiceLearner(orgId, learnerId), caseId);
    if (record === null || learnerSummary(record) === null) throw notFound("case");
    return record;
  }

  async #learnerView(orgId: OrgId, learnerId: string, record: LearnerCaseRecord): Promise<LearnerCaseView> {
    const scope = staffScope(orgId);
    const eventIds = record.evidence.filter((e) => e.type === "event").map((e) => e.id);
    const mediaIds = record.evidence.filter((e) => e.type === "media").map((e) => e.id);
    const [events, photos, appeal] = await Promise.all([
      this.#o.store.evidenceEvents(scope, record.attemptId, eventIds),
      this.#o.store.evidenceMedia(scope, record.attemptId, mediaIds),
      this.#o.store.appeal(practiceLearner(orgId, learnerId), record.id),
    ]);
    const found = new Map<string, { kind: string; at: string; count: number }>();
    for (const e of events) {
      const before = found.get(e.kind);
      if (before === undefined) found.set(e.kind, { kind: e.kind, at: e.at, count: 1 });
      else before.count += 1;
    }
    const now = this.#now();
    return {
      ...learnerSummary(record)!,
      decisionReason: record.decisionReason ?? "",
      countersignedAt: record.countersignedAt!,
      notifiedAt: record.notifiedAt,
      singleReview: isSingleReview(record),
      found: [...found.values()],
      photos: photos.map((p) => ({ mediaId: p.id, kind: p.kind, takenAt: p.takenAt })),
      appeal: appeal === null ? null : { id: appeal.id, body: appeal.body, filedAt: appeal.filedAt, late: appeal.late, decidedAt: appeal.decidedAt, outcome: appeal.outcome, reason: appeal.reason },
      canAppeal: record.state === "confirmed" && appeal === null && record.notifiedAt !== null,
      appealLate: record.appealDeadline !== null && now > Date.parse(record.appealDeadline),
    };
  }

  // --- the organisation's number of reviewers (§12.1) ------------------------------------------------------------------------

  async reviewers(orgId: OrgId): Promise<{ readonly minReviewers: number; readonly eligible: number }> {
    const [minReviewers, eligible] = await Promise.all([this.#o.store.minReviewers(orgId), this.#o.store.eligibleReviewers(orgId)]);
    return { minReviewers, eligible };
  }

  async setReviewers(actor: Actor, minReviewers: 1 | 2 | 3): Promise<{ readonly minReviewers: number; readonly eligible: number }> {
    const before = await this.#o.store.minReviewers(actor.orgId);
    await this.#o.store.setMinReviewers(actor.orgId, minReviewers);
    await this.#o.audit(actor, "integrity.reviewers_set", actor.orgId, { before, after: minReviewers });
    return this.reviewers(actor.orgId);
  }

  /**
   * What a learner's result page says of integrity (§5.2 #62, §5.10): how many cases of the attempt are still with
   * reviewers (a count, never what they are), and the cases they may see (confirmed and countersigned).
   */
  async resultSummary(orgId: OrgId, attemptId: string): Promise<{ readonly inReview: number; readonly integrity: readonly { readonly id: string; readonly kind: IntegrityKind; readonly state: CaseState; readonly appealDeadline: string | null }[] }> {
    const cases = await this.#o.store.cases(staffScope(orgId), { attemptId });
    const seen = cases.filter((c) => c.countersignedAt !== null && c.state !== "cleared");
    const waiting = cases.filter((c) => c.state === "open" || (c.state === "confirmed" && c.countersignedAt === null));
    return { inReview: waiting.length, integrity: seen.map((c) => ({ id: c.id, kind: c.kind, state: c.state, appealDeadline: c.appealDeadline })) };
  }

  // --- before results are published (§5.2 #38) ------------------------------------------------------------------------------------

  /** Pairs no person has decided yet: results wait for them. */
  pendingPairs(orgId: OrgId, contestId: string): Promise<number> {
    return this.#o.store.pendingPairs(staffScope(orgId), contestId);
  }

  /**
   * Of the attempts whose identity a person looks at before a rated contest's results (the top `identity_review_top` of
   * the board, given by the caller, and everyone with a serious case standing or waiting), those whose identity no
   * person has decided on yet: their photos taken and not reviewed, or not taken when the contest asked for them. A
   * contest whose policy asks for no identity photos has none to look at: only photos taken all the same wait.
   */
  async identitiesPending(orgId: OrgId, contestId: string, topAttemptIds: readonly string[]): Promise<readonly string[]> {
    const scope = staffScope(orgId);
    const contest = await this.#contest(orgId, contestId);
    const exam = await this.#o.ledger.loadExam(scope, toExamId(contest.examId));
    const asked = exam?.policy.proctoring?.identity === true;
    const high = await this.#o.store.highCaseAttempts(scope, contestId);
    const pending: string[] = [];
    for (const attemptId of [...new Set([...topAttemptIds, ...high])].sort()) {
      const folded = foldAttempt(await this.#o.ledger.load(scope, attemptId as never));
      if (!folded.ok) continue;
      if (folded.projection.erasedAt !== null) continue;
      const identity = folded.projection.identity;
      if (identity === null ? asked : identity.review === null) pending.push(attemptId);
    }
    return pending;
  }

  // --- erasure (§7.5) ---------------------------------------------------------------------------------------------------------

  /**
   * A learner's account erased (§7.5): every registration's name and guardian's contact goes now, and their cases stay
   * with the organisation unnamed. Each contest attempt of theirs is erased (its photos, events, device, phone link,
   * warnings, questions and counts; the exports of its contest revoked) once its contest's review no longer rests on it
   * (store erasableSql: results published and nothing about it undecided, or 180 days after the contest), so a
   * throwaway account deleted mid-contest cannot take its code out of the similarity run. The rest are left for the
   * sweep. Returns how many were erased now and how many wait.
   */
  async eraseLearner(orgId: OrgId, learnerId: string): Promise<{ readonly erased: number; readonly waiting: number }> {
    const scope = staffScope(orgId);
    const at = new Date(this.#now());
    let erased = 0;
    let waiting = 0;
    for (const { attemptId, erasable } of await this.#o.store.attemptsOfLearner(scope, learnerId, at)) {
      if (!erasable) {
        waiting += 1;
        continue;
      }
      try {
        if (await this.#o.ledger.erase(scope, attemptId as never, "request", { guard: closedOnly })) {
          erased += 1;
          await this.#o.ledger.appendAudit(scope, { actorKind: "system", actorId: null, action: "attempt.erased", target: attemptId, detail: { reason: "learner_erased", learnerId } });
        }
      } catch (error) {
        if (!(error instanceof AppendRefused)) throw error;
        waiting += 1;
      }
    }
    await this.#o.store.forgetRegistrations(scope, learnerId, at);
    await this.#o.store.forgetLearner(scope, learnerId);
    return { erased, waiting };
  }

  // --- the sweep (ContestSweep, every tick) ------------------------------------------------------------------------------------------

  /**
   * What happens with time, in every organisation: notices emailed for countersigned cases, cases made final once their
   * appeal time ends, open cases cleared by the system once their evidence runs out, and the contest data of learners
   * whose accounts were erased. A step that fails, in one organisation or for one case or learner, is reported (its
   * kind, never its message) and the sweep goes on: one bad row never holds up the rest.
   */
  async sweep(): Promise<IntegritySweep> {
    let notified = 0;
    let finalised = 0;
    let expired = 0;
    let erasedLearners = 0;
    const now = new Date(this.#now());
    const step = async (what: string, fn: () => Promise<void>): Promise<void> => {
      try {
        await fn();
      } catch (error) {
        this.#warn(`integrity sweep: ${what} failed (${error instanceof Error ? error.name : typeof error})`);
      }
    };
    for (const org of await this.#o.identity.organisationIds()) {
      const orgId = toOrgId(org);
      const scope = staffScope(orgId);
      await step(`notices of ${orgId}`, async () => {
        for (const record of await this.#o.store.unnotified(scope, NOTIFY_BATCH)) {
          await step(`the notice of case ${record.id}`, async () => {
            if ((await this.notify(orgId, record)) !== null) notified += 1;
          });
        }
      });
      await step(`final cases of ${orgId}`, async () => {
        finalised += await this.#o.store.finalise(scope, now);
      });
      await step(`expired cases of ${orgId}`, async () => {
        expired += await this.#o.store.expireOpen(scope, now);
      });
      await step(`erased learners of ${orgId}`, async () => {
        for (const learnerId of await this.#o.store.erasedLearners(scope, ERASE_BATCH, now)) {
          await step(`erased learner ${learnerId} of ${orgId}`, async () => {
            await this.eraseLearner(orgId, learnerId);
            erasedLearners += 1;
          });
        }
      });
    }
    return { notified, finalised, expired, erasedLearners };
  }

  /**
   * The review's part of the contest sweep (contest-sweep.ts `ContestSweep.use`, lane C1b; §5.4, §5.10): while a
   * contest is live, a round of the rules on its open attempts every {@link LIVE_RULES_MS}, {@link LIVE_RULES_BATCH} a
   * tick; once it has ended (its last attempt closed) and the judge has judged its last submissions (waited for up to
   * {@link JUDGE_WAIT_MS}), similarity across it and the rules on every attempt, before it goes to review; and, at most
   * every {@link SWEEP_EVERY_MS}, {@link sweep}. A step that throws is the sweep's to report; an ended contest waits for it.
   */
  sweepHook(): IntegritySweepHook {
    // Each live contest's round of the rules: begun at most every LIVE_RULES_MS, worked through a batch a tick, so a
    // large contest never holds up the sweep's other work (its clock, the server's signals).
    const rounds = new Map<string, { readonly startedAt: number; readonly queue: string[] }>();
    // Ended contests waiting for the judge's last submissions: since when.
    const judging = new Map<string, number>();
    let lastSweep = Number.NEGATIVE_INFINITY;
    return {
      name: "integrity",
      tick: async (now) => {
        if (now - lastSweep < SWEEP_EVERY_MS) return;
        lastSweep = now;
        await this.sweep();
      },
      live: async (orgId, contest, attemptIds, now) => {
        const key = `${orgId}\u0000${contest.id}`;
        let round = rounds.get(key);
        if (round === undefined || (round.queue.length === 0 && now - round.startedAt >= LIVE_RULES_MS)) {
          round = { startedAt: now, queue: [...attemptIds] };
          rounds.set(key, round);
        }
        for (const attemptId of round.queue.splice(0, LIVE_RULES_BATCH)) await this.evaluate(orgId, attemptId);
      },
      ended: async (orgId, contest) => {
        const key = `${orgId}\u0000${contest.id}`;
        rounds.delete(key);
        // The judge's last submissions first: those made in the last minutes and after the end are the first to look at
        // (§5.11). Throwing keeps the contest ended, and the sweep comes back next tick; a judge stuck for longer than
        // JUDGE_WAIT_MS is not waited for (a person can run similarity again once it has judged them).
        const pending = await this.#o.store.pendingSubmissions(staffScope(orgId), contest.id);
        if (pending > 0) {
          const now = this.#now();
          const since = judging.get(key) ?? now;
          judging.set(key, since);
          if (now - since < JUDGE_WAIT_MS) throw new ContestError(409, "judging", `${pending} submissions of the contest are still being judged: similarity waits for them`);
          this.#warn(`integrity: contest ${contest.id} ended with ${pending} submissions still not judged after ${JUDGE_WAIT_MS / 60_000} minutes: similarity ran without them`);
        }
        judging.delete(key);
        await this.runSimilarity(orgId, contest.id);
        await this.evaluateContest(orgId, contest.id);
      },
    };
  }

  // --- reading ------------------------------------------------------------------------------------------------------------------

  async #contest(orgId: OrgId, contestId: string): Promise<ReviewContest> {
    const contest = await this.#o.store.contest(staffScope(orgId), contestId);
    if (contest === null) throw notFound("contest");
    return contest;
  }

  async #case(orgId: OrgId, contestId: string, caseId: string): Promise<CaseRecord> {
    await this.#contest(orgId, contestId);
    const record = await this.#o.store.get(staffScope(orgId), caseId);
    if (record === null || record.contestId !== contestId) throw notFound("case");
    return record;
  }

  async #view(orgId: OrgId, record: CaseRecord): Promise<CaseView> {
    const scope = staffScope(orgId);
    const [entrant, appeal, minReviewers] = await Promise.all([this.#o.store.entrantOf(scope, record.attemptId), this.#o.store.appeal(scope, record.id), this.#o.store.minReviewers(orgId)]);
    return {
      ...summaryOf(record, entrant?.displayName ?? ""),
      examId: record.examId,
      learnerId: record.learnerId,
      rule: record.rule,
      evidence: record.evidence,
      evidenceUntil: record.evidenceUntil,
      history: record.history,
      openedBy: record.openedBy,
      decidedBy: record.decidedBy,
      decisionReason: record.decisionReason,
      countersignedBy: record.countersignedBy,
      appeal,
      minReviewers,
      singleReview: isSingleReview(record),
    };
  }
}

/** Who has decided a case so far, as core reviewRefusal reads it. */
function deciders(record: CaseRecord) {
  return { decidedBy: record.decidedBy, countersignedBy: record.countersignedBy, history: record.history.map((h) => ({ decidedBy: h.decidedBy, disputedBy: h.disputedBy })) };
}

function summaryOf(c: CaseRecord, displayName: string): CaseSummaryView {
  return {
    id: c.id,
    contestId: c.contestId,
    attemptId: c.attemptId,
    displayName,
    kind: c.kind,
    round: c.round,
    severity: c.severity,
    origin: c.origin,
    summary: c.summary,
    state: c.state,
    openedAt: c.openedAt,
    decidedAt: c.decidedAt,
    countersignedAt: c.countersignedAt,
    appealDeadline: c.appealDeadline,
    notifiedAt: c.notifiedAt,
    notifyTries: c.notifyTries,
    finalAt: c.finalAt,
  };
}

/** A case as its learner sees it; null for one they never may (open or cleared, or not countersigned). */
function learnerSummary(c: LearnerCaseRecord): LearnerCaseSummary | null {
  if (c.state === "open" || c.state === "cleared" || c.countersignedAt === null || c.decidedAt === null) return null;
  return { id: c.id, contest: c.contest, kind: c.kind, round: c.round, severity: c.severity, summary: c.summary, state: c.state, decidedAt: c.decidedAt, appealDeadline: c.appealDeadline, finalAt: c.finalAt };
}
