/**
 * Account and help (TP5): the shapes and pure rules the API, the console and Learn share. Lane E's own file (migration 0104, 0105;
 * docs/learn/launch/tp-all/SEAM.md). A client gets its types only (browser.ts), so nothing here reaches the web's
 * first load.
 */

/* ---------------- preferences ---------------- */

/** What a learner chose in Preferences, kept with the account so every device follows it. */
export interface LearnerPreferences {
  /** null: Learn's own default (dark). */
  readonly theme: "dark" | "light" | null;
  /** The reading language of lessons and problems; null: not chosen, so English. */
  readonly textLang: "en" | "hi-Latn" | null;
  /** The code language lessons and the editor open in; null: not chosen. */
  readonly codeLang: "cpp" | "java" | null;
  readonly editor: {
    readonly fontSize: number;
    readonly tabSize: number | null;
    /** `learn`: Learn's own code font; `system`: the device's. */
    readonly font: (typeof PREFERENCE_EDITOR_FONTS)[number];
    /** `page`: the theme's own; `dark`: dark on the paper theme too. */
    readonly colours: (typeof PREFERENCE_EDITOR_COLOURS)[number];
  };
  readonly hideDifficulty: boolean;
  readonly hideCompanies: boolean;
}

export const DEFAULT_PREFERENCES: LearnerPreferences = {
  theme: null,
  textLang: null,
  codeLang: null,
  editor: { fontSize: 14, tabSize: null, font: "learn", colours: "page" },
  hideDifficulty: false,
  hideCompanies: false,
};

/** The sizes the editor offers (web learn/editor-tools.tsx). */
export const PREFERENCE_FONT_SIZES = [12, 13, 14, 15, 16, 18, 20] as const;
export const PREFERENCE_TAB_SIZES = [2, 4, 8] as const;
export const PREFERENCE_EDITOR_FONTS = ["learn", "system"] as const;
export const PREFERENCE_EDITOR_COLOURS = ["page", "dark"] as const;

const oneOf = <T>(value: unknown, of: readonly T[], fallback: T): T => (of.includes(value as T) ? (value as T) : fallback);

/** Whatever is stored, read as preferences: a field missing or not known takes its default. */
export function normalizePreferences(raw: unknown): LearnerPreferences {
  const r = (typeof raw === "object" && raw !== null ? raw : {}) as Record<string, unknown>;
  const editor = (typeof r["editor"] === "object" && r["editor"] !== null ? r["editor"] : {}) as Record<string, unknown>;
  return {
    theme: oneOf(r["theme"], ["dark", "light", null] as const, null),
    textLang: oneOf(r["textLang"], ["en", "hi-Latn", null] as const, null),
    codeLang: oneOf(r["codeLang"], ["cpp", "java", null] as const, null),
    editor: {
      fontSize: oneOf<number>(editor["fontSize"], PREFERENCE_FONT_SIZES, 14),
      tabSize: oneOf<number | null>(editor["tabSize"], [...PREFERENCE_TAB_SIZES, null], null),
      font: oneOf(editor["font"], PREFERENCE_EDITOR_FONTS, "learn"),
      colours: oneOf(editor["colours"], PREFERENCE_EDITOR_COLOURS, "page"),
    },
    hideDifficulty: r["hideDifficulty"] === true,
    hideCompanies: r["hideCompanies"] === true,
  };
}

/* ---------------- sign-ins ---------------- */

export const SIGN_IN_METHODS = ["password", "google", "signup", "jobs"] as const;
export type SignInMethod = (typeof SIGN_IN_METHODS)[number];

/** Days a sign-in's device is kept. */
export const SIGN_IN_RETENTION_DAYS = 90;

export type SignInEnd = "active" | "signed_out" | "removed" | "password_changed" | "new_sign_in" | "expired";

