import type { ProctoringPolicy } from "@parikshaa/core/browser";
import type { ConsoleClient } from "./api.ts";

/**
 * A proctored contest's staff routes as the console uses them (docs/learn/CONTEST.md §5.2; lane C0b): the setup
 * (the wizard and problems), scheduling, the live wall, one candidate's record, review (similarity and integrity
 * cases), results, and every download. Lane C4 builds the screens on it; lanes C1a-C5b make the routes answer.
 *
 * The types follow the API's zod schemas (packages/api/src/contest-schemas.ts) field for field; contest-api.test.ts
 * checks every call is a route the published contract (docs/openapi.json) has, and that every staff route of a
 * contest has a call. Every time is ISO 8601. A refusal throws ConsoleError with the server's code; a contest not
 * ready to schedule (409 not_ready) carries what is missing in its `problems` (path: the item).
 */

// --- shared -----------------------------------------------------------------------------------------------------------

export type ContestState = "draft" | "scheduled" | "live" | "ended" | "reviewing" | "published" | "cancelled";
export type ContestScoring = "icpc" | "ioi";
export type ResultsVisibility = "live" | "after_end" | "after_review";
export type FeedbackMode = "first_failure" | "all_verdicts" | "samples_only";
export type ProctoringPreset = "standard" | "strict" | "maximum" | "classroom" | "custom";
export type RegistrationState = "registered" | "withdrawn" | "disqualified";
export type AttemptState = "created" | "in_progress" | "submitted" | "graded" | "void";
export type Verdict = "pending" | "accepted" | "partial" | "wrong_answer" | "time_limit" | "memory_limit" | "runtime_error" | "compile_error" | "judge_error";
export type GuardianState = "none" | "pending" | "given" | "refused" | "expired" | "revoked";
export type DeviceState = "active" | "superseded" | "released";
export type EyeLinkState = "none" | "waiting" | "claimed" | "paired" | "lost" | "revoked" | "expired";
export type MediaKind = "selfie" | "id" | "snapshot" | "screen" | "phone" | "room";
export type CaseState = "open" | "cleared" | "confirmed" | "appealed" | "upheld" | "overturned";
export type CaseSeverity = "warn" | "high";
export type PairDecision = "pending" | "cleared" | "void_a" | "void_b" | "void_both" | "case";
export type ExportKind = "everything" | "code" | "media" | "data" | "candidate";
export type ExportState = "queued" | "running" | "ready" | "failed" | "expired" | "revoked";
export type WallFilter = "all" | "attention" | "offline" | "flagged";
export type WallSort = "attention" | "name" | "solved" | "last_seen";
export type IntegrityKind =
  | "tab_switches"
  | "fullscreen_exits"
  | "paste_outside"
  | "devtools"
  | "no_face"
  | "many_faces"
  | "face_turned"
  | "face_check"
  | "camera"
  | "screen_share"
  | "second_screen"
  | "voice"
  | "sessions"
  | "third_eye"
  | "offline"
  | "typing"
  | "late_entry"
  | "identity"
  | "proxy"
  | "similarity"
  | "manual";

/** Who may take a contest: the lists stay with staff. */
export type EligibilityRule =
  | { readonly kind: "open" }
  | { readonly kind: "domains"; readonly domains: readonly string[] }
  | { readonly kind: "list"; readonly emails: readonly string[] }
  | { readonly kind: "class"; readonly classId: string };

/** An IOI group: all of tests `from`-`to` (1-based) pass, or no points. */
export interface ContestGroup {
  readonly label: string;
  readonly points: number;
  readonly from: number;
  readonly to: number;
}

export interface LabSettings {
  readonly networks: readonly string[];
  readonly startTogether: boolean;
}

// --- the setup --------------------------------------------------------------------------------------------------------

/** Everything the wizard sets (§2.2). */
export interface ContestSettings {
  readonly title: string;
  readonly description: string;
  readonly visibility: "listed" | "unlisted";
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
  readonly proctoring: ProctoringPolicy;
  readonly eligibility: EligibilityRule;
  readonly capacity: number | null;
  readonly adultsOnly: boolean;
  readonly appealDays: number;
  readonly mediaKeepDays: number;
  readonly identityReviewTop: number;
  readonly checks?: ContestChecks;
}

/** The contest's own checks (docs/learn/PROOF-BUILD.md, P3), each off unless turned on. */
export interface ContestChecks {
  readonly order: boolean;
  readonly watermark: boolean;
  readonly hiddenNumbers: boolean;
  readonly codeQuestions: boolean;
}
/** Which of them the wizard may offer: Learn's settings, and what the server can do. */
export interface ContestChecksAllowed {
  readonly on: boolean;
  readonly codeQuestions: boolean;
}

