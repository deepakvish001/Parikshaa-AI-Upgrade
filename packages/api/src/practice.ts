import { randomBytes } from "node:crypto";
import {
  candidateQuestion,
  decodeCodeAnswer,
  encodeCodeAnswer,
  hasTests,
  languagesOf,
  limitsFor,
  runnable,
  sampleTests,
  scoreDeterministic,
  pairsWithin,
  similarPairs,
  checkPredict,
  DEFAULT_LEARN_CONFIG,
  familyOf,
  EMPTY_PROBLEM_EXTRAS,
  publicExtras,
  rightNumber,
  socialProof,
  type LearnConfig,
  type SignInMethod,
  type PatternSetting,
  type ProblemExtras,
  type CandidateQuestion,
  type CodeAnswer,
  type ContestKind,
  type ProblemApproach,
  type ProblemFollowUp,
  type ProblemLevel,
  type ProblemQA,
  type CodeQuestion,
  decodeWebFiles,
  encodeProject,
  ownServerCheck,
  runOf,
  isWebQuestion,
  submittedFiles,
  WEB_LANGUAGE,
  webSetupOf,
  type ServerRuns,
  type OrgId,
  type Question,
  type TextLanguage,
  topicsToRead,
  type OwnFamily,
  type ProblemFamily,
  type ProblemPart,
  START_PROBLEMS,
  topicsOf,
  type RightNumber,
} from "@parikshaa/core";
import { isLanguage, RunnerUnavailable, type CodeRunner, type RunRequest, type RunResult, type StopReason, type StopRule } from "@parikshaa/runner";
import {
  practiceLearner,
  practiceStaff,
  type Contest,
  type CourseOrder,
  type Difficulty,
  type Learner,
  type News,
  type PageSeo,
  type PeerSolution,
  type PracticeProblem,
  type PracticeSite,
  type PracticeStore,
  type ProblemBrief,
  type ProblemDraft,
  type ProblemStats,
  type QuestionBank,
  type SessionOrigin,
  type Submission,
} from "@parikshaa/store";
import {
  localizeProblem,
  NO_EMBEDS,
  problemMediaAccess,
  questionFigures,
  questionTexts,
  seoOf,
  servedMarkdown,
  servedQuestion,
  titleIn,
  titleLanguages,
  VisualDocs,
  type LearnMedia,
  type MediaView,
  type PageEmbeds,
  type PageMedia,
  type VisualAnswer,
  type VisualView,
} from "./content-view.js";
import { courseHeadings, type CourseHeadings } from "./course-problems.js";
import { familyHeadings } from "./problem-families.js";
import { KeptStats, keyOf, WrittenLists, type ListAnswer, type Standing } from "./problem-list.js";
import { publishedProblems, type PublishedProblems, type StampedCache } from "./published-content.js";
import { CONTENT_LANE_DEFAULTS, JudgeQueue, LEARNER_AT_ONCE, WEB_JUDGE_DEFAULTS, type JudgeLane, type JudgeOptions } from "./judge-queue.js";
import { editorialPrograms } from "./editorial-code.js";
import { isPlainEmailAddress } from "./linear-text.js";
import { RateLimiter } from "./rate-limit.js";
import { digest, hashPassword, passwordMatches, type Actor } from "./staff-auth.js";
import { hiddenCostTold, TestSets } from "./test-sets.js";

/**
 * Practice (ROADMAP §15): what a learner does on an institution's practice
 * site, and what its staff do to run one.
 *
 * Learners are not candidates. Nothing here is written to the integrity
 * ledger, and nothing a learner does touches an exam. What they share with
 * candidates is the code runner and the rule about tests: a hidden test comes
 * back as its verdict alone, never its input — the same problem may be set in
 * an exam next month. How long it took and how much memory is told only once
 * every test has passed (`hiddenCostTold`, test-sets.ts).
 */

const SESSION_PREFIX = "pl_";
const SESSION_TTL_MS = 30 * 24 * 60 * 60 * 1000;
/** Failed submissions after which the editorial opens even to someone who has not solved it. */
export const EDITORIAL_AFTER_FAILURES = 3;
/** ICPC's rule: each wrong submission before the accepted one costs this many minutes. */
export const PENALTY_MINUTES = 20;
/** How long a contest's scoreboard is kept before it is read again. */
const BOARD_KEEP_MS = 5_000;
/** What one learner may submit in 24 hours: far more than practice or a contest asks, and no more than is kept for good. `bytes`: their text as it is stored. */
const SUBMITS_A_DAY = { count: 1_000, bytes: 20_000_000 } as const;

export class PracticeError extends Error {
  constructor(
    readonly code:
      | "not_found"
      | "closed"
      | "invalid"
      | "email_taken"
      | "sign_in_failed"
      | "slug_taken"
      | "not_practicable"
      | "language_not_offered"
      /** A step before it is still to be done (Work with AI). */
      | "not_yet"
      | "too_many_runs"
      | "contest_not_started"
      | "email_not_verified"
      /** A confirmation link opened where nobody is signed in, or where another account is (practice-identity.ts): 403, and nothing is confirmed. */
      | "sign_in_to_confirm"
      | "other_account"
      /** The site is for adults, and this person has not said they are one (0172): 403. */
      | "adult_needed"
      | "plus_required"
      | "no_credits"
      | "tutor_closed"
      | "in_timed_set"
      | "unavailable"
      | "payment_invalid"
      | "not_configured"
      | "no_coins"
      | "sold_out"
      /** Staff changed an item's price after the page read it: nothing is spent until the learner sees the new one. */
      | "price_changed"
      | "limit_reached"
      | "too_new"
      | "coupon_invalid"
      | "too_large"
      | "busy"
      /** A paid-plan feature not open yet (Sahayak's AI while `TUTOR_COMING_SOON`): 403, and nothing is spent. */
      | "coming_soon"
      /** The problem is in a proctored contest running now (docs/learn/CONTEST.md §8.4 #9): 403 until it ends. */
      | "in_live_contest"
      /** A stage test's problem, put where learners would meet it outside the test (migration 0116): 409, staff only. */
      | "reserved"
      /** A takedown (content-takedowns.ts) that waits for a running contest, or of what is down already: 409, staff only. */
      | "contest_running"
      | "taken_down"
      /** A stage test's attempt that is over takes no more runs or submissions: 409. */
      | "test_over"
      /** Another page saved it since this one read it: read it again. */
      | "changed_elsewhere"
      /** The learner's questions on their own code are open: Run waits for them. 409. */
      | "questions_open"
      /** Something the learner's stage test keeps shut while it runs: 409 until it ends. */
      | "test_running"
      /** Battles (learn-battles.ts): a contest runs; I am in another one; it was taken or called off; the friend is not there; nothing left to play on; Submit waits. */
      | "battles_closed"
      | "battle_running"
      | "battle_gone"
      | "friend_away"
      | "no_battle_problem"
      | "submit_closed"
      /** Friends in Battles (learn-friends.ts): they are not my friend; one of us may not write yet, or was stopped; I am in a battle; too many already. */
      | "not_friends"
      | "chat_closed"
      | "chat_agree"
      | "in_battle"
      | "too_many_friends"
      /** The file is not as it was when Sahayak proposed its change (project-agent.ts): nothing is changed. 409. */
      | "change_moved",
    message: string,
  ) {
    super(message);
    this.name = "PracticeError";
  }
}

/**
 * Refuses what a site keeps for learners it knows enough of: submitting, discussing, a battle, a timed test. A site may
 * ask for a confirmed address (0015), and for a learner's word that they are 18 or older (0172).
 */
export async function assertMayContribute(store: Pick<PracticeStore, "signInSettings">, orgId: OrgId, learner: Learner): Promise<void> {
  if (learner.emailVerified && learner.adult === true) return;
  const settings = await store.signInSettings(orgId);
  if (settings.adultsOnly && learner.adult !== true) throw new PracticeError("adult_needed", "This site is for people who are 18 or older. Say that you are, on any page of Learn, to go on.");
  if (settings.requireVerified && !learner.emailVerified) throw new PracticeError("email_not_verified", "Verify your email address first: open the link we sent you.");
}

/** Where a sign-in came from. Never kept as it is: learn-account.ts turns it into a device family and a salted hash. */
export interface SignInFrom {
  readonly method: SignInMethod;
  readonly userAgent: string | undefined;
  readonly address: string;
}

/** How a session came to be: the address shown to be theirs, the session of Jobs it was opened from, and when that ends. */
export interface SessionHow extends SessionOrigin {
  readonly until?: number | undefined;
}

/** The learners' runner when only content has one: their code cannot run. */
const NO_RUNNER: CodeRunner = { run: () => Promise.reject(new RunnerUnavailable("No code runner is configured")) };

const SLUG = /^[a-z0-9][a-z0-9-]{0,78}[a-z0-9]$/;

/** `text` without the dashes at its two ends, by hand: `/^-+|-+$/` is quadratic on a long run of them (CodeQL, PR #137). */
function withoutEdgeDashes(text: string): string {
  let start = 0;
  let end = text.length;
  while (start < end && text[start] === "-") start++;
  while (end > start && text[end - 1] === "-") end--;
  return text.slice(start, end);
}

/** A title as an address: "Two Sum (easy)" → "two-sum-easy". */
export const slugOf = (title: string): string =>
  withoutEdgeDashes(
    withoutEdgeDashes(
      title
        .toLowerCase()
        .normalize("NFKD")
        .replace(/[^a-z0-9]+/g, "-"),
    ).slice(0, 80),
  ) || "problem";

export interface LearnerSession {
  readonly token: string;
  readonly expiresAt: string;
  readonly learner: Learner;
}

export interface ProblemListItem {
  readonly slug: string;
  readonly title: string;
  readonly difficulty: Difficulty;
  readonly tags: readonly string[];
  /** The ideas behind the tags (see patterns.ts). */
  readonly patterns: readonly string[];
  /** Companies that asked it lately, as far as the learner may see. */
  readonly companies: readonly { readonly slug: string; readonly name: string }[];
  /** How often those companies were reported asking it in 180 days ("most asked"); 0 for none. */
  readonly asked: number;
  readonly kind: Question["kind"];
  /** A code problem's languages (`sql` for an SQL one, so Learn can list those apart); empty for the rest. */
  readonly languages: readonly string[];
  /** Share of submissions accepted, 0–1; null before anyone submits. */
  readonly acceptance: number | null;
  readonly solvedBy: number;
  /** The signed-in learner's standing on it. */
  readonly status: "solved" | "attempted" | null;
  /** Asked with a reading language (`textLang`) only: the languages it has; its title is in the one asked for when it has it. */
  readonly textLanguages?: readonly TextLanguage[];
  /** Its number in the course's order, from 1 (course-problems.ts); absent for one outside the course. */
  readonly no?: number;
  /** Its module's place in the course's `modules`. */
  readonly module?: number;
}

/** Each part of the problem set as JSON, through the route's schema: what it does not name does not go out. */
export interface ListCheck {
  problem(item: ProblemListItem): string;
  course(headings: CourseHeadings): string;
  start(totals: ListStart): string;
}

/** What `part=start` says of the whole list, whose head it is. */
export interface ListStart {
  readonly total: number;
  /** How many of them have a number: the course's, which the page lists first. */
  readonly numbered: number;
  /** The first topics, each with how many problems its filter keeps, and how many topics there are. */
  readonly topics: readonly { readonly name: string; readonly problems: number }[];
  readonly allTopics: number;
  readonly languages: readonly string[];
}
/** More than the page has room for before "more". */
const START_TOPICS = 12;

/** The problems of a piece, in the site's order (@parikshaa/core `PROBLEM_PARTS`). */
function pieceOf<T extends { readonly kind: string; readonly languages: readonly string[] }>(all: readonly T[], part: ProblemPart | undefined): readonly T[] {
  if (part === undefined) return all;
  if (part === "questions") return all.filter((p) => p.kind !== "code");
  const code = all.filter((p) => p.kind === "code");
  if (part === "sql") return code.filter((p) => p.languages.includes("sql"));
  return code.length > 0 ? code : all;
}

/** How a learner asks to read a problem, a lesson or a list (plan P21): `textLang`, or unset for each row's own language. */
export interface ReadingOptions {
  readonly textLang?: TextLanguage | undefined;
  /**
   * Keep the `[[visual:…]]` and `[[img:…]]` markers of what the page lists (`embeds=1`, plan D9, F2-A13): for a reader
   * that draws them (Learn v2). Unset, each marker comes as its alt text, so no other reader ever shows one.
   */
  readonly embeds?: boolean | undefined;
}

/** Likes through the site's floor (null below it), and the learner's own: 1, -1 or 0. */
export interface ReactionCount {
  readonly up: number | null;
  readonly mine: -1 | 0 | 1;
}

/** A predict-the-output answer (`PracticeService.predict`). */
export type PredictAnswer =
  | { readonly kind: "checked"; readonly correct: boolean; readonly answer: 0 | 1 | 2 | 3; readonly why: string }
  | { readonly kind: "no_predict" }
  | { readonly kind: "contest_running" };

/** Another learner's listed solution, as learners see it. */
export interface PeerSolutionView {
  readonly id: string;
  readonly author: string;
  readonly language: string;
  readonly source: string;
  readonly createdAt: string;
  /** Likes of a solution: none are counted yet. */
  readonly up: number | null;
}

/** A listed solution as staff's moderation page shows it. */
export interface StaffPeerSolution {
  readonly id: string;
  /** The problem's slug. */
  readonly problem: string;
  /** The learner's name. */
  readonly learner: string;
  readonly language: string;
  readonly source: string;
  readonly createdAt: string;
  readonly hiddenAt: string | null;
  readonly hiddenBy: string | null;
}

/**
 * Shares a learner may make in a day, listed peer solutions among them: prep.ts `SHARES_PER_DAY`, the same number
 * (practice.ts cannot import prep.ts, which imports it; a test holds them equal).
 */
export const SHARES_PER_DAY = 20;

/**
 * Refuses a stage test's problem (`reserved`, migration 0116) where staff would put it before learners: published, or in
 * a contest, a quiz, a set, a track or a plan. A learner who has seen it has seen the test.
 */
export function refuseReserved(problems: readonly { readonly title: string; readonly reserved?: true }[]): void {
  const kept = problems.find((p) => p.reserved === true);
  if (kept !== undefined) throw new PracticeError("reserved", `${kept.title} is reserved for a stage test: learners meet it only there`);
}

/** Similar problems on a problem's page, at most. */
export const SIMILAR_MAX = 6;

/** A tag or pattern label as the patterns' words are written: lower case, words joined by `-` ("Prefix Sum" → prefix-sum). */
const tagSlug = (tag: string) =>
  tag
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

