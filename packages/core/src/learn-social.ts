import { DISPLAY_NAME_MAX, displayNameProblem, normalDisplayName } from "./contest.js";
import { REVISION_GAP_DAYS, REVISION_MAX } from "./learn-revision.js";

/**
 * Leaderboard and discussion (TP2): the shapes and pure rules the API, the console and Learn share. Lane B's own file (migration 0102;
 * docs/learn/launch/tp-all/SEAM.md). A client gets its types only (browser.ts), so nothing here reaches the web's
 * first load.
 */

// --- what staff set ------------------------------------------------------------------------------------------------

export interface SocialSettings {
  /** Fewer visible members than this: the leaderboard names nobody. */
  readonly minMembers: number;
  /** Threads are shown and nobody may write. */
  readonly readOnly: boolean;
  /** Above the composer; empty: none. */
  readonly houseRules: string;
}

export const SOCIAL_LIMITS = { minMembers: { min: 3, max: 1000 }, houseRules: 600 } as const;

export const DEFAULT_SOCIAL_SETTINGS: SocialSettings = {
  minMembers: 10,
  readOnly: false,
  houseRules: "Ask about the idea, not only the answer. Mark solutions as spoilers. Be kind. Leave out phone numbers, emails and anything from a contest that is still running.",
};

// --- the leaderboard: points -----------------------------------------------------------------------------------------

/**
 * Points for a day (TP2-PLAN §8.1): constants, not settings, so one week compares with another. Distinct work only:
 * sending the same answer again adds nothing, and two or three problems fill a day, so steady days beat one long one.
 */
export const BOARD_POINTS = {
  easy: 4,
  medium: 7,
  hard: 10,
  /** On top, when it was the problem of the day on its day. */
  potd: 3,
  lesson: 3,
  lessonsADay: 2,
  /** Once a day, for `quizRight` questions right for the first time. */
  quiz: 3,
  quizRight: 5,
  revision: 2,
  revisionsADay: 2,
  dayMax: 20,
} as const;

export interface BoardSolve {
  readonly problemId: string;
  readonly difficulty: "easy" | "medium" | "hard";
  /** A code problem; else a quiz question. */
  readonly code: boolean;
  /**
   * The learner's accepted answers to it (ISO), up to the end of what is asked for. Ones less than a week after the
   * answer before them may be left out: they give nothing.
   */
  readonly passedAt: readonly string[];
}

export interface BoardWork {
  readonly solves: readonly BoardSolve[];
  /** When each lesson was finished, for the first time (ISO). */
  readonly lessons: readonly string[];
  /** The problem of the day, by day. */
  readonly potd: Readonly<Record<string, string>>;
}

/** The day in India Standard Time of a moment. */
export const boardDay = (at: string | number): string => new Date((typeof at === "number" ? at : Date.parse(at)) + 5.5 * 3_600_000).toISOString().slice(0, 10);

/** The points of each day from `from` to `to` (both included) that has any, worked out from the work itself. */
export function boardPoints(work: BoardWork, from: string, to: string): ReadonlyMap<string, number> {
  const P = BOARD_POINTS;
  const days = new Map<string, { problems: number; lessons: number; quiz: number; revisions: number }>();
  const on = (day: string) => {
    let d = days.get(day);
    if (d === undefined) days.set(day, (d = { problems: 0, lessons: 0, quiz: 0, revisions: 0 }));
    return d;
  };
  for (const s of work.solves) {
    const times = [...s.passedAt].sort((a, b) => Date.parse(a) - Date.parse(b));
    const first = times[0];
    if (first === undefined) continue;
    const day = boardDay(first);
    if (!s.code) {
      on(day).quiz += 1;
      continue;
    }
    on(day).problems += P[s.difficulty] + (work.potd[day] === s.problemId ? P.potd : 0);
    // As learn-revision.ts `revisionCounts` for each answer after the first, in one pass: someone may send thousands.
    let counted = 0;
    let before = Date.parse(first);
    for (let i = 1; i < times.length && counted < REVISION_MAX; i += 1) {
      const at = Date.parse(times[i]!);
      if (at - before >= REVISION_GAP_DAYS * 86_400_000) {
        counted += 1;
        on(boardDay(at)).revisions += 1;
      }
      before = at;
    }
  }
  for (const at of work.lessons) on(boardDay(at)).lessons += 1;
  const out = new Map<string, number>();
  for (const [day, d] of days) {
    if (day < from || day > to) continue;
    const points = d.problems + Math.min(d.lessons, P.lessonsADay) * P.lesson + (d.quiz >= P.quizRight ? P.quiz : 0) + Math.min(d.revisions, P.revisionsADay) * P.revision;
    if (points > 0) out.set(day, Math.min(points, P.dayMax));
  }
  return out;
}

