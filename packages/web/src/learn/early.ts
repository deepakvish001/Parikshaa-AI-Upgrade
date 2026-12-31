import { deviceStore, type FlagStore } from "./flag.ts";
import { FORGOT, RESET } from "./reset-link.ts";

/**
 * Learn's first reads, asked for the moment the page's script runs (tracker row 144): the site's settings and what
 * the address's screen reads, side by side with the screen's own code, not after it. Before this, a cold visit went
 * page → script → shell → (settings) → screen → its reads, a round trip each.
 *
 * It only starts requests early; it decides nothing and shows nothing. Each answer waits here until Learn's client
 * makes that very request (`takeEarly`, practice/client.ts `#request`: the same address and the same session), which
 * takes the answer in place of a request of its own, once. So everything that guards a read still does:
 *
 * - a screen the settings turn off is still not shown: nothing asks for its answer, and the shell drops it
 *   (`dropScreenEarly`) when it goes home. What is asked for early is only what its page asks, with the learner's session;
 * - a new session (signing in or out) never gets an answer given to another: the session must match, and any write
 *   (a solve, a tick, signing in) drops what is left, so an answer from before it is never shown after it;
 * - an answer nobody took in half a minute is given up. A request that failed to go is made again by the client.
 *
 * A guess that turns out wrong (the course Aaj follows, before this device knows the catalog) costs one unused
 * request, on a device's first visit only: later the kept settings and catalog say (data.tsx, catalog.ts).
 *
 * In the site's first download with flag.ts, so it imports nothing of Learn: the keys below are Learn's own, and
 * early.test.tsx holds them, and every address here, to what the pages really read.
 */

export const EARLY_FOR_MS = 30_000;
/** What a device that has not read the site's catalog yet guesses: the built-in catalog's (@parikshaa/core). */
export const EARLY_GUESS = { track: "dsa-cp", course: "track-cpp", sheet: "dsa-cp", hub: "learn" } as const;

interface Early {
  readonly token: string | null;
  readonly at: number;
  readonly answer: Promise<Response>;
  readonly stop: AbortController;
}

const waiting = new Map<string, Early>();
/** Gives up what nobody took: an answer left unread would hold its connection for as long as the page is open. */
let expiry: ReturnType<typeof setTimeout> | undefined;

const headersFor = (token: string | null): Record<string, string> => (token === null ? {} : { authorization: `Bearer ${token}` });

function ask(url: string, token: string | null): void {
  if (waiting.has(url)) return;
  const stop = new AbortController();
  const answer = fetch(url, { headers: headersFor(token), signal: stop.signal });
  // Nobody may ever take it: a failure is then nobody's.
  answer.catch(() => undefined);
  waiting.set(url, { token, at: Date.now(), answer, stop });
}

/** The answer already on its way for this request, taken once; undefined when there is none for this session (or it is too old). */
export function takeEarly(url: string, token: string | null): Promise<Response> | undefined {
  const early = waiting.get(url);
  if (early === undefined) return undefined;
  waiting.delete(url);
  // Another session's (it ended or began since) is nobody's now, as one that is too old.
  if (early.token !== token || Date.now() - early.at > EARLY_FOR_MS) {
    early.stop.abort();
    return undefined;
  }
  // It could not go (no network at that moment): asked again, as if it had never been.
  return early.answer.catch(() => fetch(url, { headers: headersFor(token) }));
}

/** The addresses still waiting to be taken (for the tests). */
export const earlyWaiting = (): readonly string[] => [...waiting.keys()];

/** Forget the answers not taken yet: every one (something was written), or those at the addresses `these` says. */
export function dropEarly(these: (url: string) => boolean = () => true): void {
  for (const [url, early] of waiting) {
    if (!these(url)) continue;
    early.stop.abort();
    waiting.delete(url);
  }
  if (waiting.size === 0) clearTimeout(expiry);
}

/** What every screen's page reads: the shell's own, and the catalog, which the home screen reads too. */
const ANY_SCREEN = /\/(?:learn-config|me|plus|announcement|catalog\?[^/]*)$/;

/** Forget what only the address's screen would have read: the settings hide it, and the page goes home with the rest. */
export const dropScreenEarly = (): void => dropEarly((url) => !ANY_SCREEN.test(url));

/* ---------------- what an address reads ---------------- */

const SLUG = "[a-z0-9][a-z0-9-]{0,120}";
const SUB = new RegExp(`^(sheet|lessons|problems|course|roadmap)/(${SLUG})(/editorial)?$`);
const ONE = new RegExp(`^${SLUG}$`);