/** The patterns of a site's list (Learn's settings `patterns`) that some tags or labels name, by name. */
function patternNames(tags: readonly string[], patterns: readonly PatternSetting[]): readonly string[] {
  return patternsNamed(new Set(tags.map(tagSlug)), patterns);
}
/** As patternNames, from the tags' slugs. */
function patternsNamed(slugs: ReadonlySet<string>, patterns: readonly PatternSetting[]): readonly string[] {
  return patterns.filter((p) => p.words.some((w) => slugs.has(w))).map((p) => p.name);
}

export interface ProblemView {
  readonly slug: string;
  readonly title: string;
  readonly difficulty: Difficulty;
  readonly tags: readonly string[];
  readonly question: CandidateQuestion;
  /** Null until the learner has solved it, or tried enough times. */
  readonly editorial: string | null;
  readonly editorialLocked: boolean;
  /** A number question's right answer and what is accepted, once the editorial is open; else left out. */
  readonly rightAnswer?: RightNumber;
  /** Its scene, which comes with the statement, always; and the editorial's dry runs and other visuals (plan P22) while the editorial is open. */
  readonly visuals: readonly VisualView[];
  /** Its pictures (plan P23), each behind the lock of the text it is in: the statement's always, the editorial's with it. */
  readonly media: readonly MediaView[];
  /** The page's search fields; null when it has none. */
  readonly seo: PageSeo | null;
  readonly acceptance: number | null;
  readonly solvedBy: number;
  readonly status: "solved" | "attempted" | null;
  /** The contest this was opened from, while it runs: submissions count on its scoreboard. */
  readonly contest: { readonly slug: string; readonly title: string; readonly endsAt: string } | null;
  // TP1 (migration 0100, @parikshaa/core problem-extras.ts): the page's extras, through `publicExtras`'s locks.
  /** The content's level, L0-L4; null for a problem published without one. */
  readonly level: ProblemLevel | null;
  /** Companies that asked it lately, as far as the learner may see (the list's rule: a company's top five without Plus). */
  readonly companies: readonly { readonly slug: string; readonly name: string }[];
  /** Every hint rung, free; none while a contest it was opened from runs. */
  readonly hints: readonly string[];
  readonly hintCount: number;
  /** "Now your turn": without its answer (POST …/predict checks it); null for none and during a contest. */
  readonly predict: { readonly input: string; readonly options: readonly [string, string, string, string] } | null;
  readonly doubts: readonly ProblemQA[];
  readonly facts: readonly string[];
  /** Answers once the editorial is open. */
  readonly followUps: readonly ProblemFollowUp[];
  /** Once the editorial is open. */
  readonly approaches: readonly ProblemApproach[];
  /** A solution video, once the editorial is open. */
  readonly video: { readonly url: string } | null;
  /** Published problems like it. */
  readonly similar: readonly { readonly slug: string; readonly title: string; readonly difficulty: Difficulty; readonly status: "solved" | "attempted" | null }[];
  /** Likes through the site's floor (null below it); the learner's own (0 signed out). A dislike count is never served. */
  readonly reactions: { readonly up: number | null; readonly mine: -1 | 0 | 1 };
  /** Today's problem of the day. */
  readonly isPotd: boolean;
  /** The learner's own run of a past contest with this problem in it, while its clock runs; null for none. Left out when it could not be read. */
  readonly run?: ProblemRun | null;
  /** Asked with a reading language (`textLang`) only: the one served (the problem's own when it lacks the one asked for). */
  readonly textLanguage?: TextLanguage;
  /** Asked with a reading language only: the languages the problem has. */
  readonly textLanguages?: readonly TextLanguage[];
}

/** A run of a past contest under way, as one of its problems' pages shows its clock (learn-contests.ts). */
export interface ProblemRun {
  readonly id: string;
  readonly kind: ContestKind;
  readonly slug: string;
  readonly title: string;
  readonly letter: string;
  readonly endsAt: string;
  /** The server's clock when it answered: the page counts by it, not by the device's. */
  readonly now: string;
}

/** A learner's own program, run outside any problem: a lesson's code as they have it (`POST …/lessons/:lesson/run`). */
export interface OwnCode {
  readonly language: string;
  readonly source: string;
  /** What it reads on standard input; nothing when absent. */
  readonly input?: string | undefined;
}

/** A lesson's code runs with these, whatever it is (lane 2C): 2 seconds and 256 MB, as a beginner's program needs. */
export const OWN_CODE_LIMITS = { timeMs: 2_000, memoryMb: 256 } as const;

/**
 * One Submit's budget on the runner, wall clock from when the runner takes it, its compile included (the runner's
 * `StopRule.wallMs`): a test starts only while its whole time limit still fits, so the runner's part of the request ends
 * within it (but for a stopped program's last second of grace and a custom checker). The proxy in front of the API
 * answers 502 for a request that runs too long: it did for an endless loop over S3 passbook-commands' 39 tests at 3 s
 * each (about 120 s; staging T3, 8 Dec 2026), and not for 39 at 1 s (about 45 s); Vercel ends
 * a request it passes on after 120 s, so this and the longest wait in the judge's queue (judge-queue.ts, 45 s) stay well
 * under it together; it was 45 s with a wait of 60 until 25 Dec 2026, when S9 to S13 came with 50 to 87 tests each. Each test still has its own time limit; this bounds a program
 * that passes each one just inside it. How long right programs take against it: tracker Faisle "Practice Submit kab
 * tak jaanche" (the reference solutions of the problems with the most tests, run here), and staging's T3, which times
 * them on the VM (judge.staging.ts). Not in it: the time a submission waits in the judge's queue (judge-queue.ts, up to
 * `waitMs`) or for a slot in the runner.
 */
export const SUBMIT_WALL_MS = 60_000;

/**
 * How the practice judge's Submit stops (runner `StopRule`): at the first failing test, whose verdict is the
 * submission's, as before; and before a test whose time limit no longer fits `SUBMIT_WALL_MS`, that test then a time
 * limit (the verdict's `stopped` says why). Run (on the examples or the learner's own input) runs every test it has;
 * an exam's code and a content upload's gates never stop early (they score or need every test).
 */
export const SUBMIT_STOP: StopRule = { afterFailures: 1, wallMs: SUBMIT_WALL_MS };

/**
 * A web problem's Submit runs every check whatever fails: a learner sees which parts of the page stand and which do not,
 * and the browser that opened for the first check does the rest at little cost. Only the time stops it.
 */
export const WEB_SUBMIT_STOP: StopRule = { wallMs: SUBMIT_WALL_MS, timeLimits: 3 };
/** A judged Run of a server problem's shown checks: all of them, within half a Submit's time. */
export const SERVER_RUN_STOP: StopRule = { wallMs: SUBMIT_WALL_MS / 2, timeLimits: 2 };
/** One check's own time on the web judge, its page's opening included. */
export const WEB_CHECK_LIMITS_MS = 10_000;

export interface Verdict {
  readonly status: string;
  readonly passed: number;
  readonly total: number;
  readonly compileOutput: string | null;
  readonly timeMs: number | null;
  readonly memoryKb: number | null;
  readonly cases: readonly {
    readonly number: number;
    readonly visible: boolean;
    readonly status: string;
    /** Null where it is not told: a hidden test's, until every test has passed. Its memory too. */
    readonly timeMs: number | null;
    readonly memoryKb: number | null;
    readonly input: string | null;
    readonly expectedOutput: string | null;
    readonly stdout: string | null;
    readonly result: string | null;
    readonly stderr: string | null;
  }[];
  /**
   * Why the judge stopped before the last test (`SUBMIT_STOP`): `failures` at the first failing test (the cases are
   * the tests that ran, the rest neither passed nor shown); `wall` once the submission's budget ran out, every test
   * before passed (the last case, a time limit, did not run). Null when every test ran, and for a choice or number.
   */
  readonly stopped: StopReason | null;
  readonly submissionId: string;
  readonly firstSolve: boolean;
}

/** An answer judged, and what a submission of it keeps. */
export interface JudgedAnswer {
  readonly verdict: Omit<Verdict, "submissionId" | "firstSolve">;
  readonly given: Pick<Submission, "language" | "answer" | "status" | "passed" | "total" | "timeMs" | "memoryKb">;
}

/** A problem as a learner opened it, with what its locks came to (`PracticeService` #opened, `testProblem`). */
interface OpenedProblem {
  /** The row as stored: its search fields. */
  readonly found: PracticeProblem;
  readonly localized: ReturnType<typeof localizeProblem> | null;
  /** In the reading language. */
  readonly problem: PracticeProblem;
  readonly contest: Contest | null;
  readonly running: boolean;
  /** Nothing that helps is served. */
  readonly closed: boolean;
  readonly editorialOpen: boolean;
  readonly mine: readonly Submission[];
  readonly extras: ProblemExtras;
}

export interface LevelCounts {
  readonly easy: number;
  readonly medium: number;
  readonly hard: number;
  readonly total: number;
}

/** Problems by subject: code but SQL, SQL, the rest (multiple choice, short and numeric answers, lesson quizzes), the code problems of ML Problems and of Web Problems, which are never DSA's, and every problem of FDE, LLD and HLD Problems, their choice and number questions too. */
export const PROGRESS_SUBJECTS = ["dsa", "sql", "mcq", "ml", "web", "fde", "lld", "hld"] as const;
export type ProgressSubject = (typeof PROGRESS_SUBJECTS)[number];
export const subjectOf = (p: Pick<ProblemBrief, "slug" | "kind" | "languages">): ProgressSubject => {
  const family = familyOf(p.slug);
  if (family === "fde" || family === "lld" || family === "hld") return family;
  if (p.kind !== "code") return "mcq";
  return family === "dsa" && p.languages.includes("sql") ? "sql" : family;
};

export interface ProgressView {
  readonly solved: LevelCounts;
  readonly available: LevelCounts;
  /** The same split by subject (TP1 dashboard #27: the donut shows DSA alone). */
  readonly bySubject: { readonly [S in ProgressSubject]: { readonly solved: LevelCounts; readonly available: LevelCounts } };
  readonly streak: number;
  readonly longestStreak: number;
  readonly activeDays: number;
  /** `labs`: activities of labs made right that day. */
  readonly days: readonly { readonly day: string; readonly accepted: number; readonly submitted: number; readonly labs: number }[];
  /** Solved lately, newest first; `topic`: the first thing it is about, where its tags say. */
  readonly recent: readonly { readonly slug: string; readonly title: string; readonly at: string; readonly difficulty: ProblemBrief["difficulty"]; readonly topic: string | null }[];
  readonly rank: number | null;
}

export interface ScoreboardRow {
  readonly rank: number;
  readonly name: string;
  readonly learnerId: string;
  readonly solved: number;
  readonly penalty: number;
  /** Per problem, in contest order: minutes to accepted and wrong tries before it; null minutes when not solved. */
  readonly problems: readonly { readonly minutes: number | null; readonly wrong: number }[];
}

export type ContestState = "upcoming" | "running" | "ended";

const stateOf = (contest: Contest, now: number): ContestState =>
  now < Date.parse(contest.startsAt) ? "upcoming" : now < Date.parse(contest.endsAt) ? "running" : "ended";

/** Consecutive IST days, ending today or yesterday, with an accepted submission; and the longest such run. */
export function streaks(
  days: readonly { day: string; accepted: number }[],
  today: string,
  /** Days taken off on purpose: they neither count toward a streak nor break it. */
  frozen: ReadonlySet<string> = new Set(),
): { current: number; longest: number } {
  const active = new Set(days.filter((d) => d.accepted > 0).map((d) => d.day));
  const kept = (day: string) => active.has(day) || frozen.has(day);
  const dayBefore = (day: string) => new Date(Date.parse(`${day}T00:00:00Z`) - 86_400_000).toISOString().slice(0, 10);
  let current = 0;
  let cursor = kept(today) ? today : dayBefore(today);
  while (kept(cursor)) {
    if (active.has(cursor)) current++;
    cursor = dayBefore(cursor);
  }
  let longest = 0;
  for (const day of [...active].sort()) {
    let run = 1;
    let back = dayBefore(day);
    while (kept(back)) {
      if (active.has(back)) run++;
      back = dayBefore(back);
    }
    longest = Math.max(longest, run);
  }
  return { current, longest };
}

/** Today, as a date in India Standard Time. */
export const istDay = (ms: number): string => new Date(ms + 5.5 * 3_600_000).toISOString().slice(0, 10);

/** An ICPC scoreboard: problems solved, then least penalty. */
export function scoreboard(contest: Contest, submissions: readonly (Submission & { name: string })[]): ScoreboardRow[] {
  const start = Date.parse(contest.startsAt);
  const end = Date.parse(contest.endsAt);
  const byLearner = new Map<string, { name: string; problems: Map<string, { minutes: number | null; wrong: number }> }>();
  for (const s of submissions) {
    const at = Date.parse(s.createdAt);
    if (at < start || at >= end || !contest.problemIds.includes(s.problemId)) continue;
    const entry = byLearner.get(s.learnerId) ?? { name: s.name, problems: new Map() };
    const cell = entry.problems.get(s.problemId) ?? { minutes: null, wrong: 0 };
    if (cell.minutes === null) {
      if (s.status === "passed") cell.minutes = Math.floor((at - start) / 60_000);
      else if (s.status !== "compile_error") cell.wrong++;
    }
    entry.problems.set(s.problemId, cell);
    byLearner.set(s.learnerId, entry);
  }
  const rows = [...byLearner.entries()].map(([learnerId, { name, problems }]) => {
    const cells = contest.problemIds.map((id) => problems.get(id) ?? { minutes: null, wrong: 0 });
    const solved = cells.filter((c) => c.minutes !== null);
    return {
      learnerId,
      name,
      solved: solved.length,
      penalty: solved.reduce((sum, c) => sum + c.minutes! + PENALTY_MINUTES * c.wrong, 0),
      problems: cells,
    };
  });
  // Equal results are listed by id, not by name: most rows show no name (`#board`), and their place would tell its first letters.
  rows.sort((a, b) => b.solved - a.solved || a.penalty - b.penalty || (a.learnerId < b.learnerId ? -1 : 1));
  let rank = 0;
  return rows.map((row, i) => {
    const previous = rows[i - 1];
    if (previous === undefined || previous.solved !== row.solved || previous.penalty !== row.penalty) rank = i + 1;
    return { rank, ...row };
  });
}