export const BOARD_PERIODS = ["week", "last-week", "month"] as const;
export type BoardPeriod = (typeof BOARD_PERIODS)[number];

const shift = (day: string, days: number) => new Date(Date.parse(`${day}T00:00:00Z`) + days * 86_400_000).toISOString().slice(0, 10);

/** A period's first and last day: a week from Monday to Sunday, a month from its first day. */
export function boardRange(period: BoardPeriod, today: string): { readonly from: string; readonly to: string } {
  if (period === "month") {
    const first = `${today.slice(0, 8)}01`;
    return { from: first, to: shift(`${shift(first, 32).slice(0, 8)}01`, -1) };
  }
  const monday = shift(today, -((new Date(`${today}T00:00:00Z`).getUTCDay() + 6) % 7));
  return period === "week" ? { from: monday, to: shift(monday, 6) } : { from: shift(monday, -7), to: shift(monday, -1) };
}

/** The first day any period shows today: points are worked out from here when someone joins. */
export const boardStart = (today: string): string => {
  const a = boardRange("last-week", today).from;
  const b = boardRange("month", today).from;
  return a < b ? a : b;
};

// --- the leaderboard: names ------------------------------------------------------------------------------------------

/** The version of the words a learner agrees to when joining; raised when what others see changes. 2: the contest rating too. 3: projects too. */
export const BOARD_NOTICE_VERSION = 3;
/** Who agreed to this version or a later one is on the projects' boards; one who joined before it is not, until they say so. */
export const BOARD_PROJECT_NOTICE = 3;
/** Who agreed to this version or a later one is on the board by contest rating; one who joined before it is not, until they say so. */
export const BOARD_RATING_NOTICE = 2;
/** A name may change once in this many days, or at once after a moderator asked for another. Leaving and joining again does not get around it. */
export const BOARD_RENAME_DAYS = 30;

const RESERVED = new Set(["admin", "administrator", "staff", "moderator", "mod", "support", "official", "team", "owner", "learner", "you", "deleted", "anonymous", "parikshaa"]);

/** A name as it is compared: no two on a board differ only in case, spacing or punctuation. */
export const boardNameKey = (name: string): string =>
  name
    .normalize("NFKC")
    .toLowerCase()
    .replace(/[\s._-]+/g, "");

/**
 * Why a name may not be used on the board; null when it may. As a contest's display name, and none that passes for the
 * site or its staff, or gives away the account's address.
 */
export function boardNameProblem(name: string, about: { readonly email: string; readonly siteTitle: string }): string | null {
  const wrong = displayNameProblem(name);
  if (wrong !== null) return wrong;
  const plain = name.normalize("NFKC");
  // One letter may stand for a whole phrase, which its compared form writes out.
  if ([...plain].length > DISPLAY_NAME_MAX) return `A name is at most ${DISPLAY_NAME_MAX} characters, with joined letters written out.`;
  if ((plain.match(/\p{Nd}/gu)?.length ?? 0) >= 10) return "Leave out phone numbers. Other learners read this name.";
  const key = boardNameKey(name);
  if (key === "") return "A name has a letter or a digit.";
  const words = name.normalize("NFKC").toLowerCase().split(/[\s._-]+/);
  const site = boardNameKey(about.siteTitle);
  if (RESERVED.has(key) || words.some((w) => RESERVED.has(w)) || key.startsWith("parikshaa") || (site !== "" && key === site)) return "That name is kept for the site. Choose another.";
  const local = boardNameKey(about.email.split("@")[0] ?? "");
  if (local !== "" && key === local) return "Do not use your email address, or the part before the @.";
  return null;
}
export const normalBoardName = (name: string): string => normalDisplayName(name.trim().replace(/ {2,}/g, " "));

