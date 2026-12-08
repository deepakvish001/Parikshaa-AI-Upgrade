import type {
  ContestGroup,
  ContestScoring,
  ContestState,
  ContestVisibility,
  EligibilityKind,
  EligibilityRule,
  FeedbackMode,
  ProctoringPreset,
  ResultsVisibility,
  VerdictCode,
} from "@parikshaa/core";
import type { Scope } from "./ledger-store.js";
import type { PracticeScope } from "./practice-store.js";
import type { SqlExecutor } from "./sql.js";

/**
 * A proctored contest's own rows (docs/learn/CONTEST.md §4.3; migrations 0091, 0092, 0093): the contest and its
 * problems, who registered and on what basis, a guardian's consent, and every Submit with its verdict.
 *
 * The contract of lane C0a; lane C1a builds it. Until then every method throws. Staff methods take the
 * organisation's staff scope; a learner's take their Practice scope (`practiceLearner`), whose row-level security
 * lets them read and change only their own registration (0092), and of it only the state, withdrawn_at, the system
 * check and the name (a trigger holds the columns): registering again with another age, rules or basis is the
 * service's, in the staff scope, after its checks. A learner's reads name their columns and never `eligibility`: its
 * lists of addresses stay with staff (§4.1). A guardian's consent is staff's alone.
 */

const notBuilt = (method: string): never => {
  throw new Error(`ContestStore.${method} is not built yet (docs/learn/CONTEST.md §8.2, lane C1a)`);
};

/** Everything about a contest an admin sets in the wizard (§2.2). Times are ISO strings. */
export interface ContestSettings {
  readonly title: string;
  readonly description: string;
  readonly visibility: ContestVisibility;
  readonly rated: boolean;
  readonly registrationOpensAt: string | null;
  readonly registrationClosesAt: string | null;
  readonly lobbyMinutes: number;
  readonly startsAt: string;
  readonly endsAt: string;
  readonly lateEntryMinutes: number;
  readonly scoring: ContestScoring;
  readonly penaltyMinutes: number;
  readonly wrongPenaltyPoints: number;
  readonly freezeMinutes: number;
  readonly results: ResultsVisibility;
  readonly feedback: FeedbackMode;
  readonly maxSubmitsPerProblem: number;
  readonly languages: readonly string[];
  readonly preset: ProctoringPreset;
  readonly eligibility: EligibilityRule;
  readonly capacity: number | null;
  readonly adultsOnly: boolean;
  readonly appealDays: number;
  readonly mediaKeepDays: number;
  readonly identityReviewTop: number;
}

/** A contest as staff read it. `updatedAt` is the stamp a change must have seen ({@link ContestStore.update}). */
export interface ContestRecord extends ContestSettings {
  readonly id: string;
  readonly examId: string;
  readonly slug: string;
  readonly state: ContestState;
  readonly pausedAt: string | null;
  readonly createdBy: string;
  readonly createdAt: string;
  readonly updatedAt: string;
  readonly scheduledBy: string | null;
  readonly scheduledAt: string | null;
  readonly endedBy: string | null;
  readonly endedAt: string | null;
  readonly endReason: string | null;
  readonly resultsPublishedBy: string | null;
  readonly resultsPublishedAt: string | null;
}

/** A contest as a learner's scope reads it: of `eligibility`, only its kind (whether they may is the service's to say). */
export type LearnerContestRecord = Omit<ContestRecord, "eligibility" | "createdBy" | "scheduledBy" | "endedBy" | "resultsPublishedBy" | "identityReviewTop"> & {
  readonly eligibilityKind: EligibilityKind;
};

export interface ExamContestDraft extends ContestSettings {
  readonly id: string;
  readonly examId: string;
  readonly slug: string;
  readonly createdBy: string;
}

export type ContestPatch = Partial<ContestSettings>;

/** A contest's problem: its letter, its fresh question id in the exam, and how it scores. */
export interface ContestProblemRecord {
  readonly letter: string;
  readonly questionId: string;
  /** practice_problems.id it was copied from; null: written in the contest. */
  readonly sourceProblemId: string | null;
  /** The source problem's updated_at when it was copied. */
  readonly sourceStamp: string | null;
  readonly points: number;
  readonly groups: readonly ContestGroup[];
  /** When a reference solution last passed every test in the judge; null: not yet. */
  readonly checkedAt: string | null;
  /** The Hinglish overlay: statement, formats, constraints, sample explanations. Never tests. */
  readonly textHiLatn: Readonly<Record<string, unknown>> | null;
  readonly position: number;
}

