import type { Drawing } from "@parikshaa/brand/drawing";
import type { RoomApi } from "@parikshaa/brand/live-room";
import type { RoomEntry, RoomLog } from "@parikshaa/brand/room-log";
import type { Announcement as LearnAnnouncement, AnnouncementDraft, Exam, ExamProblem, LearnConfig, Question, TimelineOp } from "@parikshaa/core/browser";

export interface ExamSummary {
  readonly id: string;
  readonly title: string;
  readonly questionCount: number;
  /** The rest arrived later; an older server leaves them out. */
  readonly createdAt?: string;
  readonly totalMarks?: number | null;
  readonly sectionCount?: number;
  readonly durationMs?: number | null;
  readonly proctored?: boolean;
  /** The qualifying mark, as a percentage of the paper, if one is set. */
  readonly cutoffPercent?: number | null;
  readonly attempts?: {
    readonly invited: number;
    readonly inProgress: number;
    readonly submitted: number;
    readonly graded: number;
    readonly void: number;
  };
  /** When it can be sat, if a window has been set. */
  readonly window?: { readonly opensAt: string; readonly closesAt: string } | null;
  /** When it was put away, or null while it is current. */
  readonly archivedAt?: string | null;
  /** The department that owns it, if one is set. */
  readonly department?: string | null;
}

export interface AttemptSummary {
  readonly id: string;
  readonly candidateId: string;
  /** When the candidate's page last checked in. */
  readonly lastSeenAt?: string | null;
  readonly entries: number;
  readonly state: "in_progress" | "submitted" | "graded" | "void";
}

export interface VivaReview {
  readonly probeId: string;
  readonly questionId: string;
  readonly prompt: string;
  readonly rationale: string;
  readonly reply: string | null;
  readonly latencyMs: number | null;
  readonly verdict: "consistent" | "shallow" | "inconsistent" | "inconclusive" | null;
  readonly confidence: number | null;
  readonly reasoning: string | null;
}

export interface AttemptReview {
  readonly state: "in_progress" | "submitted" | "graded" | "void";
  readonly total: number | null;
  readonly voidReason: string | null;
  readonly voidedBy?: { readonly userId: string; readonly name: string } | null;
  readonly vivas: readonly VivaReview[];
  /** What the candidate asked the AI assistant on AI-fluency questions; an older server leaves it out. */
  readonly assists?: readonly { readonly questionId: string; readonly prompt: string; readonly reply: string; readonly code: string | null; readonly at: number }[];
}

export type StaffRole =
  | "owner"
  | "author"
  | "invigilator"
  | "reviewer"
  | "viewer"
  | "recruiter"
  | "hiring_manager"
  // Learn content (F4 §3.8): writes drafts; reviews and publishes them.
  | "content_editor"
  | "content_reviewer"
  // Learn's service desk (docs/learn/ADMIN-PANEL.md §1).
  | "finance"
  | "moderator"
  | "support";
/** A key is never an owner, a job's hiring manager, a content reviewer or Learn's service desk: those are people. */
export type ApiKeyRole = Exclude<StaffRole, "owner" | "hiring_manager" | "content_reviewer" | "finance" | "moderator" | "support">;

export interface StaffUser {
  readonly id: string;
  readonly email: string;
  readonly name: string;
  readonly role: StaffRole;
  readonly disabled: boolean;
}

/** Who is signed in, and what the server will let them do. */
export interface WhoAmI {
  readonly kind: "user" | "api_key";
  readonly id: string;
  readonly name: string;
  readonly email: string | null;
  readonly role: StaffRole;
  readonly organisation: { readonly id: string; readonly name: string; readonly publicId?: string; readonly kind?: "institution" | "company" };
  /** Parikshaa's own operator: may see and open every organisation. Absent from an older server. */
  readonly operator?: boolean;
  readonly permissions: readonly string[];
  /**
   * What the role gives but waits on two-step sign-in: publishing, reviewing,
   * deleting and exporting Learn content (D32). Absent from an older server.
   */
  readonly waitingOnTwoFactor?: readonly string[];
  /**
   * The account has two-step sign-in set up. With `waitingOnTwoFactor` not
   * empty, this session was opened without a code: signing in again with one
   * opens those steps. Absent from an older server.
   */
  readonly twoStepOn?: boolean;
  /** What the role gives but waits on a confirmed address (an owner who signed up). Absent from an older server. */
  readonly waitingOnEmail?: readonly string[];
  /** The organisation requires owners to use a second factor and this one has none yet. */
  readonly mustEnrol2fa: boolean;
  /** False for an owner who signed up and has not opened the link sent to their address. Absent from an older server. */
  readonly emailVerified?: boolean;
}

/** An organisation as Parikshaa's operator sees it (G1). */
export interface OperatorOrg {
  readonly id: string;
  readonly publicId: string;
  readonly name: string;
  readonly kind: "institution" | "company";
  readonly createdAt: string;
  readonly suspended: { readonly at: string; readonly reason: string } | null;
  readonly owner: { readonly name: string; readonly email: string; readonly verified: boolean } | null;
  readonly staff: number;
  readonly exams: number;
  readonly invited: number;
  readonly started: number;
  readonly credits: number | null;
  readonly lastActivity: string | null;
}

export interface NewOrg {
  readonly name: string;
  readonly kind: "institution" | "company";
  readonly ownerName: string;
  readonly ownerEmail: string;
  readonly pricePerAttemptRupees: number;
  readonly invoiced: boolean;
  readonly credits: number;
}

export interface TwoFactorStatus {
  readonly enabled: boolean;
  readonly recoveryCodesLeft: number;
  readonly required: boolean;
}

export interface SsoSettings {
  readonly configured: boolean;
  readonly issuer: string | null;
  readonly clientId: string | null;
  readonly emailDomains: readonly string[];
  readonly enforced: boolean;
  readonly enabled: boolean;
  readonly redirectUri: string;
}

export interface ApiKey {
  readonly id: string;
  readonly name: string;
  readonly role: ApiKeyRole;
  readonly createdAt: string;
  readonly lastUsedAt: string | null;
  readonly revoked: boolean;
}

export interface RouteUsage {
  readonly route: "probe" | "assess" | "grade" | "tutor" | "author" | "interview" | "assist" | "screen" | "drafts";
  readonly calls: number;
  readonly inputTokens: number;
  readonly outputTokens: number;
  readonly cacheReadTokens: number;
  readonly cacheWrite5mTokens: number;
  readonly cacheWrite1hTokens: number;
  readonly costMicroUsd: number;
}

export interface Usage {
  readonly since: string;
  readonly totalCostMicroUsd: number;
  readonly routes: readonly RouteUsage[];
  readonly perAttempt: {
    readonly attempts: number;
    readonly p50MicroUsd: number | null;
    readonly p90MicroUsd: number | null;
    readonly maxMicroUsd: number | null;
  };
  readonly inferenceGeos: readonly { readonly geo: string | null; readonly calls: number }[];
  readonly monthStartedAt: string;
  readonly spentThisMonthMicroUsd: number;
  readonly monthlyCapMicroUsd: number | null;
}

export interface AuditEntry {
  readonly at: string;
  readonly actorKind: "user" | "api_key" | "system";
  readonly actorId: string | null;
  readonly action: string;
  readonly target: string | null;
  readonly detail: Record<string, unknown>;
}

export type Difficulty = "easy" | "medium" | "hard";

export interface BankEntry {
  readonly id: string;
  readonly question: Question;
  readonly topic: string;
  readonly difficulty: Difficulty;
  readonly tags: readonly string[];
  readonly updatedAt: string;
  readonly archived: boolean;
  readonly source: "manual" | "import" | "starter" | "library" | "ai";
  /** How many exams hold a copy of it, how many people were given it, and when last. */
  readonly uses: number;
  readonly seen: number;
  readonly lastUsedAt: string | null;
}

/** Questions the AI drafts for the bank (H6): what may be asked for, one request, and one draft. */
export type DraftKind = "mcq" | "numeric" | "code";

export interface DraftsRequest {
  readonly topic: string;
  readonly skills: readonly string[];
  readonly about: string;
  readonly kind: DraftKind;
  readonly difficulty: Difficulty;
  readonly count: number;
  readonly marks?: number;
}

export interface DraftAsk {
  readonly id: string;
  readonly asked: DraftsRequest & { readonly marks: number };
  readonly askedBy: string;
  readonly at: string;
  readonly status: "waiting" | "writing" | "done" | "failed";
  readonly reason: string | null;
  readonly written: number;
  readonly dropped: { readonly invalid: number; readonly alike: number; readonly reference: number };
}

export interface QuestionDraft {
  readonly id: string;
  readonly askId: string;
  readonly question: Question;
  readonly topic: string;
  readonly difficulty: Difficulty;
  readonly tags: readonly string[];
  readonly explanation: string;
  readonly reference: { readonly language: string; readonly source: string } | null;
  readonly status: "waiting" | "approved" | "discarded";
  readonly revision: number;
  readonly at: string;
  readonly editedAt: string | null;
}

/** The Parikshaa Library (G2). */
export type LibrarySection = "aptitude" | "cs" | "programming" | "dsa" | "sql" | "frontend";

export interface LibraryEntry {
  readonly id: string;
  readonly version: number;
  readonly section: LibrarySection;
  readonly topic: string;
  readonly difficulty: Difficulty;
  readonly tags: readonly string[];
  readonly question: Question;
  readonly explanation: string;
  readonly tier: "open" | "hire";
  readonly source: string;
  /** How many organisations took it: for Parikshaa's operators only, null for everyone else. */
  readonly exposure: number | null;
  readonly updatedAt: string;
  readonly retired: boolean;
  readonly adopted: { readonly bankQuestionId: string; readonly version: number } | null;
  readonly newerVersion: boolean;
}

export interface LibraryFacets {
  readonly total: number;
  readonly sections: readonly { readonly section: LibrarySection; readonly count: number; readonly topics: readonly { readonly topic: string; readonly count: number }[] }[];
}

/** Unset, or undefined, means no filter on it. */
export interface LibraryFilter {
  readonly section?: LibrarySection | undefined;
  readonly topic?: string | undefined;
  readonly difficulty?: Difficulty | undefined;
  readonly kind?: Question["kind"] | undefined;
  readonly q?: string | undefined;
  readonly notTaken?: boolean | undefined;
}

export interface LibraryTaken {
  readonly added: number;
  readonly already: number;
  readonly bankQuestionIds: readonly string[];
}

export interface BankDraft {
  readonly question: Omit<Question, "id">;
  readonly topic: string;
  readonly difficulty: Difficulty;
  readonly tags: readonly string[];
}

export interface BankFilter {
  readonly topic?: string;
  readonly difficulty?: Difficulty;
  readonly q?: string;
  readonly kind?: Question["kind"];
  readonly whose?: "yours" | "library";
}

export type Channel = "email" | "sms" | "whatsapp";

/** Lab mode: where an exam may be taken from, and whether it waits for the invigilator. */
export interface LabSettings {
  readonly networks: readonly string[];
  readonly startTogether: boolean;
  readonly startedAt: string | null;
  readonly yourAddress: string;
}

/** Candidates across tests, for a placement cell. */
export interface Progress {
  readonly exams: readonly { readonly id: string; readonly title: string; readonly date: string; readonly graded: number; readonly meanPercent: number | null; readonly qualified: number | null }[];
  readonly candidates: readonly {
    readonly ref: string;
    readonly name: string;
    readonly results: Readonly<Record<string, { readonly percent: number; readonly outcome: "qualified" | "failed" | null }>>;
    readonly average: number | null;
    readonly change: number | null;
  }[];
  readonly available: readonly { readonly id: string; readonly title: string }[];
}

/** A question worth a second look, and why. */
export interface QualityFlag {
  readonly examId: string;
  readonly examTitle: string;
  readonly questionId: string;
  readonly number: number;
  readonly stem: string;
  readonly kind: string;
  readonly appeared: number;
  readonly facility: number;
  readonly discrimination: number | null;
  readonly reason: "does_not_separate" | "too_hard" | "too_easy";
}

/** A written question, for marking by hand: what it looks for, and how many answers are read. */
export interface MarkingQuestion {
  readonly id: string;
  readonly number: number;
  readonly stem: string;
  readonly kind: string;
  readonly max: number;
  readonly rubric: readonly string[];
  readonly expectedPoints: readonly string[];
  readonly answers: number;
  readonly reviewed: number;
  /** A take-home: each answer is `{link, notes}`, scored 0 until marked. An older server leaves it out. */
  readonly takeHome?: boolean;
}

/** One answer to mark: whose is not said. */
export interface MarkingItem {
  readonly attemptId: string;
  readonly questionId: string;
  readonly answer: string;
  readonly language: string | null;
  readonly score: number;
  readonly max: number;
  readonly reviewed: boolean;
}

/** A student on the placement cell's file. */
export interface Student {
  readonly ref: string;
  readonly name: string;
  readonly email: string | null;
  readonly phone: string | null;
  readonly branch: string;
  readonly batch: number | null;
  readonly cgpa: number | null;
  readonly backlogs: number;
}

export interface StudentRow extends Student {
  readonly offers: number;
  readonly bestOfferLpa: number | null;
}

export interface StudentImport {
  readonly dryRun: boolean;
  readonly students: number;
  readonly added: number;
  readonly updated: number;
  readonly problems: readonly { readonly row: number; readonly message: string }[];
  readonly preview: readonly Student[];
}

export const DRIVE_STAGES = ["applied", "test", "interview", "offered", "joined", "rejected", "withdrawn"] as const;
export type DriveStage = (typeof DRIVE_STAGES)[number];

export interface Eligibility {
  readonly minCgpa?: number;
  readonly maxBacklogs?: number;
  readonly branches?: readonly string[];
  readonly batches?: readonly number[];
}

export interface DriveDraft {
  readonly company: string;
  readonly role: string;
  readonly ctcLpa: number | null;
  readonly location: string;
  readonly description: string;
  readonly eligibility: Eligibility;
  readonly applyBy: string | null;
  readonly examId: string | null;
  readonly status: "open" | "closed";
}

export interface Drive extends DriveDraft {
  readonly id: string;
  readonly createdAt: string;
  readonly applyCode?: string | null;
  readonly openToNew?: boolean;
  readonly stages: Readonly<Record<DriveStage, number>>;
}

export interface DriveApplication extends Student {
  readonly stage: DriveStage;
  readonly offerLpa: number | null;
  readonly updatedAt: string;
  readonly test: { readonly percent: number; readonly outcome: "qualified" | "failed" | null } | null;
  readonly college?: string | null;
  readonly offer?: SentOffer;
  /** The student's own page to follow this application. */
  readonly statusLink?: string;
}

export interface Arrangement {
  readonly candidateRef: string;
  readonly extraPercent: number;
  readonly scribe: boolean;
  readonly largeText: boolean;
  readonly note: string;
  readonly setBy: { readonly userId: string; readonly name: string };
  readonly setAt: string;
}

export interface Departments {
  readonly departments: readonly string[];
  readonly staff: readonly { readonly userId: string; readonly department: string }[];
  readonly exams: readonly { readonly examId: string; readonly department: string }[];
}

export interface StaffImport {
  readonly dryRun: boolean;
  readonly added: number;
  readonly skipped: number;
  readonly problems: readonly { readonly row: number; readonly message: string }[];
  readonly preview: readonly { readonly row: number; readonly email: string; readonly name: string; readonly role: string; readonly department: string | null }[];
}

export interface ExamReview {
  readonly examId: string;
  readonly status: "in_review" | "approved" | "returned" | "reopened";
  readonly submittedBy: string;
  readonly submittedById: string;
  readonly submittedAt: string;
  readonly note: string;
  readonly reviewer: string | null;
  readonly decidedAt: string | null;
  readonly comment: string;
}

export interface DriveFunnel {
  readonly applied: number;
  readonly test: number;
  readonly interview: number;
  readonly offered: number;
  readonly joined: number;
  readonly dropped: number;
}

export interface Readiness {
  readonly exams: readonly { readonly id: string; readonly title: string }[];
  readonly topics: readonly string[];
  readonly branches: readonly { readonly branch: string; readonly students: number; readonly cells: Readonly<Record<string, { readonly percent: number; readonly students: number }>> }[];
  readonly atRisk: readonly { readonly ref: string; readonly name: string; readonly branch: string; readonly percent: number; readonly weakest: string }[];
}

interface PlacementFigures {
  readonly students: number;
  readonly placed: number;
  readonly percent: number;
  readonly medianLpa: number | null;
  readonly highestLpa: number | null;
  readonly averageLpa: number | null;
}

