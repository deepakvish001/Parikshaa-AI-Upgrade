/**
 * Safe Exam Browser as a page sees it (row 108; docs/hire/lanes/L6.md): the
 * object it puts on the window, and what our server is sent of it.
 *
 * On Windows SEB can add its proof to each request by itself; on macOS and
 * iPad it tells the page instead, some time after the page has loaded. So the
 * page waits a little for it, and goes on without: the server decides.
 */

interface SebWindow {
  readonly SafeExamBrowser?: {
    readonly version?: string;
    readonly security?: { readonly configKey?: string; updateKeys?(done?: () => void): void };
  };
}

export const inSeb = (from: unknown = window): boolean => (from as SebWindow).SafeExamBrowser !== undefined;

/** How long the page waits for SEB to say its key: what is measured of it says well under a second. */
export const WAIT_MS = 4_000;

/**
 * The headers that prove this page's browser: none when SEB says nothing to
 * the page. Its `updateKeys` may never call back, so the key itself is
 * watched, too.
 */
export async function sebProof(from: unknown = window, page = window.location.href, wait = WAIT_MS): Promise<Readonly<Record<string, string>>> {
  const security = () => (from as SebWindow).SafeExamBrowser?.security;
  if (security() === undefined) return {};
  try {
    security()?.updateKeys?.(() => undefined);
  } catch {
    // The key may be there all the same.
  }
  const until = Date.now() + wait;
  for (;;) {
    const key = security()?.configKey;
    if (typeof key === "string" && /^[0-9a-f]{64}$/i.test(key)) return { "x-parikshaa-seb-page": page.split("#", 1)[0]!, "x-parikshaa-seb-hash": key };
    if (Date.now() >= until) return {};
    await new Promise((done) => setTimeout(done, 100));
  }
}

/** A way into the test in SEB, as the API gives it. */
export interface WayIn {
  readonly open: string;
  readonly file: string;
  readonly expiresAt: string;
}

/** An invitation's. */
export async function wayInOf(code: string): Promise<WayIn> {
  const response = await fetch("/api/invitations/safe-browser", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ code }) });
  if (!response.ok) throw new Error("No way in was given");
  return (await response.json()) as WayIn;
}
