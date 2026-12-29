/**
 * Battles (migration 0170; docs/learn/BATTLES.md): one problem, two sides, one clock. The shapes the API answers and
 * Learn reads, and the rules both hold to: what may be asked for, how the computer goes, who won, and the rating.
 *
 * Every time is the server's, as ISO text; a page counts by `now`, never by the device's clock.
 */

/** Against a learner found for you, a friend with your link, or the computer. */
export type BattleKind = "quick" | "friend" | "computer";
export type BattleLevel = "easy" | "medium" | "hard";
export const BATTLE_LEVELS: readonly BattleLevel[] = ["easy", "medium", "hard"];
/** The lengths a battle may have. */
export const BATTLE_MINUTES: readonly number[] = [10, 20, 30, 45];
/** A battle's problem takes answers in each of these at least: one written for a single language's course would shut out whoever came with another. */
export const BATTLE_LANGUAGES: readonly string[] = ["cpp", "java", "python"];
/** The length each level starts from. */
export const LEVEL_MINUTES: Readonly<Record<BattleLevel, number>> = { easy: 10, medium: 20, hard: 45 };

/** How fast the computer goes. */
export type BattlePace = "relaxed" | "steady" | "fast";
export const BATTLE_PACES: readonly BattlePace[] = ["relaxed", "steady", "fast"];

/** The words a learner may send, and no others: there is no chat. By their place here, so only add at the end. */
export const BATTLE_WORDS: readonly string[] = ["Good luck", "Nice one", "So close", "Thinking hard", "Good game", "Again?"];

/** Seconds from both being there to the problem opening. */
export const BATTLE_COUNTDOWN_S = 6;
/** After a submit that did not pass, the next waits this many seconds. Run does not. */
export const BATTLE_WAIT_S = 30;
/**
 * Not heard from for this many seconds, a side has left. More than a minute: a browser lets a page that is not in front
 * ask only once a minute.
 */
export const BATTLE_AWAY_S = 90;
/** A friend's link works for this many hours. */
export const BATTLE_LINK_HOURS = 24;

/** A learner's battle rating before their first rated battle. */
export const BATTLE_RATING = 1200;
const K = 32;

/** How much a rated battle moves a rating: Elo, `score` 1 for a win, ½ for a draw, 0 for a loss. */
export const battleDelta = (mine: number, theirs: number, score: 0 | 0.5 | 1): number => Math.round(K * (score - 1 / (1 + 10 ** ((theirs - mine) / 400))));

/**
 * How far apart the ratings of two learners who are put together may be: near at first, and after half a minute's wait
 * anyone. `waited`: the seconds the one who has waited longer has.
 */
export const battleReach = (waited: number): number => (waited >= 30 ? Number.POSITIVE_INFINITY : 100 + 50 * Math.floor(waited / 5));

/** A try: how many tests passed before the first that did not, and the seconds since the problem opened. */
export interface BattleTry {
  readonly at: number;
  readonly passed: number;
}

/** A number in [0, 1) that is always the same for the same words (FNV-1a). */
function chance(words: string): number {
  let h = 2166136261;
  for (let i = 0; i < words.length; i++) h = Math.imul(h ^ words.charCodeAt(i), 16777619);
  h ^= h >>> 13;
  h = Math.imul(h, 0x5bd1e995);
  return ((h ^ (h >>> 15)) >>> 0) / 2 ** 32;
}

/** The part of the clock the computer needs, by its pace: a relaxed one does not finish every time. */
const NEEDS: Readonly<Record<BattlePace, readonly [number, number]>> = { relaxed: [0.85, 1.25], steady: [0.55, 0.85], fast: [0.3, 0.5] };

/**
 * The computer's tries in a battle, worked out from the battle's id: the same whenever and wherever it is asked for. It
 * writes no code: it passes more tests each time, and all of them at its last, if that is inside the clock.
 */
