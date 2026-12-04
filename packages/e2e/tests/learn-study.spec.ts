import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";
import { seedLearnDay, type LearnDay } from "./learn-day.js";

/**
 * Learn's DSA sheet and lesson reader on the real API (tracker row 140, K2-4),
 * flag `learn_v2` on: a seeded learner's plan track, module by module with
 * their standing; a lesson read as Markdown, marked done, its quiz checked and
 * a note written; axe finding nothing serious or critical at a laptop's width
 * (dark) and a phone's (on paper).
 */

const unique = () => Math.random().toString(36).slice(2, 8);

async function seriousOrCritical(page: Page): Promise<string[]> {
  await page.addStyleTag({ content: "*, *::before, *::after { animation: none !important; transition: none !important; }" });
  const result = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22a", "wcag22aa"]).analyze();
  return result.violations
    .filter((v) => v.impact === "serious" || v.impact === "critical")
    .map((v) => `${v.id} (${v.impact}): ${v.help} — ${v.nodes.map((n) => n.target.join(" ")).join(", ")}`);
}

async function seeded(page: Page, request: Parameters<typeof seedLearnDay>[0], theme: "dark" | "light"): Promise<{ site: string; day: LearnDay }> {
  const site = `learn-${unique()}`;
  const day = await seedLearnDay(request, { org: `e2e-learn-${unique()}`, site, learner: { name: "Asha Verma", email: `asha.${unique()}@learners.e2e.test` }, mine: true });
  await page.addInitScript(([key, token, t]) => {
    localStorage.setItem(key!, token!);
    localStorage.setItem("parikshaa.learn.theme", t!);
  }, [`parikshaa.practice.${site}.session`, day.token, theme]);
  return { site, day };
}