/** What Learn shows of a period of the board. */
export interface BoardRow {
  readonly rank: number;
  readonly name: string;
  readonly points: number;
  /** Days with points in the period. */
  readonly days: number;
  readonly you: boolean;
}
export interface BoardMe {
  readonly joined: boolean;
  readonly name: string | null;
  /** Null until they join: nothing is worked out for anyone else. */
  readonly points: number | null;
  readonly days: number | null;
  readonly rank: number | null;
  /** They have points, and their place is past the last one the board works out. */
  readonly pastEnd: boolean;
  /** A moderator hid them, and why; null: not hidden. */
  readonly hiddenReason: string | null;
  /** They said in a contest's registration that they are under 18: they cannot join, and nobody sees them if they had. */
  readonly ageLocked: boolean;
  /** The first day the name may change again; null: now. For one who left: until then they may come back only under the name they had. */
  readonly renameFrom: string | null;
  /** They agreed that others here see their contest rating beside their board name. */
  readonly ratingShown: boolean;
  /** They agreed to words that name projects: the projects' boards show them. */
  readonly projectsShown: boolean;
}

/** A place by contest rating: of learners who joined the board and agreed to that. */
export interface RatingRow {
  readonly rank: number;
  readonly name: string;
  readonly rating: number;
  readonly title: string;
  /** What their last rated contest did to it. */
  readonly change: number;
  readonly contests: number;
  readonly you: boolean;
}
export interface RatingBoard {
  /** False while fewer learners than the site's smallest group are on it: then nobody is named. */
  readonly open: boolean;
  /** How many are on it, whatever was searched for. */
  readonly people: number;
  /** The first three, whatever page is asked for. */
  readonly top: readonly RatingRow[];
  readonly rows: readonly RatingRow[];
  /** How many the search and the title keep. */
  readonly found: number;
  readonly page: number;
  readonly pages: number;
  /** Every title, highest first, and how many hold it here. */
  readonly titles: readonly { readonly name: string; readonly from: number; readonly learners: number }[];
  /** The learner's own rating, joined or not. */
  readonly me: {
    readonly joined: boolean;
    readonly shown: boolean;
    readonly rating: number | null;
    readonly title: string;
    readonly contests: number;
    readonly rank: number | null;
    /** The page of the whole list their row is on. */
    readonly page: number | null;
    /** Where their title starts, and the next one; null at the top or unrated. */
    readonly from: number;
    readonly next: { readonly name: string; readonly from: number; readonly toGo: number } | null;
  };
}

export interface BoardPage {
  readonly period: BoardPeriod;
  readonly from: string;
  readonly to: string;
  /** False while fewer learners than the site's smallest group have joined: then `rows` is empty. */
  readonly open: boolean;
  readonly rows: readonly BoardRow[];
  readonly page: number;
  readonly pages: number;
  readonly me: BoardMe;
  readonly noticeVersion: number;
}

// --- discussion --------------------------------------------------------------------------------------------------------

export type PostTarget = "problem" | "lesson";
export const POST_SORTS = ["new", "liked"] as const;
export type PostSort = (typeof POST_SORTS)[number];
export const REPORT_REASONS = ["personal_details", "rude", "gives_answer", "spam", "other"] as const;
export type ReportReason = (typeof REPORT_REASONS)[number];

