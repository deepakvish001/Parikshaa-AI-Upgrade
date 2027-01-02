import type { CandidateQuestion, ProctoringPolicy, TimelineOp } from "@parikshaa/core/browser";
import type { ShownCodeQuestion } from "@parikshaa/core/code-questions";
import { ApiError, stoppedByHost, type Announcement, type RunOutcome } from "../api.ts";
import { fitsKeepalive, type PageEvent, type SnapshotTrigger } from "../proctor/transport.ts";
import { syncClockFromHeader } from "./time.ts";

/**
 * A proctored contest's API as the web client uses it (docs/learn/CONTEST.md §5.2; lane C0b): a Learn learner's
 * routes under `/practice/<site>/proctored-contests` (and their integrity cases), the attempt's under
 * `/attempts/me/contest` (with the tab's device id on every request, §5.9), and the phone's under `/eye`.
 *
 * The types follow the API's zod schemas (packages/api/src/contest-schemas.ts) field for field; `client.test.ts`
 * checks every route here is one the published contract (docs/openapi.json) has, with the same method and security.
 * Every time is ISO 8601. A refusal throws {@link ApiError} with the server's code and the rest of its answer in
 * `detail` (a 409 device_in_use's `since`, a consent_required's `notice`).
 */

// --- shared -----------------------------------------------------------------------------------------------------------

export type ContestState = "scheduled" | "live" | "ended" | "reviewing" | "published";
export type ContestScoring = "icpc" | "ioi";
export type ResultsVisibility = "live" | "after_end" | "after_review";
export type FeedbackMode = "first_failure" | "all_verdicts" | "samples_only";
export type ProctoringPreset = "standard" | "strict" | "maximum" | "classroom" | "custom";
export type RegistrationState = "registered" | "withdrawn" | "disqualified";
export type AttemptState = "created" | "in_progress" | "submitted" | "graded" | "void";
export type Verdict = "pending" | "accepted" | "partial" | "wrong_answer" | "time_limit" | "memory_limit" | "runtime_error" | "compile_error" | "judge_error" | "samples_passed";
export type EligibilityKind = "open" | "domains" | "list" | "class";
export type GuardianState = "none" | "pending" | "given" | "refused" | "expired" | "revoked";
export type EyeLinkState = "none" | "waiting" | "claimed" | "paired" | "lost" | "revoked" | "expired";
export type FaceStatus = "one" | "none" | "many" | "turned" | "unavailable";
export type CaseState = "confirmed" | "appealed" | "upheld" | "overturned";
export type CaseSeverity = "warn" | "high";
export type MediaKind = "selfie" | "id" | "snapshot" | "screen" | "phone" | "room";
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

/** The organisation's privacy notice with the lines this contest's proctoring adds (§7.3), English and Hindi. */
export interface ContestNotice {
  readonly version: number;
  readonly hash: string;
  readonly controllerName: string;
  readonly purpose: string;
  readonly retentionDays: number;
  readonly grievance: { readonly name: string; readonly email: string };
  readonly collected: readonly string[];
  readonly rights: readonly string[];
  readonly translations: { readonly hi: { readonly collected: readonly string[]; readonly rights: readonly string[] } };
  readonly contest: {
    readonly lines: readonly string[];
    /** What happens by itself in this contest; empty when nothing does. */
    readonly automatic: readonly string[];
    readonly hi: { readonly lines: readonly string[]; readonly automatic: readonly string[] };
  };
}

// --- a learner --------------------------------------------------------------------------------------------------------

export interface ContestCard {
  readonly slug: string;
  readonly title: string;
  readonly state: ContestState;
  readonly startsAt: string;
  readonly endsAt: string;
  readonly problems: number;
  readonly registered: number;
  readonly preset: ProctoringPreset;
  readonly rated: boolean;
  readonly eligibilityKind: EligibilityKind;
  readonly mine: { readonly state: RegistrationState } | null;
}

export interface GuardianView {
  readonly required: boolean;
  readonly state: GuardianState;
  readonly channel: "email" | "phone" | null;
  readonly contactMasked: string | null;
  readonly guardianName: string | null;
  /** When the link sent to the guardian stops working. */
  readonly codeExpiresAt: string | null;
  readonly sendsLeft: number;
  /** Wrong links opened against the request; at 0 it is locked, and the learner asks again. */
  readonly triesLeft: number;
  readonly decidedAt: string | null;
  /** They may ask a guardian now; absent from an older server. */
  readonly mayAsk?: boolean;
}

export interface GuardianNotice {
  readonly version: number;
  readonly hash: string;
  readonly lines: readonly string[];
  readonly hi: readonly string[];
  /** Hinglish. */
  readonly hiLatn: readonly string[];
}

export interface GuardianConsent extends GuardianView {
  readonly notice: GuardianNotice | null;
}