/** What another learner may see of one: their public profile's username and title. Both null unless they made it public. Never the account's name. */
export interface Person {
  readonly title: string | null;
  readonly username: string | null;
}
/** `open`: the site has the profile's page. Without one the username is a name alone, never a link. */
export type People = (orgId: OrgId, learnerIds: readonly string[]) => Promise<ReadonlyMap<string, Person & { readonly open: boolean }>>;
/** A problem's companies as a learner may see them, and how often those asked it in 180 days (Prep's reports). */
export interface ProblemCompanyEntry {
  readonly companies: readonly { readonly slug: string; readonly name: string }[];
  readonly asked: number;
}
/** Each problem's companies, as a learner may see them (Prep's reports), by problem id. */
export type ProblemCompanies = (site: PracticeSite, learner: Learner | null) => Promise<ReadonlyMap<string, ProblemCompanyEntry>>;
/** A post as the older pages list it. */
export interface OldComment extends Person {
  readonly id: string;
  readonly authorName: string;
  readonly fromStaff: boolean;
  readonly body: string;
  readonly createdAt: string;
}
export interface Talk {
  readonly list: (site: PracticeSite, learner: Learner, slug: string) => Promise<readonly OldComment[]>;
  readonly post: (site: PracticeSite, learner: Learner, slug: string, body: string) => Promise<OldComment>;
  readonly hide: (orgId: OrgId, id: string, hidden: boolean, by: string) => Promise<void>;
  readonly erased: (orgId: OrgId) => void;
}

/** A learner's own requests to their server, as the check that does them. */
export function ownAsk(input: string, runs: ServerRuns): string {
  let ask: unknown;
  try {
    ask = JSON.parse(input);
  } catch {
    throw new PracticeError("invalid", "The requests could not be read: they are JSON, as {\"steps\": [{\"do\": \"request\", \"path\": \"/\"}]}");
  }
  const check = ownServerCheck(ask, runs);
  if ("problems" in check) throw new PracticeError("invalid", check.problems[0]!);
  return JSON.stringify(check);
}

/** What the web judge is sent for a learner's answer: their files, with the problem's own read-only ones put back. */
function webSource(question: CodeQuestion, answer: string): string {
  const setup = webSetupOf(question);
  if (setup === null) throw new PracticeError("not_practicable", "This problem's files could not be read");
  const sent = decodeWebFiles(answer, setup.runs);
  if (sent === null) throw new PracticeError("invalid", "These are not a web problem's files");
  const files = submittedFiles(setup, sent);
  if ("problem" in files) throw new PracticeError("invalid", files.problem);
  return encodeProject(files.files, runOf(setup));
}

/** A draft's saves: the Studio sends one every few seconds while the learner types. */
const DRAFT_SAVES = { perSecond: 0.5, burst: 20 };

/** How many of one learner's programs the judge has or holds at once: a Run beside a Submit, and one more. */
export const AT_JUDGE = 3;

export class PracticeService {
  readonly #store: PracticeStore;
  readonly #bank: QuestionBank;
  readonly #judge: JudgeQueue | null;
  /** For web projects, which another judge does, one at a time (judge-queue.ts). */
  readonly #webQueue: JudgeQueue | null;
  /** Whether learners' code can run: the queue has a runner for contest and practice, not only content's. */
  readonly #judging: boolean;
  readonly #boards = new Map<string, { readonly key: string; readonly at: number; readonly board: Promise<(ScoreboardRow & Person)[]> }>();
  /** Every contest of a site, kept for a few seconds (`contestLocked`). */
  readonly #contestTimes = new Map<OrgId, { readonly at: number; readonly contests: Promise<readonly Contest[]> }>();
  #people: People = async () => new Map();
  #streaks: ((orgId: OrgId, learnerId: string) => Promise<{ readonly current: number; readonly longest: number }>) | undefined;
  #talk: Talk | null = null;
  #companies: ProblemCompanies = async () => new Map();
  /** Today's problem of the day's id (Prep's), or null. */
  #potdToday: (site: PracticeSite) => Promise<string | null> = async () => null;
  /** Whether the site serves the author's hints: its tutor switch (Plus settings), on by default as there. */
  #hintsOn: (site: PracticeSite) => Promise<boolean> = async () => true;
  /** The site's Learn settings (TP1 L4a: likes' floor), until `useLearnConfig`: the defaults. */
  #learnConfig: (orgId: OrgId) => Promise<LearnConfig> = async () => DEFAULT_LEARN_CONFIG;
  /** Staff's moderation's audit (TP1 L4a), until `useAudit`: none. */
  #audit: (actor: Actor, action: string, target: string, detail?: Record<string, unknown>) => Promise<void> = async () => undefined;
  readonly #now: () => number;
  /** Where a problem's tests are, when they are not in its row (test-sets.ts). */
  readonly #tests: TestSets;
  readonly #runs = new RateLimiter({ perSecond: 0.5, burst: 20 });
  readonly #submits = new RateLimiter({ perSecond: 0.2, burst: 10 });
  /** The published problems as a list shows them, with their titles in every language: every learner's alike (published-content.ts). */
  readonly #published: StampedCache<PublishedProblems>;
  /** The problem set as it goes out, and what it is made of (problem-list.ts). */
  readonly #lists = new WrittenLists();
  readonly #stats: KeptStats;
  readonly #numbers = new WeakMap<PublishedProblems, number>();
  #lastNumber = 0;
  /** The editorials' dry runs, read once their editorial is open (content-view.ts). */
  readonly #visuals: VisualDocs;
  /**
   * Learn's pictures (plan P23): a page's list behind its locks, and what media-routes.ts serves them with. Null: none
   * listed, and each picture's marker is served as nothing.
   */
  readonly media: LearnMedia | null;

  constructor(options: {
    store: PracticeStore;
    bank: QuestionBank;
    runner?: CodeRunner | null;
    judge?: JudgeOptions;
    now?: () => number;
    tests?: TestSets;
    media?: LearnMedia | null;
    /** How long the problem set's counts are kept, in ms: half a minute unless given. */
    statsKeepMs?: number;
  }) {
    this.#store = options.store;
    this.#visuals = new VisualDocs(options.store.visuals);
    this.media = options.media ?? null;
    this.#bank = options.bank;
    // Absent: no storage, so a problem whose tests are stored cannot be judged here (503), and every other one is as before.
    this.#tests = options.tests ?? new TestSets({ blobs: null });
    const runner = options.runner ?? null;
    const contentRunner = options.judge?.content?.runner;
    this.#judging = runner !== null;
    // A content runner alone (CONTENT_RUNNER_URL, no RUNNER_URL) still checks uploads; learners' code cannot run.
    this.#judge = runner !== null ? new JudgeQueue(runner, options.judge) : contentRunner !== undefined && contentRunner !== null ? new JudgeQueue(NO_RUNNER, options.judge) : null;
    this.#webQueue = runner === null ? null : new JudgeQueue(runner, { ...WEB_JUDGE_DEFAULTS, concurrency: options.judge?.webConcurrency ?? WEB_JUDGE_DEFAULTS.concurrency });
    this.#now = options.now ?? (() => Date.now());
    this.#published = publishedProblems(this.#store, this.#now);
    this.#stats = new KeptStats((orgId) => this.#store.problemStats(orgId), options.statsKeepMs ?? 30_000, this.#now);
  }

  // --- the site, as a visitor finds it -------------------------------------------------

  /** An open site by its address. A closed one is not found: its learners are told nothing. */
  async site(slug: string): Promise<PracticeSite> {
    const site = await this.#store.siteBySlug(slug);
    if (site === null || !site.open) throw new PracticeError("not_found", "There is no practice site here");
    return site;
  }

  // --- learner accounts -------------------------------------------------------------------

