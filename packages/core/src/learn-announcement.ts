/**
 * Learn's announcements (TUF-PARITY-PLAN §2 item 4, §4 TP0, migration 0098): one quiet line at the top of Learn's
 * pages, written by staff in the console in three languages (English, Hinglish, Hindi; the Tri pattern), shown
 * between a start and an end, to everyone or only to signed-in learners, and closable by a learner when staff allow.
 *
 * - English is required; Hinglish and Hindi may be left empty, and are then flagged as missing (`missingLanguages`)
 *   and read in English (`announcementIn`).
 * - A link is optional: an address on this site (`/…`) or an https address, with its words in the same three
 *   languages.
 * - Several may be live at once; Learn shows one (`liveAnnouncement`): the one that started last.
 *
 * Pure and shared: the API checks and serves them, the console edits them, Learn reads them.
 */

export const ANNOUNCEMENT_LANGS = ["en", "hg", "hi"] as const;
export type AnnouncementLang = (typeof ANNOUNCEMENT_LANGS)[number];

/** The words in each language; "" where a language is not written yet (English never). */
export type AnnouncementText = Readonly<Record<AnnouncementLang, string>>;

/** all: anyone who opens Learn, signed in or not. signed_in: only a signed-in learner. */
export const ANNOUNCEMENT_AUDIENCES = ["all", "signed_in"] as const;
export type AnnouncementAudience = (typeof ANNOUNCEMENT_AUDIENCES)[number];

export interface AnnouncementLink {
  /** `/practice/…` on this site, or an https address. */
  readonly href: string;
  readonly label: AnnouncementText;
}

/** What staff write. */
export interface AnnouncementDraft {
  readonly text: AnnouncementText;
  readonly link: AnnouncementLink | null;
  /** ISO time; null: from when it is turned on. */
  readonly startsAt: string | null;
  /** ISO time; null: until it is turned off. */
  readonly endsAt: string | null;
  readonly audience: AnnouncementAudience;
  /** A learner may close it; closed, it stays closed for them. */
  readonly dismissible: boolean;
  /** Off: kept, but not shown to anyone. */
  readonly enabled: boolean;
}

/** As stored and served to staff. */
export interface Announcement extends AnnouncementDraft {
  readonly id: string;
  /** Bumped by every save; a save names the version it read. */
  readonly version: number;
  readonly updatedBy: string;
  readonly updatedAt: string;
  /** When it was written; one with no start counts from here, so a later fix to its words does not move it ahead. */
  readonly createdAt: string;
}

/** What Learn is sent: no who-saved-it, no schedule beyond its end. */
export interface LiveAnnouncement {
  readonly id: string;
  readonly text: AnnouncementText;
  readonly link: AnnouncementLink | null;
  readonly dismissible: boolean;
  readonly endsAt: string | null;
}

export const ANNOUNCEMENT_LIMITS = {
  text: 240,
  label: 40,
  href: 500,
  /** Announcements kept per site, live or not. */
  perSite: 50,
} as const;

export const EMPTY_ANNOUNCEMENT_TEXT: AnnouncementText = { en: "", hg: "", hi: "" };

export const EMPTY_ANNOUNCEMENT: AnnouncementDraft = {
  text: EMPTY_ANNOUNCEMENT_TEXT,
  link: null,
  startsAt: null,
  endsAt: null,
  audience: "all",
  dismissible: true,
  enabled: true,
};

const isRecord = (value: unknown): value is Record<string, unknown> => typeof value === "object" && value !== null && !Array.isArray(value);
const isTime = (value: unknown): value is string => typeof value === "string" && value.length <= 40 && !Number.isNaN(Date.parse(value));
const hasControl = (value: string) => /[\u0000-\u0008\u000b-\u001f\u007f]/.test(value);
// Only a path on this site or https: never javascript:, data: or a protocol-relative `//host` (nor `/\\host`, which
// browsers read as `//host`).
const isHref = (value: string) => (/^\/(?![/\\])[^\s]*$/.test(value) || /^https:\/\/[^\s/]+[^\s]*$/.test(value)) && value.length <= ANNOUNCEMENT_LIMITS.href;

function textProblems(field: string, value: unknown, max: number): string[] {
  if (!isRecord(value)) return [`${field}: English, Hinglish and Hindi`];
  const problems: string[] = [];
  for (const lang of ANNOUNCEMENT_LANGS) {
    const words = value[lang];
    if (typeof words !== "string") problems.push(`${field}.${lang}: words (or empty)`);
    else if (words.length > max) problems.push(`${field}.${lang}: at most ${max} characters`);
    else if (hasControl(words)) problems.push(`${field}.${lang}: one line of plain text`);
  }
  if (typeof value["en"] === "string" && value["en"].trim() === "") problems.push(`${field}.en: English is required`);
  return problems;
}