/** What a guardian's own page shows, from the link sent to them (§12.2). */
export interface GuardianRequest {
  readonly state: Exclude<GuardianState, "none">;
  /** The name on the learner's account. */
  readonly learnerName: string;
  /** Their name on the scoreboard. */
  readonly displayName: string;
  readonly contest: { readonly title: string; readonly startsAt: string; readonly endsAt: string; readonly preset: ProctoringPreset };
  readonly guardianName: string;
  readonly codeExpiresAt: string | null;
  readonly decidedAt: string | null;
  readonly notice: GuardianNotice;
}

export interface MyRegistration {
  readonly id: string;
  readonly state: RegistrationState;
  readonly displayName: string;
  readonly adultDeclared: boolean;
  readonly birthYear: number | null;
  readonly registeredAt: string;
  readonly withdrawnAt: string | null;
  readonly checkedAt: string | null;
  readonly checkOk: boolean | null;
  readonly entered: boolean;
  readonly guardian: GuardianView | null;
}

export type SignalKey = "camera" | "identity" | "face" | "screen" | "second_screen" | "phone" | "fullscreen" | "paste" | "keys" | "devtools" | "sound" | "one_device" | "network";

export interface ContestBrief {
  readonly slug: string;
  readonly title: string;
  readonly description: string;
  readonly state: ContestState;
  readonly startsAt: string;
  readonly endsAt: string;
  readonly lobbyOpensAt: string;
  readonly lateEntryUntil: string;
  readonly registrationOpensAt: string | null;
  readonly registrationClosesAt: string | null;
  readonly scoring: ContestScoring;
  readonly penaltyMinutes: number;
  readonly wrongPenaltyPoints: number;
  readonly freezeMinutes: number;
  readonly results: ResultsVisibility;
  readonly feedback: FeedbackMode;
  readonly maxSubmitsPerProblem: number;
  readonly languages: readonly string[];
  readonly rated: boolean;
  readonly preset: ProctoringPreset;
  readonly proctoring: ProctoringPolicy;
  /** Titles are null until the contest starts. */
  readonly problems: readonly { readonly letter: string; readonly points: number; readonly title: string | null }[];
  readonly rules: readonly string[];
  /** Send it back to register: the rules as they were shown. */
  readonly rulesVersion: string;
  readonly signals: readonly { readonly key: SignalKey; readonly label: string }[];
  readonly notice: ContestNotice | null;
  /** Never the list or the domains: whether this learner may (null signed out). */
  readonly eligibility: { readonly kind: EligibilityKind; readonly eligible: boolean | null };
  readonly adultsOnly: boolean;
  readonly capacity: number | null;
  readonly registered: number;
  readonly registrationOpen: boolean;
  readonly registration: MyRegistration | null;
}

export interface RegistrationDraft {
  readonly displayName: string;
  readonly adult: boolean;
  /** Needed when not an adult: the lobby then asks a guardian's consent. */
  readonly birthYear?: number;
  readonly rulesVersion: string;
}

export type CheckKey = "browser" | "desktop" | "fullscreen" | "camera" | "microphone" | "screen_share" | "second_screen" | "webgl" | "face_model" | "face_seen" | "network";

export interface SystemCheck {
  readonly ok: boolean;
  readonly items: readonly { readonly key: CheckKey; readonly status: "pass" | "fail" | "skip"; readonly note?: string }[];
  readonly browser: string;
  readonly screenWidth: number;
  readonly latencyMs: number | null;
  readonly uploadKbps: number | null;
}

export interface EnterRequest {
  readonly deviceId: string;
  readonly consent?: { readonly noticeVersion: number; readonly noticeHash: string };
  readonly camera: boolean;
  readonly takeover?: boolean;
  /** The start PIN the invigilator's screen shows, when the contest asks for one (403 start_pin_required). */
  readonly pin?: string;
}

export interface Entered {
  readonly attemptToken: string;
  readonly attemptId: string;
  readonly resumed: boolean;
  readonly revealAt: string;
  readonly endsAt: string;
}

export interface BoardCell {
  readonly letter: string;
  readonly solved: boolean;
  /** ICPC: the minute of the accepted submission. */
  readonly minute: number | null;
  readonly wrong: number;
  readonly pending: number;
  /** Tries in the freeze: '?' on a frozen board. */
  readonly frozen: number;
  /** IOI: the best points so far. */
  readonly score: number | null;
  readonly first: boolean;
}

export interface BoardRow {
  readonly rank: number;
  readonly displayName: string;
  readonly solved: number;
  readonly penalty: number | null;
  readonly score: number | null;
  readonly cells: readonly BoardCell[];
  readonly me: boolean;
}