/** The questions about a candidate's own code: how far they came, never a score. */
export interface CodeRound {
  readonly state: "not_asked" | "making" | "ready" | "open" | "answered" | "expired" | "none";
  readonly asked: number;
  readonly correct: number | null;
  readonly startedAt: string | null;
  readonly finishedAt: string | null;
}
export interface ChecksOverview {
  readonly checks: ContestChecks;
  readonly problems: readonly {
    readonly letter: string;
    readonly state: "waiting" | "making" | "ready" | "none";
    readonly sets: readonly { readonly set: number; readonly bytes: number; readonly ownBytes: number; readonly times: readonly { readonly language: string; readonly ownMs: number; readonly ms: number }[] }[];
    readonly reason: string | null;
  }[];
  readonly candidates: readonly { readonly attemptId: string; readonly displayName: string; readonly learnerName: string; readonly mark: string | null; readonly questions: CodeRound }[];
}
export interface CodeFound {
  readonly code: string;
  readonly matches: readonly { readonly attemptId: string; readonly displayName: string; readonly learnerName: string; readonly learnerEmail: string; readonly mark: string; readonly off: number }[];
}
export interface CandidateChecks {
  readonly attemptId: string;
  readonly checks: ContestChecks;
  readonly mark: string | null;
  readonly letters: readonly string[] | null;
  readonly examples: readonly { readonly letter: string; readonly order: readonly number[] }[];
  readonly sets: readonly { readonly letter: string; readonly set: number }[];
  readonly questions: CodeRound & {
    readonly items: readonly { readonly letter: string; readonly prompt: string; readonly code: string | null; readonly inputs: readonly string[]; readonly expected: string; readonly answer: string | null; readonly right: boolean }[] | null;
  };
}

/** A new contest: the rest takes its default. Times with their offset ("2027-01-10T10:00:00+05:30"). */
export type ContestDraft = Partial<ContestSettings> & Pick<ContestSettings, "title" | "startsAt" | "endsAt" | "preset"> & { readonly slug: string };

/** A change, with `seen` (the updatedAt last read): someone else's change since answers 409 stale. */
export type ContestPatch = Partial<ContestSettings> & {
  readonly seen: string;
  readonly labNetworks?: readonly string[];
  readonly startTogether?: boolean;
};

export interface ChecklistItem {
  readonly item: string;
  readonly ok: boolean;
  readonly message: string;
}

export interface StaffProblem {
  readonly letter: string;
  readonly questionId: string;
  readonly title: string;
  readonly sourceProblemId: string | null;
  readonly sourceStamp: string | null;
  readonly points: number;
  readonly groups: readonly ContestGroup[];
  readonly checkedAt: string | null;
  readonly testCount: number;
  readonly hinglish: boolean;
  readonly position: number;
  /** With different hidden tests on: how far they have come for this problem. */
  readonly ownTests?: { readonly state: "waiting" | "making" | "ready" | "none"; readonly sets: number; readonly reason: string | null };
}

export interface RegistrationCounts {
  readonly registered: number;
  readonly checked: number;
  readonly entered: number;
  readonly withdrawn: number;
  readonly disqualified: number;
}

export interface Contest extends ContestSettings {
  readonly id: string;
  readonly examId: string;
  readonly slug: string;
  readonly state: ContestState;
  readonly lab: LabSettings;
  readonly pausedAt: string | null;
  readonly lobbyOpensAt: string;
  readonly problems: readonly StaffProblem[];
  readonly registrations: RegistrationCounts;
  readonly checklist: readonly ChecklistItem[];
  readonly minReviewers: number;
  readonly createdBy: string;
  readonly createdAt: string;
  /** Send it back as `seen` with a change. */
  readonly updatedAt: string;
  readonly scheduledBy: string | null;
  readonly scheduledAt: string | null;
  readonly endedBy: string | null;
  readonly endedAt: string | null;
  readonly endReason: string | null;
  readonly resultsPublishedBy: string | null;
  readonly resultsPublishedAt: string | null;
}

export interface ContestSummary {
  readonly id: string;
  readonly slug: string;
  readonly title: string;
  readonly state: ContestState;
  readonly startsAt: string;
  readonly endsAt: string;
  readonly preset: ProctoringPreset;
  readonly rated: boolean;
  readonly visibility: "listed" | "unlisted";
  readonly problems: number;
  readonly registered: number;
  readonly openCases: number;
  readonly pausedAt: string | null;
}

export interface ProblemCheck {
  readonly compiled: boolean;
  readonly compileOutput: string | null;
  readonly verdict: Verdict;
  readonly passed: number;
  readonly total: number;
  readonly cases: readonly { readonly number: number; readonly status: string; readonly timeMs: number | null; readonly memoryKb: number | null }[];
  readonly checkedAt: string | null;
}

// --- registrations, the wall, a candidate ---------------------------------------------------------------------------

