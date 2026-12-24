import { expect, test, type Page } from "@playwright/test";
import { seedLearnDay } from "./learn-day.js";

/**
 * A part of the site that does not come (staging, 24 Dec 2026: an edge that was asked too much answered 403, and Learn
 * was a blank page): asked for again, then said in words with a Reload button that loads the page once it can be.
 */
test.skip(({ browserName }) => browserName !== "chromium", "The loading is the build's; once is enough.");
// The service worker's own fetches do not pass page.route.
test.use({ serviceWorkers: "block" });

let site = "";
test.beforeAll(async ({ request }) => {
  site = `lost-${Date.now().toString(36)}`;
  await seedLearnDay(request, { org: `e2e-${site}`, site, learner: { name: "Asha Verma", email: `asha@${site}.test` } });
});

/** Answers 403, as the edge did, for the first `times` requests of a file; the count of them all. */
async function lose(page: Page, file: RegExp, times = Infinity): Promise<{ asked: number; times: number }> {
  const state = { asked: 0, times };
  await page.route(file, (route) => (++state.asked <= state.times ? route.fulfill({ status: 403, contentType: "text/html", body: "Forbidden" }) : route.continue()));
  return state;
}
const lost = (page: Page) => page.getByRole("heading", { name: "This page did not load" });

test("Learn's shell that never comes is said, asked for three times, and Reload brings it", async ({ page }) => {
  const shell = await lose(page, /\/assets\/LearnApp-[^/]*\.js$/);
  await page.goto(`/practice/${site}/roadmap?learn_v2=1&learn_full=1`);
  await expect(lost(page)).toBeVisible({ timeout: 15_000 });
  await page.waitForTimeout(4000);
  // Not in a loop: what the page asked for stays what it was.
  const asked = shell.asked;
  expect(asked).toBeLessThanOrEqual(4);
  await page.waitForTimeout(3000);
  expect(shell.asked).toBe(asked);
  shell.times = 0;
  await page.getByRole("button", { name: "Reload" }).click();
  await expect(page.getByRole("heading", { level: 1, name: "Roadmaps" })).toBeVisible();
});

test("a screen that never comes leaves the shell and its side bar; another screen opens", async ({ page }) => {
  await lose(page, /\/assets\/LearnPotd-[^/]*\.js$/);
  await page.goto(`/practice/${site}/potd?learn_v2=1&learn_full=1`);
  await expect(lost(page)).toBeVisible({ timeout: 15_000 });
  await page.getByRole("navigation", { name: "Learn menu" }).getByRole("link", { name: "Roadmaps" }).click();
  await expect(page.getByRole("heading", { level: 1, name: "Roadmaps" })).toBeVisible();
  await expect(lost(page)).toHaveCount(0);
});

test("a script or a style sheet that fails once comes the second time, with its styles", async ({ page }) => {
  const script = await lose(page, /\/assets\/LearnPotd-[^/]*\.js$/, 1);
  const styles = await lose(page, /\/assets\/LearnPotd-[^/]*\.css$/, 1);
  await page.goto(`/practice/${site}/potd?learn_v2=1&learn_full=1`);
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible({ timeout: 15_000 });
  await expect(lost(page)).toHaveCount(0);
  expect(script.asked).toBeGreaterThan(1);
  expect(styles.asked).toBeGreaterThan(1);
  expect(await page.evaluate(() => [...document.querySelectorAll<HTMLLinkElement>('link[rel="stylesheet"]')].filter((l) => /LearnPotd-/.test(l.href)).map((l) => l.sheet !== null))).toEqual([true]);
});

test("the page has words of its own while its script does not come", async ({ page }) => {
  await lose(page, /\/assets\/index-[^/]*\.js$/);
  await page.goto(`/practice/${site}`);
  const words = page.getByText("This page is taking long to load.");
  await expect(words).toBeHidden();
  await expect(words).toBeVisible({ timeout: 15_000 });
});