export type RegistrationState = "registered" | "withdrawn" | "disqualified";

export interface RegistrationDraft {
  readonly id: string;
  readonly contestId: string;
  readonly learnerId: string;
  /** As core normalDisplayName gives it (NFC), and displayNameProblem passes; 0092 refuses any other. */
  readonly displayName: string;
  readonly adultDeclared: boolean;
  /** Required when they are not an adult (0092): a guardian's consent is asked in the lobby (§12.2). */
  readonly birthYear: number | null;
  /** SHA-256 of the rules as shown. */
  readonly rulesVersion: string;
  /** core contest.ts eligibilityOf. */
  readonly eligibilityBasis: string;
}

export interface RegistrationRecord extends RegistrationDraft {
  readonly state: RegistrationState;
  readonly registeredAt: string;
  readonly withdrawnAt: string | null;
  readonly checkedAt: string | null;
  readonly checkResult: Readonly<Record<string, unknown>> | null;
  readonly invitationId: string | null;
  readonly attemptId: string | null;
  readonly disqualifiedBy: string | null;
  readonly disqualifiedAt: string | null;
  readonly disqualifiedReason: string | null;
}

/** A registration as staff list it: with the learner's account name and address. */
export interface StaffRegistrationRecord extends RegistrationRecord {
  readonly learnerName: string;
  readonly learnerEmail: string;
}

export interface RegistrationCounts {
  readonly registered: number;
  readonly checked: number;
  readonly entered: number;
  readonly withdrawn: number;
  readonly disqualified: number;
}

/**
 * A registration that is not an adult's has no guardian's consent given (§12.2): its invitation is not linked
 * (contest_registrations_guardian_gate). The service refuses first, 403 guardian_consent_required.
 */
export class GuardianConsentRequired extends Error {
  constructor() {
    super("A guardian has not agreed to this learner taking the contest");
    this.name = "GuardianConsentRequired";
  }
}

/** The name is someone else's in this contest (contest_registrations_name). */
export class DisplayNameTaken extends Error {
  constructor() {
    super("Someone in this contest already has that name");
    this.name = "DisplayNameTaken";
  }
}

/** A change made from a contest as it was before someone else changed it. */
export class StaleContest extends Error {
  constructor() {
    super("The contest was changed by someone else since it was read");
    this.name = "StaleContest";
  }
}

// --- guardian consent (§12.2; migration 0092) -----------------------------------------------------------------------

export type GuardianConsentState = "pending" | "given" | "refused" | "expired" | "revoked";

export interface GuardianConsentRecord {
  readonly id: string;
  readonly registrationId: string;
  readonly learnerId: string;
  readonly channel: "email" | "phone";
  readonly contact: string;
  readonly guardianName: string;
  readonly codeExpiresAt: string | null;
  readonly tries: number;
  readonly sends: number;
  readonly lastSentAt: string | null;
  readonly state: GuardianConsentState;
  readonly noticeVersion: number | null;
  readonly noticeHash: string | null;
  readonly decidedAt: string | null;
}

export interface GuardianConsentDraft {
  readonly id: string;
  readonly registrationId: string;
  readonly learnerId: string;
  readonly channel: "email" | "phone";
  readonly contact: string;
  readonly guardianName: string;
  /**
   * HMAC-SHA256 under the server's key of the row's id and the one-time code (as candidate_codes, 0070), hex; never
   * the code, never its plain hash, which a short code's is reversed from in moments.
   */
  readonly codeHash: string;
  readonly codeExpiresAt: Date;
}

/** What a guardian's code did: consent given, a wrong code (one try used), too late, or too many tries. */
export type GuardianCodeOutcome = "given" | "wrong" | "expired" | "locked";

// --- submissions (§5.5; migration 0093) ----------------------------------------------------------------------------------

