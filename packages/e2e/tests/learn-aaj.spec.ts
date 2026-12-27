import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";
import { istDay, seedLearnDay, type LearnDay } from "./learn-day.js";

/**
 * Learn's Aaj on the real API (tracker row 140, K2-1), flag `learn_v2` on: a
 * learner's own day from `GET /practice/<site>/home` and the reads beside it,
 * the session the practice site keeps, and axe finding nothing serious or
 * critical at a laptop's width and a phone's, dark and on paper. Signed out,
 * Aaj sends the learner to sign in instead.
 */

const unique = () => Math.random().toString(36).slice(2, 8);

async function seriousOrCritical(page: Page): Promise<string[]> {
  await page.addStyleTag({ content: "*, *::before, *::after { animation: none !important; transition: none !important; }" });
  const result = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22a", "wcag22aa"]).analyze();
  return result.violations
    .filter((v) => v.impact === "serious" || v.impact === "critical")
    .map((v) => `${v.id} (${v.impact}): ${v.help} — ${v.nodes.map((n) => n.target.join(" ")).join(", ")}`);
}

async function signedIn(page: Page, site: string, day: LearnDay) {
  await page.addInitScript(([key, token]) => localStorage.setItem(key!, token!), [`parikshaa.practice.${site}.session`, day.token]);
}

for (const [name, viewport] of [
  ["a laptop (1440 px)", { width: 1440, height: 900 }],
  ["a phone (390 px)", { width: 390, height: 844 }],
] as const) {
  test(`Aaj shows the learner's own day from the API on ${name}, and axe finds nothing serious`, async ({ page, request }) => {
    const site = `learn-${unique()}`;
    const day = await seedLearnDay(request, { org: `e2e-learn-${unique()}`, site, learner: { name: "Asha Verma", email: `asha.${unique()}@learners.e2e.test` } });
    await signedIn(page, site, day);
    await page.setViewportSize(viewport);
    // Seven in the evening in India, whatever the hour of the run: late at night Learn greets in other words.
    await page.clock.setFixedTime(new Date(`${istDay()}T13:30:00Z`));
    const home = page.waitForResponse((r) => new URL(r.url()).pathname === `/api/practice/${site}/home` && r.status() === 200);
    await page.goto(`/practice/${site}?learn_v2=1&learn_full=1`);
    await home;

    // The heading: the date in India, and what is left of today's plan under it.
    const h1 = page.getByRole("heading", { level: 1 });
    await expect(h1).toHaveText(new Intl.DateTimeFormat("en-IN", { weekday: "long", day: "numeric", month: "long", timeZone: "UTC" }).format(new Date(`${istDay()}T00:00:00Z`)));
    await expect(page.getByText(/^\d+ left today, about \d+ minutes\.$/)).toBeVisible();

    // The task at hand: the problem after the done lesson, with its wrong answer from the judge.
    const now = page.getByRole("region", { name: day.now.title });
    await expect(now).toBeVisible();
    // A quiz: one answer, no tests to count.
    await expect(now).toContainText("Wrong answer");
    await expect(now).not.toContainText("tests");
    await expect(now).toContainText(/1 of \d+/);
    await expect(now.getByRole("button", { name: "Ask why it fails" })).toBeVisible();

    // Beside it (below it on a phone): the week with how ready the plan makes the learner, the next contest, and the
    // problem of the day among the small extras.
    const beside = page.getByRole("complementary", { name: "Beside your day" });
    await expect(beside.getByRole("region", { name: "A small extra" })).toContainText(day.potd.title);
    const week = beside.getByRole("region", { name: "This week" });
    await expect(week.getByRole("listitem")).toHaveCount(7);
    await expect(week).toContainText(/Ready for Infosys\s*1 of 3/);
    await expect(beside.getByRole("region", { name: day.contest })).toBeVisible();

    expect(await seriousOrCritical(page)).toEqual([]);
    await page.getByRole("button", { name: "More options" }).click();
    await page.getByRole("menuitem", { name: "Paper (light)" }).click();
    await expect.poll(() => page.evaluate(() => document.documentElement.dataset["theme"])).toBe("light");
    expect(await seriousOrCritical(page)).toEqual([]);

    // The smallest phone, and a long streak: the top bar still fits, so nothing scrolls sideways.
    if (viewport.width < 500) {
      await page.setViewportSize({ width: 360, height: 780 });
      await page.locator(".ln-top-streak").evaluate((el) => el.append("99"));
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(360);
      await page.setViewportSize(viewport);
    }

    // The task's own address opens its workspace in Learn (K2-5).
    await now.getByRole("link", { name: "Continue" }).click();
    await expect(page).toHaveURL(new RegExp(`/practice/${site}/problems/${day.now.slug}$`));
    await expect(page.getByRole("heading", { level: 1, name: day.now.title })).toBeVisible();
  });
}

test("signed out, Aaj asks the learner to sign in on Learn's own page, and asks the API for nothing of theirs", async ({ page }) => {
  const site = `learn-${unique()}`;
  const asked: string[] = [];
  page.on("request", (r) => {
    if (r.url().includes("/api/")) asked.push(new URL(r.url()).pathname);
  });
  await page.goto(`/practice/${site}?learn_v2=1&learn_full=1`);
  await expect(page.getByRole("heading", { level: 1, name: "Today" })).toBeVisible();
  await expect(page.getByRole("heading", { level: 2, name: "Sign in to see your day" })).toBeVisible();
  await expect(page.getByRole("main").getByRole("link", { name: "Sign in" })).toHaveAttribute("href", `/practice/${site}/signin`);
  expect(asked.filter((path) => /\/(home|me|companies\/targets)$/.test(path))).toEqual([]);
  expect(await seriousOrCritical(page)).toEqual([]);
});