const read = (store: FlagStore | null, key: string): string | null => {
  try {
    return store?.getItem(key) ?? null;
  } catch {
    return null;
  }
};
const parsed = (raw: string | null): Record<string, unknown> | null => {
  try {
    const value: unknown = JSON.parse(raw ?? "null");
    return typeof value === "object" && value !== null ? (value as Record<string, unknown>) : null;
  } catch {
    return null;
  }
};
const listOf = (value: unknown): readonly Record<string, unknown>[] =>
  Array.isArray(value) ? value.filter((x): x is Record<string, unknown> => typeof x === "object" && x !== null) : [];
/** Today's month in India, from this device's clock: the first month the problem of the day's screen asks for. */
export const istMonth = (now = Date.now()): string => new Date(now + 5.5 * 3_600_000).toISOString().slice(0, 7);
const slugOf = (value: unknown): string | null => (typeof value === "string" && ONE.test(value) ? value : null);

/** The part of an address after `/practice/<site>`: "aaj" for the site's root. */
export function screenPath(site: string, pathname: string): string {
  const rest = pathname.slice(`/practice/${site}`.length).replace(/^\/+|\/+$/g, "");
  return rest === "" ? "aaj" : rest;
}

/** Whether this device last read the site's settings as the full app (no launch shell); false when it has read none. */
export function keptFull(site: string, search: string, store: FlagStore | null = deviceStore()): boolean {
  return fullAsked(search, store) || parsed(read(store, `parikshaa.learn.config.${site}`))?.["launch"] === false;
}

/** Whether a screen was on when this device last read the site's settings; false when it has read none. */
export const keptOn = (site: string, search: string, id: string, store: FlagStore | null = deviceStore()): boolean =>
  fullAsked(search, store) || listOf(parsed(read(store, `parikshaa.learn.config.${site}`))?.["screens"]).some((s) => s["id"] === id && s["state"] === "on");

/** Staff's full app on this device (launch.ts `learnFullOn`, read without keeping anything): the settings are not read then. */
function fullAsked(search: string, store: FlagStore | null): boolean {
  const asked = new URLSearchParams(search).get("learn_full");
  return asked === "1" || (asked !== "0" && read(store, "parikshaa.flag.learn_full") === "1");
}

