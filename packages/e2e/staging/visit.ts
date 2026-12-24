import AxeBuilder from "@axe-core/playwright";
import type { Page, Response } from "@playwright/test";

/**
 * One read-only visit to a page of Learn, and what is wrong with it (learn-pages.staging.ts; tests/staging-visit.spec.ts
 * holds it to pages made for it): the page answers and has its heading under its own name, nothing in the console, no
 * failed request, no part that says it did not load, nothing sent but reads, axe finds nothing serious or critical, and
 * nothing is wider than the screen. Loaded once, at the first width, and then made the others': a visit is one load.
 *
 * Staging's host puts a browser check ("security checkpoint") in front of visits that come fast. A check is the host's
 * answer, not a fault of the page: `Challenged` says so, and the caller stops. Nothing here waits it out, retries it or
 * tries to look less like an automated browser.
 */
export class Challenged extends Error {
  constructor(where: string) {
    super(`The host's firewall stopped this visit with its browser check (${where}). The page itself was not seen: nothing is known to be wrong with it. Run this tier again later, alone, and with a longer STAGING_PACE_MS.`);
    this.name = "Challenged";
  }
}

/** Vercel's check: its header on the answer (web/src/api.ts `stoppedByHost`), whatever the status. */
export const isChallenge = (response: Pick<Response, "headers">): boolean => response.headers()["x-vercel-mitigated"] === "challenge";

/** Watches every answer a page gets from now on: `check` throws `Challenged` once the host has stopped any of them. */
function watch(page: Page): { readonly check: () => void } {
  let stopped: string | null = null;
  page.on("response", (r) => {
    if (isChallenge(r)) stopped ??= PATH(r.url());
  });
  return {
    check: () => {
      if (stopped !== null) throw new Challenged(stopped);
    },
  };
}

/**
 * Do `work` with the page. When the host stopped any request of it, the test's own too (signing in, the site's
 * settings), that is what is said, not what the missing answer broke next.
 */
export async function unlessChallenged<T>(page: Page, work: () => Promise<T>): Promise<T> {
  const { check } = watch(page);
  const out = await work().catch((error: unknown) => {
    check();
    throw error;
  });
  check();
  return out;
}

export interface Visit {
  readonly url: string;
  /** The screen's name, as the tab says it: an address that is not open shows the home screen, under its name. */
  readonly name: string;
  readonly widths: readonly number[];
}

export type Faults = Readonly<Record<string, readonly string[]>>;

const PATH = (url: string): string => {
  const { pathname, search } = new URL(url);
  return `${pathname}${search}`;
};

async function serious(page: Page): Promise<string[]> {
  await page.evaluate(() => window.scrollTo(0, 0));
  const result = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22a", "wcag22aa"]).analyze();
  return result.violations
    .filter((v) => v.impact === "serious" || v.impact === "critical")
    .map((v) => `${v.id} (${v.impact}): ${v.help}: ${v.nodes.slice(0, 3).map((n) => n.target.join(" ")).join(", ")}`);
}

/** Visit a page; its faults, by what was looked for (an empty list: none). Throws `Challenged` when the host stops it. */
export async function visit(page: Page, { url, name, widths }: Visit): Promise<{ readonly faults: Faults; readonly loadMs: number }> {
  const errors: string[] = [];
  const failed: string[] = [];
  const sent: string[] = [];
  const { check } = watch(page);
  page.on("pageerror", (e) => errors.push(`page: ${e.message}`));
  page.on("console", (m) => {
    if (m.type() === "error") errors.push(`console: ${m.text()}`);
  });
  page.on("response", (r) => {
    if (!isChallenge(r) && r.status() >= 400) failed.push(`${r.status()} ${r.request().method()} ${PATH(r.url())}`);
  });
  page.on("requestfailed", (r) => {
    // A request the page itself gave up on (it moved on) is no failure.
    if (r.failure()?.errorText !== "net::ERR_ABORTED") failed.push(`${r.failure()?.errorText ?? "failed"} ${r.method()} ${PATH(r.url())}`);
  });
  page.on("request", (r) => {
    if (!["GET", "HEAD", "OPTIONS"].includes(r.method())) sent.push(`${r.method()} ${PATH(r.url())}`);
  });

  await page.setViewportSize({ width: widths[0]!, height: 900 });
  const start = Date.now();
  const response = await page.goto(url, { waitUntil: "domcontentloaded" });
  check();
  if (response?.status() !== 200) return { faults: { "the page answers 200": [`it answered ${response?.status() ?? "nothing"}`] }, loadMs: Date.now() - start };
  const heading = page.locator("h1:visible").first();
  const seen = await heading.waitFor({ timeout: 20_000 }).then(
    () => true,
    () => false,
  );
  const loadMs = Date.now() - start;
  check();
  await page.waitForLoadState("networkidle", { timeout: 15_000 }).catch(() => undefined);
  // Its parts have come, or said that they did not.
  await page.waitForFunction(() => document.querySelector(".kit-skeleton") === null, null, { timeout: 15_000 }).catch(() => undefined);
  check();

  const here = await page.evaluate(() => {
    const text = (e: Element) => (e.textContent ?? "").replace(/\s+/g, " ").trim().slice(0, 120);
    return {
      title: document.title,
      heading: text(document.querySelector("h1") ?? document.body),
      loading: [...document.querySelectorAll(".kit-skeleton-cap")].map(text),
      lost: [...document.querySelectorAll(".kit-error, .broken")].map(text),
    };
  });
  await page.addStyleTag({ content: "*, *::before, *::after { animation: none !important; transition: none !important; }" });
  const faults: Record<string, readonly string[]> = {
    "its heading": !seen || here.heading === "" ? ["no first heading came in 20 s"] : here.title.startsWith(name) ? [] : [`the tab says "${here.title}", the heading "${here.heading}": not ${name}`],
    "still loading": here.loading,
    "parts that did not load": here.lost,
  };
  for (const width of widths) {
    if (width !== widths[0]) {
      await page.setViewportSize({ width, height: 844 });
      // The shell turns into a phone's in the frame after the width does.
      await page.waitForTimeout(500);
    }
    const wider = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    faults[`wider than ${width} px`] = wider > 1 ? [`by ${wider} px`] : [];
    faults[`axe at ${width} px`] = await serious(page);
  }
  check();
  return { faults: { ...faults, "console or page errors": errors, "failed requests": failed, "sent more than reads": sent }, loadMs };
}