export interface PublicBoard {
  readonly scoring: ContestScoring;
  readonly rated: boolean;
  readonly frozen: boolean;
  readonly frozenAt: string | null;
  readonly version: string;
  readonly problems: readonly { readonly letter: string; readonly points: number }[];
  readonly rows: readonly BoardRow[];
  readonly mine: BoardRow | null;
  readonly total: number;
  readonly page: number;
}

export interface ContestResult {
  readonly slug: string;
  readonly title: string;
  readonly state: ContestState;
  readonly rated: boolean;
  readonly provisional: boolean;
  readonly rank: number | null;
  readonly of: number;
  readonly solved: number;
  readonly penalty: number | null;
  readonly score: number | null;
  readonly problems: readonly {
    readonly letter: string;
    readonly title: string;
    readonly points: number;
    readonly solved: boolean;
    readonly minute: number | null;
    readonly wrong: number;
    readonly score: number | null;
    readonly editorial: string | null;
  }[];
  /** Open cases: a count only. */
  readonly inReview: number;
  readonly integrity: readonly { readonly id: string; readonly kind: IntegrityKind; readonly state: CaseState | "open" | "cleared"; readonly appealDeadline: string | null }[];
  /** The contest's MCQs (null when it has none), marked apart from the rank: key and marks once results are published. */
  readonly mcq?: McqResult | null;
  /** This contest asks two questions on their own accepted code. */
  readonly codeQuestions?: boolean;
}

/** A question on their own code; `review` only once the results are published. */
export interface CodeRoundItem {
  readonly letter: string;
  readonly title: string;
  readonly language: string;
  readonly source: string;
  readonly question: ShownCodeQuestion;
  readonly review: { readonly given: readonly string[] | null; readonly answer: readonly string[]; readonly right: boolean } | null;
}
export interface CodeRoundView {
  readonly state: "off" | "finish_first" | "making" | "ready" | "open" | "done" | "none" | "closed";
  readonly now: string;
  readonly closesAt: string | null;
  readonly questions: number;
  readonly minutes: number;
  readonly dueAt: string | null;
  readonly asked: readonly CodeRoundItem[];
}

export interface McqResult {
  readonly questions: number;
  readonly maxScore: number;
  readonly answered: number;
  readonly score: number | null;
  readonly items: readonly {
    readonly number: number;
    readonly stem: string;
    readonly images: readonly { readonly media: string; readonly alt: string }[];
    readonly options: readonly string[];
    readonly points: number;
    readonly negativeMarks: number;
    readonly multiple: boolean;
    readonly chosen: readonly number[];
    readonly correct: readonly number[] | null;
    readonly score: number | null;
  }[];
}

export interface CaseSummary {
  readonly id: string;
  readonly contest: { readonly slug: string; readonly title: string } | null;
  readonly kind: IntegrityKind;
  readonly round: number;
  readonly severity: CaseSeverity;
  readonly summary: string;
  readonly state: CaseState;
  readonly decidedAt: string;
  readonly appealDeadline: string | null;
  readonly finalAt: string | null;
}

export interface CaseDetail extends CaseSummary {
  readonly decisionReason: string;
  readonly countersignedAt: string;
  readonly notifiedAt: string | null;
  readonly singleReview: boolean;
  readonly found: readonly { readonly kind: string; readonly at: string; readonly count: number }[];
  readonly photos: readonly { readonly mediaId: string; readonly kind: MediaKind; readonly takenAt: string }[];
  readonly appeal: {
    readonly id: string;
    readonly body: string;
    readonly filedAt: string;
    readonly late: boolean;
    readonly decidedAt: string | null;
    readonly outcome: "upheld" | "overturned" | null;
    readonly reason: string | null;
  } | null;
  readonly canAppeal: boolean;
  readonly appealLate: boolean;
}

// --- the attempt ------------------------------------------------------------------------------------------------------

export interface Hinglish {
  readonly stem: string;
  readonly inputFormat: string | null;
  readonly outputFormat: string | null;
  readonly constraints: string | null;
  readonly sampleExplanations: readonly (string | null)[];
}

export interface AttemptProblem {
  readonly letter: string;
  readonly points: number;
  readonly groups: readonly { readonly label: string; readonly points: number }[];
  /** Null until the contest starts. */
  readonly question: CandidateQuestion | null;
  readonly hinglish: Hinglish | null;
  readonly submitsLeft: number;
}

export interface CandidateWarning {
  readonly id: string;
  readonly message: string;
  readonly sentAt: string;
  readonly ackedAt: string | null;
}

export interface EyeStatus {
  readonly state: EyeLinkState;
  /** "Chrome on Android": to ask whether the phone is theirs. */
  readonly phoneLabel: string | null;
  readonly lastPhotoAt: string | null;
}

export interface Standing {
  readonly rank: number | null;
  readonly of: number;
  readonly solved: number;
  readonly penalty: number | null;
  readonly score: number | null;
}