  async signUp(slug: string, input: { name: string; email: string; password: string; adult?: boolean | undefined }, from?: SignInFrom | undefined): Promise<LearnerSession> {
    const site = await this.site(slug);
    const name = input.name.trim();
    const email = input.email.trim();
    if (name.length < 1 || name.length > 80) throw new PracticeError("invalid", "A name is 1 to 80 characters");
    if (email.length > 200 || !isPlainEmailAddress(email)) throw new PracticeError("invalid", "That is not an email address");
    if (input.adult !== true && (await this.#store.signInSettings(site.orgId)).adultsOnly) throw new PracticeError("adult_needed", "This site is for people who are 18 or older");
    const passwordHash = await hashPassword(input.password).catch(() => {
      throw new PracticeError("invalid", "A password is at least 12 characters");
    });
    let learner: Learner;
    try {
      learner = await this.#store.createLearner({ orgId: site.orgId, email, name, passwordHash, adult: input.adult === true });
    } catch (error) {
      if ((error as Error).name === "EmailTaken") throw new PracticeError("email_taken", "There is already an account with that email here");
      throw error;
    }
    return this.#session(learner, from);
  }

  /** "I am 18 or older", from an account made before the site asked, or with Google. */
  async sayAdult(learner: Learner): Promise<void> {
    await this.#store.sayAdult(learner.orgId, learner.id);
  }

  /** Null for any failure, saying nothing about which part failed. */
  async signIn(slug: string, email: string, password: string, from?: SignInFrom | undefined): Promise<LearnerSession | null> {
    const site = await this.site(slug);
    const learner = await this.#store.learnerByEmail(site.orgId, email);
    // No account, and one made with Google that has no password, take as long as a wrong password.
    if (!(await passwordMatches(learner?.passwordHash ?? null, password)) || learner === null) return null;
    const { passwordHash: _, ...safe } = learner;
    return this.#session(safe, from, learner.passwordHash);
  }

  /** A session for a learner already proven to be who they are, by a password or a provider. */
  sessionFor(learner: Learner, from?: SignInFrom | undefined, how: SessionHow = {}): Promise<LearnerSession> {
    return this.#session(learner, from, undefined, how);
  }

  /** How the session behind a bearer value came to be; null when there is none. */
  sessionOrigin(bearer: string): Promise<{ readonly tokenHash: string; readonly proved: boolean; readonly root: string | null; readonly expiresAt: string } | null> {
    const tokenHash = digest(bearer);
    return this.#store.sessionOrigin(tokenHash).then((o) => (o === null ? null : { tokenHash, ...o }));
  }

  #signIns: ((learner: Learner, tokenHash: string, from: SignInFrom) => Promise<unknown>) | null = null;
  /** Told of each sign-in once its session is stored (learn-account.ts, which keeps it only while the site's sign-in history is on). It never fails the sign-in. */
  useSignIns(told: (learner: Learner, tokenHash: string, from: SignInFrom) => Promise<unknown>): void {
    this.#signIns = told;
  }

  async #session(learner: Learner, from?: SignInFrom | undefined, passwordHash?: undefined, how?: SessionHow): Promise<LearnerSession>;
  /** Null when `passwordHash`, the one just checked, is no longer the account's. */
  async #session(learner: Learner, from: SignInFrom | undefined, passwordHash: string): Promise<LearnerSession | null>;
  async #session(learner: Learner, from?: SignInFrom | undefined, passwordHash?: string, how: SessionHow = {}): Promise<LearnerSession | null> {
    const token = `${SESSION_PREFIX}${randomBytes(32).toString("base64url")}`;
    const expiresAt = new Date(Math.min(this.#now() + SESSION_TTL_MS, how.until ?? Infinity));
    if (!(await this.#store.createSession(learner.id, digest(token), expiresAt, passwordHash, how))) return null;
    if (from !== undefined) await this.#signIns?.(learner, digest(token), from).catch(() => undefined);
    return { token, expiresAt: expiresAt.toISOString(), learner };
  }

  /** The learner behind a bearer value, on this site; null otherwise. */
  async learner(site: PracticeSite, bearer: string | undefined): Promise<Learner | null> {
    if (bearer === undefined || !bearer.startsWith(SESSION_PREFIX)) return null;
    const learner = await this.#store.learnerForSession(digest(bearer), new Date(this.#now()));
    return learner !== null && learner.orgId === site.orgId ? learner : null;
  }

  async signOut(bearer: string): Promise<void> {
    await this.#store.revokeSession(digest(bearer));
  }

  /**
   * What else a deleted account takes with it, set once the services that keep it are built (contest-wiring.ts: a
   * proctored contest's names and guardians' contacts at once, its attempts once their review no longer rests on them,
   * docs/learn/CONTEST.md §7.5). A failure here leaves the account deleted: the contest's sweep finds erased learners
   * on its own and finishes the work.
   */
  erasedLearner: ((orgId: OrgId, learnerId: string) => Promise<unknown>) | null = null;

  /**
   * The problems a proctored contest running now was made from, set by contest-wiring.ts: while it runs, practice's
   * Run and Submit on them answer 403 in_live_contest, a published problem of an unrated contest too, so nobody tries
   * a contest's problem with practice's judge beside it (docs/learn/CONTEST.md §8.4 #9). Null: no such contests.
   */
  liveContestProblems: ((orgId: OrgId) => Promise<ReadonlySet<string>>) | null = null;

  /** Whether a proctored contest is live, whatever its questions were made from, set by contest-wiring.ts. Null: no such contests. */
  liveContest: ((orgId: OrgId) => Promise<boolean>) | null = null;

  /** Whether a proctored contest runs now, any: what is shut for everyone then asks this (battles, messages, the project's AI). */
  async contestLive(orgId: OrgId): Promise<boolean> {
    if (((await this.liveContestProblems?.(orgId))?.size ?? 0) > 0) return true;
    return (await this.liveContest?.(orgId)) ?? false;
  }

  /** The learner's run under way that has this problem in it, set by learn-contests.ts. Null: no such runs. */
  problemRun: ((site: PracticeSite, learner: Learner, problemId: string) => Promise<ProblemRun | null>) | null = null;

  /** Whether the problem is the one of the learner's battle under way, set by learn-battles.ts: its page gives no help then. Null: no battles. */
  heldProblem: ((orgId: OrgId, learnerId: string, problemId: string) => Promise<boolean>) | null = null;

  /** Throws while a proctored contest made from the problem runs: nobody tries it with a judge beside it meanwhile. */
  async refuseInLiveContest(orgId: OrgId, problemId: string): Promise<void> {
    if (this.liveContestProblems === null) return;
    if ((await this.liveContestProblems(orgId)).has(problemId)) {
      throw new PracticeError("in_live_contest", "This problem is in a proctored contest running now: try it again once the contest ends");
    }
  }

  /**
   * Whether a contest that includes the problem is running now, a practice one or a proctored one made from it: the one
   * rule for what would help in it (hints, doubts, similar problems, other learners' solutions, the editorial, the
   * discussion), whichever page the problem was opened from. The practice contests are kept 5 s, as the proctored ones
   * are (contest-wiring.ts). When either cannot be read, it is locked.
   */
  async contestLocked(orgId: OrgId, problemId: string): Promise<boolean> {
    try {
      return (await this.lockedProblems(orgId)).has(problemId);
    } catch {
      return true;
    }
  }

  /** Every problem `contestLocked` says yes to now. Throws when the contests cannot be read. */
  async lockedProblems(orgId: OrgId): Promise<ReadonlySet<string>> {
    const now = this.#now();
    let kept = this.#contestTimes.get(orgId);
    if (kept === undefined || Math.abs(now - kept.at) >= BOARD_KEEP_MS) {
      kept = { at: now, contests: this.#store.contests(practiceStaff(orgId)) };
      const mine = kept;
      if (this.#contestTimes.size > 100) this.#contestTimes.clear();
      this.#contestTimes.set(orgId, mine);
      mine.contests.catch(() => {
        if (this.#contestTimes.get(orgId) === mine) this.#contestTimes.delete(orgId);
      });
    }
    const [contests, live] = await Promise.all([kept.contests, this.liveContestProblems?.(orgId) ?? null]);
    return new Set([...(live ?? []), ...contests.filter((c) => stateOf(c, now) === "running").flatMap((c) => c.problemIds)]);
  }

  async deleteAccount(learner: Learner): Promise<void> {
    await this.#store.eraseLearner(learner.orgId, learner.id);
    this.#talk?.erased(learner.orgId);
    await this.erasedLearner?.(learner.orgId, learner.id).catch(() => undefined);
  }

  // --- problems -----------------------------------------------------------------------------

  /**
   * The problem set. With a reading language (`textLang`, plan P21), each title in it where the problem has one, and
   * each problem's languages; without, every item exactly as before. While staff keep the course's order on, each of
   * the course's problems with its number, and the course's headings beside the list.
   *
   * `family`: one page's problems alone (core problem-families.ts), those of ML Problems and Web Problems numbered in
   * their own order, with their stages' chapters as the headings. Without, every problem of the site.
   *
   * As it goes out (problem-list.ts): written once for all, `check` making each part's JSON by the route's schema, and
   * the learner's standing put in for each.
   */
  async problems(site: PracticeSite, learner: Learner | null, check: ListCheck, reading: ReadingOptions = {}, family?: ProblemFamily, part?: ProblemPart): Promise<ListAnswer> {
    const scope = practiceLearner(site.orgId, learner?.id ?? null);
    // The published ones as briefs, kept while none has changed (published-content.ts), and the counts, kept a while;
    // the learner's standing and the companies they may see are read each time.
    const [published, stats, progress, companies, config] = await Promise.all([
      this.#published.of(site.orgId),
      this.#stats.of(site.orgId),
      this.#store.progress(scope),
      this.#companies(site, learner),
      this.#learnConfig(site.orgId),
    ]);
    const own = family === undefined || family === "dsa" ? null : published.families[family];
    const course = own === null && config.features.courseOrder ? published.course : null;
    const order = own ?? course;
    const want = reading.textLang;
    const titles = want === undefined ? null : published.titles;
    const standing = new Map<string, Standing>([...progress.attempted.map((id) => [id, "attempted"] as const), ...progress.solved.map(({ problemId }) => [problemId, "solved"] as const)]);
    // The start says the topics too, by staff's own list of patterns.
    const patterns = part === "start" ? config.patterns : null;
    const key = keyOf([site.orgId, family ?? "", part ?? "", want ?? "", course !== null, this.#numberOf(published), stats.key, [...companies], patterns]);
    return this.#lists.of(key, standing, () => {
      const headings = own !== null ? familyHeadings(family as OwnFamily, own, want) : course === null ? undefined : courseHeadings(course, want);
      const listed = pieceOf(family === undefined ? published.briefs : published.briefs.filter((p) => familyOf(p.slug) === family), part);
      const numberOf = (p: (typeof listed)[number]) => order?.problems.get(p.id)?.no ?? Infinity;
      // As the page lists them: the numbered ones, 1 first, then the rest as they stand.
      const head = patterns === null ? listed : listed.map((p, i) => [p, i] as const).sort((a, b) => (numberOf(a[0]) === numberOf(b[0]) ? a[1] - b[1] : numberOf(a[0]) - numberOf(b[0]))).slice(0, START_PROBLEMS).map(([p]) => p);
      const problems = head.map((p): readonly [string, string] => {
        const s = stats.byId.get(p.id);
        const texts = titles?.get(p.id);
        const item: ProblemListItem = {
          slug: p.slug,
          title: want === undefined ? p.title : titleIn(texts, p.title, want),
          difficulty: p.difficulty,
          tags: p.tags,
          patterns: published.patterns.get(p.id) ?? [],
          companies: companies.get(p.id)?.companies ?? [],
          asked: companies.get(p.id)?.asked ?? 0,
          kind: p.kind,
          languages: p.languages,
          acceptance: s === undefined || s.submissions === 0 ? null : s.accepted / s.submissions,
          solvedBy: s?.solvedBy ?? 0,
          status: null,
          ...(want === undefined ? {} : { textLanguages: titleLanguages(texts) }),
          ...order?.problems.get(p.id),
        };
        return [p.id, check.problem(item)];
      });
      const rest = headings === undefined ? "" : `,"course":${check.course(headings)}`;
      if (patterns === null) return { problems, rest };
      const topics = topicsOf(listed.map((p) => ({ slug: p.slug, tags: p.tags, languages: p.languages, patterns: patternsNamed(published.slugs.get(p.id) ?? new Set(), patterns) })));
      const start = check.start({
        total: listed.length,
        numbered: listed.filter((p) => numberOf(p) !== Infinity).length,
        topics: topics.slice(0, START_TOPICS).map(([name, n]) => ({ name, problems: n })),
        allTopics: topics.length,
        languages: [...new Set(listed.flatMap((p) => p.languages))],
      });
      return { problems, rest: `${rest},"start":${start}` };
    });
  }

  /** A number for the published problems as they are now: the next one once they are read again. */
  #numberOf(published: PublishedProblems): number {
    let number = this.#numbers.get(published);
    if (number === undefined) this.#numbers.set(published, (number = ++this.#lastNumber));
    return number;
  }

  /** The published course with its stages' titles, kept with the problem list; null on a site without it. */
  async course(orgId: OrgId): Promise<CourseOrder | null> {
    return (await this.#published.of(orgId)).course;
  }

  /**
   * A problem as a learner may see it: published, or in a contest that has
   * started — and opened from that contest.
   */
  async #find(
    site: PracticeSite,
    slug: string,
    contestSlug: string | undefined,
    read: { readonly withTranslations?: boolean; readonly withSeo?: boolean; readonly withExtras?: boolean } = {},
  ): Promise<{ problem: PracticeProblem; contest: Contest | null }> {
    const open = await this.#store.problemBySlug(practiceLearner(site.orgId, null), slug, read);
    let contest: Contest | null = null;
    if (contestSlug !== undefined) {
      contest = await this.#store.contestBySlug(practiceLearner(site.orgId, null), contestSlug);
      if (contest === null) throw new PracticeError("not_found", "No such contest");
      if (stateOf(contest, this.#now()) === "upcoming") throw new PracticeError("contest_not_started", "The contest has not started");
    }
    if (open !== null) {
      return { problem: open, contest: contest !== null && contest.problemIds.includes(open.id) ? contest : null };
    }
    // Unpublished, so only through a contest that includes it. Read in the staff
    // scope because row-level security keeps unpublished problems from learners.
    if (contest === null) throw new PracticeError("not_found", "No such problem");
    const hidden = await this.#store.problemBySlug(practiceStaff(site.orgId), slug, read);
    // A stage test's problem is met in its attempt alone, whatever a contest names.
    if (hidden === null || hidden.reserved === true || isWebQuestion(hidden.question) || !contest.problemIds.includes(hidden.id)) throw new PracticeError("not_found", "No such problem");
    return { problem: hidden, contest };
  }

  /**
   * A problem as a learner may see it. With a reading language (`textLang`, plan P21), its texts in that language
   * when it has them, and which was served: put through content-view.ts first, so the editorial's lock below and
   * candidateQuestion's are the same code in every language. Without, exactly as before.
   *
   * Its extras (migration 0100, TP1 L4a), through one rule (core `publicExtras`): every authored hint (free, where the
   * site's tutor switch serves hints), the predict question without its answer, doubts and facts; follow-up answers,
   * approaches and the video once the editorial is open; none of them, nor its companies, similar problems or the
   * problem of the day's tag, while a contest that includes it runs. Its likes through the site's floor.
   */
  async problem(site: PracticeSite, slug: string, learner: Learner | null, contestSlug?: string, reading: ReadingOptions = {}): Promise<ProblemView> {
    // What does not depend on the problem, asked for at once.
    const siteWide = Promise.all([this.#store.problemStatsOf(site.orgId, slug), this.#companies(site, learner), this.#potdToday(site).catch(() => null), this.#learnConfig(site.orgId)]);
    siteWide.catch(() => undefined);
    const opened = await this.#opened(site, slug, learner, contestSlug, reading.textLang, true);
    return this.#view(site, learner, opened, await siteWide, reading);
  }

  /**
   * A stage test's problem, for the learner whose attempt it is in (learn-stage-tests.ts, which has checked that): the
   * same view, by the attempt's own rule. While the test runs, nothing that helps: no editorial, hints, extras, similar
   * problems or tags (they name the idea). Once it is over (`over`), the editorial with everything that opens with it,
   * solved or not. `mine`: their submissions in the attempt.
   */
  async testProblem(site: PracticeSite, learner: Learner, problem: PracticeProblem, attempt: { readonly over: boolean; readonly mine: readonly Submission[] }, reading: ReadingOptions = {}): Promise<ProblemView> {
    const [config, hintsOn] = await Promise.all([this.#learnConfig(site.orgId), this.#hintsOn(site)]);
    const opened = this.#read(problem, null, attempt.mine, { closed: !attempt.over, editorialOpen: attempt.over && problem.editorial.trim() !== "", hintsOn, want: reading.textLang });
    const view = await this.#view(site, learner, opened, [null, new Map(), null, { ...config, features: { ...config.features, contestVirtual: false } }], reading);
    return { ...view, tags: attempt.over ? view.tags : [], seo: null };
  }

  async #view(
    site: PracticeSite,
    learner: Learner | null,
    opened: OpenedProblem,
    [s, companies, potd, config]: readonly [Pick<ProblemStats, "submissions" | "accepted" | "solvedBy"> | null, ReadonlyMap<string, ProblemCompanyEntry>, string | null, LearnConfig],
    reading: ReadingOptions,
  ): Promise<ProblemView> {
    const { found, localized, problem, contest, running, closed, editorialOpen, mine } = opened;
    const editorial = editorialOpen ? problem.editorial : null;
    const question = candidateQuestion(problem.question);
    const lang = localized?.served ?? problem.textLanguage ?? "en";
    // The editorial's dry runs and pictures open with it (F2-A1, F3 §3.5): none listed while it is shut. The
    // statement's pictures and its scene come with the problem.
    const [visuals, media, similar, reactions, run] = await Promise.all([
      this.#visuals.list(site.orgId, { kind: "problem", id: problem.id }, editorialOpen ? undefined : ["statement"]),
      this.#pictures(site, problem, [...questionTexts(question), editorial], questionFigures(question), problemMediaAccess(problem, editorialOpen), learner, lang),
      closed ? [] : this.#similar(site, learner, problem, opened.extras, reading.textLang, config),
      this.#reactionsOf(site, learner, "problem", problem.id, config),
      // The page opens without it, and says nothing of a run it could not read.
      learner === null || !config.features.contestVirtual || this.problemRun === null ? null : this.problemRun(site, learner, problem.id).catch(() => undefined),
    ]);
    const extras = publicExtras(opened.extras, { editorialOpen, contestRunning: closed });
    // Last, after every lock (D9): the markers of what is listed for a reader that draws them, else each one's alt.
    const served = (md: string) => servedMarkdown(md, { visuals, media }, lang, reading.embeds === true);
    return {
      slug: problem.slug,
      title: problem.title,
      difficulty: problem.difficulty,
      tags: problem.tags,
      question: servedQuestion(question, served),
      editorial: editorial === null ? null : served(editorial),
      editorialLocked: problem.editorial.trim() !== "" && !editorialOpen,
      ...(editorialOpen && problem.question.kind === "numeric" ? { rightAnswer: rightNumber(problem.question) } : {}),
      visuals,
      media: media.list,
      seo: seoOf(found),
      acceptance: s === null || s.submissions === 0 ? null : s.accepted / s.submissions,
      solvedBy: s?.solvedBy ?? 0,
      status: mine.some((m) => m.status === "passed") ? "solved" : mine.length > 0 ? "attempted" : null,
      contest: running && contest !== null ? { slug: contest.slug, title: contest.title, endsAt: contest.endsAt } : null,
      level: problem.level ?? null,
      companies: closed ? [] : (companies.get(problem.id)?.companies ?? []),
      hints: extras.hints,
      hintCount: extras.hintCount,
      predict: extras.predict,
      doubts: extras.doubts,
      facts: extras.facts,
      followUps: extras.followUps,
      approaches: extras.approaches,
      video: extras.video,
      similar,
      reactions,
      isPotd: !closed && potd === problem.id,
      ...(run === undefined ? {} : { run }),
      ...(localized === null ? {} : { textLanguage: localized.served, textLanguages: localized.available }),
    };
  }

  /**
   * A problem as a learner opened it, with what its locks need: found as `#find` finds it (with its extras), in the
   * reading language asked for; the contest it was opened from and whether that runs; `closed` while ANY contest that
   * includes it runs (`contestLocked`), opened from it or not (the tutor's rule, sahayak.ts `#problem`, so the problem page is no way
   * round it); the editorial's lock; and its extras in that language, their hints as the site serves them (its tutor
   * switch; a problem published before 0100 has its one authored hint).
   */
  async #opened(site: PracticeSite, slug: string, learner: Learner | null, contestSlug: string | undefined, want: TextLanguage | undefined, withSeo: boolean): Promise<OpenedProblem> {
    const { problem: found, contest } = await this.#find(site, slug, contestSlug, { withTranslations: want !== undefined, withSeo, withExtras: true });
    const [mine, closed, hintsOn] = await Promise.all([this.#mine(site, learner, found), this.#closed(site, learner, found.id, contest), this.#hintsOn(site)]);
    // The lock reads whether there is an editorial, the same in every language.
    return this.#read(found, contest, mine, { closed, editorialOpen: this.#editorialOpen(found, closed, mine), hintsOn, want });
  }

  #read(
    found: PracticeProblem,
    contest: Contest | null,
    mine: readonly Submission[],
    { closed, editorialOpen, hintsOn, want }: { readonly closed: boolean; readonly editorialOpen: boolean; readonly hintsOn: boolean; readonly want: TextLanguage | undefined },
  ): OpenedProblem {
    const localized = want === undefined ? null : localizeProblem(found, want);
    const problem = localized?.value ?? found;
    const running = this.#running(contest);
    const own = problem.extras ?? EMPTY_PROBLEM_EXTRAS;
    // The author's hints are served only where tutor/hint would give them: the site's tutor switch on (`hintsOn`).
    const authored = own.hints.length > 0 ? own.hints : problem.hint.trim() !== "" ? [problem.hint] : [];
    const extras: ProblemExtras = { ...own, hints: hintsOn ? authored : [] };
    return { found, localized, problem, contest, running, closed, editorialOpen, mine, extras };
  }

  /**
   * Published problems like this one, at most SIMILAR_MAX: the ones its content names (`related`), in its order, that
   * are published; else those sharing most with it, the most first, then by place. What counts as shared: a pattern of
   * the site's list (`config.patterns`, staff's) that its authored pattern labels or its tags name, and each authored
   * label itself among the other's tags (publishing puts an item's labels in its tags). Each with the learner's
   * standing on just those (one small read), its title in the reading language where it has one.
   */
  async #similar(site: PracticeSite, learner: Learner | null, problem: PracticeProblem, extras: ProblemExtras, want: TextLanguage | undefined, config: LearnConfig) {
    const { briefs, titles: every, slugs: slugsOf } = await this.#published.of(site.orgId);
    const titles = want === undefined ? null : every;
    // Never across the pages: an ML problem beside an ML one, a DSA problem beside a DSA one.
    const family = familyOf(problem.slug);
    const others = briefs.filter((b) => b.id !== problem.id && familyOf(b.slug) === family);
    const bySlug = new Map(others.map((b) => [b.slug, b]));
    let picked = [...new Set(extras.related)].flatMap((slug) => {
      const b = bySlug.get(slug);
      return b === undefined ? [] : [b];
    });
    if (picked.length === 0) {
      const labels = new Set(extras.patterns.map(tagSlug).filter((l) => l !== ""));
      const names = new Set(patternNames([...extras.patterns, ...problem.tags], config.patterns));
      picked =
        labels.size === 0 && names.size === 0
          ? []
          : others
              .map((b, i) => {
                const slugs = slugsOf.get(b.id)!;
                const shared = patternsNamed(slugs, config.patterns).filter((n) => names.has(n)).length + [...labels].filter((l) => slugs.has(l)).length;
                return { b, i, shared };
              })
              .filter((x) => x.shared > 0)
              .sort((x, y) => y.shared - x.shared || x.i - y.i)
              .map((x) => x.b);
    }
    picked = picked.slice(0, SIMILAR_MAX);
    const status = learner === null ? null : await this.#store.statusOf(practiceLearner(site.orgId, learner.id), picked.map((b) => b.id));
    return picked.map((b) => ({
      slug: b.slug,
      title: want === undefined ? b.title : titleIn(titles?.get(b.id), b.title, want),
      difficulty: b.difficulty,
      status: status?.get(b.id) ?? null,
    }));
  }

  /** A problem's or a lesson's likes through the site's floor (null below it; a dislike count is never shown), and the learner's own. */
  async #reactionsOf(site: PracticeSite, learner: Learner | null, kind: "problem" | "lesson", refId: string, config?: LearnConfig): Promise<ReactionCount> {
    const reactions = this.#store.reactions;
    const [likes, mine, floor] = await Promise.all([reactions.likes(site.orgId, kind, refId), learner === null ? (0 as const) : reactions.mine(site.orgId, learner.id, kind, refId), config ?? this.#learnConfig(site.orgId)]);
    return { up: socialProof(likes, floor), mine };
  }

  // --- a problem's engagement (TP1 L4a: TUF-PARITY-PLAN §2 items 40, 43, 45, 48; migration 0100) ---------------

  /**
   * A predict-the-output answer checked: right or not, then the answer and why (in the reading language asked for).
   * Records nothing. `no_predict` for a problem without one; `contest_running` while a contest that includes it runs.
   */
  async predict(site: PracticeSite, slug: string, choice: number, learner: Learner | null, options: { readonly contest?: string | undefined; readonly textLang?: TextLanguage | undefined } = {}): Promise<PredictAnswer> {
    const opened = await this.#opened(site, slug, learner, options.contest, options.textLang, false);
    if (opened.closed) return { kind: "contest_running" };
    const predict = opened.extras.predict;
    if (predict === null) return { kind: "no_predict" };
    return { kind: "checked", ...checkPredict(predict, choice) };
  }

  /**
   * A learner's like (1) or dislike (-1) of a published problem or lesson, or 0 to take it back; then its likes
   * through the site's floor and the learner's own. Not found: no such published problem or lesson.
   */
  async react(site: PracticeSite, learner: Learner, kind: "problem" | "lesson", slug: string, value: -1 | 0 | 1): Promise<ReactionCount> {
    const reactions = this.#store.reactions;
    const refId = await reactions.refOf(site.orgId, kind, slug);
    if (refId === null) throw new PracticeError("not_found", kind === "problem" ? "No such problem" : "No such lesson");
    await reactions.set(site.orgId, learner.id, kind, refId, value);
    return this.#reactionsOf(site, learner, kind, refId);
  }

  /**
   * Other learners' listed solutions of a problem, newest first (20 a page; `before`: the last one's `createdAt`): only
   * once the viewer's editorial is open (solved, or tried enough), never while a contest that includes it runs
   * (`editorial_locked`); a visitor who has not signed in has no editorial open. Shown under their public username,
   * else as "Learner"; never their account's name or id. The site's switch (`peerSolutions`) is the routes'.
   */
  async peerSolutions(
    site: PracticeSite,
    slug: string,
    learner: Learner | null,
    options: { readonly language?: string | undefined; readonly before?: string | undefined; readonly limit?: number | undefined } = {},
  ): Promise<{ readonly kind: "editorial_locked" } | { readonly kind: "listed"; readonly solutions: readonly PeerSolutionView[]; readonly next: string | null }> {
    const opened = await this.#opened(site, slug, learner, undefined, undefined, false);
    if (learner === null || opened.closed || !opened.editorialOpen) return { kind: "editorial_locked" };
    const before = options.before === undefined || Number.isNaN(Date.parse(options.before)) ? undefined : new Date(options.before).toISOString();
    const limit = Math.min(50, Math.max(1, options.limit ?? 20));
    const rows = await this.#store.peerSolutions.listed(site.orgId, opened.problem.id, { ...(options.language === undefined ? {} : { language: options.language }), ...(before === undefined ? {} : { before }), limit });
    const solutions = await this.#peerViews(site.orgId, rows);
    return { kind: "listed", solutions, next: rows.length < limit ? null : (rows[rows.length - 1]?.createdAt ?? null) };
  }

  /**
   * Lists one of the learner's own passed submissions of a problem for other learners (a share of its code, counted
   * toward the day's share limit; listing the same one again gives it back and costs nothing). `contest_running` while
   * a contest that includes it runs; `not_passed` for a submission that is not theirs, not this problem's, or not
   * accepted; only code.
   */
  async listSolution(site: PracticeSite, learner: Learner, slug: string, submissionId: string): Promise<{ readonly kind: "contest_running" } | { readonly kind: "not_passed" } | { readonly kind: "listed"; readonly solution: PeerSolutionView }> {
    const opened = await this.#opened(site, slug, learner, undefined, undefined, false);
    if (opened.closed) return { kind: "contest_running" };
    if (opened.problem.question.kind !== "code") throw new PracticeError("invalid", "Only code is shared");
    const [submission] = await this.#store.submissions(practiceLearner(site.orgId, learner.id), { problemId: opened.problem.id, id: submissionId });
    if (submission === undefined || submission.status !== "passed" || submission.answer.trim() === "") return { kind: "not_passed" };
    const decoded = decodeCodeAnswer(submission.answer, opened.problem.question);
    const source = decoded.source;
    if (source.trim() === "" || source.length > 65_536) return { kind: "not_passed" };
    const store = this.#store.peerSolutions;
    const now = this.#now();
    if (!(await store.listedFrom(site.orgId, learner.id, submission.id)) && (await store.sharesSince(site.orgId, learner.id, new Date(now - 86_400_000))) >= SHARES_PER_DAY) {
      throw new PracticeError("too_many_runs", `Share up to ${SHARES_PER_DAY} solutions a day`);
    }
    const language = (submission.language ?? decoded.language).slice(0, 40);
    const row = await store.list(site.orgId, { id: randomBytes(9).toString("base64url"), learnerId: learner.id, problemId: opened.problem.id, language, source, submissionId: submission.id }, new Date(now));
    const [solution] = await this.#peerViews(site.orgId, [row]);
    return { kind: "listed", solution: solution! };
  }

  /** Takes down a solution the learner listed of this problem. Not found: none of theirs. */
  async unlistSolution(site: PracticeSite, learner: Learner, slug: string, id: string): Promise<void> {
    const problem = await this.#store.problemBySlug(practiceLearner(site.orgId, learner.id), slug);
    if (problem === null || !(await this.#store.peerSolutions.unlist(site.orgId, learner.id, problem.id, id))) throw new PracticeError("not_found", "No such listed solution");
  }

  /** A problem's listed solutions, hidden ones too, for staff (by its slug, or its id). Not found: no such problem. */
  /** The problems that have listed solutions, for a moderator to pick from. */
  solutionProblems(orgId: OrgId) {
    return this.#store.peerSolutions.problems(orgId);
  }

  async staffSolutions(orgId: OrgId, problem: string): Promise<readonly StaffPeerSolution[]> {
    const found = (await this.#store.problemBySlug(practiceStaff(orgId), problem)) ?? (await this.#store.problemsByIds(practiceStaff(orgId), [problem]))[0] ?? null;
    if (found === null) throw new PracticeError("not_found", "No such problem");
    const rows = await this.#store.peerSolutions.forStaff(orgId, found.id);
    return this.#staffViews(orgId, rows, new Map([[found.id, found.slug]]));
  }

  /**
   * Hides a listed solution from learners, or shows it again; audited (`prep.solution_hidden` / `prep.solution_shown`,
   * with the moderator's `reason` when given). Not found: no such listed solution.
   */
  async hideSolution(actor: Actor, id: string, hidden: boolean, reason?: string): Promise<StaffPeerSolution> {
    const by = actor.kind === "user" ? actor.name : actor.id;
    if (!(await this.#store.peerSolutions.setHidden(actor.orgId, id, hidden, by))) throw new PracticeError("not_found", "No such listed solution");
    await this.#audit(actor, hidden ? "prep.solution_hidden" : "prep.solution_shown", id, reason === undefined ? undefined : { reason });
    const row = await this.#store.peerSolutions.byId(actor.orgId, id);
    if (row === null) throw new PracticeError("not_found", "No such listed solution");
    const [problem] = await this.#store.problemsByIds(practiceStaff(actor.orgId), [row.problemId]);
    const [view] = await this.#staffViews(actor.orgId, [row], new Map(problem === undefined ? [] : [[problem.id, problem.slug]]));
    return view!;
  }

  /** Listed solutions as learners see them: the author's public username, else "Learner". */
  async #peerViews(orgId: OrgId, rows: readonly PeerSolution[]): Promise<readonly PeerSolutionView[]> {
    const ids = [...new Set(rows.map((r) => r.learnerId))];
    const people = await this.#people(orgId, ids);
    return rows.map((r) => ({
      id: r.id,
      author: people.get(r.learnerId)?.username ?? "Learner",
      language: r.language,
      source: r.source,
      createdAt: r.createdAt,
      up: null,
    }));
  }

  async #staffViews(orgId: OrgId, rows: readonly PeerSolution[], slugs: ReadonlyMap<string, string>): Promise<readonly StaffPeerSolution[]> {
    const names = await this.#store.learnerNames(orgId, [...new Set(rows.map((r) => r.learnerId))]);
    return rows.map((r) => ({
      id: r.id,
      problem: slugs.get(r.problemId) ?? r.problemId,
      learner: names.get(r.learnerId) ?? "A learner",
      language: r.language,
      source: r.source,
      createdAt: r.createdAt,
      hiddenAt: r.hiddenAt,
      hiddenBy: r.hiddenBy,
    }));
  }

  /** Where the site's Learn settings come from (learn-settings.ts): the floor likes are shown above. Until set, the defaults. */
  useLearnConfig(config: (orgId: OrgId) => Promise<LearnConfig>): void {
    this.#learnConfig = config;
  }

  /** Where staff's moderation of peer solutions is audited (the service's audit log). Until set, nowhere. */
  useAudit(audit: (actor: Actor, action: string, target: string, detail?: Record<string, unknown>) => Promise<void>): void {
    this.#audit = audit;
  }

  /** A problem's pictures on its page (content-view.ts `LearnMedia.page`); none without pictures set up. */
  #pictures(
    site: PracticeSite,
    problem: PracticeProblem,
    texts: readonly (string | null)[],
    figures: readonly string[],
    access: ReturnType<typeof problemMediaAccess>,
    learner: Learner | null,
    lang: TextLanguage,
  ): Promise<PageMedia> {
    return this.media === null ? Promise.resolve(NO_EMBEDS.media) : this.media.page(site.orgId, { kind: "problem", id: problem.id }, texts, access, learner?.id ?? null, lang, figures);
  }

  /** How the learner's submissions of a problem went, newest first (500 at most), without their text; none for a visitor who has not signed in. */
  #mine(site: PracticeSite, learner: Learner | null, problem: PracticeProblem): Promise<readonly Submission[]> {
    return this.#store.submissions(practiceLearner(site.orgId, learner?.id ?? null), { problemId: problem.id, limit: 500, bare: true });
  }

  /** Whether a problem's help is shut for the learner now: a contest with it runs, or it is their battle's. */
  async #closed(site: PracticeSite, learner: Learner | null, problemId: string, contest: Contest | null): Promise<boolean> {
    if (this.#running(contest)) return true;
    const [inContest, held] = await Promise.all([this.contestLocked(site.orgId, problemId), this.#held(learner, problemId)]);
    return inContest || held;
  }

  #held(learner: Learner | null, problemId: string): Promise<boolean> {
    return learner === null || this.heldProblem === null ? Promise.resolve(false) : this.heldProblem(learner.orgId, learner.id, problemId);
  }

  /** Whether the problem was opened from a contest that is running now. */
  #running(contest: Contest | null): boolean {
    return contest !== null && stateOf(contest, this.#now()) === "running";
  }

  /**
   * The editorial's lock, the one rule for its text and its dry runs (F2 §3.6, F2-A1): open once the learner has
   * solved the problem, or failed it EDITORIAL_AFTER_FAILURES times, and never while a contest that includes it runs
   * (`closed`: shut for everyone then, wherever they opened it). A problem with no editorial has nothing to open.
   */
  #editorialOpen(problem: PracticeProblem, closed: boolean, mine: readonly Submission[]): boolean {
    const solved = mine.some((m) => m.status === "passed");
    const failures = mine.filter((m) => m.status !== "passed").length;
    return !closed && problem.editorial.trim() !== "" && (solved || failures >= EDITORIAL_AFTER_FAILURES);
  }

  /**
   * One of a problem's visuals: its editorial's dry run's doc (plan P22), behind the editorial's own lock (`locked`
   * while it is shut), or its statement's scene, for whoever may read the problem; the doc, or `unchanged` when `ifNoneMatch` names its hash. A contest-only
   * problem is found through its contest, as the problem is. Not found: no such problem, visual, or one staff hid.
   */
  async visual(site: PracticeSite, slug: string, key: string, learner: Learner | null, options: { readonly contest?: string; readonly ifNoneMatch?: string } = {}): Promise<VisualAnswer> {
    const { problem, contest } = await this.#find(site, slug, options.contest);
    const closed = await this.#closed(site, learner, problem.id, contest);
    return this.visualOf(site.orgId, problem.id, key, this.#editorialOpen(problem, closed, await this.#mine(site, learner, problem)), options.ifNoneMatch);
  }

  /**
   * One of a problem's visuals for a caller that has checked the learner may read the problem, and says whether its
   * editorial is open to them (a stage test's attempt, learn-stage-tests.ts): shut, only the statement's scene.
   */
  async visualOf(orgId: OrgId, problemId: string, key: string, editorialOpen: boolean, ifNoneMatch?: string): Promise<VisualAnswer> {
    const answer = await this.#visuals.answer(orgId, { kind: "problem", id: problemId }, key, ifNoneMatch, editorialOpen);
    if (answer === null) throw new PracticeError("not_found", "No such visual");
    return answer;
  }

  /**
   * An editorial's dry runs and pictures for a page that opens it by a rule of its own (a contest's released ones,
   * learn-contests.ts): the caller has checked that rule, and serves `text` with them.
   */
  async editorialEmbeds(site: PracticeSite, problem: PracticeProblem, text: string, learner: Learner | null, lang: TextLanguage): Promise<PageEmbeds> {
    const [visuals, media] = await Promise.all([
      this.#visuals.list(site.orgId, { kind: "problem", id: problem.id }, ["editorial"]),
      this.#pictures(site, problem, [text], [], problemMediaAccess(problem, true), learner, lang),
    ]);
    return { visuals, media };
  }

  /** One of its dry runs, for the same caller after the same check. */
  async editorialVisual(orgId: OrgId, problemId: string, key: string, ifNoneMatch?: string): Promise<VisualAnswer> {
    return this.visualOf(orgId, problemId, key, true, ifNoneMatch);
  }

  #code(problem: PracticeProblem, language: string): CodeQuestion {
    const q = problem.question;
    if (q.kind !== "code") throw new PracticeError("not_practicable", "This problem is not answered in code");
    if (!languagesOf(q).includes(language)) throw new PracticeError("language_not_offered", `This problem is answered in ${languagesOf(q).join(" or ")}`);
    return q;
  }

  /** Each learner's programs on the judge or waiting for it now. */
  readonly #atJudge = new Map<string, number>();

  /** At most {@link AT_JUDGE} of one learner's at a time: the judge does a few programs at once, and has room for so many to wait. */
  async #inTurn<T>(learnerId: string, judge: () => Promise<T>): Promise<T> {
    const now = this.#atJudge.get(learnerId) ?? 0;
    if (now >= AT_JUDGE) throw new PracticeError("too_many_runs", "Your last ones are still being checked. Wait for them first");
    this.#atJudge.set(learnerId, now + 1);
    try {
      return await judge();
    } finally {
      const left = this.#atJudge.get(learnerId)! - 1;
      if (left === 0) this.#atJudge.delete(learnerId);
      else this.#atJudge.set(learnerId, left);
    }
  }

  #limit(limiter: RateLimiter, key: string): void {
    if (!limiter.take(key).ok) throw new PracticeError("too_many_runs", "Slow down a little and try again in a moment");
  }

  /** Where titles and usernames come from (Prep's ratings and profiles), once that service exists. */
  usePeople(people: People): void {
    this.#people = people;
  }

  /** What learners show each other (learn-social.ts): the older pages' comments, and told when an account is deleted. */
  useTalk(talk: Talk): void {
    this.#talk = talk;
  }

  /** What is new for a learner (learn-notices.ts), for `GET /me`. */
  #news: ((orgId: OrgId, learnerId: string) => Promise<News>) | null = null;
  useNews(news: (orgId: OrgId, learnerId: string) => Promise<News>): void {
    this.#news = news;
  }
  /** Null when it cannot be counted now: who is signed in is still answered. */
  async news(learner: Learner): Promise<News | null> {
    try {
      return (await this.#news?.(learner.orgId, learner.id)) ?? null;
    } catch {
      return null;
    }
  }

  /** An account that is not deleted. */
  learnerById(orgId: OrgId, id: string): Promise<Learner | null> {
    return this.#store.learnerById(orgId, id);
  }

  /** Where today's problem of the day comes from (Prep), for a problem page's tag. */
  usePotd(potdToday: (site: PracticeSite) => Promise<string | null>): void {
    this.#potdToday = potdToday;
  }

  /** Whether a site serves the author's hints on a problem's page: the tutor switch tutor/hint obeys (Plus settings). */
  useHintsOn(hintsOn: (site: PracticeSite) => Promise<boolean>): void {
    this.#hintsOn = hintsOn;
  }

  /** Where a problem's companies come from, for the list's filter. */
  useCompanies(companies: ProblemCompanies): void {
    this.#companies = companies;
  }

  /** The judge's queue as it stands: for staff on a contest day. */
  judgeStats() {
    return this.#judge?.stats() ?? null;
  }

  /** Whether a code runner is configured for learners' code. */
  get judging(): boolean {
    return this.#judging;
  }

  /** Whether the content upload's gates have a runner (D26: the own runner, never Judge0). */
  get contentJudging(): boolean {
    return this.#judge?.contentReady ?? false;
  }

  /** Content programs at once (`CONTENT_GATE_CONCURRENCY`): the items the upload's worker keeps in flight. */
  get contentConcurrency(): number {
    return this.#judge?.contentConcurrency ?? CONTENT_LANE_DEFAULTS.concurrency;
  }

  /**
   * A staff program through the judge's queue, in the lane given: the bulk
   * content upload's gates (row 141, P16) go in `content`, which waits behind
   * every learner's program and is never turned away as busy.
   */
  judgeRun(request: RunRequest, lane: JudgeLane): Promise<RunResult> {
    if (this.#judge === null || (lane !== "content" && !this.#judging)) throw new RunnerUnavailable("No code runner is configured");
    return this.#judge.run(request, lane);
  }

  /**
   * Whether the learner has questions on their own code open now (learn-proof.ts): their programs wait, on Run and on
   * Submit, wherever they are sent from, until those are answered or their time is over. Null: no such questions.
   */
  questionsOpen: ((orgId: OrgId, learnerId: string) => Promise<boolean>) | null = null;

  async refuseWhileAsked(learner: Pick<Learner, "orgId" | "id">): Promise<void> {
    if (this.questionsOpen !== null && (await this.questionsOpen(learner.orgId, learner.id))) {
      throw new PracticeError("questions_open", "Answer the questions on your code first: Run and Submit open again right after");
    }
  }

  /** `learnerId`: whose program it is, for their turn in the judge's queue; null for staff's. */
  async #run(learnerId: string | null, question: CodeQuestion, answer: CodeAnswer, tests: readonly { id: string; input: string; expected: string }[], lane: JudgeLane, options: { readonly ownInput?: boolean; readonly stop?: StopRule } = {}): Promise<RunResult> {
    if (this.#judge === null || !this.#judging) throw new RunnerUnavailable("No code runner is configured");
    const prepared = runnable(question, answer);
    return (isWebQuestion(question) ? this.#webQueue! : this.#judge).run({
      language: answer.language as never,
      source: prepared.source,
      tests,
      checker: options.ownInput === true && prepared.checker.kind === "custom" ? { kind: "exact" } : prepared.checker,
      ...(prepared.resultMarker === undefined ? {} : { resultMarker: prepared.resultMarker }),
      // The language's own time limit where the question gives one (P35g): the runner's request holds no other.
      ...(isWebQuestion(question) ? { limits: { timeMs: WEB_CHECK_LIMITS_MS } } : question.limits === undefined ? {} : { limits: limitsFor(question, answer.language) }),
      ...(options.stop === undefined ? {} : { stop: options.stop }),
    }, lane, learnerId ?? undefined, LEARNER_AT_ONCE);
  }

  #lane(contest: Contest | null): JudgeLane {
    return contest !== null && stateOf(contest, this.#now()) === "running" ? "contest" : "practice";
  }

  /**
   * How many submissions the judge does before one sent now: on the web judge for a web problem, else 0 while a slot is
   * free. As this API process sees it, so with more than one it is the least there can be.
   */
  async queueAhead(site: PracticeSite, slug: string): Promise<number> {
    const { problem } = await this.#find(site, slug, undefined);
    return this.#ahead(isWebQuestion(problem.question) ? this.#webQueue : this.#judge);
  }

  /** The same for a project, which the web judge does. */
  projectsAhead(): number {
    return this.#ahead(this.#webQueue);
  }

  #ahead(queue: JudgeQueue | null): number {
    const stats = queue?.stats();
    if (stats === undefined || !this.#judging) throw new RunnerUnavailable("No code runner is configured");
    const waiting = stats.waiting.contest + stats.waiting.practice;
    return stats.running < stats.concurrency ? 0 : waiting + stats.running - stats.concurrency + 1;
  }

  /** Holds a submission that is kept before it is judged to Submit's rate (429). */
  countSubmit(learner: Pick<Learner, "id">): void {
    this.#limit(this.#submits, learner.id);
  }

  /**
   * A project's files held to its checks (learn-projects.ts), on the web judge, in the lane of what has a clock: `run`, a
   * learner's own Run, at Run's rate; `submit`, one that is kept, whose rate was held as it came (`countSubmit`). Nothing is recorded.
   */
  async judgeProject(learner: Pick<Learner, "orgId" | "id">, source: string, tests: readonly { readonly id: string; readonly input: string }[], what: "run" | "submit"): Promise<RunResult> {
    const queue = this.#webQueue;
    if (queue === null || !this.#judging) throw new RunnerUnavailable("No code runner is configured");
    if (what === "run") {
      await this.refuseWhileAsked(learner);
      this.#limit(this.#runs, learner.id);
    }
    // A submission past the learner's share is turned away as one the judge has no room for is: it stays kept, and is asked for again.
    return this.#inTurn(learner.id, () =>
      queue.run(
        { language: WEB_LANGUAGE, source, tests: tests.map((t) => ({ ...t, expected: "" })), checker: { kind: "exact" }, limits: { timeMs: WEB_CHECK_LIMITS_MS }, stop: what === "run" ? SERVER_RUN_STOP : WEB_SUBMIT_STOP },
        "contest",
        learner.id,
        LEARNER_AT_ONCE,
      ),
    );
  }

  /** A lab's cells on the code judge (learn-labs.ts), at Submit's rate. Nothing is recorded. */
  async judgeLab(learner: Pick<Learner, "orgId" | "id">, request: Parameters<CodeRunner["run"]>[0]): Promise<RunResult> {
    if (this.#judge === null || !this.#judging) throw new RunnerUnavailable("No code runner is configured");
    await this.refuseWhileAsked(learner);
    this.#limit(this.#submits, learner.id);
    const judge = this.#judge;
    return this.#inTurn(learner.id, () => judge.run(request, "practice", learner.id, LEARNER_AT_ONCE));
  }

  /** Run on the examples, or on the learner's own input. Records nothing. */
  async run(site: PracticeSite, learner: Learner, slug: string, answer: CodeAnswer, input?: string, contestSlug?: string) {
    const { problem, contest } = await this.#find(site, slug, contestSlug);
    await this.refuseInLiveContest(site.orgId, problem.id);
    return this.runOn(learner, problem, answer, input, this.#lane(contest));
  }

  /** The same on a problem the caller has opened to the learner by a rule of its own (a stage test's attempt). */
  async runOn(learner: Learner, problem: PracticeProblem, answer: CodeAnswer, input: string | undefined, lane: JudgeLane) {
    const question = this.#code(problem, answer.language);
    let source = answer;
    let ask = input;
    if (isWebQuestion(question)) {
      // A page runs in the learner's browser. A server or a program does not: its shown checks, or requests of the learner's own, are done on the judge.
      const runs = webSetupOf(question)?.runs;
      if (runs === undefined) throw new PracticeError("not_practicable", "A web problem runs in the browser; Submit is judged here");
      // A build for each Run would hold a judge that Submits wait for (docs/learn/WEB-STUDIO.md, "Next.js").
      if (runs === "next") throw new PracticeError("not_practicable", "A Next.js problem has no Run; Submit is judged");
      source = { ...answer, source: webSource(question, answer.source) };
      if (input !== undefined) ask = ownAsk(input, runs);
    }
    await this.refuseWhileAsked(learner);
    this.#limit(this.#runs, learner.id);
    // The visible tests, from the row: Run never reads storage.
    const samples = sampleTests(question);
    const tests =
      ask !== undefined ? [{ id: "custom", input: ask, expected: "" }] : samples.map((t, i) => ({ id: `sample-${i + 1}`, input: t.input, expected: t.expected }));
    const result = await this.#inTurn(learner.id, () => this.#run(learner.id, question, source, tests, lane, { ownInput: input !== undefined, ...(isWebQuestion(question) ? { stop: SERVER_RUN_STOP } : {}) }));
    if (!result.compiled) return { compiled: false as const, compileOutput: result.compileOutput };
    return {
      compiled: true as const,
      results: result.tests.map((r, i) => ({
        input: input ?? tests[i]!.input,
        expectedOutput: input !== undefined ? null : tests[i]!.expected,
        status: input !== undefined && ["passed", "wrong_answer", "checker_error"].includes(r.status) ? ("ran" as const) : r.status,
        stdout: r.stdout,
        result: r.result ?? null,
        stderr: r.stderr,
        timeMs: r.timeMs,
        memoryKb: r.memoryKb,
        checkerMessage: input !== undefined ? null : (r.checkerMessage ?? null),
      })),
    };
  }

  /**
   * Run a learner's own program on their own input, outside any problem: a lesson's code as they have it (lane 2C).
   * `offered` are the languages it may be in (the lesson's code's). The same rate as a problem's Run (one bucket per
   * learner for both), in practice's lane, with OWN_CODE_LIMITS. Nothing is recorded, and no problem's test is near
   * it: the one input is the learner's, and the output is theirs to read.
   */
  async runOwn(learner: Learner, code: OwnCode, offered: readonly string[]) {
    if (!offered.includes(code.language) || !isLanguage(code.language)) throw new PracticeError("language_not_offered", `This code runs in ${offered.join(" or ")}`);
    await this.refuseWhileAsked(learner);
    this.#limit(this.#runs, learner.id);
    if (this.#judge === null || !this.#judging) throw new RunnerUnavailable("No code runner is configured");
    const input = code.input ?? "";
    const judge = this.#judge;
    const { language } = code;
    const result = await this.#inTurn(learner.id, () =>
      judge.run({ language, source: code.source, tests: [{ id: "own", input, expected: "" }], checker: { kind: "exact" }, limits: OWN_CODE_LIMITS }, "practice", learner.id, LEARNER_AT_ONCE),
    );
    if (!result.compiled) return { compiled: false as const, compileOutput: result.compileOutput };
    return {
      compiled: true as const,
      results: result.tests.map((r) => ({
        input,
        expectedOutput: null,
        // There is nothing to compare with: a program that ran to its end "ran", whatever it printed.
        status: ["passed", "wrong_answer", "checker_error"].includes(r.status) ? ("ran" as const) : r.status,
        stdout: r.stdout,
        result: null,
        stderr: r.stderr,
        timeMs: r.timeMs,
        memoryKb: r.memoryKb,
        checkerMessage: null,
      })),
    };
  }

  /**
   * Submit: judged against every test, recorded, and — during a contest that
   * includes the problem — counted on its scoreboard. The problem of the
   * learner's battle is submitted in the battle, where each try counts.
   */
  async submit(site: PracticeSite, learner: Learner, slug: string, answer: string, language: string | null, contestSlug?: string): Promise<Verdict> {
    // A contest's submission counts from when it came in, not from when the judge got to it.
    const receivedAt = new Date(this.#now());
    const { problem, contest } = await this.#find(site, slug, contestSlug);
    await this.refuseInLiveContest(site.orgId, problem.id);
    const running = contest !== null && stateOf(contest, receivedAt.getTime()) === "running" ? contest : null;
    if (running === null && (await this.#held(learner, problem.id))) throw new PracticeError("battle_running", "Your battle is on this problem: submit it there, or here once the battle is over");
    if (problem.question.kind === "code") await this.refuseWhileAsked(learner);
    this.#limit(this.#submits, learner.id);
    const scope = practiceLearner(site.orgId, learner.id);
    const day = await this.#store.submittedSince(scope, new Date(receivedAt.getTime() - 86_400_000));
    if (day.count >= SUBMITS_A_DAY.count || day.bytes >= SUBMITS_A_DAY.bytes) throw new PracticeError("limit_reached", "You have sent as many answers as one day takes. Submit again tomorrow");
    const before = await this.#store.submissions(scope, { problemId: problem.id, limit: 500, bare: true });
    const solvedBefore = before.some((s) => s.status === "passed");
    const { verdict, given } = await this.#inTurn(learner.id, () => this.#judged(site.orgId, learner.id, problem, answer, language, running === null ? "practice" : "contest"));
    const saved = await this.#store.addSubmission(scope, { problemId: problem.id, contestId: running?.id ?? null, ...given }, running === null ? undefined : receivedAt);
    if (running !== null) this.#boards.delete(running.id);
    return { ...verdict, submissionId: saved.id, firstSolve: !solvedBefore && verdict.status === "passed" };
  }

  /**
   * An answer judged as Submit judges it, on a problem the caller has opened to the learner by a rule of its own (a
   * stage test's attempt): the same tests, limits and rate, in the lane of what has a clock. Nothing is recorded:
   * `given` is what the caller keeps. The caller asks `refuseWhileAsked` before it keeps the answer. `again`: one the judge turned away before, so its rate was counted then.
   */
  async judgeOn(learner: Learner, problem: PracticeProblem, answer: string, language: string | null, { again = false }: { readonly again?: boolean } = {}): Promise<JudgedAnswer> {
    if (!again) this.#limit(this.#submits, learner.id);
    return this.#inTurn(learner.id, () => this.#judged(learner.orgId, learner.id, problem, answer, language, "contest"));
  }

  async #judged(orgId: OrgId, learnerId: string, problem: PracticeProblem, answer: string, language: string | null, lane: JudgeLane): Promise<JudgedAnswer> {
    const question = problem.question;

    let verdict: Omit<Verdict, "submissionId" | "firstSolve">;
    let stored: string;
    if (question.kind === "code") {
      const code: CodeAnswer = { language: language ?? question.language, source: answer };
      this.#code(problem, code.language);
      stored = encodeCodeAnswer(code);
      // Every test: from the row, or from storage through the cache. When they cannot be had the learner gets 503
      // (TestsUnavailable), and nothing is recorded. A judge that would turn it away at once does so before a stored
      // set is fetched: storage's egress is paid for.
      if (question.storedTests !== undefined) {
        if (this.#judge === null || !this.#judging) throw new RunnerUnavailable("No code runner is configured");
        this.#judge.refuseIfFull();
      }
      const tests = await this.#tests.testsOf(orgId, question);
      if (tests.length === 0) throw new PracticeError("not_practicable", "This problem has no tests to check an answer against");
      // Stopped at the first failing test, or once the tests together take SUBMIT_WALL_MS (SUBMIT_STOP).
      const web = isWebQuestion(question);
      const result = await this.#run(learnerId, question, web ? { ...code, source: webSource(question, answer) } : code, tests, lane, { stop: web ? WEB_SUBMIT_STOP : SUBMIT_STOP });
      verdict = this.#codeVerdict(tests, result);
    } else if (question.kind === "mcq" || question.kind === "numeric") {
      // A choice's numbers, or a number: kept as it was sent, so it is no longer than one.
      if (answer.length > 1_000) throw new PracticeError("invalid", "That is not an answer to this question");
      stored = answer;
      const score = scoreDeterministic(question, answer);
      const passed = score !== null && score.score >= question.maxScore;
      verdict = { status: passed ? "passed" : "wrong_answer", passed: passed ? 1 : 0, total: 1, compileOutput: null, timeMs: null, memoryKb: null, cases: [], stopped: null };
    } else {
      throw new PracticeError("not_practicable", "This problem cannot be checked automatically");
    }
    return {
      verdict,
      given: {
        language: question.kind === "code" ? decodeCodeAnswer(stored, question).language : null,
        answer: question.kind === "code" ? answer : stored,
        status: verdict.status,
        passed: verdict.passed,
        total: verdict.total,
        timeMs: verdict.timeMs,
        memoryKb: verdict.memoryKb,
      },
    };
  }

  #codeVerdict(tests: NonNullable<CodeQuestion["tests"]>, result: RunResult): Omit<Verdict, "submissionId" | "firstSolve"> {
    if (!result.compiled) {
      return { status: "compile_error", passed: 0, total: tests.length, compileOutput: result.compileOutput, timeMs: null, memoryKb: null, cases: [], stopped: null };
    }
    const byId = new Map(result.tests.map((r) => [r.id, r]));
    const told = hiddenCostTold(tests, result.tests);
    // A run the judge stopped early (SUBMIT_STOP) has results for the tests it ran, from the first: those are the cases,
    // and the tests after them are neither passed nor shown. One stopped by its wall budget with every test so far
    // passed is a time limit at the next test, which did not run: the verdict's `stopped` says why, for a hidden test
    // too (the note below is only where the test is shown, for pages that read no `stopped`).
    const ran = result.stopped === undefined ? tests : tests.filter((test) => byId.has(test.id));
    const cases = ran.map((test, i) => {
      const outcome = byId.get(test.id);
      return {
        number: i + 1,
        visible: !test.hidden,
        status: outcome?.status ?? "runtime_error",
        timeMs: test.hidden && !told ? null : (outcome?.timeMs ?? 0),
        memoryKb: test.hidden && !told ? null : (outcome?.memoryKb ?? null),
        // A hidden test's content never leaves: the same problem may be set in an exam.
        input: test.hidden ? null : test.input,
        expectedOutput: test.hidden ? null : test.expected,
        stdout: test.hidden ? null : (outcome?.stdout ?? ""),
        result: test.hidden ? null : (outcome?.result ?? null),
        stderr: test.hidden ? null : (outcome?.stderr ?? ""),
      };
    });
    const next = tests[cases.length];
    if (result.stopped === "wall" && next !== undefined && cases.every((c) => c.status === "passed")) {
      const note = `Not run: the ${SUBMIT_WALL_MS / 1000} s the judge gives one submission (its compile too) ran out before this test could run inside its limit. Each test before it passed within its own limit; a faster program passes.\n`;
      cases.push({
        number: cases.length + 1,
        visible: !next.hidden,
        status: "time_limit",
        timeMs: next.hidden ? null : 0,
        memoryKb: null,
        input: next.hidden ? null : next.input,
        expectedOutput: next.hidden ? null : next.expected,
        stdout: next.hidden ? null : "",
        result: null,
        stderr: next.hidden ? null : note,
      });
    }
    const failing = cases.find((c) => c.status !== "passed");
    return {
      status: failing?.status ?? "passed",
      passed: cases.filter((c) => c.status === "passed").length,
      total: tests.length,
      compileOutput: null,
      // The most of what is told above, as the submission keeps it too: null when nothing is.
      timeMs: cases.some((c) => c.timeMs !== null) ? Math.max(...cases.map((c) => c.timeMs ?? 0)) : null,
      memoryKb: cases.some((c) => c.memoryKb !== null) ? Math.max(...cases.map((c) => c.memoryKb ?? 0)) : null,
      cases,
      stopped: result.stopped ?? null,
    };
  }

  readonly #draftSaves = new RateLimiter(DRAFT_SAVES);

  /** The code the learner has open on a problem, as their account keeps it. */
  async codeDraft(site: PracticeSite, learner: Learner, slug: string): Promise<{ readonly source: string; readonly updatedAt: string } | null> {
    const { problem } = await this.#find(site, slug, undefined);
    return this.#store.codeDraft(practiceLearner(site.orgId, learner.id), problem.id);
  }

  /** Keeps it; a web problem's must be files it could be answered with. */
  async saveCodeDraft(site: PracticeSite, learner: Learner, slug: string, source: string): Promise<string> {
    const { problem } = await this.#find(site, slug, undefined);
    if (problem.question.kind !== "code") throw new PracticeError("not_practicable", "This problem is not answered in code");
    this.#limit(this.#draftSaves, learner.id);
    if (isWebQuestion(problem.question)) webSource(problem.question, source);
    return this.#store.saveCodeDraft(practiceLearner(site.orgId, learner.id), problem.id, source);
  }

  /** The learner's own submissions of a problem, newest first, with their code. */
  async submissions(site: PracticeSite, learner: Learner, slug: string, contestSlug?: string): Promise<readonly Submission[]> {
    const { problem } = await this.#find(site, slug, contestSlug);
    return this.#store.submissions(practiceLearner(site.orgId, learner.id), { problemId: problem.id, limit: 100 });
  }

  // --- progress and ranking ---------------------------------------------------------------------

  /** Where every page's streak comes from (TP2's ledger, learn-streak.ts); without it, the last 400 days' answers. */
  useStreaks(shown: (orgId: OrgId, learnerId: string) => Promise<{ readonly current: number; readonly longest: number }>): void {
    this.#streaks = shown;
  }

  async progress(site: PracticeSite, learner: Learner): Promise<ProgressView> {
    const scope = practiceLearner(site.orgId, learner.id);
    const [{ briefs: problems, patterns }, progress, labs] = await Promise.all([this.#published.of(site.orgId), this.#store.progress(scope), this.#store.labDays(scope)]);
    const days = [...progress.days.map((d) => ({ ...d, labs: labs.get(d.day) ?? 0 })), ...[...labs].filter(([day]) => !progress.days.some((d) => d.day === day)).map(([day, n]) => ({ day, accepted: 0, submitted: 0, labs: n }))].sort((a, b) => a.day.localeCompare(b.day));
    const bySlug = new Map(problems.map((p) => [p.id, p]));
    const count = (list: readonly ProblemBrief[]) => ({
      easy: list.filter((p) => p.difficulty === "easy").length,
      medium: list.filter((p) => p.difficulty === "medium").length,
      hard: list.filter((p) => p.difficulty === "hard").length,
      total: list.length,
    });
    const solvedProblems = progress.solved.map((s) => bySlug.get(s.problemId)).filter((p): p is ProblemBrief => p !== undefined);
    const { current, longest } = (await this.#streaks?.(site.orgId, learner.id)) ?? streaks(progress.days, istDay(this.#now()));
    const bySubject = Object.fromEntries(
      PROGRESS_SUBJECTS.map((subject) => [subject, { solved: count(solvedProblems.filter((p) => subjectOf(p) === subject)), available: count(problems.filter((p) => subjectOf(p) === subject)) }]),
    ) as unknown as ProgressView["bySubject"];
    return {
      solved: count(solvedProblems),
      available: count(problems),
      bySubject,
      streak: current,
      longestStreak: longest,
      activeDays: days.length,
      days,
      recent: [...progress.solved]
        .reverse()
        .slice(0, 10)
        .flatMap((s) => {
          const p = bySlug.get(s.problemId);
          return p === undefined ? [] : [{ slug: p.slug, title: p.title, at: s.at, difficulty: p.difficulty, topic: topicsToRead(p, patterns.get(p.id) ?? [])[0] ?? null }];
        }),
      // Closed with the board it came from: kept in the answer for the older pages.
      rank: null,
    };
  }

  // --- contests ------------------------------------------------------------------------------------

  async contests(site: PracticeSite) {
    const now = this.#now();
    return (await this.#store.contests(practiceLearner(site.orgId, null))).map((c) => ({
      slug: c.slug,
      title: c.title,
      startsAt: c.startsAt,
      endsAt: c.endsAt,
      problems: c.problemIds.length,
      state: stateOf(c, now),
    }));
  }

  /**
   * A contest's scoreboard, kept for a few seconds: thousands look at it while
   * it runs, and each look would otherwise read every submission. A
   * submission to the contest through this server drops it at once.
   */
  async #board(site: PracticeSite, contest: Contest): Promise<(ScoreboardRow & Person)[]> {
    const key = `${contest.startsAt}|${contest.endsAt}|${contest.problemIds.join(",")}`;
    const kept = this.#boards.get(contest.id);
    if (kept !== undefined && kept.key === key && this.#now() - kept.at < BOARD_KEEP_MS) return kept.board;
    const board = this.#readBoard(site.orgId, contest);
    if (this.#boards.size > 100) this.#boards.clear();
    // Kept from here on, so whoever asks while it is read waits for the same one.
    const mine = { key, at: this.#now(), board };
    this.#boards.set(contest.id, mine);
    board.catch(() => this.#boards.get(contest.id) === mine && this.#boards.delete(contest.id));
    return board;
  }

  async #readBoard(orgId: OrgId, contest: Contest): Promise<(ScoreboardRow & Person)[]> {
    const rows = scoreboard(contest, await this.#store.contestSubmissions(orgId, contest.id));
    const people = await this.#people(orgId, rows.map((r) => r.learnerId));
    return rows.map((r) => {
      const person = people.get(r.learnerId);
      return { ...r, name: person?.username ?? "Learner", title: person?.title ?? null, username: person?.open === true ? person.username : null };
    });
  }

  async contest(site: PracticeSite, slug: string, learner: Learner | null) {
    const contest = await this.#store.contestBySlug(practiceLearner(site.orgId, null), slug);
    if (contest === null) throw new PracticeError("not_found", "No such contest");
    const state = stateOf(contest, this.#now());
    // Before the start, a contest's problems are not named: that would be a head start.
    const all = state === "upcoming" ? [] : await this.#store.problemsByIds(practiceStaff(site.orgId), contest.problemIds);
    const byId = new Map(all.map((p) => [p.id, p]));
    const board = state === "upcoming" ? [] : await this.#board(site, contest);
    const mine = learner === null ? undefined : board.find((r) => r.learnerId === learner.id);
    return {
      slug: contest.slug,
      title: contest.title,
      description: contest.description,
      startsAt: contest.startsAt,
      endsAt: contest.endsAt,
      state,
      problems: contest.problemIds.flatMap((id, i) => {
        const p = byId.get(id);
        if (p === undefined) return [];
        const cell = mine?.problems[i];
        return [
          {
            label: String.fromCharCode(65 + i),
            slug: p.slug,
            title: p.title,
            difficulty: p.difficulty,
            status: cell === undefined ? null : cell.minutes !== null ? ("solved" as const) : cell.wrong > 0 ? ("attempted" as const) : null,
          },
        ];
      }),
      scoreboard: board.map(({ learnerId, ...row }) => {
        const you = learner !== null && learnerId === learner.id;
        return { ...row, name: you ? "You" : row.name, you };
      }),
    };
  }

  // --- discussion ------------------------------------------------------------------------------------

  /** A problem's posts for the older pages: the discussion's own rules (learn-social.ts), and its switch. */
  comments(site: PracticeSite, learner: Learner, slug: string): Promise<readonly OldComment[]> {
    return this.#talking().list(site, learner, slug);
  }

  comment(site: PracticeSite, learner: Learner, slug: string, body: string): Promise<OldComment> {
    return this.#talking().post(site, learner, slug, body);
  }

  #talking(): Talk {
    if (this.#talk === null) throw new PracticeError("unavailable", "Discussion is not set up on this server");
    return this.#talk;
  }

  // --- staff -----------------------------------------------------------------------------------------

  /**
   * Learners whose latest code for a problem is alike, once names, comments,
   * layout and literals are set aside and the starter code taken out: the
   * exam's winnowing measure (ROADMAP §4), for a person to look at. A match
   * is never a finding — two short answers to a narrow problem can honestly
   * agree — and it changes nothing a learner sees.
   */
  async similarity(orgId: OrgId, problemId: string) {
    const scope = practiceStaff(orgId);
    const [problem] = await this.#store.problemsByIds(scope, [problemId]);
    if (problem === undefined) throw new PracticeError("not_found", "No such problem");
    if (problem.question.kind !== "code") throw new PracticeError("not_practicable", "Only code is compared");
    const [submissions, learners] = await Promise.all([
      this.#store.submissions(scope, { problemId, limit: 500 }),
      this.#store.learners(orgId),
    ]);
    const nameOf = new Map(learners.map((l) => [l.id, l.name]));
    // Each learner's latest accepted answer, or their latest if none was.
    const latest = new Map<string, Submission>();
    for (const sub of submissions) {
      const held = latest.get(sub.learnerId);
      if (held === undefined || (held.status !== "passed" && sub.status === "passed")) latest.set(sub.learnerId, sub);
    }
    const given = [...latest.values()].filter((sub) => sub.language !== null);
    const byLearner = new Map(given.map((sub) => [sub.learnerId, sub]));
    const side = (learnerId: string) => {
      const sub = byLearner.get(learnerId)!;
      return {
        learnerId,
        name: nameOf.get(learnerId) ?? "Deleted account",
        language: sub.language!,
        source: sub.answer,
        status: sub.status,
        submittedAt: sub.createdAt,
      };
    };
    return {
      problem: { id: problem.id, title: problem.title },
      compared: given.length,
      pairs: pairsWithin(
        similarPairs(
          given.map((sub) => ({ key: sub.learnerId, language: sub.language!, source: sub.answer })),
          problem.question.starter ?? null,
        ),
        (learnerId) => byLearner.get(learnerId)!.answer.length,
      ).map((p) => ({ a: side(p.a), b: side(p.b), similarity: p.similarity, shared: p.shared })),
    };
  }

  async siteFor(orgId: OrgId): Promise<PracticeSite | null> {
    return this.#store.siteOf(orgId);
  }

  async saveSite(orgId: OrgId, input: { slug: string; title: string; welcome: string; open: boolean }): Promise<PracticeSite> {
    const slug = input.slug.trim().toLowerCase();
    if (!/^[a-z0-9][a-z0-9-]{1,38}[a-z0-9]$/.test(slug)) throw new PracticeError("invalid", "An address is 3 to 40 lowercase letters, digits and dashes");
    if (input.title.trim() === "" || input.title.length > 120) throw new PracticeError("invalid", "A title is 1 to 120 characters");
    // The server's own front page is the site at this address (learn-public.ts): left, another organisation could take it.
    const front = process.env["ROOT_SITE"];
    if (front !== undefined && front !== "" && slug !== front && (await this.#store.siteOf(orgId))?.slug === front) throw new PracticeError("invalid", "The front page opens this site at its address, so the address stays. Set ROOT_SITE to another first");
    try {
      return await this.#store.saveSite({ orgId, slug, title: input.title.trim(), welcome: input.welcome, open: input.open });
    } catch (error) {
      if ((error as Error).name === "SlugTaken") throw new PracticeError("slug_taken", "Another site uses that address");
      throw error;
    }
  }

  async staffProblems(orgId: OrgId) {
    const [problems, stats] = await Promise.all([this.#store.problems(practiceStaff(orgId)), this.#store.problemStats(orgId)]);
    const statsOf = new Map(stats.map((s) => [s.problemId, s]));
    return problems.map((p) => ({ ...p, submissions: statsOf.get(p.id)?.submissions ?? 0, solvedBy: statsOf.get(p.id)?.solvedBy ?? 0 }));
  }

  /** Whether a problem is shown to learners now; null when there is none. A route asks before it lets a write show or hide one (VS6). */
  async problemShown(orgId: OrgId, id: string): Promise<boolean | null> {
    return (await this.#store.problemBriefsByIds(practiceStaff(orgId), [id]))[0]?.published ?? null;
  }

  /** Can a question be practised: checked by machine, and a code question by tests. */
  static practicable(question: Question): string | null {
    if (question.kind === "short") return "A short answer needs a person or a model to mark it; practice checks answers automatically.";
    if (question.kind === "code" && !hasTests(question)) return "A code question needs tests to be practised.";
    return null;
  }

  /**
   * An editorial's programs, each run on every test of its problem (plan row
   * 48): one that does not compile, or fails a test, keeps the editorial from
   * being saved. A block marked `no-check` is a fragment and is not run; with
   * no runner configured, nothing can be checked and nothing is refused.
   */
  async #checkEditorial(orgId: OrgId, question: Question, editorial: string): Promise<void> {
    if (question.kind !== "code" || !this.#judging || !hasTests(question)) return;
    const programs = editorialPrograms(editorial, question.languages ?? [question.language]);
    if (programs.length === 0) return;
    const tests = (await this.#tests.testsOf(orgId, question)).map((t) => ({ id: t.id, input: t.input, expected: t.expected }));
    for (const program of programs) {
      const result = await this.#run(null, question, { language: program.language, source: program.source }, tests, "practice");
      const where = `The editorial's code block ${program.block} (${program.language})`;
      if (!result.compiled) throw new PracticeError("invalid", `${where} does not compile. Fix it, or mark the block no-check if it is only a fragment.`);
      const failed = result.tests.findIndex((r) => r.status !== "passed");
      if (failed >= 0) throw new PracticeError("invalid", `${where} fails test "${tests[failed]!.id}" (${result.tests[failed]!.status.replace(/_/g, " ")}). Fix it, or mark the block no-check if it is only a fragment.`);
    }
  }

  async publish(
    orgId: OrgId,
    input: { bankQuestionId: string; title?: string; slug?: string; difficulty?: Difficulty; tags?: readonly string[]; editorial?: string; hint?: string; published?: boolean },
  ): Promise<PracticeProblem> {
    const entry = (await this.#bank.named({ orgId, actor: "staff" }, [input.bankQuestionId]))[0];
    if (entry === undefined) throw new PracticeError("not_found", "No such question in the bank");
    const unfit = PracticeService.practicable(entry.question);
    if (unfit !== null) throw new PracticeError("not_practicable", unfit);
    if (input.editorial !== undefined) await this.#checkEditorial(orgId, entry.question, input.editorial);
    const title = (input.title ?? entry.question.stem.split("\n")[0]!.replace(/[`*_#]/g, "").slice(0, 80)).trim() || "Problem";
    // Addresses and places alone: every problem's, none of their questions.
    const existing = await this.#store.problemKeys(practiceStaff(orgId));
    let slug = input.slug ?? slugOf(title);
    if (input.slug === undefined) for (let n = 2; existing.some((p) => p.slug === slug); n++) slug = `${slugOf(title).slice(0, 74)}-${n}`;
    if (!SLUG.test(slug)) throw new PracticeError("invalid", "An address is lowercase letters, digits and dashes");
    const draft: ProblemDraft = {
      slug,
      title,
      question: entry.question,
      difficulty: input.difficulty ?? entry.difficulty,
      tags: input.tags ?? entry.tags,
      editorial: input.editorial ?? "",
      hint: input.hint?.trim() ?? "",
      fromBank: entry.id,
      position: existing.length,
      published: input.published ?? true,
    };
    try {
      return await this.#store.addProblem(orgId, draft);
    } catch (error) {
      if ((error as Error).name === "SlugTaken") throw new PracticeError("slug_taken", "Another problem uses that address");
      throw error;
    }
  }

  async updateProblem(
    orgId: OrgId,
    id: string,
    patch: { title?: string; slug?: string; difficulty?: Difficulty; tags?: readonly string[]; editorial?: string; hint?: string; published?: boolean; position?: number },
  ): Promise<PracticeProblem> {
    const [current] = await this.#store.problemsByIds(practiceStaff(orgId), [id]);
    if (current === undefined) throw new PracticeError("not_found", "No such problem");
    const next: ProblemDraft = {
      slug: patch.slug ?? current.slug,
      title: patch.title?.trim() || current.title,
      question: current.question,
      difficulty: patch.difficulty ?? current.difficulty,
      tags: patch.tags ?? current.tags,
      editorial: patch.editorial ?? current.editorial,
      hint: patch.hint?.trim() ?? current.hint,
      fromBank: current.fromBank,
      position: patch.position ?? current.position,
      published: patch.published ?? current.published,
    };
    if (next.published && current.reserved === true) refuseReserved([current]);
    if (!SLUG.test(next.slug)) throw new PracticeError("invalid", "An address is lowercase letters, digits and dashes");
    if (patch.editorial !== undefined && patch.editorial !== current.editorial) await this.#checkEditorial(orgId, current.question, patch.editorial);
    let saved: PracticeProblem | null;
    try {
      saved = await this.#store.updateProblem(orgId, id, next);
    } catch (error) {
      if ((error as Error).name === "SlugTaken") throw new PracticeError("slug_taken", "Another problem uses that address");
      throw error;
    }
    if (saved === null) throw new PracticeError("not_found", "No such problem");
    // Unpublished: its statement's pictures are open no more (0082's content_media_open), so the CDN's copies go too.
    if (current.published && !saved.published) await this.#picturesTakenDown(orgId, id);
    return saved;
  }

  /** A problem's pictures that may no longer be open: their CDN copies emptied (content-view.ts `LearnMedia.takenDown`). */
  async #picturesTakenDown(orgId: OrgId, problemId: string): Promise<void> {
    if (this.media === null) return;
    const uses = await this.media.store.usesFor(orgId, { kind: "problem", id: problemId });
    await this.media.takenDown(uses.map((use) => use.sha256));
  }

  async staffContests(orgId: OrgId) {
    const now = this.#now();
    return (await this.#store.contests(practiceStaff(orgId))).map((c) => ({ ...c, state: stateOf(c, now) }));
  }

  async saveContest(
    orgId: OrgId,
    id: string | null,
    input: { title: string; slug?: string; description: string; startsAt: string; endsAt: string; problemIds: readonly string[] },
  ): Promise<Contest> {
    if (input.problemIds.length < 1 || input.problemIds.length > 26) throw new PracticeError("invalid", "A contest has 1 to 26 problems");
    const chosen = await this.#store.problemBriefsByIds(practiceStaff(orgId), input.problemIds);
    const known = new Set(chosen.map((p) => p.id));
    if (input.problemIds.some((pid) => !known.has(pid))) throw new PracticeError("invalid", "Every problem must be one of the site's");
    refuseReserved(chosen);
    if (!(Date.parse(input.endsAt) > Date.parse(input.startsAt))) throw new PracticeError("invalid", "A contest ends after it starts");
    const slug = input.slug ?? slugOf(input.title);
    if (!SLUG.test(slug)) throw new PracticeError("invalid", "An address is lowercase letters, digits and dashes");
    try {
      const saved = await this.#store.saveContest(orgId, id, {
        slug,
        title: input.title.trim(),
        description: input.description,
        startsAt: new Date(input.startsAt).toISOString(),
        endsAt: new Date(input.endsAt).toISOString(),
        problemIds: input.problemIds,
      });
      if (saved === null) throw new PracticeError("not_found", "No such contest");
      this.#contestTimes.delete(orgId);
      return saved;
    } catch (error) {
      if ((error as Error).name === "SlugTaken") throw new PracticeError("slug_taken", "Another contest uses that address");
      throw error;
    }
  }

  async learners(orgId: OrgId) {
    return (await this.#store.learners(orgId)).map(({ id, name, email, createdAt, solved, submissions, lastActiveAt }) => ({
      id,
      name,
      email,
      joinedAt: createdAt,
      solved,
      submissions,
      lastActiveAt,
    }));
  }
}
