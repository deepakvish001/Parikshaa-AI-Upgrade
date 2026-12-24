/**
 * Where a proctored contest's pages live on a practice site (docs/learn/CONTEST.md §2.1, §3.1): under
 * `/practice/<site>/contest`, a guardian's page too (`contest/guardian/<token>`, the link the service emails, §12.2). This
 * module is the only part of the contest app in the site's first download (PracticeRoot.tsx reads it to choose the
 * app), so it imports nothing: the rest comes in ContestApp's own chunk.
 *
 * Signing in with Google always comes back to the site's root (`/practice/<site>#session=…`). Before it leaves, the
 * contest app keeps its own path under {@link returnKey}; PracticeRoot then sees the session arrive with that key
 * kept ({@link handOffPending}) and opens the contest app, which keeps the session and goes back to the brief
 * ({@link takeHandOff}), before Learn's shell could take the session and land on Aaj.
 */

const SLUG = "[a-z0-9][a-z0-9-]{0,78}[a-z0-9]";
const CASE = "[A-Za-z0-9_-]{1,64}";
const TOKEN = "[A-Za-z0-9._~-]{20,200}";

export type ContestRoute =
  | { readonly screen: "list" }
  | { readonly screen: "brief"; readonly slug: string }
  | { readonly screen: "check"; readonly slug: string }
  | { readonly screen: "live"; readonly slug: string }
  | { readonly screen: "board"; readonly slug: string }
  | { readonly screen: "result"; readonly slug: string }
  | { readonly screen: "after"; readonly kind: "proctored" | "practice"; readonly slug: string }
  | { readonly screen: "case"; readonly slug: string; readonly caseId: string }
  | { readonly screen: "guardian"; readonly token: string };

const PAGES: readonly [RegExp, (m: RegExpExecArray) => ContestRoute][] = [
  [/^contest$/, () => ({ screen: "list" })],
  // Before a contest's own pages: a token is never one of their names (check, live, board, result).
  [new RegExp(`^contest/guardian/(${TOKEN})$`), (m) => ({ screen: "guardian", token: m[1]! })],
  [new RegExp(`^contest/(${SLUG})$`), (m) => ({ screen: "brief", slug: m[1]! })],
  [new RegExp(`^contest/(${SLUG})/check$`), (m) => ({ screen: "check", slug: m[1]! })],
  [new RegExp(`^contest/(${SLUG})/live$`), (m) => ({ screen: "live", slug: m[1]! })],
  [new RegExp(`^contest/(${SLUG})/board$`), (m) => ({ screen: "board", slug: m[1]! })],
  [new RegExp(`^contest/(${SLUG})/result$`), (m) => ({ screen: "result", slug: m[1]! })],
  // Once it is over (TP6): its problems and editorials, and taking it again.
  [new RegExp(`^contest/(${SLUG})/practice$`), (m) => ({ screen: "after", kind: "proctored", slug: m[1]! })],
  // A practice contest's (0013): after a contest's own pages, whose names it cannot take.
  [new RegExp(`^contest/practice/(${SLUG})$`), (m) => ({ screen: "after", kind: "practice", slug: m[1]! })],
  [new RegExp(`^contest/(${SLUG})/integrity/(${CASE})$`), (m) => ({ screen: "case", slug: m[1]!, caseId: m[2]! })],
];

/** Pages drawn inside Learn's shell when the site has it so; never the check, the lobby, the contest or a guardian's page. */
export const inShell = (route: ContestRoute | null): boolean => route !== null && ["brief", "board", "result", "after", "case"].includes(route.screen);

/** The part of an address after `/practice/<site>/`, without slashes at its ends; null off the site. */
function restOf(site: string, pathname: string): string | null {
  const base = `/practice/${site}`;
  if (pathname !== base && !pathname.startsWith(`${base}/`)) return null;
  return pathname.slice(base.length).replace(/^\/+|\/+$/g, "");
}

/** The contest page an address shows; null for one the contest app does not have. */
export function contestRouteOf(site: string, pathname: string): ContestRoute | null {
  const rest = restOf(site, pathname);
  if (rest === null) return null;
  for (const [pattern, make] of PAGES) {
    const match = pattern.exec(rest);
    if (match !== null) return make(match);
  }
  return null;
}

/** Whether an address is the contest app's: anything under `contest`. */
export function isContestPath(site: string, pathname: string): boolean {
  const rest = restOf(site, pathname);
  return rest !== null && (rest === "contest" || rest.startsWith("contest/"));
}

/** An address on the site: `contest/<slug>` → `/practice/<site>/contest/<slug>`. */
export const contestHref = (site: string, path: string): string => `/practice/${site}/${path.replace(/^\/+/, "")}`;

/** Where the contest app keeps its own path while Google signs the learner in (§2.1 step 2). */
export const returnKey = (site: string): string => `parikshaa.contest.${site}.return`;

/** A path the contest app may come back to: one of its own pages on this site, nothing more (no query, no host). */
export function safeReturn(site: string, path: string | null): path is string {
  return path !== null && /^\/[A-Za-z0-9/._~-]*$/.test(path) && isContestPath(site, path) && contestRouteOf(site, path) !== null;
}

function kept(site: string): string | null {
  try {
    return sessionStorage.getItem(returnKey(site));
  } catch {
    return null;
  }
}

/** Keep the page to come back to, just before going to Google. */
export function keepReturn(site: string, path: string): void {
  try {
    if (safeReturn(site, path)) sessionStorage.setItem(returnKey(site), path);
  } catch {
    // A private window: the learner lands on the site's home, signed in, and opens the contest again.
  }
}

interface Here {
  readonly pathname: string;
  readonly search: string;
  readonly hash: string;
}

/**
 * Whether Google's sign-in has just come back to the site's root for the contest app: a session in the address's
 * fragment (or a failed sign-in in its query) with a contest page kept to return to.
 */
export function handOffPending(site: string, here: Here = window.location): boolean {
  const rest = restOf(site, here.pathname);
  if (rest !== "") return false;
  const session = new URLSearchParams(here.hash.replace(/^#/, "")).has("session");
  const failed = new URLSearchParams(here.search).has("signin_error");
  return (session || failed) && safeReturn(site, kept(site));
}

/**
 * Take what Google sent back: the session (for the caller to keep where the practice site keeps it), and the page to
 * return to, with a failed sign-in's code in its query. The key is removed and the address replaced, so a reload or a
 * shared link carries neither. Null when nothing is pending.
 */
export function takeHandOff(site: string): { readonly session: string | null; readonly path: string } | null {
  if (!handOffPending(site)) return null;
  const path = kept(site)!;
  try {
    sessionStorage.removeItem(returnKey(site));
  } catch {
    // Read a moment ago; nothing to remove.
  }
  const session = new URLSearchParams(window.location.hash.replace(/^#/, "")).get("session") || null;
  const failed = new URLSearchParams(window.location.search).get("signin_error");
  const to = failed === null || session !== null ? path : `${path}?signin_error=${encodeURIComponent(failed.slice(0, 60))}`;
  window.history.replaceState(null, "", to);
  return { session, path: to };
}

/** Set once the contest app has opened Learn's shell round a contest's page in this load (ContestApp.tsx): Learn then draws the page (ContestPage) without asking the settings again. */
export const shell = { opened: false };