export interface DeviceStatus {
  readonly visible?: boolean;
  readonly focus?: boolean;
  readonly fullscreen?: boolean;
  readonly screenShare?: boolean;
  readonly cameraOn?: boolean;
  readonly face?: "one" | "none" | "many" | "turned" | "unavailable";
  readonly eye?: "none" | "claimed" | "paired" | "lost";
  readonly online?: boolean;
  readonly queued?: number;
  readonly letter?: string | null;
}

export interface StaffRegistration {
  readonly id: string;
  readonly learnerId: string;
  readonly learnerName: string;
  readonly learnerEmail: string;
  readonly displayName: string;
  readonly state: RegistrationState;
  readonly adultDeclared: boolean;
  readonly birthYear: number | null;
  readonly guardian: GuardianState;
  /** Refused, and staff have let the learner ask once more; absent from an older server. */
  readonly guardianAskAgain?: boolean;
  readonly eligibilityBasis: string;
  readonly registeredAt: string;
  readonly withdrawnAt: string | null;
  readonly checkedAt: string | null;
  readonly checkResult: Readonly<Record<string, unknown>> | null;
  readonly attemptId: string | null;
  readonly attemptState: AttemptState | null;
  readonly device: { readonly state: DeviceState; readonly lastSeenAt: string } | null;
  /** The address for attempt:review; the first six characters of its HMAC for anyone else. */
  readonly ip: string | null;
  readonly disqualifiedBy: string | null;
  readonly disqualifiedAt: string | null;
  readonly disqualifiedReason: string | null;
}

export interface Registrations {
  readonly registrations: readonly StaffRegistration[];
  readonly total: number;
  readonly page: number;
  readonly counts: RegistrationCounts;
}

/** A photo by id: fetch it with ConsoleClient.photoUrl(attemptId, id). */
export interface PhotoRef {
  readonly id: string;
  readonly takenAt: string;
}

export interface WallTile {
  readonly attemptId: string;
  readonly registrationId: string;
  readonly displayName: string;
  readonly learnerName: string;
  readonly status: "online" | "away" | "offline" | "paused" | "submitted" | "not_started";
  readonly lastSeenAt: string | null;
  readonly device: DeviceStatus | null;
  readonly latest: Readonly<Partial<Record<MediaKind, PhotoRef>>>;
  readonly counts: Readonly<Record<string, number>>;
  readonly letter: string | null;
  readonly solved: number;
  readonly score: number | null;
  readonly unackedWarnings: number;
  readonly paused: boolean;
  readonly openCases: number;
  readonly attention: boolean;
}

export interface LiveWall {
  readonly now: string;
  readonly state: ContestState;
  readonly pausedAt: string | null;
  readonly endsAt: string;
  readonly stats: {
    readonly live: number;
    readonly submissionsPerSecond: number;
    readonly judgeQueue: number;
    readonly judgeP95Ms: number | null;
    readonly errors: number;
    readonly openFlags: number;
  };
  readonly tiles: readonly WallTile[];
  readonly total: number;
  readonly page: number;
}

export interface Announcement {
  readonly id: string;
  readonly message: string;
  readonly authorName: string;
  readonly at: string;
}

export interface Warning {
  readonly id: string;
  readonly attemptId: string;
  readonly preset: string | null;
  readonly message: string;
  readonly sentBy: string;
  readonly sentAt: string;
  readonly ackedAt: string | null;
}

export interface Pause {
  readonly id: string;
  /** Null: the whole contest. */
  readonly attemptId: string | null;
  readonly startedAt: string;
  readonly endedAt: string | null;
  readonly reason: string;
  readonly startedBy: string;
  readonly endedBy: string | null;
}

export interface Clarification {
  readonly id: string;
  readonly attemptId: string;
  readonly displayName: string;
  readonly letter: string | null;
  readonly question: string;
  readonly askedAt: string;
  readonly answer: string | null;
  readonly answeredBy: string | null;
  readonly answeredAt: string | null;
  readonly toAll: boolean;
}

export interface StaffEvent {
  readonly id: string;
  readonly kind: string;
  /** The server's time of arrival. */
  readonly at: string;
  readonly source: "page" | "phone" | "server";
  readonly detail: Readonly<Record<string, string | number | boolean | null>> | null;
}

export interface VerdictSummary {
  readonly id: string;
  readonly seq: number;
  readonly letter: string;
  readonly at: string;
  readonly language: string;
  readonly verdict: Verdict;
  readonly passed: number | null;
  readonly total: number | null;
  readonly score: number | null;
  readonly afterEnd: boolean;
  readonly voidedAt: string | null;
}

