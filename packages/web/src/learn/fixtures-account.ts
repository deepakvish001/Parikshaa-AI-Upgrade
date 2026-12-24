import type { LiveOutage } from "@parikshaa/core/browser";
import type { AccountOverview, HelpIndex, HelpPage, Report, ReportThread, SavedPreferences, Sessions } from "./api-account.ts";
import type { Handler } from "./fake-api.tsx";

/** Lane E's answers in the tests' fake API (docs/learn/launch/tp-all/SEAM.md): `"GET /practice/demo/…"`. fake-api.tsx spreads them in. */

export const OVERVIEW: AccountOverview = { name: "Aarav Sharma", email: "aarav@example.com", emailVerified: true, createdAt: "2026-10-01T06:00:00.000Z", hasPassword: true };

export const PREFERENCES: SavedPreferences = {
  preferences: { theme: "dark", textLang: null, codeLang: null, editor: { fontSize: 14, tabSize: null, font: "learn", colours: "page" }, hideDifficulty: false, hideCompanies: false },
  updatedAt: "2026-12-20T06:00:00.000Z",
};

const S1 = "a".repeat(32);
const S2 = "b".repeat(32);
/** As a site with no sign-in history gives them: no device, no method. */
export const SESSIONS: Sessions = {
  sessions: [
    { id: S1, current: true, startedAt: "2026-12-22T05:00:00.000Z", expiresAt: "2027-01-22T05:00:00.000Z", device: null, method: null },
    { id: S2, current: false, startedAt: "2026-12-20T14:30:00.000Z", expiresAt: "2027-01-20T14:30:00.000Z", device: null, method: null },
  ],
  history: null,
  historyDays: 90,
};
export const SESSIONS_KNOWN: Sessions = {
  sessions: [
    { ...SESSIONS.sessions[0]!, device: "Chrome on Windows", method: "password" },
    { ...SESSIONS.sessions[1]!, device: "Chrome on Android", method: "google" },
  ],
  history: [
    { id: S1, current: true, device: "Chrome on Windows", method: "password", at: "2026-12-22T05:00:00.000Z", end: "active", sameNetwork: true },
    { id: S2, current: false, device: "Chrome on Android", method: "google", at: "2026-12-20T14:30:00.000Z", end: "active", sameNetwork: false },
    { id: "c".repeat(32), current: false, device: "Safari on iPhone", method: "password", at: "2026-12-18T14:30:00.000Z", end: "removed", sameNetwork: false },
  ],
  historyDays: 90,
};

export const REPORTS: readonly Report[] = [
  { id: "rep-1", kind: "problem", ref: { id: "p1", slug: "pair-sum", title: "Pair with target sum" }, topic: "tests", body: "Test 4 expects 3 but the statement says 4.", status: "in_progress", createdAt: "2026-12-20T06:00:00.000Z", updatedAt: "2026-12-21T06:00:00.000Z", unread: true },
  { id: "rep-2", kind: "other", ref: null, topic: "display", body: "The menu covers the page on my phone.", status: "fixed", createdAt: "2026-12-10T06:00:00.000Z", updatedAt: "2026-12-12T06:00:00.000Z", unread: false },
];
export const THREAD: ReportThread = { report: REPORTS[0]!, messages: [{ id: "m1", author: "staff", body: "Thank you. The statement was wrong; we are changing it.", at: "2026-12-21T06:00:00.000Z" }] };

export const HELP: HelpIndex = {
  categories: [
    { slug: "running-code", title: "Running code", icon: "code", count: 2 },
    { slug: "your-account", title: "Your account", icon: "account", count: 1 },
  ],
  articles: [
    { slug: "code-does-not-run", title: "Run or Submit does nothing", kind: "fix", category: "running-code" },
    { slug: "what-the-verdicts-mean", title: "What the results of a submission mean", kind: "guide", category: "running-code" },
    { slug: "download-my-data", title: "Download my data", kind: "guide", category: "your-account" },
  ],
};
export const HELP_PAGE: HelpPage = {
  slug: "code-does-not-run",
  kind: "fix",
  title: "Run or Submit does nothing",
  body: "1. Look at the top of the page.\n2. Reload it.",
  textLanguage: "en",
  textLanguages: ["en", "hi-Latn"],
  category: { slug: "running-code", title: "Running code" },
  updatedAt: "2026-12-20T06:00:00.000Z",
  more: [{ slug: "what-the-verdicts-mean", title: "What the results of a submission mean" }],
};
export const HELP_PAGE_HG: Partial<HelpPage> = { title: "Run ya Submit dabane par kuch nahi hota", body: "1. Page ke upar dekho.\n2. Reload karo.", textLanguage: "hi-Latn" };

export const OUTAGE: LiveOutage = { id: "o1", level: "slow", title: "Running code is slow", body: "Your code waits longer than usual. Nothing you wrote is lost.", startedAt: "2026-12-23T05:00:00.000Z", updatedAt: "2026-12-23T05:20:00.000Z", fixedAt: null };

const hinglish = (url: URL) => url.searchParams.get("textLang") === "hi-Latn";
export const ACCOUNT_ROUTES: Readonly<Record<string, Handler>> = {
  "GET /practice/demo/account": () => ({ body: OVERVIEW }),
  "GET /practice/demo/account/preferences": () => ({ body: PREFERENCES }),
  "GET /practice/demo/account/sessions": () => ({ body: SESSIONS }),
  "GET /practice/demo/orders": () => ({ body: { orders: [] } }),
  "GET /practice/demo/reminders": () => ({ body: { enabled: false, hour: 19, email: true, push: false, devices: 0 } }),
  "GET /practice/demo/reports": () => ({ body: { reports: REPORTS } }),
  "GET /practice/demo/reports/rep-1": () => ({ body: THREAD }),
  "POST /practice/demo/reports/rep-1/seen": () => ({ body: { ok: true } }),
  "GET /practice/demo/help": (url) => {
    const q = url.searchParams.get("q") ?? "";
    return { body: q === "" ? HELP : { ...HELP, articles: HELP.articles.filter((a) => a.title.toLowerCase().includes(q.toLowerCase())) } };
  },
  "GET /practice/demo/help/code-does-not-run": (url) => ({ body: hinglish(url) ? { ...HELP_PAGE, ...HELP_PAGE_HG } : HELP_PAGE }),
  "GET /practice/demo/outages": () => ({ body: { outages: [] } }),
};