export interface ProxyReport {
  readonly lab: boolean;
  readonly sharedOrigins: readonly { readonly candidates: readonly string[]; readonly attempts: number; readonly from: string; readonly to: string }[];
  readonly reusedPhotos: readonly { readonly candidates: readonly string[] }[];
  readonly checks: readonly { readonly attemptId: string; readonly ref: string; readonly flagged: boolean; readonly flags: readonly string[]; readonly summary: string; readonly checkedAt: string }[];
  readonly unchecked: number;
}

export type Recommendation = "strong_yes" | "yes" | "no" | "strong_no";

export interface InterviewScorecard {
  readonly criteria: readonly { readonly name: string; readonly score: number }[];
  readonly recommendation: Recommendation;
  readonly summary: string;
  /** Whether this is the person in the test's photos: asked in a final check. */
  readonly samePerson?: "yes" | "no" | "unsure" | undefined;
}

export interface Interview {
  readonly id: string;
  readonly title: string;
  readonly candidateRef: string;
  readonly candidateName: string;
  readonly candidateEmail: string | null;
  readonly interviewer: string;
  readonly scheduledAt: string;
  readonly minutes: number;
  readonly meetingUrl: string;
  readonly problem: string;
  readonly language: string;
  readonly code: string;
  readonly codeUpdatedAt: string | null;
  readonly notes: string;
  readonly scorecard: InterviewScorecard | null;
  readonly status: "scheduled" | "done" | "cancelled" | "no_show";
  readonly link: string;
  /** What each member scores, when the job says it; an older server leaves these three out. */
  readonly criteria?: readonly string[];
  readonly checkPerson?: boolean;
  /** The application it is for, whose candidate opens it signed in: there is no link to send. */
  readonly hireApplication?: string | null;
  /** The staff on its panel, and who has scored; an older server leaves it out. */
  readonly panel?: readonly { readonly userId: string; readonly name: string; readonly scored: boolean }[];
  /** Each panel member's own scorecard; the interview's scorecard is their average. */
  readonly scores?: readonly { readonly userId: string; readonly name: string; readonly scorecard: InterviewScorecard; readonly scoredAt: string }[];
}

export interface AiTurn {
  readonly seq: number;
  readonly speaker: "interviewer" | "candidate";
  readonly kind: "question" | "follow_up" | "answer" | "closing";
  readonly body: string;
  readonly code: string | null;
  readonly language: string | null;
  readonly at: string;
  /** What the candidate drew with it. */
  readonly drawing?: Drawing | null;
  readonly hash: string;
}

/** A first-round interview the AI holds by chat (plan row 86); a person reads it and decides. */
export interface AiInterview {
  readonly id: string;
  readonly title: string;
  readonly roleId: string | null;
  readonly job: string;
  readonly seniority: Seniority;
  readonly questions: number;
  readonly minutes: number;
  readonly candidateRef: string;
  readonly candidateName: string;
  readonly candidateEmail: string | null;
  /** The resume the recruiter pasted; the model reads it with who wrote it taken out. */
  readonly resume: string | null;
  readonly status: "invited" | "in_progress" | "done" | "cancelled";
  readonly startedAt: string | null;
  readonly endedAt: string | null;
  /** How it ended, once it has; not kept for older ones. */
  readonly endedBy?: "questions" | "time" | "candidate" | null;
  /** The model's reading: each criterion 1–5 with the candidate's words as evidence (0 when it gave none). */
  readonly assessment: { readonly criteria: readonly { readonly name: string; readonly score: number; readonly evidence: readonly string[] }[]; readonly summary: string; readonly concerns: readonly string[] } | null;
  readonly scorecard: InterviewScorecard | null;
  readonly decidedBy: string | null;
  readonly decidedAt: string | null;
  readonly createdBy: string;
  readonly createdAt: string;
  /** The application it is for, whose candidate opens it signed in: there is no link to send. */
  readonly hireApplication?: string | null;
  readonly link: string;
}

/** One problem of an applicant's interview, as its panel has it. */
export interface InterviewProblem {
  readonly n: number;
  readonly problem: string;
  readonly language: string;
  readonly code: string;
  readonly codeUpdatedAt: string | null;
  readonly tests: readonly { readonly input: string; readonly expected: string }[];
}

export interface AiInterviewDetail extends AiInterview {
  /** Of its questions, how many the candidate answered. */
  readonly answered?: number;
  readonly turns: readonly AiTurn[];
  readonly transcriptIntact: boolean;
}

export interface PlacementReport {
  readonly batches: readonly (PlacementFigures & { readonly batch: number | null; readonly branches: readonly (PlacementFigures & { readonly branch: string })[] })[];
}

export interface DriveDetail {
  readonly drive: Drive;
  readonly applications: readonly DriveApplication[];
  readonly eligibleNotAdded: number;
  /** The link students apply with; null when the drive has none. */
  readonly applyLink?: string | null;
  /** A company's drive across colleges: each partner college and its own link. */
  readonly colleges?: readonly DriveCollege[];
  readonly offers?: OfferFigures;
  readonly funnel?: DriveFunnel & { readonly colleges: readonly (DriveFunnel & { readonly college: string })[] };
}

export interface DriveCollege {
  readonly id: string;
  readonly name: string;
  readonly code: string;
  readonly applied: number;
  readonly link: string;
}

export interface OfferFigures {
  readonly sent: number;
  readonly accepted: number;
  readonly declined: number;
  readonly pending: number;
  readonly joined: number;
  readonly notJoined: number;
}

export interface SentOffer {
  readonly link: string;
  readonly sentAt: string;
  readonly response: "accepted" | "declined" | null;
  readonly respondedAt: string | null;
  readonly joiningDate: string | null;
  readonly note: string;
}

export type QuestionKindName = "mcq" | "numeric" | "short" | "code";
export type Seniority = "fresher" | "junior" | "mid" | "senior";

export interface JobRole {
  readonly id: string;
  readonly family: string;
  readonly title: string;
  readonly summary: string;
  readonly minutes: number;
  readonly cutoffPercent: number;
  readonly sections: readonly { readonly id: string; readonly title: string; readonly keywords: readonly string[]; readonly kinds: readonly QuestionKindName[]; readonly count: number }[];
}

export interface JobDraft {
  readonly title: string;
  readonly roleId: string;
  readonly seniority: Seniority;
  readonly source: "model" | "role";
  readonly skills: readonly string[];
  readonly sections: readonly {
    readonly id: string;
    readonly title: string;
    readonly keywords: readonly string[];
    readonly kinds: readonly QuestionKindName[];
    readonly wanted: number;
    readonly pick: number;
    readonly pool: readonly { readonly id: string; readonly stem: string; readonly kind: string; readonly topic: string; readonly difficulty: string; readonly maxScore: number }[];
    /** What would fill it, when the bank has too few: Library questions to take, then new ones to draft. */
    readonly short: { readonly missing: number; readonly library: readonly string[]; readonly marks: number | null } | null;
  }[];
  readonly durationMinutes: number;
  readonly cutoffPercent: number;
  readonly restAfter: number | null;
  readonly notes: readonly string[];
}

/** A candidate's seat for an exam held in rooms, and whether they are in the room. */
export interface SeatRow {
  readonly ref: string;
  readonly name: string;
  readonly centre: string;
  readonly room: string;
  readonly seat: string;
  readonly present: boolean;
  readonly attemptState: string;
}

export interface Marked {
  readonly ref: string;
  readonly name: string;
  readonly room: string;
  readonly seat: string;
  readonly already: { readonly by: string; readonly at: string } | null;
}

export interface ShortlistRow {
  readonly id: string;
  readonly title: string;
  readonly candidates: number;
  readonly createdBy: string;
  readonly createdAt: string;
  readonly expiresAt: string;
  readonly revoked: boolean;
  readonly decided: { readonly shortlist: number; readonly hold: number; readonly reject: number };
  readonly link: string;
  readonly decisions?: readonly { readonly ref: string; readonly decision: "shortlist" | "hold" | "reject"; readonly comment: string; readonly by: string; readonly at: string }[];
}

/** A candidate's request to recheck one question, with what it is about. */
export interface RecheckRow {
  readonly id: string;
  readonly attemptId: string;
  readonly questionId: string;
  readonly reason: string;
  readonly status: "open" | "changed" | "unchanged";
  readonly scoreBefore: number | null;
  readonly scoreAfter: number | null;
  readonly reply: string | null;
  readonly decidedBy: string | null;
  readonly decidedAt: string | null;
  readonly createdAt: string;
  readonly candidate: { readonly ref: string; readonly name: string };
  readonly question: { readonly number: number; readonly stem: string; readonly kind: string; readonly max: number };
  readonly answer: string | null;
  readonly score: number;
}

/** What sending results did, or would do. */
export interface ReleaseCounts {
  readonly sent: number;
  readonly alreadySent: number;
  readonly notGraded: number;
  readonly unreachable: number;
  readonly channels: readonly ("email" | "whatsapp")[];
}

/** How the test went, in candidates' words: asked after submitting, answered or not, read without names. */
export interface ExamFeedback {
  readonly responses: number;
  readonly submitted: number;
  readonly average: number | null;
  /** How many gave each rating, 1 to 5. */
  readonly counts: readonly number[];
  readonly comments: readonly { readonly rating: number; readonly comment: string; readonly at: string }[];
}

export interface ExamWindow {
  readonly opensAt: string;
  readonly closesAt: string;
  readonly hardClose: boolean;
}

export interface Delivery {
  readonly status: string;
  readonly purpose: string;
  readonly at: string;
  readonly error: string | null;
}

export interface InvitationRow {
  readonly id: string;
  readonly candidateRef: string;
  readonly name: string;
  readonly email: string | null;
  readonly phone: string | null;
  readonly opensAt: string;
  readonly closesAt: string;
  readonly attemptId: string | null;
  readonly attemptState: "not_started" | "in_progress" | "submitted" | "graded" | "void";
  readonly revoked: boolean;
  readonly delivery: { readonly email: Delivery | null; readonly sms: Delivery | null; readonly whatsapp: Delivery | null };
}

/** The console's home page. */
export interface Dashboard {
  readonly sittings: readonly {
    readonly examId: string;
    readonly title: string;
    readonly opensAt: string;
    readonly closesAt: string;
    readonly invited: number;
    readonly started: number;
  }[];
  /** Null for an account that may not read the audit log. */
  readonly activity:
    | readonly {
        readonly at: string;
        readonly actor: string;
        readonly action: string;
        readonly target: string | null;
        /** The exam it concerns, if any; an older server leaves it out. */
        readonly exam?: { readonly id: string; readonly title: string } | null;
      }[]
    | null;
  readonly setup: {
    readonly exams: number;
    readonly bankQuestions: number;
    readonly scheduled: number;
    readonly invited: number;
    readonly staff: number;
    readonly privacyNotice: boolean;
    /** The sample exam, while it is loaded and not put away. Absent from an older server. */
    readonly sampleExamId?: string | null;
    /** Attempt credits left, for a prepaid organisation; null for one not billed that way. */
    readonly prepaidCredits?: number | null;
    /** A college examining its students, or a company hiring. Absent from an older server: an institution. */
    readonly kind?: "institution" | "company";
    /** Starter questions taken into the bank; not counted in `bankQuestions`. */
    readonly starterQuestions?: number;
    /** Attempts submitted or graded. */
    readonly finished?: number;
    /** Shortlist links made for hiring managers. */
    readonly shortlists?: number;
  };
}

export interface CandidateHit {
  readonly invitationId: string;
  readonly examId: string;
  readonly examTitle: string;
  readonly candidateRef: string;
  readonly name: string;
  readonly email: string | null;
  readonly attemptId: string | null;
  readonly attemptState: InvitationRow["attemptState"];
}

export interface RowProblem {
  readonly row: number;
  readonly message: string;
}

export type ImportResult =
  | {
      readonly dryRun: true;
      readonly candidates: number;
      readonly problems: readonly RowProblem[];
      readonly warnings: readonly RowProblem[];
      readonly preview: readonly { candidateRef: string; name: string; email: string | null; phone: string | null }[];
    }
  | { readonly dryRun: false; readonly invited: number; readonly warnings: readonly RowProblem[] };

export type Verdict = "consistent" | "shallow" | "inconsistent" | "inconclusive";

export interface ResultRow {
  readonly attemptId: string;
  readonly candidateId: string;
  readonly ref: string;
  readonly name: string;
  readonly email: string | null;
  readonly state: "in_progress" | "submitted" | "graded" | "void";
  readonly total: number | null;
  readonly maxTotal: number;
  readonly percent: number | null;
  readonly startedAt: number;
  readonly submittedAt: number | null;
  readonly durationMs: number | null;
  readonly scores: Readonly<Record<string, { readonly score: number; readonly max: number }>>;
  readonly probes: { readonly asked: number; readonly replied: number; readonly verdicts: Partial<Record<Verdict, number>> };
  readonly voidReason: string | null;
  /** Marks by part of a sectioned paper; "" is the fixed questions. Newer servers only. */
  readonly sections?: readonly SectionScore[];
  /** Against the exam's cut-off, once graded; null without one. */
  readonly outcome?: Outcome | null;
}

export type Outcome = "qualified" | "failed";

export interface SectionScore {
  readonly id: string;
  readonly title: string;
  readonly score: number | null;
  readonly max: number;
  readonly percent: number | null;
}

export interface QuestionStats {
  readonly questionId: string;
  readonly stem: string;
  readonly kind: string;
  readonly maxScore: number;
  readonly appeared: number;
  readonly facility: number | null;
  readonly discrimination: number | null;
}

/** The exam a results page is about, with its qualifying mark; an older server leaves the mark out. */
export interface ExamHead {
  readonly id: string;
  readonly title: string;
  readonly cutoff?: { readonly percent: number; readonly sections?: Readonly<Record<string, number>> } | null;
}

export interface Results {
  readonly exam: ExamHead;
  readonly rows: readonly ResultRow[];
  readonly analytics: {
    readonly candidates: number;
    readonly graded: number;
    readonly setAside: number;
    readonly meanPercent: number | null;
    readonly medianPercent: number | null;
    /** Graded candidates either side of the cut-off; null without one. */
    readonly qualified?: number | null;
    readonly failed?: number | null;
    readonly distribution: readonly number[];
    readonly questions: readonly QuestionStats[];
    readonly time: { readonly medianMinutes: number | null; readonly p90Minutes: number | null };
    readonly integrity: {
      readonly candidatesProbed: number;
      readonly asked: number;
      readonly replied: number;
      readonly read: number;
      readonly verdicts: Readonly<Record<Verdict, number>>;
    };
  };
}

export interface CandidateReport {
  readonly exam: ExamHead;
  readonly candidate: { readonly ref: string; readonly name: string; readonly email: string | null };
  readonly result: Omit<ResultRow, "ref" | "name" | "email">;
  readonly questions: readonly {
    readonly id: string;
    readonly stem: string;
    readonly kind: string;
    readonly maxScore: number;
    readonly score: number | null;
    readonly answer: string | null;
    readonly language: string | null;
    readonly tests: { readonly passed: number; readonly total: number } | null;
    /** When an answer was first and last saved, after the start, and how often. */
    readonly firstSavedMs?: number | null;
    readonly lastSavedMs?: number | null;
    readonly saves?: number;
  }[];
  readonly vivas: readonly {
    readonly questionId: string;
    readonly prompt: string;
    readonly reply: string | null;
    readonly latencyMs: number | null;
    readonly verdict: Verdict | null;
    readonly confidence: number | null;
    readonly reasoning: string | null;
  }[];
  /** Questions where the AI assistant was asked, with how many prompts. Absent from an older server. */
  readonly aiUse?: readonly { readonly questionId: string; readonly prompts: number }[];
  readonly voidReason: string | null;
  readonly voidedBy: string | null;
  /** Among the exam's graded candidates. */
  readonly standing?: { readonly percentile: number | null; readonly rank: number | null; readonly graded: number; readonly meanPercent: number | null };
  readonly ledger: { readonly head: string; readonly length: number };
  /** For a proctored exam: observations, never findings. */
  readonly proctoring?: {
    readonly identity: IdentityState;
    readonly identityReason: string | null;
    readonly identityDecidedBy: string | null;
    readonly snapshots: number;
    readonly events: Readonly<Record<string, number>>;
  } | null;
}

export interface Webhook {
  readonly id: string;
  readonly url: string;
  readonly events: readonly string[];
  readonly version: number;
  readonly description: string;
  readonly createdAt: string;
  readonly disabled: boolean;
}