export interface CandidateRecord {
  readonly attempt: { readonly id: string; readonly state: AttemptState; readonly startedAt: string | null; readonly expiresAt: string | null; readonly submittedAt: string | null };
  readonly registration: StaffRegistration;
  readonly identity: {
    readonly accountName: string;
    readonly selfie: PhotoRef | null;
    readonly id: PhotoRef | null;
    readonly decision: "pending" | "accepted" | "rejected" | null;
  };
  readonly media: readonly { readonly id: string; readonly kind: MediaKind; readonly takenAt: string; readonly trigger: string | null; readonly bytes: number | null }[];
  readonly events: readonly StaffEvent[];
  readonly counts: Readonly<Record<string, number>>;
  readonly submissions: readonly VerdictSummary[];
  readonly devices: readonly {
    readonly state: DeviceState;
    readonly firstSeenAt: string;
    readonly lastSeenAt: string;
    readonly ipHmac: string;
    readonly uaHash: string;
    readonly switches: number;
    readonly status: DeviceStatus | null;
  }[];
  /** The addresses and browsers as they were: attempt:review only, null for anyone else. */
  readonly origins: readonly { readonly ip: string; readonly userAgent: string; readonly firstSeenAt: string }[] | null;
  readonly eye: { readonly state: EyeLinkState; readonly phoneLabel: string | null; readonly claimedAt: string | null; readonly confirmedAt: string | null; readonly lastPhotoAt: string | null } | null;
  readonly warnings: readonly Warning[];
  readonly pauses: readonly Pause[];
  readonly clarifications: readonly Clarification[];
}

// --- board, submissions, judge -----------------------------------------------------------------------------------------

export interface BoardCell {
  readonly letter: string;
  readonly solved: boolean;
  readonly minute: number | null;
  readonly wrong: number;
  readonly pending: number;
  readonly frozen: number;
  readonly score: number | null;
  readonly first: boolean;
}

export interface StaffBoardRow {
  /** Null for one set aside (disqualified, void). */
  readonly rank: number | null;
  readonly attemptId: string;
  readonly displayName: string;
  readonly learnerName: string;
  readonly learnerEmail: string;
  readonly solved: number;
  readonly penalty: number | null;
  readonly score: number | null;
  readonly lastSolveMinute: number | null;
  readonly cells: readonly BoardCell[];
  readonly setAside: "disqualified" | "void" | null;
  readonly setAsideReason: string | null;
  readonly afterEnd: number;
}

export interface StaffBoard {
  readonly scoring: ContestScoring;
  readonly rated: boolean;
  readonly version: string;
  readonly problems: readonly { readonly letter: string; readonly points: number }[];
  readonly rows: readonly StaffBoardRow[];
  readonly total: number;
  readonly page: number;
}

export interface StaffSubmission {
  readonly id: string;
  readonly seq: number;
  readonly attemptId: string;
  readonly displayName: string;
  readonly letter: string;
  readonly questionId: string;
  readonly at: string;
  readonly language: string;
  readonly codeSha256: string;
  readonly verdict: Verdict;
  readonly passed: number | null;
  readonly total: number | null;
  readonly score: number | null;
  /** A letter per test that ran (A, W, T, M, R, E). */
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

export interface StaffSubmissionDetail extends StaffSubmission {
  readonly source: string;
  readonly cases: readonly { readonly number: number; readonly visible: boolean; readonly status: string; readonly timeMs: number | null; readonly memoryKb: number | null }[];
}

export interface JudgeStats {
  readonly concurrency: number;
  readonly running: number;
  readonly waiting: Readonly<Record<string, number>>;
  readonly served: Readonly<Record<string, number>>;
  readonly refused: number;
  readonly pending: number;
  readonly oldestPendingAt: string | null;
  readonly submissionsPerSecond: number;
  readonly verdictP95Ms: number | null;
}

// --- review --------------------------------------------------------------------------------------------------------------

export interface PairSide {
  readonly submissionId: string;
  readonly attemptId: string;
  readonly displayName: string;
  readonly language: string;
  readonly verdict: Verdict;
  readonly at: string;
  readonly afterEnd: boolean;
}

export interface SimilarityPair {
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

export interface CaseEvidence {
  readonly type: "event" | "media" | "pair" | "submission" | "note";
  readonly id: string;
  readonly at: string;
}

export interface CaseSummary {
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

export interface IntegrityCase extends CaseSummary {
  readonly examId: string;
  readonly learnerId: string | null;
  readonly rule: string | null;
  readonly evidence: readonly CaseEvidence[];
  readonly evidenceUntil: string;
  readonly history: readonly {
    readonly decidedBy: string;
    readonly decidedAt: string;
    readonly outcome: "cleared" | "confirmed";
    readonly reason: string;
    readonly disputedBy: string;
    readonly disputedAt: string;
    readonly disputeReason: string;
  }[];
  readonly openedBy: string | null;
  readonly decidedBy: string | null;
  readonly decisionReason: string | null;
  readonly countersignedBy: string | null;
  readonly appeal: {
    readonly id: string;
    readonly body: string;
    readonly filedAt: string;
    readonly late: boolean;
    readonly decidedAt: string | null;
    readonly decidedBy: string | null;
    readonly outcome: "upheld" | "overturned" | null;
    readonly reason: string | null;
  } | null;
  readonly minReviewers: number;
  /** One person decided and countersigned: labelled so everywhere (§12.1). */
  readonly singleReview: boolean;
}

export interface Reviewers {
  readonly minReviewers: number;
  readonly eligible: number;
}

// --- exports -------------------------------------------------------------------------------------------------------------

export interface ExportJob {
  readonly id: string;
  readonly contestId: string;
  readonly kind: ExportKind;
  readonly attemptId: string | null;
  readonly includeIdPhotos: boolean;
  readonly part: number;
  readonly parts: number | null;
  readonly state: ExportState;
  readonly requestedBy: string;
  readonly requestedAt: string;
  readonly startedAt: string | null;
  readonly finishedAt: string | null;
  readonly progress: number;
  readonly bytes: number | null;
  readonly sha256: string | null;
  readonly expiresAt: string | null;
  readonly downloads: number;
  readonly maxDownloads: number;
  readonly error: string | null;
}

/** The files made at once (§5.2 #40-#46, #88, and the code and data ZIPs): records need contest:export, evidence contest:export_evidence. */
export const CONTEST_FILES = {
  records: ["board.csv", "board.xlsx", "registrations.csv", "submissions.csv", "similarity.csv", "integrity.csv", "clarifications.csv", "announcements.csv"],
  evidence: ["events.csv", "audit.csv", "code.zip", "data.zip"],
} as const;
export type ContestFile = (typeof CONTEST_FILES)["records"][number] | (typeof CONTEST_FILES)["evidence"][number];

// --- the client ------------------------------------------------------------------------------------------------------------

const query = (params: Readonly<Record<string, string | number | boolean | undefined>>): string => {
  const pairs = Object.entries(params).filter((entry): entry is [string, string | number | boolean] => entry[1] !== undefined);
  return pairs.length === 0 ? "" : `?${new URLSearchParams(pairs.map(([k, v]) => [k, String(v)])).toString()}`;
};

export class ContestApi {
  readonly #client: ConsoleClient;

