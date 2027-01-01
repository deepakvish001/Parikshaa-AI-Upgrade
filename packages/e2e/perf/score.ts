import { chromium, expect } from "@playwright/test";
import * as chromeLauncher from "chrome-launcher";
import lighthouse from "lighthouse";

/** One page under Lighthouse's mobile run (lighthouse.perf.ts, learn.perf.ts), held to its floors. */

const port = Number.parseInt(process.env["E2E_PORT"] ?? "4173", 10);
export const origin = `http://localhost:${port}`;

export interface Floors {
  readonly performance: number;
  readonly accessibility: number;
  readonly "best-practices": number;
}

/**
 * Opens `path` as a first visit and holds each category to its floor; the numbers are printed. `storage` is what the
 * device has already (a session, Learn's switch), put there from an answer that runs no code of ours, so nothing of the
 * page is in the browser's cache. PERF_CHROME runs a Chromium already on the machine instead of Playwright's own.
 */
export async function holds(name: string, path: string, floors: Floors, storage?: Readonly<Record<string, string>>): Promise<void> {
  let best = await load(path, floors, storage);
  console.log(`${name}: ${line(best, floors)}`);
  // Whatever else the machine does can only make a load slower, so of a few loads the best is nearest to the page's own.
  for (let again = 1; again < LOADS && best.scores["performance"]! < floors.performance; again++) {
    const next = await load(path, floors, storage);
    console.log(`  again: ${line(next, floors)}`);
    if (next.scores["performance"]! > best.scores["performance"]!) best = next;
  }
  const { categories, audits } = best.lhr;
  for (const [id, floor] of Object.entries(floors)) {
    const failing = Object.values(audits)
      .filter((a) => a.score !== null && a.score < 1 && categories[id]?.auditRefs.some((r) => r.id === a.id && r.weight > 0))
      .map((a) => a.title);
    if (process.env["PERF_WHY"] === "1") console.log(`  ${id}: ${failing.join("; ")}`);
    expect.soft(best.scores[id], `${name}: ${id} below ${floor * 100}. Weighing on it: ${failing.join("; ")}`).toBeGreaterThanOrEqual(floor);
  }
}

/** A page under its performance floor is loaded again, this many times in all: a machine with two processors scored one page 43 and 47 within the hour (1 Jan 2027). */
const LOADS = 5;

interface Load {
  readonly lhr: NonNullable<Awaited<ReturnType<typeof lighthouse>>>["lhr"];
  readonly scores: Readonly<Record<string, number>>;
}

const line = ({ lhr: { audits, environment }, scores }: Load, floors: Floors): string =>
  `${Object.keys(floors)
    .map((id) => `${id} ${Math.round(scores[id]! * 100)}`)
    .join(", ")} · LCP ${audits["largest-contentful-paint"]?.displayValue} · TBT ${audits["total-blocking-time"]?.displayValue} · CLS ${audits["cumulative-layout-shift"]?.displayValue} · ${audits["total-byte-weight"]?.displayValue} · machine ${environment.benchmarkIndex}`;

/** One first visit, in a browser of its own. */
async function load(path: string, floors: Floors, storage?: Readonly<Record<string, string>>): Promise<Load> {
  const chrome = await chromeLauncher.launch({
    chromePath: process.env["PERF_CHROME"] || chromium.executablePath(),
    chromeFlags: ["--headless=new", "--no-sandbox", "--disable-gpu"],
  });
  try {
    if (storage !== undefined) {
      const browser = await chromium.connectOverCDP(`http://localhost:${chrome.port}`);
      const page = await browser.contexts()[0]!.newPage();
      await page.goto(`${origin}/api/health`);
      await page.evaluate((all) => {
        for (const [key, value] of Object.entries(all)) localStorage.setItem(key, value);
      }, storage);
      await page.close();
      await browser.close();
    }
    const run = await lighthouse(`${origin}${path}`, {
      port: chrome.port,
      output: "json",
      logLevel: "error",
      onlyCategories: Object.keys(floors),
      disableStorageReset: storage !== undefined,
    });
    expect(run, "Lighthouse returned nothing").toBeTruthy();
    const { lhr } = run!;
    expect(new URL(lhr.finalDisplayedUrl).pathname, "the page it scored").toBe(path.split("?")[0]);
    return { lhr, scores: Object.fromEntries(Object.keys(floors).map((id) => [id, lhr.categories[id]?.score ?? 0])) };
  } finally {
    chrome.kill();
  }
}
