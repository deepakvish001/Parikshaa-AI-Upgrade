import type { BattleLevel } from "./learn-battles.js";

/**
 * Friends in Battles (docs/learn/BATTLES.md, "Dost"; migration 0171): the rules and shapes the API, the console and Learn
 * share. Two learners are friends once one asked and the other said yes. Friends see each other online, challenge each
 * other, and, where the site has it (`battleChat`) and both said they are 18 or older, write to each other. A client gets
 * the constants from `@parikshaa/core/friends` and the types from the browser barrel.
 */
export const FRIEND_LIMITS = {
  /** Friends, and requests that wait, for one learner. */
  friends: 200,
  asksOut: 30,
  message: 500,
  /** Messages are kept this long. */
  keepDays: 90,
  /** Messages answered at a time. */
  page: 40,
} as const;
/** "Online": their page asked for news this lately. */
export const FRIEND_ONLINE_S = 90;
/** The words a learner agrees to before the first message. */
export const CHAT_NOTICE_VERSION = 1;
export const FRIEND_REPORT_REASONS = ["personal_details", "rude", "spam", "other"] as const;
export type FriendReportReason = (typeof FRIEND_REPORT_REASONS)[number];

/** What is sent of what was typed: the ends trimmed, one form of each letter, no control marks; null when nothing is left or it is too long. */
export function messageText(typed: string): string | null {
  const text = typed
    .normalize("NFC")
    .replace(/\r\n?/g, "\n")
    .replace(/(?![\n\t])\p{Cc}|(?![\u200c\u200d])\p{Cf}/gu, "")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
  return text === "" || [...text].length > FRIEND_LIMITS.message ? null : text;
}

/** How I stand with somebody. `asked`: I asked them; `asks`: they asked me. */
export type FriendState = "me" | "none" | "asked" | "asks" | "friends" | "blocked";

/** Somebody, by the code others ask them by: never an account's id, name or address. */
export interface FriendPerson {
  readonly person: string;
  readonly name: string;
  readonly rating: number;
}

export interface Friend extends FriendPerson {
  readonly online: boolean;
  readonly unread: number;
  /** The last thing either wrote; null for none, or while the site has no messages. */
  readonly last: { readonly text: string; readonly mine: boolean; readonly at: string } | null;
  /** They may be written to: both agreed, and no moderator stopped either. */
  readonly chat: boolean;
}

export interface FriendsPage {
  readonly me: FriendPerson;
  readonly friends: readonly Friend[];
  readonly asks: readonly FriendPerson[];
  readonly asked: readonly FriendPerson[];
  readonly blocked: readonly FriendPerson[];
  /** `off`: the site has no messages; `agree`: I have not said yes to the words yet; `stopped`: a moderator stopped me. */
  readonly chat: "off" | "agree" | "on" | "stopped";
}

export interface FriendMessage {
  readonly id: string;
  readonly mine: boolean;
  readonly text: string;
  readonly at: string;
  readonly read: boolean;
}
export interface FriendTalk {
  readonly with: Friend;
  /** The newest last. */
  readonly messages: readonly FriendMessage[];
  /** There are older ones: ask again with the first one's id. */
  readonly more: boolean;
}

/** What is new for me here, asked by every page of Learn while I am signed in. */
export interface FriendsBell {
  readonly asks: number;
  readonly unread: number;
  /** A friend who waits for me now, the newest. */
  readonly invite: { readonly id: string; readonly code: string; readonly from: string; readonly topic: string | null; readonly level: BattleLevel; readonly minutes: number } | null;
}

export interface BattleBoardRow extends FriendPerson {
  readonly rank: number;
  readonly won: number;
  readonly lost: number;
  readonly drawn: number;
  readonly state: FriendState;
}
export interface BattleBoard {
  readonly rows: readonly BattleBoardRow[];
  readonly total: number;
  readonly page: number;
  readonly pages: number;
  /** My own place, wherever the page is; null until I have finished a battle against a learner. */
  readonly me: BattleBoardRow | null;
}

/** A reported message, as a moderator reads it. */
export interface FriendReport {
  readonly id: string;
  readonly reason: FriendReportReason;
  readonly text: string;
  readonly sentAt: string;
  readonly reportedAt: string;
  readonly against: { readonly id: string; readonly name: string; readonly stopped: boolean } | null;
  readonly reporter: { readonly id: string; readonly name: string } | null;
  readonly decision: "fine" | "stopped" | null;
  readonly decidedBy: string | null;
}