export interface ContestSubmissionDraft {
  readonly id: string;
  readonly contestId: string;
  readonly attemptId: string;
  readonly letter: string;
  readonly questionId: string;
  /** The ledger's submittedAt: what the board counts, however long the judge's queue was. */
  readonly at: Date;
  readonly language: string;
  readonly codeSha256: string;
  /** Made after the contest's ends_at (an extension). */
  readonly afterEnd: boolean;
}

/** What the judge said. Staff see all of it; a candidate is told only what the contest's feedback allows (§5.5). */
export interface JudgedVerdict {
  readonly verdict: Exclude<VerdictCode, "pending">;
  readonly passed: number | null;
  readonly total: number | null;
  /** IOI points; null in ICPC. */
  readonly score: number | null;
  /** One letter per test run (core contest.ts verdictChar). */
  readonly verdicts: string;
  readonly timesMs: readonly number[];
  readonly maxTimeMs: number | null;
  readonly maxMemoryKb: number | null;
  readonly firstFailed: number | null;
  readonly stoppedEarly: boolean;
  readonly runnerMs: number;
  readonly judgedAt: Date;
}

export interface ContestSubmissionRecord {
  readonly id: string;
  readonly contestId: string;
  readonly attemptId: string;
  readonly letter: string;
  readonly questionId: string;
  readonly seq: number;
  readonly at: string;
  readonly language: string;
  readonly codeSha256: string;
  readonly verdict: VerdictCode;
  readonly passed: number | null;
  readonly total: number | null;
  readonly score: number | null;
  readonly verdicts: string | null;
  readonly timesMs: readonly number[] | null;
  readonly maxTimeMs: number | null;
  readonly maxMemoryKb: number | null;
  readonly firstFailed: number | null;
  readonly stoppedEarly: boolean;
  readonly runnerMs: number | null;
  readonly afterEnd: boolean;
  readonly judgedAt: string | null;
  readonly voidedAt: string | null;
  readonly voidedBy: string | null;
  readonly voidReason: string | null;
}

export interface ContestSubmissionFilter {
  /** Only those after this seq (the live feed). */
  readonly after?: number;
  readonly letter?: string;
  readonly attemptId?: string;
  readonly limit?: number;
}

/** What the board reads (§5.8): neither voided submissions, nor void attempts, nor disqualified registrations. */
export interface ContestBoardRow {
  readonly attemptId: string;
  readonly letter: string;
  readonly seq: number;
  readonly at: string;
  readonly verdict: VerdictCode;
  readonly score: number | null;
  readonly verdicts: string | null;
}

/** The attempt already has a submission in the judge (contest_submissions_one_pending): 409 judging. */
export class Judging extends Error {
  constructor() {
    super("The previous submission is still being judged");
    this.name = "Judging";
  }
}

export class ContestStore {
  readonly #sql: SqlExecutor;

  constructor(sql: SqlExecutor) {
    this.#sql = sql;
  }

  // --- the contest ----------------------------------------------------------------------------------------------------

  /** An organisation's contests, newest start first. */
  list(scope: Scope, filter: { readonly state?: ContestState } = {}): Promise<readonly ContestRecord[]> {
    return notBuilt("list");
  }

  get(scope: Scope, id: string): Promise<ContestRecord | null> {
    return notBuilt("get");
  }

  /** The contest an exam belongs to, if it is a contest's (contestClock, the session lock). */
  byExam(scope: Scope, examId: string): Promise<ContestRecord | null> {
    return notBuilt("byExam");
  }

  /** A contest by its slug, as a learner reads it: once scheduled, never a draft or a cancelled one (0091). */
  bySlug(scope: PracticeScope, slug: string): Promise<LearnerContestRecord | null> {
    return notBuilt("bySlug");
  }

  /** The listed contests a learner sees: live and upcoming first, then past ones, at most `limit`. */
  learnerList(scope: PracticeScope, limit: number): Promise<readonly LearnerContestRecord[]> {
    return notBuilt("learnerList");
  }

  create(scope: Scope, draft: ExamContestDraft): Promise<ContestRecord> {
    return notBuilt("create");
  }