export interface ContestAttempt {
  readonly attemptId: string;
  /** This candidate's own code, shown faint across the page; absent: the contest has none. */
  readonly mark?: string;
  readonly state: AttemptState;
  readonly contest: {
    readonly slug: string;
    readonly title: string;
    readonly scoring: ContestScoring;
    readonly feedback: FeedbackMode;
    readonly results: ResultsVisibility;
    readonly freezeMinutes: number;
    readonly penaltyMinutes: number;
    readonly maxSubmitsPerProblem: number;
    readonly languages: readonly string[];
    readonly rated: boolean;
  };
  readonly now: string;
  readonly revealAt: string;
  /** This attempt's deadline: the contest's end, with any time given to it. */
  readonly endsAt: string;
  readonly started: boolean;
  readonly paused: boolean;
  readonly frozen: boolean;
  readonly problems: readonly AttemptProblem[];
  readonly standing: Standing | null;
  readonly warnings: readonly CandidateWarning[];
  readonly eye: EyeStatus | null;
  readonly policy: ProctoringPolicy;
  readonly identityCaptured: boolean;
}

/** What the page reports with each beat (§6.7): the wall shows it. */
export interface BeatStatus {
  readonly deviceId: string;
  readonly visible: boolean;
  readonly focus: boolean;
  readonly fullscreen: boolean;
  readonly screenShare: boolean;
  readonly cameraOn: boolean;
  readonly face: FaceStatus | null;
  readonly eye: "none" | "claimed" | "paired" | "lost";
  readonly online: boolean;
  /** Events waiting in the page's queue. */
  readonly queued: number;
  /** The problem open on the screen. */
  readonly letter?: string | null;
}

export interface BeatAnswer {
  readonly state: AttemptState;
  readonly now: string;
  readonly endsAt: string;
  readonly revealAt: string;
  readonly paused: boolean;
  /** Not yet acknowledged. */
  readonly warnings: readonly CandidateWarning[];
  /** How many so far: fetch them when it goes up. */
  readonly announcements: number;
  readonly clarifications: number;
  readonly eye: EyeStatus | null;
  /** Refetch the board when it changes. */
  readonly boardVersion: string;
}

export interface ContestRunRequest {
  readonly letter: string;
  readonly language: string;
  readonly source: string;
  /** Run on this input instead of the samples. */
  readonly input?: string;
}

export interface ContestSubmitRequest {
  readonly letter: string;
  readonly language: string;
  readonly source: string;
}

/** A visible test (a sample) as a Submit reports it; a hidden one is only its letter in `statuses`. */
export interface SampleResult {
  readonly number: number;
  readonly status: string;
  readonly timeMs: number | null;
  readonly memoryKb: number | null;
  readonly input: string;
  readonly expectedOutput: string;
  readonly stdout: string;
}

/** A Submit's verdict, as the contest's feedback allows (§5.5). */
export interface ContestVerdict {
  readonly submissionId: string;
  readonly letter: string;
  readonly at: string;
  readonly verdict: Verdict;
  /** The judge is busy: it waits in line, timed as now. */
  readonly queued: boolean;
  readonly passed?: number | null;
  readonly total?: number | null;
  /** first_failure: the number of the first failed test, nothing more of it. */
  readonly firstFailed?: number | null;
  readonly score?: number | null;
  readonly groups?: readonly { readonly label: string; readonly points: number; readonly earned: number; readonly passed: boolean }[];
  /** all_verdicts: a letter per test (A, W, T, M, R, E). */
  readonly statuses?: string;
  readonly samples?: readonly SampleResult[];
  /** Once accepted: the slowest test, rounded down to 100 ms. */
  readonly maxTimeBucket?: number | null;
  /** Once accepted: the most memory a test took, rounded down to 4 MB, in MB. */
  readonly maxMemoryBucket?: number | null;
  readonly penaltyMinutes?: number | null;
  readonly compileOutput?: string | null;
  readonly submitsLeft: number;
}

export type OwnSubmission = Omit<ContestVerdict, "queued" | "submitsLeft" | "samples" | "compileOutput"> & {
  readonly language: string;
  readonly afterEnd: boolean;
  readonly voided: boolean;
};

/** Why a picture of the screen was taken: at the interval, or for an event (event:blur, event:second_screen, event:devtools). */
export type ScreenTrigger = "interval" | `event:${string}`;

export interface ScreenSnapshot {
  /** A JPEG, base64, at most 300 KB. */
  readonly image: string;
  readonly trigger: ScreenTrigger;
  readonly eventId?: string;
}

export interface Clarification {
  readonly id: string;
  readonly letter: string | null;
  /** Null for another's question answered to everyone: its answer only. */
  readonly question: string | null;
  readonly askedAt: string | null;
  readonly answer: string | null;
  readonly answeredAt: string | null;
  readonly toAll: boolean;
  readonly mine: boolean;
}

