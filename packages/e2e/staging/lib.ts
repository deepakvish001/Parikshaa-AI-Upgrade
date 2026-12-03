import { expect, test, type Page, type TestInfo } from "@playwright/test";

/**
 * What every staging acceptance spec shares (docs/learn/launch/STAGING-ACCEPTANCE.md):
 * where staging is, how to reach its API through the browser, and how a check
 * reports its numbers.
 *
 * The suite only reads, except where a spec says otherwise: T0's sign-in probe
 * (failed sign-ins for an address that cannot exist) and T3 (a new learner and
 * judged submissions), which run only when asked (STAGING_XFF_PROBE=1, STAGING_T3=1),
 * and T4's signed-in AI check, which signs the given learner in and out again
 * (a session) only when STAGING_LEARNER_EMAIL and _PASSWORD are set.
 *
 * Requests go from a page on the site itself (`fetch` in the browser), not from
 * Node: Vercel may put a browser check in front of the site, and a real browser
 * passes it where a bare HTTP client is turned away.
 */

const env = (name: string): string => process.env[name] ?? "";

/** The site: pages and, under /api, the API (through Vercel). */
export const BASE = (env("STAGING_URL") || "https://staging.parikshaa.org").replace(/\/+$/, "");
/** The API's own machine, which answers only through Vercel (403 when called directly). */
export const API_ORIGIN = (env("STAGING_API_ORIGIN") || `https://api.${new URL(BASE).host}`).replace(/\/+$/, "");
/** The practice site and course under test. */
export const SITE = env("STAGING_SITE") || "demo";
export const TRACK = env("STAGING_TRACK") || "dsa-cp";
/** The commit staging should run (main's HEAD); empty: only checked to be a commit, and the same on both sides. */
export const EXPECT_SHA = env("STAGING_EXPECT_SHA");
/** Picks the pages T2 renders and T3 judges; the same seed picks the same ones. Default: today's date in IST. */
export const SEED = env("STAGING_SEED") || new Date(Date.now() + 5.5 * 3_600_000).toISOString().slice(0, 10);
/** Requests the catalogue sweep keeps in flight at once: staging's API is one small machine. */
export const CONCURRENCY = Math.max(1, Number.parseInt(env("STAGING_CONCURRENCY") || "6", 10));

/** A page counts as loaded within this (§9, T2). */
export const LOAD_BUDGET_MS = 4_000;

export interface Fetched {
  readonly status: number;
  readonly ms: number;
  readonly text: string;
  readonly contentType: string;
  /** The Retry-After header, when the answer has one (a 503 from a busy judge). */
  readonly retryAfter: string | null;
}

/**
 * Open a page on the site that can then fetch from it: /api/health, the
 * cheapest. If Vercel answers with its browser check first, the check's own
 * script sets a cookie and reloads; this waits until the API answers.
 */
export async function onSite(page: Page): Promise<void> {
  await page.goto(`${BASE}/api/health`, { waitUntil: "load" });
  await expect
    .poll(
      async () =>
        page.evaluate(async () => {
          try {
            const r = await fetch("/api/health", { cache: "no-store" });
            return r.ok && (r.headers.get("content-type") ?? "").includes("json");
          } catch {
            return false;
          }
        }),
      { timeout: 60_000, intervals: [500, 1000, 2000] },
    )
    .toBe(true);
}

/** One request from the page, as the browser makes it; a network failure is status 0. */
export async function fetchIn(page: Page, path: string, init: { method?: string; headers?: Record<string, string>; body?: string } = {}): Promise<Fetched> {
  return page.evaluate(
    async ([url, options]) => {
      const start = performance.now();
      try {
        const r = await fetch(url, { cache: "no-store", ...options });
        const text = await r.text();
        return { status: r.status, ms: performance.now() - start, text, contentType: r.headers.get("content-type") ?? "", retryAfter: r.headers.get("retry-after") };
      } catch (error) {
        return { status: 0, ms: performance.now() - start, text: String(error), contentType: "", retryAfter: null };
      }
    },
    [path, init] as const,
  );
}

/** A JSON answer, with a few tries on a network failure or a 502/503/504 (never on a 4xx). */
export async function getJson<T>(page: Page, path: string): Promise<{ status: number; ms: number; body: T | null }> {
  let last: Fetched | null = null;
  for (let attempt = 0; attempt < 3; attempt += 1) {
    last = await fetchIn(page, path);
    if (last.status !== 0 && last.status < 502) break;
    await page.waitForTimeout(1_000 * (attempt + 1));
  }
  const got = last!;
  let body: T | null = null;
  if (got.contentType.includes("json")) {
    try {
      body = JSON.parse(got.text) as T;
    } catch {
      body = null;
    }
  }
  return { status: got.status, ms: got.ms, body };
}

/** The API's path for this site, e.g. `api("/problems/x")` = `/api/practice/demo/problems/x`. */
export const api = (path: string): string => `/api/practice/${SITE}${path}`;

/**
 * A number for the report (staging/reporter.ts gathers them into the run's
 * summary and the STAGING-ACCEPTANCE.md row): `metric("items", 1990)`.
 */
export function metric(name: string, value: number | string, info: TestInfo = test.info()): void {
  info.annotations.push({ type: "metric", description: `${name}=${String(value)}` });
}

/** Something the run found that a person should read, pass or fail (a list, capped so the report stays short). */
export function finding(text: string, info: TestInfo = test.info()): void {
  info.annotations.push({ type: "finding", description: text.length > 600 ? `${text.slice(0, 600)}…` : text });
}