export const POST_LIMITS = {
  min: 2,
  max: 4000,
  links: 3,
  aDay: 30,
  /** For an account of its first day, which may not post links either. */
  aDayNew: 5,
  reportsADay: 20,
  replies: 200,
  threads: 20,
  /** Replies shown under a thread in the list. */
  preview: 2,
  /** Open reports that hide a post until a moderator decides; one is enough for personal details. */
  hold: 3,
} as const;

/** `up`; `held` and `hidden` are said to its author only; `gone` is what others read in place of those two, `deleted` in place of a deleted one, each only while replies remain. */
export type PostState = "up" | "deleted" | "hidden" | "held" | "gone";
export interface Post {
  readonly id: string;
  readonly author: { readonly name: string; readonly username: string | null; readonly team: boolean };
  readonly mine: boolean;
  /** Null when it is not shown: `locked`, or `state` says why. */
  readonly body: string | null;
  readonly state: PostState;
  readonly hiddenReason: string | null;
  readonly spoiler: boolean;
  /** A solution, kept back until the reader has solved the problem or tried it three times. */
  readonly locked: boolean;
  readonly likes: number;
  readonly liked: boolean;
  readonly createdAt: string;
  readonly editedAt: string | null;
  readonly canEdit: boolean;
}
export interface Thread extends Post {
  readonly replies: readonly Post[];
  /** Replies not in `replies`. */
  readonly moreReplies: number;
  /** The reader wrote in it, and others have replied since they read it. */
  readonly news?: boolean;
}
/** Why this learner may not write now. */
export type CannotPost =
  | { readonly why: "read_only" | "email_not_verified" }
  | { readonly why: "muted"; readonly until: string; readonly reason: string };
export interface DiscussionPage {
  readonly houseRules: string;
  /** How a post of theirs may be named: the username when their profile is public, else null. */
  readonly username: string | null;
  readonly cannotPost: CannotPost | null;
  /** Threads others can see. */
  readonly total: number;
  readonly threads: readonly Thread[];
  readonly next: string | null;
}

/** A post without what draws nothing or turns text around (direction and control characters), and without space around it. Joiners stay: Indian scripts and emoji need them. */
export const cleanPost = (body: string): string =>
  body
    .replace(/\r\n?/g, "\n")
    // eslint-disable-next-line no-control-regex
    .replace(/[\u0000-\u0008\u000b-\u001f\u007f-\u009f\u00ad\u061c\u180e\u200b\u200e\u200f\u202a-\u202e\u2060-\u2069\ufeff\ufff9-\ufffb]/g, "")
    .replace(/\n{4,}/g, "\n\n\n")
    .trim();

/** A post's words without its code (blocks and `inline`), where a number is a number and not someone's phone. */
export function proseOf(body: string): string {
  const out: string[] = [];
  let fence: string | null = null;
  for (const line of body.split("\n")) {
    const mark = /^ {0,3}(`{3,}|~{3,})/.exec(line)?.[1];
    if (fence !== null) {
      if (mark !== undefined && mark[0] === fence[0] && mark.length >= fence.length) fence = null;
      continue;
    }
    if (mark !== undefined) fence = mark;
    else out.push(line.replace(/`[^`\n]*`/g, " "));
  }
  return out.join("\n");
}