export interface EyeLink {
  readonly code: string;
  readonly url: string;
  readonly expiresAt: string;
  /** The QR code's rows, "1" dark and "0" light. */
  readonly qr: { readonly size: number; readonly modules: readonly string[] };
}

export interface EyeState extends EyeStatus {
  readonly required: boolean;
  readonly claimedAt: string | null;
  readonly confirmedAt: string | null;
  readonly expiresAt: string | null;
}

// --- the phone --------------------------------------------------------------------------------------------------------

export interface EyeClaim {
  readonly eyeToken: string;
  readonly everySeconds: number;
  readonly endsAt: string;
  readonly title: string;
  readonly test?: true;
}

export type PhoneEvent = "phone_camera_off" | "phone_camera_on" | "phone_backgrounded";

// --- the client -------------------------------------------------------------------------------------------------------

/** The header every attempt request of a contest page carries (core DEVICE_HEADER, §5.9). */
export const DEVICE_HEADER = "x-parikshaa-device";

/**
 * Who is asking: each a function, read at every request, so a token that arrives later (entering the lobby gives the
 * attempt's) is used from then on.
 */
export interface ContestCredentials {
  /** The learner's session (`pl_…`) on this site; null signed out. */
  readonly learner?: () => string | null;
  /** The attempt's token, from entering the lobby. */
  readonly attempt?: () => string | null;
  /** This tab's device id (§5.9): sent with every attempt request. */
  readonly device?: () => string | null;
  /** The phone's token, from claiming a code. */
  readonly eye?: () => string | null;
}

type Credential = "learner" | "attempt" | "eye" | "none";

interface Call {
  readonly method?: "GET" | "POST" | "PUT" | "DELETE";
  readonly as: Credential;
  readonly body?: unknown;
  /** Raw bytes rather than JSON. */
  readonly bytes?: Blob | ArrayBuffer;
  /** Only a batch of events as the page closes (proctor/transport.ts): never a picture. */
  readonly keepalive?: boolean;
}

// ---- contest CB (MCQs) ----
export interface ContestMcq {
  readonly id: string;
  readonly number: number;
  /** Markdown: fenced code, and [[img:N]] for the N-th of `images`. */
  readonly stem: string;
  readonly images: readonly { readonly media: string; readonly alt: string }[];
  /** In this attempt's order; `index` is the option's place as written, what an answer names. */
  readonly options: readonly { readonly index: number; readonly text: string }[];
  readonly multiple: boolean;
  readonly points: number;
  readonly negativeMarks: number;
  readonly answer: string;
  readonly review: { readonly correct: readonly number[]; readonly score: number } | null;
}

export interface McqSheet {
  readonly started: boolean;
  readonly mcqs: readonly ContestMcq[];
  readonly maxScore: number;
  readonly score: number | null;
}
// ---- end contest CB ----

export class ContestClient {
  readonly #site: string;
  readonly #credentials: ContestCredentials;
  readonly #baseUrl: string;

  constructor(site: string, credentials: ContestCredentials = {}, baseUrl = "/api") {
    this.#site = site;
    this.#credentials = credentials;
    this.#baseUrl = baseUrl.replace(/\/$/, "");
  }

  #headers(call: Call): Record<string, string> {
    const headers: Record<string, string> = {};
    const token = call.as === "none" ? null : (this.#credentials[call.as]?.() ?? null);
    if (token !== null) headers["authorization"] = `Bearer ${token}`;
    if (call.as === "attempt") {
      const device = this.#credentials.device?.() ?? null;
      if (device !== null) headers[DEVICE_HEADER] = device;
    }
    if (call.bytes !== undefined) headers["content-type"] = "application/octet-stream";
    else if (call.body !== undefined) headers["content-type"] = "application/json";
    return headers;
  }