test("the sheet and a lesson on a laptop: standing from the API, done, quiz and note sent", async ({ page, request }) => {
  const { site, day } = await seeded(page, request, "dark");
  await page.setViewportSize({ width: 1440, height: 900 });
  const [sorting, searching] = day.lessons;

  // The sheet: the plan's track, its first unfinished module open, the learner's standing in words.
  await page.goto(`/practice/${site}/sheet?learn_v2=1&learn_full=1`);
  await expect(page.getByRole("heading", { level: 1, name: day.track.title })).toBeVisible();
  await expect(page.getByRole("progressbar", { name: "Sheet progress" })).toHaveAttribute("aria-valuetext", "2 of 5 done");
  await expect(page.getByRole("button", { name: /Sorting/ })).toHaveAttribute("aria-expanded", "true");
  const tried = page.getByRole("listitem").filter({ has: page.getByRole("link", { name: day.now.title, exact: true }) }).filter({ hasText: "Problem" });
  await expect(tried).toContainText("Tried, not solved yet");
  await expect(page.getByRole("listitem").filter({ has: page.getByRole("link", { name: sorting!.title, exact: true }) }).filter({ hasText: "Lesson" })).toContainText("Done");
  const next = page.getByRole("region", { name: "Up next" });
  await expect(next).toContainText(day.now.title);
  expect(await seriousOrCritical(page)).toEqual([]);
  await page.getByRole("searchbox", { name: "Search this sheet" }).fill("search");
  await expect(page.getByRole("link", { name: searching!.title })).toBeVisible();
  await expect(page.getByRole("link", { name: "Shortest paths" })).toHaveCount(0);

  // The lesson, from the sheet: Markdown as elements, its place in the track.
  await page.getByRole("link", { name: searching!.title }).click();
  await expect(page).toHaveURL(new RegExp(`/practice/${site}/lessons/${searching!.slug}\\?track=${day.track.slug}$`));
  await expect(page.getByRole("heading", { level: 1, name: searching!.title })).toBeVisible();
  await expect(page.getByRole("heading", { name: "The loop" })).toBeVisible();
  await expect(page.locator(".ll-body pre code")).toContainText("int mid = lo + (hi - lo) / 2;");
  await expect(page.getByText("Module 2 · item 1 of 2")).toBeVisible();
  await expect(page.getByRole("link", { name: /Next: Binary search/ })).toHaveAttribute("href", /\/problems\//);
  expect(await seriousOrCritical(page)).toEqual([]);

  // Done, with the lesson's coins.
  const done = page.waitForResponse((r) => r.url().endsWith(`/lessons/${searching!.slug}/done`) && r.request().method() === "POST");
  await page.getByRole("button", { name: "Mark as done" }).click();
  expect((await done).status()).toBe(200);
  await expect(page.getByText(/^Lesson done\./)).toBeVisible();

  // The quiz: both right this time.
  const quiz = page.getByRole("region", { name: "Check yourself" });
  await quiz.getByRole("radio", { name: "Merge sort" }).check();
  await quiz.getByRole("radio", { name: "11" }).check();
  await quiz.getByRole("button", { name: "Check my answers" }).click();
  await expect(quiz.getByRole("status")).toContainText("2 of 2 right");
  expect(await seriousOrCritical(page)).toEqual([]);

  // A note on the lesson, saved and shown as Markdown.
  const note = page.getByRole("region", { name: "My note" });
  await note.getByRole("button", { name: "Write a note" }).click();
  await note.getByRole("textbox").fill("Halve, and keep **lo** and **hi** honest.");
  const saved = page.waitForResponse((r) => r.url().endsWith(`/notes/lesson/${searching!.slug}`) && r.request().method() === "PUT");
  await note.getByRole("button", { name: "Save" }).click();
  expect((await saved).status()).toBe(200);
  await expect(note.locator("strong", { hasText: "lo" })).toBeVisible();

  // Back on the sheet, the lesson is done.
  await page.getByRole("link", { name: day.track.title }).first().click();
  await expect(page.getByRole("progressbar", { name: "Sheet progress" })).toHaveAttribute("aria-valuetext", "3 of 5 done");
});

test("on a phone, on paper: the sheet and a lesson fit and pass axe; signed out the lesson still reads", async ({ page, request }) => {
  const { site, day } = await seeded(page, request, "light");
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(`/practice/${site}/sheet?learn_v2=1&learn_full=1`);
  await expect(page.getByRole("heading", { level: 1, name: day.track.title })).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
  expect(await seriousOrCritical(page)).toEqual([]);
  await page.goto(`/practice/${site}/lessons/${day.lessons[1]!.slug}?learn_v2=1&learn_full=1`);
  await expect(page.getByRole("region", { name: "Check yourself" })).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
  expect(await seriousOrCritical(page)).toEqual([]);

  // Previous and Next carry the other item's title: a long one wraps inside its button on a 320 px phone
  // (staging T2, 4 Dec 2026: "Next: <title>" pushed lesson pages up to 97 px wider than the screen).
  const long = ", with a title long enough that it cannot sit on one line of a small phone";
  await page.setViewportSize({ width: 320, height: 700 });
  const before = page.locator(".ll-foot a.ln-btn").first();
  await expect(before).toBeVisible();
  // The title is lengthened in place: the track comes through the service worker, which page.route does not see.
  await before.evaluate((link, more) => {
    const label = [...link.childNodes].find((n) => n.nodeType === Node.TEXT_NODE && (n.textContent ?? "").trim() !== "");
    if (label === undefined) throw new Error("the Previous button has no text");
    label.textContent = `${label.textContent ?? ""}${more}`;
  }, long);
  await expect(before).toContainText(long.slice(2));
  expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBeLessThanOrEqual(0);
  await page.setViewportSize({ width: 390, height: 844 });

  await page.evaluate((key) => localStorage.removeItem(key), `parikshaa.practice.${site}.session`);
  await page.addInitScript((key) => localStorage.removeItem(key), `parikshaa.practice.${site}.session`);
  await page.reload();
  await expect(page.getByRole("heading", { level: 1, name: day.lessons[1]!.title })).toBeVisible();
  await expect(page.getByText("Sign in for the quiz, a note and your progress")).toBeVisible();
  await expect(page.getByRole("region", { name: "Check yourself" })).toHaveCount(0);
});