  constructor(client: ConsoleClient) {
    this.#client = client;
  }

  #path(contestId: string, rest = ""): string {
    return `/contests/${encodeURIComponent(contestId)}${rest}`;
  }

  #attempt(contestId: string, attemptId: string, rest = ""): string {
    return this.#path(contestId, `/attempts/${encodeURIComponent(attemptId)}${rest}`);
  }

  #post<T>(path: string, body?: unknown): Promise<T> {
    return this.#client.request<T>(path, { method: "POST", ...(body === undefined ? {} : { body: JSON.stringify(body) }) });
  }

  #put<T>(path: string, body: unknown): Promise<T> {
    return this.#client.request<T>(path, { method: "PUT", body: JSON.stringify(body) });
  }

  #delete(path: string): Promise<void> {
    return this.#client.request<void>(path, { method: "DELETE" });
  }

  // --- the setup (#1-#12, #80) ----------------------------------------------------------------------------------------

  async list(state?: ContestState): Promise<readonly ContestSummary[]> {
    return (await this.#client.request<{ contests: ContestSummary[] }>(`/contests${query({ state })}`)).contests;
  }

  create(draft: ContestDraft): Promise<Contest> {
    return this.#post("/contests", draft);
  }

  get(contestId: string): Promise<Contest> {
    return this.#client.request(this.#path(contestId));
  }

  /** 409 stale when someone else changed it since `seen`. */
  update(contestId: string, patch: ContestPatch): Promise<Contest> {
    return this.#put(this.#path(contestId), patch);
  }

  /** 409 problem_public: a published or practice-contest problem in a rated contest. */
  addProblems(contestId: string, problems: readonly { readonly problemId?: string; readonly letter: string; readonly points: number; readonly groups?: readonly ContestGroup[] }[]): Promise<Contest> {
    return this.#post(this.#path(contestId, "/problems"), { problems });
  }

  setProblem(contestId: string, letter: string, patch: { readonly points?: number; readonly groups?: readonly ContestGroup[]; readonly position?: number }): Promise<Contest> {
    return this.#put(this.#path(contestId, `/problems/${encodeURIComponent(letter)}`), patch);
  }

  removeProblem(contestId: string, letter: string): Promise<void> {
    return this.#delete(this.#path(contestId, `/problems/${encodeURIComponent(letter)}`));
  }

  /** The start PIN for the room's screen (a classroom's), and whether the contest asks for it. */
  startPin(contestId: string): Promise<{ readonly pin: string; readonly required: boolean }> {
    return this.#client.request(this.#path(contestId, "/start-pin"));
  }

  checkProblem(contestId: string, letter: string, language: string, source: string): Promise<ProblemCheck> {
    return this.#post(this.#path(contestId, `/problems/${encodeURIComponent(letter)}/check`), { language, source });
  }

  rejudge(contestId: string, letter: string, request: { readonly reason: string; readonly submissionId?: string; readonly full?: boolean }): Promise<{ readonly queued: number }> {
    return this.#post(this.#path(contestId, `/problems/${encodeURIComponent(letter)}/rejudge`), request);
  }

  /** 409 not_ready (what is missing, in the error's problems), privacy_notice_missing, reviewers_missing. */
  schedule(contestId: string): Promise<Contest> {
    return this.#post(this.#path(contestId, "/schedule"));
  }

  /** A scheduled list-contest's invitations, emailed again to every address on its list (409 invalid_state, not_a_list; 429 invites_too_soon within 10 minutes). */
  sendInvites(contestId: string): Promise<{ readonly sent: number; readonly failed: number; readonly mailer: boolean; readonly queued?: number }> {
    return this.#post(this.#path(contestId, "/invites"));
  }

  unschedule(contestId: string): Promise<Contest> {
    return this.#post(this.#path(contestId, "/unschedule"));
  }

  cancel(contestId: string, reason: string): Promise<Contest> {
    return this.#post(this.#path(contestId, "/cancel"), { reason });
  }

  postpone(contestId: string, minutes: number, reason: string): Promise<Contest> {
    return this.#post(this.#path(contestId, "/postpone"), { minutes, reason });
  }

  // --- registrations (#13, #14) ------------------------------------------------------------------------------------------

  registrations(contestId: string, options: { readonly page?: number; readonly state?: RegistrationState } = {}): Promise<Registrations> {
    return this.#client.request(this.#path(contestId, `/registrations${query({ page: options.page, state: options.state })}`));
  }

  /** After a guardian's refusal: the learner may ask once more. */
  letGuardianBeAsked(contestId: string, registrationId: string): Promise<void> {
    return this.#post(this.#path(contestId, `/registrations/${encodeURIComponent(registrationId)}/guardian-again`));
  }

  disqualify(contestId: string, registrationId: string, reason: string): Promise<void> {
    return this.#post(this.#path(contestId, `/registrations/${encodeURIComponent(registrationId)}/disqualify`), { reason });
  }

  // --- the live wall (#15, #20-#27, #39, #81-#83) --------------------------------------------------------------------------

  live(contestId: string, options: { readonly page?: number; readonly filter?: WallFilter; readonly sort?: WallSort } = {}): Promise<LiveWall> {
    return this.#client.request(this.#path(contestId, `/live${query({ page: options.page, filter: options.filter, sort: options.sort })}`));
  }

  announce(contestId: string, message: string): Promise<Announcement> {
    return this.#post(this.#path(contestId, "/announcements"), { message });
  }

  warn(contestId: string, attemptId: string, message: string, preset?: string): Promise<Warning> {
    return this.#post(this.#attempt(contestId, attemptId, "/warnings"), { message, ...(preset === undefined ? {} : { preset }) });
  }

  pause(contestId: string, reason: string): Promise<Contest> {
    return this.#post(this.#path(contestId, "/pause"), { reason });
  }

  resume(contestId: string, reason: string): Promise<Contest> {
    return this.#post(this.#path(contestId, "/resume"), { reason });
  }

  pauseAttempt(contestId: string, attemptId: string, reason: string): Promise<void> {
    return this.#post(this.#attempt(contestId, attemptId, "/pause"), { reason });
  }

  resumeAttempt(contestId: string, attemptId: string, reason: string): Promise<void> {
    return this.#post(this.#attempt(contestId, attemptId, "/resume"), { reason });
  }

  extend(contestId: string, minutes: number, reason: string): Promise<Contest> {
    return this.#post(this.#path(contestId, "/extend"), { minutes, reason });
  }

  /** Past the contest's end only with content:publish. */
  extendAttempt(contestId: string, attemptId: string, minutes: number, reason: string): Promise<{ readonly expiresAt: string }> {
    return this.#post(this.#attempt(contestId, attemptId, "/extend"), { minutes, reason });
  }

  reopen(contestId: string, attemptId: string, minutes: number, reason: string): Promise<{ readonly expiresAt: string }> {
    return this.#post(this.#attempt(contestId, attemptId, "/reopen"), { minutes, reason });
  }

  end(contestId: string, reason: string): Promise<Contest> {
    return this.#post(this.#path(contestId, "/end"), { reason });
  }

  voidAttempt(contestId: string, attemptId: string, reason: string): Promise<void> {
    return this.#post(this.#attempt(contestId, attemptId, "/void"), { reason });
  }

  candidate(contestId: string, attemptId: string): Promise<CandidateRecord> {
    return this.#client.request(this.#path(contestId, `/candidates/${encodeURIComponent(attemptId)}`));
  }

  async clarifications(contestId: string, open?: boolean): Promise<readonly Clarification[]> {
    return (await this.#client.request<{ clarifications: Clarification[] }>(this.#path(contestId, `/clarifications${query({ open })}`))).clarifications;
  }

  answer(contestId: string, clarificationId: string, answer: string, toAll: boolean): Promise<Clarification> {
    return this.#post(this.#path(contestId, `/clarifications/${encodeURIComponent(clarificationId)}/answer`), { answer, toAll });
  }

  // --- board, submissions, judge, results (#16-#19, #28, #38) ------------------------------------------------------------------

  board(contestId: string, page?: number): Promise<StaffBoard> {
    return this.#client.request(this.#path(contestId, `/board${query({ page })}`));
  }

  async submissions(contestId: string, filter: { readonly after?: number; readonly letter?: string; readonly attemptId?: string; readonly limit?: number } = {}): Promise<readonly StaffSubmission[]> {
    const path = this.#path(contestId, `/submissions${query({ after: filter.after, letter: filter.letter, attemptId: filter.attemptId, limit: filter.limit })}`);
    return (await this.#client.request<{ submissions: StaffSubmission[] }>(path)).submissions;
  }

  submission(contestId: string, submissionId: string): Promise<StaffSubmissionDetail> {
    return this.#client.request(this.#path(contestId, `/submissions/${encodeURIComponent(submissionId)}`));
  }

  voidSubmission(contestId: string, submissionId: string, reason: string): Promise<void> {
    return this.#post(this.#path(contestId, `/submissions/${encodeURIComponent(submissionId)}/void`), { reason });
  }

  judge(contestId: string): Promise<JudgeStats> {
    return this.#client.request(this.#path(contestId, "/judge"));
  }

  /** 409 pairs_pending, identities_pending. */
  publishResults(contestId: string): Promise<Contest> {
    return this.#post(this.#path(contestId, "/results/publish"));
  }

  // --- review (#29-#37, §12.1) ------------------------------------------------------------------------------------------------

  async similarity(contestId: string, filter: { readonly letter?: string; readonly decision?: PairDecision } = {}): Promise<readonly SimilarityPair[]> {
    return (await this.#client.request<{ pairs: SimilarityPair[] }>(this.#path(contestId, `/similarity${query({ letter: filter.letter, decision: filter.decision })}`))).pairs;
  }

  runSimilarity(contestId: string): Promise<{ readonly pairs: number; readonly added: number }> {
    return this.#post(this.#path(contestId, "/similarity/run"));
  }

  decidePair(contestId: string, letter: string, a: string, b: string, decision: Exclude<PairDecision, "pending">, reason: string): Promise<void> {
    return this.#put(this.#path(contestId, `/similarity/${encodeURIComponent(letter)}/${encodeURIComponent(a)}/${encodeURIComponent(b)}`), { decision, reason });
  }

  async cases(contestId: string, filter: { readonly state?: CaseState; readonly kind?: IntegrityKind; readonly severity?: CaseSeverity } = {}): Promise<readonly CaseSummary[]> {
    return (await this.#client.request<{ cases: CaseSummary[] }>(this.#path(contestId, `/integrity${query({ state: filter.state, kind: filter.kind, severity: filter.severity })}`))).cases;
  }

  openCase(contestId: string, attemptId: string, summary: string, evidence: readonly CaseEvidence[] = []): Promise<IntegrityCase> {
    return this.#post(this.#path(contestId, "/integrity"), { attemptId, summary, evidence });
  }

  case(contestId: string, caseId: string): Promise<IntegrityCase> {
    return this.#client.request(this.#path(contestId, `/integrity/${encodeURIComponent(caseId)}`));
  }

  decide(contestId: string, caseId: string, outcome: "clear" | "confirm", reason: string): Promise<IntegrityCase> {
    return this.#post(this.#path(contestId, `/integrity/${encodeURIComponent(caseId)}/decision`), { outcome, reason });
  }

  countersign(contestId: string, caseId: string, agree: boolean, reason: string): Promise<IntegrityCase> {
    return this.#post(this.#path(contestId, `/integrity/${encodeURIComponent(caseId)}/countersign`), { agree, reason });
  }

  decideAppeal(contestId: string, caseId: string, outcome: "upheld" | "overturned", reason: string): Promise<IntegrityCase> {
    return this.#post(this.#path(contestId, `/integrity/${encodeURIComponent(caseId)}/appeal-decision`), { outcome, reason });
  }

  reviewers(): Promise<Reviewers> {
    return this.#client.request("/integrity/reviewers");
  }

  setReviewers(minReviewers: 1 | 2 | 3): Promise<Reviewers> {
    return this.#put("/integrity/reviewers", { minReviewers });
  }

  // --- downloads (#40-#53, #88) ---------------------------------------------------------------------------------------------------

  /** A file made at once: the board, a record, or the evidence (events, the audit, the code and data ZIPs). */
  file(contestId: string, name: ContestFile): Promise<Blob> {
    return this.#client.download(this.#path(contestId, `/${name}`));
  }

  candidateReport(contestId: string, attemptId: string): Promise<Blob> {
    return this.#client.download(this.#path(contestId, `/candidates/${encodeURIComponent(attemptId)}/report.pdf`));
  }

  /** A ZIP made in the background; 429 when asked again within the minute. */
  requestExport(contestId: string, request: { readonly kind: ExportKind; readonly attemptId?: string; readonly includeIdPhotos?: boolean; readonly idPhotosReason?: string }): Promise<ExportJob> {
    return this.#post(this.#path(contestId, "/exports"), request);
  }

  async exports(contestId: string): Promise<readonly ExportJob[]> {
    return (await this.#client.request<{ jobs: ExportJob[] }>(this.#path(contestId, "/exports"))).jobs;
  }

  exportJob(contestId: string, jobId: string): Promise<ExportJob> {
    return this.#client.request(this.#path(contestId, `/exports/${encodeURIComponent(jobId)}`));
  }

  /** A link for fifteen minutes, opened by the browser (GET /exports/{token}): each download checks the person again. */
  exportLink(contestId: string, jobId: string): Promise<{ readonly url: string; readonly expiresAt: string }> {
    return this.#post(this.#path(contestId, `/exports/${encodeURIComponent(jobId)}/link`));
  }

  deleteExport(contestId: string, jobId: string): Promise<void> {
    return this.#delete(this.#path(contestId, `/exports/${encodeURIComponent(jobId)}`));
  }

  // ---- contest CB (MCQs) ----
  /** The contest's MCQs, key and all, and whether the lobby has fixed them. */
  /** Which of a contest's own checks the wizard may offer (P3). */
  checksAllowed(): Promise<ContestChecksAllowed> {
    return this.#client.request<ContestChecksAllowed>("/contests/checks-allowed");
  }
  /** The contest's own checks as a reviewer reads them. */
  checks(contestId: string): Promise<ChecksOverview> {
    return this.#client.request<ChecksOverview>(this.#path(contestId, "/checks"));
  }
  /** Whose page a photo shows, by the code on it. */
  findByCode(contestId: string, code: string): Promise<CodeFound> {
    return this.#client.request<CodeFound>(this.#path(contestId, `/checks/find?code=${encodeURIComponent(code)}`));
  }
  /** What one candidate was given, and what they answered about their own code. */
  candidateChecks(contestId: string, attemptId: string): Promise<CandidateChecks> {
    return this.#client.request<CandidateChecks>(this.#path(contestId, `/checks/candidates/${encodeURIComponent(attemptId)}`));
  }
  mcqs(contestId: string): Promise<McqList> {
    return this.#client.request<McqList>(this.#path(contestId, "/mcqs"));
  }

  /** Replace the list, in order: keep ({ id }), write ({ draft }) or copy a practice MCQ ({ problemId }). */
  setMcqs(contestId: string, items: readonly McqItem[]): Promise<McqList> {
    return this.#put<McqList>(this.#path(contestId, "/mcqs"), { mcqs: items });
  }

  /** Practice MCQs that may be copied in. */
  async mcqBank(): Promise<readonly BankMcq[]> {
    return (await this.#client.request<{ questions: readonly BankMcq[] }>("/contests/mcq-bank")).questions;
  }

  /** Each entrant's MCQ marks, best first. */
  mcqResults(contestId: string): Promise<McqResults> {
    return this.#client.request<McqResults>(this.#path(contestId, "/mcq-results"));
  }

  /** The same as CSV. */
  mcqResultsCsv(contestId: string): Promise<Blob> {
    return this.#client.download(this.#path(contestId, "/mcq-results.csv"));
  }
  // ---- end contest CB ----
}

// ---- contest CB (MCQs) ----
export interface McqImage {
  readonly media: string;
  readonly alt: string;
}

export interface McqDraft {
  readonly stem: string;
  readonly options: readonly string[];
  readonly correct: readonly number[];
  readonly points: number;
  readonly negativeMarks: number;
  readonly partialCredit: boolean;
  readonly multiple: boolean;
  readonly shuffleOptions: boolean;
  readonly images: readonly McqImage[];
}

export interface StaffMcq extends McqDraft {
  readonly id: string;
}

export interface McqList {
  readonly mcqs: readonly StaffMcq[];
  readonly locked: boolean;
}

export type McqItem = { readonly id: string; readonly draft?: McqDraft } | { readonly draft: McqDraft } | { readonly problemId: string };

export interface BankMcq {
  readonly id: string;
  readonly slug: string;
  readonly title: string;
  readonly published: boolean;
  readonly stem: string;
  readonly options: number;
  readonly points: number;
}

export interface McqResults {
  readonly maxScore: number;
  readonly questions: number;
  readonly rows: readonly { readonly attemptId: string; readonly displayName: string; readonly email: string; readonly setAside: string | null; readonly score: number; readonly answered: number; readonly right: number }[];
}
// ---- end contest CB ----