  async #fetch(path: string, call: Call): Promise<Response> {
    const response = await fetch(`${this.#baseUrl}${path}`, {
      method: call.method ?? (call.body === undefined && call.bytes === undefined ? "GET" : "POST"),
      headers: this.#headers(call),
      ...(call.keepalive === true ? { keepalive: true } : {}),
      ...(call.bytes !== undefined ? { body: call.bytes } : call.body !== undefined ? { body: JSON.stringify(call.body) } : {}),
    });
    syncClockFromHeader(response.headers?.get("date") ?? null);
    if (!response.ok) {
      if (stoppedByHost(response)) throw new ApiError(403, "security_check");
      const body = (await response.json().catch(() => ({}))) as { error?: string } & Record<string, unknown>;
      const { error, ...detail } = body;
      throw new ApiError(response.status, error ?? "request_failed", detail);
    }
    return response;
  }

  async #json<T>(path: string, call: Call): Promise<T> {
    return (await (await this.#fetch(path, call)).json()) as T;
  }

  async #none(path: string, call: Call): Promise<void> {
    await this.#fetch(path, call);
  }

  #contest(slug: string, rest = ""): string {
    return `/practice/${encodeURIComponent(this.#site)}/proctored-contests/${encodeURIComponent(slug)}${rest}`;
  }

  // --- a learner (§5.2 #54-#62) -------------------------------------------------------------------------------------

  /** The site's listed contests: live and upcoming, then past. */
  async contests(): Promise<readonly ContestCard[]> {
    return (await this.#json<{ contests: ContestCard[] }>(`/practice/${encodeURIComponent(this.#site)}/proctored-contests`, { as: "learner" })).contests;
  }

  brief(slug: string): Promise<ContestBrief> {
    return this.#json(this.#contest(slug), { as: "learner" });
  }

  /** 409 name_taken: someone in the contest has the name. */
  register(slug: string, draft: RegistrationDraft): Promise<MyRegistration> {
    return this.#json(this.#contest(slug, "/registration"), { as: "learner", body: draft });
  }

  withdraw(slug: string): Promise<void> {
    return this.#none(this.#contest(slug, "/registration"), { as: "learner", method: "DELETE" });
  }

  saveCheck(slug: string, check: SystemCheck): Promise<void> {
    return this.#none(this.#contest(slug, "/check"), { as: "learner", body: check });
  }

  /** The upload test: up to 512 KB of bytes, thrown away; how long they took to arrive. */
  async uploadCheck(slug: string, bytes: Blob | ArrayBuffer): Promise<number> {
    return (await this.#json<{ ms: number }>(this.#contest(slug, "/check/upload"), { as: "learner", bytes })).ms;
  }

  /**
   * Enter the lobby: the attempt is made, or resumed. Throws ApiError 409 consent_required (`detail.notice`), 409
   * device_in_use (`detail.since`, `lastSeenAt`, `sameNetwork`: ask, then enter again with takeover), or a 403 saying
   * why not.
   */
  enter(slug: string, request: EnterRequest): Promise<Entered> {
    return this.#json(this.#contest(slug, "/enter"), { as: "learner", body: request });
  }

  board(slug: string, page = 1): Promise<PublicBoard> {
    return this.#json(this.#contest(slug, `/board${page === 1 ? "" : `?page=${page}`}`), { as: "learner" });
  }

  result(slug: string): Promise<ContestResult> {
    return this.#json(this.#contest(slug, "/result"), { as: "learner" });
  }

  /** Where the questions on their own code stand. */
  codeRound(slug: string): Promise<CodeRoundView> {
    return this.#json(this.#contest(slug, "/code-questions"), { as: "learner" });
  }
  /** The same, and has them made where they are not. */
  prepareCodeRound(slug: string): Promise<CodeRoundView> {
    return this.#json(this.#contest(slug, "/code-questions/prepare"), { as: "learner", method: "POST" });
  }
  openCodeRound(slug: string): Promise<CodeRoundView> {
    return this.#json(this.#contest(slug, "/code-questions/open"), { as: "learner", method: "POST" });
  }
  answerCodeRound(slug: string, answers: readonly (readonly string[])[]): Promise<CodeRoundView> {
    return this.#json(this.#contest(slug, "/code-questions/answer"), { as: "learner", body: { answers } });
  }

  // --- a guardian's consent (§12.2) ------------------------------------------------------------------------------------

  guardian(slug: string): Promise<GuardianConsent> {
    return this.#json(this.#contest(slug, "/guardian"), { as: "learner" });
  }

  askGuardian(slug: string, guardian: { readonly channel: "email"; readonly contact: string; readonly guardianName: string }): Promise<GuardianConsent> {
    return this.#json(this.#contest(slug, "/guardian"), { as: "learner", body: guardian });
  }

  resendGuardian(slug: string): Promise<GuardianConsent> {
    return this.#json(this.#contest(slug, "/guardian/resend"), { as: "learner", method: "POST" });
  }

  // The guardian's own page, from the one-time link sent to them: no session, the link's token is the proof. A wrong or
  // replaced link answers 404 invalid_link, a late one 410 link_expired, a locked or decided one 409.

  #guardianLink(token: string, rest = ""): string {
    return `/practice/${encodeURIComponent(this.#site)}/guardian-consent/${encodeURIComponent(token)}${rest}`;
  }

  guardianRequest(token: string): Promise<GuardianRequest> {
    return this.#json(this.#guardianLink(token), { as: "none" });
  }

  /** After reading their notice, by its version and hash, and saying they are the learner's parent or guardian, 18 or older. */
  guardianAgree(token: string, notice: { readonly noticeVersion: number; readonly noticeHash: string }): Promise<GuardianRequest> {
    return this.#json(this.#guardianLink(token, "/agree"), { as: "none", body: { ...notice, guardian: true } });
  }

  guardianRefuse(token: string): Promise<GuardianRequest> {
    return this.#json(this.#guardianLink(token, "/refuse"), { as: "none", method: "POST" });
  }

  // --- a learner's integrity cases (§5.2 #63-#66) ----------------------------------------------------------------------

  async cases(): Promise<readonly CaseSummary[]> {
    return (await this.#json<{ cases: CaseSummary[] }>(`/practice/${encodeURIComponent(this.#site)}/integrity`, { as: "learner" })).cases;
  }

  case(caseId: string): Promise<CaseDetail> {
    return this.#json(`/practice/${encodeURIComponent(this.#site)}/integrity/${encodeURIComponent(caseId)}`, { as: "learner" });
  }

  /** One of their own photos in the case's evidence, to show with an object URL. */
  async evidence(caseId: string, mediaId: string): Promise<Blob> {
    return (await this.#fetch(`/practice/${encodeURIComponent(this.#site)}/integrity/${encodeURIComponent(caseId)}/evidence/${encodeURIComponent(mediaId)}`, { as: "learner" })).blob();
  }

  appeal(caseId: string, body: string): Promise<CaseDetail> {
    return this.#json(`/practice/${encodeURIComponent(this.#site)}/integrity/${encodeURIComponent(caseId)}/appeal`, { as: "learner", body: { body } });
  }

  // --- the attempt (§5.2 #67-#76, #84-#87) ------------------------------------------------------------------------------

  attempt(): Promise<ContestAttempt> {
    return this.#json("/attempts/me/contest", { as: "attempt" });
  }

  // ---- contest CB (MCQs) ----
  /** The attempt's MCQs in its own order (none before the start); the key only once the results are published. */
  mcqs(): Promise<McqSheet> {
    return this.#json("/attempts/me/contest/mcqs", { as: "attempt" });
  }

  /** Record an answer: the chosen options' original positions ("0,2"); "" clears it. 422 invalid_answer. */
  answerMcq(questionId: string, answer: string): Promise<{ readonly answer: string }> {
    return this.#json(`/attempts/me/contest/mcqs/${encodeURIComponent(questionId)}`, { as: "attempt", method: "PUT", body: { answer } });
  }
  // ---- end contest CB ----

  beat(status: BeatStatus): Promise<BeatAnswer> {
    return this.#json("/attempts/me/contest/beat", { as: "attempt", body: status });
  }

  run(request: ContestRunRequest): Promise<RunOutcome> {
    return this.#json("/attempts/me/contest/run", { as: "attempt", body: request });
  }

  /** 409 judging while the previous one is judged; 429 judge_budget_spent; 423 contest_paused. */
  submit(request: ContestSubmitRequest): Promise<ContestVerdict> {
    return this.#json("/attempts/me/contest/submit", { as: "attempt", body: request });
  }

  async submissions(letter?: string): Promise<readonly OwnSubmission[]> {
    const query = letter === undefined ? "" : `?letter=${encodeURIComponent(letter)}`;
    return (await this.#json<{ submissions: OwnSubmission[] }>(`/attempts/me/contest/submissions${query}`, { as: "attempt" })).submissions;
  }

  attemptBoard(page = 1): Promise<PublicBoard> {
    return this.#json(`/attempts/me/contest/board${page === 1 ? "" : `?page=${page}`}`, { as: "attempt" });
  }

  ackWarning(warningId: string): Promise<void> {
    return this.#none(`/attempts/me/contest/warnings/${encodeURIComponent(warningId)}/ack`, { as: "attempt", method: "POST" });
  }

  /**
   * A picture of the shared screen. Never with fetch's keepalive: a browser refuses a keepalive body over 64 KiB, and a
   * picture is up to 300 KB. One taken as the page closes waits on the device for the next load (proctor/transport.ts).
   */
  screenSnapshot(shot: ScreenSnapshot): Promise<void> {
    return this.#none("/attempts/me/screen-snapshots", { as: "attempt", body: shot });
  }

  ask(question: { readonly letter?: string | null; readonly question: string }): Promise<Clarification> {
    return this.#json("/attempts/me/contest/clarifications", { as: "attempt", body: question });
  }

  async clarifications(): Promise<readonly Clarification[]> {
    return (await this.#json<{ clarifications: Clarification[] }>("/attempts/me/contest/clarifications", { as: "attempt" })).clarifications;
  }

  eyeLink(): Promise<EyeLink> {
    return this.#json("/attempts/me/eye-link", { as: "attempt", method: "POST" });
  }

  eye(): Promise<EyeState> {
    return this.#json("/attempts/me/eye", { as: "attempt" });
  }

  confirmEye(yes: boolean): Promise<EyeState> {
    return this.#json("/attempts/me/eye/confirm", { as: "attempt", body: { yes } });
  }

  /** "Change phone": the phone in use is let go, so a new code pairs another. */
  dropEye(): Promise<void> {
    return this.#none("/attempts/me/eye", { as: "attempt", method: "DELETE" });
  }

  // --- the attempt's own routes, shared with every exam (§5.2, "purane"), with the tab's device id ---------------------

  /**
   * A batch of what the page observed (at most 50). The server times each on arrival; the page's clock goes as
   * `clientAt`. With `keepalive` (the page closing) only when the batch fits a browser's keepalive allowance: one that
   * does not is refused here, and stays queued on the device for the next load.
   */
  proctorEvents(events: readonly PageEvent[], options: { readonly keepalive?: boolean } = {}): Promise<void> {
    const body = { events: events.map((e) => ({ kind: e.kind, clientAt: e.clientAt, ...(e.detail === undefined ? {} : { detail: e.detail }) })) };
    if (options.keepalive === true && !fitsKeepalive(JSON.stringify(body))) return Promise.reject(new TypeError("too big to send as the page closes"));
    return this.#none("/attempts/me/proctor-events", { as: "attempt", body, keepalive: options.keepalive === true });
  }

  /** A webcam photo: a JPEG, base64; `trigger` is what took it (the interval when absent, or `event:<kind>`). */
  snapshot(image: string, trigger?: SnapshotTrigger): Promise<void> {
    return this.#none("/attempts/me/snapshots", { as: "attempt", body: trigger === undefined ? { image } : { image, trigger } });
  }

  /** The selfie and the photo ID, from the lobby (§2.1 step 4c). */
  identity(selfie: string, id: string): Promise<void> {
    return this.#none("/attempts/me/identity", { as: "attempt", body: { selfie, id } });
  }

  /** "Finish the contest": the attempt is submitted, every problem's last submission standing. */
  finish(): Promise<void> {
    return this.#none("/attempts/me/submit", { as: "attempt", method: "POST" });
  }

  /** What the invigilators told everyone, oldest first. */
  async announcements(): Promise<readonly Announcement[]> {
    return (await this.#json<{ announcements: Announcement[] }>("/attempts/me/announcements", { as: "attempt" })).announcements;
  }

  /**
   * What the attempt holds of each question's code: the draft where there is one, else the last answer submitted
   * (`GET /attempts/me`). A device that takes the contest over starts from it.
   */
  async savedCode(): Promise<readonly { readonly questionId: string; readonly answer: string }[]> {
    const state = await this.#json<{ drafts?: { questionId: string; answer: string; savedAt: number }[]; answers?: { questionId: string; answer: string; submittedAt: number }[] }>("/attempts/me", { as: "attempt" });
    const latest = new Map<string, { answer: string; at: number }>();
    for (const a of state.answers ?? []) if ((latest.get(a.questionId)?.at ?? -1) < a.submittedAt) latest.set(a.questionId, { answer: a.answer, at: a.submittedAt });
    for (const d of state.drafts ?? []) if ((latest.get(d.questionId)?.at ?? -1) < d.savedAt) latest.set(d.questionId, { answer: d.answer, at: d.savedAt });
    return [...latest].map(([questionId, { answer }]) => ({ questionId, answer }));
  }

  /** The code so far, kept by the server (so a device taken over starts from it); not an answer until submitted. */
  saveDraft(questionId: string, answer: string): Promise<void> {
    return this.#none(`/attempts/me/drafts/${encodeURIComponent(questionId)}`, { as: "attempt", method: "PUT", body: { answer } });
  }

  /** The editor's changes, for playback and the server's own typing signal (§6.2). */
  timeline(questionId: string, ops: readonly TimelineOp[]): Promise<void> {
    return this.#none(`/attempts/me/code/${encodeURIComponent(questionId)}/timeline`, { as: "attempt", body: { ops } });
  }

  // --- the phone (§5.2 #77-#79) -----------------------------------------------------------------------------------------

  /** The code is the proof: no session. A wrong, used or expired code answers 404 invalid_code. */
  claimEye(code: string, deviceId: string): Promise<EyeClaim> {
    return this.#json(`/eye/${encodeURIComponent(code)}/claim`, { as: "none", body: { deviceId } });
  }

  eyePhoto(photo: { readonly image: string; readonly kind: "phone" | "room"; readonly clientAt?: number }): Promise<void> {
    return this.#none("/eye/me/photos", { as: "eye", body: photo });
  }

  eyeEvents(kinds: readonly PhoneEvent[]): Promise<void> {
    return this.#none("/eye/me/events", { as: "eye", body: { kinds } });
  }
}
