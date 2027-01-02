import { createHash, createHmac, randomBytes } from "node:crypto";
import {
  canonicalEmail,
  PROCTORING_PRESETS,
  anyContestCheck,
  attemptId as toAttemptId,
  canonicalize,
  candidateView,
  displayNameProblem,
  eligibilityOf,
  examId as toExamId,
  groupProblems,
  hasTests,
  limitsFor,
  normalDisplayName,
  presetOf,
  proctoringProblems,
  questionId as toQuestionId,
  sampleTests,
  verdictChar,
  verdictOf,
  CONTEST_QUESTION_ID,
  type CodeAnswer,
  type CodeQuestion,
  CONTEST_CHECK_IDS,
  contestChecksOf,
  type ContestChecks,
  type ContestGroup,
  type ContestState,
  type EligibilityRule,
  type CaseState,
  type IntegrityKind,
  type Exam,
  type OrgId,
  type ProctoringPolicy,
  type ProctoringPreset,
  type Question,
  type TestStatusName,
  type Timestamp,
  type VerdictCode,
} from "@parikshaa/core";
import {
  ContestSlugTaken,
  ContestFull,
  DisplayNameTaken,
  ExamFrozen,
  GuardianConsentRequired,
  GuardianRefused,
  Judging,
  StaleContest,
  practiceLearner,
  practiceStaff,
  staffScope,
  type ContestPaper,
  type ContestPatch,
  type ContestProblemRecord,
  type ContestRecord,
  type ContestSettings,
  type ContestSubmissionRecord,
  type IdentityStore,
  type InvitationStore,
  type Learner,
  type PracticeSite,
  type PracticeStore,
  type ProctorStore,
  type RegistrationRecord,
  type RegistrationState,
} from "@parikshaa/store";
import { RunnerUnavailable, type StopRule, type TestResult } from "@parikshaa/runner";
import type { AttemptClaims } from "./auth.js";
import { BoardCache, ioiPoints, liveRow, groupsPassed, standings, withLiveRow, type BoardProblem, type BoardSettings, type BoardSubmission, type Standing } from "./contest-board.js";
import { ContestError } from "./contest-errors.js";
import { ContestPapers, inOwnOrder, ownNumber, problemsInOrder, questionInOrder, withTests } from "./contest-papers.js";
import type { ContestStores } from "./contest-wiring.js";
import type { Mailer } from "./delivery.js";
import { CameraRequired, InvalidInvitation, OutsideWindow, type InvitationService } from "./invitation-service.js";
import { InviteCodes } from "./invite-codes.js";
import { OutsideNetwork, WaitingForStart, type LabService } from "./lab.js";
import { isPlainEmailAddress, nameForMail } from "./linear-text.js";
import { ConsentRequired, type Notice, type PrivacyService } from "./privacy.js";
import { needsCamera } from "./proctoring.js";
import { learnerMcqResult, type LearnerMcqResult } from "./contest-mcq-result.js";
import { AttemptError, MAX_EXTENSION_MINUTES, type CandidateRun, type ContestClock, type ExamService } from "./service.js";
import { RateLimiter } from "./rate-limit.js";
import { refusalOf, type Actor, type Permission } from "./staff-auth.js";
import { TestsUnavailable } from "./test-sets.js";

/**
 * A proctored coding contest (docs/learn/CONTEST.md §2, §5; lane C1a): an exam in contest mode with a row of its own,
 * set up from the console's Contests section, entered by a Learn learner through its lobby, and judged and ranked here.
 *
 * - **Setup (staff):** a draft and its exam; problems copied from the practice bank under fresh random ids, their tests
 *   and Hinglish statement with them, a published one refused in a rated contest; each problem checked against a
 *   reference; scheduling (checklist, privacy notice, reviewers), postponing, cancelling; registrations; disqualifying.
 * - **A learner:** the list and a brief, registering with a name for the board, the system check, a guardian's consent
 *   for a learner under 18 (§12.2), and entering: an invitation made for them and redeemed through the exam's own
 *   consent, camera and lab checks (InvitationService.redeem, `viaContest`).
 * - **The attempt:** the problems from the start alone, Run on samples, Submit judged on every test (stored ones too) in
 *   the judge's contest lane, fairly by attempt, stopping at the first failure in ICPC, within the attempt's judge
 *   budget, one at a time; what a verdict tells of the hidden tests is the contest's feedback, never a hidden test's
 *   input, output, time or memory (§5.5).
 * - **The board:** ICPC or IOI with a freeze, a learner's own row always live, cached a few seconds; publishing the
 *   results once every similarity pair and the identities that must be are decided.
 *
 * Every refusal is a {@link ContestError} (contest-errors.ts) or an exam's AttemptError with a contest's code. Nothing
 * here decides anyone's integrity: proctoring's signals are observations for people (integrity.ts, lane C1c).
 */

// --- constants -----------------------------------------------------------------------------------------------------------

/** A contest starts at least this long after it is scheduled (§2.2 step 6). */
export const SCHEDULE_LEAD_MS = 30 * 60_000;
/** An attempt's runner time in a contest (§5.3): past it, 429 judge_budget_spent. */
export const CONTEST_RUNNER_BUDGET_MS = 20 * 60_000;
/** A Submit's tests together may take this long, at most (§5.5: min(60 s, 2 × tests × timeMs)). */
export const SUBMIT_WALL_MS = 60_000;
/** How long a contest's clock (its start, a pause) is kept in this process (§4.2). */
export const CLOCK_KEEP_MS = 5_000;
/** Rows on a page of the board (§5.8). */
export const BOARD_PAGE = 100;
/** The learner's list, at most. */
const LIST_LIMIT = 100;
/** Invitations: a list up to INVITE_NOW is mailed before the request answers, a longer one after; INVITE_BATCH at a time; sent again by hand at most once per INVITE_GAP_MS. */
const INVITE_NOW = 50;
const INVITE_BATCH = 10;
const INVITE_GAP_MS = 10 * 60_000;

/** What sending a contest's invitations did: `queued` were still on their way when the request answered. */
export type InvitesSent = { readonly sent: number; readonly failed: number; readonly mailer: boolean; readonly queued: number };
/** The attempts whose runs' time one process keeps (a number each): a few contests' worth. */
const RUN_MS_KEPT = 20_000;
/** A guardian's link works this long (§12.2). */
export const GUARDIAN_LINK_MS = 48 * 60 * 60_000;

/** The time the lobby opens: the window's start. */
export const lobbyOpensAt = (c: Pick<ContestSettings, "startsAt" | "lobbyMinutes">): number => Date.parse(c.startsAt) - c.lobbyMinutes * 60_000;
/** The last moment a first entry is let in. */
export const lateEntryUntil = (c: Pick<ContestSettings, "startsAt" | "lateEntryMinutes">): number => Date.parse(c.startsAt) + c.lateEntryMinutes * 60_000;

/** A contest's question ids: `q_` and 22 random base64url characters, never a slug (§5.7). */
export const newQuestionId = (): string => `q_${randomBytes(17).toString("base64url").slice(0, 22)}`;

const sha256 = (text: string | Buffer): string => createHash("sha256").update(text).digest("hex");

/**
 * What a contest's problem row keeps beside its letter and points (exam_contest_problems.text_hi_latn): the English title
 * as copied (the exam's question has none), and the Hinglish overlay of its statement, never anything of its tests.
 */
export interface ProblemTexts {
  readonly title: string;
  readonly hiLatn: {
    readonly title: string;
    readonly stem: string;
    readonly inputFormat: string | null;
    readonly outputFormat: string | null;
    readonly constraints: string | null;
    readonly sampleExplanations: readonly (string | null)[];
  } | null;
}

const textsOf = (problem: ContestProblemRecord): ProblemTexts => {
  const raw = (problem.textHiLatn ?? {}) as Partial<ProblemTexts>;
  return { title: typeof raw.title === "string" ? raw.title : problem.letter, hiLatn: raw.hiLatn ?? null };
};

/** A contest's notice (contest-schemas.ts contestNoticeSchema): the organisation's, and its proctoring's lines (§7.3). */
export interface ContestNotice extends Notice {
  readonly contest: {
    readonly lines: readonly string[];
    readonly automatic: readonly string[];
    readonly hi: { readonly lines: readonly string[]; readonly automatic: readonly string[] };
  };
}

/**
 * The notice a contest asks agreement to, until lane C1c's contestNoticeOf (privacy.ts) is wired in its place
 * (contest-wiring.ts): the organisation's notice and no proctoring lines, hashed again over both, so a consent commits
 * to exactly what was shown. Null without the organisation's privacy settings.
 */
export function plainContestNotice(notice: Notice | null): ContestNotice | null {
  if (notice === null) return null;
  const { hash: _hash, ...body } = notice;
  const contest = { lines: [] as string[], automatic: [] as string[], hi: { lines: [] as string[], automatic: [] as string[] } };
  return { ...body, contest, hash: sha256(canonicalize({ ...body, contest })) };
}

// --- the service's shape ----------------------------------------------------------------------------------------------

export interface ContestServiceOptions {
  readonly stores: ContestStores;
  readonly exams: ExamService;
  readonly invitations: InvitationService;
  readonly invitationStore: InvitationStore;
  readonly lab: LabService;
  readonly practiceStore: PracticeStore;
  readonly identity: IdentityStore;
  readonly privacy: PrivacyService;
  readonly proctor: ProctorStore;
  readonly mailer: Mailer | null;
  readonly secret: string;
  readonly publicUrl: string;
  readonly now?: () => Timestamp;
  readonly newId?: () => string;
  /** The contest's notice from its policy (lane C1c's contestNoticeOf); {@link plainContestNotice} of the organisation's until then. */
  readonly notice?: (orgId: OrgId, policy: ProctoringPolicy, contest: ContestRecord) => Promise<ContestNotice | null>;
  /**
   * How soon a board is computed again after a verdict judged in this process (ms; {@link BoardCache}'s `changedMs`,
   * default 1 s). Tests that read the board right after a verdict give 0.
   */
  readonly boardChangedMs?: number;
  /** Whole-contest pauses (lane C1b's contest_pauses), for the board's minutes. None until given. */
  readonly pauses?: (orgId: OrgId, contestId: string) => Promise<readonly { readonly startedAt: number; readonly endedAt: number | null }[]>;
  /** The session lock's claim on entering (lane C1b, §5.9); null: claimed. Absent: no lock. */
  readonly claimDevice?: (
    orgId: OrgId,
    attemptId: string,
    device: { readonly deviceId: string; readonly ip: string; readonly userAgent: string },
    takeover: boolean,
  ) => Promise<{ readonly since: string; readonly lastSeenAt: string; readonly sameNetwork: boolean } | null>;
  /** Release an attempt's devices (a disqualification, lane C1b). */
  readonly releaseDevices?: (orgId: OrgId, attemptId: string, at: Date) => Promise<void>;
  /** An event the server observed (late_entry), counted as the rules read it (lane C1b); a row of its own until then. */
  readonly serverEvent?: (orgId: OrgId, attemptId: string, kind: "late_entry", detail: Readonly<Record<string, string | number | boolean>>) => Promise<void>;
  /**
   * The guardian's notice from the contest's policy and the organisation's privacy settings (lane C1c's
   * guardianNoticeOf, privacy.ts: it says what happens by itself and how many people review). Null, or absent: this
   * file's {@link guardianNoticeOf}.
   */
  readonly guardianNotice?: (orgId: OrgId, policy: ProctoringPolicy, contest: ContestRecord) => Promise<GuardianNoticeText | null>;
  /**
   * Of the attempts whose identity is looked at before a rated contest's results (the board's top, given, and the high
   * cases), those still waiting for a person (lane C1c's IntegrityService.identitiesPending: a contest that asks for no
   * identity photos waits only on photos taken all the same). Absent: every one of them waits for an identity review.
   */
  readonly identitiesPending?: (orgId: OrgId, contestId: string, topAttemptIds: readonly string[]) => Promise<readonly string[]>;
  /** How long an attempt's programs may run in all (§5.3). */
  readonly runnerBudgetMs?: number;
  /** The contests' clocks, shared with the exam service's contestClock (contest-wiring.ts): one cache, one forget. */
  readonly clocks?: ContestClocks;
  readonly warn?: (line: string) => void;
  /**
   * Whether the contest's own checks may be turned on for an organisation (Learn settings, `contestChecks`), and whether
   * this server can ask questions about code. Absent: none may.
   */
  readonly checksOn?: (orgId: OrgId) => Promise<{ readonly on: boolean; readonly codeQuestions: boolean }>;
}

/** A contest's board as {@link BoardCache} keeps it: the standings, and what its pages read beside them. */
interface BoardView {
  readonly standings: Standing[];
  readonly version: string;
  readonly problems: readonly ContestProblemRecord[];
  /** Display names by attempt, set-aside attempts included. */
  readonly names: ReadonlyMap<string, string>;
  readonly pauses: readonly { readonly startedAt: number; readonly endedAt: number | null }[];
}

/** A learner as the contest's learner routes know them. */
export interface LearnerAccess {
  readonly site: PracticeSite;
  readonly learner: Learner | null;
}

const notFound = () => new ContestError(404, "not_found", "No such contest");
const outsideNetwork = () => new ContestError(403, "outside_network", "This contest is taken from its lab's network only");

/** What a scheduled contest's editor may still change alone: its words, and the stamp that goes with any change. Everything else was agreed when it was scheduled. */
const WORDS_ALONE: ReadonlySet<string> = new Set(["seen", "title", "description"]);

/** A rated contest with a problem learners could have solved already (§5.2 #5). */
const problemPublic = (letters: readonly string[]) =>
  new ContestError(409, "problem_public", `${letters.join(", ")} ${letters.length === 1 ? "is" : "are"} published on Learn or in a practice contest: learners could have solved ${letters.length === 1 ? "it" : "them"} already. Use private problems, or make the contest unrated.`);

// --- the contest's clock (§4.2) ------------------------------------------------------------------------------------------

/**
 * When each contest exam's problems open and whether it is paused, from its contest's row, kept CLOCK_KEEP_MS in this
 * process: ExamService asks on every candidate request that names a question (its contestClock option), and the
 * contest's own changes (a postpone, a pause) forget it at once. A whole-contest pause from before the start holds the
 * problems back until it ends.
 */
export class ContestClocks {
  readonly #contests: ContestStores["contests"];
  readonly #now: () => number;
  readonly #kept = new Map<string, { readonly at: number; readonly clock: ContestClock | null }>();

  constructor(contests: ContestStores["contests"], now: () => number = () => Date.now()) {
    this.#contests = contests;
    this.#now = now;
  }

  async clock(orgId: OrgId, examId: string): Promise<ContestClock | null> {
    const key = `${orgId}\u0000${examId}`;
    const hit = this.#kept.get(key);
    const now = this.#now();
    if (hit !== undefined && now - hit.at < CLOCK_KEEP_MS) return hit.clock;
    const contest = await this.#contests.byExam(staffScope(orgId), examId);
    const clock = contest === null ? null : clockOf(contest);
    this.#kept.set(key, { at: now, clock });
    return clock;
  }

  forget(orgId: OrgId, examId: string): void {
    this.#kept.delete(`${orgId}\u0000${examId}`);
  }
}

// --- the service ------------------------------------------------------------------------------------------------------------

export class ContestService {
  readonly #o: ContestServiceOptions;
  readonly #now: () => Timestamp;
  readonly #newId: () => string;
  readonly #codes: InviteCodes;
  readonly #boards: BoardCache<BoardView>;
  readonly #clocks: ContestClocks;
  /** When each contest's invitations were last sent again by hand (`orgId:contestId`), for INVITE_GAP_MS. */
  readonly #invitedAt = new Map<string, number>();
  readonly #budget: number;
  readonly #papers: ContestPapers;
  /**
   * Runs' runner time per attempt, in this process (§5.3): a Run leaves no row (attempt_code_counters keeps counts, not
   * time), so its time is kept here and added to the submissions' (contest_submissions.runner_ms). Across processes each
   * keeps its own; the submissions' part, the bulk of it, holds everywhere.
   */
  readonly #runMs = new Map<string, number>();

  /** Wrong start PINs, per registration: a few at once for a slip of the hand, then one a minute. */
  readonly #wrongPins: RateLimiter;

  /** Each released problem's practice page by letter (learn-contests.ts sets it): a result links them once results are out. */
  released: ((orgId: OrgId, contestId: string) => Promise<ReadonlyMap<string, string>>) | null = null;

  constructor(options: ContestServiceOptions) {
    this.#o = options;
    this.#now = options.now ?? (() => Date.now());
    this.#newId = options.newId ?? (() => crypto.randomUUID());
    this.#codes = new InviteCodes(options.secret);
    this.#wrongPins = new RateLimiter({ perSecond: 1 / 60, burst: 10 }, this.#now);
    this.#papers = new ContestPapers({ store: options.stores.checks });
    this.#budget = options.runnerBudgetMs ?? CONTEST_RUNNER_BUDGET_MS;
    this.#clocks = options.clocks ?? new ContestClocks(options.stores.contests, this.#now);
    this.#boards = new BoardCache<BoardView>(options.boardChangedMs === undefined ? {} : { changedMs: options.boardChangedMs });
  }