/** What the page at an address reads first, below `/api/practice/<site>`, in the order it matters. */
export function earlyReads(site: string, pathname: string, search: string, signedIn: boolean, store: FlagStore | null = deviceStore()): readonly string[] {
  const path = screenPath(site, pathname);
  const query = new URLSearchParams(search);
  const forced = fullAsked(search, store);
  const settings = forced ? [] : ["/learn-config"];
  const mine = signedIn ? ["/me"] : [];
  if (path === "signin" || path === "signup") return ["/sign-in-options", ...settings];
  if (path === FORGOT) return ["/sign-in-options", ...settings];
  if (path === RESET) return settings;
  if (path === "onboarding") return [...settings, ...mine];

  const config = parsed(read(store, `parikshaa.learn.config.${site}`));
  const reading = config?.["reading"];
  const hinglish = typeof reading !== "object" || reading === null || (reading as Record<string, unknown>)["hinglish"] !== false;
  const lang = `textLang=${hinglish && read(store, "parikshaa.learn.text") === "hi-Latn" ? "hi-Latn" : "en"}`;

  const sub = SUB.exec(path);
  const head = sub?.[1] ?? path;
  const slug = sub?.[2] ?? null;
  // A problem in its workspace is a page without the shell, so without its banner and the learner's menu; its
  // editorial is in the shell.
  const focus = head === "problems" && sub?.[3] === undefined;
  if (sub?.[3] !== undefined && head !== "problems") return settings;
  const shell = [...settings, ...(focus ? [] : mine), "/plus", ...(focus ? [] : ["/announcement"])];
  // The settings as last read here say the screen is not on: nothing of it is asked for until the site says otherwise.
  const setting = (id: string) => (forced ? undefined : listOf(config?.["screens"]).find((s) => s["id"] === id));
  const here = setting(head);
  // A sheet's address may be a study plan's, which that screen opens (launch.ts `routeSetting`).
  const plan = head === "sheet" && slug !== null && setting("study-plans")?.["state"] === "on";
  if (here !== undefined && !plan && (here["state"] !== "on" || (here["signIn"] === true && !signedIn))) return shell;

  const full = keptFull(site, search, store);
  const catalog = parsed(read(store, `parikshaa.learn.catalog.${site}`));
  const kept = (kind: "courses" | "sheets" | "hubs") => listOf(catalog?.[kind]);
  const live = (cards: readonly Record<string, unknown>[]) => cards.filter((c) => c["live"] === true);
  const index = `/catalog?${lang}`;
  const course = (id: string) => `/catalog/courses/${id}?${lang}`;
  const sheet = (of: string) => `/catalog/sheets/${of}?${lang}`;
  const track = (of: string) => `/tracks/${of}?${lang}`;
  const trackOf = (id: string | null) => slugOf(kept("courses").find((c) => c["slug"] === id)?.["track"]) ?? EARLY_GUESS.track;
  // The course this device follows (courses.ts `followedCard`).
  const follows = (): string => {
    const cards = live(kept("courses"));
    const remembered = slugOf(read(store, `parikshaa.learn.${site}.course`));
    const known = cards.find((c) => c["slug"] === remembered) ?? cards.find((c) => c["default"] === true) ?? cards[0];
    return slugOf(known?.["slug"]) ?? remembered ?? EARLY_GUESS.course;
  };

  switch (head) {
    case "aaj": {
      if (full) return shell;
      const at = follows();
      return [index, track(trackOf(at)), course(at), ...shell, ...(setting("practice")?.["state"] === "on" ? ["/topics"] : [])];
    }
    case "courses":
      return [index, ...shell];
    case "course":
      return slug === null ? [index, ...shell] : [course(slug), track(trackOf(slug)), index, ...shell];
    case "sheet": {
      // Which sheet: the address's when the catalog has it (else it is a track's), the first live one that is no study
      // plan (@parikshaa/core `isPlanGroup`) without one. A
      // learner's own plan may choose another, so there the plan is asked for, and the page asks for the sheet it names.
      const sheets = kept("sheets");
      const known = (of: string) => (catalog === null ? of === EARLY_GUESS.sheet : sheets.some((s) => s["slug"] === of));
      const first = catalog === null ? EARLY_GUESS.sheet : slugOf(live(sheets).find((s) => !String(s["group"]).startsWith("plan-"))?.["slug"]);
      const of = slug === null ? (signedIn ? null : first) : known(slug) ? slug : null;
      return [index, ...(signedIn && slug === null ? [`/plan?${lang}`] : []), ...(of === null ? [] : [sheet(of)]), ...shell];
    }
    case "roadmap": {
      const hub = slug ?? (catalog === null ? EARLY_GUESS.hub : slugOf(kept("hubs")[0]?.["slug"]));
      const roadmap = query.get("roadmap");
      const of = roadmap !== null && /^[a-z0-9][a-z0-9-]{0,40}$/.test(roadmap) ? `roadmap=${roadmap}&` : "";
      return [...(hub === null ? [] : [`/catalog/hubs/${hub}?${of}${lang}`]), index, ...shell];
    }
    case "study-plans":
      return [index, ...((config?.["features"] as Record<string, unknown> | undefined)?.["stageTests"] === false ? [] : [`/stage-tests?${lang}`]), ...shell];
    case "ml":
    case "web":
    case "fde":
    case "lld":
    case "hld":
      return [`/problems?family=${head}&${lang}`, ...shell, ...(signedIn ? ["/lists"] : [])];
    // The start of the list alone: the rest, a hundred times that, is read once the page is drawn (LearnProblems.tsx).
    case "practice":
    case "sql":
      return [`/problems?family=dsa&part=${head === "sql" ? "sql" : "start"}&${lang}`, ...(head === "sql" ? [] : [`/tracks?${lang}`]), ...shell, ...(signedIn ? ["/lists"] : [])];
    case "problems":
      return slug === null ? shell : [`/problems/${slug}?${lang}&embeds=1`, ...shell];
    case "lessons":
      // The lesson alone: what stands beside it (the course's contents, a hundred kilobytes and near two thousand
      // items) is read once the lesson is on the page, or on a slow phone it would hold the lesson itself back.
      return slug === null ? shell : [`/lessons/${slug}?${lang}&embeds=1`, ...shell];
    case "potd":
      return [`/potd?month=${istMonth()}`, ...shell];
    default:
      return shell;
  }
}

/**
 * Ask for the page's first reads now. Not when the address brings something to act on first (a session from Google in
 * its fragment, a confirmation link, a failed sign-in: data.tsx `arrival`), which changes who is asking or where to.
 */
export function startEarly(site: string, { pathname, search, hash }: Pick<Location, "pathname" | "search" | "hash">, store: FlagStore | null = deviceStore()): void {
  const query = new URLSearchParams(search);
  if (new URLSearchParams(hash.replace(/^#/, "")).has("session") || query.has("verify") || query.has("signin_error")) return;
  const token = read(store, `parikshaa.practice.${site}.session`);
  for (const path of earlyReads(site, pathname, search, token !== null, store)) ask(`/api/practice/${encodeURIComponent(site)}${path}`, token);
  clearTimeout(expiry);
  expiry = setTimeout(dropEarly, EARLY_FOR_MS);
}
