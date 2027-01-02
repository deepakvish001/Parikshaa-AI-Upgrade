import type {
  CandidateQuestion,
  CatalogCodeLang,
  CatalogIndex,
  ChapterView,
  CourseDetail,
  HubView,
  LiveAnnouncement,
  ProblemApproach,
  ProblemFollowUp,
  ProblemLevel,
  ProblemQA,
  SearchResults,
  SearchType,
  SheetView,
  NoticeKind,
  ProblemFamily,
  ProblemPart,
} from "@parikshaa/core/browser";
import { ApiError, stoppedByHost, type RunOutcome, type SubmitOutcome } from "../api.ts";
import type { ContestCard } from "../contest/client.ts";
import { dropEarly, takeEarly } from "../learn/early.ts";
import { keepQueued, ownerOf, queuedAnswers, queuedOffline } from "./offline-queue.ts";

/**
 * The error of a refused call. One the host stopped to check the browser first has a code and words of its own: asked
 * again, it is refused again.
 */
function refused(response: Response, body: Readonly<Record<string, unknown>> = {}): ApiError {
  if (stoppedByHost(response)) {
    return new ApiError(403, "security_check", { message: "A quick security check is needed. Reload the page to go on." });
  }
  return new ApiError(response.status, typeof body["error"] === "string" ? body["error"] : "request_failed", body);
}

/**
 * A practice site's API (ROADMAP §15), as a learner uses it: `/practice/<site>`
 * on the server, under `/api` as the candidate app's calls are.
 */

export type Difficulty = "easy" | "medium" | "hard";
export type Standing = "solved" | "attempted" | null;

export interface Site {
  readonly slug: string;
  readonly title: string;
  readonly welcome: string;
}

export interface Learner {
  readonly id: string;
  readonly name: string;
  readonly email: string;
  /** Proved by the emailed link, or by signing in with Google. */
  readonly emailVerified: boolean;
  /** From `me()`: they said they are 18 or older; not said by an older server. */
  readonly adult?: boolean;
  /** From `me()`: reports answered and discussions replied in, not read yet. Null: it could not be counted; none from an older server. */
  readonly news?: { readonly reports: number; readonly posts: number } | null;
}

export interface SignInOptions {
  readonly google: boolean;
  readonly requireVerified: boolean;
  /** Only for people who say they are 18 or older; not said by an older server. */
  readonly adultsOnly?: boolean;
  /** A forgotten password can be reset by email; not said by a server from before it could. */
  readonly passwordReset?: boolean;
  /** The site's help address, for when it cannot. */
  readonly helpEmail?: string | null;
}

export interface Session {
  readonly token: string;
  readonly expiresAt: string;
  readonly learner: Learner;
}

/** A module of the main course, as a heading of its problems in order. */
export interface CoursePart {
  /** Its place in the course, from 0. */
  readonly index: number;
  readonly title: string;
  /** Its stage's name; null for a module outside the course's stages. */
  readonly stage: string | null;
  readonly lang: TextLanguage;
  /** On ML and Web Problems: its stage's short name (`M4`). */
  readonly id?: string;
  /** On ML and Web Problems: the track its stage is. */
  readonly track?: string;
}

/** Which problems are read, and in which language. */
type ProblemSetOptions = ReadingOptions & { readonly family?: ProblemFamily | undefined; readonly part?: ProblemPart | undefined };

/** A page's problems with the headings of their order, those that hold no problem yet too. */
export interface ProblemSet {
  readonly problems: readonly ProblemSummary[];
  readonly parts: readonly CoursePart[];
  /** What the whole list comes to, when this is its start alone (`part: "start"`). */
  readonly start?: ListStart;
}

/** The totals that come with the start of DSA Problems' list, for the page to draw before the rest is here. */
export interface ListStart {
  readonly total: number;
  /** How many of them the course numbers. */
  readonly numbered: number;
  readonly topics: readonly { readonly name: string; readonly problems: number }[];
  readonly allTopics: number;
  readonly languages: readonly string[];
}

export interface ProblemSummary {
  readonly slug: string;
  readonly title: string;
  readonly difficulty: Difficulty;
  readonly tags: readonly string[];
  /** The ideas behind the tags: two pointers, sliding window… */
  readonly patterns: readonly string[];
  /** Companies that asked it lately, as far as this learner may see. */
  readonly companies: readonly { readonly slug: string; readonly name: string }[];
  /** How often those companies were reported asking it in 180 days (the "most asked" view). Absent from a server before TP1. */
  readonly asked?: number;
  readonly kind: CandidateQuestion["kind"];
  /** A code problem's languages (`sql` for an SQL one); empty for the rest. Absent from a server that predates them. */
  readonly languages?: readonly string[];
  readonly acceptance: number | null;
  readonly solvedBy: number;
  readonly status: Standing;
  /** Asked with a reading language only: the reading languages this problem has (its title is in the one asked for when it has it). */
  readonly textLanguages?: readonly TextLanguage[];
  /** Its number in the main course's order, from 1; absent for one outside it, and on a site without that course. */
  readonly no?: number;
  /** The module it stands in there. */
  readonly part?: CoursePart;
}

export interface Problem {
  readonly slug: string;
  readonly title: string;
  readonly difficulty: Difficulty;
  readonly tags: readonly string[];
  readonly question: CandidateQuestion;
  readonly editorial: string | null;
  readonly editorialLocked: boolean;
  /** A number question's right answer and the two ends of what is accepted, once the editorial is open. */
  readonly rightAnswer?: { readonly value: number; readonly from: number; readonly to: number };
  /**
   * Its `scene`, the interactive picture under the statement, always; the editorial's dry runs and other visuals only
   * while the editorial is open. Absent from a server that predates them.
   */
  readonly visuals?: readonly VisualSummary[];
  /** Its pictures: the statement's (and its MCQ figures), and the editorial's while that is open. Absent from a server that predates them. */
  readonly media?: readonly LearnMedia[];
  /** The page's search fields; null when it has none. Absent from a server that predates them. */
  readonly seo?: PageSeo | null;
  readonly acceptance: number | null;
  readonly solvedBy: number;
  readonly status: Standing;
  readonly contest: { readonly slug: string; readonly title: string; readonly endsAt: string } | null;
  /** The reading language this problem was served in. */
  readonly textLanguage?: TextLanguage;
  /** The reading languages this problem has. */
  readonly textLanguages?: readonly TextLanguage[];
  // TP1 (migration 0100; @parikshaa/core problem-extras.ts): absent from a server before TP1.
  /** The content's level, L0-L4; null when published without one. */
  readonly level?: ProblemLevel | null;
  /** Companies that asked it lately, as far as this learner may see (the list's rule). */
  readonly companies?: readonly { readonly slug: string; readonly name: string }[];
  /** Every hint rung, free; none during a contest. */
  readonly hints?: readonly string[];
  readonly hintCount?: number;
  /** Predict the output: four options, no answer (`predict()` checks one). */
  readonly predict?: { readonly input: string; readonly options: readonly [string, string, string, string] } | null;
  readonly doubts?: readonly ProblemQA[];
  readonly facts?: readonly string[];
  /** Answers once the editorial is open. */
  readonly followUps?: readonly ProblemFollowUp[];
  /** Once the editorial is open. */
  readonly approaches?: readonly ProblemApproach[];
  /** A solution video, once the editorial is open (played inside Learn only from learn-config `video.hosts`). */
  readonly video?: { readonly url: string } | null;
  readonly similar?: readonly { readonly slug: string; readonly title: string; readonly difficulty: Difficulty; readonly status: Standing }[];
  /** Likes through the site's floor (null below it); the learner's own. */
  readonly reactions?: ReactionView;
  /** Today's problem of the day. */
  readonly isPotd?: boolean;
  /** My run of a past contest that has this problem in it; null for none. Absent when the server could not read it, or predates it. */
  readonly run?: ProblemRun | null;
}

/** A like count through the site's floor (null below it), and the learner's own: 1 like, -1 dislike, 0 none. */
export interface ReactionView {
  readonly up: number | null;
  readonly mine: -1 | 0 | 1;
}

/** A predict-the-output answer checked. */
export interface PredictResult {
  readonly correct: boolean;
  readonly answer: number;
  readonly why: string;
}

/** Another learner's accepted solution (peer solutions, off unless the site turns them on). */
export interface PeerSolution {
  readonly id: string;
  readonly author: string;
  readonly language: string;
  readonly source: string;
  readonly createdAt: string;
  readonly up: number | null;
}

export interface PeerSolutionPage {
  readonly solutions: readonly PeerSolution[];
  /** `before` for the next page; null at the end. */
  readonly next: string | null;
}

/** Learn's public counts, each null below the site's floor (never made up). */
export interface PublicCounts {
  readonly learners: number | null;
  readonly plans: number | null;
  readonly problemsSolved: number | null;
  readonly problems: number | null;
  readonly lessons: number | null;
}

export interface PopularTopic {
  readonly tag: string;
  readonly label: string;
  readonly problems: number;
  readonly lessons: number | null;
  readonly minutes: number | null;
  readonly solvedLast30d: number | null;
  /** A Learn address: `practice?topic=<tag>`. */
  readonly path: string;
}

/** A reading language for a problem's or lesson's text: English, or Hindi in Latin letters (Hinglish). */
export type TextLanguage = "en" | "hi-Latn";

/** A problem's or lesson's page's search fields, in English. */
export interface PageSeo {
  readonly title: string;
  readonly description: string;
  readonly keywords: readonly string[];
}

/** My run of a past contest that a problem is part of, while its clock runs (`run` of a problem). */
export interface ProblemRun {
  readonly id: string;
  readonly kind: "proctored" | "practice";
  readonly slug: string;
  readonly title: string;
  readonly letter: string;
  readonly endsAt: string;
  /** The server's clock when it answered. */
  readonly now: string;
  /** How far that clock was ahead of this device's as the answer came, in milliseconds: kept with it (`runClock`), so a page drawn later counts right. */
  readonly ahead?: number;
}