export interface WebhookDelivery {
  readonly id: string;
  readonly event: string;
  readonly attemptId: string | null;
  readonly status: string;
  readonly attempts: number;
  readonly error: string | null;
  readonly createdAt: string;
  readonly sentAt: string | null;
}

export const WEBHOOK_EVENTS = ["attempt.started", "attempt.submitted", "attempt.graded", "attempt.voided"] as const;

export interface LiveRow {
  readonly invitationId: string | null;
  readonly attemptId: string | null;
  readonly ref: string;
  readonly name: string;
  readonly state: "not_started" | "in_progress" | "submitted" | "graded" | "void";
  readonly answered: number;
  readonly questions: number;
  readonly startedAt: number | null;
  readonly lastSeenAt: number | null;
  readonly lastActivityAt: number | null;
  readonly expiresAt: number | null;
  readonly extraMinutes: number;
  readonly reopened: number;
  readonly awaitingReply: boolean;
  /** For a proctored exam (ROADMAP §14). */
  readonly proctoring: LiveProctoring | null;
  readonly flags: { readonly away: boolean; readonly idle: boolean; readonly overdue: boolean; readonly cameraOff: boolean };
}

export type IdentityState = "not_taken" | "pending" | "verified" | "rejected";

export interface LiveProctoring {
  readonly identity: IdentityState;
  readonly snapshots: number;
  readonly lastSnapshotAt: number | null;
  readonly events: Readonly<Record<string, number>>;
}

export interface ProctoringMedia {
  readonly id: string;
  readonly kind: "selfie" | "id" | "snapshot";
  readonly takenAt: string;
  readonly sha256: string;
}

/** What an author's reference program did on each test of a question being written (G4). */
export type ReferenceRun =
  | { readonly compiled: false; readonly compileOutput: string }
  | {
      readonly compiled: true;
      readonly tests: readonly { readonly id: string; readonly status: string; readonly output: string; readonly stderr: string; readonly timeMs: number; readonly memoryKb: number | null }[];
    };

/** Runs a reference program on a draft code question's tests. */
export type ReferenceChecker = (question: Question, language: string, source: string) => Promise<ReferenceRun>;

/** How one code answer was written (G4), to play back. */
export interface CodePlayback {
  readonly questionId: string;
  readonly ops: readonly TimelineOp[];
  readonly pastes: readonly { readonly t: number; readonly chars: number }[];
  readonly largePastes: number;
}

export interface ProctoringView {
  readonly policy: {
    readonly identity: boolean;
    readonly snapshotEverySeconds: number | null;
    readonly browserEvents: boolean;
    readonly screenShare?: boolean;
    readonly audio?: boolean;
  } | null;
  readonly identity: {
    readonly selfie: ProctoringMedia | null;
    readonly id: ProctoringMedia | null;
    readonly capturedAt: number | null;
    readonly review: { readonly outcome: "verified" | "rejected"; readonly reason: string; readonly decidedBy: string; readonly at: number } | null;
    readonly matchesLedger: boolean;
  };
  readonly snapshots: readonly ProctoringMedia[];
  readonly events: readonly { readonly kind: string; readonly at: string }[];
}

export interface Announcement {
  readonly id: string;
  readonly message: string;
  readonly authorName: string;
  readonly at: string;
}

export interface LiveView {
  readonly exam: { readonly id: string; readonly title: string };
  readonly at: number;
  readonly counts: Readonly<
    Record<"invited" | "notStarted" | "inProgress" | "away" | "idle" | "cameraOff" | "identityPending" | "submitted" | "graded" | "void", number>
  >;
  readonly rows: readonly LiveRow[];
  readonly announcements: readonly Announcement[];
}

export interface SimilarSide {
  readonly attemptId: string;
  readonly ref: string;
  readonly name: string;
  readonly language: string;
  readonly source: string;
}

export interface Similarity {
  readonly exam: { readonly id: string; readonly title: string };
  readonly questions: readonly {
    readonly id: string;
    readonly stem: string;
    readonly answered: number;
    readonly pairs: readonly { readonly a: SimilarSide; readonly b: SimilarSide; readonly similarity: number; readonly shared: number }[];
  }[];
}

export interface DocxImport {
  readonly imported: number;
  readonly preview: readonly {
    readonly question: number;
    readonly kind: string;
    readonly stem: string;
    readonly marks: number;
    readonly pictures: number;
    readonly passage: string | null;
    readonly note: string | null;
  }[];
}

/** A file's bytes as base64, for a JSON body. */
export function base64Of(file: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result).replace(/^data:[^,]*,/, ""));
    reader.onerror = () => reject(reader.error ?? new Error("The file could not be read"));
    reader.readAsDataURL(file);
  });
}

/** Whether an exam opens only in Safe Exam Browser, and why it cannot be turned on as the exam is. */
export interface SafeBrowserSetting {
  readonly required: boolean;
  readonly problem: string | null;
}

export class ConsoleError extends Error {
  constructor(
    readonly status: number,
    readonly code: string,
    readonly problems: readonly ExamProblem[] = [],
    readonly detail?: string,
    readonly rows: readonly { readonly row: number; readonly message: string }[] = [],
  ) {
    super(detail ?? `${code} (${status})`);
    this.name = "ConsoleError";
  }
}

export class ConsoleClient {
  readonly #token: string;
  readonly #baseUrl: string;

  constructor(token: string, baseUrl = "/api") {
    this.#token = token;
    this.#baseUrl = baseUrl.replace(/\/$/, "");
  }

