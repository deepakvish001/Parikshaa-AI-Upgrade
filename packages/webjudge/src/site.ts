import { WEB_SCREEN, type ServerSent } from "@parikshaa/core";
import { runDirectory, sweep, type SandboxOptions, type Slot } from "@parikshaa/runner";
import { startBrowser, type Browser } from "./browser.js";
import { openPage, type OpenPage, type SiteAnswer, type SiteRequest } from "./page.js";
import type { Called } from "./server/call.js";

/**
 * The browser beside a learner's running site (a server's page, or a Next.js site's). The two are in sandboxes of their own,
 * each without a network: what a page asks of its site is handed over by the judge, one request at a time (page.ts, `Site`).
 */

/** The browser's uid: neither the learner's program's, the caller's nor the database's (server/sandbox.ts). */
const browserOf = (slot: Slot | null): Slot | null => (slot === null ? null : { uid: slot.uid + 3000, gid: slot.gid + 3000 });

export const HUNG = { en: "The page stopped answering: look for a loop that never ends.", hg: "Page ne jawab dena band kar diya: aisa loop dekho jo kabhi khatam nahi hota." };
export const CRASHED = { en: "The page crashed the browser.", hg: "Page ne browser ko crash kar diya." };

export const tooLong = (ms: number) => ({ en: `This check took over ${Math.round(ms / 1000)} seconds in all.`, hg: `Is check me kul ${Math.round(ms / 1000)} second se zyada lage.` });

/** One browser for a submission, started when a check first looks at a page. */
export class SiteBrowser {
  readonly #chromium: string;
  readonly #options: SandboxOptions;
  #browser: Browser | null = null;
  #profile: Awaited<ReturnType<typeof runDirectory>> | null = null;

  constructor(chromium: string, options: SandboxOptions) {
    this.#chromium = chromium;
    this.#options = options;
  }

  /** A page of its own for one check, with its own cookies, opened on the site. */
  async open(size: { readonly width?: number; readonly height?: number }, site: Parameters<typeof openPage>[4]): Promise<OpenPage> {
    if (this.#browser === null) {
      const slot = browserOf(this.#options.slot);
      this.#profile = await runDirectory(this.#options.workRoot, "web-", slot);
      this.#browser = await startBrowser({ dir: this.#profile.dir, slot, path: this.#chromium });
    }
    return openPage(this.#browser.cdp, { files: {}, modules: [], line: (_path, line) => line }, "", { width: size.width ?? WEB_SCREEN.width, height: size.height ?? WEB_SCREEN.height }, site);
  }

  /** Ends it; the next check that needs one starts another. */
  async end(): Promise<void> {
    const last = this.#browser;
    this.#browser = null;
    if (last === null && this.#profile === null) return;
    await last?.stop();
    await sweep(browserOf(this.#options.slot));
    await this.#profile?.remove();
    this.#profile = null;
  }
}

/** Hands a request of the browser's to the site; null when it gave no whole answer. */
export const askSite =
  (send: (requests: readonly ServerSent[]) => Promise<readonly Called[]>) =>
  async (request: SiteRequest): Promise<SiteAnswer | null> => {
    const headers = Object.entries(request.headers).map(([n, v]) => [n.toLowerCase(), v] as const).filter(([n]) => !["host", "connection", "accept-encoding", "content-length", "transfer-encoding"].includes(n));
    const [answer] = await send([{ method: request.method as ServerSent["method"], path: request.path, headers, ...(request.body === undefined ? {} : { body: Buffer.from(request.body, "base64").toString("utf8") }) }]);
    if (answer === undefined || "failed" in answer) return null;
    return { status: answer.status, headers: answer.headers.filter(([n]) => !/^(?:connection|keep-alive|transfer-encoding|content-length)$/.test(n)), body: Buffer.from(answer.body, "utf8").toString("base64") };
  };