/** Answers the service worker gave from the device's own copy, the network being out of reach (public/sw.js). */
const keptCopies = new WeakSet<object>();
/** How far the server's clock was ahead when it last answered with a run. */
let lastAhead = 0;
/**
 * A copy the device kept has an old `now`, and counting by it would give back the time since: a laptop opened again
 * before its network is. Such a copy counts by what the last answer from the server said, else by the device's clock.
 */
const runClock = (problem: Problem): Problem => {
  if (problem.run == null) return problem;
  if (navigator.onLine !== false && !keptCopies.has(problem)) lastAhead = Date.parse(problem.run.now) - Date.now();
  return { ...problem, run: { ...problem.run, ahead: lastAhead } };
};

/**
 * What a visual was made as: `table` is a one-frame doc made from a table's data, drawn as a grid; `scene` the
 * interactive picture under a problem's statement (key `scene`), which no marker names.
 */
export type VisualKind = "dry-run" | "array" | "grid" | "tree" | "graph" | "table" | "scene";

/**
 * A dry run or other visual as its page lists it (`[[visual:<key>]]` in the Markdown), without its doc: fetch that
 * with `problemVisual` or `lessonVisual`, keyed by `hash` (a new hash is a new doc).
 */
export interface VisualSummary {
  readonly key: string;
  readonly kind: VisualKind;
  /** trace: from the reference solution's run. authored: written by hand. */
  readonly source: "trace" | "authored";
  /** Shown in its place until the doc comes, and wherever it cannot be drawn. */
  readonly alt: { readonly en?: string; readonly "hi-Latn"?: string };
  /** The stage's size, in its own units: the room to keep for it. */
  readonly size: { readonly w: number; readonly h: number };
  readonly frames: number;
  readonly hash: string;
  /** Staff took it down: show the alt text only (its doc is not served). */
  readonly takenDown: boolean;
}

/**
 * A picture as a problem, a lesson or a lesson's quiz question lists it (`[[img:<key>]]` in the Markdown, or an MCQ's
 * figure under its stem as `stem-<i+1>`; the API's `MediaView`, content-view.ts, plan P23): only those whose lock is
 * open, never one staff hid. `url` is the large copy (at most 1600 px a side), open or signed for this reader (a signed
 * one lasts 6 to 12 hours: read the page again for a new one); `small` the 800 px copy for `srcset`, null when the
 * picture is no larger. Alt and caption are in the language served.
 */
export interface LearnMedia {
  readonly key: string;
  readonly url: string;
  readonly width: number;
  readonly height: number;
  readonly small: { readonly url: string; readonly width: number; readonly height: number } | null;
  readonly alt: string;
  readonly caption: string | null;
}

/**
 * A visual's doc: `parikshaa.visual/frames@1`, for the player (whose guard checks it); a `scene`'s is
 * `parikshaa.visual/scene@1` (`guardScene` of `@parikshaa/core/scene` reads it as a `SceneDoc`).
 */
export interface VisualDoc {
  readonly key: string;
  readonly kind: VisualKind;
  readonly source: "trace" | "authored";
  readonly hash: string;
  readonly doc: unknown;
}

/** How to read a problem or lesson: `textLang` asks for that reading language; unset, the server picks. */
export interface ReadingOptions {
  readonly textLang?: TextLanguage;
  /**
   * The problem's or lesson's Markdown with its `[[visual:<id>]]` and `[[img:<key>]]` markers kept, for a page that
   * draws them (`embeds=1`, plan P20a/P25a; Learn v2's only). Unset, each marker comes as its alt text.
   */
  readonly embeds?: boolean;
}

/** A catalog read with sheets: the reading language, and the code language a sheet shows (`?lang=`). */
export interface SheetReading extends ReadingOptions {
  readonly lang?: CatalogCodeLang | undefined;
}

export interface Verdict {
  readonly status: string;
  readonly passed: number;
  readonly total: number;
  readonly compileOutput: string | null;
  readonly timeMs: number | null;
  readonly memoryKb: number | null;
  readonly cases: Extract<SubmitOutcome, { compiled: true }>["cases"];
  /**
   * Why the judge stopped before the last test: `failures` at the first failing test (the cases are the tests that
   * ran), `wall` once the submission's time budget ran out, every test before passed (the last case, a time limit,
   * did not run). Null when every test ran; absent from a server before it.
   */
  readonly stopped?: "failures" | "wall" | null;
  readonly submissionId: string;
  readonly firstSolve: boolean;
  /** Coins paid for this submission, where the site keeps them. */
  readonly reward?: Reward;
}

export interface WebDraft {
  /** `encodeWebFiles`'s text (`@parikshaa/core/web`). */
  readonly source: string | null;
  readonly updatedAt: string | null;
}

export interface Submission {
  readonly id: string;
  readonly language: string | null;
  readonly answer: string;
  readonly status: string;
  readonly passed: number;
  readonly total: number;
  readonly timeMs: number | null;
  readonly memoryKb: number | null;
  readonly createdAt: string;
  readonly inContest: boolean;
}

/** Beside a learner's name: their contest title, and their public profile's username. */
export interface Person {
  readonly title?: string | null;
  readonly username?: string | null;
}

export interface Comment extends Person {
  readonly id: string;
  readonly authorName: string;
  readonly fromStaff: boolean;
  readonly body: string;
  readonly createdAt: string;
}

interface Counts {
  readonly easy: number;
  readonly medium: number;
  readonly hard: number;
  readonly total: number;
}

/** Problems by subject: code but SQL, SQL, the rest (multiple choice, short and numeric answers), and those of ML, Web, FDE, LLD and HLD Problems. */
export type ProgressSubject = "dsa" | "sql" | "mcq" | "ml" | "web" | "fde" | "lld" | "hld";

export interface Progress {
  readonly solved: Counts;
  readonly available: Counts;
  /** The same split by subject (the dashboard's donut shows DSA alone). Absent from a server before TP1. */
  readonly bySubject?: { readonly [S in ProgressSubject as S extends "ml" | "web" | "fde" | "lld" | "hld" ? never : S]: { readonly solved: Counts; readonly available: Counts } } & { readonly [S in "ml" | "web" | "fde" | "lld" | "hld"]?: { readonly solved: Counts; readonly available: Counts } };
  readonly streak: number;
  readonly longestStreak: number;
  readonly activeDays: number;
  /** `labs`: activities of labs made right that day; an API from before them says nothing. */
  readonly days: readonly { readonly day: string; readonly accepted: number; readonly submitted: number; readonly labs?: number }[];
  /** `difficulty` and `topic` are absent from a server before 27 Dec 2026. */
  readonly recent: readonly { readonly slug: string; readonly title: string; readonly at: string; readonly difficulty?: Difficulty; readonly topic?: string | null }[];
  readonly rank: number | null;
}

export type ContestState = "upcoming" | "running" | "ended";

export interface ContestSummary {
  readonly slug: string;
  readonly title: string;
  readonly startsAt: string;
  readonly endsAt: string;
  readonly problems: number;
  readonly state: ContestState;
}

/** A proctored contest as the site's list gives it (contest/client.ts ContestCard), the fields Learn reads. */
export type ProctoredContestCard = Pick<ContestCard, "slug" | "title" | "state" | "startsAt" | "endsAt" | "mine">;

export interface Contest {
  readonly slug: string;
  readonly title: string;
  readonly description: string;
  readonly startsAt: string;
  readonly endsAt: string;
  readonly state: ContestState;
  readonly problems: readonly { readonly label: string; readonly slug: string; readonly title: string; readonly difficulty: Difficulty; readonly status: Standing }[];
  readonly scoreboard: readonly (Person & {
    readonly rank: number;
    readonly name: string;
    readonly solved: number;
    readonly penalty: number;
    readonly problems: readonly { readonly minutes: number | null; readonly wrong: number }[];
    readonly you: boolean;
  })[];
}

/** A learner's session on one site, kept on this device: practice is done on one's own machine, over weeks. */
const tokenKey = (site: string) => `parikshaa.practice.${site}.session`;

export function loadToken(site: string): string | null {
  try {
    return localStorage.getItem(tokenKey(site));
  } catch {
    return null;
  }
}

const refKey = (site: string) => `parikshaa.ref.${site}`;

/** A coupon a `?ref=` link brought: kept on this device for checkout, until it is used or replaced. */
export function loadRef(site: string): string | null {
  try {
    return localStorage.getItem(refKey(site));
  } catch {
    return null;
  }
}

export function saveRef(site: string, code: string | null): void {
  try {
    if (code === null) localStorage.removeItem(refKey(site));
    else localStorage.setItem(refKey(site), code);
  } catch {
    // A private window: the code is typed in by hand instead.
  }
}

export function saveToken(site: string, token: string | null): void {
  try {
    if (token === null) localStorage.removeItem(tokenKey(site));
    else localStorage.setItem(tokenKey(site), token);
  } catch {
    // A private window: the session lasts this page.
  }
}

/** Loading the page again; apart, so that a test can watch it. */
export const reload = { now: (): void => window.location.reload() };
/** The learner of this page signed out, or someone else in, in another tab: the page begins again, with nothing of theirs on it. */
export function watchSession(site: string, token: string | null): () => void {
  const on = (event: StorageEvent) => {
    if (token !== null && event.key === tokenKey(site) && event.newValue !== token) reload.now();
  };
  window.addEventListener("storage", on);
  return () => window.removeEventListener("storage", on);
}