  /** Change settings of a contest last read at `seen` (its updatedAt); throws {@link StaleContest} if it changed since. */
  update(scope: Scope, id: string, seen: string, patch: ContestPatch): Promise<ContestRecord> {
    return notBuilt("update");
  }

  /**
   * Move a contest from one state to another (core contest.ts canMoveContest), recording who and when in the columns
   * the move has (scheduled_*, ended_*, results_published_*). Null when it was not in `from` any more.
   */
  move(scope: Scope, id: string, from: ContestState, to: ContestState, by: string, at: Date, reason: string | null = null): Promise<ContestRecord | null> {
    return notBuilt("move");
  }

  /** Move a scheduled contest's start, end and registration close `minutes` later (§5.2 #80). Null when it is not scheduled. */
  postpone(scope: Scope, id: string, minutes: number, by: string, at: Date): Promise<ContestRecord | null> {
    return notBuilt("postpone");
  }

  // --- problems ---------------------------------------------------------------------------------------------------------

  problems(scope: Scope, contestId: string): Promise<readonly ContestProblemRecord[]> {
    return notBuilt("problems");
  }

  /** Add a problem or replace the one at its letter. */
  putProblem(scope: Scope, contestId: string, problem: ContestProblemRecord): Promise<void> {
    return notBuilt("putProblem");
  }

  removeProblem(scope: Scope, contestId: string, letter: string): Promise<boolean> {
    return notBuilt("removeProblem");
  }

  /** A reference solution passed every test of the problem at `at`. */
  markChecked(scope: Scope, contestId: string, letter: string, at: Date): Promise<boolean> {
    return notBuilt("markChecked");
  }

  // --- registrations ------------------------------------------------------------------------------------------------------

  /** A page of a contest's registrations, for staff, with the learners' names and addresses. */
  registrations(
    scope: Scope,
    contestId: string,
    page: { readonly page: number; readonly size: number; readonly state?: RegistrationState },
  ): Promise<{ readonly rows: readonly StaffRegistrationRecord[]; readonly total: number }> {
    return notBuilt("registrations");
  }

  registrationCounts(scope: Scope, contestId: string): Promise<RegistrationCounts> {
    return notBuilt("registrationCounts");
  }

  /** One learner's registration: staff's scope, or the learner's own. */
  registration(scope: Scope | PracticeScope, contestId: string, learnerId: string): Promise<RegistrationRecord | null> {
    return notBuilt("registration");
  }

  /** The registration an attempt was made for: whether it is disqualified, for the session lock (§5.9). */
  registrationOfAttempt(scope: Scope, attemptId: string): Promise<RegistrationRecord | null> {
    return notBuilt("registrationOfAttempt");
  }

  /**
   * Register, in the learner's own scope; registering again after withdrawing takes the same row (in the learner's
   * scope its state and name only; with another age, rules or basis, the service's staff scope). Throws
   * {@link DisplayNameTaken} when the name is someone else's in the contest.
   */
  register(scope: PracticeScope, draft: RegistrationDraft): Promise<RegistrationRecord> {
    return notBuilt("register");
  }

  /** Withdraw, in the learner's own scope, before the lobby (0092 holds it to that). */
  withdraw(scope: PracticeScope, contestId: string, at: Date): Promise<boolean> {
    return notBuilt("withdraw");
  }

  /** Keep the latest system check's result, in the learner's own scope. */
  saveCheck(scope: PracticeScope, contestId: string, result: Readonly<Record<string, unknown>>, at: Date): Promise<boolean> {
    return notBuilt("saveCheck");
  }

  /**
   * Write the invitation and the attempt the lobby made for a registration (staff's scope). Throws
   * {@link GuardianConsentRequired} for one that is not an adult's without a guardian's consent given.
   */
  linkAttempt(scope: Scope, registrationId: string, invitationId: string, attemptId: string): Promise<void> {
    return notBuilt("linkAttempt");
  }

  disqualify(scope: Scope, registrationId: string, by: string, reason: string, at: Date): Promise<boolean> {
    return notBuilt("disqualify");
  }

  // --- a guardian's consent (§12.2) -------------------------------------------------------------------------------------------