const BROWSERS: readonly (readonly [RegExp, string])[] = [
  [/\bEdg(?:e|A|iOS)?\//, "Edge"],
  [/\bOPR\/|\bOpera\b/, "Opera"],
  [/\bSamsungBrowser\//, "Samsung Internet"],
  [/\bFirefox\/|\bFxiOS\//, "Firefox"],
  [/\bChrome\/|\bCriOS\//, "Chrome"],
  [/\bSafari\//, "Safari"],
];
const SYSTEMS: readonly (readonly [RegExp, string])[] = [
  [/\biPhone\b/, "iPhone"],
  [/\biPad\b/, "iPad"],
  [/\bAndroid\b/, "Android"],
  [/\bWindows\b/, "Windows"],
  [/\bMac OS X\b|\bMacintosh\b/, "Mac"],
  [/\bCrOS\b/, "Chromebook"],
  [/\bLinux\b/, "Linux"],
];

/** A browser's own line about itself as a family only, "Chrome on Windows": no version, no model, nothing that tells two like devices apart. */
export function deviceFamily(userAgent: string | undefined): string {
  const ua = (userAgent ?? "").slice(0, 1000);
  const browser = BROWSERS.find(([is]) => is.test(ua))?.[1];
  const system = SYSTEMS.find(([is]) => is.test(ua))?.[1];
  if (browser === undefined && system === undefined) return "Unknown device";
  return browser === undefined ? system! : system === undefined ? browser : `${browser} on ${system}`;
}

/* ---------------- reports ---------------- */

export const REPORT_KINDS = ["problem", "lesson", "other"] as const;
export type ReportKind = (typeof REPORT_KINDS)[number];

/** What is wrong, in the learner's choice. */
export const REPORT_TOPICS = ["content", "tests", "code", "display", "account", "other"] as const;
export type ReportTopic = (typeof REPORT_TOPICS)[number];

export const REPORT_STATUSES = ["open", "in_progress", "fixed", "closed"] as const;
export type ReportStatus = (typeof REPORT_STATUSES)[number];
/** Still waiting on the team. */
export const REPORT_PENDING: readonly ReportStatus[] = ["open", "in_progress"];

export const REPORT_LIMITS = { body: 4000, minBody: 10, pendingPerLearner: 20, messages: 100, page: 200 } as const;

/* ---------------- help ---------------- */

export const HELP_ICONS = ["start", "code", "lesson", "account", "contest", "fix"] as const;
export type HelpIcon = (typeof HELP_ICONS)[number];
export const HELP_KINDS = ["guide", "fix"] as const;
/** `fix`: a troubleshooting answer (what to do when something does not work); `guide`: how something works. */
export type HelpKind = (typeof HELP_KINDS)[number];

/** Words in both of Learn's reading languages; `hg` may be empty, and then English is shown. */
export interface HelpWords {
  readonly en: string;
  readonly hg: string;
}

export const HELP_LIMITS = { title: 140, body: 20_000, keywords: 300, categories: 24, articles: 300, search: 80 } as const;
export const HELP_SLUG = /^[a-z0-9][a-z0-9-]{1,78}[a-z0-9]$/;

/** The words a search looks for: at most six, each at least two characters, without what LIKE would read as a pattern. */
export function searchWords(q: string): readonly string[] {
  return [...new Set(q.toLowerCase().normalize("NFKC").split(/[^\p{L}\p{N}+#]+/u).filter((w) => w.length >= 2))].slice(0, 6);
}

/* ---------------- the status notice ---------------- */

export const OUTAGE_LEVELS = ["notice", "slow", "down"] as const;
export type OutageLevel = (typeof OUTAGE_LEVELS)[number];
export const OUTAGE_LIMITS = { title: 120, body: 600, kept: 50 } as const;
/** How long a fixed one still shows, as "Fixed". */
export const OUTAGE_FIXED_SHOWN_MS = 60 * 60_000;

/** What a learner is shown: live, or fixed within the last hour. */
export interface LiveOutage {
  readonly id: string;
  readonly level: OutageLevel;
  readonly title: string;
  readonly body: string;
  readonly startedAt: string;
  readonly updatedAt: string;
  readonly fixedAt: string | null;
}