const linkKey = (site: string) => `parikshaa.practice.${site}.confirm`;
/** As long as this page is open, where the tab can keep nothing. */
let linkHere: string | null = null;
/** An email confirmation link's token (`?verify=`), until its own account is signed in to here: on this tab alone, never longer. */
export function keepLink(site: string, token: string | null): void {
  linkHere = token;
  try {
    if (token === null) sessionStorage.removeItem(linkKey(site));
    else sessionStorage.setItem(linkKey(site), token);
  } catch {
    // Kept above.
  }
}
function keptLink(site: string): string | null {
  try {
    return sessionStorage.getItem(linkKey(site)) ?? linkHere;
  } catch {
    return linkHere;
  }
}

/** What following the link came to: confirmed; signed in to nobody's account, or another one, so it waits; no link at all; or not answered now. */
export type LinkOutcome = "confirmed" | "sign_in" | "other" | "bad" | "later";
/** Follows the link this tab keeps, as the learner signed in now. Null: it keeps none. */
export async function followLink(site: string, client: PracticeClient): Promise<LinkOutcome | null> {
  const link = keptLink(site);
  if (link === null) return null;
  let said: LinkOutcome = "confirmed";
  await client.verify(link).catch((error: unknown) => {
    const { code, status } = error instanceof ApiError ? error : { code: "", status: 0 };
    said = code === "sign_in_to_confirm" ? "sign_in" : code === "other_account" ? "other" : status === 422 || status === 400 ? "bad" : "later";
  });
  if (said === "confirmed" || said === "bad") keepLink(site, null);
  return said;
}

const leftKey = (site: string) => `parikshaa.practice.${site}.left`;
/** How long a sign-in with Google may take: the server's own limit for it is shorter. */
const AWAY_MS = 15 * 60_000;

/** Going to Google to sign in: kept, so the session that comes back is known for one this browser asked for. */
export function leaveForGoogle(site: string): void {
  try {
    localStorage.setItem(leftKey(site), String(Date.now()));
  } catch {
    // A private window: see cameFromGoogle.
  }
}

/**
 * Whether the session in the address (`#session=`) answers a sign-in this browser began, once. Anyone can write such a
 * link with a session of their own in it: taken as it comes, it would sign whoever opens it in to the writer's account,
 * and what they then solve, write and pay for would be the writer's.
 */
export function cameFromGoogle(site: string): boolean {
  try {
    const left = Number(localStorage.getItem(leftKey(site)) ?? Number.NaN);
    localStorage.removeItem(leftKey(site));
    return Date.now() - left < AWAY_MS;
  } catch {
    // No storage at all: nothing could be kept, and the session lasts this page alone.
    return true;
  }
}

/** A class as its student sees it (plan row 96). */
export interface MyClass {
  readonly id: string;
  readonly name: string;
  readonly course: { readonly slug: string; readonly title: string } | null;
  readonly tests: readonly { readonly title: string }[];
  readonly contests: readonly { readonly slug: string; readonly title: string; readonly startsAt: string; readonly endsAt: string }[];
  readonly attendance: {
    readonly present: number;
    readonly of: number;
    readonly sessions: readonly { readonly heldOn: string; readonly topic: string; readonly present: boolean | null }[];
  };
  readonly lab: { readonly practicals: number; readonly done: number; readonly signed: number };
}

export interface LabRecord {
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

export class PracticeClient {
  readonly #base: string;
  readonly #token: string | null;

  constructor(
    readonly slug: string,
    token: string | null,
    baseUrl = "/api",
  ) {
    this.#base = `${baseUrl.replace(/\/$/, "")}/practice/${encodeURIComponent(slug)}`;
    this.#token = token;
  }

  get signedIn(): boolean {
    return this.#token !== null;
  }

  async #request<T>(path: string, init: RequestInit = {}): Promise<T> {
    const url = `${this.#base}${path}`;
    // Learn asks for a page's first reads before its code is here (learn/early.ts): this is that answer, if it is one.
    // A write drops the others: they were given before it.
    if (init.method !== undefined) dropEarly();
    const early = init.method === undefined && init.signal === undefined ? takeEarly(url, this.#token) : undefined;
    const headers = {
      ...(this.#token === null ? {} : { authorization: `Bearer ${this.#token}` }),
      ...(init.body === undefined ? {} : { "content-type": "application/json" }),
    };
    const response = await (early ?? fetch(url, { ...init, headers }));
    const body = (await response.json().catch(() => ({}))) as Record<string, unknown>;
    if (!response.ok) throw refused(response, body);
    if (response.headers.get("x-parikshaa-kept") !== null) keptCopies.add(body);
    return body as T;
  }

  /** Any route of this site, for the lazy modules with calls of their own (web `learn/api-*.ts`), as `#request` makes it. */
  request<T>(path: string, init: RequestInit = {}): Promise<T> {
    return this.#request<T>(path, init);
  }

  #post<T>(path: string, body?: object): Promise<T> {
    return this.#request<T>(path, { method: "POST", ...(body === undefined ? {} : { body: JSON.stringify(body) }) });
  }

  site(): Promise<Site> {
    return this.#request("");
  }

  /** Learn's settings (migration 0097): screens on, off or Soon, streak and coin rules. Open; as stored, unchecked (normalizeLearnConfig reads it). */
  learnConfig(): Promise<unknown> {
    return this.#request("/learn-config");
  }

  /** Learn's announcement to show now (migration 0098), for this learner; null when none. Open. */
  async announcement(): Promise<LiveAnnouncement | null> {
    return (await this.#request<{ announcement: LiveAnnouncement | null }>("/announcement")).announcement;
  }

  /** This learner closes it, on every device (signed in only; signed out, Learn keeps it on the device). */
  async dismissAnnouncement(id: string): Promise<void> {
    await this.#post(`/announcements/${encodeURIComponent(id)}/dismiss`);
  }

  signInOptions(): Promise<SignInOptions> {
    return this.#request("/sign-in-options");
  }

  /** An address of the site's API, for what the browser itself reads (a lab's table). */
  address(path: string): string {
    return `${this.#base}${path}`;
  }

  /** Where the browser goes to sign in with Google: a navigation, not a fetch. */
  get googleUrl(): string {
    return `${this.#base}/auth/google`;
  }

  async verify(token: string): Promise<void> {
    await this.#post("/verify", { token });
  }

  async resendVerification(): Promise<void> {
    await this.#post("/verify/resend");
  }

  /** `adult`: "I am 18 or older" was ticked, where the site asks it. */
  signUp(name: string, email: string, password: string, adult = false): Promise<Session> {
    return this.#post("/signup", { name, email, password, ...(adult ? { adult } : {}) });
  }

  /** "I am 18 or older", from an account that was not asked as it was made. */
  async sayAdult(): Promise<void> {
    await this.#post("/me/adult", { adult: true });
  }

  signIn(email: string, password: string): Promise<Session> {
    return this.#post("/signin", { email, password });
  }

  async signOut(): Promise<void> {
    await this.#post("/signout");
  }

  /** The signed-in learner; null when the session has ended. */
  async me(): Promise<Learner | null> {
    if (this.#token === null) return null;
    try {
      return await this.#request<Learner>("/me");
    } catch (error) {
      if (error instanceof ApiError && error.status === 401) return null;
      throw error;
    }
  }

  /** Whether they have a Jobs account of the same address too, and what deleting this one does to it. */
  jobsAccount(): Promise<{ readonly jobs: boolean; readonly ifDeleted: { readonly en: string; readonly hi: string } | null }> {
    return this.#request("/me/jobs");
  }

  async deleteAccount(): Promise<void> {
    await this.#request("/me", { method: "DELETE" });
  }

  async problems(options: ProblemSetOptions = {}): Promise<readonly ProblemSummary[]> {
    return (await this.problemSet(options)).problems;
  }

  /** `family`: one page's problems alone (DSA, ML or Web Problems); without, every problem of the site. `part`: a piece of those (core `PROBLEM_PARTS`); an API from before the pieces answers with the whole. */
  async problemSet(options: ProblemSetOptions = {}): Promise<ProblemSet> {
    const { problems, course, start } = await this.#request<{
      problems: (Omit<ProblemSummary, "part"> & { module?: number })[];
      course?: { modules: Omit<CoursePart, "index">[] };
      start?: ListStart;
    }>(`/problems${query({ family: options.family, part: options.part, textLang: options.textLang })}`);
    const totals = start === undefined ? {} : { start };
    if (course === undefined) return { problems, parts: [], ...totals };
    // Each heading comes once, beside the list; a problem names it by its place.
    const parts = course.modules.map((m, index): CoursePart => ({ ...m, index }));
    return {
      ...totals,
      parts,
      problems: problems.map(({ module, ...p }) => {
        const part = module === undefined ? undefined : parts[module];
        return part === undefined ? p : { ...p, part };
      }),
    };
  }

  problem(slug: string, contest?: string, options: ReadingOptions = {}): Promise<Problem> {
    return this.#request<Problem>(`/problems/${encodeURIComponent(slug)}${query({ contest, textLang: options.textLang, embeds: embedsQuery(options) })}`).then(runClock);
  }

  /** How many are before one sent now to the judge this problem runs on. */
  webQueue(slug: string): Promise<{ readonly ahead: number }> {
    return this.#request(`/problems/${encodeURIComponent(slug)}/queue`);
  }

  run(slug: string, language: string, source: string, input?: string, contest?: string): Promise<RunOutcome> {
    return this.#post(`/problems/${encodeURIComponent(slug)}/run`, {
      language,
      source,
      ...(input === undefined ? {} : { input }),
      ...(contest === undefined ? {} : { contest }),
    });
  }

  /**
   * One of a problem's editorial's dry runs: its doc. Refused (403 `editorial_locked`) while the editorial is shut, as
   * a problem lists none then. The browser keeps it for 5 minutes under its hash (ETag).
   */
  problemVisual(slug: string, key: string, contest?: string): Promise<VisualDoc> {
    return this.#request(`/problems/${encodeURIComponent(slug)}/visuals/${encodeURIComponent(key)}${query({ contest })}`);
  }