/** What is wrong with an announcement a person saves, in words the console shows; empty when it is right. */
export function announcementProblems(input: unknown): readonly string[] {
  if (!isRecord(input)) return ["The announcement is not an object"];
  const problems = textProblems("text", input["text"], ANNOUNCEMENT_LIMITS.text);
  const link = input["link"];
  if (link !== null) {
    if (!isRecord(link)) problems.push("link: an address and its words, or none");
    else {
      if (typeof link["href"] !== "string" || !isHref(link["href"])) problems.push("link.href: an address on this site (/…) or https://…");
      problems.push(...textProblems("link.label", link["label"], ANNOUNCEMENT_LIMITS.label));
    }
  }
  const starts = input["startsAt"];
  const ends = input["endsAt"];
  if (starts !== null && !isTime(starts)) problems.push("startsAt: a time, or none");
  if (ends !== null && !isTime(ends)) problems.push("endsAt: a time, or none");
  if (isTime(starts) && isTime(ends) && Date.parse(ends) <= Date.parse(starts)) problems.push("endsAt: after it starts");
  if (typeof input["audience"] !== "string" || !(ANNOUNCEMENT_AUDIENCES as readonly string[]).includes(input["audience"])) problems.push("audience: all or signed_in");
  if (typeof input["dismissible"] !== "boolean") problems.push("dismissible: yes or no");
  if (typeof input["enabled"] !== "boolean") problems.push("enabled: on or off");
  return problems;
}

const trimText = (text: AnnouncementText): AnnouncementText => ({ en: text.en.trim(), hg: text.hg.trim(), hi: text.hi.trim() });

/** A checked draft (announcementProblems is empty) as it is kept: words trimmed, times as ISO, nothing extra. */
export function cleanAnnouncement(input: AnnouncementDraft): AnnouncementDraft {
  return {
    text: trimText(input.text),
    link: input.link === null ? null : { href: input.link.href.trim(), label: trimText(input.link.label) },
    startsAt: input.startsAt === null ? null : new Date(input.startsAt).toISOString(),
    endsAt: input.endsAt === null ? null : new Date(input.endsAt).toISOString(),
    audience: input.audience,
    dismissible: input.dismissible,
    enabled: input.enabled,
  };
}

/** The languages not written yet (Hinglish, Hindi): its words, or its link's words, are empty. */
export function missingLanguages(a: Pick<AnnouncementDraft, "text" | "link">): readonly AnnouncementLang[] {
  return ANNOUNCEMENT_LANGS.filter((lang) => a.text[lang].trim() === "" || (a.link !== null && a.link.label[lang].trim() === ""));
}

/** Where it stands at `now`: off, waiting to start, showing, or over. */
export type AnnouncementPhase = "off" | "scheduled" | "live" | "ended";

export function announcementPhase(a: Pick<AnnouncementDraft, "enabled" | "startsAt" | "endsAt">, now: number): AnnouncementPhase {
  if (!a.enabled) return "off";
  if (a.endsAt !== null && Date.parse(a.endsAt) <= now) return "ended";
  if (a.startsAt !== null && Date.parse(a.startsAt) > now) return "scheduled";
  return "live";
}

/**
 * The one Learn shows: live at `now`, for this learner (signed in or not), not closed by them; of those, the one
 * that started last (one with no start counts from when it was written, not its last save). Null when none.
 */
export function liveAnnouncement(all: readonly Announcement[], now: number, signedIn: boolean, dismissed: ReadonlySet<string>): Announcement | null {
  const startOf = (a: Announcement) => (a.startsAt === null ? Date.parse(a.createdAt) : Date.parse(a.startsAt));
  let best: Announcement | null = null;
  for (const a of all) {
    if (announcementPhase(a, now) !== "live") continue;
    if (a.audience === "signed_in" && !signedIn) continue;
    if (a.dismissible && dismissed.has(a.id)) continue;
    if (best === null || startOf(a) > startOf(best) || (startOf(a) === startOf(best) && a.id > best.id)) best = a;
  }
  return best;
}

export const toLive = (a: Announcement): LiveAnnouncement => ({ id: a.id, text: a.text, link: a.link, dismissible: a.dismissible, endsAt: a.endsAt });

/** Its words in a language: that language's when written, else English; and which language they are in. */
export function announcementIn(text: AnnouncementText, lang: AnnouncementLang): { readonly words: string; readonly lang: AnnouncementLang } {
  const words = text[lang].trim();
  return words === "" ? { words: text.en, lang: "en" } : { words, lang };
}