  /**
   * Exchange an email and password for a session.
   *
   * Every failure reads the same from the server, so there is nothing more
   * specific to say than that the pair was not accepted.
   */
  static async signIn(
    email: string,
    password: string,
    code?: string,
    baseUrl = "/api",
  ): Promise<{ readonly token: string; readonly user: StaffUser }> {
    const response = await fetch(`${baseUrl.replace(/\/$/, "")}/auth/login`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ email, password, ...(code === undefined || code === "" ? {} : { code }) }),
    });
    const body = (await response.json().catch(() => ({}))) as { error?: string; token?: string; user?: StaffUser };
    if (!response.ok || body.token === undefined || body.user === undefined) {
      throw new ConsoleError(response.status, body.error ?? "sign_in_failed");
    }
    return { token: body.token, user: body.user };
  }

  /** Ask for a reset link. The server answers the same whether or not the address has an account. */
  /** Open the link that confirms an owner's address. */
  static async verifyEmail(token: string, baseUrl = "/api"): Promise<void> {
    const response = await fetch(`${baseUrl.replace(/\/$/, "")}/auth/verify-email`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ token }),
    });
    if (!response.ok) {
      const body = (await response.json().catch(() => ({}))) as { error?: string; message?: string };
      throw new ConsoleError(response.status, body.error ?? "request_failed", [], body.message);
    }
  }

  static async requestReset(email: string, baseUrl = "/api"): Promise<void> {
    const response = await fetch(`${baseUrl.replace(/\/$/, "")}/auth/password-reset`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ email }),
    });
    if (!response.ok) {
      const body = (await response.json().catch(() => ({}))) as { error?: string };
      throw new ConsoleError(response.status, body.error ?? "request_failed");
    }
  }

  static async completeReset(token: string, password: string, baseUrl = "/api"): Promise<void> {
    const response = await fetch(`${baseUrl.replace(/\/$/, "")}/auth/password-reset/confirm`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ token, password }),
    });
    if (!response.ok) {
      const body = (await response.json().catch(() => ({}))) as { error?: string; message?: string };
      throw new ConsoleError(response.status, body.error ?? "request_failed", [], body.message);
    }
  }

  /** Whether institutions may make their own accounts on this server. */
  static async signupStatus(baseUrl = "/api"): Promise<{ readonly open: boolean; readonly trialCredits: number }> {
    const response = await fetch(`${baseUrl.replace(/\/$/, "")}/auth/signup`);
    if (!response.ok) return { open: false, trialCredits: 0 };
    return (await response.json()) as { open: boolean; trialCredits: number };
  }

  /** Make an institution's account: its organisation and first owner, signed in. */
  static async signUp(
    details: { readonly organisation: string; readonly name: string; readonly email: string; readonly password: string; readonly kind?: "institution" | "company" },
    baseUrl = "/api",
  ): Promise<{ readonly token: string; readonly user: StaffUser }> {
    const response = await fetch(`${baseUrl.replace(/\/$/, "")}/auth/signup`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(details),
    });
    const body = (await response.json().catch(() => ({}))) as { error?: string; message?: string; token?: string; user?: StaffUser };
    if (!response.ok || body.token === undefined || body.user === undefined) {
      throw new ConsoleError(response.status, body.error ?? "sign_up_failed", [], body.message);
    }
    return { token: body.token, user: body.user };
  }

  /** Where the browser goes to sign in through the organisation's own provider. */
  static ssoStartUrl(orgId: string, email: string, baseUrl = "/api"): string {
    const query = email.trim() === "" ? "" : `?email=${encodeURIComponent(email.trim())}`;
    return `${baseUrl.replace(/\/$/, "")}/auth/sso/${encodeURIComponent(orgId.trim())}/start${query}`;
  }

  async #request<T>(path: string, init: RequestInit = {}, emptyOk = false): Promise<T> {
    const response = await fetch(`${this.#baseUrl}${path}`, {
      ...init,
      headers: {
        authorization: `Bearer ${this.#token}`,
        ...(init.body === undefined ? {} : { "content-type": "application/json" }),
      },
    });
    if (!response.ok) {
      const body = (await response.json().catch(() => ({}))) as {
        error?: string;
        message?: string;
        problems?: (string | ExamProblem | { row: number; message: string } | { question: number; written: number | null; message: string })[];
        /** A contest not ready to schedule: what is missing, item by item (CONTEST.md §5.2 #10). */
        missing?: { item: string; ok: boolean; message: string }[];
      };
      const problems = (body.problems ?? []).filter((p) => typeof p !== "string");
      throw new ConsoleError(
        response.status,
        body.error ?? "request_failed",
        [
          // Hire says each problem as a line of its own.
          ...(body.problems ?? []).filter((p) => typeof p === "string").map((message) => ({ path: "", message })),
          ...problems.filter((p): p is ExamProblem => "path" in p),
          // A Word import's problems, by which question from the top and the number written on it.
          ...problems
            .filter((p): p is { question: number; written: number | null; message: string } => "question" in p)
            .map((p) => ({
              path: p.question === 0 ? "the file" : `question ${p.question}${p.written === null || p.written === p.question ? "" : ` (numbered ${p.written})`}`,
              message: p.message,
            })),
          ...(body.missing ?? []).filter((m) => !m.ok).map((m) => ({ path: m.item, message: m.message })),
        ],
        body.message,
        problems.filter((p): p is { row: number; message: string } => "row" in p),
      );
    }
    // A route that answers 204 has no body to read.
    if (emptyOk && response.status === 204) return undefined as T;
    return (await response.json()) as T;
  }

  /**
   * A request by its path, for a section's own client (contest-api.ts): the session, JSON and refusals as every call
   * here; a 204 answers undefined.
   */
  request<T>(path: string, init: RequestInit = {}): Promise<T> {
    return this.#request<T>(path, init, true);
  }

  /** A file to save, by its path: a refusal throws as every call here does, with the server's code and message. */
  async download(path: string): Promise<Blob> {
    const response = await fetch(`${this.#baseUrl}${path}`, { headers: { authorization: `Bearer ${this.#token}` } });
    if (!response.ok) {
      const body = (await response.json().catch(() => ({}))) as { error?: string; message?: string };
      throw new ConsoleError(response.status, body.error ?? "request_failed", [], body.message);
    }
    return response.blob();
  }

  // --- the session ------------------------------------------------------------

  me(): Promise<WhoAmI> {
    return this.#request<WhoAmI>("/auth/me");
  }

  async signOut(): Promise<void> {
    await this.#request("/auth/logout", { method: "POST" });
  }

  twoFactor(): Promise<TwoFactorStatus> {
    return this.#request<TwoFactorStatus>("/auth/2fa");
  }

  beginTwoFactor(): Promise<{ readonly secret: string; readonly uri: string }> {
    return this.#request("/auth/2fa/setup", { method: "POST" });
  }

  /** With the password, this session counts as signed in with both factors at once, so publishing opens without signing in again (D32). */
  async enableTwoFactor(code: string, password: string): Promise<readonly string[]> {
    return (await this.#request<{ recoveryCodes: string[] }>("/auth/2fa/enable", { method: "POST", body: JSON.stringify({ code, password }) })).recoveryCodes;
  }

  async disableTwoFactor(password: string, code: string): Promise<void> {
    await this.#request("/auth/2fa/disable", { method: "POST", body: JSON.stringify({ password, code }) });
  }

  async requireOwner2fa(required: boolean): Promise<void> {
    await this.#request("/org/security", { method: "PUT", body: JSON.stringify({ requireOwner2fa: required }) });
  }

  sso(): Promise<SsoSettings> {
    return this.#request<SsoSettings>("/org/sso");
  }

  saveSso(settings: {
    readonly issuer: string;
    readonly clientId: string;
    readonly clientSecret?: string;
    readonly emailDomains: readonly string[];
    readonly enforced: boolean;
    readonly enabled: boolean;
  }): Promise<SsoSettings> {
    return this.#request<SsoSettings>("/org/sso", { method: "PUT", body: JSON.stringify(settings) });
  }

  async changePassword(current: string, next: string): Promise<void> {
    await this.#request("/auth/password", { method: "POST", body: JSON.stringify({ current, next }) });
  }

  // --- administration ---------------------------------------------------------

  async listStaff(): Promise<readonly StaffUser[]> {
    return (await this.#request<{ users: StaffUser[] }>("/staff")).users;
  }

  addStaff(member: { email: string; name: string; role: StaffRole; password: string }): Promise<StaffUser> {
    return this.#request<StaffUser>("/staff", { method: "POST", body: JSON.stringify(member) });
  }

  async setRole(userId: string, role: StaffRole): Promise<void> {
    await this.#request(`/staff/${encodeURIComponent(userId)}`, { method: "PATCH", body: JSON.stringify({ role }) });
  }

  async disableStaff(userId: string): Promise<void> {
    await this.#request(`/staff/${encodeURIComponent(userId)}/disable`, { method: "POST" });
  }

  async listApiKeys(): Promise<readonly ApiKey[]> {
    return (await this.#request<{ keys: ApiKey[] }>("/api-keys")).keys;
  }

  issueApiKey(name: string, role: ApiKeyRole): Promise<{ readonly id: string; readonly secret: string }> {
    return this.#request("/api-keys", { method: "POST", body: JSON.stringify({ name, role }) });
  }

  async revokeApiKey(id: string): Promise<void> {
    await this.#request(`/api-keys/${encodeURIComponent(id)}`, { method: "DELETE" });
  }

  usage(): Promise<Usage> {
    return this.#request<Usage>("/usage");
  }

  async setSpendCap(monthlyCapMicroUsd: number | null): Promise<void> {
    await this.#request("/org/spend-cap", { method: "PUT", body: JSON.stringify({ monthlyCapMicroUsd }) });
  }

  async audit(): Promise<readonly AuditEntry[]> {
    return (await this.#request<{ entries: AuditEntry[] }>("/audit")).entries;
  }

  // --- the question bank -------------------------------------------------------

  listBank(filter: BankFilter = {}, page?: { readonly limit: number; readonly offset: number }): Promise<{ questions: readonly BankEntry[]; total: number; topics: readonly string[] }> {
    const query = new URLSearchParams(
      Object.entries({ ...filter, ...(page === undefined ? {} : { limit: String(page.limit), offset: String(page.offset) }) }).filter((entry): entry is [string, string] => entry[1] !== undefined && entry[1] !== ""),
    ).toString();
    return this.#request(`/bank${query === "" ? "" : `?${query}`}`);
  }

  // --- questions the AI drafts (H6) --------------------------------------------------------

  questionDrafts(): Promise<{ readonly drafts: readonly QuestionDraft[]; readonly asks: readonly DraftAsk[] }> {
    return this.#request("/bank/drafts");
  }

  askForDrafts(request: DraftsRequest): Promise<DraftAsk> {
    return this.#request("/bank/drafts", { method: "POST", body: JSON.stringify(request) });
  }

  editDraft(id: string, change: BankDraft & { readonly revision: number; readonly explanation: string; readonly reference: QuestionDraft["reference"] }): Promise<QuestionDraft> {
    return this.#request(`/bank/drafts/${encodeURIComponent(id)}`, { method: "PUT", body: JSON.stringify(change) });
  }

  approveDraft(id: string, revision: number): Promise<BankEntry> {
    return this.#request(`/bank/drafts/${encodeURIComponent(id)}/approve`, { method: "POST", body: JSON.stringify({ revision }) });
  }

  async discardDraft(id: string): Promise<void> {
    await this.#request(`/bank/drafts/${encodeURIComponent(id)}/discard`, { method: "POST" });
  }

  // --- the Parikshaa Library (G2) ---------------------------------------------------------

  library(filter: LibraryFilter = {}, offset = 0): Promise<{ readonly items: readonly LibraryEntry[]; readonly total: number; readonly facets: LibraryFacets }> {
    const params = new URLSearchParams({ offset: String(offset) });
    for (const [key, value] of Object.entries(filter)) {
      if (value === true) params.set(key, "true");
      else if (typeof value === "string" && value !== "") params.set(key, value);
    }
    const query = params.toString();
    return this.#request(`/library?${query}`);
  }

  takeFromLibrary(ids: readonly string[]): Promise<LibraryTaken> {
    return this.#request("/library/take", { method: "POST", body: JSON.stringify({ ids }) });
  }

  pickFromLibrary(filter: Omit<LibraryFilter, "notTaken">, count: number): Promise<LibraryTaken> {
    return this.#request("/library/pick", { method: "POST", body: JSON.stringify({ ...filter, count }) });
  }

  refreshFromLibrary(id: string): Promise<{ readonly bankQuestionId: string; readonly version: number }> {
    return this.#request(`/library/${encodeURIComponent(id)}/refresh`, { method: "POST" });
  }

  seedLibrary(): Promise<{ readonly added: number; readonly updated: number; readonly unchanged: number }> {
    return this.#request("/operator/library/seed", { method: "POST" });
  }

  fileQuestion(draft: BankDraft): Promise<BankEntry> {
    return this.#request("/bank", { method: "POST", body: JSON.stringify(draft) });
  }

  editQuestion(id: string, draft: BankDraft): Promise<BankEntry> {
    return this.#request(`/bank/${encodeURIComponent(id)}`, { method: "PUT", body: JSON.stringify(draft) });
  }

  async archiveQuestion(id: string): Promise<void> {
    await this.#request(`/bank/${encodeURIComponent(id)}`, { method: "DELETE" });
  }

  /**
   * Import a CSV file. A rejected file throws a {@link ConsoleError} whose
   * problems name the rows, as `row 7`.
   */
  async importBank(csv: string): Promise<number> {
    try {
      return (await this.#request<{ imported: number }>("/bank/import", { method: "POST", body: JSON.stringify({ csv }) }))
        .imported;
    } catch (error) {
      if (error instanceof ConsoleError && error.rows.length > 0) {
        throw new ConsoleError(
          error.status,
          error.code,
          error.rows.map((r) => ({ path: `row ${r.row}`, message: r.message })),
        );
      }
      throw error;
    }
  }

  /**
   * Read a Word (.docx) question paper. With `dryRun` nothing is added and
   * the preview shows what would be; a rejected file throws a
   * {@link ConsoleError} whose problems name the questions.
   */
  importDocx(file: string, dryRun: boolean): Promise<DocxImport> {
    return this.#request<DocxImport>("/bank/import/docx", { method: "POST", body: JSON.stringify({ file, dryRun }) });
  }

  /** Upload a picture for a question or passage; returns its SHA-256, which the question names. */
  async uploadImage(file: Blob): Promise<string> {
    const image = await base64Of(file);
    try {
      return (await this.#request<{ media: string }>("/media", { method: "POST", body: JSON.stringify({ image }) })).media;
    } catch (error) {
      if (error instanceof ConsoleError && error.code === "not_an_image") throw new Error("Only PNG, JPEG, GIF or WebP pictures, up to 2 MB.");
      throw error;
    }
  }

  /** Code answers alike enough to be worth a look (ROADMAP §4). */
  similarity(examId: string): Promise<Similarity> {
    return this.#request<Similarity>(`/exams/${encodeURIComponent(examId)}/similarity`);
  }

  async cloneExam(examId: string, id: string, title?: string): Promise<void> {
    await this.#request(`/exams/${encodeURIComponent(examId)}/clone`, {
      method: "POST",
      body: JSON.stringify(title === undefined ? { id } : { id, title }),
    });
  }

  /** Put an exam away, or bring it back: only whether it is listed among current exams changes. */
  async archiveExam(examId: string, archived: boolean): Promise<void> {
    await this.#request(`/exams/${encodeURIComponent(examId)}/archived`, { method: "PUT", body: JSON.stringify({ archived }) });
  }

  // --- practice sites (ROADMAP §15) --------------------------------------------

  async practiceSite(): Promise<PracticeSiteSettings | null> {
    return (await this.#request<{ site: PracticeSiteSettings | null }>("/practice-admin/site")).site;
  }

  savePracticeSite(site: PracticeSiteSettings): Promise<PracticeSiteSettings> {
    return this.#request("/practice-admin/site", { method: "PUT", body: JSON.stringify(site) });
  }

  /** Learn's settings (migration 0097): screens on, off or Soon, order, sign-in, and the streak and coin rules. */
  learnSettings(): Promise<LearnSettingsView> {
    return this.#request("/practice-admin/learn-config");
  }

  /** An owner's: the whole setting, with the version it was read at (409 `stale` when someone saved since). */
  saveLearnSettings(config: LearnConfig, version: number): Promise<LearnSettingsView> {
    return this.#request("/practice-admin/learn-config", { method: "PUT", body: JSON.stringify({ config, version }) });
  }

  /** Learn's announcements (migration 0098), newest saved first. */
  async learnAnnouncements(): Promise<readonly LearnAnnouncement[]> {
    return (await this.#request<{ announcements: LearnAnnouncement[] }>("/practice-admin/announcements")).announcements;
  }

  createLearnAnnouncement(announcement: AnnouncementDraft): Promise<LearnAnnouncement> {
    return this.#request("/practice-admin/announcements", { method: "POST", body: JSON.stringify({ announcement }) });
  }

  /** The whole announcement, with the version it was read at (409 `stale` when someone saved since). */
  saveLearnAnnouncement(id: string, announcement: AnnouncementDraft, version: number): Promise<LearnAnnouncement> {
    return this.#request(`/practice-admin/announcements/${encodeURIComponent(id)}`, { method: "PUT", body: JSON.stringify({ announcement, version }) });
  }

  async deleteLearnAnnouncement(id: string): Promise<void> {
    await this.#request(`/practice-admin/announcements/${encodeURIComponent(id)}`, { method: "DELETE" }, true);
  }

  async practiceProblems(): Promise<readonly PracticeProblem[]> {
    return (await this.#request<{ problems: PracticeProblem[] }>("/practice-admin/problems")).problems;
  }

  publishProblem(input: { bankQuestionId: string; editorial?: string; difficulty?: Difficulty; title?: string }): Promise<PracticeProblem> {
    return this.#request("/practice-admin/problems", { method: "POST", body: JSON.stringify(input) });
  }

  updateProblem(id: string, patch: PracticeProblemPatch): Promise<PracticeProblem> {
    return this.#request(`/practice-admin/problems/${encodeURIComponent(id)}`, { method: "PATCH", body: JSON.stringify(patch) });
  }

  async practiceContests(): Promise<readonly PracticeContest[]> {
    return (await this.#request<{ contests: PracticeContest[] }>("/practice-admin/contests")).contests;
  }

  saveContest(id: string | null, draft: PracticeContestDraft): Promise<PracticeContest> {
    return id === null
      ? this.#request("/practice-admin/contests", { method: "POST", body: JSON.stringify(draft) })
      : this.#request(`/practice-admin/contests/${encodeURIComponent(id)}`, { method: "PUT", body: JSON.stringify(draft) });
  }

  practiceSignIn(): Promise<PracticeSignIn> {
    return this.#request<PracticeSignIn>("/practice-admin/sign-in");
  }

  savePracticeSignIn(settings: {
    readonly requireVerified: boolean;
    readonly adultsOnly: boolean;
    readonly google: { readonly enabled: boolean; readonly clientId: string | null; readonly clientSecret?: string };
  }): Promise<PracticeSignIn> {
    return this.#request<PracticeSignIn>("/practice-admin/sign-in", { method: "PUT", body: JSON.stringify(settings) });
  }

  practiceSimilarity(problemId: string): Promise<PracticeSimilarity> {
    return this.#request<PracticeSimilarity>(`/practice-admin/problems/${encodeURIComponent(problemId)}/similarity`);
  }

  // --- prep (ROADMAP §16) -----------------------------------------------------------

  async prepTracks(): Promise<readonly PrepTrack[]> {
    return (await this.#request<{ tracks: PrepTrack[] }>("/practice-admin/tracks")).tracks;
  }

  saveTrack(id: string | null, draft: PrepTrackDraft): Promise<PrepTrack> {
    return id === null
      ? this.#request("/practice-admin/tracks", { method: "POST", body: JSON.stringify(draft) })
      : this.#request(`/practice-admin/tracks/${encodeURIComponent(id)}`, { method: "PUT", body: JSON.stringify(draft) });
  }

  async prepLessons(): Promise<readonly PrepLesson[]> {
    return (await this.#request<{ lessons: PrepLesson[] }>("/practice-admin/lessons")).lessons;
  }

  async lessonQuiz(id: string): Promise<readonly string[]> {
    return (await this.#request<{ problemIds: string[] }>(`/practice-admin/lessons/${encodeURIComponent(id)}/quiz`)).problemIds;
  }

  async setLessonQuiz(id: string, problemIds: readonly string[]): Promise<readonly string[]> {
    return (await this.#request<{ problemIds: string[] }>(`/practice-admin/lessons/${encodeURIComponent(id)}/quiz`, { method: "PUT", body: JSON.stringify({ problemIds }) })).problemIds;
  }

  saveLesson(id: string | null, draft: PrepLessonDraft): Promise<PrepLesson> {
    return id === null
      ? this.#request("/practice-admin/lessons", { method: "POST", body: JSON.stringify(draft) })
      : this.#request(`/practice-admin/lessons/${encodeURIComponent(id)}`, { method: "PUT", body: JSON.stringify(draft) });
  }

  potdSchedule(): Promise<{ readonly today: string; readonly days: readonly { readonly day: string; readonly problemId: string }[] }> {
    return this.#request("/practice-admin/potd");
  }

  async setPotd(day: string, problemId: string | null): Promise<void> {
    await this.#request(`/practice-admin/potd/${encodeURIComponent(day)}`, { method: "PUT", body: JSON.stringify({ problemId }) });
  }

  // TP1's staff calls (catalog, content manager, peer solutions, POTD fill, pictures) are LearnAdminApi
  // (learn-admin-api.ts): only their lazy pages load them, so the console's first chunk stays as it was.
  // ---- TP1 L5a ----
  // ---- end L5a ----
  // ---- TP1 L5b ----
  /** Where a company hires, for Learn's Global / India company panel (prep_companies.region, 0100); its name and about stay. */
  async setCompanyRegion(company: Pick<StaffCompany, "id" | "slug" | "name" | "about">, region: "global" | "india"): Promise<void> {
    await this.#request(`/practice-admin/companies/${encodeURIComponent(company.id)}`, {
      method: "PUT",
      body: JSON.stringify({ name: company.name, about: company.about, slug: company.slug, region }),
    });
  }
  // ---- end L5b ----

  plusAdmin(): Promise<{ readonly settings: PlusSettings; readonly products: readonly PlusProduct[]; readonly tutorMonth?: TutorMonth }> {
    return this.#request("/practice-admin/plus");
  }

  savePlusSettings(settings: Partial<PlusSettings>): Promise<PlusSettings> {
    return this.#request("/practice-admin/plus", { method: "PUT", body: JSON.stringify(settings) });
  }

  savePlusProduct(id: string | null, draft: Omit<PlusProduct, "id" | "position">): Promise<PlusProduct> {
    return id === null
      ? this.#request("/practice-admin/plus/products", { method: "POST", body: JSON.stringify(draft) })
      : this.#request(`/practice-admin/plus/products/${encodeURIComponent(id)}`, { method: "PUT", body: JSON.stringify(draft) });
  }

  refundPlusOrder(id: string, reason: string): Promise<{ readonly status: "refunded"; readonly creditNote: string | null; readonly creditsTaken: number }> {
    return this.#request(`/practice-admin/plus/orders/${encodeURIComponent(id)}/refund`, { method: "POST", body: JSON.stringify({ reason }) });
  }

  tutorEvals(): Promise<TutorEvals> {
    return this.#request("/practice-admin/tutor/evals");
  }

  async plusOrders(): Promise<readonly PlusOrder[]> {
    return (await this.#request<{ orders: PlusOrder[] }>("/practice-admin/plus/orders")).orders;
  }

  // --- the operator panel (G1) ---------------------------------------------------------

  async operatorOrgs(): Promise<readonly OperatorOrg[]> {
    return (await this.#request<{ companies: OperatorOrg[] }>("/operator/companies")).companies;
  }

  createOrg(draft: NewOrg): Promise<OperatorOrg> {
    return this.#request("/operator/companies", { method: "POST", body: JSON.stringify(draft) });
  }

  suspendOrg(publicId: string, reason: string): Promise<OperatorOrg> {
    return this.#request(`/operator/companies/${encodeURIComponent(publicId)}/suspend`, { method: "POST", body: JSON.stringify({ reason }) });
  }

  resumeOrg(publicId: string): Promise<OperatorOrg> {
    return this.#request(`/operator/companies/${encodeURIComponent(publicId)}/resume`, { method: "POST" });
  }

  grantOrgCredits(publicId: string, credits: number, note: string): Promise<OperatorOrg> {
    return this.#request(`/operator/companies/${encodeURIComponent(publicId)}/credits`, { method: "POST", body: JSON.stringify({ credits, note }) });
  }

  async reinviteOwner(publicId: string): Promise<void> {
    await this.#request(`/operator/companies/${encodeURIComponent(publicId)}/invite`, { method: "POST" });
  }

  // --- classes (plan row 95) ---------------------------------------------------------

  async classes(): Promise<readonly ClassSummary[]> {
    return (await this.#request<{ classes: ClassSummary[] }>("/classes")).classes;
  }

  classOptions(): Promise<ClassOptions> {
    return this.#request("/classes/options");
  }

  createClass(draft: { readonly name: string; readonly cohortId: string; readonly trackId: string | null }): Promise<ClassSummary> {
    return this.#request("/classes", { method: "POST", body: JSON.stringify(draft) });
  }

  classReport(id: string): Promise<ClassReport> {
    return this.#request(`/classes/${encodeURIComponent(id)}`);
  }

  updateClass(id: string, change: { readonly trackId?: string | null; readonly examIds?: readonly string[]; readonly contestIds?: readonly string[] }): Promise<ClassReport> {
    return this.#request(`/classes/${encodeURIComponent(id)}`, { method: "PUT", body: JSON.stringify(change) });
  }

  async classSessions(id: string): Promise<readonly ClassSession[]> {
    return (await this.#request<{ sessions: ClassSession[] }>(`/classes/${encodeURIComponent(id)}/sessions`)).sessions;
  }

  addClassSession(id: string, session: { readonly heldOn: string; readonly topic: string }): Promise<ClassSession> {
    return this.#request(`/classes/${encodeURIComponent(id)}/sessions`, { method: "POST", body: JSON.stringify(session) });
  }

  async removeClassSession(id: string, sessionId: string): Promise<void> {
    await this.#request(`/classes/${encodeURIComponent(id)}/sessions/${encodeURIComponent(sessionId)}`, { method: "DELETE" });
  }

  classLab(id: string, email: string): Promise<ClassLab> {
    return this.#request(`/classes/${encodeURIComponent(id)}/lab?email=${encodeURIComponent(email)}`);
  }

  signOffLab(id: string, email: string, problemId: string, signed: boolean): Promise<ClassLab> {
    return this.#request(`/classes/${encodeURIComponent(id)}/lab`, { method: "PUT", body: JSON.stringify({ email, problemId, signed }) });
  }

  async classLabPdf(id: string, email: string): Promise<Blob> {
    const response = await fetch(`${this.#baseUrl}/classes/${encodeURIComponent(id)}/lab.pdf?email=${encodeURIComponent(email)}`, { headers: { authorization: `Bearer ${this.#token}` } });
    if (!response.ok) throw new ConsoleError(response.status, "request_failed");
    return response.blob();
  }

  markAttendance(id: string, sessionId: string, marks: Readonly<Record<string, boolean>>): Promise<ClassSession> {
    return this.#request(`/classes/${encodeURIComponent(id)}/sessions/${encodeURIComponent(sessionId)}/attendance`, { method: "PUT", body: JSON.stringify({ marks }) });
  }

  async cohorts(): Promise<readonly CohortSummary[]> {
    return (await this.#request<{ cohorts: CohortSummary[] }>("/practice-admin/cohorts")).cohorts;
  }

  createCohort(name: string, plusDays: number): Promise<Cohort> {
    return this.#request("/practice-admin/cohorts", { method: "POST", body: JSON.stringify({ name, plusDays }) });
  }

  importCohort(id: string, csv: string, dryRun: boolean): Promise<CohortImport> {
    return this.#request(`/practice-admin/cohorts/${encodeURIComponent(id)}/members`, { method: "POST", body: JSON.stringify({ csv, dryRun }) });
  }

  cohortReport(id: string): Promise<CohortReport> {
    return this.#request(`/practice-admin/cohorts/${encodeURIComponent(id)}`);
  }

  prepAnalytics(): Promise<PrepAnalytics> {
    return this.#request("/practice-admin/analytics");
  }

  async plusCoupons(): Promise<readonly PlusCoupon[]> {
    return (await this.#request<{ coupons: PlusCoupon[] }>("/practice-admin/plus/coupons")).coupons;
  }

  savePlusCoupon(draft: PlusCouponDraft, create: boolean): Promise<PlusCoupon> {
    const { code, ...body } = draft;
    return create
      ? this.#request("/practice-admin/plus/coupons", { method: "POST", body: JSON.stringify(draft) })
      : this.#request(`/practice-admin/plus/coupons/${encodeURIComponent(code)}`, { method: "PUT", body: JSON.stringify(body) });
  }

  plusInvoice(number: string): Promise<PlusInvoice> {
    return this.#request(`/practice-admin/plus/invoices/${encodeURIComponent(number)}`);
  }

  grantPlus(learnerId: string, days: number): Promise<{ readonly until: string }> {
    return this.#request(`/practice-admin/learners/${encodeURIComponent(learnerId)}/plus`, { method: "POST", body: JSON.stringify({ days }) });
  }

  async starterPacks(): Promise<readonly StarterPack[]> {
    return (await this.#request<{ packs: StarterPack[] }>("/practice-admin/starter-packs")).packs;
  }

  importStarterPack(name: StarterPack["name"]): Promise<{ readonly track: string; readonly lessons: number; readonly problems: number }> {
    return this.#request(`/practice-admin/starter-packs/${encodeURIComponent(name)}`, { method: "POST" });
  }

  /** Content uploads (plan row 141, part B), newest first. */
  async contentUploads(): Promise<readonly ContentUploadSummary[]> {
    return (await this.#request<{ uploads: ContentUploadSummary[] }>("/practice-admin/content/uploads")).uploads;
  }

  /** One upload: its progress on the code runner, and each item's report. */
  contentUpload(id: string): Promise<ContentUpload> {
    return this.#request(`/practice-admin/content/uploads/${encodeURIComponent(id)}`);
  }

  /** A bundle, its bytes in base64: the schema and rules are checked at once, the runner's gates after. */
  uploadContent(name: string, file: string): Promise<ContentUpload> {
    return this.#request("/practice-admin/content/uploads", { method: "POST", body: JSON.stringify({ name, file }) });
  }

  /** Publish an upload's drafts: those named, or every one that passed. */
  publishContent(upload: string, items?: readonly ContentKey[]): Promise<ContentPublished> {
    return this.#request("/practice-admin/content/publish", { method: "POST", body: JSON.stringify(items === undefined ? { upload } : { upload, items }) });
  }

  async companies(): Promise<readonly StaffCompany[]> {
    return (await this.#request<{ companies: StaffCompany[] }>("/practice-admin/companies")).companies;
  }

  saveCompany(id: string | null, draft: { name: string; about: string }): Promise<Omit<StaffCompany, "reports">> {
    return this.#request(id === null ? "/practice-admin/companies" : `/practice-admin/companies/${encodeURIComponent(id)}`, { method: id === null ? "POST" : "PUT", body: JSON.stringify(draft) });
  }

  async reportProblems(companyId: string, problemIds: readonly string[], reportedOn: string): Promise<number> {
    return (
      await this.#request<{ added: number }>(`/practice-admin/companies/${encodeURIComponent(companyId)}/reports`, { method: "POST", body: JSON.stringify({ problemIds, reportedOn }) })
    ).added;
  }

  async deleteReport(id: string): Promise<void> {
    await this.#request(`/practice-admin/company-reports/${encodeURIComponent(id)}`, { method: "DELETE" });
  }

  async experiences(status?: StaffExperience["status"]): Promise<readonly StaffExperience[]> {
    return (await this.#request<{ experiences: StaffExperience[] }>(`/practice-admin/experiences${status === undefined ? "" : `?status=${status}`}`)).experiences;
  }

  async flaggedExperiences(): Promise<readonly FlaggedExperience[]> {
    return (await this.#request<{ flagged: FlaggedExperience[] }>("/practice-admin/experiences/flags")).flagged;
  }

  async resolveFlags(id: string, keep: boolean): Promise<void> {
    await this.#request(`/practice-admin/experiences/${encodeURIComponent(id)}/flags`, { method: "POST", body: JSON.stringify({ keep }) });
  }

  async stories(status?: SuccessStory["status"]): Promise<readonly SuccessStory[]> {
    return (await this.#request<{ stories: SuccessStory[] }>(`/practice-admin/stories${status === undefined ? "" : `?status=${status}`}`)).stories;
  }

  async decideStory(id: string, status: "published" | "rejected"): Promise<void> {
    await this.#request(`/practice-admin/stories/${encodeURIComponent(id)}/decision`, { method: "POST", body: JSON.stringify({ status }) });
  }

  /** A company's logo, as base64 of a PNG, JPEG or WebP; null takes it away. */
  async setCompanyLogo(id: string, logo: { readonly mime: string; readonly data: string } | null): Promise<void> {
    await this.#request(`/practice-admin/companies/${encodeURIComponent(id)}/logo`, { method: "PUT", body: JSON.stringify({ logo }) });
  }

  async decideExperience(id: string, status: "published" | "rejected"): Promise<void> {
    await this.#request(`/practice-admin/experiences/${encodeURIComponent(id)}/decision`, { method: "POST", body: JSON.stringify({ status }) });
  }

  async storeItems(): Promise<readonly StoreItem[]> {
    return (await this.#request<{ items: StoreItem[] }>("/practice-admin/store/items")).items;
  }

  /** With the `version` it was opened at, a save over someone else's is refused. */
  saveStoreItem(id: string | null, draft: StoreItemDraft): Promise<StoreItem> {
    return this.#request(id === null ? "/practice-admin/store/items" : `/practice-admin/store/items/${encodeURIComponent(id)}`, { method: id === null ? "POST" : "PUT", body: JSON.stringify(draft) });
  }

  /** What coins buy, in the order learners see it. */
  async orderStoreItems(ids: readonly string[]): Promise<void> {
    await this.#request("/practice-admin/store/item-order", { method: "PUT", body: JSON.stringify({ ids }) });
  }

  async practiceLearners(): Promise<readonly PracticeLearner[]> {
    return (await this.#request<{ learners: PracticeLearner[] }>("/practice-admin/learners")).learners;
  }

  // --- scheduling and inviting -------------------------------------------------

  getWindow(examId: string): Promise<ExamWindow | null> {
    return this.#request(`/exams/${encodeURIComponent(examId)}/window`);
  }

  /** Schedule an exam, or move it; moving it moves the invited candidates on it who have not begun, and says how many. */
  setWindow(examId: string, window: ExamWindow, options: { readonly notify?: boolean } = {}): Promise<{ readonly moved: number }> {
    return this.#request(`/exams/${encodeURIComponent(examId)}/window`, { method: "PUT", body: JSON.stringify({ ...window, ...options }) });
  }

  /**
   * Check a candidate list (dry run) or import it. A rejected import throws a
   * {@link ConsoleError} whose problems name the rows.
   */
  async importCandidates(examId: string, csv: string, dryRun: boolean, channels: readonly Channel[]): Promise<ImportResult> {
    try {
      return await this.#request(`/exams/${encodeURIComponent(examId)}/invitations/import`, {
        method: "POST",
        body: JSON.stringify({ csv, dryRun, channels }),
      });
    } catch (error) {
      if (error instanceof ConsoleError && error.rows.length > 0) {
        throw new ConsoleError(error.status, error.code, error.rows.map((r) => ({ path: `row ${r.row}`, message: r.message })));
      }
      throw error;
    }
  }

  dashboard(): Promise<Dashboard> {
    return this.#request<Dashboard>("/dashboard");
  }

  /** Send the link that confirms this account's address again. */
  resendVerification(): Promise<{ readonly sent: boolean }> {
    return this.#request("/auth/verify-email/resend", { method: "POST" });
  }

  /** What an exam's candidates said about the test, without names. */
  examFeedback(examId: string): Promise<ExamFeedback> {
    return this.#request(`/exams/${encodeURIComponent(examId)}/feedback`);
  }

  /** Send each graded candidate their result; nobody is sent it twice. */
  releaseResults(examId: string, outcome: boolean, dryRun = false): Promise<ReleaseCounts> {
    return this.#request(`/exams/${encodeURIComponent(examId)}/results/release`, { method: "POST", body: JSON.stringify({ outcome, dryRun }) });
  }

  /** Email the results workbook to this account's own address. */
  emailResults(examId: string): Promise<{ readonly to: string }> {
    return this.#request(`/exams/${encodeURIComponent(examId)}/results/email`, { method: "POST" });
  }

  /** The same extra time for every attempt still open on an exam. */
  extendOpen(examId: string, minutes: number, reason: string): Promise<{ readonly extended: number; readonly failed: readonly { readonly attemptId: string; readonly message: string }[] }> {
    return this.#request(`/exams/${encodeURIComponent(examId)}/extend-open`, { method: "POST", body: JSON.stringify({ minutes, reason }) });
  }

  /** Grade up to a batch of the exam's submitted attempts; call again while some remain. */
  gradeSubmitted(examId: string): Promise<{ readonly graded: number; readonly failed: readonly { readonly attemptId: string; readonly message: string }[]; readonly remaining: number }> {
    return this.#request(`/exams/${encodeURIComponent(examId)}/grade-submitted`, { method: "POST" });
  }

  /** A short aptitude paper to look around with, in the bank and among the exams. */
  loadSample(): Promise<{ readonly examId: string }> {
    return this.#request("/onboarding/sample", { method: "POST" });
  }

  /** CS fundamentals questions and DSA problems for an empty bank, so a test from a role has something to draw. */
  loadStarter(): Promise<{ readonly added: number }> {
    return this.#request("/onboarding/starter", { method: "POST" });
  }

  async removeSample(): Promise<void> {
    await this.#request("/onboarding/sample", { method: "DELETE" });
  }

  /** Candidates across every exam matching `q` (at least two characters). */
  async searchCandidates(q: string): Promise<readonly CandidateHit[]> {
    return (await this.#request<{ candidates: CandidateHit[] }>(`/candidates/search?q=${encodeURIComponent(q)}`)).candidates;
  }

  async listInvitations(examId: string): Promise<readonly InvitationRow[]> {
    return (await this.#request<{ invitations: InvitationRow[] }>(`/exams/${encodeURIComponent(examId)}/invitations`)).invitations;
  }

  async resendInvitation(id: string, channels: readonly Channel[]): Promise<void> {
    await this.#request(`/invitations/${encodeURIComponent(id)}/resend`, { method: "POST", body: JSON.stringify({ channels }) });
  }

  async revokeInvitation(id: string): Promise<void> {
    await this.#request(`/invitations/${encodeURIComponent(id)}/revoke`, { method: "POST" });
  }

  /** Every candidate's link, as a CSV file's contents. */
  async invitationLinks(examId: string): Promise<Blob> {
    const response = await fetch(`${this.#baseUrl}/exams/${encodeURIComponent(examId)}/invitations/links.csv`, {
      headers: { authorization: `Bearer ${this.#token}` },
    });
    if (!response.ok) throw new ConsoleError(response.status, "request_failed");
    return response.blob();
  }

  // --- results ----------------------------------------------------------------

  results(examId: string): Promise<Results> {
    return this.#request<Results>(`/exams/${encodeURIComponent(examId)}/results`);
  }

  /** The results as a file to save: CSV or an Excel workbook. */
  async resultsFile(examId: string, format: "csv" | "xlsx"): Promise<Blob> {
    const response = await fetch(`${this.#baseUrl}/exams/${encodeURIComponent(examId)}/results.${format}`, {
      headers: { authorization: `Bearer ${this.#token}` },
    });
    if (!response.ok) throw new ConsoleError(response.status, "request_failed");
    return response.blob();
  }

  /** Candidates across the organisation's graded tests; `search` narrows by roll number or name. */
  progress(search = ""): Promise<Progress> {
    return this.#request(`/progress${search.trim() === "" ? "" : `?search=${encodeURIComponent(search.trim())}`}`);
  }

  /** Questions worth a second look across recent tests. */
  questionQuality(): Promise<{ readonly flags: readonly QualityFlag[]; readonly questions: number; readonly exams: number }> {
    return this.#request("/question-quality");
  }

  /** The written answers of an exam, without names, for marking by hand. */
  marking(examId: string): Promise<{ readonly questions: readonly MarkingQuestion[]; readonly items: readonly MarkingItem[] }> {
    return this.#request(`/exams/${encodeURIComponent(examId)}/marking`);
  }

  /** Keep or change one answer's mark, and record it as read. */
  markAnswer(examId: string, attemptId: string, questionId: string, score: number): Promise<{ readonly score: number; readonly changed: boolean }> {
    return this.#request(`/exams/${encodeURIComponent(examId)}/marking`, { method: "POST", body: JSON.stringify({ attemptId, questionId, score }) });
  }

  // --- shortlists for hiring managers ---------------------------------------------

  async shortlists(examId: string): Promise<readonly ShortlistRow[]> {
    return (await this.#request<{ shortlists: readonly ShortlistRow[] }>(`/exams/${encodeURIComponent(examId)}/shortlists`)).shortlists;
  }

  /** A link for a hiring manager: the roll numbers given, or (null) everyone who qualified. */
  createShortlist(examId: string, request: { readonly title: string; readonly refs: readonly string[] | null; readonly days: number }): Promise<ShortlistRow> {
    return this.#request(`/exams/${encodeURIComponent(examId)}/shortlists`, { method: "POST", body: JSON.stringify(request) });
  }

  async withdrawShortlist(id: string): Promise<void> {
    await this.#request(`/shortlists/${encodeURIComponent(id)}/withdraw`, { method: "POST" });
  }

  // --- seats, admit cards, attendance ---------------------------------------------

  async seats(examId: string): Promise<readonly SeatRow[]> {
    return (await this.#request<{ seats: readonly SeatRow[] }>(`/exams/${encodeURIComponent(examId)}/seats`)).seats;
  }

  allocateSeats(examId: string, rooms: readonly { readonly centre: string; readonly room: string; readonly seats: number }[]): Promise<{ readonly seated: number; readonly spare: number }> {
    return this.#request(`/exams/${encodeURIComponent(examId)}/seats`, { method: "POST", body: JSON.stringify({ rooms }) });
  }

  async admitCards(examId: string, ref?: string): Promise<Blob> {
    const query = ref === undefined ? "" : `?ref=${encodeURIComponent(ref)}`;
    const response = await fetch(`${this.#baseUrl}/exams/${encodeURIComponent(examId)}/admit-cards.pdf${query}`, { headers: { authorization: `Bearer ${this.#token}` } });
    if (!response.ok) throw new ConsoleError(response.status, "request_failed");
    return response.blob();
  }

  /** Mark a candidate present: the admit card's code as scanned, or a roll number. */
  markPresent(examId: string, code: string): Promise<Marked> {
    return this.#request(`/exams/${encodeURIComponent(examId)}/attendance`, { method: "POST", body: JSON.stringify({ code }) });
  }

  // --- the placement cell -------------------------------------------------------

  async students(): Promise<readonly StudentRow[]> {
    return (await this.#request<{ students: readonly StudentRow[] }>("/students")).students;
  }

  /** Check a sheet of students (`dryRun`), or bring them in. */
  importStudents(csv: string, dryRun: boolean): Promise<StudentImport> {
    return this.#request("/students/import", { method: "POST", body: JSON.stringify({ csv, dryRun }) });
  }

  async removeStudent(ref: string): Promise<void> {
    await this.#request(`/students/${encodeURIComponent(ref)}`, { method: "DELETE" });
  }

  /** Each branch in each topic across recent tests, and the students who need help. */
  readiness(batch?: number): Promise<Readiness> {
    return this.#request(`/placement/readiness${batch === undefined ? "" : `?batch=${batch}`}`);
  }

  // --- interviews ---------------------------------------------------------------

  interviews(): Promise<readonly Interview[]> {
    return this.#request<{ interviews: readonly Interview[] }>("/interviews").then((b) => b.interviews);
  }

  interview(id: string): Promise<Interview> {
    return this.#request(`/interviews/${encodeURIComponent(id)}`);
  }

  scheduleInterview(request: {
    readonly title: string;
    readonly candidateName: string;
    readonly candidateRef: string;
    readonly candidateEmail: string | null;
    readonly scheduledAt: string;
    readonly minutes: number;
    readonly meetingUrl: string | null;
    readonly problem: string;
    readonly language: string;
    readonly panel?: readonly string[];
  }): Promise<Interview> {
    return this.#request("/interviews", { method: "POST", body: JSON.stringify(request) });
  }

  /** The interview as a calendar file (.ics). */
  async interviewCalendar(id: string): Promise<Blob> {
    const response = await fetch(`${this.#baseUrl}/interviews/${encodeURIComponent(id)}/calendar`, { headers: { authorization: `Bearer ${this.#token}` } });
    if (!response.ok) throw new ConsoleError(response.status, "request_failed");
    return response.blob();
  }

  editInterview(id: string, patch: { readonly problem?: string; readonly notes?: string; readonly cancel?: boolean }): Promise<Interview> {
    return this.#request(`/interviews/${encodeURIComponent(id)}`, { method: "PUT", body: JSON.stringify(patch) });
  }

  scoreInterview(id: string, card: InterviewScorecard): Promise<Interview> {
    return this.#request(`/interviews/${encodeURIComponent(id)}/scorecard`, { method: "POST", body: JSON.stringify(card) });
  }

  /** The candidate did not come; said once its time has begun. */
  interviewNoShow(id: string): Promise<Interview> {
    return this.#request(`/interviews/${encodeURIComponent(id)}/no-show`, { method: "POST" });
  }

  /** The call of an applicant's interview, for its panel (row 106): what the room's component speaks to. */
  interviewCall(id: string): RoomApi {
    const at = `/hire/interviews/${encodeURIComponent(id)}`;
    const post = (body: object) => ({ method: "POST", body: JSON.stringify(body) });
    return {
      view: () => this.#request(`${at}/video`),
      pass: () => this.#request(`${at}/video/pass`, { method: "POST" }),
      outside: (outside) => this.#request(`${at}/video/outside`, post({ outside })),
      record: (on) => this.#request(`${at}/recording`, { method: on ? "POST" : "DELETE" }),
    };
  }

  /** What was run and said in an applicant's interview, for its panel: after the last entry one has. */
  interviewLog(id: string, after: number): Promise<RoomLog> {
    return this.#request(`/hire/interviews/${encodeURIComponent(id)}/log?after=${after}`);
  }

  /** Run the candidate's code as it stands; they see what it printed too. */
  runInterviewCode(id: string, input: string, problem = 1): Promise<RoomEntry> {
    return this.#request(`/hire/interviews/${encodeURIComponent(id)}/run`, { method: "POST", body: JSON.stringify({ input, problem }) });
  }

  async interviewProblems(id: string): Promise<readonly InterviewProblem[]> {
    return (await this.#request<{ problems: readonly InterviewProblem[] }>(`/hire/interviews/${encodeURIComponent(id)}/problems`)).problems;
  }

  async putInterviewProblem(id: string, n: number, what: Pick<InterviewProblem, "problem" | "tests">): Promise<readonly InterviewProblem[]> {
    return (await this.#request<{ problems: readonly InterviewProblem[] }>(`/hire/interviews/${encodeURIComponent(id)}/problems/${n}`, { method: "PUT", body: JSON.stringify(what) })).problems;
  }

  async dropInterviewProblem(id: string, n: number): Promise<readonly InterviewProblem[]> {
    return (await this.#request<{ problems: readonly InterviewProblem[] }>(`/hire/interviews/${encodeURIComponent(id)}/problems/${n}`, { method: "DELETE" })).problems;
  }

  writeInInterview(id: string, text: string): Promise<RoomEntry> {
    return this.#request(`/hire/interviews/${encodeURIComponent(id)}/messages`, { method: "POST", body: JSON.stringify({ text }) });
  }

  // --- AI interviews ------------------------------------------------------------

  aiInterviews(): Promise<readonly AiInterview[]> {
    return this.#request<{ interviews: readonly AiInterview[] }>("/ai-interviews").then((b) => b.interviews);
  }

  aiInterview(id: string): Promise<AiInterviewDetail> {
    return this.#request(`/ai-interviews/${encodeURIComponent(id)}`);
  }

  createAiInterview(request: {
    readonly title: string;
    readonly roleId: string | null;
    readonly job: string;
    readonly seniority: Seniority;
    readonly questions: number;
    readonly minutes: number;
    readonly candidateName: string;
    readonly candidateRef: string;
    readonly candidateEmail: string | null;
    readonly resume: string | null;
  }): Promise<AiInterviewDetail> {
    return this.#request("/ai-interviews", { method: "POST", body: JSON.stringify(request) });
  }

  decideAiInterview(id: string, card: InterviewScorecard): Promise<AiInterviewDetail> {
    return this.#request(`/ai-interviews/${encodeURIComponent(id)}/scorecard`, { method: "POST", body: JSON.stringify(card) });
  }

  reassessAiInterview(id: string): Promise<AiInterviewDetail> {
    return this.#request(`/ai-interviews/${encodeURIComponent(id)}/assess`, { method: "POST" });
  }

  cancelAiInterview(id: string): Promise<AiInterviewDetail> {
    return this.#request(`/ai-interviews/${encodeURIComponent(id)}/cancel`, { method: "POST" });
  }

  placementReport(): Promise<PlacementReport> {
    return this.#request("/placement/report");
  }

  async placementReportFile(): Promise<Blob> {
    const response = await fetch(`${this.#baseUrl}/placement/report.csv`, { headers: { authorization: `Bearer ${this.#token}` } });
    if (!response.ok) throw new ConsoleError(response.status, "request_failed");
    return response.blob();
  }

  // --- signs of a proxy ------------------------------------------------------------

  proxyReport(examId: string): Promise<ProxyReport> {
    return this.#request(`/exams/${encodeURIComponent(examId)}/proxy-report`);
  }

  compareIdentities(examId: string, limit = 50): Promise<{ readonly checked: number; readonly flagged: number }> {
    return this.#request(`/exams/${encodeURIComponent(examId)}/identity/compare`, { method: "POST", body: JSON.stringify({ limit }) });
  }


  async drives(): Promise<readonly Drive[]> {
    return (await this.#request<{ drives: readonly Drive[] }>("/drives")).drives;
  }

  drive(id: string): Promise<DriveDetail> {
    return this.#request(`/drives/${encodeURIComponent(id)}`);
  }

  saveDrive(id: string | null, draft: DriveDraft): Promise<Drive> {
    return id === null
      ? this.#request("/drives", { method: "POST", body: JSON.stringify(draft) })
      : this.#request(`/drives/${encodeURIComponent(id)}`, { method: "PUT", body: JSON.stringify(draft) });
  }

  /** Add every eligible student not in the drive yet, or the roll numbers given. */
  addDriveStudents(id: string, refs: readonly string[] | "eligible"): Promise<{ readonly added: number }> {
    return this.#request(`/drives/${encodeURIComponent(id)}/students`, { method: "POST", body: JSON.stringify(refs === "eligible" ? { eligible: true } : { refs }) });
  }

  /** Open the drive's link to apply (also to people not on the list, with `openToNew`), or close it. */
  addDriveCollege(id: string, college: { readonly name: string; readonly code: string }): Promise<DriveCollege> {
    return this.#request(`/drives/${encodeURIComponent(id)}/colleges`, { method: "POST", body: JSON.stringify(college) });
  }

  async removeDriveCollege(id: string, collegeId: string): Promise<void> {
    await this.#request(`/drives/${encodeURIComponent(id)}/colleges/${encodeURIComponent(collegeId)}`, { method: "DELETE" });
  }

  funnels(): Promise<readonly { readonly id: string; readonly company: string; readonly role: string; readonly status: "open" | "closed"; readonly funnel: DriveFunnel }[]> {
    return this.#request<{ drives: readonly { id: string; company: string; role: string; status: "open" | "closed"; funnel: DriveFunnel }[] }>("/placement/funnel").then((b) => b.drives);
  }

  arrangements(examId: string): Promise<readonly Arrangement[]> {
    return this.#request<{ accommodations: Arrangement[] }>(`/exams/${encodeURIComponent(examId)}/accommodations`).then((r) => r.accommodations);
  }

  setArrangement(examId: string, ref: string, body: { readonly extraPercent: number; readonly scribe: boolean; readonly largeText: boolean; readonly note: string }): Promise<Arrangement> {
    return this.#request(`/exams/${encodeURIComponent(examId)}/accommodations/${encodeURIComponent(ref)}`, { method: "PUT", body: JSON.stringify(body) });
  }

  removeArrangement(examId: string, ref: string): Promise<void> {
    return this.#request(`/exams/${encodeURIComponent(examId)}/accommodations/${encodeURIComponent(ref)}`, { method: "DELETE" }).then(() => undefined);
  }

  departments(): Promise<Departments> {
    return this.#request("/departments");
  }

  setStaffDepartment(userId: string, department: string | null): Promise<void> {
    return this.#request(`/staff/${encodeURIComponent(userId)}/department`, { method: "PUT", body: JSON.stringify({ department }) }).then(() => undefined);
  }

  setExamDepartment(examId: string, department: string | null): Promise<void> {
    return this.#request(`/exams/${encodeURIComponent(examId)}/department`, { method: "PUT", body: JSON.stringify({ department }) }).then(() => undefined);
  }

  importStaff(csv: string, dryRun: boolean): Promise<StaffImport> {
    return this.#request("/staff/import", { method: "POST", body: JSON.stringify({ csv, dryRun }) });
  }

  examReview(examId: string): Promise<ExamReview | null> {
    return this.#request<{ review: ExamReview | null }>(`/exams/${encodeURIComponent(examId)}/review`).then((b) => b.review);
  }

  sendForReview(examId: string, note: string): Promise<ExamReview> {
    return this.#request(`/exams/${encodeURIComponent(examId)}/review`, { method: "POST", body: JSON.stringify({ note }) });
  }

  decideReview(examId: string, decision: "approve" | "return", comment: string): Promise<ExamReview> {
    return this.#request(`/exams/${encodeURIComponent(examId)}/review/decision`, { method: "POST", body: JSON.stringify({ decision, comment }) });
  }

  reopenReview(examId: string, reason: string): Promise<ExamReview> {
    return this.#request(`/exams/${encodeURIComponent(examId)}/review/reopen`, { method: "POST", body: JSON.stringify({ reason }) });
  }

  alertDrive(id: string): Promise<{ readonly queued: number; readonly already: number; readonly unreachable: number }> {
    return this.#request(`/drives/${encodeURIComponent(id)}/alert`, { method: "POST" });
  }

  sendOffer(
    id: string,
    offer: { readonly ref: string; readonly ctcLpa: number; readonly joiningDate: string | null; readonly note: string },
  ): Promise<{ readonly link: string; readonly sent?: readonly ("email" | "whatsapp")[] }> {
    return this.#request(`/drives/${encodeURIComponent(id)}/offers`, { method: "POST", body: JSON.stringify(offer) });
  }

  setApplyLink(id: string, open: boolean, openToNew = false): Promise<{ readonly link: string | null }> {
    return this.#request(`/drives/${encodeURIComponent(id)}/apply-link`, { method: "POST", body: JSON.stringify({ open, openToNew }) });
  }

  setDriveStage(id: string, refs: readonly string[], stage: DriveStage, offerLpa: number | null = null): Promise<{ readonly moved: number }> {
    return this.#request(`/drives/${encodeURIComponent(id)}/stage`, { method: "POST", body: JSON.stringify({ refs, stage, offerLpa }) });
  }

  sendDriveTest(id: string, channels: readonly ("email" | "sms" | "whatsapp")[], refs?: readonly string[]): Promise<{ readonly invited: number; readonly skipped: number }> {
    return this.#request(`/drives/${encodeURIComponent(id)}/send-test`, { method: "POST", body: JSON.stringify({ channels, ...(refs === undefined ? {} : { refs }) }) });
  }

  /** The drive's students as CSV, for the company. */
  async driveFile(id: string): Promise<Blob> {
    const response = await fetch(`${this.#baseUrl}/drives/${encodeURIComponent(id)}/students.csv`, { headers: { authorization: `Bearer ${this.#token}` } });
    if (!response.ok) throw new ConsoleError(response.status, "request_failed");
    return response.blob();
  }

  // --- a test from a job ----------------------------------------------------------

  async jobRoles(): Promise<readonly JobRole[]> {
    return (await this.#request<{ roles: readonly JobRole[] }>("/job-tests/roles")).roles;
  }

  /** A draft from a role, or from a job description read by the model. Nothing is saved. */
  jobDraft(request: { readonly roleId?: string; readonly description?: string; readonly seniority?: Seniority; readonly read?: { readonly title: string; readonly skills: readonly string[]; readonly keywords: readonly string[] }; readonly restAfter?: number | null }): Promise<JobDraft> {
    return this.#request("/job-tests/draft", { method: "POST", body: JSON.stringify(request) });
  }

  createJobTest(request: {
    readonly title: string;
    readonly durationMinutes: number;
    readonly cutoffPercent: number | null;
    readonly restAfter?: number | null;
    readonly sections: readonly { readonly title: string; readonly questionIds: readonly string[]; readonly pick: number }[];
  }): Promise<{ readonly examId: string; readonly questions: number }> {
    return this.#request("/job-tests", { method: "POST", body: JSON.stringify(request) });
  }

  /** An exam's recheck requests, open first. */
  async rechecks(examId: string): Promise<readonly RecheckRow[]> {
    return (await this.#request<{ rechecks: readonly RecheckRow[] }>(`/exams/${encodeURIComponent(examId)}/rechecks`)).rechecks;
  }

  /** Answer a recheck: the mark as it now stands, and a reply the candidate reads. */
  answerRecheck(id: string, score: number, reply: string): Promise<RecheckRow> {
    return this.#request(`/rechecks/${encodeURIComponent(id)}/answer`, { method: "POST", body: JSON.stringify({ score, reply }) });
  }

  /** A candidate's scorecard PDF, with its checking code. */
  async scorecardPdf(attemptId: string): Promise<Blob> {
    const response = await fetch(`${this.#baseUrl}/attempts/${encodeURIComponent(attemptId)}/scorecard.pdf`, {
      headers: { authorization: `Bearer ${this.#token}` },
    });
    if (!response.ok) throw new ConsoleError(response.status, "request_failed");
    return response.blob();
  }

  /** The candidate report v2 as a PDF: one page to decide from, then the code. */
  async reportPdf(attemptId: string): Promise<Blob> {
    const response = await fetch(`${this.#baseUrl}/attempts/${encodeURIComponent(attemptId)}/report.pdf`, {
      headers: { authorization: `Bearer ${this.#token}` },
    });
    if (!response.ok) throw new ConsoleError(response.status, "request_failed");
    return response.blob();
  }

  /** A link to the report for a hiring manager with no account, for `days` days. */
  shareReport(attemptId: string, days: number): Promise<{ readonly link: string; readonly expiresAt: string }> {
    return this.#request(`/attempts/${encodeURIComponent(attemptId)}/report-link`, { method: "POST", body: JSON.stringify({ days }) });
  }

  report(attemptId: string): Promise<CandidateReport> {
    return this.#request<CandidateReport>(`/attempts/${encodeURIComponent(attemptId)}/report`);
  }

  // --- integrations -----------------------------------------------------------

  async listWebhooks(): Promise<readonly Webhook[]> {
    return (await this.#request<{ webhooks: Webhook[] }>("/webhooks")).webhooks;
  }

  addWebhook(url: string, events: readonly string[], description: string): Promise<{ webhook: Webhook; secret: string }> {
    return this.#request("/webhooks", { method: "POST", body: JSON.stringify({ url, events, description }) });
  }

  async webhookSecret(id: string): Promise<string> {
    return (await this.#request<{ secret: string }>(`/webhooks/${encodeURIComponent(id)}/secret`)).secret;
  }

  rotateWebhook(id: string): Promise<{ webhook: Webhook; secret: string }> {
    return this.#request(`/webhooks/${encodeURIComponent(id)}/rotate`, { method: "POST" });
  }

  async disableWebhook(id: string): Promise<void> {
    await this.#request(`/webhooks/${encodeURIComponent(id)}/disable`, { method: "POST" });
  }

  async testWebhook(id: string): Promise<void> {
    await this.#request(`/webhooks/${encodeURIComponent(id)}/test`, { method: "POST" });
  }

  async webhookDeliveries(id: string): Promise<readonly WebhookDelivery[]> {
    return (await this.#request<{ deliveries: WebhookDelivery[] }>(`/webhooks/${encodeURIComponent(id)}/deliveries`)).deliveries;
  }

  async ltiPlatforms(): Promise<readonly LtiPlatform[]> {
    return (await this.#request<{ platforms: LtiPlatform[] }>("/lti/platforms")).platforms;
  }

  registerLti(platform: LtiPlatformInput): Promise<LtiPlatform> {
    return this.#request("/lti/platforms", { method: "POST", body: JSON.stringify(platform) });
  }

  updateLti(id: string, platform: LtiPlatformInput): Promise<LtiPlatform> {
    return this.#request(`/lti/platforms/${encodeURIComponent(id)}`, { method: "PUT", body: JSON.stringify(platform) });
  }

  async atsConnectors(): Promise<readonly AtsConnector[]> {
    return (await this.#request<{ connectors: AtsConnector[] }>("/integrations/ats")).connectors;
  }

  saveAts(provider: AtsProvider, settings: Record<string, unknown>, credentials?: Record<string, string>): Promise<AtsConnector> {
    return this.#request(`/integrations/ats/${provider}`, {
      method: "PUT",
      body: JSON.stringify({ settings, ...(credentials === undefined ? {} : { credentials }) }),
    });
  }

  issueAtsHook(provider: AtsProvider): Promise<{ readonly key: string; readonly hookUrl: string }> {
    return this.#request(`/integrations/ats/${provider}/key`, { method: "POST" });
  }

  /** Try a connector's credentials against the live account; nothing is changed there. */
  checkAts(provider: AtsProvider): Promise<{ readonly ok: boolean; readonly detail: string }> {
    return this.#request(`/integrations/ats/${provider}/check`, { method: "POST" });
  }

  async disableAts(provider: AtsProvider): Promise<void> {
    await this.#request(`/integrations/ats/${provider}/disable`, { method: "POST" });
  }

  greenhouse(): Promise<{ enabled: boolean; endpoints: Record<string, string> }> {
    return this.#request("/integrations/greenhouse");
  }

  issueGreenhouseKey(): Promise<{ key: string; endpoints: Record<string, string> }> {
    return this.#request("/integrations/greenhouse/key", { method: "POST" });
  }

  async disableGreenhouse(): Promise<void> {
    await this.#request("/integrations/greenhouse/disable", { method: "POST" });
  }

  // --- exams and attempts -----------------------------------------------------

  async listExams(): Promise<readonly ExamSummary[]> {
    return (await this.#request<{ exams: ExamSummary[] }>("/exams")).exams;
  }

  /** For an exam that rests its questions: how many of each section's enough people have seen. */
  restingIn(id: string): Promise<{ readonly after: number | null; readonly sections: readonly { readonly id: string; readonly pick: number; readonly pool: number; readonly resting: number }[] }> {
    return this.#request(`/exams/${encodeURIComponent(id)}/resting`);
  }

  loadExam(id: string): Promise<Exam> {
    return this.#request<Exam>(`/exams/${encodeURIComponent(id)}`);
  }

  async saveExam(exam: Exam): Promise<void> {
    await this.#request("/exams", { method: "POST", body: JSON.stringify(exam) });
  }

  async listAttempts(examId: string): Promise<readonly AttemptSummary[]> {
    return (
      await this.#request<{ attempts: AttemptSummary[] }>(
        `/exams/${encodeURIComponent(examId)}/attempts`,
      )
    ).attempts;
  }

  /** Start an attempt and return the access code to hand to the candidate. */
  startAttempt(examId: string, candidateId: string): Promise<{ attemptId: string; token: string }> {
    return this.#request(`/exams/${encodeURIComponent(examId)}/attempts`, {
      method: "POST",
      body: JSON.stringify({ candidateId }),
    });
  }

  review(attemptId: string): Promise<AttemptReview> {
    return this.#request<AttemptReview>(`/attempts/${encodeURIComponent(attemptId)}/review`);
  }

  voidAttempt(attemptId: string, reason: string): Promise<unknown> {
    return this.#request(`/attempts/${encodeURIComponent(attemptId)}/void`, {
      method: "POST",
      body: JSON.stringify({ reason }),
    });
  }

  /** More time for an open attempt, with a reason that goes into its ledger. */
  /** Run a reference program on every test of a code question being written; nothing is saved (G4). */
  checkReference(question: Question, language: string, source: string): Promise<ReferenceRun> {
    const { id: _id, ...draft } = question;
    return this.#request("/questions/code/check", { method: "POST", body: JSON.stringify({ question: draft, language, source }) });
  }

  /** How each code answer of an attempt was written, to play back (G4). */
  async playback(attemptId: string): Promise<readonly CodePlayback[]> {
    return (await this.#request<{ questions: CodePlayback[] }>(`/attempts/${encodeURIComponent(attemptId)}/playback`)).questions;
  }

  proctoring(attemptId: string): Promise<ProctoringView> {
    return this.#request(`/attempts/${encodeURIComponent(attemptId)}/proctoring`);
  }

  /**
   * One photo, as an object URL for an <img>: the image needs the session's
   * bearer token, which an <img src> cannot send. Revoke it when done.
   */
  async photoUrl(attemptId: string, mediaId: string): Promise<string> {
    const response = await fetch(`${this.#baseUrl}/attempts/${encodeURIComponent(attemptId)}/proctoring/photos/${encodeURIComponent(mediaId)}`, {
      headers: { authorization: `Bearer ${this.#token}` },
    });
    if (!response.ok) throw new ConsoleError(response.status, "photo_unavailable");
    return URL.createObjectURL(await response.blob());
  }

  reviewIdentity(attemptId: string, outcome: "verified" | "rejected", reason: string): Promise<{ ok: true }> {
    return this.#request(`/attempts/${encodeURIComponent(attemptId)}/identity/review`, {
      method: "POST",
      body: JSON.stringify({ outcome, reason }),
    });
  }

  /** An exam's lab mode, and the address this request came from. */
  lab(examId: string): Promise<LabSettings> {
    return this.#request(`/exams/${encodeURIComponent(examId)}/lab`);
  }

  /** Whether an exam opens only in Safe Exam Browser (row 108). */
  safeBrowser(examId: string): Promise<SafeBrowserSetting> {
    return this.#request(`/exams/${encodeURIComponent(examId)}/safe-browser`);
  }

  setSafeBrowser(examId: string, required: boolean): Promise<SafeBrowserSetting> {
    return this.#request(`/exams/${encodeURIComponent(examId)}/safe-browser`, { method: "PUT", body: JSON.stringify({ required }) });
  }

  setLab(examId: string, settings: { readonly networks: readonly string[]; readonly startTogether: boolean }): Promise<LabSettings> {
    return this.#request(`/exams/${encodeURIComponent(examId)}/lab`, { method: "PUT", body: JSON.stringify(settings) });
  }

  /** Let every candidate waiting at the start begin. */
  startSitting(examId: string): Promise<{ readonly startedAt: string }> {
    return this.#request(`/exams/${encodeURIComponent(examId)}/lab/start`, { method: "POST" });
  }

  live(examId: string, idleMinutes = 5): Promise<LiveView> {
    return this.#request(`/exams/${encodeURIComponent(examId)}/live?idleMinutes=${idleMinutes}`);
  }

  billing(): Promise<BillingSummary> {
    return this.#request("/billing");
  }

  saveBillingDetails(details: BuyerDetails): Promise<BillingAccount> {
    return this.#request("/billing/details", { method: "PUT", body: JSON.stringify(details) });
  }

  /** A quotation to pay by bank transfer, with the buyer's purchase order. */
  createQuotation(credits: number, poNumber: string | null): Promise<{ readonly id: string; readonly orderId: string; readonly credits: number; readonly amountPaise: number; readonly poNumber: string | null }> {
    return this.#request("/billing/quotations", { method: "POST", body: JSON.stringify({ credits, poNumber }) });
  }

  async quotationPdf(id: string): Promise<Blob> {
    const response = await fetch(`${this.#baseUrl}/billing/quotations/${encodeURIComponent(id)}/pdf`, { headers: { authorization: `Bearer ${this.#token}` } });
    if (!response.ok) throw new ConsoleError(response.status, "request_failed");
    return response.blob();
  }

  createOrder(credits: number): Promise<BillingOrder> {
    return this.#request("/billing/orders", { method: "POST", body: JSON.stringify({ credits }) });
  }

  /** Checkout's result: credited only if the server finds Razorpay's signature good. */
  verifyPayment(orderId: string, paymentId: string, signature: string): Promise<{ credits: number; invoice: TaxInvoice }> {
    return this.#request("/billing/payments/verify", { method: "POST", body: JSON.stringify({ orderId, paymentId, signature }) });
  }

  invoice(id: string): Promise<TaxInvoice> {
    return this.#request(`/billing/invoices/${encodeURIComponent(id)}`);
  }

  privacy(): Promise<{ settings: PrivacySettings | null; notice: Notice | null }> {
    return this.#request("/privacy");
  }

  savePrivacy(settings: PrivacyDraft): Promise<{ settings: PrivacySettings; notice: Notice }> {
    return this.#request("/privacy", { method: "PUT", body: JSON.stringify(settings) });
  }

  /** Irreversible: destroys the attempt's data key. */
  eraseAttempt(attemptId: string): Promise<{ erased: boolean }> {
    return this.#request(`/attempts/${encodeURIComponent(attemptId)}/erase`, { method: "POST" });
  }

  announce(examId: string, message: string): Promise<Announcement> {
    return this.#request(`/exams/${encodeURIComponent(examId)}/announcements`, { method: "POST", body: JSON.stringify({ message }) });
  }

  reopen(attemptId: string, minutes: number, reason: string): Promise<{ expiresAt: number }> {
    return this.#request(`/attempts/${encodeURIComponent(attemptId)}/reopen`, { method: "POST", body: JSON.stringify({ minutes, reason }) });
  }

  extendTime(attemptId: string, minutes: number, reason: string): Promise<{ expiresAt: number }> {
    return this.#request(`/attempts/${encodeURIComponent(attemptId)}/extend`, {
      method: "POST",
      body: JSON.stringify({ minutes, reason }),
    });
  }

  grade(attemptId: string): Promise<{ total: number }> {
    return this.#request(`/attempts/${encodeURIComponent(attemptId)}/grade`, { method: "POST" });
  }

  assess(attemptId: string, probeId: string): Promise<unknown> {
    return this.#request(
      `/attempts/${encodeURIComponent(attemptId)}/assess/${encodeURIComponent(probeId)}`,
      { method: "POST" },
    );
  }
}

/** What candidates are told before they start, and how long their data is kept (ROADMAP §11). */
export interface PrivacyDraft {
  readonly controllerName: string;
  readonly grievanceName: string;
  readonly grievanceEmail: string;
  readonly purpose: string;
  readonly retentionDays: number;
}

export interface PrivacySettings extends PrivacyDraft {
  readonly noticeVersion: number;
  readonly updatedAt: string;
}

export interface Notice {
  readonly version: number;
  readonly hash: string;
  readonly controllerName: string;
  readonly purpose: string;
  readonly retentionDays: number;
  readonly grievance: { readonly name: string; readonly email: string };
  readonly collected: readonly string[];
  readonly rights: readonly string[];
}

/** Billing (ROADMAP §12). Amounts are paise. */
export interface BillingAccount {
  readonly mode: "prepaid" | "invoiced";
  readonly pricePaise: number;
  readonly credits: number;
  readonly legalName: string;
  readonly gstin: string | null;
  readonly stateCode: string | null;
  readonly address: string;
  readonly billingEmail: string | null;
  readonly updatedAt: string;
}

export type BuyerDetails = Pick<BillingAccount, "legalName" | "gstin" | "stateCode" | "address" | "billingEmail">;

export interface InvoiceSummary {
  readonly id: string;
  readonly number: string;
  readonly kind: "credits" | "usage" | "credit_note";
  /** For a credit note: the invoice it reduces. */
  readonly againstInvoice?: string | null;
  readonly paymentId: string | null;
  readonly period: string | null;
  readonly totalPaise: number;
  readonly issuedAt: string;
}

export interface TaxInvoice extends InvoiceSummary {
  readonly document: InvoiceDocument;
  /** The IRN and signed QR code from the Invoice Registration Portal, once recorded. */
  readonly eInvoice?: { readonly irn: string; readonly ackNo: string; readonly ackDate: string; readonly signedQr: string } | null;
}

export interface InvoiceDocument {
  readonly title: string;
  readonly number: string;
  readonly date: string;
  readonly supplier: { readonly legalName: string; readonly gstin: string; readonly address: string; readonly state: string; readonly stateCode: string };
  readonly buyer: { readonly legalName: string; readonly gstin: string | null; readonly address: string; readonly state: string | null; readonly stateCode: string | null };
  readonly placeOfSupply: { readonly code: string; readonly state: string };
  readonly reverseCharge: boolean;
  readonly lines: readonly { readonly description: string; readonly sac: string; readonly quantity: number; readonly ratePaise: number; readonly amountPaise: number }[];
  readonly taxablePaise: number;
  readonly taxes: readonly { readonly name: string; readonly ratePercent: number; readonly amountPaise: number }[];
  readonly totalPaise: number;
  readonly totalInWords: string;
  readonly note?: string;
  /** Section 194J: what the buyer deducts at source, and what is then payable. */
  readonly tds?: { readonly section: string; readonly ratePercent: number; readonly amountPaise: number; readonly netPayablePaise: number };
  /** A credit note: the invoice it reduces, and why. */
  readonly against?: { readonly number: string; readonly date: string };
  readonly reason?: string;
}

export interface BillingSummary {
  readonly account: BillingAccount | null;
  /** Payments: Razorpay orders, and quotations to pay by bank transfer (reference neft_…). */
  readonly payments: readonly { readonly id: string; readonly orderId: string; readonly paymentId: string | null; readonly credits: number; readonly amountPaise: number; readonly status: "created" | "paid"; readonly createdAt: string; readonly poNumber?: string | null }[];
  readonly history: readonly {
    readonly id: string;
    readonly delta: number;
    readonly reason: "purchase" | "attempt" | "grant" | "refund" | "payment_refund" | "refund_reversed";
    readonly attemptId: string | null;
    readonly paymentId: string | null;
    readonly note: string | null;
    readonly at: string;
  }[];
  readonly invoices: readonly InvoiceSummary[];
  readonly checkout: { readonly available: boolean; readonly keyId: string | null };
  /** A quotation can be had, to pay by bank transfer; absent from an older server. */
  readonly bankTransfer?: boolean;
  readonly supplier: { readonly legalName: string; readonly stateCode: string } | null;
}

export interface BillingOrder {
  readonly orderId: string;
  readonly keyId: string;
  readonly currency: "INR";
  readonly credits: number;
  readonly taxablePaise: number;
  readonly taxPaise: number;
  readonly amountPaise: number;
  readonly supplierName: string;
}

// --- practice sites (ROADMAP §15) ---------------------------------------------------

export interface LearnSettingsView {
  readonly config: LearnConfig;
  /** 0: never saved, the default. */
  readonly version: number;
  readonly updatedAt: string | null;
  readonly updatedBy: string | null;
}

export interface PracticeSiteSettings {
  readonly slug: string;
  readonly title: string;
  readonly welcome: string;
  readonly open: boolean;
}

export interface PracticeProblem {
  readonly id: string;
  readonly slug: string;
  readonly title: string;
  readonly question: Question;
  readonly difficulty: Difficulty;
  readonly tags: readonly string[];
  readonly editorial: string;
  /** The first hint, given free by the tutor in place of its own. */
  readonly hint: string;
  readonly fromBank: string | null;
  readonly position: number;
  readonly published: boolean;
  /** Kept for a stage test: never published, and in no contest, track or quiz. */
  readonly reserved?: boolean;
  readonly updatedAt: string;
  readonly submissions: number;
  readonly solvedBy: number;
}

export interface PracticeProblemPatch {
  readonly title?: string;
  readonly slug?: string;
  readonly difficulty?: Difficulty;
  readonly tags?: readonly string[];
  readonly editorial?: string;
  readonly hint?: string;
  readonly published?: boolean;
}

export interface PracticeContest {
  readonly id: string;
  readonly slug: string;
  readonly title: string;
  readonly description: string;
  readonly startsAt: string;
  readonly endsAt: string;
  readonly problemIds: readonly string[];
  readonly state: "upcoming" | "running" | "ended";
}

export interface PracticeContestDraft {
  readonly title: string;
  readonly description: string;
  readonly startsAt: string;
  readonly endsAt: string;
  readonly problemIds: readonly string[];
}

export interface PracticeLearner {
  readonly id: string;
  readonly name: string;
  readonly email: string;
  readonly joinedAt: string;
  readonly solved: number;
  readonly submissions: number;
  readonly lastActiveAt: string | null;
}

export interface PracticeSignIn {
  readonly requireVerified: boolean;
  /** Only people who say they are 18 or older. Not said by an older server. */
  readonly adultsOnly?: boolean;
  readonly google: { readonly enabled: boolean; readonly clientId: string | null; readonly secretSet: boolean };
  /** Register this with Google; null until the site has an address. */
  readonly redirectUri: string | null;
  /** This server sends mail: without it no confirmation links go out and learners cannot reset a password. Not said by an older server. */
  readonly mail?: boolean;
}

export interface PracticeSimilarSide {
  readonly learnerId: string;
  readonly name: string;
  readonly language: string;
  readonly source: string;
  readonly status: string;
  readonly submittedAt: string;
}

export interface PracticeSimilarity {
  readonly problem: { readonly id: string; readonly title: string };
  readonly compared: number;
  readonly pairs: readonly { readonly a: PracticeSimilarSide; readonly b: PracticeSimilarSide; readonly similarity: number; readonly shared: number }[];
}

export type AtsProvider = "lever" | "zoho_recruit" | "darwinbox";

export interface AtsConnector {
  readonly provider: AtsProvider;
  readonly label: string;
  readonly configured: boolean;
  readonly enabled: boolean;
  readonly settings: Record<string, unknown>;
  readonly credentialsSet: boolean;
}

export interface LtiPlatformInput {
  readonly name: string;
  readonly issuer: string;
  readonly clientId: string;
  readonly deploymentIds: readonly string[];
  readonly authLoginUrl: string;
  readonly authTokenUrl: string;
  readonly jwksUrl: string;
  readonly enabled?: boolean;
}

export interface LtiPlatform extends LtiPlatformInput {
  readonly id: string;
  readonly enabled: boolean;
  readonly tool: { readonly toolUrl: string; readonly loginUrl: string; readonly redirectUrl: string; readonly jwksUrl: string; readonly customParameters: string };
}

// --- prep (ROADMAP §16) ---------------------------------------------------------------

export interface PrepTrack {
  readonly id: string;
  readonly slug: string;
  readonly title: string;
  readonly description: string;
  readonly position: number;
  readonly published: boolean;
  readonly updatedAt: string;
  readonly modules: readonly {
    readonly id: string;
    readonly title: string;
    readonly position: number;
    readonly items: readonly { readonly id: string; readonly position: number; readonly problemId: string | null; readonly lessonId: string | null }[];
  }[];
}

export interface PrepTrackDraft {
  readonly title: string;
  readonly slug?: string;
  readonly description: string;
  readonly published: boolean;
  readonly modules: readonly { readonly title: string; readonly items: readonly ({ readonly problemId: string } | { readonly lessonId: string })[] }[];
}

export interface PrepLesson {
  readonly id: string;
  readonly slug: string;
  readonly title: string;
  readonly body: string;
  readonly videoUrl: string;
  readonly estMinutes: number;
  readonly published: boolean;
  readonly updatedAt: string;
}

export type PrepLessonDraft = Omit<PrepLesson, "id" | "slug" | "updatedAt"> & { readonly slug?: string };

export interface PlusSettings {
  readonly plusEnabled: boolean;
  readonly freeModules: number;
  readonly monthlyCredits: number;
  readonly tutorEnabled: boolean;
  /** The most the tutor and its helper in projects spend in a month, US dollars; null: none set, and neither answers. Absent from an older server. */
  readonly tutorCeilingUsd?: number | null;
  /** Days of free Plus each learner may start once; 0 for no trial. */
  readonly trialDays: number;
}

/** What learners' AI spent this month, in US dollars, and why it answers nobody now, if it does not. */
export interface TutorMonth {
  readonly spentUsd: number;
  readonly budgetUsd: number | null;
  readonly stop: "unset" | "ceiling" | "budget" | null;
}

export interface PlusProduct {
  readonly id: string;
  readonly title: string;
  readonly kind: "plus" | "company" | "credits" | "dsa";
  readonly days: number;
  readonly credits: number;
  readonly pricePaise: number;
  readonly active: boolean;
  readonly position: number;
}

/** Sahayak's eval scores against their targets: every score null before the first run. */
export interface TutorEvals {
  readonly recordedAt: string | null;
  readonly model: string | null;
  readonly flows: readonly {
    readonly flow: "hint" | "review" | "doubt";
    readonly version: string | null;
    readonly cases: number;
    readonly metrics: readonly { readonly id: string; readonly label: string; readonly target: number | null; readonly percent: number | null; readonly met: boolean | null }[];
  }[];
}

export interface PlusOrder {
  readonly id: string;
  readonly learnerId: string;
  readonly title: string;
  readonly days: number;
  readonly credits: number;
  readonly listPaise: number;
  readonly coupon: string | null;
  readonly discountPaise: number;
  readonly amountPaise: number;
  readonly taxPaise: number;
  /** The tax invoice's number, once paid. */
  readonly invoice: string | null;
  /** The credit note's number, once refunded. */
  readonly creditNote: string | null;
  readonly status: "created" | "paid" | "refunded";
  readonly createdAt: string;
  readonly paidAt: string | null;
  readonly refundedAt: string | null;
}

export interface PlusCoupon {
  readonly code: string;
  readonly kind: "percent" | "flat";
  /** A percentage, or paise off. */
  readonly value: number;
  readonly productId: string | null;
  readonly maxUses: number | null;
  readonly endsAt: string | null;
  readonly affiliate: string;
  readonly active: boolean;
  readonly createdAt: string;
  /** Paid orders only. */
  readonly uses: number;
  readonly revenuePaise: number;
  readonly discountPaise: number;
}

export type PlusCouponDraft = Omit<PlusCoupon, "createdAt" | "uses" | "revenuePaise" | "discountPaise">;

export interface PlusInvoice {
  readonly number: string;
  readonly issuedAt: string;
  readonly document: {
    readonly buyer: { readonly legalName: string; readonly gstin: string | null; readonly state: string | null };
    readonly placeOfSupply: { readonly state: string };
    readonly taxablePaise: number;
    readonly taxes: readonly { readonly name: string; readonly ratePercent: number; readonly amountPaise: number }[];
    readonly totalPaise: number;
  };
}

export interface PrepAnalytics {
  readonly from: string;
  readonly to: string;
  readonly funnel: { readonly signedUp: number; readonly startedPlan: number; readonly solvedOne: number; readonly usedTutor: number; readonly bought: number };
  readonly activation: { readonly cohort: number; readonly activated: number };
  readonly retention: { readonly d1: { readonly cohort: number; readonly returned: number }; readonly d7: { readonly cohort: number; readonly returned: number } };
  readonly days: readonly { readonly day: string; readonly active: number; readonly signups: number; readonly solves: number }[];
  readonly reminders: { readonly enabled: number; readonly sentInWindow: number };
}

export interface StarterPack {
  readonly name: "sql-starter" | "dsa-starter";
  readonly title: string;
  readonly description: string;
  readonly lessons: number;
  readonly problems: number;
  readonly imported: boolean;
}

/** One thing a content upload's gates found wrong. */
export interface ContentProblem {
  /** The gate that found it: schema, rules, duplicate, version, generator, reference, wrong, starter, solver, runner… */
  readonly gate: string;
  readonly message: string;
}

/** An item of a content upload: a problem's slug and a lesson's are kept apart. */
export interface ContentKey {
  readonly namespace: "problem" | "lesson";
  readonly slug: string;
}

export interface ContentUploadSummary {
  readonly id: string;
  readonly bundleId: string;
  readonly bundleVersion: number;
  readonly title: string;
  readonly fileName: string;
  readonly bytes: number;
  /** checking: items still wait for, or are on, the code runner. */
  readonly state: "checking" | "done";
  readonly createdBy: { readonly id: string; readonly name: string };
  readonly createdAt: string;
  readonly finishedAt: string | null;
  readonly counts: { readonly total: number; readonly pending: number; readonly checking: number; readonly passed: number; readonly failed: number; readonly skipped: number };
  /** Items of this upload whose version is live on Learn now. */
  readonly published: number;
}

export interface ContentUploadItem extends ContentKey {
  readonly position: number;
  /** dsa-problem, sql-problem, mcq, lesson, project or system-design. */
  readonly type: string;
  readonly version: number;
  readonly hash: string;
  readonly title: string;
  /** passed: kept as a draft. failed: not kept. skipped: this version and content are kept already. */
  readonly status: "pending" | "checking" | "passed" | "failed" | "skipped";
  readonly problems: readonly ContentProblem[];
  /** For the reviewer: what to look at, and what was not checked yet. */
  readonly warnings: readonly string[];
  readonly checkedAt: string | null;
  /**
   * The item's languages: its own first, then those it has a translation in (`["en", "hi-Latn"]`); empty when it could
   * not be read. The API always gives it (plan H3); optional for a report read before it did.
   */
  readonly languages?: readonly string[];
  /** What is kept under this slug now, whichever upload brought it. */
  readonly current: {
    readonly version: number;
    readonly hash: string;
    readonly state: "draft" | "published";
    readonly publishedVersion: number | null;
    readonly publishedHash: string | null;
    readonly uploadId: string;
  } | null;
}

export interface ContentUpload extends ContentUploadSummary {
  readonly manifest: unknown;
  /** What is wrong with the bundle as a whole. */
  readonly problems: readonly ContentProblem[];
  readonly items: readonly ContentUploadItem[];
}

export interface ContentPublished {
  readonly published: readonly (ContentKey & { readonly version: number })[];
  /** `code` when the publish rules refused it: a part Learn cannot show yet, a premium problem, a lesson's tier against its place. */
  readonly refused: readonly (ContentKey & { readonly message: string; readonly code?: "needs_platform" | "premium_unsupported" | "placement_tier" })[];
  /** The timed tests its manifest declares: in place now, and why each other one is left out. */
  readonly stageTests?: { readonly saved: readonly string[]; readonly warnings: readonly string[]; readonly retired?: readonly string[] };
}

export interface StaffCompany {
  readonly id: string;
  readonly slug: string;
  readonly name: string;
  readonly about: string;
  readonly reports: readonly {
    readonly id: string;
    readonly problemId: string;
    readonly problemTitle: string;
    readonly reportedOn: string;
    readonly source: "staff" | "experience";
    readonly experienceId: string | null;
  }[];
}

export interface StaffExperience {
  readonly id: string;
  readonly learnerId: string;
  readonly company: { readonly slug: string; readonly name: string };
  readonly role: string;
  readonly interviewed: string;
  readonly verdict: "offer" | "reject" | "waiting";
  readonly rounds: readonly { readonly kind: string; readonly asked: string; readonly problemSlugs: readonly string[]; readonly problems?: readonly { readonly slug: string; readonly title: string }[] }[];
  readonly tips: string;
  readonly author: string;
  /** held: three learners flagged it; out of their sight until staff decide. */
  readonly status: "pending" | "published" | "rejected" | "held";
  readonly votes: number;
  readonly at: string;
}

export interface FlaggedExperience {
  readonly experience: StaffExperience;
  readonly flags: readonly { readonly reason: "fake" | "offensive" | "wrong_company" | "other"; readonly note: string; readonly at: string }[];
}

export interface SuccessStory {
  readonly id: string;
  readonly learnerId: string;
  readonly company: string;
  readonly role: string;
  readonly story: string;
  readonly authorName: string;
  readonly status: "pending" | "published" | "rejected";
  readonly createdAt: string;
  readonly publishedAt: string | null;
}

export interface StoreItem {
  readonly id: string;
  readonly title: string;
  readonly description: string;
  readonly kind: "plus" | "coupon" | "digital" | "physical";
  readonly plusDays: number;
  /** For a coupon item: the share it takes off a Plus plan. */
  readonly couponPercent: number;
  /** How many one learner may buy in a calendar month; null for no such limit. */
  readonly perMonth: number | null;
  readonly priceCoins: number;
  /** Null: no limit. */
  readonly stock: number | null;
  readonly perLearner: number;
  readonly active: boolean;
  /** Its words in Hinglish; `line` is the description. */
  readonly translations: { readonly "hi-Latn"?: { readonly title: string; readonly line: string } | undefined };
  readonly version: number;
}
export type StoreItemDraft = Omit<StoreItem, "id" | "version"> & { readonly version?: number };

// --- campus licences (Prep blueprint F16) ------------------------------------------------

export interface Cohort {
  readonly id: string;
  readonly name: string;
  readonly plusDays: number;
  readonly createdBy: string;
  readonly createdAt: string;
}

/** A class (plan row 95): a cohort, its course, its tests and contests. */
export interface ClassSummary {
  readonly id: string;
  readonly name: string;
  readonly cohort: { readonly id: string; readonly name: string };
  readonly track: { readonly id: string; readonly title: string } | null;
  readonly tests: number;
  readonly contests: number;
  readonly createdAt: string;
}

export interface ClassOptions {
  readonly cohorts: readonly { readonly id: string; readonly name: string }[];
  readonly tracks: readonly { readonly id: string; readonly title: string }[];
  readonly contests: readonly { readonly id: string; readonly title: string; readonly startsAt: string }[];
  readonly exams: readonly { readonly id: string; readonly title: string }[];
}

export interface ClassSession {
  readonly id: string;
  readonly heldOn: string;
  readonly topic: string;
  readonly marks: Readonly<Record<string, boolean>>;
}

/** A student's lab record (plan row 96). */
export interface ClassLab {
  readonly class: { readonly id: string; readonly name: string; readonly course: string | null };
  readonly student: { readonly email: string; readonly name: string | null };
  readonly practicals: readonly {
    readonly problemId: string;
    readonly slug: string;
    readonly title: string;
    readonly module: string;
    readonly submission: { readonly language: string | null; readonly source: string; readonly passed: number; readonly total: number; readonly at: string } | null;
    readonly signedBy: string | null;
    readonly signedAt: string | null;
  }[];
}

/** A class's page: each student on a line. */
export interface ClassReport {
  readonly class: ClassSummary;
  readonly course: { readonly lessons: number; readonly problems: number };
  readonly tests: readonly { readonly examId: string; readonly title: string }[];
  readonly contests: readonly { readonly id: string; readonly title: string; readonly problems: number; readonly startsAt: string }[];
  readonly sessions: readonly { readonly id: string; readonly heldOn: string; readonly topic: string; readonly present: number; readonly marked: number }[];
  readonly students: readonly {
    readonly email: string;
    readonly name: string | null;
    readonly joined: boolean;
    readonly course: { readonly lessonsDone: number; readonly problemsSolved: number; readonly percent: number | null };
    readonly tests: Readonly<Record<string, number | null>>;
    readonly contests: Readonly<Record<string, number>>;
    readonly attendance: { readonly present: number; readonly of: number; readonly percent: number | null };
    readonly lastActiveAt: string | null;
  }[];
}

export interface CohortSummary extends Cohort {
  readonly members: number;
  readonly joined: number;
  readonly given: number;
  readonly active7: number;
  readonly solved: number;
}

export interface CohortImport {
  readonly rows: number;
  readonly added: number;
  readonly invalid: readonly { readonly line: number; readonly value: string }[];
  readonly duplicates: number;
  readonly already: number;
  readonly givenNow: number;
  readonly onSignup: number;
  readonly dryRun: boolean;
}

export interface CohortReport {
  readonly cohort: Cohort;
  readonly students: readonly {
    readonly email: string;
    readonly name: string | null;
    readonly joined: boolean;
    readonly verified: boolean;
    readonly plusUntil: string | null;
    readonly solved: number;
    readonly submissions: number;
    readonly lastActiveAt: string | null;
  }[];
}