/** Up to `limit` lines of a list, with how many more there were. */
export function sample(lines: readonly string[], limit = 15): string {
  return lines.length <= limit ? lines.join("\n") : `${lines.slice(0, limit).join("\n")}\n… and ${lines.length - limit} more`;
}

/** Map `items` with at most `limit` running at once, in order. */
export async function pool<T, R>(items: readonly T[], limit: number, work: (item: T, index: number) => Promise<R>): Promise<R[]> {
  const out: R[] = new Array<R>(items.length);
  let next = 0;
  const lanes = Array.from({ length: Math.min(limit, items.length) }, async () => {
    while (next < items.length) {
      const index = next;
      next += 1;
      out[index] = await work(items[index]!, index);
    }
  });
  await Promise.all(lanes);
  return out;
}

/** Whether a spec that writes to staging was asked for (they never run by default). */
export const asked = (name: "STAGING_T3" | "STAGING_XFF_PROBE"): boolean => env(name) === "1";

/** A commit id: what /api/health's `sha` and the pages' build meta hold. */
export const COMMIT = /^[0-9a-f]{7,40}$/;

/**
 * Words that mark Hinglish (or Hindi in Latin letters) in the site's own
 * words, its chrome: the UI is English only (owner, 3 Dec, decision 5), while a
 * lesson or problem may be read in Hinglish. Text inside `[data-content]` (the
 * content, lane 1C marks it), code and hidden elements is not counted. Chosen
 * so that no English UI word or Indian place name is among them ("band", "tab",
 * "mere" are left out, and so is "bina": Bina Junction is a station, in an
 * English problem's title).
 */
export const HINGLISH_WORDS: readonly string[] = [
  "aaj", "aap", "aapka", "aapki", "aapke", "abhi", "adhoora", "agla", "agle", "agli", "apna", "apne", "apni", "aur", "baad", "baaki",
  "badlo", "bhasha", "bhi", "chahiye", "chalao", "chalo", "chhota", "chhupao", "dekho", "dobara", "galat", "gaya", "gayi",
  "hai", "hain", "hatao", "hua", "hui", "jaari", "jawab", "jodo", "kaam", "kaise", "karein", "karo", "khojo", "kholo", "khula",
  "kijiye", "kitna", "kitne", "koi", "kuch", "kya", "kyun", "lekin", "likho", "liye", "mera", "meri", "milega", "mushkil",
  "nahi", "nahin", "nateeja", "naya", "nayi", "padho", "pehle", "phir", "pichhla", "poochho", "poora", "puchho", "raha",
  "rahi", "sabhi", "sahi", "samjho", "sawaal", "seekho", "shabd", "shuru", "sirf", "taiyari", "vikalp", "wala", "wali",
  "wapas", "yahan", "zyada",
];

const hinglishWord = (): RegExp => new RegExp(`(?<![\\p{L}\\p{N}])(${HINGLISH_WORDS.join("|")})(?![\\p{L}\\p{N}])`, "iu");

/**
 * The Hinglish words in a page's chrome: its visible text and its labels
 * (aria-label, title, placeholder) outside `[data-content]`, code, the code
 * editor and anything hidden, and with the course's own titles taken out
 * (`titles`, sample.ts readRepo: a lesson's Hinglish title in the side bar or
 * the next-lesson link is content, wherever it sits). Each word with how
 * often, most first.
 */
export async function chromeHinglish(page: Page, titles: readonly string[] = []): Promise<{ word: string; count: number; sample: string }[]> {
  // Only a title with a listed word in it can be mistaken for the UI's: the rest need not go to the page.
  const word = hinglishWord();
  const content = titles.filter((t) => word.test(t)).sort((a, b) => b.length - a.length);
  return page.evaluate(([words, content]) => {
    const re = new RegExp(`(?<![\\p{L}\\p{N}])(${words.join("|")})(?![\\p{L}\\p{N}])`, "giu");
    // Content, code (the editor's starter code is the author's, comments and all) and anything not shown.
    const skip = "[data-content], code, pre, .cm-editor, [contenteditable='true'], textarea, script, style, noscript, [hidden], [aria-hidden='true']";
    const found = new Map<string, { count: number; sample: string }>();
    const count = (raw: string) => {
      re.lastIndex = 0;
      if (!re.test(raw)) return;
      let text = raw;
      for (const t of content) if (text.includes(t)) text = text.split(t).join(" ");
      for (const m of text.matchAll(re)) {
        const word = m[0].toLowerCase();
        const seen = found.get(word);
        if (seen === undefined) found.set(word, { count: 1, sample: raw.trim().slice(0, 80) });
        else seen.count += 1;
      }
    };
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    for (let node = walker.nextNode(); node !== null; node = walker.nextNode()) {
      const el = node.parentElement;
      if (el === null || el.closest(skip) !== null) continue;
      const style = getComputedStyle(el);
      if (style.display === "none" || style.visibility === "hidden") continue;
      count(node.textContent ?? "");
    }
    for (const el of document.querySelectorAll("[aria-label], [title], [placeholder]")) {
      if (el.closest(skip) !== null) continue;
      for (const name of ["aria-label", "title", "placeholder"]) count(el.getAttribute(name) ?? "");
    }
    return [...found].map(([word, v]) => ({ word, ...v })).sort((a, b) => b.count - a.count);
  }, [HINGLISH_WORDS, content] as const);
}