export function computerTries(battleId: string, pace: BattlePace, minutes: number, tests: number): readonly BattleTry[] {
  const seconds = minutes * 60;
  const [low, high] = NEEDS[pace];
  const last = seconds * (low + (high - low) * chance(`${battleId}:last`));
  const before = tests < 3 ? 1 : 2 + Math.floor(chance(`${battleId}:tries`) * 2);
  const tries: BattleTry[] = [];
  for (let i = 1; i <= before; i++) {
    const at = last * (0.25 + (0.6 * i) / (before + 1) + 0.12 * chance(`${battleId}:at:${i}`));
    const share = 0.1 + (0.75 * i) / (before + 1) + 0.12 * (chance(`${battleId}:n:${i}`) - 0.5);
    tries.push({ at: Math.round(at), passed: Math.min(tests - 1, Math.max(tries.at(-1)?.passed ?? 0, Math.floor(tests * share))) });
  }
  tries.push({ at: Math.round(last), passed: tests });
  return tries.filter((t) => t.at < seconds);
}

/** What one side has done, for `battleOutcome`. */
export interface BattleStanding {
  /** When it passed every test, as milliseconds; null if it has not. */
  readonly solvedAt: number | null;
  /** The most tests passed in one try. */
  readonly best: number;
  /** When a try of theirs that has no verdict yet came in, the oldest first; null for none. */
  readonly pendingAt: number | null;
  readonly quitAt: number | null;
  /** When their page last asked; null for the computer, which is always there. */
  readonly seenAt: number | null;
}
export type BattleEnd = "solved" | "time" | "quit" | "away";
export interface BattleOutcome {
  /** 0 for a draw. */
  readonly winner: 0 | 1 | 2;
  readonly by: BattleEnd;
  /** When it ended, as milliseconds. */
  readonly at: number;
}

/**
 * How a running battle has come out by `now`, or null while it goes on. The first to pass every test wins, by when the
 * code came in: while an earlier try of the other one is still with the judge, nobody has won. When time is up, more
 * tests passed wins and as many is a draw. One who gives up, or is not heard from for BATTLE_AWAY_S while the other one
 * is there, has lost.
 */
export function battleOutcome(sides: readonly [BattleStanding, BattleStanding], clock: { readonly startsAt: number; readonly endsAt: number }, now: number): BattleOutcome | null {
  const [a, b] = sides;
  const solved = (s: BattleStanding) => s.solvedAt ?? Number.POSITIVE_INFINITY;
  const first = Math.min(solved(a), solved(b));
  const quit = Math.min(a.quitAt ?? Number.POSITIVE_INFINITY, b.quitAt ?? Number.POSITIVE_INFINITY);
  if (first !== Number.POSITIVE_INFINITY && first <= quit) {
    const winner = solved(a) <= solved(b) ? 1 : 2;
    const other = winner === 1 ? b : a;
    // The other one's code came in before: it may have passed too.
    if (other.pendingAt !== null && other.pendingAt < first) return null;
    return { winner, by: "solved", at: first };
  }
  if (quit !== Number.POSITIVE_INFINITY) return { winner: a.quitAt === quit ? 2 : 1, by: "quit", at: quit };
  if (now >= clock.endsAt) {
    if (a.pendingAt !== null || b.pendingAt !== null) return null;
    return { winner: a.best > b.best ? 1 : a.best < b.best ? 2 : 0, by: "time", at: clock.endsAt };
  }
  // Counted from the start: nobody has left before the problem opened.
  const goneAt = (s: BattleStanding) => (s.seenAt === null ? Number.POSITIVE_INFINITY : Math.max(s.seenAt, clock.startsAt) + BATTLE_AWAY_S * 1000);
  const [goneA, goneB] = [goneAt(a) <= now, goneAt(b) <= now];
  if (goneA !== goneB) {
    const gone = goneA ? a : b;
    if (gone.pendingAt !== null) return null;
    return { winner: goneA ? 2 : 1, by: "away", at: goneAt(gone) };
  }
  return null;
}

/* ---------------- what the API answers ---------------- */

/** One side, as the learner who asks may see it. */
export interface BattleSideView {
  readonly name: string;
  readonly computer: boolean;
  /** Their battle rating as it started; null for the computer. */
  readonly rating: number | null;
  /** What this battle did to it; null for one that is not rated, or not over. */
  readonly change: number | null;
  /** Their tries that have a verdict, oldest first. */
  readonly tries: readonly BattleTry[];
  /** The most tests passed in one try. */
  readonly best: number;
  /** A try of theirs is with the judge. */
  readonly checking: boolean;
  /** Seconds until they count as gone, once they have not been heard from for a while; null while they are there. */
  readonly awayFor: number | null;
  /** What they said last (BATTLE_WORDS), and when; null once it is old. */
  readonly said: { readonly words: number; readonly at: string } | null;
}

