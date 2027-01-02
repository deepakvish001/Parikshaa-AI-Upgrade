import type {
  ContestChecks,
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
import { timingSafeEqual } from "node:crypto";
import { anyContestCheck, canMoveContest, contestChecksOf } from "@parikshaa/core";
import { lifecycleSql, lifecycleState, type Scope } from "./ledger-store.js";
import type { PracticeScope } from "./practice-store.js";
import type { SqlExecutor } from "./sql.js";

/**
 * A proctored contest's own rows (docs/learn/CONTEST.md §4.3; migrations 0091, 0092, 0093): the contest and its
 * problems, who registered and on what basis, a guardian's consent, and every Submit with its verdict.
 *
 * Lane C1a's (the contract was lane C0a's). Staff methods take the organisation's staff scope; a learner's take their Practice scope (`practiceLearner`), whose row-level security
 * lets them read and change only their own registration (0092), and of it only the state, withdrawn_at, the system
 * check and the name (a trigger holds the columns): registering again with another age, rules or basis is the
 * service's, in the staff scope, after its checks. A learner's reads name their columns and never `eligibility`: its
 * lists of addresses stay with staff (§4.1). A guardian's consent is staff's alone.
 */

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
  /** The contest's own checks (migration 0127); absent: every one is off. */
  readonly checks?: ContestChecks;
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

/** A registration as staff list it: with the learner's account name and address, their attempt, device and guardian. */
export interface StaffRegistrationRecord extends RegistrationRecord {
  readonly learnerName: string;
  readonly learnerEmail: string;
  /** Where the attempt stands (null: none yet). */
  readonly attemptState: "in_progress" | "submitted" | "graded" | "void" | null;
  /** The attempt's device in use, or the latest one; null: none yet. */
  readonly device: {
    readonly state: "active" | "superseded" | "released";
    readonly lastSeenAt: string;
    readonly ipHmac: string;
    /** The address and browser, sealed under the attempt's key (lane C1b writes it); null once erased or never. */
    readonly originSealed: string | null;
  } | null;
  /** The latest guardian's request's state; null when none was asked. */
  readonly guardianState: GuardianConsentState | null;
  /** That request was refused, and staff have since let the learner ask once more (0174). */
  readonly guardianAskAgain: boolean;
}

/** A contest with what its list shows beside it (§3.3 A1). */
export interface ContestSummaryRecord extends ContestRecord {
  readonly problems: number;
  readonly registered: number;
  /** Integrity cases waiting for a person: open or appealed. */
  readonly openCases: number;
}

/** Someone on a contest's board: their registration and attempt, and whether they are set aside (§5.8). */
export interface ContestEntrant {
  readonly registrationId: string;
  readonly attemptId: string;
  readonly learnerId: string;
  readonly displayName: string;
  readonly learnerName: string;
  readonly learnerEmail: string;
  readonly setAside: "disqualified" | "void" | null;
  readonly setAsideReason: string | null;
}

/** The slug is another contest's in the organisation. */
export class ContestSlugTaken extends Error {
  constructor() {
    super("Another contest already has that slug");
    this.name = "ContestSlugTaken";
  }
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

/** Every place of a contest with a capacity is taken. */
export class ContestFull extends Error {
  constructor() {
    super("Every place in this contest is taken");
    this.name = "ContestFull";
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

/** The registration's guardian refused, and no staff have let the learner ask again since (0174). */
export class GuardianRefused extends Error {
  constructor() {
    super("The guardian refused: staff let the learner ask again first");
    this.name = "GuardianRefused";
  }
}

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
  /** When staff let the learner ask again after this refusal (0174); null: they have not. */
  readonly askAgainAt: string | null;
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

/** A guardian's code checked without being used (their page opened): right, wrong (one try used), too late, too many tries, or decided already. */
export type GuardianCodeCheck = "ok" | "wrong" | "expired" | "locked" | "decided";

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

// --- the store ------------------------------------------------------------------------------------------------------------

/** Either kind of scope a method here takes: staff's or a candidate's (Scope), or a learner's (PracticeScope). */
type AnyScope = Scope | PracticeScope;

/** Run `fn` in a transaction carrying the scope, as row-level security reads it (ledger-store withScope, practice-store scoped). */
function run<T>(sql: SqlExecutor, scope: AnyScope, fn: (tx: SqlExecutor) => Promise<T>): Promise<T> {
  return sql.transaction(fn, {
    "parikshaa.org_id": scope.orgId,
    "parikshaa.actor": scope.actor,
    "parikshaa.attempt_id": scope.actor === "candidate" ? scope.attemptId : "",
    "parikshaa.learner_id": scope.actor === "learner" ? (scope.learnerId ?? "") : "",
  });
}

const isUnique = (error: unknown, constraint?: string): boolean => {
  const e = error as { code?: string; constraint?: string; message?: string };
  if (e.code !== "23505") return false;
  return constraint === undefined || e.constraint === constraint || (e.message ?? "").includes(constraint);
};

const iso = (value: unknown): string => (value instanceof Date ? value.toISOString() : new Date(String(value)).toISOString());
const isoOrNull = (value: unknown): string | null => (value === null || value === undefined ? null : iso(value));
const num = (value: unknown): number => Number(value);
const numOrNull = (value: unknown): number | null => (value === null || value === undefined ? null : Number(value));
const textOrNull = (value: unknown): string | null => (value === null || value === undefined ? null : String(value));
const json = <T>(value: unknown): T => (typeof value === "string" ? (JSON.parse(value) as T) : (value as T));

/** The stamp a change writes: milliseconds, as a page reads it back, and always later than the one before. */
const NEXT_STAMP = `greatest(date_trunc('milliseconds', clock_timestamp()), updated_at + interval '1 millisecond')`;

/** Every setting column, in ContestSettings' order, with how a row's value is read. */
const SETTINGS: readonly (readonly [keyof ContestSettings, string])[] = [
  ["title", "title"],
  ["description", "description"],
  ["visibility", "visibility"],
  ["rated", "rated"],
  ["registrationOpensAt", "registration_opens_at"],
  ["registrationClosesAt", "registration_closes_at"],
  ["lobbyMinutes", "lobby_minutes"],
  ["startsAt", "starts_at"],
  ["endsAt", "ends_at"],
  ["lateEntryMinutes", "late_entry_minutes"],
  ["scoring", "scoring"],
  ["penaltyMinutes", "penalty_minutes"],
  ["wrongPenaltyPoints", "wrong_penalty_points"],
  ["freezeMinutes", "freeze_minutes"],
  ["results", "results"],
  ["feedback", "feedback"],
  ["maxSubmitsPerProblem", "max_submits_per_problem"],
  ["languages", "languages"],
  ["preset", "preset"],
  ["eligibility", "eligibility"],
  ["capacity", "capacity"],
  ["adultsOnly", "adults_only"],
  ["appealDays", "appeal_days"],
  ["mediaKeepDays", "media_keep_days"],
  ["identityReviewTop", "identity_review_top"],
  ["checks", "checks"],
];

/** A setting's value as a query parameter. */
function param(key: keyof ContestSettings, value: unknown): unknown {
  if (key === "eligibility") return JSON.stringify(value);
  if (key === "checks") return JSON.stringify(value ?? {});
  if (key === "languages") return [...(value as readonly string[])];
  return value;
}

/** Columns a learner's scope reads: never `eligibility` (its lists of addresses), nor who on staff did what (§4.1). */
const LEARNER_COLUMNS = `id, exam_id, slug, title, description, state, visibility, rated, registration_opens_at, registration_closes_at,
  lobby_minutes, starts_at, ends_at, late_entry_minutes, scoring, penalty_minutes, wrong_penalty_points, freeze_minutes, results,
  feedback, max_submits_per_problem, languages, preset, eligibility->>'kind' AS eligibility_kind, capacity, adults_only, appeal_days,
  media_keep_days, checks, paused_at, created_at, updated_at, scheduled_at, ended_at, end_reason, results_published_at`;

/** Only when one is on: a contest without them reads as it did before there were any. */
function checksIn(row: Record<string, unknown>): { readonly checks?: ContestChecks } {
  const checks = contestChecksOf(json(row["checks"] ?? {}));
  return anyContestCheck(checks) ? { checks } : {};
}

function settingsOf(row: Record<string, unknown>, withEligibility: boolean): Omit<ContestSettings, "eligibility" | "identityReviewTop"> & Partial<ContestSettings> {
  return {
    title: String(row["title"]),
    description: String(row["description"]),
    visibility: row["visibility"] as ContestVisibility,
    rated: row["rated"] === true,
    registrationOpensAt: isoOrNull(row["registration_opens_at"]),
    registrationClosesAt: isoOrNull(row["registration_closes_at"]),
    lobbyMinutes: num(row["lobby_minutes"]),
    startsAt: iso(row["starts_at"]),
    endsAt: iso(row["ends_at"]),
    lateEntryMinutes: num(row["late_entry_minutes"]),
    scoring: row["scoring"] as ContestScoring,
    penaltyMinutes: num(row["penalty_minutes"]),
    wrongPenaltyPoints: num(row["wrong_penalty_points"]),
    freezeMinutes: num(row["freeze_minutes"]),
    results: row["results"] as ResultsVisibility,
    feedback: row["feedback"] as FeedbackMode,
    maxSubmitsPerProblem: num(row["max_submits_per_problem"]),
    languages: [...(row["languages"] as string[])],
    preset: row["preset"] as ProctoringPreset,
    ...(withEligibility ? { eligibility: json<EligibilityRule>(row["eligibility"]), identityReviewTop: num(row["identity_review_top"]) } : {}),
    capacity: numOrNull(row["capacity"]),
    adultsOnly: row["adults_only"] === true,
    appealDays: num(row["appeal_days"]),
    mediaKeepDays: num(row["media_keep_days"]),
    ...checksIn(row),
  };
}

function contestOf(row: Record<string, unknown>): ContestRecord {
  return {
    ...(settingsOf(row, true) as ContestSettings),
    id: String(row["id"]),
    examId: String(row["exam_id"]),
    slug: String(row["slug"]),
    state: row["state"] as ContestState,
    pausedAt: isoOrNull(row["paused_at"]),
    createdBy: String(row["created_by"]),
    createdAt: iso(row["created_at"]),
    updatedAt: iso(row["updated_at"]),
    scheduledBy: textOrNull(row["scheduled_by"]),
    scheduledAt: isoOrNull(row["scheduled_at"]),
    endedBy: textOrNull(row["ended_by"]),
    endedAt: isoOrNull(row["ended_at"]),
    endReason: textOrNull(row["end_reason"]),
    resultsPublishedBy: textOrNull(row["results_published_by"]),
    resultsPublishedAt: isoOrNull(row["results_published_at"]),
  };
}

function learnerContestOf(row: Record<string, unknown>): LearnerContestRecord {
  return {
    ...settingsOf(row, false),
    id: String(row["id"]),
    examId: String(row["exam_id"]),
    slug: String(row["slug"]),
    state: row["state"] as ContestState,
    pausedAt: isoOrNull(row["paused_at"]),
    createdAt: iso(row["created_at"]),
    updatedAt: iso(row["updated_at"]),
    scheduledAt: isoOrNull(row["scheduled_at"]),
    endedAt: isoOrNull(row["ended_at"]),
    endReason: textOrNull(row["end_reason"]),
    resultsPublishedAt: isoOrNull(row["results_published_at"]),
    eligibilityKind: row["eligibility_kind"] as EligibilityKind,
  };
}

function problemOf(row: Record<string, unknown>): ContestProblemRecord {
  return {
    letter: String(row["letter"]),
    questionId: String(row["question_id"]),
    sourceProblemId: textOrNull(row["source_problem_id"]),
    sourceStamp: textOrNull(row["source_stamp"]),
    points: num(row["points"]),
    groups: json<readonly ContestGroup[]>(row["groups"]),
    checkedAt: isoOrNull(row["checked_at"]),
    textHiLatn: row["text_hi_latn"] === null ? null : json<Readonly<Record<string, unknown>>>(row["text_hi_latn"]),
    position: num(row["position"]),
  };
}

const REGISTRATION_COLUMNS = `r.id, r.contest_id, r.learner_id, r.state, r.display_name, r.adult_declared, r.birth_year, r.rules_version,
  r.eligibility_basis, r.registered_at, r.withdrawn_at, r.checked_at, r.check_result, r.invitation_id, r.attempt_id,
  r.disqualified_by, r.disqualified_at, r.disqualified_reason`;

function registrationOf(row: Record<string, unknown>): RegistrationRecord {
  return {
    id: String(row["id"]),
    contestId: String(row["contest_id"]),
    learnerId: String(row["learner_id"]),
    state: row["state"] as RegistrationState,
    displayName: String(row["display_name"]),
    adultDeclared: row["adult_declared"] === true,
    birthYear: numOrNull(row["birth_year"]),
    rulesVersion: String(row["rules_version"]),
    eligibilityBasis: String(row["eligibility_basis"]),
    registeredAt: iso(row["registered_at"]),
    withdrawnAt: isoOrNull(row["withdrawn_at"]),
    checkedAt: isoOrNull(row["checked_at"]),
    checkResult: row["check_result"] === null ? null : json<Readonly<Record<string, unknown>>>(row["check_result"]),
    invitationId: textOrNull(row["invitation_id"]),
    attemptId: textOrNull(row["attempt_id"]),
    disqualifiedBy: textOrNull(row["disqualified_by"]),
    disqualifiedAt: isoOrNull(row["disqualified_at"]),
    disqualifiedReason: textOrNull(row["disqualified_reason"]),
  };
}

function guardianOf(row: Record<string, unknown>): GuardianConsentRecord {
  return {
    id: String(row["id"]),
    registrationId: String(row["registration_id"]),
    learnerId: String(row["learner_id"]),
    channel: row["channel"] as "email" | "phone",
    contact: String(row["contact"]),
    guardianName: String(row["guardian_name"]),
    codeExpiresAt: isoOrNull(row["code_expires_at"]),
    tries: num(row["tries"]),
    sends: num(row["sends"]),
    lastSentAt: isoOrNull(row["last_sent_at"]),
    state: row["state"] as GuardianConsentState,
    noticeVersion: numOrNull(row["notice_version"]),
    noticeHash: textOrNull(row["notice_hash"]),
    decidedAt: isoOrNull(row["decided_at"]),
    askAgainAt: isoOrNull(row["ask_again_at"]),
  };
}

function submissionOf(row: Record<string, unknown>): ContestSubmissionRecord {
  return {
    id: String(row["id"]),
    contestId: String(row["contest_id"]),
    attemptId: String(row["attempt_id"]),
    letter: String(row["letter"]),
    questionId: String(row["question_id"]),
    seq: num(row["seq"]),
    at: iso(row["at"]),
    language: String(row["language"]),
    codeSha256: String(row["code_sha256"]),
    verdict: row["verdict"] as VerdictCode,
    passed: numOrNull(row["passed"]),
    total: numOrNull(row["total"]),
    score: numOrNull(row["score"]),
    verdicts: textOrNull(row["verdicts"]),
    timesMs: row["times_ms"] === null ? null : (row["times_ms"] as number[]).map(Number),
    maxTimeMs: numOrNull(row["max_time_ms"]),
    maxMemoryKb: numOrNull(row["max_memory_kb"]),
    firstFailed: numOrNull(row["first_failed"]),
    stoppedEarly: row["stopped_early"] === true,
    runnerMs: numOrNull(row["runner_ms"]),
    afterEnd: row["after_end"] === true,
    judgedAt: isoOrNull(row["judged_at"]),
    voidedAt: isoOrNull(row["voided_at"]),
    voidedBy: textOrNull(row["voided_by"]),
    voidReason: textOrNull(row["void_reason"]),
  };
}

/** The most sends and wrong codes a guardian's request takes (0092). */
export const GUARDIAN_MAX_SENDS = 5;
export const GUARDIAN_MAX_TRIES = 5;
/** The most guardians' links sent in a day, across requests: for one learner, and to one address (a parent of several). */
export const GUARDIAN_MAILS_A_DAY = { learner: 10, contact: 20 } as const;

/** Two HMACs, hex, compared in constant time. */
const sameHash = (a: string | null, b: string): boolean => a !== null && a.length === b.length && timingSafeEqual(Buffer.from(a), Buffer.from(b));

export class ContestStore {
  readonly #sql: SqlExecutor;

  constructor(sql: SqlExecutor) {
    this.#sql = sql;
  }

  // --- the contest ----------------------------------------------------------------------------------------------------

  /** An organisation's contests, newest start first. */
  async list(scope: Scope, filter: { readonly state?: ContestState } = {}): Promise<readonly ContestRecord[]> {
    return (await this.summaries(scope, filter)).map(({ problems: _p, registered: _r, openCases: _o, ...record }) => record);
  }

  /** {@link list}, with each contest's problems, registrations and open cases counted (the console's list). */
  summaries(scope: Scope, filter: { readonly state?: ContestState } = {}): Promise<readonly ContestSummaryRecord[]> {
    return run(this.#sql, scope, async (tx) => {
      const rows = await tx.query(
        `SELECT c.*,
                (SELECT count(*) FROM exam_contest_problems p WHERE p.org_id = c.org_id AND p.contest_id = c.id) AS problem_count,
                (SELECT count(*) FROM contest_registrations r WHERE r.org_id = c.org_id AND r.contest_id = c.id AND r.state = 'registered') AS registered_count,
                (SELECT count(*) FROM integrity_cases i WHERE i.org_id = c.org_id AND i.contest_id = c.id AND i.state IN ('open', 'appealed')) AS open_cases
           FROM exam_contests c
          WHERE c.org_id = $1 AND ($2::text IS NULL OR c.state = $2)
          ORDER BY c.starts_at DESC, c.id`,
        [scope.orgId, filter.state ?? null],
      );
      return rows.map((row) => ({ ...contestOf(row), problems: num(row["problem_count"]), registered: num(row["registered_count"]), openCases: num(row["open_cases"]) }));
    });
  }

  async get(scope: Scope, id: string): Promise<ContestRecord | null> {
    const [row] = await run(this.#sql, scope, (tx) => tx.query(`SELECT * FROM exam_contests WHERE org_id = $1 AND id = $2`, [scope.orgId, id]));
    return row === undefined ? null : contestOf(row);
  }

  /** The contest an exam belongs to, if it is a contest's (contestClock, the session lock). */
  async byExam(scope: Scope, examId: string): Promise<ContestRecord | null> {
    const [row] = await run(this.#sql, scope, (tx) => tx.query(`SELECT * FROM exam_contests WHERE org_id = $1 AND exam_id = $2`, [scope.orgId, examId]));
    return row === undefined ? null : contestOf(row);
  }

  /** A contest by its slug in staff's scope, whatever its state. */
  async bySlugForStaff(scope: Scope, slug: string): Promise<ContestRecord | null> {
    const [row] = await run(this.#sql, scope, (tx) => tx.query(`SELECT * FROM exam_contests WHERE org_id = $1 AND slug = $2`, [scope.orgId, slug]));
    return row === undefined ? null : contestOf(row);
  }

  /** A contest by its slug, as a learner reads it: once scheduled, never a draft or a cancelled one (0091). */
  async bySlug(scope: PracticeScope, slug: string): Promise<LearnerContestRecord | null> {
    const [row] = await run(this.#sql, scope, (tx) =>
      tx.query(`SELECT ${LEARNER_COLUMNS} FROM exam_contests WHERE org_id = $1 AND slug = $2 AND state NOT IN ('draft', 'cancelled')`, [scope.orgId, slug]),
    );
    return row === undefined ? null : learnerContestOf(row);
  }

  /**
   * The contests a learner sees: live and upcoming first (soonest first), then past ones (latest first), at most `limit`.
   * An open contest when listed. One with a rule (a list of addresses, domains, a class) only to a signed-in learner
   * the rule lets in (`who`: their address and classes), whether listed or not, so an invited learner finds it in
   * Learn even when the invitation email never came; to nobody else, and never while signed out. The rule's lists are
   * compared here, in the database, and never read out (§4.1): the learner's columns carry only the rule's kind.
   */
  async learnerList(scope: PracticeScope, limit: number, who: { readonly email: string; readonly classIds: readonly string[] } | null = null): Promise<readonly LearnerContestRecord[]> {
    const rows = await run(this.#sql, scope, (tx) =>
      tx.query(
        `SELECT ${LEARNER_COLUMNS} FROM exam_contests
          WHERE org_id = $1 AND state NOT IN ('draft', 'cancelled')
            AND (
              (coalesce(eligibility->>'kind', 'open') = 'open' AND visibility = 'listed')
              OR ($3::text IS NOT NULL AND eligibility->>'kind' = 'list'
                  AND EXISTS (SELECT 1 FROM jsonb_array_elements_text(eligibility->'emails') e WHERE lower(btrim(e)) = lower(btrim($3::text))))
              OR ($3::text IS NOT NULL AND eligibility->>'kind' = 'domains'
                  AND EXISTS (SELECT 1 FROM jsonb_array_elements_text(eligibility->'domains') d
                               WHERE lower(regexp_replace(btrim(d), '^@', '')) = lower(btrim(substring($3::text from '[^@]*$')))))
              OR ($3::text IS NOT NULL AND eligibility->>'kind' = 'class' AND eligibility->>'classId' = ANY($4::text[]))
            )
          ORDER BY (state IN ('scheduled', 'live')) DESC,
                   CASE WHEN state IN ('scheduled', 'live') THEN starts_at END ASC,
                   starts_at DESC, id
          LIMIT $2`,
        [scope.orgId, Math.max(1, Math.floor(limit)), who?.email ?? null, [...(who?.classIds ?? [])]],
      ),
    );
    return rows.map(learnerContestOf);
  }

  /** How many problems and registrations each contest has, read in staff's scope (a learner's reads no problem rows). */
  async counts(scope: Scope, contestIds: readonly string[]): Promise<ReadonlyMap<string, { readonly problems: number; readonly registered: number }>> {
    if (contestIds.length === 0) return new Map();
    const rows = await run(this.#sql, scope, (tx) =>
      tx.query(
        `SELECT c.id,
                (SELECT count(*) FROM exam_contest_problems p WHERE p.org_id = c.org_id AND p.contest_id = c.id) AS problems,
                (SELECT count(*) FROM contest_registrations r WHERE r.org_id = c.org_id AND r.contest_id = c.id AND r.state = 'registered') AS registered
           FROM exam_contests c WHERE c.org_id = $1 AND c.id = ANY($2::text[])`,
        [scope.orgId, [...contestIds]],
      ),
    );
    return new Map(rows.map((row) => [String(row["id"]), { problems: num(row["problems"]), registered: num(row["registered"]) }]));
  }

  /** Throws {@link ContestSlugTaken} when the slug is another contest's. */
  async create(scope: Scope, draft: ExamContestDraft): Promise<ContestRecord> {
    const columns = ["org_id", "id", "exam_id", "slug", "created_by", ...SETTINGS.map(([, column]) => column)];
    const values = [scope.orgId, draft.id, draft.examId, draft.slug, draft.createdBy, ...SETTINGS.map(([key]) => param(key, draft[key]))];
    try {
      const [row] = await run(this.#sql, scope, (tx) =>
        tx.query(
          `INSERT INTO exam_contests (${columns.join(", ")}, updated_at)
           VALUES (${columns.map((_, i) => `$${i + 1}`).join(", ")}, date_trunc('milliseconds', clock_timestamp()))
           RETURNING *`,
          values,
        ),
      );
      return contestOf(row!);
    } catch (error) {
      if (isUnique(error, "exam_contests_org_id_slug_key")) throw new ContestSlugTaken();
      throw error;
    }
  }

  /** Change settings of a contest last read at `seen` (its updatedAt); throws {@link StaleContest} if it changed since. */
  async update(scope: Scope, id: string, seen: string, patch: ContestPatch): Promise<ContestRecord> {
    const changes = SETTINGS.filter(([key]) => patch[key] !== undefined);
    const params: unknown[] = [scope.orgId, id, seen];
    const sets = changes.map(([key, column]) => {
      params.push(param(key, patch[key]));
      return `${column} = $${params.length}`;
    });
    const [row] = await run(this.#sql, scope, (tx) =>
      tx.query(
        `UPDATE exam_contests SET ${[...sets, `updated_at = ${NEXT_STAMP}`].join(", ")}
          WHERE org_id = $1 AND id = $2 AND updated_at = $3::timestamptz RETURNING *`,
        params,
      ),
    );
    if (row === undefined) throw new StaleContest();
    return contestOf(row);
  }

  /**
   * Move a contest from one state to another (core contest.ts canMoveContest), recording who and when in the columns
   * the move has (scheduled_*, ended_*, results_published_*). Null when it was not in `from` any more. A cancel keeps
   * who and why in ended_*: a cancelled contest never ran.
   */
  async move(scope: Scope, id: string, from: ContestState, to: ContestState, by: string, at: Date, reason: string | null = null): Promise<ContestRecord | null> {
    if (!canMoveContest(from, to)) throw new Error(`A contest does not move from ${from} to ${to}`);
    const extra =
      to === "scheduled"
        ? `, scheduled_by = $5, scheduled_at = $6`
        : to === "draft"
          ? `, scheduled_by = NULL, scheduled_at = NULL`
          : to === "ended" || to === "cancelled"
            ? `, ended_by = $5, ended_at = $6, end_reason = $7`
            : to === "published"
              ? `, results_published_by = $5, results_published_at = $6`
              : "";
    const params: unknown[] = [scope.orgId, id, from, to];
    if (extra.includes("$5")) params.push(by, at);
    if (extra.includes("$7")) params.push(reason);
    const [row] = await run(this.#sql, scope, (tx) =>
      tx.query(
        `UPDATE exam_contests SET state = $4, updated_at = ${NEXT_STAMP}${extra}
          WHERE org_id = $1 AND id = $2 AND state = $3 RETURNING *`,
        params,
      ),
    );
    return row === undefined ? null : contestOf(row);
  }

  /** Move a scheduled contest's start, end and registration close `minutes` later (§5.2 #80). Null when it is not scheduled. */
  async postpone(scope: Scope, id: string, minutes: number, by: string, at: Date): Promise<ContestRecord | null> {
    void by;
    void at;
    const [row] = await run(this.#sql, scope, (tx) =>
      tx.query(
        `UPDATE exam_contests
            SET starts_at = starts_at + make_interval(mins => $3),
                ends_at = ends_at + make_interval(mins => $3),
                registration_closes_at = registration_closes_at + make_interval(mins => $3),
                updated_at = ${NEXT_STAMP}
          WHERE org_id = $1 AND id = $2 AND state = 'scheduled' RETURNING *`,
        [scope.orgId, id, Math.floor(minutes)],
      ),
    );
    return row === undefined ? null : contestOf(row);
  }

  /** Set or clear the whole contest's pause mark (lane C1b keeps each pause in contest_pauses). */
  async setPaused(scope: Scope, id: string, pausedAt: Date | null): Promise<ContestRecord | null> {
    const [row] = await run(this.#sql, scope, (tx) =>
      tx.query(`UPDATE exam_contests SET paused_at = $3, updated_at = ${NEXT_STAMP} WHERE org_id = $1 AND id = $2 RETURNING *`, [scope.orgId, id, pausedAt]),
    );
    return row === undefined ? null : contestOf(row);
  }

  /** Move a contest's end (an extension, a pause given back) by `minutes`, which may be negative. */
  async moveEnd(scope: Scope, id: string, minutes: number): Promise<ContestRecord | null> {
    const [row] = await run(this.#sql, scope, (tx) =>
      tx.query(
        `UPDATE exam_contests SET ends_at = ends_at + make_interval(mins => $3), updated_at = ${NEXT_STAMP}
          WHERE org_id = $1 AND id = $2 RETURNING *`,
        [scope.orgId, id, Math.floor(minutes)],
      ),
    );
    return row === undefined ? null : contestOf(row);
  }

  /** Contests of the organisation in these states, for the sweep. */
  async inStates(scope: Scope, states: readonly ContestState[]): Promise<readonly ContestRecord[]> {
    const rows = await run(this.#sql, scope, (tx) =>
      tx.query(`SELECT * FROM exam_contests WHERE org_id = $1 AND state = ANY($2::text[]) ORDER BY starts_at`, [scope.orgId, [...states]]),
    );
    return rows.map(contestOf);
  }

  // --- problems ---------------------------------------------------------------------------------------------------------

  async problems(scope: Scope, contestId: string): Promise<readonly ContestProblemRecord[]> {
    const rows = await run(this.#sql, scope, (tx) =>
      tx.query(`SELECT * FROM exam_contest_problems WHERE org_id = $1 AND contest_id = $2 ORDER BY position, letter`, [scope.orgId, contestId]),
    );
    return rows.map(problemOf);
  }

  /** Add a problem or replace the one at its letter. */
  async putProblem(scope: Scope, contestId: string, problem: ContestProblemRecord): Promise<void> {
    await run(this.#sql, scope, (tx) =>
      tx.query(
        `INSERT INTO exam_contest_problems (org_id, contest_id, letter, question_id, source_problem_id, source_stamp, points, groups, checked_at, text_hi_latn, position)
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11)
         ON CONFLICT (org_id, contest_id, letter) DO UPDATE SET
           question_id = EXCLUDED.question_id, source_problem_id = EXCLUDED.source_problem_id, source_stamp = EXCLUDED.source_stamp,
           points = EXCLUDED.points, groups = EXCLUDED.groups, checked_at = EXCLUDED.checked_at, text_hi_latn = EXCLUDED.text_hi_latn,
           position = EXCLUDED.position`,
        [
          scope.orgId,
          contestId,
          problem.letter,
          problem.questionId,
          problem.sourceProblemId,
          problem.sourceStamp,
          problem.points,
          JSON.stringify(problem.groups),
          problem.checkedAt,
          problem.textHiLatn === null ? null : JSON.stringify(problem.textHiLatn),
          problem.position,
        ],
      ),
    );
  }

  async removeProblem(scope: Scope, contestId: string, letter: string): Promise<boolean> {
    const rows = await run(this.#sql, scope, (tx) =>
      tx.query(`DELETE FROM exam_contest_problems WHERE org_id = $1 AND contest_id = $2 AND letter = $3 RETURNING letter`, [scope.orgId, contestId, letter]),
    );
    return rows.length > 0;
  }

  /** A reference solution passed every test of the problem at `at`. */
  async markChecked(scope: Scope, contestId: string, letter: string, at: Date): Promise<boolean> {
    const rows = await run(this.#sql, scope, (tx) =>
      tx.query(`UPDATE exam_contest_problems SET checked_at = $4 WHERE org_id = $1 AND contest_id = $2 AND letter = $3 RETURNING letter`, [scope.orgId, contestId, letter, at]),
    );
    return rows.length > 0;
  }

  // --- registrations ------------------------------------------------------------------------------------------------------

  /** A page of a contest's registrations, for staff, with the learners' names and addresses, attempts, devices and guardians. */
  async registrations(
    scope: Scope,
    contestId: string,
    page: { readonly page: number; readonly size: number; readonly state?: RegistrationState },
  ): Promise<{ readonly rows: readonly StaffRegistrationRecord[]; readonly total: number }> {
    const size = Math.min(Math.max(1, Math.floor(page.size)), 500);
    const offset = (Math.max(1, Math.floor(page.page)) - 1) * size;
    return run(this.#sql, scope, async (tx) => {
      const rows = await tx.query(
        `SELECT ${REGISTRATION_COLUMNS}, l.name AS learner_name, l.email AS learner_email,
                CASE WHEN r.attempt_id IS NULL THEN NULL ELSE ${lifecycleSql("r.org_id", "r.attempt_id")} END AS lifecycle,
                d.state AS device_state, d.last_seen_at AS device_seen, d.ip_hmac AS device_ip, d.origin_sealed AS device_origin,
                (SELECT g.state FROM contest_guardian_consents g WHERE g.org_id = r.org_id AND g.registration_id = r.id
                  ORDER BY g.created_at DESC, g.id DESC LIMIT 1) AS guardian_state,
                (SELECT g.ask_again_at IS NOT NULL FROM contest_guardian_consents g WHERE g.org_id = r.org_id AND g.registration_id = r.id
                  ORDER BY g.created_at DESC, g.id DESC LIMIT 1) AS guardian_ask_again
           FROM contest_registrations r
           JOIN learners l ON l.id = r.learner_id AND l.org_id = r.org_id
           LEFT JOIN LATERAL (SELECT * FROM contest_devices cd WHERE cd.org_id = r.org_id AND cd.attempt_id = r.attempt_id
                               ORDER BY (cd.state = 'active') DESC, cd.last_seen_at DESC LIMIT 1) d ON true
          WHERE r.org_id = $1 AND r.contest_id = $2 AND ($3::text IS NULL OR r.state = $3)
          ORDER BY r.registered_at, r.id
          LIMIT $4 OFFSET $5`,
        [scope.orgId, contestId, page.state ?? null, size, offset],
      );
      const [count] = await tx.query(`SELECT count(*) AS n FROM contest_registrations WHERE org_id = $1 AND contest_id = $2 AND ($3::text IS NULL OR state = $3)`, [
        scope.orgId,
        contestId,
        page.state ?? null,
      ]);
      return {
        rows: rows.map((row) => ({
          ...registrationOf(row),
          learnerName: String(row["learner_name"]),
          learnerEmail: String(row["learner_email"]),
          attemptState: row["attempt_id"] === null ? null : lifecycleState(textOrNull(row["lifecycle"])),
          device:
            row["device_state"] === null || row["device_state"] === undefined
              ? null
              : {
                  state: row["device_state"] as "active" | "superseded" | "released",
                  lastSeenAt: iso(row["device_seen"]),
                  ipHmac: String(row["device_ip"]),
                  originSealed: textOrNull(row["device_origin"]),
                },
          guardianState: (textOrNull(row["guardian_state"]) as GuardianConsentState | null) ?? null,
          guardianAskAgain: row["guardian_ask_again"] === true,
        })),
        total: num(count!["n"]),
      };
    });
  }

  async registrationCounts(scope: Scope, contestId: string): Promise<RegistrationCounts> {
    const [row] = await run(this.#sql, scope, (tx) =>
      tx.query(
        `SELECT count(*) FILTER (WHERE state = 'registered') AS registered,
                count(*) FILTER (WHERE state = 'registered' AND checked_at IS NOT NULL) AS checked,
                count(*) FILTER (WHERE attempt_id IS NOT NULL) AS entered,
                count(*) FILTER (WHERE state = 'withdrawn') AS withdrawn,
                count(*) FILTER (WHERE state = 'disqualified') AS disqualified
           FROM contest_registrations WHERE org_id = $1 AND contest_id = $2`,
        [scope.orgId, contestId],
      ),
    );
    return {
      registered: num(row!["registered"]),
      checked: num(row!["checked"]),
      entered: num(row!["entered"]),
      withdrawn: num(row!["withdrawn"]),
      disqualified: num(row!["disqualified"]),
    };
  }

  /** One learner's registration: staff's scope, or the learner's own. */
  async registration(scope: Scope | PracticeScope, contestId: string, learnerId: string): Promise<RegistrationRecord | null> {
    const [row] = await run(this.#sql, scope, (tx) =>
      tx.query(`SELECT ${REGISTRATION_COLUMNS} FROM contest_registrations r WHERE r.org_id = $1 AND r.contest_id = $2 AND r.learner_id = $3`, [scope.orgId, contestId, learnerId]),
    );
    return row === undefined ? null : registrationOf(row);
  }

  /** A registration by its id (staff's scope). */
  async registrationById(scope: Scope, id: string): Promise<RegistrationRecord | null> {
    const [row] = await run(this.#sql, scope, (tx) => tx.query(`SELECT ${REGISTRATION_COLUMNS} FROM contest_registrations r WHERE r.org_id = $1 AND r.id = $2`, [scope.orgId, id]));
    return row === undefined ? null : registrationOf(row);
  }

  /** Every contest a learner registered for in the organisation, by contest id: their own scope, or staff's. */
  async registrationsOf(scope: Scope | PracticeScope, learnerId: string): Promise<ReadonlyMap<string, RegistrationRecord>> {
    const rows = await run(this.#sql, scope, (tx) =>
      tx.query(`SELECT ${REGISTRATION_COLUMNS} FROM contest_registrations r WHERE r.org_id = $1 AND r.learner_id = $2`, [scope.orgId, learnerId]),
    );
    return new Map(rows.map((row) => [String(row["contest_id"]), registrationOf(row)]));
  }

  /** The registration an attempt was made for: whether it is disqualified, for the session lock (§5.9). */
  async registrationOfAttempt(scope: Scope, attemptId: string): Promise<RegistrationRecord | null> {
    const [row] = await run(this.#sql, scope, (tx) =>
      tx.query(`SELECT ${REGISTRATION_COLUMNS} FROM contest_registrations r WHERE r.org_id = $1 AND r.attempt_id = $2`, [scope.orgId, attemptId]),
    );
    return row === undefined ? null : registrationOf(row);
  }

  /**
   * Register: a first registration in the learner's own scope (or staff's), and registering again after withdrawing
   * on the same row. In the learner's scope a registration made again changes only its state and name; one with
   * another age, rules or basis is made in the service's staff scope, after its checks (the trigger of 0092 refuses a
   * learner's scope that tries). Throws {@link DisplayNameTaken} when the name is someone else's in the contest.
   *
   * `capacity`, in the staff scope alone (a learner's own sees no other registration): a place is counted and taken in
   * one step, one registration of the contest at a time. Throws {@link ContestFull} when none is left.
   */
  async register(scope: PracticeScope, draft: RegistrationDraft, capacity: number | null = null): Promise<RegistrationRecord> {
    if (capacity !== null && scope.actor !== "staff") throw new Error("A contest's places are counted in the staff scope");
    try {
      return await run(this.#sql, scope, async (tx) => {
        if (capacity !== null) {
          await tx.query(`SELECT pg_advisory_xact_lock(hashtext($1))`, [`contest-places:${scope.orgId}:${draft.contestId}`]);
          const [others] = await tx.query(`SELECT count(*) AS n FROM contest_registrations WHERE org_id = $1 AND contest_id = $2 AND state = 'registered' AND learner_id <> $3`, [
            scope.orgId,
            draft.contestId,
            draft.learnerId,
          ]);
          if (num(others!["n"]) >= capacity) throw new ContestFull();
        }
        const [before] = await tx.query(`SELECT ${REGISTRATION_COLUMNS} FROM contest_registrations r WHERE r.org_id = $1 AND r.contest_id = $2 AND r.learner_id = $3`, [
          scope.orgId,
          draft.contestId,
          draft.learnerId,
        ]);
        if (before === undefined) {
          const [row] = await tx.query(
            `INSERT INTO contest_registrations AS r (org_id, id, contest_id, learner_id, display_name, adult_declared, birth_year, rules_version, eligibility_basis)
             VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9) RETURNING ${REGISTRATION_COLUMNS}`,
            [scope.orgId, draft.id, draft.contestId, draft.learnerId, draft.displayName, draft.adultDeclared, draft.birthYear, draft.rulesVersion, draft.eligibilityBasis],
          );
          return registrationOf(row!);
        }
        const all = scope.actor === "staff";
        const [row] = await tx.query(
          `UPDATE contest_registrations AS r SET state = 'registered', withdrawn_at = NULL, display_name = $3
             ${all ? `, adult_declared = $4, birth_year = $5, rules_version = $6, eligibility_basis = $7, registered_at = now()` : ""}
            WHERE r.org_id = $1 AND r.id = $2 AND r.state IN ('registered', 'withdrawn') RETURNING ${REGISTRATION_COLUMNS}`,
          all
            ? [scope.orgId, before["id"], draft.displayName, draft.adultDeclared, draft.birthYear, draft.rulesVersion, draft.eligibilityBasis]
            : [scope.orgId, before["id"], draft.displayName],
        );
        if (row === undefined) throw new Error("This registration cannot be made again (it was disqualified)");
        return registrationOf(row);
      });
    } catch (error) {
      if (isUnique(error, "contest_registrations_name")) throw new DisplayNameTaken();
      throw error;
    }
  }

  /** Withdraw, in the learner's own scope, before the lobby (0092 holds it to that). */
  async withdraw(scope: PracticeScope, contestId: string, at: Date): Promise<boolean> {
    if (scope.actor !== "learner" || scope.learnerId === null) return false;
    const rows = await run(this.#sql, scope, (tx) =>
      tx.query(
        `UPDATE contest_registrations SET state = 'withdrawn', withdrawn_at = $4
          WHERE org_id = $1 AND contest_id = $2 AND learner_id = $3 AND state = 'registered' AND invitation_id IS NULL RETURNING id`,
        [scope.orgId, contestId, scope.learnerId, at],
      ),
    );
    return rows.length > 0;
  }

  /** Keep the latest system check's result, in the learner's own scope. */
  async saveCheck(scope: PracticeScope, contestId: string, result: Readonly<Record<string, unknown>>, at: Date): Promise<boolean> {
    if (scope.actor !== "learner" || scope.learnerId === null) return false;
    const rows = await run(this.#sql, scope, (tx) =>
      tx.query(
        `UPDATE contest_registrations SET checked_at = $4, check_result = $5
          WHERE org_id = $1 AND contest_id = $2 AND learner_id = $3 AND state = 'registered' AND invitation_id IS NULL RETURNING id`,
        [scope.orgId, contestId, scope.learnerId, at, JSON.stringify(result)],
      ),
    );
    return rows.length > 0;
  }

  /**
   * Write the invitation the lobby made for a registration (staff's scope), before its attempt. Throws
   * {@link GuardianConsentRequired} for one that is not an adult's without a guardian's consent given. False when the
   * registration has another invitation already, or is not registered.
   */
  async linkInvitation(scope: Scope, registrationId: string, invitationId: string): Promise<boolean> {
    try {
      const rows = await run(this.#sql, scope, (tx) =>
        tx.query(
          `UPDATE contest_registrations SET invitation_id = $3
            WHERE org_id = $1 AND id = $2 AND state = 'registered' AND invitation_id IS NULL RETURNING id`,
          [scope.orgId, registrationId, invitationId],
        ),
      );
      return rows.length > 0;
    } catch (error) {
      if (isGuardianGate(error)) throw new GuardianConsentRequired();
      throw error;
    }
  }

  /**
   * Write the invitation and the attempt the lobby made for a registration (staff's scope). Throws
   * {@link GuardianConsentRequired} for one that is not an adult's without a guardian's consent given.
   */
  async linkAttempt(scope: Scope, registrationId: string, invitationId: string, attemptId: string): Promise<void> {
    try {
      await run(this.#sql, scope, (tx) =>
        tx.query(
          `UPDATE contest_registrations SET invitation_id = $3, attempt_id = $4
            WHERE org_id = $1 AND id = $2 AND (invitation_id IS NULL OR invitation_id = $3) AND (attempt_id IS NULL OR attempt_id = $4)`,
          [scope.orgId, registrationId, invitationId, attemptId],
        ),
      );
    } catch (error) {
      if (isGuardianGate(error)) throw new GuardianConsentRequired();
      throw error;
    }
  }

  async disqualify(scope: Scope, registrationId: string, by: string, reason: string, at: Date): Promise<boolean> {
    const rows = await run(this.#sql, scope, (tx) =>
      tx.query(
        `UPDATE contest_registrations
            SET state = 'disqualified', withdrawn_at = NULL, disqualified_by = $3, disqualified_reason = $4, disqualified_at = $5
          WHERE org_id = $1 AND id = $2 AND state <> 'disqualified' RETURNING id`,
        [scope.orgId, registrationId, by, reason, at],
      ),
    );
    return rows.length > 0;
  }

  // --- a guardian's consent (§12.2) -------------------------------------------------------------------------------------------

  /**
   * The registration's latest request, whatever its state (pending, given, refused, expired, revoked), in staff's scope
   * only: the service tells the learner where it stands (its state, when decided, the contact masked), never the code's
   * HMAC or the guardian's contact.
   */
  async guardian(scope: Scope, registrationId: string): Promise<GuardianConsentRecord | null> {
    const [row] = await run(this.#sql, scope, (tx) =>
      tx.query(`SELECT * FROM contest_guardian_consents WHERE org_id = $1 AND registration_id = $2 ORDER BY created_at DESC, id DESC LIMIT 1`, [scope.orgId, registrationId]),
    );
    return row === undefined ? null : guardianOf(row);
  }

  /** A request by its id (staff's scope): the guardian's link names it. */
  async guardianById(scope: Scope, id: string): Promise<GuardianConsentRecord | null> {
    const [row] = await run(this.#sql, scope, (tx) => tx.query(`SELECT * FROM contest_guardian_consents WHERE org_id = $1 AND id = $2`, [scope.orgId, id]));
    return row === undefined ? null : guardianOf(row);
  }

  /**
   * Ask a guardian, revoking any request still pending for the registration (a new contact, a new code). Null, and
   * nothing changed, once {@link GUARDIAN_MAILS_A_DAY} links of this learner's, or to this address, went out in a day:
   * a request's own count starts again with each new one. Throws {@link GuardianRefused}, and changes nothing, while a
   * refusal stands.
   */
  async askGuardian(scope: Scope, draft: GuardianConsentDraft, at: Date): Promise<GuardianConsentRecord | null> {
    return run(this.#sql, scope, async (tx) => {
      const [sent] = await tx.query(
        `SELECT coalesce(sum(sends) FILTER (WHERE learner_id = $2), 0)::int AS mine, coalesce(sum(sends) FILTER (WHERE contact = $3), 0)::int AS theirs
           FROM contest_guardian_consents WHERE org_id = $1 AND last_sent_at > $4 AND (learner_id = $2 OR contact = $3)`,
        [scope.orgId, draft.learnerId, draft.contact, new Date(at.getTime() - 86_400_000)],
      );
      if (num(sent!["mine"]) >= GUARDIAN_MAILS_A_DAY.learner || num(sent!["theirs"]) >= GUARDIAN_MAILS_A_DAY.contact) return null;
      await tx.query(
        `UPDATE contest_guardian_consents SET state = 'revoked', code_hash = NULL, decided_at = $3
          WHERE org_id = $1 AND registration_id = $2 AND state = 'pending'`,
        [scope.orgId, draft.registrationId, at],
      );
      // Read after the line above, which waits for a guardian answering at this moment.
      const [refused] = await tx.query(`SELECT 1 FROM contest_guardian_consents WHERE org_id = $1 AND registration_id = $2 AND state = 'refused' AND ask_again_at IS NULL LIMIT 1`, [scope.orgId, draft.registrationId]);
      if (refused !== undefined) throw new GuardianRefused();
      const [row] = await tx.query(
        `INSERT INTO contest_guardian_consents (org_id, id, registration_id, learner_id, channel, contact, guardian_name, code_hash, code_expires_at, sends, last_sent_at, created_at)
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, 1, $10, $10) RETURNING *`,
        [scope.orgId, draft.id, draft.registrationId, draft.learnerId, draft.channel, draft.contact, draft.guardianName, draft.codeHash, draft.codeExpiresAt, at],
      );
      return guardianOf(row!);
    });
  }

  /** A new code for the same request (sends + 1, at most 5). Tries count across resends: the request locks at 5 wrong codes. */
  async resendGuardian(scope: Scope, id: string, codeHash: string, codeExpiresAt: Date, at: Date): Promise<GuardianConsentRecord | null> {
    const [row] = await run(this.#sql, scope, (tx) =>
      tx.query(
        `UPDATE contest_guardian_consents SET code_hash = $3, code_expires_at = $4, sends = sends + 1, last_sent_at = $5
          WHERE org_id = $1 AND id = $2 AND state = 'pending' AND sends < ${GUARDIAN_MAX_SENDS} AND tries < ${GUARDIAN_MAX_TRIES} RETURNING *`,
        [scope.orgId, id, codeHash, codeExpiresAt, at],
      ),
    );
    return row === undefined ? null : guardianOf(row);
  }

  /**
   * Check a code without using it (the guardian's page opened): a wrong one uses one of the request's tries. Once agreed
   * to or refused, the code is gone and the page says so for as long as the link was to work; a request replaced by a
   * newer one opens nothing.
   */
  async checkGuardianCode(scope: Scope, id: string, codeHash: string, at: Date): Promise<GuardianCodeCheck> {
    return run(this.#sql, scope, async (tx) => {
      const [row] = await tx.query(`SELECT * FROM contest_guardian_consents WHERE org_id = $1 AND id = $2 FOR UPDATE`, [scope.orgId, id]);
      if (row === undefined) return "wrong";
      const expires = row["code_expires_at"];
      const late = expires !== null && new Date(iso(expires)).getTime() <= at.getTime();
      if (row["state"] === "given" || row["state"] === "refused") return late ? "expired" : "decided";
      if (row["state"] !== "pending") return "wrong";
      if (num(row["tries"]) >= GUARDIAN_MAX_TRIES) return "locked";
      if (!sameHash(textOrNull(row["code_hash"]), codeHash)) {
        const [after] = await tx.query(`UPDATE contest_guardian_consents SET tries = tries + 1 WHERE org_id = $1 AND id = $2 RETURNING tries`, [scope.orgId, id]);
        return num(after!["tries"]) >= GUARDIAN_MAX_TRIES ? "locked" : "wrong";
      }
      return late ? "expired" : "ok";
    });
  }

  /** A code given back (as its HMAC): consent with the notice shown to the guardian, when it is the right one in time. */
  async tryGuardianCode(scope: Scope, id: string, codeHash: string, notice: { readonly version: number; readonly hash: string }, at: Date): Promise<GuardianCodeOutcome> {
    return run(this.#sql, scope, async (tx) => {
      const [row] = await tx.query(`SELECT * FROM contest_guardian_consents WHERE org_id = $1 AND id = $2 FOR UPDATE`, [scope.orgId, id]);
      if (row === undefined || row["state"] !== "pending" || num(row["tries"]) >= GUARDIAN_MAX_TRIES) return "locked";
      if (!sameHash(textOrNull(row["code_hash"]), codeHash)) {
        const [after] = await tx.query(`UPDATE contest_guardian_consents SET tries = tries + 1 WHERE org_id = $1 AND id = $2 RETURNING tries`, [scope.orgId, id]);
        return num(after!["tries"]) >= GUARDIAN_MAX_TRIES ? "locked" : "wrong";
      }
      const expires = row["code_expires_at"];
      if (expires !== null && new Date(iso(expires)).getTime() <= at.getTime()) return "expired";
      await tx.query(
        `UPDATE contest_guardian_consents SET state = 'given', code_hash = NULL, notice_version = $3, notice_hash = $4, decided_at = $5
          WHERE org_id = $1 AND id = $2`,
        [scope.orgId, id, notice.version, notice.hash, at],
      );
      return "given";
    });
  }

  /** The guardian said no. */
  async refuseGuardian(scope: Scope, id: string, at: Date): Promise<boolean> {
    const rows = await run(this.#sql, scope, (tx) =>
      tx.query(
        `UPDATE contest_guardian_consents SET state = 'refused', code_hash = NULL, decided_at = $3
          WHERE org_id = $1 AND id = $2 AND state = 'pending' RETURNING id`,
        [scope.orgId, id, at],
      ),
    );
    return rows.length > 0;
  }

  /** Staff let the learner ask once more after a refusal (0174): the request it was of, or null when none stands. A later refusal stands again. */
  async allowGuardianAgain(scope: Scope, registrationId: string, by: string, at: Date): Promise<string | null> {
    const [row] = await run(this.#sql, scope, (tx) =>
      tx.query(
        `UPDATE contest_guardian_consents SET ask_again_at = $3, ask_again_by = $4
          WHERE org_id = $1 AND registration_id = $2 AND state = 'refused' AND ask_again_at IS NULL RETURNING id`,
        [scope.orgId, registrationId, at, by],
      ),
    );
    return row === undefined ? null : String(row["id"]);
  }

  // --- erasure (§7.4, §7.5) ---------------------------------------------------------------------------------------------------

  /**
   * A learner's account erased (lane C1c, with IntegrityStore.forgetLearner and the erased-learner sweep): in every
   * contest of the organisation, their registrations' names become "Deleted <tail of the registration's id>", and
   * every guardian consent of theirs loses its contact and the guardian's name (''), a pending one revoked with its
   * code. Registrations that never reached an attempt included, which no attempt's erasure reaches. Returns how many
   * rows changed.
   */
  async forgetLearner(scope: Scope, learnerId: string, at: Date): Promise<number> {
    return run(this.#sql, scope, async (tx) => {
      const names = await tx.query(
        `UPDATE contest_registrations SET display_name = 'Deleted ' || right(regexp_replace(id, '[^A-Za-z0-9]', '', 'g'), 6)
          WHERE org_id = $1 AND learner_id = $2 AND display_name NOT LIKE 'Deleted %' RETURNING id`,
        [scope.orgId, learnerId],
      );
      const guardians = await tx.query(
        `UPDATE contest_guardian_consents
            SET contact = '', guardian_name = '',
                state = CASE WHEN state = 'pending' THEN 'revoked' ELSE state END,
                code_hash = CASE WHEN state = 'pending' THEN NULL ELSE code_hash END,
                decided_at = CASE WHEN state = 'pending' THEN $3 ELSE decided_at END
          WHERE org_id = $1 AND learner_id = $2 AND (contact <> '' OR guardian_name <> '' OR state = 'pending') RETURNING id`,
        [scope.orgId, learnerId, at],
      );
      return names.length + guardians.length;
    });
  }

  // --- submissions ----------------------------------------------------------------------------------------------------------

  /** A Submit, pending. Throws {@link Judging} when the attempt already has one in the judge. */
  async addSubmission(scope: Scope, draft: ContestSubmissionDraft): Promise<{ readonly seq: number }> {
    try {
      const [row] = await run(this.#sql, scope, (tx) =>
        tx.query(
          `INSERT INTO contest_submissions (org_id, id, contest_id, attempt_id, letter, question_id, at, language, code_sha256, verdict, after_end)
           VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, 'pending', $10) RETURNING seq`,
          [scope.orgId, draft.id, draft.contestId, draft.attemptId, draft.letter, draft.questionId, draft.at, draft.language, draft.codeSha256, draft.afterEnd],
        ),
      );
      return { seq: num(row!["seq"]) };
    } catch (error) {
      if (isUnique(error, "contest_submissions_one_pending")) throw new Judging();
      throw error;
    }
  }

  /** What the judge said of a pending submission; false when it was not pending. */
  async setVerdict(scope: Scope, id: string, verdict: JudgedVerdict): Promise<boolean> {
    const rows = await run(this.#sql, scope, (tx) =>
      tx.query(
        `UPDATE contest_submissions
            SET verdict = $3, passed = $4, total = $5, score = $6, verdicts = $7, times_ms = $8, max_time_ms = $9, max_memory_kb = $10,
                first_failed = $11, stopped_early = $12, runner_ms = $13, judged_at = $14
          WHERE org_id = $1 AND id = $2 AND verdict = 'pending' RETURNING id`,
        [
          scope.orgId,
          id,
          verdict.verdict,
          verdict.passed,
          verdict.total,
          verdict.score,
          verdict.verdicts,
          [...verdict.timesMs],
          verdict.maxTimeMs,
          verdict.maxMemoryKb,
          verdict.firstFailed,
          verdict.stoppedEarly,
          Math.max(0, Math.round(verdict.runnerMs)),
          verdict.judgedAt,
        ],
      ),
    );
    return rows.length > 0;
  }

  /** Back to pending, to be judged again (a rejudge); false when another of the attempt's is pending, or it is pending already. */
  async requeue(scope: Scope, id: string): Promise<boolean> {
    try {
      const rows = await run(this.#sql, scope, (tx) =>
        tx.query(
          `UPDATE contest_submissions
              SET verdict = 'pending', passed = NULL, total = NULL, score = NULL, verdicts = NULL, times_ms = NULL, max_time_ms = NULL,
                  max_memory_kb = NULL, first_failed = NULL, stopped_early = false, runner_ms = NULL, judged_at = NULL
            WHERE org_id = $1 AND id = $2 AND verdict <> 'pending' RETURNING id`,
          [scope.orgId, id],
        ),
      );
      return rows.length > 0;
    } catch (error) {
      if (isUnique(error, "contest_submissions_one_pending")) return false;
      throw error;
    }
  }

  /** Submissions waiting for the judge since before `before`, oldest first: the sweep judges them again. */
  async pending(scope: Scope, before: Date, limit: number): Promise<readonly ContestSubmissionRecord[]> {
    const rows = await run(this.#sql, scope, (tx) =>
      tx.query(`SELECT * FROM contest_submissions WHERE org_id = $1 AND verdict = 'pending' AND at < $2 ORDER BY at, seq LIMIT $3`, [
        scope.orgId,
        before,
        Math.max(1, Math.floor(limit)),
      ]),
    );
    return rows.map(submissionOf);
  }

  /** The runner's time an attempt's submissions took so far: its judge budget (§5.3). */
  async runnerMs(scope: Scope, attemptId: string): Promise<number> {
    const [row] = await run(this.#sql, scope, (tx) =>
      tx.query(`SELECT coalesce(sum(runner_ms), 0) AS ms FROM contest_submissions WHERE org_id = $1 AND attempt_id = $2`, [scope.orgId, attemptId]),
    );
    return num(row!["ms"]);
  }

  /** A contest's submissions: newest first, or the ones after a seq, oldest first, for the live feed. */
  async submissions(scope: Scope, contestId: string, filter: ContestSubmissionFilter = {}): Promise<readonly ContestSubmissionRecord[]> {
    const limit = Math.min(Math.max(1, Math.floor(filter.limit ?? 200)), 5000);
    const rows = await run(this.#sql, scope, (tx) =>
      tx.query(
        `SELECT * FROM contest_submissions
          WHERE org_id = $1 AND contest_id = $2 AND ($3::bigint IS NULL OR seq > $3) AND ($4::text IS NULL OR letter = $4)
            AND ($5::text IS NULL OR attempt_id = $5)
          ORDER BY CASE WHEN $3::bigint IS NULL THEN -seq ELSE seq END
          LIMIT $6`,
        [scope.orgId, contestId, filter.after ?? null, filter.letter ?? null, filter.attemptId ?? null, limit],
      ),
    );
    return rows.map(submissionOf);
  }

  /** An attempt's own submissions, newest first: staff's scope, or the candidate's own (0093 lets them read theirs). */
  async attemptSubmissions(scope: Scope, attemptId: string, letter?: string): Promise<readonly ContestSubmissionRecord[]> {
    const rows = await run(this.#sql, scope, (tx) =>
      tx.query(`SELECT * FROM contest_submissions WHERE org_id = $1 AND attempt_id = $2 AND ($3::text IS NULL OR letter = $3) ORDER BY seq DESC`, [
        scope.orgId,
        attemptId,
        letter ?? null,
      ]),
    );
    return rows.map(submissionOf);
  }

  /** One submission: staff's scope, or the candidate's own (0093 lets them read theirs). */
  async submission(scope: Scope, id: string): Promise<ContestSubmissionRecord | null> {
    const [row] = await run(this.#sql, scope, (tx) => tx.query(`SELECT * FROM contest_submissions WHERE org_id = $1 AND id = $2`, [scope.orgId, id]));
    return row === undefined ? null : submissionOf(row);
  }

  /**
   * The contest's submissions the board reads, made before `until` (a freeze) or all (§5.8): every one not voided, in
   * seq order. Whose count is {@link entrants}' to say (a void attempt or a disqualified registration is set aside
   * there), and the board (contest-board.ts standings) keeps only the attempts it is given. No join here: a join on the
   * registrations' lifecycle (a subquery on the ledger per row) could be planned as a nested loop on a contest the
   * statistics did not know yet, and took 20 s with 2,000 entrants (C1a review, real Postgres 16).
   */
  async boardRows(scope: Scope, contestId: string, until: Date | null = null): Promise<readonly ContestBoardRow[]> {
    const rows = await run(this.#sql, scope, (tx) =>
      tx.query(
        `SELECT s.attempt_id, s.letter, s.seq, s.at, s.verdict, s.score, s.verdicts
           FROM contest_submissions s
          WHERE s.org_id = $1 AND s.contest_id = $2 AND s.voided_at IS NULL AND ($3::timestamptz IS NULL OR s.at < $3)
          ORDER BY s.seq`,
        [scope.orgId, contestId, until],
      ),
    );
    return rows.map((row) => ({
      attemptId: String(row["attempt_id"]),
      letter: String(row["letter"]),
      seq: num(row["seq"]),
      at: iso(row["at"]),
      verdict: row["verdict"] as VerdictCode,
      score: numOrNull(row["score"]),
      verdicts: textOrNull(row["verdicts"]),
    }));
  }

  /** How many of each attempt's submissions were made after the contest's end (an extension), by attempt. */
  async afterEndCounts(scope: Scope, contestId: string): Promise<ReadonlyMap<string, number>> {
    const rows = await run(this.#sql, scope, (tx) =>
      tx.query(`SELECT attempt_id, count(*) AS n FROM contest_submissions WHERE org_id = $1 AND contest_id = $2 AND after_end GROUP BY attempt_id`, [scope.orgId, contestId]),
    );
    return new Map(rows.map((r) => [String(r["attempt_id"]), num(r["n"])]));
  }

  /** Everyone with an attempt in the contest, and whether they are set aside (disqualified, or their attempt void). */
  async entrants(scope: Scope, contestId: string): Promise<readonly ContestEntrant[]> {
    const rows = await run(this.#sql, scope, (tx) =>
      tx.query(
        `SELECT r.id, r.attempt_id, r.learner_id, r.display_name, r.state, r.disqualified_reason, l.name, l.email,
                ${lifecycleSql("r.org_id", "r.attempt_id")} AS lifecycle
           FROM contest_registrations r JOIN learners l ON l.id = r.learner_id AND l.org_id = r.org_id
          WHERE r.org_id = $1 AND r.contest_id = $2 AND r.attempt_id IS NOT NULL
          ORDER BY r.registered_at, r.id`,
        [scope.orgId, contestId],
      ),
    );
    return rows.map((row) => {
      const disqualified = row["state"] === "disqualified";
      const voided = row["lifecycle"] === "attempt_voided";
      return {
        registrationId: String(row["id"]),
        attemptId: String(row["attempt_id"]),
        learnerId: String(row["learner_id"]),
        displayName: String(row["display_name"]),
        learnerName: String(row["name"]),
        learnerEmail: String(row["email"]),
        setAside: disqualified ? "disqualified" : voided ? "void" : null,
        setAsideReason: disqualified ? textOrNull(row["disqualified_reason"]) : null,
      };
    });
  }

  /**
   * What a board cache's key is made of (§5.8): the latest seq, how many are judged and voided, how many registrations
   * are disqualified, and a digest of every submission's verdict and score. Any change to the board moves one of them
   * on: a rejudge that changes verdicts leaves every count where it was (pending, then judged again), but not the digest.
   */
  async boardVersion(scope: Scope, contestId: string): Promise<{ readonly maxSeq: number; readonly voided: number; readonly judged: number; readonly setAside: number; readonly verdicts: number }> {
    const [row] = await run(this.#sql, scope, (tx) =>
      tx.query(
        `SELECT coalesce(max(seq), 0) AS max_seq, count(*) FILTER (WHERE voided_at IS NOT NULL) AS voided,
                count(*) FILTER (WHERE verdict <> 'pending') AS judged,
                coalesce(sum(hashtext(seq::text || ':' || verdict || ':' || coalesce(score::text, '') || ':' || coalesce(verdicts, ''))), 0) AS verdicts,
                (SELECT count(*) FROM contest_registrations r WHERE r.org_id = $1 AND r.contest_id = $2 AND r.state = 'disqualified') AS set_aside
           FROM contest_submissions WHERE org_id = $1 AND contest_id = $2`,
        [scope.orgId, contestId],
      ),
    );
    return { maxSeq: num(row!["max_seq"]), voided: num(row!["voided"]), judged: num(row!["judged"]), setAside: num(row!["set_aside"]), verdicts: num(row!["verdicts"]) };
  }

  async voidSubmission(scope: Scope, id: string, by: string, reason: string, at: Date): Promise<boolean> {
    const rows = await run(this.#sql, scope, (tx) =>
      tx.query(
        `UPDATE contest_submissions SET voided_at = $3, voided_by = $4, void_reason = $5 WHERE org_id = $1 AND id = $2 AND voided_at IS NULL RETURNING id`,
        [scope.orgId, id, at, by, reason],
      ),
    );
    return rows.length > 0;
  }

  // --- what scheduling and publishing ask (§2.2, §5.2 #10, #38) ------------------------------------------------------------------

  /** The organisation's exam ids that are contests': kept out of the exam list (ExamService.listExams). */
  async examIds(scope: Scope): Promise<ReadonlySet<string>> {
    const rows = await run(this.#sql, scope, (tx) => tx.query(`SELECT exam_id FROM exam_contests WHERE org_id = $1`, [scope.orgId]));
    return new Set(rows.map((r) => String(r["exam_id"])));
  }

  /**
   * How many different people a case takes in the organisation (organisations.integrity_min_reviewers, §12.1), and how
   * many people could decide one now: an owner or a reviewer, not disabled, with two-step sign-in set up.
   */
  async reviewers(scope: Scope, roles: readonly string[] = ["owner", "reviewer"]): Promise<{ readonly min: number; readonly ready: number }> {
    const [row] = await run(this.#sql, scope, (tx) =>
      tx.query(
        `SELECT o.integrity_min_reviewers AS min,
                (SELECT count(*) FROM staff_users u WHERE u.org_id = o.id AND u.role = ANY($2::text[]) AND u.disabled_at IS NULL AND u.totp_enabled_at IS NOT NULL) AS ready
           FROM organisations o WHERE o.id = $1`,
        [scope.orgId, [...roles]],
      ),
    );
    return { min: num(row?.["min"] ?? 3), ready: num(row?.["ready"] ?? 0) };
  }

  /**
   * The practice problems a live proctored contest of the organisation was made from (exam_contest_problems.
   * source_problem_id, and learn_contest_mcq_sources for its multiple-choice questions): practice's run and submit refuse them while it runs (docs/learn/CONTEST.md §8.4 #9).
   */
  async liveSourceProblems(scope: Scope): Promise<ReadonlySet<string>> {
    const rows = await run(this.#sql, scope, (tx) =>
      tx.query(
        `SELECT p.source_problem_id FROM exam_contest_problems p
           JOIN exam_contests c ON c.org_id = p.org_id AND c.id = p.contest_id
          WHERE p.org_id = $1 AND c.state = 'live' AND p.source_problem_id IS NOT NULL
         UNION SELECT m.problem_id FROM learn_contest_mcq_sources m
           JOIN exam_contests c ON c.org_id = m.org_id AND c.id = m.contest_id
          WHERE m.org_id = $1 AND c.state = 'live'`,
        [scope.orgId],
      ),
    );
    return new Set(rows.map((r) => String(r["source_problem_id"])));
  }

  /** Whether any proctored contest of the organisation is live, whatever its questions were made from. */
  async anyLive(scope: Scope): Promise<boolean> {
    const rows = await run(this.#sql, scope, (tx) => tx.query(`SELECT 1 FROM exam_contests WHERE org_id = $1 AND state = 'live' LIMIT 1`, [scope.orgId]));
    return rows.length > 0;
  }

  /** The practice question each of a contest's copied multiple-choice questions came from, by the question's id. */
  async mcqSources(scope: Scope, contestId: string): Promise<ReadonlyMap<string, string>> {
    const rows = await run(this.#sql, scope, (tx) => tx.query(`SELECT question_id, problem_id FROM learn_contest_mcq_sources WHERE org_id = $1 AND contest_id = $2`, [scope.orgId, contestId]));
    return new Map(rows.map((r) => [String(r["question_id"]), String(r["problem_id"])]));
  }

  /** Where a contest's multiple-choice questions were copied from: adds these, and with `only` forgets those of questions no longer in it. */
  async keepMcqSources(scope: Scope, contestId: string, added: readonly { readonly questionId: string; readonly problemId: string }[], only?: readonly string[]): Promise<void> {
    await run(this.#sql, scope, async (tx) => {
      for (const s of added) await tx.query(`INSERT INTO learn_contest_mcq_sources (org_id, contest_id, question_id, problem_id) VALUES ($1, $2, $3, $4) ON CONFLICT DO NOTHING`, [scope.orgId, contestId, s.questionId, s.problemId]);
      if (only !== undefined) await tx.query(`DELETE FROM learn_contest_mcq_sources WHERE org_id = $1 AND contest_id = $2 AND NOT question_id = ANY($3::text[])`, [scope.orgId, contestId, [...only]]);
    });
  }

  /** Similarity pairs still waiting for a decision (contest_similarity, 0094): results are not published while any are. */
  async pendingPairs(scope: Scope, contestId: string): Promise<number> {
    const [row] = await run(this.#sql, scope, (tx) =>
      tx.query(`SELECT count(*) AS n FROM contest_similarity WHERE org_id = $1 AND contest_id = $2 AND decision = 'pending'`, [scope.orgId, contestId]),
    );
    return num(row!["n"]);
  }

  /** Attempts with a high case not cleared or overturned: their identity is reviewed before results are published. */
  async highCaseAttempts(scope: Scope, contestId: string): Promise<readonly string[]> {
    const rows = await run(this.#sql, scope, (tx) =>
      tx.query(
        `SELECT DISTINCT attempt_id FROM integrity_cases WHERE org_id = $1 AND contest_id = $2 AND severity = 'high' AND state NOT IN ('cleared', 'overturned')`,
        [scope.orgId, contestId],
      ),
    );
    return rows.map((r) => String(r["attempt_id"]));
  }

  /** Of these attempts, those whose identity a person reviewed (an identity_reviewed entry in the ledger). */
  async identitiesReviewed(scope: Scope, attemptIds: readonly string[]): Promise<ReadonlySet<string>> {
    if (attemptIds.length === 0) return new Set();
    const rows = await run(this.#sql, scope, (tx) =>
      tx.query(
        `SELECT DISTINCT attempt_id FROM exam_ledger WHERE org_id = $1 AND attempt_id = ANY($2::text[]) AND event_type = 'identity_reviewed'`,
        [scope.orgId, [...attemptIds]],
      ),
    );
    return new Set(rows.map((r) => String(r["attempt_id"])));
  }

  /** An attempt's integrity cases as its learner is told of them: open ones a count; confirmed and countersigned ones listed (§5.10). */
  async casesOf(
    scope: Scope,
    attemptId: string,
  ): Promise<{ readonly open: number; readonly told: readonly { readonly id: string; readonly kind: string; readonly state: string; readonly appealDeadline: string | null }[] }> {
    const rows = await run(this.#sql, scope, (tx) =>
      tx.query(`SELECT id, kind, state, countersigned_at, appeal_deadline FROM integrity_cases WHERE org_id = $1 AND attempt_id = $2 ORDER BY opened_at, id`, [scope.orgId, attemptId]),
    );
    return {
      open: rows.filter((r) => r["state"] === "open" || (r["state"] === "confirmed" && r["countersigned_at"] === null)).length,
      told: rows
        .filter((r) => r["countersigned_at"] !== null && r["state"] !== "cleared")
        .map((r) => ({ id: String(r["id"]), kind: String(r["kind"]), state: String(r["state"]), appealDeadline: isoOrNull(r["appeal_deadline"]) })),
    };
  }

  // --- a learner, as a contest's checks need them -----------------------------------------------------------------------------------

  /** The classes whose cohort has this address (a contest open to a class, core EligibilityRule). */
  async classIdsOf(scope: Scope, email: string): Promise<readonly string[]> {
    const rows = await run(this.#sql, scope, (tx) =>
      tx.query(
        `SELECT c.id FROM classes c JOIN prep_cohort_members m ON m.org_id = c.org_id AND m.cohort_id = c.cohort_id
          WHERE c.org_id = $1 AND m.email = lower($2)`,
        [scope.orgId, email.trim()],
      ),
    );
    return rows.map((r) => String(r["id"]));
  }

  /** Whether an address is a learner's own on the organisation's site (a guardian's contact may not be, §12.2). */
  async isLearnerContact(scope: Scope, contact: string): Promise<boolean> {
    const rows = await run(this.#sql, scope, (tx) => tx.query(`SELECT 1 FROM learners WHERE org_id = $1 AND lower(email) = lower($2) LIMIT 1`, [scope.orgId, contact.trim()]));
    return rows.length > 0;
  }

  /** The name on a learner's account (a guardian's page says whose request it is). */
  async learnerName(scope: Scope, learnerId: string): Promise<string | null> {
    const [row] = await run(this.#sql, scope, (tx) => tx.query(`SELECT name FROM learners WHERE org_id = $1 AND id = $2`, [scope.orgId, learnerId]));
    return row === undefined ? null : String(row["name"]);
  }

  /**
   * An event the server observed of an attempt (a late entry), kept as the server's (source 'server'), in staff's scope.
   * Lane C1b's ProctorService counts such events for the integrity rules; this keeps the row where that is not wired.
   */
  async serverEvent(scope: Scope, attemptId: string, id: string, kind: string, at: Date, detail: Readonly<Record<string, string | number | boolean>>): Promise<void> {
    await run(this.#sql, scope, (tx) =>
      tx.query(`INSERT INTO proctor_events (org_id, attempt_id, id, kind, at, detail, source) VALUES ($1, $2, $3, $4, $5, $6, 'server')`, [
        scope.orgId,
        attemptId,
        id,
        kind,
        at,
        JSON.stringify(detail),
      ]),
    );
  }
}

/** contest_registrations_guardian_gate (0092) refused: a registration not an adult's with no guardian's consent given. */
const isGuardianGate = (error: unknown): boolean => {
  const e = error as { code?: string; message?: string };
  return e.code === "23514" && (e.message ?? "").includes("guardian_consent_required");
};