  get #contests() {
    return this.#o.stores.contests;
  }

  // --- the contest's clock (§4.2) ---------------------------------------------------------------------------------------------

  /**
   * When an exam's problems open and whether its contest is paused, kept 5 s in this process (ExamService asks on every
   * candidate request that names a question). A whole-contest pause from before the start holds the problems back
   * until it ends. Null: no contest for the exam.
   */
  clock(orgId: OrgId, examId: string): Promise<ContestClock | null> {
    return this.#clocks.clock(orgId, examId);
  }

  /** Forget a contest's clock at once (a postpone, a pause, a resume): nobody waits 5 s to see it. */
  forgetClock(orgId: OrgId, examId: string): void {
    this.#clocks.forget(orgId, examId);
  }

  // --- staff: the contest ------------------------------------------------------------------------------------------------------

  #scope(actor: Actor) {
    return staffScope(actor.orgId);
  }

  /** Refuse unless the actor may (routes ask first; asked again here, as ExamService does). */
  #require(actor: Actor, permission: Permission): void {
    const refusal = refusalOf(actor, permission);
    if (refusal !== null) throw new ContestError(403, refusal.error, refusal.message);
  }

  async #get(actor: Actor, id: string): Promise<ContestRecord> {
    const contest = await this.#contests.get(this.#scope(actor), id);
    if (contest === null) throw notFound();
    return contest;
  }

  async #exam(orgId: OrgId, contest: ContestRecord): Promise<Exam> {
    const exam = await this.#o.exams.contestExam(orgId, toExamId(contest.examId));
    if (exam === null) throw new ContestError(404, "not_found", "The contest's exam is missing");
    return exam;
  }

  async list(actor: Actor, filter: { readonly state?: ContestState | undefined } = {}) {
    this.#require(actor, "contest:read");
    const rows = await this.#contests.summaries(this.#scope(actor), filter.state === undefined ? {} : { state: filter.state });
    return {
      contests: rows.map((c) => ({
        id: c.id,
        slug: c.slug,
        title: c.title,
        state: c.state,
        startsAt: c.startsAt,
        endsAt: c.endsAt,
        preset: c.preset,
        rated: c.rated,
        visibility: c.visibility,
        problems: c.problems,
        registered: c.registered,
        openCases: c.openCases,
        pausedAt: c.pausedAt,
      })),
    };
  }

  async get(actor: Actor, id: string) {
    this.#require(actor, "contest:read");
    return this.#view(actor.orgId, await this.#get(actor, id));
  }

  /** A new contest, a draft, and its exam in contest mode with no window yet (§2.2). */
  async create(actor: Actor, draft: ContestDraftInput) {
    this.#require(actor, "content:edit");
    const settings = withDefaults(draft);
    const policy = draft.proctoring ?? PROCTORING_PRESETS[draft.preset === "custom" ? "strict" : draft.preset];
    refuseSettings(settings, policy);
    await this.#refuseChecks(actor.orgId, undefined, settings.checks);
    // Asked before the exam is made, so a taken address leaves no exam behind (the store's unique index still decides).
    if ((await this.#contests.bySlugForStaff(this.#scope(actor), draft.slug)) !== null) throw new ContestError(409, "slug_taken", "Another contest already has that address");
    const id = this.#newId();
    const examId = `contest-${id}`;
    await this.#o.exams.saveContestExam(actor.orgId, examOf(examId, settings, policy, []), { draft: true });
    let contest: ContestRecord;
    try {
      contest = await this.#contests.create(this.#scope(actor), { ...settings, preset: presetOf(policy), id, examId, slug: draft.slug, createdBy: actor.id });
    } catch (error) {
      if (error instanceof ContestSlugTaken) throw new ContestError(409, "slug_taken", "Another contest already has that address");
      throw error;
    }
    await this.#o.exams.recordAudit(actor, "contest.created", id, { slug: draft.slug, title: settings.title, preset: contest.preset });
    return this.#view(actor.orgId, contest);
  }

  /**
   * Change a contest (§5.2 #4). Once scheduled everything but its title and description needs content:publish; once its lobby has opened
   * (an attempt exists) nothing that changes its exam may change (409 exam_frozen).
   */
  async update(actor: Actor, id: string, patch: ContestPatchInput, ip: string) {
    this.#require(actor, "content:edit");
    const before = await this.#get(actor, id);
    if (before.state !== "draft" && before.state !== "scheduled") throw new ContestError(409, "invalid_state", `A ${before.state} contest's settings do not change`);
    const { seen, labNetworks, startTogether, proctoring, ...rest } = patch;
    const sensitive = Object.entries(patch).some(([k, v]) => v !== undefined && !WORDS_ALONE.has(k));
    if (before.state === "scheduled" && sensitive) this.#require(actor, "content:publish");
    const exam = await this.#exam(actor.orgId, before);
    const policy = proctoring ?? exam.policy.proctoring ?? PROCTORING_PRESETS.strict;
    const merged: ContestSettings = { ...before, ...definedOf(rest), ...(proctoring === undefined ? {} : { preset: presetOf(proctoring) }) };
    refuseSettings(merged, policy);
    if (rest.checks !== undefined && !sameChecks(rest.checks, before.checks)) {
      await this.#refuseChecks(actor.orgId, before.checks, rest.checks);
      if (before.state === "scheduled" && this.#now() >= lobbyOpensAt(before)) throw new ContestError(409, "problems_locked", "The lobby has opened: what each candidate is given no longer changes");
    }
    // Made rated: its problems are asked again what addProblems asks of a rated contest's (§5.2 #5).
    if (merged.rated && !before.rated) {
      const letters = await this.#publicLetters(actor.orgId, id, await this.#contests.problems(this.#scope(actor), id), exam);
      if (letters.length > 0) throw problemPublic(letters);
    }
    if (before.state === "scheduled" && Date.parse(merged.startsAt) !== Date.parse(before.startsAt) && this.#now() >= lobbyOpensAt(before)) {
      throw new ContestError(409, "lobby_open", "The lobby has opened: move the start with Postpone");
    }
    const changedExam = proctoring !== undefined || merged.startsAt !== before.startsAt || merged.endsAt !== before.endsAt || merged.lobbyMinutes !== before.lobbyMinutes || merged.title !== before.title;
    if (changedExam) {
      try {
        await this.#o.exams.saveContestExam(actor.orgId, { ...exam, title: merged.title, policy: { ...exam.policy, durationMs: durationOf(merged), proctoring: policy } }, { draft: before.state === "draft" });
      } catch (error) {
        if (error instanceof ExamFrozen) throw new ContestError(409, "exam_frozen", "Someone has entered the lobby: the contest's exam no longer changes");
        throw error;
      }
    }
    let after: ContestRecord;
    try {
      after = await this.#contests.update(this.#scope(actor), id, seen, { ...definedOf(rest), ...(proctoring === undefined ? {} : { preset: presetOf(proctoring) }) } as ContestPatch);
    } catch (error) {
      if (error instanceof StaleContest) throw new ContestError(409, "stale", "Someone else changed this contest since you opened it: reload it");
      throw error;
    }
    if (labNetworks !== undefined || startTogether !== undefined) {
      const lab = await this.#o.lab.settingsOf(actor.orgId, before.examId);
      await this.#o.lab.setSystem(actor, before.examId, { networks: labNetworks ?? lab.networks, startTogether: startTogether ?? lab.startTogether }, ip);
    }
    if (after.state === "scheduled" && (after.startsAt !== before.startsAt || after.endsAt !== before.endsAt || after.lobbyMinutes !== before.lobbyMinutes)) {
      await this.#o.invitations.setWindowSystem(actor.orgId, after.examId, windowOf(after));
      this.forgetClock(actor.orgId, after.examId);
    }
    await this.#o.exams.recordAudit(actor, "contest.changed", id, { before: settingsOf(before), after: settingsOf(after) });
    // Addresses added to a scheduled contest's list are invited now, each once: those already on it were at scheduling.
    if (after.state === "scheduled" && after.eligibility.kind === "list") {
      const had = new Set(before.eligibility.kind === "list" ? before.eligibility.emails.map(normalEmail) : []);
      const added = after.eligibility.emails.filter((e) => !had.has(normalEmail(e)));
      if (added.length > 0) {
        await this.#invite(actor, after, added, { added: added.length });
      }
    }
    return this.#view(actor.orgId, after);
  }

  /** A check is turned on only where Learn's settings allow them, and questions about code only where this server can ask them. */
  async #refuseChecks(orgId: OrgId, before: ContestChecks | undefined, next: ContestChecks | undefined): Promise<void> {
    if (next === undefined || !CONTEST_CHECK_IDS.some((id) => next[id] && before?.[id] !== true)) return;
    const may = await this.checksAllowed(orgId);
    if (!may.on) throw new ContestError(409, "checks_off", "Contest checks are off for this site: turn them on in Learn settings, Features");
    if (next.codeQuestions && before?.codeQuestions !== true && !may.codeQuestions) throw new ContestError(409, "code_questions_off", "This server cannot ask questions about code yet");
  }

  /** Which of the checks the wizard may offer an organisation. */
  async checksAllowed(orgId: OrgId): Promise<{ readonly on: boolean; readonly codeQuestions: boolean }> {
    return (await this.#o.checksOn?.(orgId)) ?? { on: false, codeQuestions: false };
  }

  /** What an attempt was given (contest-papers.ts); null for a contest with none of its checks on. */
  #paper(orgId: OrgId, contest: ContestRecord, attemptId: string, problems: readonly ContestProblemRecord[]): Promise<ContestPaper | null> {
    return this.#papers.of(orgId, contest, attemptId, { problems, exam: () => this.#exam(orgId, contest) });
  }

  // --- staff: problems ------------------------------------------------------------------------------------------------------------

  /** Nothing about the problems changes once the lobby has opened (§5.7): the exam is frozen then. */
  #refuseProblemChange(contest: ContestRecord): void {
    if (contest.state !== "draft" && contest.state !== "scheduled") throw new ContestError(409, "problems_locked", "The contest has begun: its problems no longer change");
    if (contest.state === "scheduled" && this.#now() >= lobbyOpensAt(contest)) throw new ContestError(409, "problems_locked", "The lobby has opened: the problems no longer change");
  }

  /**
   * Copy practice problems in (§5.2 #5): each under a fresh random id, its tests (stored ones by reference) and Hinglish
   * statement with it, its AI assistant off. A rated contest refuses a published problem, or one in a practice contest
   * (409 problem_public): learners could have solved it already without a penalty. A letter given without a problem
   * changes that letter's points and groups.
   */
  async addProblems(actor: Actor, id: string, items: readonly { readonly problemId?: string | undefined; readonly letter: string; readonly points: number; readonly groups?: readonly ContestGroup[] | undefined }[]) {
    this.#require(actor, "content:edit");
    this.#require(actor, "content:read");
    const contest = await this.#get(actor, id);
    this.#refuseProblemChange(contest);
    const scope = this.#scope(actor);
    const exam = await this.#exam(actor.orgId, contest);
    const existing = new Map((await this.#contests.problems(scope, id)).map((p) => [p.letter, p]));
    const ids = items.flatMap((i) => (i.problemId === undefined ? [] : [i.problemId]));
    const sources = new Map((await this.#o.practiceStore.problemsByIds(practiceStaff(actor.orgId), ids, { withTranslations: true })).map((p) => [p.id, p]));
    const inPracticeContests = new Set((await this.#o.practiceStore.contests(practiceStaff(actor.orgId))).flatMap((c) => c.problemIds));
    const letters = new Set<string>();
    let questions = [...exam.questions];
    const rows: ContestProblemRecord[] = [];
    for (const item of items) {
      if (letters.has(item.letter)) throw new ContestError(422, "invalid", `Letter ${item.letter} is given twice`);
      letters.add(item.letter);
      const before = existing.get(item.letter);
      if (item.problemId === undefined) {
        if (before === undefined) throw new ContestError(422, "problem_required", `Letter ${item.letter} has no problem yet: choose one from the practice bank`);
        rows.push(this.#withPoints(before, item.points, item.groups ?? before.groups, questions));
        continue;
      }
      const source = sources.get(item.problemId);
      if (source === undefined) throw new ContestError(404, "not_found", `No practice problem ${item.problemId}`);
      if (source.reserved === true) throw new ContestError(409, "reserved", `${source.title} is reserved for a stage test: learners meet it only there`, { problemId: source.id });
      if (source.question.kind !== "code") throw new ContestError(422, "not_code", `${source.title} is not answered in code`);
      if (contest.rated && (source.published || inPracticeContests.has(source.id))) {
        throw new ContestError(409, "problem_public", `${source.title} is published or in a practice contest: learners could have solved it already. Use a private problem, or make the contest unrated.`, { problemId: source.id });
      }
      if (!hasTests(source.question)) throw new ContestError(422, "no_tests", `${source.title} has no tests`);
      const qid = toQuestionId(newQuestionId());
      const { aiAssist: _ai, ...question } = source.question;
      const copied: CodeQuestion = { ...question, id: qid, maxScore: item.points };
      if (before !== undefined) questions = questions.filter((q) => q.id !== before.questionId);
      questions.push(copied);
      const overlay = source.translations?.["hi-Latn"];
      const texts: ProblemTexts = {
        title: source.title,
        hiLatn:
          overlay === undefined
            ? null
            : {
                title: overlay.title,
                stem: overlay.stem,
                inputFormat: overlay.inputFormat ?? null,
                outputFormat: overlay.outputFormat ?? null,
                constraints: overlay.constraints ?? null,
                sampleExplanations: sampleTests(copied).map((t) => overlay.tests?.[t.id] ?? null),
              },
      };
      const groups = item.groups ?? [];
      this.#refuseGroups(groups, testCount(copied), item.points);
      rows.push({
        letter: item.letter,
        questionId: qid,
        sourceProblemId: source.id,
        sourceStamp: source.updatedAt,
        points: item.points,
        groups,
        checkedAt: null,
        textHiLatn: texts as unknown as Readonly<Record<string, unknown>>,
        position: before?.position ?? letterPosition(item.letter),
      });
    }
    // Every problem's points are its question's marks.
    const pointsOf = new Map(rows.map((r) => [r.questionId, r.points]));
    questions = questions.map((q) => (pointsOf.has(q.id) ? { ...q, maxScore: pointsOf.get(q.id)! } : q));
    await this.#saveExam(actor.orgId, contest, { ...exam, questions });
    for (const row of rows) await this.#contests.putProblem(scope, id, row);
    await this.#o.exams.recordAudit(actor, "contest.problems_changed", id, { put: rows.map((r) => ({ letter: r.letter, from: r.sourceProblemId, points: r.points })) });
    return this.#view(actor.orgId, contest);
  }

  #withPoints(before: ContestProblemRecord, points: number, groups: readonly ContestGroup[], questions: readonly Question[]): ContestProblemRecord {
    const question = questions.find((q) => q.id === before.questionId);
    if (question !== undefined && question.kind === "code") this.#refuseGroups(groups, testCount(question), points);
    return { ...before, points, groups };
  }

  #refuseGroups(groups: readonly ContestGroup[], tests: number, points: number): void {
    const problems = groupProblems(groups, tests, points);
    if (problems.length > 0) throw new ContestError(422, "invalid_groups", problems[0]!.message, { problems });
  }

  async #saveExam(orgId: OrgId, contest: ContestRecord, exam: Exam): Promise<void> {
    try {
      await this.#o.exams.saveContestExam(orgId, exam, { draft: contest.state === "draft" });
    } catch (error) {
      if (error instanceof ExamFrozen) throw new ContestError(409, "problems_locked", "Someone has entered the lobby: the problems no longer change");
      throw error;
    }
  }

  async setProblem(actor: Actor, id: string, letter: string, patch: { readonly points?: number | undefined; readonly groups?: readonly ContestGroup[] | undefined; readonly position?: number | undefined }) {
    this.#require(actor, "content:edit");
    const contest = await this.#get(actor, id);
    this.#refuseProblemChange(contest);
    const scope = this.#scope(actor);
    const problem = (await this.#contests.problems(scope, id)).find((p) => p.letter === letter);
    if (problem === undefined) throw new ContestError(404, "not_found", `No problem ${letter}`);
    const exam = await this.#exam(actor.orgId, contest);
    const points = patch.points ?? problem.points;
    const next = { ...this.#withPoints(problem, points, patch.groups ?? problem.groups, exam.questions), position: patch.position ?? problem.position };
    if (points !== problem.points) await this.#saveExam(actor.orgId, contest, { ...exam, questions: exam.questions.map((q) => (q.id === problem.questionId ? { ...q, maxScore: points } : q)) });
    await this.#contests.putProblem(scope, id, next);
    await this.#o.exams.recordAudit(actor, "contest.problems_changed", id, { letter, points: next.points, groups: next.groups.length, position: next.position });
    return this.#view(actor.orgId, contest);
  }

  async removeProblem(actor: Actor, id: string, letter: string): Promise<void> {
    this.#require(actor, "content:edit");
    const contest = await this.#get(actor, id);
    this.#refuseProblemChange(contest);
    const scope = this.#scope(actor);
    const problem = (await this.#contests.problems(scope, id)).find((p) => p.letter === letter);
    if (problem === undefined) throw new ContestError(404, "not_found", `No problem ${letter}`);
    const exam = await this.#exam(actor.orgId, contest);
    await this.#saveExam(actor.orgId, contest, { ...exam, questions: exam.questions.filter((q) => q.id !== problem.questionId) });
    await this.#contests.removeProblem(scope, id, letter);
    await this.#o.exams.recordAudit(actor, "contest.problems_changed", id, { removed: letter });
  }

  /**
   * Run a reference solution on every test of a problem, in the judge (§5.2 #8): every test passing marks it checked.
   * Optional: scheduling does not ask for it (a problem with tests is enough). Staff see each test's status, time and memory.
   */
  async checkProblem(actor: Actor, id: string, letter: string, answer: CodeAnswer) {
    this.#require(actor, "content:read");
    const contest = await this.#get(actor, id);
    const problem = (await this.#contests.problems(this.#scope(actor), id)).find((p) => p.letter === letter);
    if (problem === undefined) throw new ContestError(404, "not_found", `No problem ${letter}`);
    const judged = await this.#o.exams.judgeContest(actor.orgId, toExamId(contest.examId), toQuestionId(problem.questionId), answer, { key: `check:${id}`, stop: null });
    if (!judged.result.compiled) {
      return { compiled: false, compileOutput: judged.result.compileOutput, verdict: "compile_error" as const, passed: 0, total: judged.tests.length, cases: [], checkedAt: null };
    }
    const byId = new Map(judged.result.tests.map((t) => [t.id, t]));
    const cases = judged.tests.map((t, i) => {
      const r = byId.get(t.id);
      return { number: i + 1, status: r?.status ?? "not_run", timeMs: r?.timeMs ?? null, memoryKb: r?.memoryKb ?? null };
    });
    const passed = cases.filter((c) => c.status === "passed").length;
    const verdict = verdictOf({ compiled: true, statuses: judged.result.tests.map((t) => t.status), total: judged.tests.length }, false);
    let checkedAt: string | null = null;
    if (passed === judged.tests.length) {
      const at = new Date(this.#now());
      await this.#contests.markChecked(this.#scope(actor), id, letter, at);
      checkedAt = at.toISOString();
    }
    return { compiled: true, compileOutput: null, verdict, passed, total: judged.tests.length, cases, checkedAt };
  }

  /** The start PIN for the invigilator's screen (a classroom's), and whether the contest asks for it. */
  async startPin(actor: Actor, id: string) {
    this.#require(actor, "contest:read");
    const contest = await this.#get(actor, id);
    const exam = await this.#exam(actor.orgId, contest);
    return { pin: startPinOf(this.#o.secret, contest.id), required: exam.policy.proctoring?.startPin === true };
  }

  // --- staff: scheduling ------------------------------------------------------------------------------------------------------------

  /**
   * The letters whose practice problem is published on Learn, or in a practice contest: learners could have solved them
   * already, so a rated contest does not take them (409 problem_public).
   */
  async #publicLetters(orgId: OrgId, contestId: string, problems: readonly ContestProblemRecord[], exam: Exam): Promise<string[]> {
    const mcqs = await this.#contests.mcqSources(staffScope(orgId), contestId);
    const asked = exam.questions.filter((q) => q.kind === "mcq").flatMap((q, i) => (mcqs.has(q.id) ? [{ name: `question ${i + 1}`, source: mcqs.get(q.id)! }] : []));
    const ids = [...problems.flatMap((p) => (p.sourceProblemId === null ? [] : [p.sourceProblemId])), ...asked.map((q) => q.source)];
    if (ids.length === 0) return [];
    const [sources, practiceContests, inSets] = await Promise.all([this.#o.practiceStore.problemsByIds(practiceStaff(orgId), ids), this.#o.practiceStore.contests(practiceStaff(orgId)), this.#o.practiceStore.askedInSets(practiceStaff(orgId), asked.map((q) => q.source))]);
    const published = new Set(sources.filter((p) => p.published).map((p) => p.id));
    const inContests = new Set(practiceContests.flatMap((c) => c.problemIds));
    const seen = (id: string) => published.has(id) || inContests.has(id);
    return [...problems.filter((p) => p.sourceProblemId !== null && seen(p.sourceProblemId)).map((p) => p.letter), ...asked.filter((q) => seen(q.source) || inSets.has(q.source)).map((q) => q.name)];
  }

  /** What scheduling needs, item by item (§2.2 step 6). */
  async #checklist(orgId: OrgId, contest: ContestRecord, problems: readonly ContestProblemRecord[], exam: Exam) {
    const items: { item: string; ok: boolean; message: string }[] = [];
    const add = (item: string, ok: boolean, message: string) => items.push({ item, ok, message });
    // contest CB: MCQs count as questions too, so a contest of MCQs alone may be scheduled.
    const mcqs = exam.questions.filter((q) => q.kind === "mcq").length;
    add("problems", problems.length + mcqs > 0, problems.length + mcqs > 0 ? `${problems.length} problem(s)${mcqs > 0 ? `, ${mcqs} MCQ(s)` : ""}` : "Add at least one problem or MCQ");
    // Asked again here: the contest may have been made rated, or a source published, since its problems were added.
    const publicLetters = contest.rated ? await this.#publicLetters(orgId, contest.id, problems, exam) : [];
    add(
      "problems_private",
      publicLetters.length === 0,
      publicLetters.length === 0 ? (contest.rated ? "No problem is published on Learn or in a practice contest" : "Unrated: problems may be public") : `${publicLetters.join(", ")} published on Learn or in a practice contest: use private problems, or make the contest unrated`,
    );
    // A problem with tests is enough (owner, 16 Dec): a reference run is optional, never a gate.
    const byQuestion = new Map(exam.questions.map((q) => [q.id as string, q]));
    const untested = problems.filter((p) => {
      const q = byQuestion.get(p.questionId);
      return q?.kind === "code" && testCount(q) === 0;
    }).map((p) => p.letter);
    add("problems_tested", untested.length === 0, untested.length === 0 ? "Every problem has tests" : `${untested.join(", ")} has no tests: add tests to the problem first`);
    const ahead = Date.parse(contest.startsAt) - this.#now() >= SCHEDULE_LEAD_MS;
    add("start_ahead", ahead || contest.state !== "draft", ahead ? "The start is at least 30 minutes away" : "The start must be at least 30 minutes away");
    const offered = new Set(exam.questions.flatMap((q) => (q.kind === "code" ? [q.language, ...(q.languages ?? [])] : [])));
    const missing = contest.languages.filter((l) => exam.questions.some((q) => q.kind === "code" && ![q.language, ...(q.languages ?? [])].includes(l)));
    add("languages", contest.languages.some((l) => offered.has(l)) || problems.length === 0, missing.length === 0 ? "Every problem takes the contest's languages" : `Some problems do not take ${[...new Set(missing)].join(", ")}`);
    const notice = await this.#o.privacy.noticeFor(orgId);
    add("privacy_notice", notice !== null, notice !== null ? "The organisation's privacy notice is set" : "Set the organisation's privacy notice (Settings → Privacy) first");
    const reviewers = await this.#contests.reviewers(staffScope(orgId));
    add("reviewers", !contest.rated || reviewers.ready >= reviewers.min, `${reviewers.ready} of ${reviewers.min} reviewer(s) with two-step sign-in`);
    add("judge", this.#o.exams.judgeStats() !== null, this.#o.exams.judgeStats() !== null ? "The judge is set up" : "No code runner is set up on this server");
    add("feedback", !(contest.rated && contest.feedback === "all_verdicts"), contest.rated && contest.feedback === "all_verdicts" ? "A rated contest does not tell every test's letter" : "What a Submit tells is safe");
    // How far the other sets of hidden tests have come: told, never a gate (a problem without them has one set for everyone).
    if (contest.checks?.hiddenNumbers === true) {
      const made = await this.#o.stores.checks.ownTests(staffScope(orgId), contest.id);
      const states = problems.map((p) => made.get(p.questionId)?.state ?? "waiting");
      const count = (...of: string[]) => states.filter((s) => of.includes(s)).length;
      add("own_tests", true, `Different hidden tests: ready for ${count("ready")} problem(s), being made for ${count("waiting", "making")}, one set for everyone in ${count("none")}. They are made until the lobby opens`);
    }
    // A start PIN is one code for the whole contest: without the room's network it can be texted out of the room.
    if (exam.policy.proctoring?.startPin === true) {
      const lab = await this.#o.lab.settingsOf(orgId, contest.examId);
      add("room_network", lab.networks.length > 0, lab.networks.length > 0 ? "Entry only from the room's network" : "Add the room's network: the start PIN alone can be shared outside the room");
    }
    return items;
  }

  /** Schedule (§5.2 #10): registration opens, and the exam's window is set from the lobby's opening to the end. */
  async schedule(actor: Actor, id: string) {
    this.#require(actor, "content:publish");
    const contest = await this.#get(actor, id);
    if (contest.state !== "draft") throw new ContestError(409, "invalid_state", `The contest is ${contest.state}`);
    const problems = await this.#contests.problems(this.#scope(actor), id);
    const exam = await this.#exam(actor.orgId, contest);
    const checklist = await this.#checklist(actor.orgId, contest, problems, exam);
    const failed = (item: string) => checklist.find((c) => c.item === item)?.ok === false;
    if (failed("privacy_notice")) throw new ContestError(409, "privacy_notice_missing", "Set the organisation's privacy notice first: entering asks agreement to it", { missing: checklist.filter((c) => !c.ok) });
    if (failed("reviewers")) throw new ContestError(409, "reviewers_missing", "Fewer people may decide cases than the organisation's number of reviewers", { missing: checklist.filter((c) => !c.ok) });
    if (failed("feedback")) throw new ContestError(422, "feedback_leaks_tests", "A rated contest does not tell every test's letter: choose another feedback");
    if (failed("problems_private")) throw new ContestError(409, "problem_public", checklist.find((c) => c.item === "problems_private")!.message, { missing: checklist.filter((c) => !c.ok) });
    if (checklist.some((c) => !c.ok)) throw new ContestError(409, "not_ready", "The contest is not ready to schedule", { missing: checklist.filter((c) => !c.ok) });
    await this.#saveExam(actor.orgId, contest, { ...exam, policy: { ...exam.policy, durationMs: durationOf(contest) } });
    await this.#o.invitations.setWindowSystem(actor.orgId, contest.examId, windowOf(contest));
    const moved = await this.#contests.move(this.#scope(actor), id, "draft", "scheduled", actor.id, new Date(this.#now()));
    if (moved === null) throw new ContestError(409, "stale", "The contest changed while it was being scheduled");
    this.forgetClock(actor.orgId, contest.examId);
    await this.#o.exams.recordAudit(actor, "contest.scheduled", id, { startsAt: moved.startsAt, endsAt: moved.endsAt });
    if (moved.eligibility.kind === "list") await this.#invite(actor, moved, moved.eligibility.emails, { scheduled: true });
    return this.#view(actor.orgId, moved);
  }

  /** Back to a draft, while nobody has registered (§5.2 #11). */
  async unschedule(actor: Actor, id: string) {
    this.#require(actor, "content:publish");
    const contest = await this.#get(actor, id);
    if (contest.state !== "scheduled") throw new ContestError(409, "invalid_state", `The contest is ${contest.state}`);
    const counts = await this.#contests.registrationCounts(this.#scope(actor), id);
    if (counts.registered + counts.disqualified + counts.withdrawn > 0) throw new ContestError(409, "has_registrations", "People have registered: cancel or postpone it instead");
    const moved = await this.#contests.move(this.#scope(actor), id, "scheduled", "draft", actor.id, new Date(this.#now()));
    if (moved === null) throw new ContestError(409, "stale", "The contest changed meanwhile");
    this.forgetClock(actor.orgId, contest.examId);
    await this.#o.exams.recordAudit(actor, "contest.unscheduled", id);
    return this.#view(actor.orgId, moved);
  }

  /**
   * Cancel before it starts (§5.2 #12); those registered are told. Once its lobby has opened, the attempts made there are
   * closed too: the clock never opens a cancelled contest's problems (clockOf) and its attempt routes refuse it, and each
   * attempt is voided with the reason, its invitation revoked and its device released, so nothing of it stays live.
   */
  async cancel(actor: Actor, id: string, reason: string) {
    this.#require(actor, "content:publish");
    const contest = await this.#get(actor, id);
    if (contest.state !== "draft" && contest.state !== "scheduled") throw new ContestError(409, "invalid_state", `A ${contest.state} contest is not cancelled; end it instead`);
    if (contest.state === "scheduled" && this.#now() >= Date.parse(contest.startsAt)) throw new ContestError(409, "invalid_state", "The contest has started: end it instead");
    const moved = await this.#contests.move(this.#scope(actor), id, contest.state, "cancelled", actor.id, new Date(this.#now()), reason);
    if (moved === null) throw new ContestError(409, "stale", "The contest changed meanwhile");
    this.forgetClock(actor.orgId, contest.examId);
    const closed = await this.#closeLobby(actor, moved, reason);
    const told = await this.#tell(actor.orgId, moved, `Cancelled: ${moved.title}`, `${moved.title} has been cancelled.\n\n${reason}`);
    await this.#o.exams.recordAudit(actor, "contest.cancelled", id, { reason, told, attemptsVoided: closed.voided, notClosed: closed.failed });
    return this.#view(actor.orgId, moved);
  }

  /** A cancelled contest's lobby closed: its open attempts voided (reason given), devices released, invitations revoked. */
  async #closeLobby(actor: Actor, contest: ContestRecord, reason: string): Promise<{ voided: number; failed: number }> {
    const at = new Date(this.#now());
    let voided = 0;
    let failed = 0;
    for (let page = 1; ; page++) {
      const { rows } = await this.#contests.registrations(this.#scope(actor), contest.id, { page, size: 500 });
      for (const r of rows) {
        try {
          if (r.attemptId !== null && r.attemptState === "in_progress") {
            await this.#o.exams.voidAttempt(actor, toAttemptId(r.attemptId), `${contest.title} was cancelled: ${reason}`, { viaContest: true });
            voided += 1;
          }
          if (r.attemptId !== null) await this.#o.releaseDevices?.(actor.orgId, r.attemptId, at);
          if (r.invitationId !== null) await this.#o.invitations.revokeSystem(actor.orgId, r.invitationId);
        } catch (error) {
          failed += 1;
          this.#o.warn?.(`A cancelled contest's attempt ${r.attemptId ?? r.id} was not closed: ${error instanceof Error ? error.message : String(error)}`);
        }
      }
      if (rows.length < 500) break;
    }
    return { voided, failed };
  }

  /**
   * Move a scheduled contest later (§5.2 #80, §5.7): its start, end, registration's close and window; attempts made in the
   * lobby get the minutes too; the clock forgets at once; those registered are told.
   */
  async postpone(actor: Actor, id: string, minutes: number, reason: string) {
    this.#require(actor, "content:publish");
    const contest = await this.#get(actor, id);
    if (contest.state !== "scheduled") throw new ContestError(409, "invalid_state", `Only a scheduled contest is postponed; this one is ${contest.state}`);
    if (this.#now() >= Date.parse(contest.startsAt)) throw new ContestError(409, "invalid_state", "The contest has started: extend it instead");
    const moved = await this.#contests.postpone(this.#scope(actor), id, minutes, actor.id, new Date(this.#now()));
    if (moved === null) throw new ContestError(409, "stale", "The contest changed meanwhile");
    await this.#o.invitations.setWindowSystem(actor.orgId, moved.examId, windowOf(moved));
    this.forgetClock(actor.orgId, moved.examId);
    // Attempts made in the lobby get the minutes too; an extension is at most MAX_EXTENSION_MINUTES, a postponement up to
    // a day, so a long one is given in parts (each its own time_extended on the attempt's chain).
    const extended = { extended: 0, failed: [] as { attemptId: string; message: string }[] };
    for (let left = minutes; left > 0; left -= MAX_EXTENSION_MINUTES) {
      const part = await this.#o.exams.extendOpen(actor, toExamId(moved.examId), Math.min(left, MAX_EXTENSION_MINUTES), `Contest postponed: ${reason}`, { viaContest: true });
      extended.extended = Math.max(extended.extended, part.extended);
      extended.failed.push(...part.failed);
    }
    if (extended.failed.length > 0) this.#o.warn?.(`A postponed contest's lobby attempts were not all given the time: ${extended.failed.map((f) => `${f.attemptId}: ${f.message}`).join("; ")}`);
    const told = await this.#tell(actor.orgId, moved, `New time: ${moved.title}`, `${moved.title} now starts at ${ist(moved.startsAt)} (IST), ${minutes} minutes later.\n\n${reason}`);
    await this.#o.exams.recordAudit(actor, "contest.postponed", id, { minutes, reason, startsAt: moved.startsAt, extended: extended.extended, notExtended: extended.failed.length, told });
    return this.#view(actor.orgId, moved);
  }

  /**
   * Invite a scheduled list-contest's addresses again (the console's Send again): every address on its list, mailed once
   * each (best effort). The contest shows in Learn to each of them once they sign in with that address, mailed or not.
   */
  async sendInvites(actor: Actor, id: string): Promise<InvitesSent> {
    this.#require(actor, "content:publish");
    const contest = await this.#get(actor, id);
    if (contest.state !== "scheduled") throw new ContestError(409, "invalid_state", `Invitations go out for a scheduled contest; this one is ${contest.state}`);
    if (contest.eligibility.kind !== "list") throw new ContestError(409, "not_a_list", "Only a contest for a list of addresses sends invitations");
    // Once per contest every INVITE_GAP_MS: repeated clicks do not mail the whole list again and again.
    const key = `${actor.orgId}:${id}`;
    const last = this.#invitedAt.get(key);
    const now = this.#now();
    if (last !== undefined && now - last < INVITE_GAP_MS) {
      const minutes = Math.ceil((INVITE_GAP_MS - (now - last)) / 60_000);
      throw new ContestError(429, "invites_too_soon", `Invitations were sent a moment ago: try again in ${minutes} minute${minutes === 1 ? "" : "s"}`, { retryAfterMinutes: minutes });
    }
    this.#invitedAt.set(key, now);
    return this.#invite(actor, contest, contest.eligibility.emails, { again: true });
  }

  /**
   * Email each address its invitation (audited as contest.invited when done). A short list is sent before this returns;
   * a long one (over INVITE_NOW addresses) is sent after, in the background, so a schedule or a save never waits on
   * thousands of emails: `queued` says how many are on their way.
   */
  async #invite(actor: Actor, contest: ContestRecord, emails: readonly string[], detail: Readonly<Record<string, unknown>>): Promise<InvitesSent> {
    if (this.#o.mailer === null) return { sent: 0, failed: 0, mailer: false, queued: 0 };
    const unique = [...new Map(emails.map((e) => [normalEmail(e), e.trim()])).values()];
    const send = async () => {
      const done = await this.#mailInvites(actor.orgId, contest, unique);
      await this.#o.exams.recordAudit(actor, "contest.invited", contest.id, { ...detail, invited: done.sent, notInvited: done.failed });
      return done;
    };
    if (unique.length <= INVITE_NOW) return { ...(await send()), mailer: true, queued: 0 };
    void send().catch((error: unknown) => this.#o.warn?.(`Sending a contest's invitations failed: ${error instanceof Error ? error.message : String(error)}`));
    return { sent: 0, failed: 0, mailer: true, queued: unique.length };
  }

  /**
   * Email each address its invitation: the contest, its time in IST and its link on the organisation's practice site.
   * Best effort: a failed address is counted and warned of, never fatal. INVITE_BATCH at a time.
   */
  async #mailInvites(orgId: OrgId, contest: ContestRecord, emails: readonly string[]): Promise<{ sent: number; failed: number }> {
    const mailer = this.#o.mailer;
    if (mailer === null) return { sent: 0, failed: 0 };
    const site = await this.#o.practiceStore.siteOf(orgId);
    const base = this.#o.publicUrl.replace(/\/$/, "");
    const link = site === null ? base : `${base}/practice/${encodeURIComponent(site.slug)}/contest/${encodeURIComponent(contest.slug)}`;
    const text = [
      `You are invited to ${contest.title}.`,
      `It starts at ${ist(contest.startsAt)} (IST) and ends at ${ist(contest.endsAt)} (IST).`,
      `Sign in with this email address to see it in your contests and register:\n${link}`,
      "If you did not expect this, you can ignore this email.",
    ].join("\n\n");
    let sent = 0;
    let failed = 0;
    for (let i = 0; i < emails.length; i += INVITE_BATCH) {
      await Promise.all(
        emails.slice(i, i + INVITE_BATCH).map(async (to) => {
          try {
            await mailer.send(emailOf(to, `Invitation: ${contest.title}`, text));
            sent += 1;
          } catch (error) {
            failed += 1;
            this.#o.warn?.(`A contest invitation failed: ${error instanceof Error ? error.message : String(error)}`);
          }
        }),
      );
    }
    return { sent, failed };
  }

  /** Email those registered (best effort: the contest's page says the same). How many were told. */
  async #tell(orgId: OrgId, contest: ContestRecord, subject: string, text: string): Promise<number> {
    const mailer = this.#o.mailer;
    if (mailer === null) return 0;
    let told = 0;
    for (let page = 1; ; page++) {
      const { rows } = await this.#contests.registrations(staffScope(orgId), contest.id, { page, size: 500, state: "registered" });
      for (const r of rows) {
        try {
          await mailer.send(emailOf(r.learnerEmail, subject, `${text}\n\n${this.#o.publicUrl.replace(/\/$/, "")}`));
          told += 1;
        } catch (error) {
          this.#o.warn?.(`A contest's email to a registrant failed: ${error instanceof Error ? error.message : String(error)}`);
        }
      }
      if (rows.length < 500) break;
    }
    return told;
  }

  // --- staff: registrations -------------------------------------------------------------------------------------------------------

  async registrations(actor: Actor, id: string, query: { readonly page?: number | undefined; readonly state?: RegistrationState | undefined }) {
    this.#require(actor, "contest:read");
    const contest = await this.#get(actor, id);
    const page = query.page ?? 1;
    const scope = this.#scope(actor);
    const [{ rows, total }, counts] = await Promise.all([
      this.#contests.registrations(scope, contest.id, { page, size: 100, ...(query.state === undefined ? {} : { state: query.state }) }),
      this.#contests.registrationCounts(scope, contest.id),
    ]);
    return {
      registrations: rows.map((r) => ({
        id: r.id,
        learnerId: r.learnerId,
        learnerName: r.learnerName,
        learnerEmail: r.learnerEmail,
        displayName: r.displayName,
        state: r.state,
        adultDeclared: r.adultDeclared,
        birthYear: r.birthYear,
        guardian: r.adultDeclared ? ("none" as const) : (r.guardianState ?? "none"),
        guardianAskAgain: !r.adultDeclared && r.guardianState === "refused" && r.guardianAskAgain,
        eligibilityBasis: r.eligibilityBasis,
        registeredAt: r.registeredAt,
        withdrawnAt: r.withdrawnAt,
        checkedAt: r.checkedAt,
        checkResult: r.checkResult,
        attemptId: r.attemptId,
        attemptState: r.attemptState,
        device: r.device === null ? null : { state: r.device.state, lastSeenAt: r.device.lastSeenAt },
        // The address as it was is sealed under the attempt's key (lane C1b opens it for attempt:review); the HMAC's
        // first six characters tell two registrations on one address apart without saying it.
        ip: r.device === null ? null : r.device.ipHmac.slice(0, 6),
        disqualifiedBy: r.disqualifiedBy,
        disqualifiedAt: r.disqualifiedAt,
        disqualifiedReason: r.disqualifiedReason,
      })),
      total,
      page,
      counts,
    };
  }

  /**
   * Disqualify (§5.2 #14): the registration first, so every request of theirs is refused from that moment (the session
   * lock reads it), then the attempt voided, the invitation revoked and the device released.
   */
  async disqualify(actor: Actor, id: string, registrationId: string, reason: string): Promise<void> {
    this.#require(actor, "attempt:void");
    const contest = await this.#get(actor, id);
    const scope = this.#scope(actor);
    const registration = await this.#contests.registrationById(scope, registrationId);
    if (registration === null || registration.contestId !== contest.id) throw new ContestError(404, "not_found", "No such registration");
    const at = new Date(this.#now());
    if (!(await this.#contests.disqualify(scope, registrationId, actor.id, reason, at))) throw new ContestError(409, "invalid_state", "Already disqualified");
    if (registration.attemptId !== null) {
      try {
        await this.#o.exams.voidAttempt(actor, toAttemptId(registration.attemptId), `Disqualified from ${contest.title}: ${reason}`, { viaContest: true });
      } catch (error) {
        if (!(error instanceof AttemptError && error.code === "invalid_state")) throw error;
      }
      await this.#o.releaseDevices?.(actor.orgId, registration.attemptId, at);
    }
    if (registration.invitationId !== null) await this.#o.invitations.revokeSystem(actor.orgId, registration.invitationId);
    this.#boards.forget(`${contest.id}:`);
    await this.#o.exams.recordAudit(actor, "contest.disqualified", contest.id, { registrationId, attemptId: registration.attemptId, reason });
  }

  /**
   * Let a learner whose guardian refused ask once more (§12.2): whoever may set a registration aside decides it too. The
   * next refusal stands again.
   */
  async letGuardianBeAsked(actor: Actor, id: string, registrationId: string): Promise<void> {
    this.#require(actor, "attempt:void");
    const contest = await this.#get(actor, id);
    const scope = this.#scope(actor);
    const registration = await this.#contests.registrationById(scope, registrationId);
    if (registration === null || registration.contestId !== contest.id) throw new ContestError(404, "not_found", "No such registration");
    const request = registration.state !== "registered" || registration.adultDeclared ? null : await this.#contests.allowGuardianAgain(scope, registrationId, actor.id, new Date(this.#now()));
    if (request === null) throw new ContestError(409, "nothing_refused", "No guardian's refusal stands for this registration");
    await this.#o.exams.recordAudit(actor, "contest.guardian_ask_again", contest.id, { registrationId, request });
  }

  // --- staff: board, submissions, judge ----------------------------------------------------------------------------------------------

  async staffBoard(actor: Actor, id: string, page = 1) {
    this.#require(actor, "contest:read");
    const board = await this.#wholeBoard(actor.orgId, await this.#get(actor, id));
    const { rows, ...rest } = board;
    return { ...rest, rows: rows.slice((page - 1) * BOARD_PAGE, page * BOARD_PAGE), page };
  }

  /**
   * The whole unfrozen board as staff see it, every row with who set aside and why: the downloads' board.csv and
   * board.xlsx (lane C5a's ExportWiring.board, contest-wiring.ts). The route that calls it asks for the permission.
   */
  async exportBoard(orgId: OrgId, id: string) {
    const contest = await this.#contests.get(staffScope(orgId), id);
    if (contest === null) throw notFound();
    const { total: _total, version: _version, ...board } = await this.#wholeBoard(orgId, contest, true);
    return board;
  }

  async #wholeBoard(orgId: OrgId, contest: ContestRecord, fresh = false) {
    const id = contest.id;
    const scope = staffScope(orgId);
    const entrants = await this.#contests.entrants(scope, id);
    const { standings: board, version, problems } = await this.#board(orgId, contest, null, fresh);
    const byAttempt = new Map(entrants.map((e) => [e.attemptId, e]));
    const afterEnd = await this.#contests.afterEndCounts(scope, id);
    const counted = board.map((s) => {
      const e = byAttempt.get(s.attemptId);
      return {
        rank: s.rank,
        attemptId: s.attemptId,
        displayName: e?.displayName ?? "",
        learnerName: e?.learnerName ?? "",
        learnerEmail: e?.learnerEmail ?? "",
        solved: s.solved,
        penalty: s.penalty,
        score: s.score,
        lastSolveMinute: s.lastSolveMinute,
        cells: s.cells,
        setAside: null,
        setAsideReason: null,
        afterEnd: afterEnd.get(s.attemptId) ?? 0,
      };
    });
    const aside = entrants
      .filter((e) => e.setAside !== null)
      .map((e) => ({
        rank: null,
        attemptId: e.attemptId,
        displayName: e.displayName,
        learnerName: e.learnerName,
        learnerEmail: e.learnerEmail,
        solved: 0,
        penalty: contest.scoring === "icpc" ? 0 : null,
        score: contest.scoring === "ioi" ? 0 : null,
        lastSolveMinute: null,
        cells: [],
        setAside: e.setAside,
        setAsideReason: e.setAsideReason,
        afterEnd: afterEnd.get(e.attemptId) ?? 0,
      }));
    const all = [...counted, ...aside];
    return {
      scoring: contest.scoring,
      rated: contest.rated,
      version,
      problems: problems.map((p) => ({ letter: p.letter, points: p.points })),
      rows: all,
      total: all.length,
    };
  }

  /**
   * A contest's board, everyone's standing (set-aside attempts left out), frozen from `frozenFrom` for all but the
   * viewer, with what its pages need beside it (the problems, the names, the pauses). Kept per contest and view by
   * {@link BoardCache}: computed once however many candidates ask, at most once a second while verdicts come in here,
   * never more than 5 s old (§5.8). `fresh`: computed now (publishing, the downloads).
   */
  async #board(orgId: OrgId, contest: ContestRecord, frozenFrom: number | null, fresh = false): Promise<BoardView> {
    const key = `${contest.id}:${frozenFrom ?? "live"}:${contest.updatedAt}`;
    const compute = async (): Promise<BoardView> => {
      const scope = staffScope(orgId);
      const [v, pauses, problems, entrants, rows] = await Promise.all([
        this.#contests.boardVersion(scope, contest.id),
        this.#o.pauses?.(orgId, contest.id) ?? Promise.resolve([]),
        this.#contests.problems(scope, contest.id),
        this.#contests.entrants(scope, contest.id),
        this.#contests.boardRows(scope, contest.id),
      ]);
      const attemptIds = entrants.filter((e) => e.setAside === null).map((e) => e.attemptId);
      return {
        standings: standings({ problems: boardProblems(problems), settings: boardSettings(contest, pauses), attemptIds, rows: rows.map(boardSubmission), frozenFrom }),
        version: `${v.maxSeq}.${v.judged}.${v.voided}.${v.setAside}.${v.verdicts}.${pauses.length}.${contest.updatedAt}`,
        problems,
        names: new Map(entrants.map((e) => [e.attemptId, e.displayName])),
        pauses,
      };
    };
    return fresh ? this.#boards.fresh(key, compute) : this.#boards.get(key, compute);
  }

  async submissions(actor: Actor, id: string, filter: { readonly after?: number | undefined; readonly letter?: string | undefined; readonly attemptId?: string | undefined; readonly limit?: number | undefined }) {
    this.#require(actor, "attempt:review");
    await this.#get(actor, id);
    const scope = this.#scope(actor);
    const [rows, entrants] = await Promise.all([this.#contests.submissions(scope, id, definedOf(filter)), this.#contests.entrants(scope, id)]);
    const names = new Map(entrants.map((e) => [e.attemptId, e.displayName]));
    return { submissions: rows.map((s) => staffSubmission(s, names.get(s.attemptId) ?? "")) };
  }

  /** One submission: its code from the ledger, and every test that ran with its time and memory (staff). */
  async submission(actor: Actor, id: string, submissionId: string) {
    this.#require(actor, "attempt:review");
    const contest = await this.#get(actor, id);
    const scope = this.#scope(actor);
    const s = await this.#contests.submission(scope, submissionId);
    if (s === null || s.contestId !== contest.id) throw new ContestError(404, "not_found", "No such submission");
    const entrants = await this.#contests.entrants(scope, id);
    const code = await this.#o.exams.contestSource(actor.orgId, toAttemptId(s.attemptId), toQuestionId(s.questionId), Date.parse(s.at), s.codeSha256);
    const exam = await this.#exam(actor.orgId, contest);
    const question = exam.questions.find((q) => q.id === s.questionId);
    const samples = question?.kind === "code" ? sampleTests(question).length : 0;
    const letters = s.verdicts ?? "";
    const cases = [...letters].map((letter, i) => ({
      number: i + 1,
      // The judge's tests are in order, the samples first (TestSets keeps a problem's set so).
      visible: i < samples,
      status: STATUS_OF[letter] ?? letter,
      timeMs: s.timesMs?.[i] ?? null,
      memoryKb: null,
    }));
    return { ...staffSubmission(s, entrants.find((e) => e.attemptId === s.attemptId)?.displayName ?? ""), source: code?.source ?? "", cases };
  }

  async judgeStats(actor: Actor, id: string) {
    this.#require(actor, "contest:read");
    await this.#get(actor, id);
    const stats = this.#o.exams.judgeStats();
    const recent = await this.#contests.submissions(this.#scope(actor), id, { limit: 2000 });
    const now = this.#now();
    const window = recent.filter((s) => now - Date.parse(s.at) <= 5 * 60_000);
    const pending = recent.filter((s) => s.verdict === "pending");
    const waits = window.filter((s) => s.judgedAt !== null).map((s) => Date.parse(s.judgedAt!) - Date.parse(s.at)).sort((a, b) => a - b);
    return {
      concurrency: stats?.concurrency ?? 0,
      running: stats?.running ?? 0,
      waiting: stats?.waiting ?? {},
      served: stats?.served ?? {},
      refused: stats?.refused ?? 0,
      pending: pending.length,
      oldestPendingAt: pending.length === 0 ? null : pending.map((s) => s.at).sort()[0]!,
      submissionsPerSecond: Math.round((window.length / 300) * 100) / 100,
      verdictP95Ms: waits.length === 0 ? null : waits[Math.min(waits.length - 1, Math.floor(waits.length * 0.95))]!,
    };
  }

  async voidSubmission(actor: Actor, id: string, submissionId: string, reason: string): Promise<void> {
    this.#require(actor, "attempt:void");
    const contest = await this.#get(actor, id);
    const s = await this.#contests.submission(this.#scope(actor), submissionId);
    if (s === null || s.contestId !== contest.id) throw new ContestError(404, "not_found", "No such submission");
    if (!(await this.#contests.voidSubmission(this.#scope(actor), submissionId, actor.id, reason, new Date(this.#now())))) throw new ContestError(409, "invalid_state", "Already voided");
    this.#boards.forget(`${contest.id}:`);
    await this.#o.exams.recordAudit(actor, "contest.submission_voided", contest.id, { submissionId, attemptId: s.attemptId, letter: s.letter, reason });
  }

  /**
   * Judge a problem's submissions again (§5.2 #9): back to pending, then judged in turn, after this answers. `full`
   * runs every test, without stopping at the first failure.
   */
  async rejudge(actor: Actor, id: string, letter: string, options: { readonly reason: string; readonly submissionId?: string | undefined; readonly full?: boolean | undefined }) {
    this.#require(actor, "content:publish");
    const contest = await this.#get(actor, id);
    const scope = this.#scope(actor);
    const rows = (
      options.submissionId === undefined
        ? await this.#contests.submissions(scope, id, { letter, limit: 5000 })
        : [await this.#contests.submission(scope, options.submissionId)].filter((s): s is ContestSubmissionRecord => s !== null && s.letter === letter && s.contestId === id)
    ).filter((s) => s.voidedAt === null);
    await this.#o.exams.recordAudit(actor, "contest.rejudged", id, { letter, reason: options.reason, queued: rows.length, full: options.full === true });
    // One at a time, oldest first: an attempt has one submission in the judge at most (contest_submissions_one_pending),
    // so each goes back to pending only when its turn comes; one pending already (the judge was busy) is judged as it is.
    void (async () => {
      let left = 0;
      for (const s of [...rows].sort((a, b) => a.seq - b.seq)) {
        try {
          if (s.verdict !== "pending" && !(await this.#contests.requeue(scope, s.id))) {
            left += 1; // another of the attempt's is in the judge: its verdict stays as it was
            continue;
          }
          this.#boards.changed(`${id}:`);
          if (!(await this.judgePending(actor.orgId, contest, s, { full: options.full === true }))) left += 1;
        } catch (error) {
          left += 1;
          this.#o.warn?.(`A rejudge failed: ${error instanceof Error ? error.message : String(error)}`);
        }
      }
      if (left > 0) this.#o.warn?.(`A rejudge of ${contest.slug} ${letter} left ${left} submission(s) to the sweep or as they were`);
    })();
    return { queued: rows.length };
  }

  /**
   * Judge one pending submission from its code in the ledger (a rejudge, or one the judge was too busy for; the sweep
   * calls it, lane C1b). False when it stays pending (the judge still busy).
   */
  async judgePending(orgId: OrgId, contest: ContestRecord, s: ContestSubmissionRecord, options: { readonly full?: boolean } = {}): Promise<boolean> {
    const scope = staffScope(orgId);
    const code = await this.#o.exams.contestSource(orgId, toAttemptId(s.attemptId), toQuestionId(s.questionId), Date.parse(s.at), s.codeSha256);
    const problem = (await this.#contests.problems(scope, contest.id)).find((p) => p.letter === s.letter);
    if (code === null || problem === undefined) {
      await this.#contests.setVerdict(scope, s.id, judgeErrorVerdict(new Date(this.#now())));
      return true;
    }
    const exam = await this.#exam(orgId, contest);
    const question = exam.questions.find((q) => q.id === s.questionId) as CodeQuestion | undefined;
    if (question === undefined) return false;
    try {
      const paper = await this.#paper(orgId, contest, s.attemptId, await this.#contests.problems(scope, contest.id));
      const judged = await this.#o.exams.judgeQuestion(orgId, withTests(question, await this.#papers.testsFor(orgId, contest, problem, paper)), code, {
        key: s.attemptId,
        stop: options.full === true ? { wallMs: SUBMIT_WALL_MS } : stopRuleOf(contest, problem, question, code.language, testCount(question)),
      });
      await this.#contests.setVerdict(scope, s.id, verdictRow(contest, problem, judged, new Date(this.#now())));
      this.#boards.changed(`${contest.id}:`);
      return true;
    } catch (error) {
      if (error instanceof TestsUnavailable) {
        // Its tests cannot be read: a judge's error (not counted on the board), left to a rejudge, never pending for ever (§5.5.1).
        await this.#contests.setVerdict(scope, s.id, judgeErrorVerdict(new Date(this.#now())));
        this.#boards.changed(`${contest.id}:`);
        this.#o.warn?.(`A contest submission's tests could not be read (${contest.slug} ${s.letter}): ${error.message}`);
        return true;
      }
      if (error instanceof RunnerUnavailable) return false;
      throw error;
    }
  }

  /** The board's top and the high cases whose identity no person has reviewed yet (when no {@link ContestServiceOptions.identitiesPending}). */
  async #identitiesWaiting(scope: ReturnType<typeof staffScope>, id: string, top: readonly string[]): Promise<readonly string[]> {
    const high = await this.#contests.highCaseAttempts(scope, id);
    const due = [...new Set([...top, ...high])];
    const reviewed = await this.#contests.identitiesReviewed(scope, due);
    return due.filter((a) => !reviewed.has(a));
  }

  /** The guardian's notice: lane C1c's when wired and the organisation has its privacy settings, else this file's. */
  async #guardianNotice(orgId: OrgId, contest: ContestRecord, policy: ProctoringPolicy): Promise<GuardianNoticeText> {
    return (await this.#o.guardianNotice?.(orgId, policy, contest)) ?? guardianNoticeOf(contest, policy);
  }

  // --- staff: publishing the results (§5.2 #38) ---------------------------------------------------------------------------------------

  async publishResults(actor: Actor, id: string) {
    this.#require(actor, "content:publish");
    const contest = await this.#get(actor, id);
    if (contest.state !== "ended" && contest.state !== "reviewing") throw new ContestError(409, "invalid_state", `Results are published once the contest has ended; it is ${contest.state}`);
    const scope = this.#scope(actor);
    const pending = await this.#contests.pendingPairs(scope, id);
    if (pending > 0) throw new ContestError(409, "pairs_pending", `${pending} similarity pair(s) wait for a decision`, { pending });
    if (contest.rated) {
      const { standings: board } = await this.#board(actor.orgId, contest, null, true);
      const top = board.filter((s) => s.rank <= contest.identityReviewTop).map((s) => s.attemptId);
      const waiting = this.#o.identitiesPending !== undefined ? await this.#o.identitiesPending(actor.orgId, id, top) : await this.#identitiesWaiting(scope, id, top);
      if (waiting.length > 0) throw new ContestError(409, "identities_pending", `${waiting.length} identity review(s) are due before results are published`, { attemptIds: waiting.slice(0, 200) });
    }
    const at = new Date(this.#now());
    let current = contest;
    if (current.state === "ended") {
      const moved = await this.#contests.move(scope, id, "ended", "reviewing", actor.id, at);
      if (moved === null) throw new ContestError(409, "stale", "The contest changed meanwhile");
      current = moved;
    }
    const published = await this.#contests.move(scope, id, "reviewing", "published", actor.id, at);
    if (published === null) throw new ContestError(409, "stale", "The contest changed meanwhile");
    this.#boards.forget(`${id}:`);
    await this.#o.exams.recordAudit(actor, "contest.results_published", id, {});
    return this.#view(actor.orgId, published);
  }

  // --- staff: the contest as the console shows it ----------------------------------------------------------------------------------------

  async #view(orgId: OrgId, contest: ContestRecord) {
    const scope = staffScope(orgId);
    const [problems, exam, counts, lab, reviewers] = await Promise.all([
      this.#contests.problems(scope, contest.id),
      this.#exam(orgId, contest),
      this.#contests.registrationCounts(scope, contest.id),
      this.#o.lab.settingsOf(orgId, contest.examId),
      this.#contests.reviewers(scope),
    ]);
    const own = contest.checks?.hiddenNumbers === true ? await this.#o.stores.checks.ownTests(scope, contest.id) : null;
    const checklist = contest.state === "draft" ? await this.#checklist(orgId, contest, problems, exam) : [];
    const questions = new Map(exam.questions.map((q) => [q.id as string, q]));
    return {
      ...settingsOf(contest),
      checks: contestChecksOf(contest.checks),
      proctoring: exam.policy.proctoring ?? PROCTORING_PRESETS.strict,
      id: contest.id,
      examId: contest.examId,
      slug: contest.slug,
      state: contest.state,
      lab: { networks: [...lab.networks], startTogether: lab.startTogether },
      pausedAt: contest.pausedAt,
      lobbyOpensAt: new Date(lobbyOpensAt(contest)).toISOString(),
      problems: problems.map((p) => {
        const q = questions.get(p.questionId);
        const texts = textsOf(p);
        return {
          letter: p.letter,
          questionId: p.questionId,
          title: texts.title,
          sourceProblemId: p.sourceProblemId,
          sourceStamp: p.sourceStamp,
          points: p.points,
          groups: p.groups,
          checkedAt: p.checkedAt,
          testCount: q?.kind === "code" ? testCount(q) : 0,
          hinglish: texts.hiLatn !== null,
          position: p.position,
          ...(own === null ? {} : { ownTests: { state: own.get(p.questionId)?.state ?? ("waiting" as const), sets: own.get(p.questionId)?.sets.length ?? 0, reason: own.get(p.questionId)?.reason ?? null } }),
        };
      }),
      registrations: counts,
      checklist,
      minReviewers: reviewers.min,
      createdBy: contest.createdBy,
      createdAt: contest.createdAt,
      updatedAt: contest.updatedAt,
      scheduledBy: contest.scheduledBy,
      scheduledAt: contest.scheduledAt,
      endedBy: contest.endedBy,
      endedAt: contest.endedAt,
      endReason: contest.endReason,
      resultsPublishedBy: contest.resultsPublishedBy,
      resultsPublishedAt: contest.resultsPublishedAt,
    };
  }

  // --- a learner: the list, a brief, registering (§5.2 #54-#58) ---------------------------------------------------------------------------

  #learnerScope(access: LearnerAccess) {
    return practiceLearner(access.site.orgId, access.learner?.id ?? null);
  }

  /**
   * The contest a learner reaches by its slug (never a draft or a cancelled one), with its full row from staff's scope.
   * A contest for a list of addresses, some domains or a class shows only to a signed-in learner with a confirmed email
   * the rule lets in (or who registered while it did): signed out, the page asks them to sign in with the invited address;
   * email not confirmed, to confirm it; anyone else finds no contest at that address (404), its title and times included.
   */
  async #bySlug(access: LearnerAccess, slug: string): Promise<ContestRecord> {
    const seen = await this.#contests.bySlug(this.#learnerScope(access), slug);
    if (seen === null) throw notFound();
    const contest = await this.#contests.get(staffScope(access.site.orgId), seen.id);
    if (contest === null) throw notFound();
    if (contest.eligibility.kind !== "open") {
      const learner = access.learner;
      if (learner === null) throw new ContestError(403, "invited_only", "This contest is for invited learners: sign in with the email address you were invited with");
      if (!learner.emailVerified) throw new ContestError(403, "email_not_verified", "Confirm your email address first: open the link we sent you");
      if ((await this.#eligibility(access.site.orgId, contest.eligibility, learner)) === null) {
        const registered = await this.#contests.registration(this.#learnerScope(access), contest.id, learner.id);
        if (registered === null) throw notFound();
      }
    }
    return contest;
  }

  async learnerList(access: LearnerAccess) {
    const orgId = access.site.orgId;
    // A contest for a list of addresses, some domains or a class shows to a signed-in learner it lets in, even when its
    // invitation email never came; the rule's lists stay in the database (contest-store learnerList).
    // Only a confirmed address counts: anyone can sign up with an invited address without owning it.
    const who = access.learner === null || !access.learner.emailVerified ? null : { email: access.learner.email, classIds: await this.#contests.classIdsOf(staffScope(orgId), access.learner.email) };
    const listed = await this.#contests.learnerList(this.#learnerScope(access), LIST_LIMIT, who);
    const counts = await this.#contests.counts(staffScope(orgId), listed.map((c) => c.id));
    const mine = access.learner === null ? new Map<string, RegistrationRecord>() : await this.#contests.registrationsOf(this.#learnerScope(access), access.learner.id);
    return {
      contests: listed.map((c) => ({
        slug: c.slug,
        title: c.title,
        state: c.state as Exclude<ContestState, "draft" | "cancelled">,
        startsAt: c.startsAt,
        endsAt: c.endsAt,
        problems: counts.get(c.id)?.problems ?? 0,
        registered: counts.get(c.id)?.registered ?? 0,
        preset: c.preset,
        rated: c.rated,
        eligibilityKind: c.eligibilityKind,
        mine: mine.has(c.id) ? { state: mine.get(c.id)!.state, entered: mine.get(c.id)!.attemptId !== null } : null,
      })),
    };
  }

  /** Whether a signed-in learner may take it; the rule's lists stay here (§4.1). */
  async #eligibility(orgId: OrgId, rule: EligibilityRule, learner: Learner): Promise<string | null> {
    const classIds = rule.kind === "class" ? await this.#contests.classIdsOf(staffScope(orgId), learner.email) : [];
    return eligibilityOf(rule, { email: learner.email, classIds });
  }

  #registrationOpen(contest: ContestRecord): boolean {
    const now = this.#now();
    if (contest.state !== "scheduled" && contest.state !== "live") return false;
    if (contest.registrationOpensAt !== null && now < Date.parse(contest.registrationOpensAt)) return false;
    const closes = contest.registrationClosesAt !== null ? Date.parse(contest.registrationClosesAt) : lateEntryUntil(contest);
    return now < Math.min(closes, lateEntryUntil(contest));
  }

  async #noticeOf(orgId: OrgId, contest: ContestRecord, policy: ProctoringPolicy): Promise<ContestNotice | null> {
    if (this.#o.notice !== undefined) return this.#o.notice(orgId, policy, contest);
    return plainContestNotice(await this.#o.privacy.noticeFor(orgId));
  }

  async brief(access: LearnerAccess, slug: string) {
    const contest = await this.#bySlug(access, slug);
    const orgId = access.site.orgId;
    const scope = staffScope(orgId);
    const [problems, exam, counts] = await Promise.all([this.#contests.problems(scope, contest.id), this.#exam(orgId, contest), this.#contests.registrationCounts(scope, contest.id)]);
    const policy = exam.policy.proctoring ?? PROCTORING_PRESETS.strict;
    // Open as the problems are (clockOf): from the start, unless a pause from before it holds them back.
    const started = this.#now() >= clockOf(contest).revealAt;
    const rules = rulesOf(contest, policy);
    const registration = access.learner === null ? null : await this.#contests.registration(this.#learnerScope(access), contest.id, access.learner.id);
    return {
      slug: contest.slug,
      title: contest.title,
      description: contest.description,
      state: contest.state as Exclude<ContestState, "draft" | "cancelled">,
      startsAt: contest.startsAt,
      endsAt: contest.endsAt,
      lobbyOpensAt: new Date(lobbyOpensAt(contest)).toISOString(),
      lateEntryUntil: new Date(lateEntryUntil(contest)).toISOString(),
      registrationOpensAt: contest.registrationOpensAt,
      registrationClosesAt: contest.registrationClosesAt,
      scoring: contest.scoring,
      penaltyMinutes: contest.penaltyMinutes,
      wrongPenaltyPoints: contest.wrongPenaltyPoints,
      freezeMinutes: contest.freezeMinutes,
      results: contest.results,
      feedback: contest.feedback,
      maxSubmitsPerProblem: contest.maxSubmitsPerProblem,
      languages: contest.languages,
      rated: contest.rated,
      preset: contest.preset,
      proctoring: policy,
      problems: problems.map((p) => ({ letter: p.letter, points: p.points, title: started ? textsOf(p).title : null })),
      rules,
      rulesVersion: rulesVersionOf(rules),
      signals: signalsOf(policy),
      notice: await this.#noticeOf(orgId, contest, policy),
      eligibility: { kind: contest.eligibility.kind, eligible: access.learner === null ? null : access.learner.emailVerified && (await this.#eligibility(orgId, contest.eligibility, access.learner)) !== null },
      adultsOnly: contest.adultsOnly,
      capacity: contest.capacity,
      registered: counts.registered,
      registrationOpen: this.#registrationOpen(contest),
      registration: registration === null ? null : await this.#mine(orgId, registration),
    };
  }

  /** A learner's registration as their page shows it, with a guardian's consent where one is asked. */
  async #mine(orgId: OrgId, r: RegistrationRecord) {
    const guardian = r.adultDeclared ? null : await this.#contests.guardian(staffScope(orgId), r.id);
    return {
      id: r.id,
      state: r.state,
      displayName: r.displayName,
      adultDeclared: r.adultDeclared,
      birthYear: r.birthYear,
      registeredAt: r.registeredAt,
      withdrawnAt: r.withdrawnAt,
      checkedAt: r.checkedAt,
      checkOk: r.checkResult === null ? null : r.checkResult["ok"] === true,
      entered: r.attemptId !== null,
      guardian: r.adultDeclared ? null : guardianView(guardian),
    };
  }

  async register(access: LearnerAccess, slug: string, body: { readonly displayName: string; readonly adult: boolean; readonly birthYear?: number | undefined; readonly rulesVersion: string }) {
    const learner = access.learner;
    if (learner === null) throw new ContestError(403, "sign_in_required", "Sign in to register");
    if (!learner.emailVerified) throw new ContestError(403, "email_not_verified", "Confirm your email address first: open the link we sent you");
    const contest = await this.#bySlug(access, slug);
    const orgId = access.site.orgId;
    if (!this.#registrationOpen(contest)) throw new ContestError(403, "registration_closed", "Registration is not open");
    const basis = await this.#eligibility(orgId, contest.eligibility, learner);
    if (basis === null) throw new ContestError(403, "not_eligible", "This contest is not open to your account");
    if (contest.adultsOnly && !body.adult) throw new ContestError(403, "adults_only", "This contest is for those 18 or older");
    if (!body.adult && body.birthYear === undefined) throw new ContestError(422, "birth_year_required", "Give your year of birth: a parent or guardian agrees before the contest opens");
    const name = normalDisplayName(body.displayName.trim());
    const problem = displayNameProblem(name);
    if (problem !== null) throw new ContestError(422, "invalid_name", problem);
    const exam = await this.#exam(orgId, contest);
    const rules = rulesOf(contest, exam.policy.proctoring ?? PROCTORING_PRESETS.strict);
    if (body.rulesVersion !== rulesVersionOf(rules)) throw new ContestError(409, "rules_changed", "The rules changed since you read them: read them again");
    const learnerScope = this.#learnerScope(access);
    const before = await this.#contests.registration(learnerScope, contest.id, learner.id);
    if (before?.state === "disqualified") throw new ContestError(403, "disqualified", "You were disqualified from this contest");
    // Once under 18, a registration stays so (§12.2): registering again as an adult would step round a guardian's refusal,
    // or the consent still being asked. Staff can see the registration; the learner asks them if it was a mistake.
    if (before !== null && !before.adultDeclared && body.adult) {
      throw new ContestError(409, "age_locked", "You registered as under 18, so a parent or guardian agrees before the contest opens. If that was a mistake, ask the contest's organisers.");
    }
    const draft = {
      id: before?.id ?? this.#newId(),
      contestId: contest.id,
      learnerId: learner.id,
      displayName: name,
      adultDeclared: body.adult,
      birthYear: body.adult ? null : (body.birthYear ?? null),
      rulesVersion: body.rulesVersion,
      eligibilityBasis: basis,
    };
    // Registered again with another age, rules or basis: the staff scope, after the checks above (0092's trigger).
    const same = before !== null && before.adultDeclared === draft.adultDeclared && before.birthYear === draft.birthYear && before.rulesVersion === draft.rulesVersion && before.eligibilityBasis === basis;
    // Nothing changed: as it was. A change of age or year is saved, never answered as if it were.
    if (before?.state === "registered" && before.displayName === name && same) return this.#mine(orgId, before);
    // A place is asked for by whoever does not hold one now, those who withdrew too; counting needs the staff scope.
    const places = before?.state === "registered" ? null : contest.capacity;
    try {
      const saved = await this.#contests.register(places === null && (before === null || same) ? learnerScope : practiceStaff(orgId), draft, places);
      return this.#mine(orgId, saved);
    } catch (error) {
      if (error instanceof ContestFull) throw new ContestError(409, "full", "The contest is full");
      if (error instanceof DisplayNameTaken) throw new ContestError(409, "name_taken", "Someone in this contest already has that name");
      throw error;
    }
  }

  async withdraw(access: LearnerAccess, slug: string): Promise<void> {
    const learner = access.learner;
    if (learner === null) throw new ContestError(403, "sign_in_required", "Sign in first");
    const contest = await this.#bySlug(access, slug);
    if (this.#now() >= lobbyOpensAt(contest)) throw new ContestError(409, "lobby_open", "The lobby has opened: you can no longer withdraw");
    if (!(await this.#contests.withdraw(this.#learnerScope(access), contest.id, new Date(this.#now())))) throw new ContestError(404, "not_registered", "You are not registered");
  }

  async saveCheck(access: LearnerAccess, slug: string, result: Readonly<Record<string, unknown>>): Promise<void> {
    const learner = access.learner;
    if (learner === null) throw new ContestError(403, "sign_in_required", "Sign in first");
    const contest = await this.#bySlug(access, slug);
    if (!(await this.#contests.saveCheck(this.#learnerScope(access), contest.id, result, new Date(this.#now())))) {
      throw new ContestError(404, "not_registered", "Register first; once in the lobby the check is done");
    }
  }

  // --- a learner: entering (§5.2 #60, §5.4) --------------------------------------------------------------------------------------------

  /**
   * Enter the lobby: the learner's invitation made (or the one made before), and redeemed through the exam's own
   * consent, camera and lab checks with the contest's notice; the attempt written back to the registration, the device
   * claimed (§5.9). A first entry after the start is recorded as a late entry for a reviewer.
   */
  async enter(
    access: LearnerAccess,
    slug: string,
    body: {
      readonly deviceId: string;
      readonly consent?: { readonly noticeVersion: number; readonly noticeHash: string } | undefined;
      readonly camera: boolean;
      readonly takeover?: boolean | undefined;
      readonly pin?: string | undefined;
    },
    from: { readonly ip: string; readonly userAgent: string },
  ) {
    const learner = access.learner;
    if (learner === null) throw new ContestError(403, "sign_in_required", "Sign in first");
    const contest = await this.#bySlug(access, slug);
    const orgId = access.site.orgId;
    const scope = staffScope(orgId);
    const registration = await this.#contests.registration(scope, contest.id, learner.id);
    if (registration === null || registration.state === "withdrawn") throw new ContestError(403, "not_registered", "You are not registered for this contest");
    if (registration.state === "disqualified") throw new ContestError(403, "disqualified", "You were disqualified from this contest");
    const now = this.#now();
    if (now < lobbyOpensAt(contest) || (contest.state !== "scheduled" && contest.state !== "live")) throw new ContestError(403, "lobby_closed", "The lobby is not open");
    if (registration.attemptId === null && now > lateEntryUntil(contest)) throw new ContestError(403, "late_entry_closed", "The contest started too long ago to enter it now");
    const exam = await this.#exam(orgId, contest);
    const policy = exam.policy.proctoring ?? PROCTORING_PRESETS.strict;
    const notice = await this.#noticeOf(orgId, contest, policy);
    if (notice === null) throw new ContestError(403, "privacy_notice_missing", "The contest's organisation has no privacy notice yet: it cannot be entered");
    if (!registration.adultDeclared) {
      const guardian = await this.#contests.guardian(scope, registration.id);
      if (guardian?.state !== "given") throw new ContestError(403, "guardian_consent_required", "A parent or guardian has not agreed yet");
    }
    if (registration.attemptId === null && policy.startPin === true) await this.#startPin(orgId, contest, registration.id, (body.pin ?? "").trim(), from.ip);
    if (registration.attemptId === null && needsCamera(policy) && !body.camera) throw new ContestError(403, "camera_required", "This contest uses the camera: allow it, then enter");

    let invitationId = registration.invitationId;
    if (invitationId === null) {
      const invitation = await this.#o.invitations.inviteSystem(orgId, contest.examId, { id: learner.id, name: learner.name, email: learner.email });
      try {
        if (!(await this.#contests.linkInvitation(scope, registration.id, invitation.id))) throw new ContestError(409, "stale", "Your entry is being made on another page: try again");
      } catch (error) {
        await this.#o.invitations.revokeSystem(orgId, invitation.id);
        if (error instanceof GuardianConsentRequired) throw new ContestError(403, "guardian_consent_required", "A parent or guardian has not agreed yet");
        throw error;
      }
      invitationId = invitation.id;
    }
    let redeemed: { token: string; attemptId: string; resumed: boolean };
    try {
      redeemed = await this.#o.invitations.redeem(
        this.#codes.issue(orgId, invitationId),
        body.consent,
        body.camera,
        from.ip,
        from.userAgent,
        { viaContest: true, notice },
      );
    } catch (error) {
      if (error instanceof ConsentRequired) throw new ContestError(409, "consent_required", "Agree to the contest's notice first", { notice: error.notice });
      if (error instanceof CameraRequired) throw new ContestError(403, "camera_required", "This contest uses the camera: allow it, then enter");
      if (error instanceof OutsideWindow) throw new ContestError(403, error.when === "early" ? "lobby_closed" : "late_entry_closed", error.message);
      if (error instanceof OutsideNetwork) throw outsideNetwork();
      if (error instanceof WaitingForStart) throw new ContestError(403, "waiting_for_start", error.message);
      if (error instanceof InvalidInvitation) throw new ContestError(403, "not_registered", "Your entry was withdrawn");
      throw error;
    }
    if (registration.attemptId === null) await this.#contests.linkAttempt(scope, registration.id, invitationId, redeemed.attemptId);
    // What they are given, dealt as they come in, so the start has nothing left to make. Failing, the page deals it.
    if (anyContestCheck(contest.checks)) {
      await this.#paper(orgId, contest, redeemed.attemptId, await this.#contests.problems(scope, contest.id)).catch((error: unknown) => {
        this.#o.warn?.(`What attempt ${redeemed.attemptId} of ${contest.slug} is given was not dealt on entering: ${error instanceof Error ? error.message : String(error)}`);
      });
    }
    if (!registration.adultDeclared) {
      // The guardian's consent on the attempt's own chain, as the candidate's is (§12.2): once, before anything they do.
      const guardian = await this.#contests.guardian(scope, registration.id);
      if (guardian?.state === "given" && guardian.noticeVersion !== null && guardian.noticeHash !== null && guardian.decidedAt !== null) {
        const attempt = await this.#o.exams.contestAttempt({ orgId, attemptId: toAttemptId(redeemed.attemptId) });
        if (attempt.guardianConsent === null) {
          await this.#o.exams.recordGuardianConsent(orgId, toAttemptId(redeemed.attemptId), {
            noticeVersion: guardian.noticeVersion,
            noticeHash: guardian.noticeHash,
            channel: guardian.channel,
            agreedAt: Date.parse(guardian.decidedAt),
          });
        }
      }
    }
    if (this.#o.claimDevice !== undefined) {
      const conflict = await this.#o.claimDevice(orgId, redeemed.attemptId, { deviceId: body.deviceId, ip: from.ip, userAgent: from.userAgent }, body.takeover === true);
      if (conflict !== null) throw new ContestError(409, "device_in_use", "The contest is open on another device", conflict);
    }
    if (!redeemed.resumed && now > Date.parse(contest.startsAt)) {
      const detail = { minutes: Math.floor((now - Date.parse(contest.startsAt)) / 60_000) };
      if (this.#o.serverEvent !== undefined) await this.#o.serverEvent(orgId, redeemed.attemptId, "late_entry", detail);
      else await this.#contests.serverEvent(scope, redeemed.attemptId, this.#newId(), "late_entry", new Date(now), detail);
    }
    const deadline = (await this.#o.exams.contestAttempt({ orgId, attemptId: toAttemptId(redeemed.attemptId) })).deadline;
    return {
      attemptToken: redeemed.token,
      attemptId: redeemed.attemptId,
      resumed: redeemed.resumed,
      revealAt: contest.startsAt,
      endsAt: new Date(deadline).toISOString(),
    };
  }

  // --- a guardian's consent (§12.2) ------------------------------------------------------------------------------------------------------

  async guardianStatus(access: LearnerAccess, slug: string) {
    const { contest, registration } = await this.#minor(access, slug);
    const guardian = await this.#contests.guardian(staffScope(access.site.orgId), registration.id);
    const exam = await this.#exam(access.site.orgId, contest);
    return { ...guardianView(guardian), notice: await this.#guardianNotice(access.site.orgId, contest, exam.policy.proctoring ?? PROCTORING_PRESETS.strict) };
  }

  async #minor(access: LearnerAccess, slug: string) {
    const learner = access.learner;
    if (learner === null) throw new ContestError(403, "sign_in_required", "Sign in first");
    const contest = await this.#bySlug(access, slug);
    const registration = await this.#contests.registration(staffScope(access.site.orgId), contest.id, learner.id);
    if (registration === null || registration.state !== "registered") throw new ContestError(404, "not_registered", "Register first");
    if (registration.adultDeclared) throw new ContestError(409, "not_needed", "You said you are 18 or older: no guardian's consent is needed");
    return { learner, contest, registration };
  }

  /** Ask a guardian: a one-time link to their email (never the learner's own, nor another learner's). */
  async askGuardian(access: LearnerAccess, slug: string, body: { readonly channel: "email"; readonly contact: string; readonly guardianName: string }) {
    const { learner, contest, registration } = await this.#minor(access, slug);
    const orgId = access.site.orgId;
    const contact = body.contact.trim().toLowerCase();
    if (!isPlainEmailAddress(contact)) throw new ContestError(422, "invalid_contact", "That is not an email address");
    const before = await this.#contests.guardian(staffScope(orgId), registration.id);
    if (before?.state === "given") throw new ContestError(409, "already_given", "Your guardian has agreed already");
    if (before?.state === "refused" && before.askAgainAt === null) throw guardianRefused();
    // One mailbox has many spellings (what follows a "+", Gmail's dots): a learner's own in any of them is their own.
    const mailbox = canonicalEmail(contact);
    if (mailbox === canonicalEmail(learner.email) || (await this.#contests.isLearnerContact(staffScope(orgId), contact)) || (await this.#contests.isLearnerContact(staffScope(orgId), mailbox))) {
      throw new ContestError(422, "guardian_contact_is_learner", "That is a learner's own address: give your parent's or guardian's");
    }
    const id = this.#newId();
    const secret = randomBytes(24).toString("base64url");
    const at = new Date(this.#now());
    const record = await this.#contests
      .askGuardian(
        staffScope(orgId),
        { id, registrationId: registration.id, learnerId: learner.id, channel: body.channel, contact, guardianName: body.guardianName.trim(), codeHash: this.#guardianHash(id, secret), codeExpiresAt: new Date(at.getTime() + GUARDIAN_LINK_MS) },
        at,
      )
      .catch((error: unknown) => {
        throw error instanceof GuardianRefused ? guardianRefused() : error;
      });
    if (record === null) throw new ContestError(429, "too_many_guardian_links", "Too many links were sent today. Ask again tomorrow, or write to the contest's organisers");
    await this.#sendGuardianLink(access.site, contest, record.channel, contact, body.guardianName.trim(), learner.name, `${id}.${secret}`);
    const exam = await this.#exam(orgId, contest);
    return { ...guardianView(record), notice: await this.#guardianNotice(orgId, contest, exam.policy.proctoring ?? PROCTORING_PRESETS.strict) };
  }

  async resendGuardian(access: LearnerAccess, slug: string) {
    const { learner, contest, registration } = await this.#minor(access, slug);
    const orgId = access.site.orgId;
    const before = await this.#contests.guardian(staffScope(orgId), registration.id);
    if (before === null || before.state !== "pending") throw new ContestError(409, "nothing_pending", "There is no request waiting: ask again");
    const secret = randomBytes(24).toString("base64url");
    const at = new Date(this.#now());
    const record = await this.#contests.resendGuardian(staffScope(orgId), before.id, this.#guardianHash(before.id, secret), new Date(at.getTime() + GUARDIAN_LINK_MS), at);
    if (record === null) throw new ContestError(409, "locked", "No more links can be sent for this request: ask again with the right address");
    await this.#sendGuardianLink(access.site, contest, record.channel, record.contact, record.guardianName, learner.name, `${record.id}.${secret}`);
    const exam = await this.#exam(orgId, contest);
    return { ...guardianView(record), notice: await this.#guardianNotice(orgId, contest, exam.policy.proctoring ?? PROCTORING_PRESETS.strict) };
  }

  #guardianHash(id: string, secret: string): string {
    return createHmacHex(this.#o.secret, `parikshaa-guardian.${id}.${secret}`);
  }

  async #sendGuardianLink(site: PracticeSite, contest: ContestRecord, channel: "email" | "phone", contact: string, guardian: string, learner: string, token: string): Promise<void> {
    // Both names are words a learner typed, and this goes to an address they typed too.
    const [guardianName, learnerName] = [nameForMail(guardian, "parent or guardian"), nameForMail(learner, "A learner")];
    const url = `${this.#o.publicUrl.replace(/\/$/, "")}/practice/${encodeURIComponent(site.slug)}/contest/guardian/${token}`;
    if (channel === "email" && this.#o.mailer !== null) {
      await this.#o.mailer.send(
        emailOf(
          contact,
          `${learnerName} asks your consent: ${contest.title}`,
          `Dear ${guardianName},\n\n${learnerName} has registered for ${contest.title}, a proctored coding contest on ${ist(contest.startsAt)} (IST). They are under 18, so they take it only if you agree. Read what is recorded and decide here:\n\n${url}\n\nThe link works for 48 hours.`,
        ),
      );
      return;
    }
    // No mail set up here, or a request by phone from before links went by email alone: staff can see the request.
    this.#o.warn?.(`A guardian's link for ${contest.slug} by ${channel} was not sent: no ${channel === "email" ? "email" : "SMS"} sender here`);
  }

  /** The request a guardian's link names, checked: its token's HMAC, in time, not locked. */
  async #link(site: PracticeSite, token: string, use: boolean) {
    const [id, secret] = token.split(".");
    const orgId = site.orgId;
    const scope = staffScope(orgId);
    if (id === undefined || secret === undefined) throw new ContestError(404, "invalid_link", "This link is not valid");
    const record = await this.#contests.guardianById(scope, id);
    if (record === null) throw new ContestError(404, "invalid_link", "This link is not valid");
    if (!use) {
      const check = await this.#contests.checkGuardianCode(scope, id, this.#guardianHash(id, secret), new Date(this.#now()));
      if (check === "wrong") throw new ContestError(404, "invalid_link", "This link is not valid, or a newer one was sent");
      if (check === "expired") throw new ContestError(410, "link_expired", "This link has expired: ask for a new one");
      if (check === "locked") throw new ContestError(409, "locked", "Too many wrong links: the learner asks again");
    }
    const registration = await this.#contests.registrationById(scope, record.registrationId);
    const contest = registration === null ? null : await this.#contests.get(scope, registration.contestId);
    if (registration === null || contest === null) throw new ContestError(404, "invalid_link", "This link is not valid");
    return { record, registration, contest, secret };
  }

  async guardianRequest(site: PracticeSite, token: string) {
    const { record, registration, contest } = await this.#link(site, token, false);
    return this.#guardianPage(site.orgId, record.id, registration, contest);
  }

  async #guardianPage(orgId: OrgId, id: string, registration: RegistrationRecord, contest: ContestRecord) {
    const record = (await this.#contests.guardianById(staffScope(orgId), id))!;
    const learnerName = (await this.#contests.learnerName(staffScope(orgId), registration.learnerId)) ?? "";
    const exam = await this.#exam(orgId, contest);
    return {
      state: record.state as Exclude<ReturnType<typeof guardianView>["state"], "none">,
      learnerName,
      displayName: registration.displayName,
      contest: { title: contest.title, startsAt: contest.startsAt, endsAt: contest.endsAt, preset: contest.preset },
      guardianName: record.guardianName,
      codeExpiresAt: record.codeExpiresAt,
      decidedAt: record.decidedAt,
      notice: await this.#guardianNotice(orgId, contest, exam.policy.proctoring ?? PROCTORING_PRESETS.strict),
    };
  }

  async guardianAgree(site: PracticeSite, token: string, body: { readonly noticeVersion: number; readonly noticeHash: string }) {
    const { record, registration, contest, secret } = await this.#link(site, token, true);
    const exam = await this.#exam(site.orgId, contest);
    const notice = await this.#guardianNotice(site.orgId, contest, exam.policy.proctoring ?? PROCTORING_PRESETS.strict);
    if (body.noticeVersion !== notice.version || body.noticeHash !== notice.hash) throw new ContestError(409, "notice_changed", "The notice changed since it was shown: read it again");
    if (record.state !== "pending") throw new ContestError(409, "decided", "This request was decided already");
    const outcome = await this.#contests.tryGuardianCode(staffScope(site.orgId), record.id, this.#guardianHash(record.id, secret), notice, new Date(this.#now()));
    if (outcome === "wrong") throw new ContestError(404, "invalid_link", "This link is not valid, or a newer one was sent");
    if (outcome === "expired") throw new ContestError(410, "link_expired", "This link has expired: ask for a new one");
    if (outcome === "locked") throw new ContestError(409, "locked", "Too many wrong links: the learner asks again");
    return this.#guardianPage(site.orgId, record.id, registration, contest);
  }

  async guardianRefuse(site: PracticeSite, token: string) {
    const { record, registration, contest } = await this.#link(site, token, false);
    if (record.state !== "pending") throw new ContestError(409, "decided", "This request was decided already");
    await this.#contests.refuseGuardian(staffScope(site.orgId), record.id, new Date(this.#now()));
    return this.#guardianPage(site.orgId, record.id, registration, contest);
  }

  /** The PIN on the invigilator's screen: asked only of the room's own network, and each registration has a few wrong tries, then one a minute. */
  async #startPin(orgId: OrgId, contest: ContestRecord, registrationId: string, pin: string, ip: string): Promise<void> {
    try {
      await this.#o.lab.check(orgId, contest.examId, ip);
    } catch (error) {
      if (error instanceof OutsideNetwork) throw outsideNetwork();
      throw error;
    }
    const tries = this.#wrongPins.take(registrationId);
    if (!tries.ok) throw new ContestError(429, "too_many_requests", `Too many wrong PINs: try again in ${tries.retryAfterSeconds} s, or ask the invigilator`);
    // No PIN, or the right one, is not a wrong try.
    const right = pin === startPinOf(this.#o.secret, contest.id);
    if (right || pin === "") this.#wrongPins.refund(registrationId);
    if (!right) throw new ContestError(403, "start_pin_required", "Enter the start PIN shown on the invigilator's screen");
  }

  // --- the attempt (§5.2 #67, #69-#72) -------------------------------------------------------------------------------------------------

  async #ofAttempt(claims: AttemptClaims): Promise<{ contest: ContestRecord; problems: readonly ContestProblemRecord[] }> {
    const scope = staffScope(claims.orgId);
    const contest = await this.#contests.byExam(scope, claims.examId);
    if (contest === null) throw new ContestError(404, "not_a_contest", "This attempt is not a proctored contest's");
    if (contest.state === "cancelled") throw new ContestError(409, "contest_cancelled", `${contest.title} was cancelled: nothing of it opens`);
    return { contest, problems: await this.#contests.problems(scope, contest.id) };
  }

  #problemOf(problems: readonly ContestProblemRecord[], letter: string): ContestProblemRecord {
    const problem = problems.find((p) => p.letter === letter);
    // Before the start the same answer for every letter (contest_not_started) is ExamService's; a wrong letter after it.
    if (problem === undefined) throw new ContestError(404, "unknown_problem", `No problem ${letter}`);
    return problem;
  }

  #language(contest: ContestRecord, language: string): void {
    if (!contest.languages.includes(language)) throw new ContestError(409, "language_not_offered", `This contest takes ${contest.languages.join(", ")}`);
  }

  async attemptView(claims: AttemptClaims) {
    const { contest, problems } = await this.#ofAttempt(claims);
    const access = { orgId: claims.orgId, attemptId: claims.attemptId };
    const attempt = await this.#o.exams.contestAttempt(access);
    const counts = await this.#o.stores.counters.counts(staffScope(claims.orgId), claims.attemptId);
    const view = candidateView(attempt.exam);
    const questions = new Map(view.questions.map((q) => [q.id as string, q]));
    const board = await this.#publicStandings(claims.orgId, contest, claims.attemptId);
    const own = board.rows.find((s) => s.attemptId === claims.attemptId) ?? null;
    const paper = await this.#paper(claims.orgId, contest, claims.attemptId, problems);
    return {
      attemptId: claims.attemptId,
      ...(paper?.mark == null ? {} : { mark: paper.mark }),
      state: attempt.state,
      contest: {
        slug: contest.slug,
        title: contest.title,
        scoring: contest.scoring,
        feedback: contest.feedback,
        results: contest.results,
        freezeMinutes: contest.freezeMinutes,
        penaltyMinutes: contest.penaltyMinutes,
        maxSubmitsPerProblem: contest.maxSubmitsPerProblem,
        languages: contest.languages,
        rated: contest.rated,
      },
      now: new Date(this.#now()).toISOString(),
      revealAt: contest.startsAt,
      endsAt: new Date(attempt.deadline).toISOString(),
      started: attempt.started,
      paused: contest.pausedAt !== null,
      frozen: board.frozen,
      problems: problemsInOrder(paper, problems).map((p) => {
        const texts = textsOf(p);
        const order = paper?.examples?.[p.letter];
        const question = questions.get(p.questionId);
        return {
          letter: p.letter,
          points: p.points,
          groups: p.groups.map((g) => ({ label: g.label, points: g.points })),
          question: attempt.started && question !== undefined ? questionInOrder(question, order) : null,
          hinglish: attempt.started && texts.hiLatn !== null ? { stem: texts.hiLatn.stem, inputFormat: texts.hiLatn.inputFormat, outputFormat: texts.hiLatn.outputFormat, constraints: texts.hiLatn.constraints, sampleExplanations: inOwnOrder(order, texts.hiLatn.sampleExplanations) } : null,
          submitsLeft: Math.max(0, contest.maxSubmitsPerProblem - (counts.get(p.questionId)?.submits ?? 0)),
        };
      }),
      standing: own === null ? null : { rank: own.rank, of: board.rows.length, solved: own.solved, penalty: own.penalty, score: own.score },
      warnings: [],
      eye: null,
      policy: attempt.exam.policy.proctoring ?? PROCTORING_PRESETS.strict,
      identityCaptured: attempt.identityCaptured,
    };
  }

  /** Run on the samples or one's own input (§5.2 #69): never a hidden test. */
  async run(claims: AttemptClaims, body: { readonly letter: string; readonly language: string; readonly source: string; readonly input?: string | undefined }): Promise<CandidateRun> {
    const { contest, problems } = await this.#ofAttempt(claims);
    const access = { orgId: claims.orgId, attemptId: claims.attemptId };
    const problem = await this.#startedProblem(access, problems, body.letter);
    this.#language(contest, body.language);
    await this.#refuseBudget(claims);
    const run = await this.#o.exams.contestRun(access, toQuestionId(problem.questionId), { language: body.language, source: body.source }, body.input);
    if (run.compiled) this.#spent(claims.attemptId, run.results.reduce((ms, r) => ms + Math.max(0, r.timeMs), 0));
    if (!run.compiled || body.input !== undefined) return run;
    const paper = await this.#paper(claims.orgId, contest, claims.attemptId, problems);
    return { ...run, results: inOwnOrder(paper?.examples?.[problem.letter], run.results) };
  }

  /** Count a Run's runner time against its attempt (this process's share; the oldest attempt forgotten past RUN_MS_KEPT). */
  #spent(attemptId: string, ms: number): void {
    const before = this.#runMs.get(attemptId) ?? 0;
    this.#runMs.delete(attemptId);
    this.#runMs.set(attemptId, before + ms);
    if (this.#runMs.size > RUN_MS_KEPT) this.#runMs.delete(this.#runMs.keys().next().value!);
  }

  /** Before the start, every letter answers the same 403 (ExamService's), whether or not it is the contest's. */
  async #startedProblem(access: { orgId: OrgId; attemptId: ReturnType<typeof toAttemptId> }, problems: readonly ContestProblemRecord[], letter: string): Promise<ContestProblemRecord> {
    const attempt = await this.#o.exams.contestAttempt(access);
    if (!attempt.started) throw new AttemptError("contest_not_started", "The contest has not started: its problems open at the start");
    return this.#problemOf(problems, letter);
  }

  async #refuseBudget(claims: AttemptClaims): Promise<void> {
    const used = (await this.#contests.runnerMs(staffScope(claims.orgId), claims.attemptId)) + (this.#runMs.get(claims.attemptId) ?? 0);
    if (used >= this.#budget) throw new AttemptError("judge_budget_spent", "Your programs have used this contest's judge time: an invigilator can give more");
  }

  /**
   * Submit (§5.2 #70, §5.5): one in the judge at a time (409 judging); committed to the ledger at the moment it was
   * made, whatever the queue; judged on every test in the contest lane, stopping as the contest scores; told as the
   * contest's feedback allows. The judge busy: it waits, pending, timed as now (`queued`).
   */
  async submit(claims: AttemptClaims, body: { readonly letter: string; readonly language: string; readonly source: string }) {
    const { contest, problems } = await this.#ofAttempt(claims);
    const access = { orgId: claims.orgId, attemptId: claims.attemptId };
    const problem = await this.#startedProblem(access, problems, body.letter);
    this.#language(contest, body.language);
    await this.#refuseBudget(claims);
    const scope = staffScope(claims.orgId);
    if ((await this.#contests.attemptSubmissions(scope, claims.attemptId)).some((s) => s.verdict === "pending")) {
      throw new AttemptError("judging", "Your previous submission is still being judged");
    }
    // Read before anything is recorded: a submission is never left waiting because this could not be.
    const paper = await this.#paper(claims.orgId, contest, claims.attemptId, problems);
    const answer: CodeAnswer = { language: body.language, source: body.source };
    const at = new Date(this.#now());
    const id = this.#newId();
    try {
      await this.#contests.addSubmission(scope, {
        id,
        contestId: contest.id,
        attemptId: claims.attemptId,
        letter: problem.letter,
        questionId: problem.questionId,
        at,
        language: body.language,
        codeSha256: sha256(body.source),
        afterEnd: at.getTime() > Date.parse(contest.endsAt),
      });
    } catch (error) {
      if (error instanceof Judging) throw new AttemptError("judging", "Your previous submission is still being judged");
      throw error;
    }
    let question: CodeQuestion;
    try {
      ({ question } = await this.#o.exams.commitContestCode(access, toQuestionId(problem.questionId), answer, { submittedAt: at.getTime(), maxSubmits: contest.maxSubmitsPerProblem }));
    } catch (error) {
      // Not recorded (closed, paused, too many, past the deadline): the row says so, voided, never counted.
      await this.#contests.setVerdict(scope, id, judgeErrorVerdict(at));
      await this.#contests.voidSubmission(scope, id, "system", `Not recorded: ${error instanceof Error ? error.message.slice(0, 200) : "refused"}`, at);
      throw error;
    }
    const counts = await this.#o.stores.counters.counts(scope, claims.attemptId);
    const submitsLeft = Math.max(0, contest.maxSubmitsPerProblem - (counts.get(problem.questionId)?.submits ?? 0));
    const base = { submissionId: id, letter: problem.letter, at: at.toISOString(), submitsLeft };
    let row: ReturnType<typeof verdictRow>;
    let judged: Awaited<ReturnType<ExamService["judgeContest"]>>;
    try {
      judged = await this.#o.exams.judgeQuestion(claims.orgId, withTests(question, await this.#papers.testsFor(claims.orgId, contest, problem, paper)), answer, {
        key: claims.attemptId,
        stop: stopRuleOf(contest, problem, question, body.language, testCount(question)),
      });
      row = verdictRow(contest, problem, judged, new Date(this.#now()));
    } catch (error) {
      if (error instanceof TestsUnavailable) {
        // The problem's tests cannot be read: a judge's error, not counted, and a rejudge's to fix (§5.5.1). Never left
        // pending, which would hold every later Submit of the attempt (one in the judge at a time).
        await this.#contests.setVerdict(scope, id, judgeErrorVerdict(new Date(this.#now())));
        this.#o.warn?.(`A contest submission's tests could not be read (${contest.slug} ${problem.letter}): ${error.message}`);
        return { ...base, verdict: "judge_error" as const, queued: false };
      }
      if (error instanceof RunnerUnavailable) {
        // In line: the sweep (lane C1b) or a rejudge judges it; its time is the submission's.
        return { ...base, verdict: "pending" as const, queued: true };
      }
      throw error;
    }
    await this.#contests.setVerdict(scope, id, row);
    this.#boards.changed(`${contest.id}:`);
    return { ...base, ...told(contest, problem, row, judged, paper?.examples?.[problem.letter]), queued: false };
  }

  async ownSubmissions(claims: AttemptClaims, letter?: string) {
    const { contest, problems } = await this.#ofAttempt(claims);
    const rows = await this.#contests.attemptSubmissions(staffScope(claims.orgId), claims.attemptId, letter);
    const byLetter = new Map(problems.map((p) => [p.letter, p]));
    const paper = await this.#paper(claims.orgId, contest, claims.attemptId, problems);
    const exam = contest.feedback === "samples_only" ? await this.#exam(claims.orgId, contest) : null;
    const samples = new Map((exam?.questions ?? []).map((q) => [q.id as string, q.kind === "code" ? sampleTests(q).length : 0]));
    return {
      submissions: rows
        .filter((s) => !(s.voidedBy === "system" && s.verdict === "judge_error"))
        .map((s) => {
          const problem = byLetter.get(s.letter);
          const view = problem === undefined ? { verdict: s.verdict } : toldOfRow(contest, problem, s, samples.get(s.questionId) ?? 0, paper?.examples?.[s.letter]);
          return { submissionId: s.id, letter: s.letter, at: s.at, ...view, language: s.language, afterEnd: s.afterEnd, voided: s.voidedAt !== null };
        }),
    };
  }

  // --- the board a learner sees (§5.2 #61, #72) ----------------------------------------------------------------------------------------

  /** Whether a Submit tells the samples alone now, and the board nothing at all: `samples_only`, until the contest is over. */
  #samplesAlone(contest: ContestRecord): boolean {
    return contest.feedback === "samples_only" && (contest.state === "scheduled" || contest.state === "live");
  }

  /** Whether the public board is frozen now, and from when (§5.8). */
  #freeze(contest: ContestRecord): number | null {
    if (this.#samplesAlone(contest)) return Date.parse(contest.startsAt);
    if (contest.freezeMinutes <= 0) return null;
    const from = Date.parse(contest.endsAt) - contest.freezeMinutes * 60_000;
    if (this.#now() < from) return null;
    if (contest.state === "published") return null;
    const ended = contest.state === "ended" || contest.state === "reviewing";
    if (ended && contest.results !== "after_review") return null;
    return from;
  }

  async #publicStandings(orgId: OrgId, contest: ContestRecord, viewer: string | null) {
    const frozenFrom = this.#freeze(contest);
    const view = await this.#board(orgId, contest, frozenFrom);
    const { standings: board, version } = view;
    if (frozenFrom === null || viewer === null || this.#samplesAlone(contest) || !board.some((s) => s.attemptId === viewer)) return { view, rows: board, frozen: frozenFrom !== null, frozenFrom, version };
    // The viewer's own rows only: a frozen board is read by every candidate each few seconds.
    const rows = (await this.#contests.attemptSubmissions(staffScope(orgId), viewer)).filter((s) => s.contestId === contest.id && s.voidedAt === null).map(boardSubmission);
    const live = liveRow({ problems: boardProblems(view.problems), settings: boardSettings(contest, view.pauses), attemptId: viewer, rows });
    return { view, rows: withLiveRow(board, live, contest.scoring), frozen: true, frozenFrom, version: `${version}.${viewer}` };
  }

  async #publicBoard(orgId: OrgId, contest: ContestRecord, viewer: string | null, page: number) {
    const board = await this.#publicStandings(orgId, contest, viewer);
    const { names, problems } = board.view;
    const row = (s: Standing) => ({ rank: s.rank, displayName: names.get(s.attemptId) ?? "", solved: s.solved, penalty: s.penalty, score: s.score, cells: s.cells, me: s.attemptId === viewer });
    const mine = viewer === null ? null : (board.rows.find((s) => s.attemptId === viewer) ?? null);
    return {
      scoring: contest.scoring,
      rated: contest.rated,
      frozen: board.frozen,
      frozenAt: board.frozenFrom === null ? null : new Date(board.frozenFrom).toISOString(),
      // It moves on when the board does, and says nothing of what is frozen: the counts and verdicts behind it stay here.
      version: createHmac("sha256", this.#o.secret).update(`contest-board.${contest.id}.${board.version}`).digest("base64url").slice(0, 22),
      problems: problems.map((p) => ({ letter: p.letter, points: p.points })),
      rows: board.rows.slice((page - 1) * BOARD_PAGE, page * BOARD_PAGE).map(row),
      mine: mine === null ? null : row(mine),
      total: board.rows.length,
      page,
    };
  }

  async attemptBoard(claims: AttemptClaims, page = 1) {
    const { contest } = await this.#ofAttempt(claims);
    return this.#publicBoard(claims.orgId, contest, claims.attemptId, page);
  }

  async learnerBoard(access: LearnerAccess, slug: string, page = 1) {
    const contest = await this.#bySlug(access, slug);
    const registration = access.learner === null ? null : await this.#contests.registration(this.#learnerScope(access), contest.id, access.learner.id);
    return this.#publicBoard(access.site.orgId, contest, registration?.attemptId ?? null, page);
  }

  /** A learner's own result (§5.2 #62): provisional until published; open cases a count only. */
  async result(access: LearnerAccess, slug: string) {
    const learner = access.learner;
    if (learner === null) throw new ContestError(403, "sign_in_required", "Sign in first");
    const contest = await this.#bySlug(access, slug);
    const orgId = access.site.orgId;
    const scope = staffScope(orgId);
    const registration = await this.#contests.registration(this.#learnerScope(access), contest.id, learner.id);
    if (registration === null || registration.attemptId === null) throw new ContestError(404, "not_entered", "You did not take this contest");
    // One waiting in the lobby has an attempt already: what the contest asks opens at its start, here as everywhere (brief()).
    if (this.#now() < clockOf(contest).revealAt) throw new ContestError(403, "contest_not_started", "The contest has not started: your result is here once you have taken it");
    const problems = await this.#contests.problems(scope, contest.id);
    const board = await this.#publicStandings(orgId, contest, registration.attemptId);
    const own = board.rows.find((s) => s.attemptId === registration.attemptId) ?? null;
    const cases = await this.#contests.casesOf(scope, registration.attemptId);
    const pages = contest.state === "published" ? await this.released?.(orgId, contest.id) : undefined;
    const mcq = await this.#mcqResult(orgId, contest, registration.attemptId);
    return {
      slug: contest.slug,
      title: contest.title,
      state: contest.state as Exclude<ContestState, "draft" | "cancelled">,
      rated: contest.rated,
      provisional: contest.state !== "published",
      rank: own?.rank ?? null,
      of: board.rows.length,
      solved: own?.solved ?? 0,
      penalty: own?.penalty ?? null,
      score: own?.score ?? null,
      problems: problems.map((p) => {
        const cell = own?.cells.find((c) => c.letter === p.letter);
        return { letter: p.letter, title: textsOf(p).title, points: p.points, solved: cell?.solved ?? false, minute: cell?.minute ?? null, wrong: cell?.wrong ?? 0, score: cell?.score ?? null, editorial: pages?.get(p.letter) ?? null };
      }),
      inReview: cases.open,
      integrity: cases.told.map((c) => ({ id: c.id, kind: c.kind as IntegrityKind, state: c.state as CaseState, appealDeadline: c.appealDeadline })),
      mcq,
      ...(contest.checks?.codeQuestions === true ? { codeQuestions: true } : {}),
    };
  }

  /** The attempt's MCQs for its result (contest CB): marks and the key only once the results are published. */
  async #mcqResult(orgId: OrgId, contest: ContestRecord, attemptId: string): Promise<LearnerMcqResult | null> {
    const exam = await this.#o.exams.contestExam(orgId, toExamId(contest.examId));
    if (exam === null || !exam.questions.some((q) => q.kind === "mcq")) return null;
    let answers: ReadonlyMap<string, string> = new Map();
    try {
      answers = await this.#o.exams.contestAnswers({ orgId, attemptId: toAttemptId(attemptId) });
    } catch (error) {
      if (!(error instanceof AttemptError)) throw error;
    }
    const result = learnerMcqResult(exam, answers, contest.state === "published");
    // While it runs, how many were answered and no question: they are read in the contest alone, on its one device.
    return result !== null && this.#now() < Date.parse(contest.endsAt) ? { ...result, items: [] } : result;
  }
}

// --- pure helpers ---------------------------------------------------------------------------------------------------------------

/** A contest's draft as the route takes it (contest-schemas.ts contestDraftBody): what is left out takes its default. */
export type ContestDraftInput = Partial<ContestSettings> & {
  readonly slug: string;
  readonly title: string;
  readonly startsAt: string;
  readonly endsAt: string;
  readonly preset: ProctoringPreset;
  readonly proctoring?: ProctoringPolicy;
};

export type ContestPatchInput = Partial<ContestSettings> & {
  readonly seen: string;
  readonly proctoring?: ProctoringPolicy;
  readonly labNetworks?: readonly string[];
  readonly startTogether?: boolean;
};

/** The defaults of migration 0091, for what a draft leaves out. */
export function withDefaults(draft: ContestDraftInput): ContestSettings {
  return {
    title: draft.title,
    description: draft.description ?? "",
    visibility: draft.visibility ?? "listed",
    rated: draft.rated ?? true,
    registrationOpensAt: draft.registrationOpensAt ?? null,
    registrationClosesAt: draft.registrationClosesAt ?? null,
    lobbyMinutes: draft.lobbyMinutes ?? 30,
    startsAt: new Date(draft.startsAt).toISOString(),
    endsAt: new Date(draft.endsAt).toISOString(),
    lateEntryMinutes: draft.lateEntryMinutes ?? 15,
    scoring: draft.scoring ?? "icpc",
    penaltyMinutes: draft.penaltyMinutes ?? 20,
    wrongPenaltyPoints: draft.wrongPenaltyPoints ?? 0,
    freezeMinutes: draft.freezeMinutes ?? 0,
    results: draft.results ?? "after_review",
    feedback: draft.feedback ?? "first_failure",
    maxSubmitsPerProblem: draft.maxSubmitsPerProblem ?? 50,
    languages: draft.languages ?? ["cpp", "java", "python"],
    preset: draft.preset,
    eligibility: draft.eligibility ?? { kind: "open" },
    capacity: draft.capacity ?? null,
    adultsOnly: draft.adultsOnly ?? false,
    appealDays: draft.appealDays ?? 7,
    mediaKeepDays: draft.mediaKeepDays ?? 90,
    identityReviewTop: draft.identityReviewTop ?? 100,
    ...(draft.checks === undefined ? {} : { checks: draft.checks }),
  };
}

/** Only the fields given. */
function definedOf<T extends Record<string, unknown>>(patch: T): { [K in keyof T]?: Exclude<T[K], undefined> } {
  return Object.fromEntries(Object.entries(patch).filter(([, v]) => v !== undefined)) as { [K in keyof T]?: Exclude<T[K], undefined> };
}

/** What 0091 would refuse, said first, and the proctoring that does not fit together (core proctoringProblems). */
function refuseSettings(s: ContestSettings, policy: ProctoringPolicy): void {
  const start = Date.parse(s.startsAt);
  const end = Date.parse(s.endsAt);
  if (!(end > start)) throw new ContestError(422, "invalid_times", "The contest ends after it starts");
  if (end - start > 12 * 60 * 60_000) throw new ContestError(422, "invalid_times", "A contest is at most 12 hours long");
  if (s.freezeMinutes * 60_000 >= end - start) throw new ContestError(422, "invalid_times", "The freeze is shorter than the contest");
  if (s.registrationOpensAt !== null && s.registrationClosesAt !== null && Date.parse(s.registrationOpensAt) >= Date.parse(s.registrationClosesAt)) throw new ContestError(422, "invalid_times", "Registration closes after it opens");
  if (s.registrationClosesAt !== null && Date.parse(s.registrationClosesAt) > end) throw new ContestError(422, "invalid_times", "Registration closes before the contest ends");
  if (s.rated && s.feedback === "all_verdicts") throw new ContestError(422, "feedback_leaks_tests", "A rated contest does not tell every test's letter: each letter is a little of a hidden test's input");
  if (new Set(s.languages).size !== s.languages.length) throw new ContestError(422, "invalid", "A language is given twice");
  const problems = proctoringProblems(policy);
  if (problems.length > 0) throw new ContestError(422, "invalid_proctoring", problems[0]!.message, { problems });
}

/** The exam's time: from the lobby's opening to the end (§5.4 schedule). */
const durationOf = (c: Pick<ContestSettings, "startsAt" | "endsAt" | "lobbyMinutes">): number => Date.parse(c.endsAt) - lobbyOpensAt(c);

/** The exam's window (§2.5): the lobby's opening to the end, closing hard. */
const windowOf = (c: ContestRecord) => ({ opensAt: new Date(lobbyOpensAt(c)).toISOString(), closesAt: c.endsAt, hardClose: true });

/** A contest's exam: contest mode, its proctoring, no viva, every answer revisable. */
function examOf(id: string, s: ContestSettings, policy: ProctoringPolicy, questions: readonly Question[]): Exam {
  return { id: toExamId(id), title: s.title, questions, policy: { durationMs: durationOf(s), allowRevision: true, vivaTriggerRatio: 1, proctoring: policy, mode: "contest" } };
}

const settingsOf = (c: ContestSettings): ContestSettings => ({
  title: c.title,
  description: c.description,
  visibility: c.visibility,
  rated: c.rated,
  registrationOpensAt: c.registrationOpensAt,
  registrationClosesAt: c.registrationClosesAt,
  lobbyMinutes: c.lobbyMinutes,
  startsAt: c.startsAt,
  endsAt: c.endsAt,
  lateEntryMinutes: c.lateEntryMinutes,
  scoring: c.scoring,
  penaltyMinutes: c.penaltyMinutes,
  wrongPenaltyPoints: c.wrongPenaltyPoints,
  freezeMinutes: c.freezeMinutes,
  results: c.results,
  feedback: c.feedback,
  maxSubmitsPerProblem: c.maxSubmitsPerProblem,
  languages: c.languages,
  preset: c.preset,
  eligibility: c.eligibility,
  capacity: c.capacity,
  adultsOnly: c.adultsOnly,
  appealDays: c.appealDays,
  mediaKeepDays: c.mediaKeepDays,
  identityReviewTop: c.identityReviewTop,
  ...(c.checks === undefined ? {} : { checks: c.checks }),
});

const sameChecks = (a: ContestChecks | undefined, b: ContestChecks | undefined): boolean => CONTEST_CHECK_IDS.every((id) => (a?.[id] ?? false) === (b?.[id] ?? false));

/** A letter's place by default: A first. */
const letterPosition = (letter: string): number => letter.charCodeAt(0) - 65;

/** How many tests a question has, stored ones too. */
export const testCount = (q: CodeQuestion): number => q.storedTests?.count ?? (q.tests ?? []).length;

function clockOf(contest: ContestRecord): ContestClock {
  const startsAt = Date.parse(contest.startsAt);
  const pausedAt = contest.pausedAt === null ? null : Date.parse(contest.pausedAt);
  // A cancelled contest's problems never open, whoever was in its lobby (their private problems may be used again);
  // nor a draft's. A pause from before the start holds them back until it ends (§5.6).
  const closed = contest.state === "cancelled" || contest.state === "draft";
  const revealAt = closed || (pausedAt !== null && pausedAt <= startsAt) ? Number.MAX_SAFE_INTEGER : startsAt;
  return { revealAt, paused: pausedAt !== null };
}

/** The rules a learner registers against (their SHA-256 is the registration's rules_version). */
export function rulesOf(c: ContestRecord, policy: ProctoringPolicy): readonly string[] {
  const rules = [
    `The contest runs from ${ist(c.startsAt)} to ${ist(c.endsAt)} (IST). The lobby opens ${c.lobbyMinutes} minutes before; a first entry is let in until ${c.lateEntryMinutes} minutes after the start.`,
    c.scoring === "icpc"
      ? `ICPC scoring: problems solved, then time. Each wrong submission before a problem is accepted adds ${c.penaltyMinutes} minutes; a compile error adds nothing.`
      : `IOI scoring: points for each group of tests passed, the best of your submissions${c.wrongPenaltyPoints > 0 ? `, less ${c.wrongPenaltyPoints} for each wrong submission before the best` : ""}.`,
    `At most ${c.maxSubmitsPerProblem} submissions a problem, one judged at a time. Languages: ${c.languages.join(", ")}.`,
    c.feedback === "samples_only" ? "A submission tells you how it did on the samples only, and the board stays frozen until the contest ends." : c.feedback === "all_verdicts" ? "A submission tells you each test's verdict, never a hidden test's input or output." : "A submission tells you its verdict and the number of the first test it failed, never a hidden test's input or output.",
    ...(c.freezeMinutes > 0 && c.feedback !== "samples_only" ? [`The board freezes for the last ${c.freezeMinutes} minutes; your own row stays live.`] : []),
    "Your own work only: nobody else, no other device, and no AI or website may help you. The assistant and editorials are closed during the contest.",
    ...(policy.fullscreen?.enforce === true ? [`The contest is taken in full screen${policy.fullscreen.autoSubmitAfter !== null ? `; leaving it ${policy.fullscreen.autoSubmitAfter} times submits your contest` : ""}.`] : []),
    "What the proctoring records is looked at by people; nothing is decided about you without a person, a second person's agreement, and your chance to appeal.",
    ...(c.rated ? [] : ["This contest is unrated: it changes nobody's contest rating."]),
    ...(c.checks?.order === true ? ["Each candidate sees the problems, and their examples, in an order of their own. Every problem has the same letter and points for everyone, and the order says nothing of which is easier."] : []),
    ...(c.checks?.hiddenNumbers === true ? ["On some problems, candidates are judged on different hidden tests. They are of the same number, kind and size for everyone, and were made and checked before the contest."] : []),
    ...(c.checks?.codeQuestions === true ? ["Once you finish, you are asked two short questions about your own accepted code. They change no score and no rank: a reviewer may read your answers."] : []),
  ];
  return rules;
}

export const rulesVersionOf = (rules: readonly string[]): string => sha256(JSON.stringify(rules));

/** What a contest's proctoring will observe, one row each (§3.1 L2 "Kya dekha jaayega"). */
export function signalsOf(policy: ProctoringPolicy) {
  const signals: { key: "camera" | "identity" | "face" | "screen" | "second_screen" | "phone" | "fullscreen" | "paste" | "keys" | "devtools" | "sound" | "one_device" | "network"; label: string }[] = [];
  if (policy.snapshotEverySeconds !== null) signals.push({ key: "camera", label: `Webcam photos every ${policy.snapshotEverySeconds} seconds` });
  if (policy.identity) signals.push({ key: "identity", label: "A selfie and a photo ID before you start" });
  if (policy.faceCheck === true) signals.push({ key: "face", label: "Your face checked on your device: none, more than one, or turned away" });
  if (policy.screenShare === true) signals.push({ key: "screen", label: `Your whole screen shared${policy.screenSnapshotEverySeconds != null ? `, a picture every ${policy.screenSnapshotEverySeconds} seconds` : ""}` });
  if (policy.singleScreen !== undefined) signals.push({ key: "second_screen", label: policy.singleScreen === "require" ? "No second screen while you take it" : "A second screen recorded" });
  if (policy.thirdEye != null) signals.push({ key: "phone", label: `Your phone on the desk as a second camera, a photo every ${policy.thirdEye.everySeconds} seconds` });
  if (policy.fullscreen?.enforce === true) signals.push({ key: "fullscreen", label: "Full screen, and every exit from it" });
  if (policy.clipboard !== undefined) signals.push({ key: "paste", label: policy.clipboard === "block_outside" ? "Pasting from outside the page refused" : "Copies and pastes recorded" });
  if (policy.blockKeys === true) signals.push({ key: "keys", label: "Right-click, print and developer-tools keys refused, and every try recorded" });
  if (policy.devtools === true) signals.push({ key: "devtools", label: "Developer tools opened" });
  if (policy.audio === true) signals.push({ key: "sound", label: "How loud the room is (no sound is recorded)" });
  if (policy.singleDevice !== false) signals.push({ key: "one_device", label: "One device at a time" });
  signals.push({ key: "network", label: "Your network address and browser, locked with your data" });
  return signals;
}

/** A guardian's notice as shown and hashed: English, Hindi and Hinglish lines (privacy.ts GuardianNotice has this shape). */
export interface GuardianNoticeText {
  readonly version: number;
  readonly hash: string;
  readonly lines: readonly string[];
  readonly hi: readonly string[];
  readonly hiLatn: readonly string[];
}

/**
 * The guardian's notice (§12.2) when lane C1c's is not wired or the organisation has no privacy settings: what their
 * child's contest records, in English, Hindi and Hinglish, hashed as shown.
 */
export function guardianNoticeOf(contest: ContestRecord, policy: ProctoringPolicy): GuardianNoticeText {
  const signals = signalsOf(policy).map((s) => s.label);
  const lines = [
    `${contest.title} is a proctored coding contest from ${ist(contest.startsAt)} to ${ist(contest.endsAt)} (IST).`,
    "While your child takes it, this is recorded:",
    ...signals,
    "What is recorded is looked at by people; nothing is decided about your child without a person, a second person's agreement, and an appeal.",
    `Photos are deleted ${contest.mediaKeepDays} days after the results are published. You may ask for your child's data to be shown, corrected or deleted.`,
    "By agreeing you say you are their parent or lawful guardian, and 18 or older.",
  ];
  const hi = [
    `${contest.title} एक निगरानी वाली कोडिंग प्रतियोगिता है, ${ist(contest.startsAt)} से ${ist(contest.endsAt)} (IST) तक।`,
    "आपके बच्चे के भाग लेते समय ऊपर लिखी चीज़ें रिकॉर्ड होती हैं।",
    "रिकॉर्ड को लोग देखते हैं; किसी व्यक्ति, दूसरे व्यक्ति की सहमति और अपील के बिना आपके बच्चे के बारे में कुछ तय नहीं होता।",
    `परिणाम प्रकाशित होने के ${contest.mediaKeepDays} दिन बाद फ़ोटो मिटा दी जाती हैं।`,
    "सहमति देकर आप कहते हैं कि आप उनके माता-पिता या कानूनी अभिभावक हैं, और 18 वर्ष या उससे बड़े हैं।",
  ];
  const hiLatn = [
    `${contest.title} ek proctored coding contest hai, ${ist(contest.startsAt)} se ${ist(contest.endsAt)} (IST) tak.`,
    "Aapke bachche ke contest dete waqt upar likhi cheezein record hoti hain.",
    "Record ko log dekhte hain; kisi insaan, doosre insaan ki sahmati aur appeal ke bina aapke bachche ke baare me kuch tay nahi hota.",
    `Results publish hone ke ${contest.mediaKeepDays} din baad photos mita di jaati hain.`,
    "Sahmati dekar aap kehte hain ki aap unke mata-pita ya kanooni abhibhavak hain, aur 18 saal ya usse bade hain.",
  ];
  const version = 1;
  return { version, hash: sha256(canonicalize({ version, lines, hi, hiLatn })), lines, hi, hiLatn };
}

function guardianView(record: Awaited<ReturnType<ContestStores["contests"]["guardian"]>>) {
  if (record === null) return { required: true, state: "none" as const, channel: null, contactMasked: null, guardianName: null, codeExpiresAt: null, sendsLeft: 5, triesLeft: 5, decidedAt: null, mayAsk: true };
  return {
    required: true,
    state: record.state,
    channel: record.channel,
    contactMasked: maskContact(record.channel, record.contact),
    guardianName: record.guardianName === "" ? null : record.guardianName,
    codeExpiresAt: record.state === "pending" ? record.codeExpiresAt : null,
    sendsLeft: Math.max(0, 5 - record.sends),
    triesLeft: Math.max(0, 5 - record.tries),
    decidedAt: record.decidedAt,
    /** A refusal stands until staff let them ask again. */
    mayAsk: record.state !== "given" && (record.state !== "refused" || record.askAgainAt !== null),
  };
}

const guardianRefused = () => new ContestError(409, "guardian_refused", "Your parent or guardian did not agree. To ask again, write to the contest's organisers: they can let you");

/** Enough of a contact to recognise it: a…@gmail.com, ••••••4321. */
export function maskContact(channel: "email" | "phone", contact: string): string | null {
  if (contact === "") return null;
  if (channel === "phone") return `${"•".repeat(Math.max(0, contact.length - 4))}${contact.slice(-4)}`;
  const at = contact.lastIndexOf("@");
  return at <= 0 ? "•••" : `${contact[0]}…${contact.slice(at)}`;
}

/** HMAC-SHA256 under a key derived from the server's key for this use alone, hex. */
/**
 * A contest's start PIN: six digits from the server's secret and the contest's id, the same on every screen that
 * asks, never stored and never in the policy the candidate's page reads.
 */
export const startPinOf = (secret: string, contestId: string): string =>
  String(createHmac("sha256", secret).update(`parikshaa-start-pin.${contestId}`).digest().readUInt32BE(0) % 1_000_000).padStart(6, "0");

const createHmacHex = (key: string, text: string): string =>
  createHmac("sha256", createHmac("sha256", key).update("parikshaa-guardian-links").digest()).update(text).digest("hex");

/** An address as a list compares it: trimmed, without case. */
const normalEmail = (email: string): string => email.trim().toLowerCase();

/** A plain email: its text, and the same as HTML, each paragraph escaped. */
function emailOf(to: string, subject: string, text: string) {
  const escape = (t: string) => t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  return { to, subject, text, html: text.split("\n\n").map((p) => `<p>${escape(p).replace(/\n/g, "<br>")}</p>`).join("\n") };
}

/** 20 Dec 2026, 15:30, as a person in India reads it. */
export function ist(iso: string): string {
  return new Date(iso).toLocaleString("en-IN", { timeZone: "Asia/Kolkata", day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit", hour12: false });
}

const boardProblems = (problems: readonly ContestProblemRecord[]): BoardProblem[] => problems.map((p) => ({ letter: p.letter, points: p.points, groups: p.groups }));

const boardSettings = (c: ContestRecord, pauses: readonly { readonly startedAt: number; readonly endedAt: number | null }[]): BoardSettings => ({
  scoring: c.scoring,
  startsAt: Date.parse(c.startsAt),
  penaltyMinutes: c.penaltyMinutes,
  wrongPenaltyPoints: c.wrongPenaltyPoints,
  pauses,
});

const boardSubmission = (r: { attemptId: string; letter: string; seq: number; at: string; verdict: VerdictCode; score: number | null; verdicts: string | null }): BoardSubmission => ({
  attemptId: r.attemptId,
  letter: r.letter,
  seq: r.seq,
  at: Date.parse(r.at),
  verdict: r.verdict,
  score: r.score,
  verdicts: r.verdicts,
});

/**
 * When a Submit stops (§5.5): ICPC, and first_failure feedback, at the first failure; IOI by groups (a group's first
 * failure skips the rest of it); always at a second time limit, and once the tests took min(60 s, 2 × tests × the
 * language's time limit).
 */
export function stopRuleOf(contest: ContestRecord, problem: ContestProblemRecord, question: CodeQuestion, language: string, tests: number): StopRule {
  const timeMs = limitsFor(question, language)?.timeMs ?? 2000;
  const wallMs = Math.max(1000, Math.min(SUBMIT_WALL_MS, 2 * tests * timeMs));
  if (contest.scoring === "icpc") return { afterFailures: 1, wallMs };
  if (problem.groups.length > 0) return { groups: problem.groups.map((g) => ({ from: g.from, to: g.to })), wallMs };
  return { wallMs };
}

const judgeErrorVerdict = (at: Date) => ({
  verdict: "judge_error" as const,
  passed: null,
  total: null,
  score: null,
  verdicts: "",
  timesMs: [],
  maxTimeMs: null,
  maxMemoryKb: null,
  firstFailed: null,
  stoppedEarly: false,
  runnerMs: 0,
  judgedAt: at,
});

/** What the judge said, as contest_submissions keeps it: every test that ran, in order, for staff. */
function verdictRow(contest: ContestRecord, problem: ContestProblemRecord, judged: Awaited<ReturnType<ExamService["judgeContest"]>>, at: Date) {
  const total = judged.tests.length;
  if (!judged.result.compiled) {
    return { verdict: "compile_error" as const, passed: 0, total, score: contest.scoring === "ioi" ? 0 : null, verdicts: "", timesMs: [], maxTimeMs: null, maxMemoryKb: null, firstFailed: null, stoppedEarly: false, runnerMs: judged.runnerMs, judgedAt: at };
  }
  const order = new Map(judged.tests.map((t, i) => [t.id, i]));
  const ran = [...judged.result.tests].sort((a, b) => (order.get(a.id) ?? 0) - (order.get(b.id) ?? 0));
  const statuses = ran.map((t) => t.status as TestStatusName);
  const verdict = verdictOf({ compiled: true, statuses, total }, contest.scoring === "ioi") as Exclude<VerdictCode, "pending">;
  const failed = ran.find((t) => t.status !== "passed");
  const letters = statuses.map(verdictChar).join("");
  const points = contest.scoring === "ioi" ? ioiPoints({ letter: problem.letter, points: problem.points, groups: problem.groups }, { verdict, score: problem.groups.length > 0 ? null : weightedPoints(problem.points, judged.tests, ran), verdicts: letters }) : null;
  return {
    verdict,
    passed: ran.filter((t) => t.status === "passed").length,
    total,
    score: points === null ? null : Math.round(points * 100) / 100,
    verdicts: letters,
    timesMs: ran.map((t) => Math.max(0, Math.round(t.timeMs))),
    maxTimeMs: ran.length === 0 ? null : Math.max(...ran.map((t) => Math.round(t.timeMs))),
    maxMemoryKb: ran.some((t) => t.memoryKb !== null) ? Math.max(...ran.map((t) => t.memoryKb ?? 0)) : null,
    firstFailed: failed === undefined ? null : (order.get(failed.id) ?? 0) + 1,
    stoppedEarly: judged.result.stoppedEarly === true || ran.length < total,
    runnerMs: judged.runnerMs,
    judgedAt: at,
  };
}

type VerdictRow = ReturnType<typeof verdictRow>;

/** IOI without groups (§5.5.7): the points × the weight of the tests passed over every test's (core scoreTests); a test never run is not passed. */
export function weightedPoints(points: number, tests: readonly { readonly id: string; readonly weight: number }[], ran: readonly { readonly id: string; readonly status: string }[]): number {
  const passed = new Set(ran.filter((t) => t.status === "passed").map((t) => t.id));
  const total = tests.reduce((sum, t) => sum + t.weight, 0);
  if (total <= 0) return 0;
  return (points * tests.filter((t) => passed.has(t.id)).reduce((sum, t) => sum + t.weight, 0)) / total;
}

/**
 * What a candidate is told of a verdict (§5.5 point 6): the verdict and counts; the first failure's number
 * (first_failure); each test's letter (all_verdicts, unrated contests only); IOI groups; the samples' own run (their
 * input, output, time and memory, nothing of a hidden test); once accepted, the slowest time and the most memory in
 * coarse buckets. With samples_only, how the samples went and nothing that rests on a hidden test.
 */
function told(contest: ContestRecord, problem: ContestProblemRecord, row: VerdictRow, judged: Awaited<ReturnType<ExamService["judgeContest"]>>, order?: readonly number[]) {
  const samples = judged.tests.flatMap((t, i) => (t.hidden ? [] : [{ test: t, number: i + 1 }]));
  const byId = new Map(judged.result.compiled ? judged.result.tests.map((t) => [t.id, t] as const) : []);
  return {
    ...toldOfRow(contest, problem, row, samples.length, order),
    samples: inOwnOrder(order, samples).flatMap(({ test, number }) => {
      const r = byId.get(test.id) as TestResult | undefined;
      return r === undefined ? [] : [{ number: ownNumber(order, number)!, status: r.status, timeMs: r.timeMs, memoryKb: r.memoryKb, input: test.input, expectedOutput: test.expected, stdout: r.stdout }];
    }),
    compileOutput: judged.result.compiled ? null : judged.result.compileOutput,
  };
}

/** The verdicts that rest on the tests: the rest (waiting, a compile error, the judge's own) say nothing of one. */
const OF_TESTS: ReadonlySet<VerdictCode> = new Set(["accepted", "partial", "wrong_answer", "time_limit", "memory_limit", "runtime_error"]);

/** The verdict as the contest's feedback tells it. samples_only: of the samples alone, the first ones the judge ran (`samples` of them). */
function toldVerdict(contest: ContestRecord, row: { readonly verdict: VerdictCode; readonly verdicts: string | null }, samples: number): VerdictCode | "samples_passed" {
  if (contest.feedback !== "samples_only" || !OF_TESTS.has(row.verdict)) return row.verdict;
  const ran = (row.verdicts ?? "").slice(0, samples);
  const failed = [...ran].find((letter) => letter !== "A");
  if (failed !== undefined) return verdictOf({ compiled: true, statuses: [STATUS_OF[failed] as TestStatusName], total: 1 }, false);
  return ran.length < samples ? "time_limit" : "samples_passed";
}

/** The same, from a stored row (own submissions): nothing of a sample's output, which a row does not keep. `samples`: how many the problem has. */
function toldOfRow(contest: ContestRecord, problem: ContestProblemRecord, row: Pick<VerdictRow, "verdict" | "passed" | "total" | "score" | "verdicts" | "firstFailed" | "maxTimeMs" | "maxMemoryKb"> | ContestSubmissionRecord, samples: number, order?: readonly number[]) {
  const everyTest = contest.feedback !== "samples_only";
  const letters = row.verdicts ?? "";
  const verdict = toldVerdict(contest, row, samples);
  // A program's time and memory follow what it reads: of the hidden tests they are told once it passed them all.
  const cost = everyTest && row.verdict === "accepted";
  return {
    verdict,
    passed: everyTest ? row.passed : null,
    total: everyTest ? row.total : null,
    firstFailed: contest.feedback === "first_failure" ? ownNumber(order, row.firstFailed) : null,
    score: everyTest ? row.score : null,
    ...(everyTest && problem.groups.length > 0 && letters !== "" ? { groups: groupView(problem, letters) } : {}),
    ...(contest.feedback === "all_verdicts" && !contest.rated ? { statuses: letters } : {}),
    maxTimeBucket: !cost || row.maxTimeMs === null ? null : Math.floor(row.maxTimeMs / 100) * 100,
    maxMemoryBucket: !cost || row.maxMemoryKb === null ? null : Math.floor(row.maxMemoryKb / 4096) * 4,
    penaltyMinutes: contest.scoring === "icpc" && ["wrong_answer", "time_limit", "memory_limit", "runtime_error"].includes(verdict) ? contest.penaltyMinutes : null,
  };
}

function groupView(problem: ContestProblemRecord, letters: string) {
  const passed = groupsPassed(letters, problem.groups);
  return problem.groups.map((g, i) => ({ label: g.label, points: g.points, earned: passed[i] ? g.points : 0, passed: passed[i] === true }));
}

const STATUS_OF: Readonly<Record<string, string>> = { A: "passed", W: "wrong_answer", T: "time_limit", M: "memory_limit", R: "runtime_error", E: "checker_error" };

function staffSubmission(s: ContestSubmissionRecord, displayName: string) {
  return {
    id: s.id,
    seq: s.seq,
    attemptId: s.attemptId,
    displayName,
    letter: s.letter,
    questionId: s.questionId,
    at: s.at,
    language: s.language,
    codeSha256: s.codeSha256,
    verdict: s.verdict,
    passed: s.passed,
    total: s.total,
    score: s.score,
    verdicts: s.verdicts,
    timesMs: s.timesMs,
    maxTimeMs: s.maxTimeMs,
    maxMemoryKb: s.maxMemoryKb,
    firstFailed: s.firstFailed,
    stoppedEarly: s.stoppedEarly,
    runnerMs: s.runnerMs,
    afterEnd: s.afterEnd,
    judgedAt: s.judgedAt,
    voidedAt: s.voidedAt,
    voidedBy: s.voidedBy,
    voidReason: s.voidReason,
  };
}

/** Whether an id has a contest question's shape (newQuestionId). */
export const isContestQuestionId = (id: string): boolean => CONTEST_QUESTION_ID.test(id);