export interface BattleResult {
  readonly outcome: "won" | "lost" | "draw";
  readonly by: BattleEnd;
  /** Seconds from the problem opening to the end. */
  readonly seconds: number;
}

/** The codes once both would swap them, or how that stands. Null against the computer and until it is over. */
export interface BattleSwap {
  readonly mine: boolean;
  readonly theirs: boolean;
  /** Theirs, the try that did best; null until both would swap, and where they submitted nothing. */
  readonly code: { readonly language: string | null; readonly answer: string } | null;
}

export interface BattleView {
  readonly id: string;
  readonly kind: BattleKind;
  /** `ready`: both are there and the problem opens at `startsAt`. */
  readonly state: "waiting" | "ready" | "running" | "over" | "cancelled";
  /** The battle to go on to instead: another learner who waited was found. */
  readonly movedTo: string | null;
  readonly topic: string | null;
  readonly level: BattleLevel;
  readonly minutes: number;
  readonly pace: BattlePace | null;
  /** The friend's link's code, for the learner who made it. */
  readonly code: string | null;
  readonly createdAt: string;
  readonly startsAt: string | null;
  readonly endsAt: string | null;
  readonly now: string;
  /** Its problem, from the moment it opens. */
  readonly problem: { readonly slug: string; readonly title: string } | null;
  /** How many tests it has; 0 until it is known. Not named `tests`: no answer to a learner has that name (openapi.test.ts). */
  readonly total: number;
  readonly me: BattleSideView;
  readonly them: BattleSideView | null;
  /** When my Submit opens again after a try that did not pass; null while it is open. */
  readonly submitOpensAt: string | null;
  readonly result: BattleResult | null;
  readonly swap: BattleSwap | null;
  /** A rematch one of us asked for: its link's code, and whether I did. */
  readonly rematch: { readonly code: string; readonly id: string; readonly mine: boolean } | null;
}

/** One of my battles that is over, as the list shows it. */
export interface BattleRow {
  readonly id: string;
  readonly kind: BattleKind;
  readonly them: string;
  readonly problem: string;
  readonly level: BattleLevel;
  readonly outcome: BattleResult["outcome"];
  readonly change: number | null;
  readonly mine: number;
  readonly theirs: number;
  readonly total: number;
  readonly at: string;
}

/** Somebody who waits for an opponent now. */
export interface BattleOpen {
  readonly id: string;
  readonly name: string;
  readonly rating: number;
  readonly topic: string | null;
  readonly level: BattleLevel;
  readonly minutes: number;
}

export interface BattleLobby {
  /** Null for a visitor who has not signed in. */
  readonly me: {
    /** What others read. */
    readonly name: string;
    /** It is their public username; else a name of numbers made for them. */
    readonly named: boolean;
    readonly rating: number;
    readonly rated: number;
    readonly won: number;
    readonly lost: number;
    readonly drawn: number;
    /** The rating after each rated battle, oldest first, at most 30. */
    readonly history: readonly number[];
  } | null;
  /** What a battle may be on, with how many problems each level has. The first is any topic (`name` null). */
  readonly topics: readonly { readonly name: string | null; readonly easy: number; readonly medium: number; readonly hard: number }[];
  /** The battle I am in: it waits or runs. */
  readonly mine: { readonly id: string; readonly state: "waiting" | "ready" | "running"; readonly them: string | null } | null;
  readonly waiting: readonly BattleOpen[];
  readonly recent: readonly BattleRow[];
  /** A proctored contest runs: nobody starts a battle until it is over. */
  readonly closed: boolean;
}

/** What a friend's link opens on. */
export interface BattleInvite {
  readonly from: string;
  readonly topic: string | null;
  readonly level: BattleLevel;
  readonly minutes: number;
  /** `open`: may be accepted; `mine`: I made it; `gone`: taken, called off or too old. */
  readonly state: "open" | "mine" | "gone";
  /** The battle, for one of its two. */
  readonly id: string | null;
}
