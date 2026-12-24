import type { ReportStatus } from "./learn-account.js";

/**
 * Telling a learner that somebody answered (migration 0112): the help desk on their report, another person in a discussion
 * they wrote in, a moderator about what they posted, and a contest's editorials being out. Learn counts what is new; one
 * message by e-mail and browser push says it to someone who is away. Pure and shared by the API, the console and Learn.
 */
export const NOTICE_KINDS = ["help", "replies", "decisions", "editorials"] as const;
export type NoticeKind = (typeof NOTICE_KINDS)[number];
export const isNoticeKind = (value: unknown): value is NoticeKind => (NOTICE_KINDS as readonly unknown[]).includes(value);

/** What a learner has chosen before they choose: the answer to their own question, and nothing they did not ask for. */
export const DEFAULT_NOTICE_CHOICES: Readonly<Record<NoticeKind, boolean>> = { help: true, replies: false, decisions: false, editorials: false };

/** The site's side of it, in Learn's settings (learn-config.ts `notices`): which kinds go at all, and how many messages a learner may get in a day. */
export type NoticeSettings = Readonly<Record<NoticeKind, boolean>> & { readonly perDay: number };
export const DEFAULT_NOTICE_SETTINGS: NoticeSettings = { help: true, replies: true, decisions: true, editorials: true, perDay: 3 };
export const NOTICES_PER_DAY = { min: 1, max: 10 } as const;

export function readNoticeSettings(value: unknown, problems: string[]): NoticeSettings | null {
  if (typeof value !== "object" || value === null || Array.isArray(value)) {
    problems.push("notices: each kind on or off");
    return null;
  }
  const given = value as Record<string, unknown>;
  const before = problems.length;
  for (const kind of NOTICE_KINDS) if (typeof given[kind] !== "boolean") problems.push(`notices.${kind}: on or off`);
  const perDay = given["perDay"];
  const { min, max } = NOTICES_PER_DAY;
  if (typeof perDay !== "number" || !Number.isInteger(perDay) || perDay < min || perDay > max) problems.push(`notices.perDay: a whole number from ${min} to ${max}`);
  if (problems.length > before) return null;
  return { help: given["help"] === true, replies: given["replies"] === true, decisions: given["decisions"] === true, editorials: given["editorials"] === true, perDay: perDay as number };
}

/** A report's standing in the words My reports uses. */
export const REPORT_STATUS_WORDS: Readonly<Record<ReportStatus, string>> = { open: "Sent", in_progress: "Being looked at", fixed: "Fixed", closed: "Closed" };

const LINE_MAX = 140;

/**
 * A site or an e-mail address typed without "https://": mail programs make a link of these too, and one in our own message
 * would seem to be ours. Endings that are also words in code ("stack.top()") count only with a path after them.
 */
const LABELS = String.raw`(?<![\p{L}\p{N}.@-])(?!(?:System\.in|java\.(?:io|net))(?![\p{L}\p{N}-]))(?:[\p{L}\p{N}._%+-]{1,64}@)?(?:[\p{L}\p{N}-]{1,63}\.){1,6}`;
const SITE_ENDINGS = "com|net|org|in|io|co|dev|app|me|ai|xyz|info|biz|online|site|website|shop|tech|club|live|icu|vip|gg|ly|uk|ru|cn|eu|edu|gov";
const WORD_ENDINGS = "top|link|click|to|cc|tv|us|page|store|cloud|pro|space|fun|work|life|world|today";
const BARE_ADDRESS = new RegExp(`${LABELS}(?:(?:${SITE_ENDINGS})(?![\\p{L}\\p{N}-]|\\.[\\p{L}\\p{N}])(?:[/:?#][^\\s,;)]*)?|(?:${WORD_ENDINGS})/[^\\s,;)]+)`, "giu");

/**
 * The first line of a post or a reply, as plain words for a message: no Markdown marks, no address (a mail program would
 * make a link of it), nothing that turns the text around; null when it opens with code or says nothing.
 */
export function firstLine(markdown: string): string | null {
  for (const raw of markdown.split(/\r?\n/, 50)) {
    if (/^\s{0,3}(?:`{3}|~{3})/.test(raw)) return null;
    const line = raw
      .slice(0, 1000)
      .replace(/!?\[([^\][]{0,300})\]\([^()\s]{0,300}\)/g, "$1")
      .replace(/(?:https?:\/\/|www\.)\S+/gi, "(link)")
      .replace(BARE_ADDRESS, "(link)")
      .replace(/^\s*(?:#{1,6}\s+|>\s?|[-*+]\s+|\d{1,9}[.)]\s+)/, "")
      .replace(/[`*]/g, "")
      .replace(/\p{Cc}|(?![\u200c\u200d])\p{Cf}/gu, " ")
      .replace(/\s+/g, " ")
      .trim();
    if (!/[\p{L}\p{N}]/u.test(line)) continue;
    const letters = [...line];
    return letters.length <= LINE_MAX ? line : `${letters.slice(0, LINE_MAX - 1).join("").trimEnd()}…`;
  }
  return null;
}