  /**
   * The registration's live request (pending or given), if any, in staff's scope only: the service tells the learner
   * where it stands (its state, when decided, the contact masked), never the code's HMAC or the guardian's contact.
   */
  guardian(scope: Scope, registrationId: string): Promise<GuardianConsentRecord | null> {
    return notBuilt("guardian");
  }

  /** Ask a guardian, revoking any request still pending for the registration (a new contact, a new code). */
  askGuardian(scope: Scope, draft: GuardianConsentDraft, at: Date): Promise<GuardianConsentRecord> {
    return notBuilt("askGuardian");
  }

  /** A new code for the same request (sends + 1, at most 5). Tries count across resends: the request locks at 5 wrong codes. */
  resendGuardian(scope: Scope, id: string, codeHash: string, codeExpiresAt: Date, at: Date): Promise<GuardianConsentRecord | null> {
    return notBuilt("resendGuardian");
  }

  /** A code given back (as its HMAC): consent with the notice shown to the guardian, when it is the right one in time. */
  tryGuardianCode(scope: Scope, id: string, codeHash: string, notice: { readonly version: number; readonly hash: string }, at: Date): Promise<GuardianCodeOutcome> {
    return notBuilt("tryGuardianCode");
  }

  /** The guardian said no. */
  refuseGuardian(scope: Scope, id: string, at: Date): Promise<boolean> {
    return notBuilt("refuseGuardian");
  }

  // --- erasure (§7.4, §7.5) ---------------------------------------------------------------------------------------------------

  /**
   * A learner's account erased (lane C1c, with IntegrityStore.forgetLearner and the erased-learner sweep): in every
   * contest of the organisation, their registrations' names become "Deleted <tail of the registration's id>", and
   * every guardian consent of theirs loses its contact and the guardian's name (''), a pending one revoked with its
   * code. Registrations that never reached an attempt included, which no attempt's erasure reaches. Returns how many
   * rows changed.
   */
  forgetLearner(scope: Scope, learnerId: string, at: Date): Promise<number> {
    return notBuilt("forgetLearner");
  }

  // --- submissions ----------------------------------------------------------------------------------------------------------

  /** A Submit, pending. Throws {@link Judging} when the attempt already has one in the judge. */
  addSubmission(scope: Scope, draft: ContestSubmissionDraft): Promise<{ readonly seq: number }> {
    return notBuilt("addSubmission");
  }

  /** What the judge said of a pending submission; false when it was not pending. */
  setVerdict(scope: Scope, id: string, verdict: JudgedVerdict): Promise<boolean> {
    return notBuilt("setVerdict");
  }

  /** Back to pending, to be judged again (a rejudge); false when another of the attempt's is pending. */
  requeue(scope: Scope, id: string): Promise<boolean> {
    return notBuilt("requeue");
  }

  /** Submissions waiting for the judge since before `before`, oldest first: the sweep judges them again. */
  pending(scope: Scope, before: Date, limit: number): Promise<readonly ContestSubmissionRecord[]> {
    return notBuilt("pending");
  }

  /** The runner's time an attempt's submissions took so far: its judge budget (§5.3). */
  runnerMs(scope: Scope, attemptId: string): Promise<number> {
    return notBuilt("runnerMs");
  }

  /** A contest's submissions, newest first, or after a seq for the live feed. */
  submissions(scope: Scope, contestId: string, filter: ContestSubmissionFilter = {}): Promise<readonly ContestSubmissionRecord[]> {
    return notBuilt("submissions");
  }

  /** One submission: staff's scope, or the candidate's own (0093 lets them read theirs). */
  submission(scope: Scope, id: string): Promise<ContestSubmissionRecord | null> {
    return notBuilt("submission");
  }

  /** What the board counts, up to `until` (a freeze) or all (§5.8). */
  boardRows(scope: Scope, contestId: string, until: Date | null = null): Promise<readonly ContestBoardRow[]> {
    return notBuilt("boardRows");
  }

  /** The contest's latest seq and how many are voided: a board cache's key moves on with either. */
  boardVersion(scope: Scope, contestId: string): Promise<{ readonly maxSeq: number; readonly voided: number }> {
    return notBuilt("boardVersion");
  }

  voidSubmission(scope: Scope, id: string, by: string, reason: string, at: Date): Promise<boolean> {
    return notBuilt("voidSubmission");
  }
}
