import { test as base, type BrowserContext, type Response } from "@playwright/test";

/**
 * The site's own scripts, styles and fonts, asked of the host once a worker and not once a page. Every test opens a
 * browser that has never seen the site, so the run's 324 pages asked for the same files again and again: 27,584 requests
 * a run (31 Dec 2026), two thirds of all it asked, and the host counts each. Kept, they are some 2,400.
 *
 * Only what can never change is kept: a file under /assets/, whose name has its hash, that the host answered 200 and
 * called `immutable`. A page, the API and the host's browser check always come from the host.
 *
 * `firstVisit`: a test that must see what a new visitor's browser does (how long a first load takes) keeps nothing.
 */
interface Kept {
  readonly status: number;
  readonly headers: Record<string, string>;
  readonly body: Buffer;
}

const isAsset = (url: URL): boolean => url.pathname.startsWith("/assets/");

async function store(kept: Map<string, Kept>, response: Response): Promise<void> {
  const url = response.url();
  if (!isAsset(new URL(url)) || kept.has(url) || response.status() !== 200 || !/\bimmutable\b/.test(response.headers()["cache-control"] ?? "")) return;
  // The body comes unpacked, so what says how it was packed goes.
  const { "content-encoding": _packed, "content-length": _length, "transfer-encoding": _chunked, ...headers } = response.headers();
  // A page closed before the file was whole: the next page asks for it.
  const body = await response.body().catch(() => null);
  if (body !== null) kept.set(url, { status: 200, headers, body });
}

/** Answer this browser's asset requests from `kept`, and keep what the host gives it. */
export async function keepAssets(context: BrowserContext, kept: Map<string, Kept>): Promise<void> {
  context.on("response", (response) => void store(kept, response));
  await context.route(isAsset, (route) => {
    const have = kept.get(route.request().url());
    // The browser itself asks for one not kept yet: the host turns away requests that no browser made.
    return have === undefined ? route.continue() : route.fulfill(have);
  });
}

export const test = base.extend<{ firstVisit: boolean }, { keptAssets: Map<string, Kept> }>({
  firstVisit: [false, { option: true }],
  keptAssets: [
    async ({}, use) => {
      await use(new Map());
    },
    { scope: "worker" },
  ],
  context: async ({ context, keptAssets, firstVisit }, use) => {
    if (!firstVisit) await keepAssets(context, keptAssets);
    await use(context);
  },
});