  async submit(slug: string, answer: string, language?: string, contest?: string): Promise<Verdict> {
    try {
      return await this.#post(`/problems/${encodeURIComponent(slug)}/submit`, {
        answer,
        ...(language === undefined ? {} : { language }),
        ...(contest === undefined ? {} : { contest }),
      });
    } catch (error) {
      // No network at all (fetch itself failed): outside a contest, keep it for later.
      if (!(error instanceof TypeError) || contest !== undefined || this.#token === null) throw error;
      keepQueued(this.slug, [...queuedAnswers(this.slug), { slug, answer, ...(language === undefined ? {} : { language }), owner: ownerOf(this.#token), at: Date.now() }]);
      throw queuedOffline();
    }
  }

  /** A web problem's files as last saved to my account (Code Studio), from any device; nulls when never. */
  webDraft(slug: string): Promise<WebDraft> {
    return this.#request(`/problems/${encodeURIComponent(slug)}/draft`);
  }

  /** Save them. `leaving`: the page is going away, and the browser finishes the call without it (64 KB at most, so a larger one is an ordinary call). */
  saveWebDraft(slug: string, source: string, leaving = false): Promise<{ readonly updatedAt: string }> {
    const body = JSON.stringify({ source });
    return this.#request(`/problems/${encodeURIComponent(slug)}/draft`, { method: "PUT", body, ...(leaving && body.length < 60_000 ? { keepalive: true } : {}) });
  }

  /** Submit what was kept while offline, this session's only; how many went. */
  async submitQueued(): Promise<number> {
    if (this.#token === null) return 0;
    const owner = ownerOf(this.#token);
    let left = queuedAnswers(this.slug);
    let sent = 0;
    for (const q of left.filter((x) => x.owner === owner)) {
      try {
        await this.#post(`/problems/${encodeURIComponent(q.slug)}/submit`, { answer: q.answer, ...(q.language === undefined ? {} : { language: q.language }) });
        sent++;
      } catch (error) {
        // Still offline: try again later. Any answer from the server settles it.
        if (error instanceof TypeError) break;
      }
      left = left.filter((x) => x !== q);
      keepQueued(this.slug, left);
    }
    return sent;
  }

  async submissions(slug: string, contest?: string): Promise<readonly Submission[]> {
    return (await this.#request<{ submissions: Submission[] }>(`/problems/${encodeURIComponent(slug)}/submissions${contestQuery(contest)}`)).submissions;
  }

  async comments(slug: string): Promise<readonly Comment[]> {
    return (await this.#request<{ comments: Comment[] }>(`/problems/${encodeURIComponent(slug)}/comments`)).comments;
  }

  comment(slug: string, body: string): Promise<Comment> {
    return this.#post(`/problems/${encodeURIComponent(slug)}/comments`, { body });
  }

  progress(): Promise<Progress> {
    return this.#request("/progress");
  }

  async contests(): Promise<readonly ContestSummary[]> {
    return (await this.#request<{ contests: ContestSummary[] }>("/contests")).contests;
  }

  contest(slug: string): Promise<Contest> {
    return this.#request(`/contests/${encodeURIComponent(slug)}`);
  }

  /**
   * The site's proctored contests (docs/learn/CONTEST.md §3.1, the contest app's list), each with this learner's
   * registration when signed in: Learn's Aaj shows the next one they registered for (§8.4 #4).
   */
  async proctoredContests(): Promise<readonly ProctoredContestCard[]> {
    return (await this.#request<{ contests: ProctoredContestCard[] }>("/proctored-contests")).contests;
  }

  // --- prep (ROADMAP §16) ------------------------------------------------------------------

  home(options: ReadingOptions = {}): Promise<Home> {
    return this.#request(`/home${query({ textLang: options.textLang })}`);
  }

  async tracks(options: ReadingOptions = {}): Promise<readonly TrackSummary[]> {
    return (await this.#request<{ tracks: TrackSummary[] }>(`/tracks${query({ textLang: options.textLang })}`)).tracks;
  }

  track(slug: string, options: ReadingOptions = {}): Promise<TrackView> {
    return this.#request(`/tracks/${encodeURIComponent(slug)}${query({ textLang: options.textLang })}`);
  }

  lesson(slug: string, options: ReadingOptions = {}): Promise<Lesson> {
    return this.#request(`/lessons/${encodeURIComponent(slug)}${query({ textLang: options.textLang, embeds: embedsQuery(options) })}`);
  }

  lessonDone(slug: string): Promise<Reward> {
    return this.#post(`/lessons/${encodeURIComponent(slug)}/done`);
  }

  /** One of a lesson's dry runs or other visuals: its doc (402 `plus_required` while the lesson needs Plus). */
  lessonVisual(slug: string, key: string): Promise<VisualDoc> {
    return this.#request(`/lessons/${encodeURIComponent(slug)}/visuals/${encodeURIComponent(key)}`);
  }

  /**
   * Run a lesson's code as the learner has it, on their own input (signed in): in a language the lesson's code is in,
   * 2 s and 256 MB, at a problem's Run's rate. Nothing is recorded.
   */
  runLesson(slug: string, language: string, source: string, input?: string): Promise<RunOutcome> {
    return this.#post(`/lessons/${encodeURIComponent(slug)}/run`, { language, source, ...(input === undefined ? {} : { input }) });
  }

  /**
   * Hand in a lesson's quiz; `questions`, when given, are the ones asked (a Learn course in one language asks only its
   * own), and only they are checked. With `textLang`, the right answers and explanations come back in that reading
   * language where they have it.
   */
  lessonQuiz(slug: string, answers: Readonly<Record<string, string>>, questions?: readonly string[], options: ReadingOptions = {}): Promise<QuizResult> {
    return this.#post(`/lessons/${encodeURIComponent(slug)}/quiz`, {
      answers,
      ...(questions === undefined ? {} : { questions }),
      ...(options.textLang === undefined ? {} : { textLang: options.textLang }),
    });
  }

  shareCode(slug: string, language: string, source: string): Promise<{ readonly id: string; readonly path: string }> {
    return this.#post(`/problems/${encodeURIComponent(slug)}/share`, { language, source });
  }

  async myShares(): Promise<readonly MyShare[]> {
    return (await this.#request<{ shares: MyShare[] }>("/shares")).shares;
  }

  async deleteShare(id: string): Promise<void> {
    await this.#request(`/shares/${encodeURIComponent(id)}`, { method: "DELETE" });
  }

  // --- TP1 (migrations 0099, 0100) ---------------------------------------------------------------------------------

  /**
   * Learn's catalog: hubs, every course and sheet with its size and the learner's progress (list the `live` ones). Open.
   * `lang`: the code language sheets are counted in (the learner's course's), else each sheet's own or the default's.
   */
  catalog(options: SheetReading = {}): Promise<CatalogIndex> {
    return this.#request(`/catalog${query({ textLang: options.textLang, lang: options.lang })}`);
  }

  /** A hub: its roadmaps (tabs) and one roadmap's timeline (`roadmap`, else the first); `lang` as for `catalog`. Open. */
  hub(slug: string, roadmap?: string, options: SheetReading = {}): Promise<HubView> {
    const query = new URLSearchParams();
    if (roadmap !== undefined) query.set("roadmap", roadmap);
    if (options.textLang !== undefined) query.set("textLang", options.textLang);
    if (options.lang !== undefined) query.set("lang", options.lang);
    const q = query.toString();
    return this.#request(`/catalog/hubs/${encodeURIComponent(slug)}${q === "" ? "" : `?${q}`}`);
  }

  /** A course's card, About, FAQ and sections; its items come from `track()`. Open. */
  courseDetail(slug: string, options: ReadingOptions = {}): Promise<CourseDetail> {
    return this.#request(`/catalog/courses/${encodeURIComponent(slug)}${query({ textLang: options.textLang })}`);
  }

  /** A chapter whose lesson is not published yet: what it will teach, its problems and the chapters around it, in a course (`course`) or the whole curriculum. Open; 404 once the lesson is there. */
  chapter(slug: string, options: ReadingOptions & { readonly course?: string | undefined } = {}): Promise<ChapterView> {
    return this.#request(`/catalog/chapters/${encodeURIComponent(slug)}${query({ course: options.course, textLang: options.textLang })}`);
  }

  /**
   * A sheet: sections, sub-sections and items, by level, with the learner's next item. Open. In one code language
   * (`lang`, else the sheet's own, else the default course's; the answer's `codeLang` names it).
   */
  sheet(slug: string, options: SheetReading = {}): Promise<SheetView> {
    return this.#request(`/catalog/sheets/${encodeURIComponent(slug)}${query({ textLang: options.textLang, lang: options.lang })}`);
  }

  /** Learn's search, grouped by type; `types` none for all. `signal` gives the request up (the words changed). Open. */
  search(q: string, types: readonly SearchType[] = [], limit?: number, options: ReadingOptions & { readonly signal?: AbortSignal } = {}): Promise<SearchResults> {
    const query = new URLSearchParams({ q });
    if (types.length > 0) query.set("types", types.join(","));
    if (limit !== undefined) query.set("limit", String(limit));
    if (options.textLang !== undefined) query.set("textLang", options.textLang);
    return this.#request(`/search?${query.toString()}`, options.signal === undefined ? {} : { signal: options.signal });
  }

  /** Learn's public counts, each null below the site's floor. Open. */
  counts(): Promise<PublicCounts> {
    return this.#request("/counts");
  }

  /** The dashboard's popular topics. Open. */
  async topics(): Promise<readonly PopularTopic[]> {
    return (await this.#request<{ topics: PopularTopic[] }>("/topics")).topics;
  }

  /** Check a predict-the-output answer (0-3). */
  predict(slug: string, choice: number, contest?: string): Promise<PredictResult> {
    return this.#post(`/problems/${encodeURIComponent(slug)}/predict`, { choice, ...(contest === undefined ? {} : { contest }) });
  }

  /** Like (1), dislike (-1) or take it back (0); a problem's or a lesson's. */
  react(kind: "problem" | "lesson", slug: string, value: -1 | 0 | 1): Promise<ReactionView> {
    return this.#request(`/${kind === "problem" ? "problems" : "lessons"}/${encodeURIComponent(slug)}/reaction`, { method: "PUT", body: JSON.stringify({ value }) });
  }

  /** Other learners' accepted solutions, newest first; `before` from the last page's `next`. */
  solutions(slug: string, options: { readonly language?: string; readonly before?: string } = {}): Promise<PeerSolutionPage> {
    const query = new URLSearchParams();
    if (options.language !== undefined) query.set("language", options.language);
    if (options.before !== undefined) query.set("before", options.before);
    const q = query.toString();
    return this.#request(`/problems/${encodeURIComponent(slug)}/solutions${q === "" ? "" : `?${q}`}`);
  }

  /** List one of my accepted submissions for other learners. */
  shareSolution(slug: string, submissionId: string): Promise<PeerSolution> {
    return this.#post(`/problems/${encodeURIComponent(slug)}/solutions`, { submissionId });
  }

  async deleteSolution(slug: string, id: string): Promise<void> {
    await this.#request(`/problems/${encodeURIComponent(slug)}/solutions/${encodeURIComponent(id)}`, { method: "DELETE" });
  }

  // ---- TP1 L2a ----
  // ---- end L2a ----
  // ---- TP1 L2b ----
  // ---- end L2b ----
  // ---- TP1 L3 ----
  // ---- end L3 ----
  // ---- TP1 L4b ----
  // ---- end L4b ----
  // ---- TP1 L5a ----
  // ---- end L5a ----
  // ---- TP1 L5b ----
  // ---- end L5b ----

  sharedCode(id: string): Promise<SharedCode> {
    return this.#request(`/shares/${encodeURIComponent(id)}`);
  }

  async plan(options: ReadingOptions = {}): Promise<Plan | null> {
    return (await this.#request<{ plan: Plan | null }>(`/plan${query({ textLang: options.textLang })}`)).plan;
  }

  previewPlan(input: PlanInput): Promise<PlanPreview> {
    return this.#post("/plan/preview", input);
  }

  async startPlan(input: PlanInput): Promise<Plan> {
    return (await this.#post<{ plan: Plan }>("/plan", input)).plan;
  }

  async changePlan(change: PlanChange): Promise<Plan> {
    return (await this.#request<{ plan: Plan }>("/plan", { method: "PATCH", body: JSON.stringify(change) })).plan;
  }

  async stopPlan(): Promise<void> {
    await this.#request("/plan", { method: "DELETE" });
  }

  async addTask(title: string, estMinutes: number, day?: string): Promise<void> {
    await this.#post("/plan/tasks", { title, estMinutes, ...(day === undefined ? {} : { day }) });
  }

  async setTaskDone(id: string, done: boolean): Promise<void> {
    await this.#request(`/plan/tasks/${encodeURIComponent(id)}`, { method: "PUT", body: JSON.stringify({ done }) });
  }

  startFocus(taskId: string | null): Promise<{ readonly id: string; readonly startedAt: string }> {
    return this.#post("/focus", { taskId });
  }

  stopFocus(id: string): Promise<{ readonly seconds: number }> {
    return this.#post(`/focus/${encodeURIComponent(id)}/stop`);
  }

  async focusWeek(): Promise<readonly { readonly day: string; readonly minutes: number }[]> {
    return (await this.#request<{ days: { day: string; minutes: number }[] }>("/focus")).days;
  }

  revision(): Promise<Revision> {
    return this.#request("/revise");
  }

  grade(slug: string, grade: Grade): Promise<{ readonly dueOn: string; readonly intervalDays: number }> {
    return this.#post(`/revise/${encodeURIComponent(slug)}`, { grade });
  }

  async lists(): Promise<readonly ProblemList[]> {
    return (await this.#request<{ lists: ProblemList[] }>("/lists")).lists;
  }

  async saveTo(list: string, slug: string): Promise<void> {
    await this.#request(`/lists/${encodeURIComponent(list)}/${encodeURIComponent(slug)}`, { method: "PUT" });
  }

  async removeFrom(list: string, slug: string): Promise<void> {
    await this.#request(`/lists/${encodeURIComponent(list)}/${encodeURIComponent(slug)}`, { method: "DELETE" });
  }

  async notes(): Promise<readonly Note[]> {
    return (await this.#request<{ notes: Note[] }>("/notes")).notes;
  }

  note(kind: NoteKind, ref: string): Promise<Note> {
    return this.#request(`/notes/${kind}/${encodeURIComponent(ref)}`);
  }

  saveNote(kind: NoteKind, ref: string, body: string, title?: string): Promise<Note> {
    return this.#request(`/notes/${kind}/${encodeURIComponent(ref)}`, { method: "PUT", body: JSON.stringify({ body, ...(title === undefined ? {} : { title }) }) });
  }

  /** Today's problem and a calendar: the last 30 days, or one month's (YYYY-MM) up to today. */
  potd(month?: string): Promise<PotdView> {
    return this.#request(month === undefined ? "/potd" : `/potd?month=${encodeURIComponent(month)}`);
  }

  // --- Plus and the tutor ----------------------------------------------------------------------

  plus(): Promise<PlusOverview> {
    return this.#request("/plus");
  }

  checkout(productId: string, extra: Billing = {}): Promise<CheckoutOrder> {
    return this.#post("/plus/checkout", { productId, ...Object.fromEntries(Object.entries(extra).filter(([, v]) => v !== undefined && v !== "")) });
  }

  freezeToday(): Promise<{ readonly day: string; readonly freezesLeft: number; readonly moved: number }> {
    return this.#post("/streak/freeze", {});
  }

  async placement(): Promise<readonly PlacementQuestion[]> {
    return (await this.#request<{ questions: PlacementQuestion[] }>("/placement")).questions;
  }

  markPlacement(answers: readonly { readonly id: string; readonly choice: number }[]): Promise<PlacementResult> {
    return this.#post("/placement", { answers });
  }

  sprintQuiz(sprint: number): Promise<SprintQuiz> {
    return this.#request(`/plan/sprints/${sprint}/quiz`);
  }

  takeSprintQuiz(sprint: number, answers: Readonly<Record<string, string>>): Promise<SprintQuizResult> {
    return this.#post(`/plan/sprints/${sprint}/quiz`, { answers });
  }

  sprintNotes(sprint: number): Promise<{ readonly sprint: number; readonly items: readonly { readonly kind: "problem" | "lesson"; readonly slug: string; readonly title: string; readonly note: string | null }[] }> {
    return this.#request(`/plan/sprints/${sprint}/notes`);
  }

  reminders(): Promise<{ readonly enabled: boolean; readonly hour: number; readonly email: boolean; readonly push: boolean; readonly devices: number; readonly notices?: readonly { readonly kind: NoticeKind; readonly on: boolean }[] }> {
    return this.#request("/reminders");
  }

  /** One kind of the other news the learner is told of; every kind as it now is. */
  saveNotice(choice: { readonly kind: NoticeKind; readonly on: boolean }): Promise<{ readonly notices: readonly { readonly kind: NoticeKind; readonly on: boolean }[] }> {
    return this.#request("/notices", { method: "PUT", body: JSON.stringify(choice) });
  }

  async pushKey(): Promise<string | null> {
    return (await this.#request<{ key: string | null }>("/push/key")).key;
  }

  /** A browser's push subscription, as `PushSubscription.toJSON()` gives it. */
  subscribePush(subscription: { readonly endpoint: string; readonly keys: { readonly p256dh: string; readonly auth: string } }): Promise<{ readonly devices: number }> {
    return this.#post("/push", { endpoint: subscription.endpoint, keys: subscription.keys });
  }

  unsubscribePush(endpoint: string): Promise<{ readonly devices: number }> {
    return this.#request("/push", { method: "DELETE", body: JSON.stringify({ endpoint }) });
  }

  saveReminders(prefs: { readonly enabled: boolean; readonly hour: number }): Promise<{ readonly enabled: boolean; readonly hour: number }> {
    return this.#request("/reminders", { method: "PUT", body: JSON.stringify(prefs) });
  }

  /** My classes (plan row 96): empty, with verified false, until my address is confirmed. */
  myClasses(): Promise<{ readonly verified: boolean; readonly classes: readonly MyClass[] }> {
    return this.#request("/classes");
  }

  myLab(classId: string): Promise<LabRecord> {
    return this.#request(`/classes/${encodeURIComponent(classId)}/lab`);
  }

  async myLabPdf(classId: string): Promise<Blob> {
    const response = await fetch(`${this.#base}/classes/${encodeURIComponent(classId)}/lab.pdf`, {
      headers: this.#token === null ? {} : { authorization: `Bearer ${this.#token}` },
    });
    if (!response.ok) throw refused(response);
    return response.blob();
  }

  turnOffReminders(token: string): Promise<{ readonly off: true; readonly what?: "reminder" | "notices" }> {
    return this.#post("/reminders/off", { token });
  }

  startTrial(): Promise<{ readonly active: boolean; readonly until: string | null }> {
    return this.#post("/plus/trial", {});
  }

  quote(productId: string, coupon: string): Promise<Quote> {
    return this.#post("/plus/quote", { productId, coupon });
  }

  invoice(number: string): Promise<InvoiceView> {
    return this.#request(`/invoices/${encodeURIComponent(number)}`);
  }

  confirmPayment(orderId: string, paymentId: string, signature: string): Promise<{ readonly order: PlusOrder; readonly plus: { readonly active: boolean; readonly until: string | null } }> {
    return this.#post("/plus/confirm", { orderId, paymentId, signature });
  }

  async orders(): Promise<readonly PlusOrder[]> {
    return (await this.#request<{ orders: PlusOrder[] }>("/orders")).orders;
  }

  credits(): Promise<Credits> {
    return this.#request("/credits");
  }

  tutor(slug: string): Promise<TutorHistory> {
    return this.#request(`/problems/${encodeURIComponent(slug)}/tutor`);
  }

  /** What the tutor has said to me about a lesson: my doubts and note drafts on it, oldest first. */
  lessonTutor(slug: string): Promise<LessonTutorHistory> {
    return this.#request(`/lessons/${encodeURIComponent(slug)}/tutor`);
  }

  /** The next rung of the hint ladder. With `textLang`, the author's own first hint comes in that reading language where the problem has it. */
  hint(slug: string, replyIn: "en" | "hi", code?: { readonly language: string; readonly source: string }, options: ReadingOptions = {}): Promise<TutorAnswer> {
    return this.#post(`/problems/${encodeURIComponent(slug)}/tutor/hint`, {
      replyIn,
      ...(code === undefined ? {} : { code: code.source, language: code.language }),
      ...(options.textLang === undefined ? {} : { textLang: options.textLang }),
    });
  }

  followups(slug: string, replyIn: "en" | "hi"): Promise<TutorAnswer> {
    return this.#post(`/problems/${encodeURIComponent(slug)}/tutor/followups`, { replyIn });
  }

  replyToFollowup(slug: string, id: string, question: number, answer: string, replyIn: "en" | "hi"): Promise<TutorAnswer> {
    return this.#post(`/problems/${encodeURIComponent(slug)}/tutor/followups/${encodeURIComponent(id)}/reply`, { question, answer, replyIn });
  }

  review(slug: string, replyIn: "en" | "hi"): Promise<TutorAnswer> {
    return this.#post(`/problems/${encodeURIComponent(slug)}/tutor/review`, { replyIn });
  }

  /** Sahayak's draft of a revision note: not saved until the learner saves it. */
  notesDraft(about: { readonly problem?: string; readonly lesson?: string }, replyIn: "en" | "hi"): Promise<TutorAnswer> {
    return this.#post("/tutor/notes", { ...about, replyIn });
  }

  noteBook(track: string): Promise<NoteBook> {
    return this.#request(`/notes/book?track=${encodeURIComponent(track)}`);
  }

  doubt(about: { readonly problem?: string; readonly lesson?: string }, question: string, replyIn: "en" | "hi"): Promise<TutorAnswer> {
    return this.#post("/tutor/doubt", { ...about, question, replyIn });
  }

  async forgetTutor(slug?: string): Promise<number> {
    return (await this.#request<{ deleted: number }>(`/tutor${slug === undefined ? "" : `?problem=${encodeURIComponent(slug)}`}`, { method: "DELETE" })).deleted;
  }

  // --- companies, experiences, the store, ratings ------------------------------------------------

  async companies(): Promise<readonly CompanyCard[]> {
    return (await this.#request<{ companies: CompanyCard[] }>("/companies")).companies;
  }

  company(slug: string, window: CompanyWindow): Promise<CompanyPage> {
    return this.#request(`/companies/${encodeURIComponent(slug)}?window=${window}`);
  }

  async targets(): Promise<readonly CompanyTarget[]> {
    return (await this.#request<{ targets: CompanyTarget[] }>("/companies/targets")).targets;
  }

  async setTarget(slug: string, on: boolean): Promise<void> {
    await this.#request(`/companies/${encodeURIComponent(slug)}/target`, { method: "PUT", body: JSON.stringify({ on }) });
  }

  startCompanyList(slug: string): Promise<{ readonly list: string; readonly added: number; readonly locked: number }> {
    return this.#post(`/companies/${encodeURIComponent(slug)}/start`);
  }

  async experiences(company?: string): Promise<readonly InterviewExperience[]> {
    return (await this.#request<{ experiences: InterviewExperience[] }>(`/experiences${company === undefined ? "" : `?company=${encodeURIComponent(company)}`}`)).experiences;
  }

  shareExperience(draft: ExperienceDraft): Promise<InterviewExperience> {
    return this.#post("/experiences", draft);
  }

  flagExperience(id: string, reason: FlagReason, note: string): Promise<{ readonly flagged: true; readonly held: boolean }> {
    return this.#post(`/experiences/${encodeURIComponent(id)}/flag`, { reason, note });
  }

  async stories(): Promise<readonly SuccessStory[]> {
    return (await this.#request<{ stories: SuccessStory[] }>("/stories")).stories;
  }

  shareStory(story: { readonly company: string; readonly role: string; readonly story: string; readonly anonymous: boolean }): Promise<SuccessStory> {
    return this.#post("/stories", story);
  }

  async vote(id: string, on: boolean): Promise<void> {
    await this.#request(`/experiences/${encodeURIComponent(id)}/vote`, { method: on ? "PUT" : "DELETE" });
  }

  rating(): Promise<RatingView> {
    return this.#request("/rating");
  }

  profile(): Promise<MyProfile> {
    return this.#request("/profile");
  }

  saveProfile(profile: { readonly username: string; readonly public: boolean; readonly bio: string }): Promise<MyProfile> {
    return this.#request("/profile", { method: "PUT", body: JSON.stringify(profile) });
  }

  publicProfile(username: string): Promise<PublicProfile> {
    return this.#request(`/u/${encodeURIComponent(username)}`);
  }

  /** An achievement's card, as an SVG image. */
  async card(achievement: string, format: "story" | "square", lang: "en" | "hi"): Promise<Blob> {
    const response = await fetch(`${this.#base}/achievements/${encodeURIComponent(achievement)}/card?format=${format}&lang=${lang}`, {
      headers: this.#token === null ? {} : { authorization: `Bearer ${this.#token}` },
    });
    if (!response.ok) throw refused(response);
    return response.blob();
  }
}

/** The `embeds` query's value: "1" when asked, else nothing (ReadingOptions). */
const embedsQuery = (options: ReadingOptions): string | undefined => (options.embeds === true ? "1" : undefined);
const contestQuery = (contest: string | undefined) => (contest === undefined ? "" : `?contest=${encodeURIComponent(contest)}`);
/** `?a=1&b=2` from the values that are set, in the order given; "" when none is. */
const query = (params: Readonly<Record<string, string | undefined>>): string => {
  const parts = Object.entries(params).flatMap(([key, value]) => (value === undefined ? [] : [`${key}=${encodeURIComponent(value)}`]));
  return parts.length === 0 ? "" : `?${parts.join("&")}`;
};

/** A practice verdict as the coding workspace shows a submission. */
export function asSubmitOutcome(verdict: Verdict): SubmitOutcome {
  if (verdict.status === "compile_error") return { tested: true, compiled: false, compileOutput: verdict.compileOutput ?? "" };
  return { tested: true, compiled: true, passed: verdict.passed, total: verdict.total, cases: verdict.cases };
}

// --- prep types ----------------------------------------------------------------------------

export interface Reward {
  readonly coins: number;
  readonly reasons: readonly string[];
}

/** Done of total as it is shown to a learner: lessons and code problems (a quiz is not counted). */
export interface ItemProgress {
  readonly done: number;
  readonly total: number;
}

/** A track's, a module's or a sheet's progress; an older server's answer counted every item. */
export const progressOf = (of: { readonly items: number; readonly done: number; readonly progress?: ItemProgress }): ItemProgress => of.progress ?? { done: of.done, total: of.items };

export interface TrackSummary {
  readonly slug: string;
  readonly title: string;
  readonly description: string;
  readonly modules: number;
  /** Every item, quizzes too; `progress` is what counts. */
  readonly items: number;
  readonly done: number;
  readonly progress?: ItemProgress;
  /** Asked with a reading language only: the one the track's title and description were served in. */
  readonly textLanguage?: TextLanguage;
  /** Asked with a reading language only: the reading languages the track has. */
  readonly textLanguages?: readonly TextLanguage[];
}

export interface TrackItem {
  readonly kind: "problem" | "lesson";
  readonly slug: string;
  readonly title: string;
  readonly difficulty: Difficulty | null;
  readonly estMinutes: number;
  readonly status: "done" | "attempted" | null;
  /** Needs Plus, which this learner does not hold. */
  readonly locked: boolean;
  /** A code problem's languages (`sql` for an SQL one); empty for a lesson and any other problem. Absent from a server that predates them. */
  readonly languages?: readonly string[];
  /** A lesson's quiz questions (0 for none); absent on a problem and from a server before TP1. */
  readonly quiz?: number;
  /** A problem's chapter, only while that chapter's lesson is not published (GET catalog/chapters/<chapter> says what it will teach). */
  readonly chapter?: string;
  /** What a problem is about, where its tags say: "Two pointers". */
  readonly topic?: string;
  /** The day (IST) the learner first solved it, or finished the lesson. */
  readonly doneOn?: string;
  /** Asked with a reading language only: the reading languages the item has (its title is in the one asked for where it has it). */
  readonly textLanguages?: readonly TextLanguage[];
}

export interface TrackView {
  readonly slug: string;
  readonly title: string;
  readonly description: string;
  readonly items: number;
  readonly done: number;
  readonly progress?: ItemProgress;
  /** `slug`: the curriculum module it is, where the track has a curriculum. */
  readonly modules: readonly { readonly title: string; readonly slug?: string; readonly done: number; readonly progress?: ItemProgress; readonly items: readonly TrackItem[] }[];
  /** Asked with a reading language only: the one the track's title and description were served in (module and item titles each in it where they have one). */
  readonly textLanguage?: TextLanguage;
  /** Asked with a reading language only: the reading languages the track has. */
  readonly textLanguages?: readonly TextLanguage[];
}

export interface Lesson {
  readonly slug: string;
  readonly title: string;
  readonly body: string;
  readonly videoUrl: string | null;
  readonly estMinutes: number;
  readonly done: boolean;
  readonly locked: boolean;
  /**
   * Questions checked at once, asked without their answers. `media`: the question's own pictures, under its own keys
   * (not the lesson's). Absent from a server that predates them.
   */
  readonly quiz: readonly { readonly slug: string; readonly title: string; readonly question: CandidateQuestion; readonly media?: readonly LearnMedia[] }[];
  /** Its dry runs and other visuals: none while locked. Absent from a server that predates them. */
  readonly visuals?: readonly VisualSummary[];
  /** Its pictures: none while locked. Absent from a server that predates them. */
  readonly media?: readonly LearnMedia[];
  /** The page's search fields; null when it has none. Absent from a server that predates them. */
  readonly seo?: PageSeo | null;
  /** The reading language this lesson was served in. */
  readonly textLanguage?: TextLanguage;
  /** The reading languages this lesson has. */
  readonly textLanguages?: readonly TextLanguage[];
  /** Its likes and the learner's own (TP1 L4a; PUT …/reaction). Absent from a server that predates them. */
  readonly reactions?: ReactionView;
}

export interface QuizResult {
  readonly score: number;
  readonly total: number;
  readonly results: readonly { readonly slug: string; readonly right: boolean; readonly answer: string; readonly explanation: string }[];
  /** Wrong answers now due for revision. */
  readonly revise: number;
}

export interface MyShare {
  readonly id: string;
  readonly path: string;
  readonly problem: { readonly slug: string; readonly title: string } | null;
  readonly language: string;
  readonly createdAt: string;
}

export interface SharedCode {
  readonly problem: { readonly slug: string; readonly title: string } | null;
  readonly author: string;
  readonly language: string;
  readonly source: string;
  readonly createdAt: string;
}

export type Level = "beginner" | "intermediate" | "advanced";

export interface PlacementQuestion {
  readonly id: string;
  readonly level: "easy" | "medium" | "hard";
  readonly topic: string;
  readonly text: string;
  readonly options: readonly string[];
}

export interface PlacementResult {
  readonly score: number;
  readonly of: number;
  readonly level: Level;
  readonly results: readonly { readonly id: string; readonly choice: number; readonly correct: number; readonly right: boolean; readonly why: string }[];
}

export type PrepRole = "sde" | "backend" | "frontend" | "data";
export const PREP_ROLES: readonly PrepRole[] = ["sde", "backend", "frontend", "data"];

export interface PlanInput {
  readonly track: string;
  readonly level: Level;
  readonly deadline: string;
  readonly dailyMinutes: number;
  /** Minutes on Saturday and Sunday, when they differ; null or absent when they do not. */
  readonly weekendMinutes?: number | null;
  readonly offDays: readonly number[];
  readonly goal?: string;
  /** The job aimed at: its topics come first. */
  readonly role?: PrepRole | null;
  /** Plan only the first this many of the track's remaining items. */
  readonly upTo?: number;
}

/** What may change in a running plan. */
export interface PlanChange {
  readonly deadline?: string;
  readonly dailyMinutes?: number;
  readonly weekendMinutes?: number | null;
  readonly offDays?: readonly number[];
}

export interface Sprint {
  readonly sprint: number;
  readonly from: string;
  readonly to: string;
  readonly tasks: number;
  readonly done: number;
}

export interface PlanPreview {
  readonly track: { readonly slug: string; readonly title: string };
  readonly tasks: number;
  readonly totalMinutes: number;
  readonly finishOn: string;
  readonly deadline: string;
  readonly fits: boolean;
  readonly sprints: readonly Sprint[];
  readonly dailyMinutesToFit: number | null;
  /** When it does not fit: how many of the remaining items the deadline holds. */
  readonly itemsThatFit: { readonly items: number; readonly of: number } | null;
}

export interface PlanTask {
  readonly id: string;
  readonly day: string;
  readonly sprint: number;
  readonly kind: "learn" | "practice" | "revise" | "custom";
  /** A question with one answer: a quiz, not a problem. */
  readonly quiz?: boolean;
  readonly title: string;
  readonly estMinutes: number;
  readonly done: boolean;
  readonly movedFrom: string | null;
  readonly link: { readonly kind: "problem" | "lesson"; readonly slug: string } | null;
  readonly difficulty: Difficulty | null;
}

export interface Plan {
  readonly track: { readonly slug: string; readonly title: string };
  readonly level: Level;
  readonly deadline: string;
  readonly dailyMinutes: number;
  readonly weekendMinutes: number | null;
  readonly offDays: readonly number[];
  readonly goal: string;
  readonly role: PrepRole | null;
  readonly startedAt: string;
  readonly finishOn: string;
  readonly onTrack: boolean;
  readonly daysLeft: number;
  readonly studyDaysLeft: number;
  readonly done: number;
  readonly total: number;
  readonly sprint: number;
  readonly sprints: readonly Sprint[];
  readonly moved: number;
  readonly today: readonly PlanTask[];
  readonly upcoming: readonly PlanTask[];
  readonly completed: readonly PlanTask[];
}

export interface PotdDay {
  readonly day: string;
  readonly slug: string;
  readonly title: string;
  readonly difficulty: Difficulty;
  readonly solved: boolean;
  readonly solvedThatDay: boolean;
}

export interface PotdView {
  readonly today: PotdDay | null;
  /** Newest first. */
  readonly calendar: readonly PotdDay[];
  /** Today in India: the day the calendar counts to. */
  readonly date: string;
  /** The learner's days off (streak freezes) in the calendar's range, oldest first. */
  readonly daysOff: readonly string[];
}

export interface Home {
  readonly name: string;
  readonly today: string;
  readonly streak: number;
  readonly longestStreak: number;
  readonly coins: number;
  readonly checkin: number;
  readonly dueCards: number;
  readonly focusMinutesToday: number;
  readonly potd: PotdDay | null;
  readonly plan: Pick<Plan, "track" | "startedAt" | "finishOn" | "deadline" | "sprint" | "sprints" | "today" | "moved"> | null;
  readonly continue: {
    readonly slug: string;
    readonly title: string;
    readonly items: number;
    readonly done: number;
    readonly progress?: ItemProgress;
    readonly next: { readonly kind: "problem" | "lesson"; readonly slug: string; readonly title: string } | null;
  } | null;
  readonly solved: number;
  /** Today was taken off. */
  readonly frozenToday: boolean;
  /** Today counts already, or is a day off, so none can be taken; absent from an older server. */
  readonly todayKept?: boolean;
  /** Days off left this month. */
  readonly freezesLeft: number;
}

/** A sprint's quiz: the sprint's choice and number questions, once the sprint is done. */
export interface SprintQuiz {
  readonly sprint: number;
  readonly open: boolean;
  readonly passPercent: number;
  readonly questions: readonly { readonly slug: string; readonly title: string; readonly question: { readonly kind: string; readonly stem: string; readonly options?: readonly string[] } }[];
  readonly count: number;
  readonly sittings: readonly { readonly score: number; readonly total: number; readonly passed: boolean; readonly takenAt: string }[];
}

export interface SprintQuizResult {
  readonly score: number;
  readonly total: number;
  readonly passed: boolean;
  readonly wrong: readonly string[];
  readonly revise: number;
  readonly reward: Reward;
}

export type Grade = "again" | "hard" | "good" | "easy";

export interface Revision {
  readonly due: readonly {
    readonly slug: string;
    readonly title: string;
    readonly difficulty: Difficulty;
    readonly tags: readonly string[];
    readonly dueOn: string;
    readonly lastReviewedAt: string | null;
    readonly reps: number;
    readonly note: string | null;
    /** Days until the card comes back for each grade: what grading it now would set. */
    readonly next: Readonly<Record<Grade, number>>;
  }[];
  readonly later: number;
  readonly upcoming: number;
  /** The first of the cards that come back on days ahead, soonest first; with `nextDays`, absent from a server before 27 Dec 2026. */
  readonly ahead?: readonly { readonly slug: string; readonly title: string; readonly difficulty: Difficulty; readonly tags: readonly string[]; readonly dueOn: string }[];
  /** How many are due on each of the next 14 days, today first. */
  readonly nextDays?: readonly number[];
}

export interface ProblemList {
  readonly name: string;
  readonly solved: number;
  readonly problems: readonly { readonly slug: string; readonly title: string; readonly difficulty: Difficulty; readonly solved: boolean }[];
}

export type NoteKind = "problem" | "lesson" | "topic";

export interface Note {
  readonly kind: NoteKind;
  readonly ref: string;
  readonly title: string;
  readonly body: string;
  readonly updatedAt: string | null;
}

export interface PlusProduct {
  readonly id: string;
  readonly title: string;
  readonly kind: "plus" | "company" | "credits" | "dsa";
  readonly days: number;
  readonly credits: number;
  readonly pricePaise: number;
  /** The GST within the price. */
  readonly taxPaise: number;
}

/** Who the invoice is made out to, and a coupon. */
export interface Billing {
  readonly coupon?: string | undefined;
  readonly name?: string | undefined;
  readonly stateCode?: string | undefined;
  readonly gstin?: string | undefined;
}

export interface Quote {
  readonly productId: string;
  readonly title: string;
  readonly listPaise: number;
  readonly discountPaise: number;
  readonly pricePaise: number;
  readonly taxPaise: number;
  readonly coupon: string | null;
}

/** A tax invoice as it was issued: the document is printed as it stands. */
export interface InvoiceView {
  readonly number: string;
  readonly issuedAt: string;
  readonly document: InvoiceDocument;
}

export interface InvoiceDocument {
  readonly title: string;
  readonly number: string;
  readonly date: string;
  readonly supplier: { readonly legalName: string; readonly gstin: string; readonly address: string; readonly state: string; readonly sac: string };
  readonly buyer: { readonly legalName: string; readonly gstin: string | null; readonly state: string | null };
  readonly placeOfSupply: { readonly code: string; readonly state: string };
  readonly lines: readonly { readonly description: string; readonly quantity: number; readonly sac: string; readonly amountPaise: number }[];
  readonly taxablePaise: number;
  readonly taxes: readonly { readonly name: string; readonly ratePercent: number; readonly amountPaise: number }[];
  readonly totalPaise: number;
  readonly totalInWords: string;
  readonly note?: string;
}

export interface PlusOverview {
  readonly enabled: boolean;
  readonly active: boolean;
  readonly until: string | null;
  /** Without Plus: when the learner's DSA Pass ends, if they hold one. */
  readonly dsaUntil: string | null;
  /** Days of free Plus this learner may start now; 0 for none. */
  readonly trialDays: number;
  readonly freeModules: number;
  readonly monthlyCredits: number;
  readonly tutor: boolean;
  readonly checkout: boolean;
  /** Paid orders get a GST tax invoice. */
  readonly invoices: boolean;
  readonly products: readonly PlusProduct[];
  /** The AI features: the API sends "soon" while AI is a paid-plan feature not yet open. */
  readonly ai?: "on" | "soon" | "off";
}

export interface CheckoutOrder {
  readonly keyId: string;
  readonly orderId: string;
  readonly amountPaise: number;
  readonly title: string;
  readonly learner: { readonly name: string; readonly email: string };
}

export interface PlusOrder {
  readonly id: string;
  readonly title: string;
  readonly days: number;
  readonly credits: number;
  readonly listPaise: number;
  readonly coupon: string | null;
  readonly discountPaise: number;
  readonly amountPaise: number;
  readonly taxPaise: number;
  readonly status: "created" | "paid" | "refunded";
  readonly createdAt: string;
  readonly paidAt: string | null;
  readonly refundedAt: string | null;
  readonly invoice: string | null;
  readonly creditNote: string | null;
}

export interface Credits {
  readonly balance: number;
  readonly history: readonly { readonly delta: number; readonly reason: "monthly" | "purchase" | "grant" | "spend" | "refund" | "order_refund"; readonly at: string }[];
}

export interface TutorAnswer {
  readonly id: string;
  readonly mode: "hint" | "review" | "doubt" | "notes" | "followup" | "followup_reply";
  readonly hintLevel: number | null;
  readonly answer: string;
  readonly credits: number;
  readonly createdAt: string;
  /** A review's findings, follow-up questions ({ questions }), or a reply's verdict; null for the rest. */
  readonly data?: Record<string, unknown> | null;
}

export interface TutorHistory {
  readonly entries: readonly (TutorAnswer & { readonly question: string })[];
  readonly nextHint: { readonly level: number; readonly credits: number; readonly available: boolean; readonly soon?: boolean } | null;
  readonly failures: number;
  readonly costs: TutorCosts;
}

/** What each ask of the tutor costs, in credits. */
export interface TutorCosts {
  readonly hint1: number;
  readonly hint: number;
  readonly review: number;
  readonly doubt: number;
  readonly notes?: number;
  readonly followup?: number;
  readonly followupReply?: number;
}

export interface LessonTutorHistory {
  readonly entries: readonly (TutorAnswer & { readonly question: string })[];
  readonly costs: TutorCosts;
}

// --- companies, experiences, the store, ratings ------------------------------------------------

export type CompanyWindow = "30" | "60" | "180" | "all";

export interface CompanyCard {
  readonly slug: string;
  readonly name: string;
  /** Problems asked in the last 180 days. */
  readonly problems: number;
  readonly experiences: number;
  /** The company's logo's address; null without one. */
  readonly logo?: string | null;
  /** Global or Indian (the practice page's company panel). Absent from a server before TP1. */
  readonly region?: "global" | "india";
}

export interface Readiness {
  readonly solved: number;
  readonly of: number;
  readonly percent: number;
}

/** A track's notes, module by module, to print. */
export interface NoteBook {
  readonly track: { readonly slug: string; readonly title: string };
  readonly modules: readonly { readonly title: string; readonly notes: readonly { readonly kind: "problem" | "lesson"; readonly slug: string; readonly title: string; readonly body: string }[] }[];
  readonly topics: readonly { readonly title: string; readonly body: string }[];
}

export interface CompanyTarget {
  readonly slug: string;
  readonly name: string;
  readonly readiness: Readiness;
}

export interface InterviewRound {
  readonly kind: string;
  readonly asked: string;
  readonly problemSlugs: readonly string[];
  /** The round's problems still on the site, by title: as the site sends them back. */
  readonly problems?: readonly { readonly slug: string; readonly title: string }[];
}

export interface InterviewExperience {
  readonly id: string;
  readonly company: { readonly slug: string; readonly name: string };
  readonly role: string;
  readonly interviewed: string;
  readonly verdict: "offer" | "reject" | "waiting";
  readonly rounds: readonly InterviewRound[];
  readonly tips: string;
  readonly author: string;
  readonly status: "pending" | "published" | "rejected" | "held";
  readonly votes: number;
  readonly voted: boolean;
  /** This learner has flagged it. */
  readonly flagged?: boolean;
  readonly mine: boolean;
  readonly at: string;
}

export type FlagReason = "fake" | "offensive" | "wrong_company" | "other";

export interface SuccessStory {
  readonly id: string;
  readonly company: string;
  readonly role: string;
  readonly story: string;
  readonly author: string;
  readonly status: "pending" | "published" | "rejected";
  readonly mine: boolean;
  readonly at: string;
}

export interface ExperienceDraft {
  readonly company: string;
  readonly role: string;
  readonly interviewed: string;
  readonly verdict: InterviewExperience["verdict"];
  readonly rounds: readonly InterviewRound[];
  readonly tips: string;
  readonly anonymous: boolean;
}

export interface CompanyPage {
  readonly slug: string;
  readonly name: string;
  readonly about: string;
  readonly window: string;
  readonly counts: Readonly<Record<string, number>>;
  readonly problems: readonly {
    readonly slug: string;
    readonly title: string;
    readonly difficulty: Difficulty;
    readonly tags: readonly string[];
    readonly times: number;
    readonly lastAsked: string;
    readonly solved: boolean;
  }[];
  /** More problems in the window, which come with Plus or a Company Pass. */
  readonly locked: number;
  /** Signed in: of the 50 most asked in the last 180 days, how many are solved. */
  readonly readiness: Readiness | null;
  readonly target: boolean;
  readonly topics: readonly { readonly tag: string; readonly problems: number }[];
  /** The ideas behind the tags, with how many of each the learner has solved. */
  readonly patterns?: readonly { readonly pattern: string; readonly problems: number; readonly solved: number }[];
  readonly logo?: string | null;
  readonly difficulty: { readonly easy: number; readonly medium: number; readonly hard: number };
  readonly experiences: readonly InterviewExperience[];
}

export interface Achievement {
  readonly id: string;
  readonly have: number;
  readonly need: number;
  readonly earned: boolean;
}

export interface MyProfile {
  readonly username: string | null;
  readonly public: boolean;
  readonly bio: string;
  /** The site lets profiles open; absent from an older server. */
  readonly allowed?: boolean;
}

export interface PublicProfile {
  readonly username: string;
  readonly name: string;
  readonly bio: string;
  readonly joinedAt: string;
  readonly title: string;
  readonly rating: number | null;
  readonly contests: readonly { readonly contest: string; readonly kind?: "practice" | "proctored"; readonly slug: string; readonly rank: number; readonly field: number; readonly before: number; readonly after: number; readonly at: string }[];
  readonly solved: { readonly easy: number; readonly medium: number; readonly hard: number };
  readonly streak: { readonly current: number; readonly longest: number };
  readonly achievements: readonly string[];
  readonly url: string;
}

export interface RatingView {
  readonly board: readonly { readonly rank: number; readonly name: string; readonly rating: number; readonly title: string; readonly contests: number; readonly you: boolean }[];
  readonly me: {
    readonly rating: number | null;
    readonly title: string;
    readonly contests: number;
    readonly history: readonly { readonly contest: string; readonly kind?: "practice" | "proctored"; readonly slug: string; readonly rank: number; readonly field: number; readonly before: number; readonly after: number; readonly at: string }[];
    readonly achievements: readonly Achievement[];
  } | null;
}

// --- an editorial's approaches -------------------------------------------------------------

/**
 * An editorial written as approaches (ROADMAP §16): brute force, then better,
 * then optimal, each under its own second-level heading. Staff write plain
 * Markdown; an editorial with two or more such headings is shown as tabs, the
 * rest as it is. Here, in the client both apps share, so the old problem page
 * and Learn's workspace (K2-5) read it from one chunk, not a file of its own.
 */
export interface Approach {
  readonly title: string;
  readonly body: string;
}

const APPROACH = /^##\s+((?:brute|better|optimal|approach)\b.*)$/i;

/** The text before the first approach, and the approaches; null when it is not written that way. */
export function approachesOf(markdown: string): { readonly intro: string; readonly approaches: readonly Approach[] } | null {
  const lines = markdown.split("\n");
  const starts = lines.flatMap((line, i) => (APPROACH.test(line.trim()) ? [i] : []));
  if (starts.length < 2) return null;
  const approaches = starts.map((start, n) => ({
    title: APPROACH.exec(lines[start]!.trim())![1]!.trim(),
    body: lines
      .slice(start + 1, starts[n + 1] ?? lines.length)
      .join("\n")
      .trim(),
  }));
  return { intro: lines.slice(0, starts[0]).join("\n").trim(), approaches };
}
