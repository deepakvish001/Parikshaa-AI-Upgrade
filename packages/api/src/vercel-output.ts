import { cp, mkdir, rm, stat, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { baseHeaders, FOR_GOOD, NOTEBOOK_PATH, notebookHeaders, pagePolicy, PREVIEW_PATH, previewHeaders, PYTHON_KIT_PATH } from "./page-headers.js";

/**
 * The two clients as a Vercel deployment (docs/F1-GO-LIVE-PLAN.md §8, G0), in
 * Vercel's Build Output API v3 form, ready for `vercel deploy --prebuilt`.
 *
 * One site, laid out as the API lays it out when it serves them itself: the
 * candidate's and learner's app at `/`, the console at `/console/`, and
 * everything under `/api` handed to the API on its own machine. So the
 * browser sees one origin: the pages' `connect-src 'self'` holds, no CORS is
 * needed, and links already sent (`PUBLIC_URL/...`) keep working. Vercel's CDN
 * waits two minutes for the API's first byte and then streams, which covers a
 * code run and the live view's stream.
 */

export interface VercelTransform {
  readonly type: "request.headers";
  readonly op: "set";
  readonly target: { readonly key: string };
  readonly args: string;
  readonly env: readonly string[];
}

export interface VercelRoute {
  readonly src?: string;
  readonly dest?: string;
  readonly headers?: Record<string, string>;
  readonly transforms?: readonly VercelTransform[];
  readonly continue?: boolean;
  readonly handle?: "filesystem";
  /** Answer with this status (a 404 for a file that is not there). */
  readonly status?: number;
  /** The edge function asked first (`functions/<name>.func`); it answers, or lets the request go on. */
  readonly middlewarePath?: string;
}

/**
 * Set on every request passed to the API, from the Vercel project's
 * environment variable of the same name (never written into the build): the
 * API's machine answers only requests that carry it (scripts/setup-server.sh),
 * so the client address Vercel forwards can be believed. A client's own
 * header of that name is overwritten.
 */
export const EDGE_HEADER = "x-parikshaa-edge";
export const EDGE_SECRET_ENV = "PARIKSHAA_EDGE_SECRET";
const edge: readonly VercelTransform[] = [
  { type: "request.headers", op: "set", target: { key: EDGE_HEADER }, args: `$${EDGE_SECRET_ENV}`, env: [EDGE_SECRET_ENV] },
];
/** The API's answers are never kept by the CDN. */
const uncached = { "x-vercel-enable-rewrite-caching": "0" };

/**
 * Kept out of search engines: a staging site (or a preview) is a copy of the
 * real one, and a copy in the index would compete with it, or outlive it. The
 * header covers every response, pages and the API's alike; production leaves it
 * off and is indexed.
 */
export const NOINDEX_HEADERS: Readonly<Record<string, string>> = { "x-robots-tag": "noindex, nofollow" };

/** A kept-out site's robots.txt: a file of the build, so that it never depends on how the API is set. */
export const NOINDEX_ROBOTS = "User-agent: *\nDisallow: /\n";

export interface VercelConfigOptions {
  /** Keep the whole site out of search engines (staging and previews, never production): the header, and robots.txt. */
  readonly noindex?: boolean;
  /**
   * The server names a site whose outside pages are at this address itself (its `ROOT_SITE`; learn-public.ts): `/blog`,
   * `/pricing`, `/hall-of-fame`, the legal pages, the sitemap and robots.txt are then the API's, and `/` asks it for a landing page
   * first (`ROOT_FUNCTION`). Left out, every one of these addresses is what it was.
   */
  readonly rootSite?: boolean;
}

/** What asks at `/` whether a landing page is on (`rootFunction`). */
export const ROOT_FUNCTION = "_middleware";
/**
 * The API has this long to answer at the root; past it the exam app opens, as it does when the landing page is off. The
 * CDN keeps the page (`/api/site-root` below), so only the first visit after a deploy asks the API itself: 1.5 s was
 * too short for that one, and it opened the exam app (staging, 28 Dec 2026).
 */
export const ROOT_WAIT_MS = 3000;

/**
 * The edge function at the root, as its file's text. It runs for `/` alone. An address with a query of its own (an
 * invitation, a report, an offer) is never held up: it goes straight to the exam app, as does every request while the
 * landing page is off, not published, slow or failing. The page itself is the API's (`/api/site-root`), asked for
 * through this same site, so the edge secret stays where it is.
 */
export const rootFunction = (): string => `const HEADERS = ${JSON.stringify({ ...baseHeaders({ hsts: true }), "content-security-policy": pagePolicy("/") })};
const next = () => new Response(null, { headers: { "x-middleware-next": "1" } });
export default async function root(request) {
  const url = new URL(request.url);
  if (request.method !== "GET" && request.method !== "HEAD") return next();
  for (const key of url.searchParams.keys()) if (!key.startsWith("utm_")) return next();
  try {
    const page = await fetch(new URL("/api/site-root", url), { headers: { accept: "text/html" }, redirect: "manual", signal: AbortSignal.timeout(${ROOT_WAIT_MS}) });
    if (page.status !== 200 || !(page.headers.get("content-type") ?? "").startsWith("text/html")) return next();
    return new Response(await page.text(), { headers: { ...HEADERS, "content-type": "text/html; charset=utf-8", "cache-control": "public, max-age=0, must-revalidate" } });
  } catch {
    return next();
  }
}
`;

export interface VercelConfig {
  readonly version: 3;
  readonly routes: readonly VercelRoute[];
}

/** The routing: the API proxied, the headers set, then files, then each client's shell. */
export function vercelConfig(apiOrigin: string, options: VercelConfigOptions = {}): VercelConfig {
  const api = new URL(apiOrigin);
  if (api.protocol !== "https:" && api.hostname !== "localhost" && api.hostname !== "127.0.0.1") {
    throw new Error(`The API must be reached over HTTPS: ${apiOrigin}`);
  }
  if (api.pathname !== "/" || api.search !== "" || api.hash !== "") throw new Error(`Give the API's origin only, without a path: ${apiOrigin}`);
  const origin = api.origin;
  return {
    version: 3,
    routes: [
      // Every response gets the headers the API itself sends (page-headers.ts).
      { src: "^/(.*)$", headers: baseHeaders({ hsts: true }), continue: true },
      ...(options.noindex === true ? [{ src: "^/(.*)$", headers: NOINDEX_HEADERS, continue: true }] : []),
      { src: "^/console(?:/.*)?$", headers: { "content-security-policy": pagePolicy("/console/") }, continue: true },
      { src: "^/practice/.*$", headers: { "content-security-policy": pagePolicy("/practice/") }, continue: true },
      { src: "^/(?!console(?:/|$)|practice/|api(?:/|$)).*$", headers: { "content-security-policy": pagePolicy("/") }, continue: true },
      // The pages a live interview's call is on may reach its provider (page-headers.ts).
      { src: "^/(?:my|interview-phone)(?:/.*)?$", headers: { "content-security-policy": pagePolicy("/my") }, continue: true },
      // Code Studio's preview, framed by a practice page: its own policy, in place of the two above.
      { src: `^${PREVIEW_PATH.replace(".", "\\.")}$`, headers: previewHeaders(), continue: true },
      // Where a Labs notebook's Python runs: a policy of its own in the same way, and the files it is sent.
      { src: `^${NOTEBOOK_PATH.replace(".", "\\.")}$`, headers: notebookHeaders(), continue: true },
      { src: `^${PYTHON_KIT_PATH}.*$`, headers: { "cache-control": FOR_GOOD }, continue: true },
      // Built files carry a hash in their name: they never change.
      { src: "^/(?:console/)?assets/.*$", headers: { "cache-control": "public, max-age=31536000, immutable" }, continue: true },
      // The face check's model (docs/learn/CONTEST.md §6.4): copied from the exact pinned @vladmandic/face-api at each build.
      { src: "^/proctor-model/.*$", headers: { "cache-control": "public, max-age=31536000, immutable" }, continue: true },
      // Learn's open pictures (plan P23, F3-A5): the one API answer the CDN may keep, as long as its own headers say: a
      // day, deleted by its tag at a takedown, when the API has a purge set up (O34); else no-store, kept by nobody.
      // A signed picture (/api/learn-media/s/…) is not this route's: it falls to the next one.
      { src: "^/api/learn-media/([0-9a-f]{64}(?:-800)?\\.webp)$", dest: `${origin}/api/learn-media/$1`, transforms: edge, headers: { "x-vercel-enable-rewrite-caching": "1" } },
      // The landing page as the root's function asks for it: kept as long as its own headers say, an old copy shown while a new one is made.
      ...(options.rootSite === true ? [{ src: "^/api/site-root$", dest: `${origin}/api/site-root`, transforms: edge, headers: { "x-vercel-enable-rewrite-caching": "1" } }] : []),
      // The API: JSON, PDFs, photos, the live stream, LTI and sign-in callbacks.
      { src: "^/api(/.*)?$", dest: `${origin}/api$1`, transforms: edge, headers: uncached },
      // The Android app's link to this site (docs/PLAY-STORE.md) is the API's to answer.
      { src: "^/\\.well-known/assetlinks\\.json$", dest: `${origin}/.well-known/assetlinks.json`, transforms: edge, headers: uncached },
      // The outside pages the API writes as HTML (learn-public.ts): the CDN may keep them as long as their own headers say, a minute.
      { src: "^/(site/.+)$", dest: `${origin}/api/$1`, transforms: edge, headers: { "x-vercel-enable-rewrite-caching": "1" } },
      // A learner's page and its cards (learn-profile-page.ts): the API's too, and kept by nobody, so one its owner closes is gone at once.
      { src: "^/(u/.+)$", dest: `${origin}/api/$1`, transforms: edge, headers: uncached },
      ...(options.rootSite === true
        ? [
            { src: "^/$", middlewarePath: ROOT_FUNCTION, continue: true },
            { src: `^/((?:blog|pricing|hall-of-fame|terms|privacy-policy|refund-policy)(?:/[^/]+)?|sitemap\\.xml${options.noindex === true ? "" : "|robots\\.txt"})$`, dest: `${origin}/api/$1`, transforms: edge, headers: { "x-vercel-enable-rewrite-caching": "1" } },
          ]
        : []),
      { handle: "filesystem" },
      // A missing weights file is a 404, never the page's shell read as a model.
      { src: "^/proctor-model/.*$", status: 404 },
      // Nor a missing file of Python's, or of a lab's table.
      { src: `^(?:${PYTHON_KIT_PATH}|/labs/).*$`, status: 404 },
      // A deep link or a reload gets its client's shell, as from the API.
      { src: "^/console(?:/.*)?$", dest: "/console/index.html" },
      { src: "^/.*$", dest: "/index.html" },
    ],
  };
}

const isDirectory = async (path: string) => (await stat(path).catch(() => null))?.isDirectory() === true;

/** Lay out `out` (a `.vercel/output`) from the two built clients. */
export async function writeVercelOutput(
  options: { readonly web: string; readonly console: string; readonly out: string; readonly apiOrigin: string } & VercelConfigOptions,
): Promise<void> {
  for (const [name, dir] of [["web", options.web], ["console", options.console]] as const) {
    if (!(await isDirectory(dir))) throw new Error(`No ${name} build at ${dir}: run npm run build:clients first`);
  }
  const config = vercelConfig(options.apiOrigin, { ...(options.noindex === undefined ? {} : { noindex: options.noindex }), ...(options.rootSite === undefined ? {} : { rootSite: options.rootSite }) });
  await rm(options.out, { recursive: true, force: true });
  const files = join(options.out, "static");
  await mkdir(files, { recursive: true });
  await cp(options.web, files, { recursive: true });
  await cp(options.console, join(files, "console"), { recursive: true });
  if (options.noindex === true) await writeFile(join(files, "robots.txt"), NOINDEX_ROBOTS);
  if (options.rootSite === true) {
    const root = join(options.out, "functions", `${ROOT_FUNCTION}.func`);
    await mkdir(root, { recursive: true });
    await writeFile(join(root, "index.js"), rootFunction());
    await writeFile(join(root, ".vc-config.json"), `${JSON.stringify({ runtime: "edge", entrypoint: "index.js" }, null, 2)}\n`);
  }
  await writeFile(join(options.out, "config.json"), `${JSON.stringify(config, null, 2)}\n`);
}