/** Whether a post has a code block: the composer ticks "gives away a solution" for it. */
export const hasCodeBlock = (body: string): boolean => /^ {0,3}(?:`{3}|~{3})/m.test(body);

// Ten digits from 6 to 9, together or in the ways people space them, with an optional +91, 91 or 0. Not a longer number, and not 998244353 with a digit after it.
const PHONE = /(?<![\d.])(?:\+?91[ -]?|0[ -]?)?(?:[6-9]\d{9}|[6-9]\d{4}[ -]\d{5}|[6-9]\d{2}[ -]\d{3}[ -]\d{4}|[6-9]\d{3}[ -]\d{3}[ -]\d{3})(?![\d.]\d|\d)/;
const EMAIL = /[\p{L}\d._%+-]{1,64}@[a-z\d-]{1,63}(?:\.[a-z\d-]{1,63}){0,4}\.[a-z]{2,24}/iu;
const LINK = /https?:\/\/|\bwww\./gi;

export type PostProblem = { readonly code: "invalid" | "personal_details"; readonly message: string };
/** Why a cleaned post (`cleanPost`) may not be sent; null when it may. */
export function postProblem(body: string, options: { readonly links: boolean }): PostProblem | null {
  const length = [...body].length;
  if (length < POST_LIMITS.min) return { code: "invalid", message: "Write something first." };
  if (length > POST_LIMITS.max || body.length > POST_LIMITS.max) return { code: "invalid", message: `A post is at most ${POST_LIMITS.max} characters.` };
  const prose = proseOf(body);
  if (PHONE.test(prose) || EMAIL.test(prose)) return { code: "personal_details", message: "Leave out phone numbers and email addresses. Anyone here can read this." };
  const links = prose.match(LINK)?.length ?? 0;
  if (links > 0 && !options.links) return { code: "invalid", message: "A new account cannot post links on its first day." };
  if (links > POST_LIMITS.links) return { code: "invalid", message: `A post has at most ${POST_LIMITS.links} links.` };
  return null;
}

/**
 * Names for the private people of a thread, in the order they first wrote without their name: "Learner 1", "Learner 2".
 * From every such post of the thread, deleted and hidden ones too, so nobody's number changes when one goes.
 */
export const threadNumbers = (authors: readonly string[]): ReadonlyMap<string, number> => {
  const out = new Map<string, number>();
  for (const id of authors) if (!out.has(id)) out.set(id, out.size + 1);
  return out;
};

// --- moderation ----------------------------------------------------------------------------------------------------------

export const MODERATION_VIEWS = ["reported", "held", "all"] as const;
export type ModerationView = (typeof MODERATION_VIEWS)[number];
export const MUTE_DAYS = [1, 7, 30] as const;

/** A post as a moderator reads it: whole, with who wrote it (their account's name, never their address) and its reports. */
export interface ModeratedPost {
  readonly id: string;
  readonly kind: PostTarget;
  readonly slug: string;
  readonly title: string;
  /** The thread it is in: its own id for a thread. */
  readonly threadId: string;
  readonly isReply: boolean;
  readonly author: { readonly learnerId: string | null; readonly name: string; readonly team: boolean };
  readonly body: string;
  readonly state: "up" | "deleted" | "hidden" | "held";
  readonly spoiler: boolean;
  readonly hiddenBy: string | null;
  readonly hiddenReason: string | null;
  readonly likes: number;
  readonly replies: number;
  readonly createdAt: string;
  readonly editedAt: string | null;
  readonly reports: readonly { readonly reason: ReportReason; readonly note: string; readonly at: string; readonly open: boolean }[];
}
export interface Mute {
  readonly id: string;
  readonly learnerId: string;
  readonly name: string;
  readonly reason: string;
  readonly startsAt: string;
  readonly endsAt: string;
  readonly by: string;
}
export interface ModerationPage {
  readonly posts: readonly ModeratedPost[];
  readonly next: string | null;
}
/** How many of a kind wait for a moderator, and since when. */
export interface Waiting {
  readonly open: number;
  readonly oldestAt: string | null;
}
/** `open`, `oldestAt`: reported posts. */
export interface ModerationSummary extends Waiting {
  readonly held: number;
  /** Interview write-ups with an open report. */
  readonly writeUps: Waiting;
  /** Success stories nobody has read yet (a story cannot be reported: each is read before it shows). */
  readonly stories: Waiting;
}
export interface BoardMemberRow {
  readonly learnerId: string;
  /** What other learners see. */
  readonly name: string;
  /** Their account's name, for staff only. */
  readonly learner: string;
  readonly points: number;
  readonly joinedAt: string;
  readonly state: "shown" | "hidden" | "under_18" | "left";
  readonly hiddenBy: string | null;
  readonly hiddenReason: string | null;
  readonly renameAsked: boolean;
}
