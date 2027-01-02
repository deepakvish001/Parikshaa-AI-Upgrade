import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";
import { verifyLearner } from "../src/database.js";
import { seedLearnDay, type LearnDay } from "./learn-day.js";
import { pasteOver } from "./web-studio-seed.js";

/**
 * Sahayak's panel on the real API (tracker row 140, K2-6), flag `learn_v2`
 * on. The e2e stack answers with its fake model (`api/src/fake-model.ts`):
 * no real AI provider is called. On a laptop: a wrong submission, "Fail kyun?
 * Poochho" in the workspace, a review of it and a doubt, the credits going
 * down by each ask's cost, the conversation kept after a reload. On a phone,
 * on paper: Aaj's "Ask why it fails" and a lesson's "ask Sahayak" open its
 * sheet; a lesson's conversation is kept too. Axe finds nothing serious or
 * critical.
 *
 * This is Sahayak with AI on, as a paid plan will have it: the site's
 * overview is answered with `ai: "on"` whatever the stack's default, so the
 * panel is the tutor's. The launch's "Coming soon in paid plan" is
 * learn-ai-soon.spec.ts.
 */

// `aiOn` answers the overview with page.route; WebKit's routing does not see a request from a page the site's
// service worker controls (every page after the first), so service workers are blocked, as Playwright advises.
test.use({ serviceWorkers: "block" });

const unique = () => Math.random().toString(36).slice(2, 8);

async function seriousOrCritical(page: Page): Promise<string[]> {
  await page.addStyleTag({ content: "*, *::before, *::after { animation: none !important; transition: none !important; }" });
  const result = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22a", "wcag22aa"]).analyze();
  return result.violations
    .filter((v) => v.impact === "serious" || v.impact === "critical")
    .map((v) => `${v.id} (${v.impact}): ${v.help} — ${v.nodes.map((n) => n.target.join(" ")).join(", ")}`);
}

/** The site's overview as a paid plan's: AI on (the panel is the tutor's, not "Coming soon"). */
async function aiOn(page: Page): Promise<void> {
  await page.route(/\/api\/practice\/[^/]+\/plus$/, async (route) => {
    const response = await route.fetch();
    await route.fulfill({ response, json: { ...((await response.json()) as Record<string, unknown>), ai: "on" } });
  });
}

async function seeded(page: Page, request: Parameters<typeof seedLearnDay>[0], theme: "dark" | "light", code: boolean): Promise<{ site: string; day: LearnDay }> {
  const site = `learn-${unique()}`;
  const [org, email] = [`e2e-learn-${unique()}`, `asha.${unique()}@learners.e2e.test`];
  const day = await seedLearnDay(request, { org, site, learner: { name: "Asha Verma", email }, code });
  // Sahayak answers a confirmed address alone.
  await verifyLearner(org, email);
  await aiOn(page);
  await page.addInitScript(([key, token, t]) => {
    localStorage.setItem(key!, token!);
    localStorage.setItem("parikshaa.learn.theme", t!);
  }, [`parikshaa.practice.${site}.session`, day.token, theme]);
  return { site, day };
}

async function ask(page: Page, where: ReturnType<Page["getByRole"]>, question: string) {
  await where.getByRole("textbox", { name: "Ask Sahayak" }).fill(question);
  await where.getByRole("button", { name: "Ask · 15 credits" }).click();
  await expect(where.getByRole("log", { name: "Conversation with Sahayak" }).getByText(question)).toBeVisible();
}

test("on a laptop: Fail kyun in the workspace, a review and a doubt, credits going down, kept after a reload", async ({ page, request }) => {
  const { site, day } = await seeded(page, request, "dark", true);
  const slug = day.code!.slug;
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto(`/practice/${site}/problems/${slug}?learn_v2=1&learn_full=1`);
  await expect(page.getByRole("heading", { level: 1, name: day.code!.title })).toBeVisible();
  await expect(page.locator(".cm-content")).toBeVisible();
  // Firefox may write a `fill` in front of the starter code, not over it.
  await pasteOver(page, page.getByRole("textbox", { name: "Your code" }), "print(-1)");
  await page.getByRole("button", { name: "Submit", exact: true }).click();
  const result = page.getByRole("tabpanel", { name: "Result" });
  await expect(result.getByText("Wrong answer", { exact: true })).toBeVisible({ timeout: 30_000 });

  // "Why does it fail? Ask": Sahayak on the last verdict, with the month's free credits.
  await result.getByRole("button", { name: "Why does it fail? Ask" }).click();
  await expect(page.getByRole("heading", { name: "Why did it fail?" })).toBeVisible();
  // The judge stops at the first failing test (test 1), so none of the 4 count as passed.
  await expect(page.getByText("Your last submission: Wrong answer · 0 of 4 tests")).toBeVisible();
  await expect(page.getByText(`On: ${day.code!.title}`)).toBeVisible();
  await expect(page.getByText("100 credits left")).toBeVisible();
  expect(await seriousOrCritical(page)).toEqual([]);

  // A review of that submission (40 credits): the server reads it; the fake model's findings, drawn as Markdown.
  await page.getByRole("button", { name: "Review my last submission · 40 credits" }).first().click();
  const talk = page.getByRole("log", { name: "Conversation with Sahayak" });
  await expect(talk.getByRole("article", { name: "Review of your last submission" })).toContainText("Prints -1 before checking any pair.");
  await expect(page.getByText("60 credits left")).toBeVisible();

  // A doubt (15 credits): the answer's code as text.
  await ask(page, page.locator(".lw-panes"), "Why does test 1 fail?");
  await expect(talk.getByRole("article", { name: "Answer" })).toContainText("Which type");
  await expect(talk.locator(".ln-md pre").last()).toContainText("print(a + b)");
  await expect(page.getByText("45 credits left")).toBeVisible();
  expect(await seriousOrCritical(page)).toEqual([]);

  // Kept by the API: after a reload, Ctrl+J opens the same conversation.
  await page.reload();
  await expect(page.getByRole("heading", { level: 1, name: day.code!.title })).toBeVisible();
  await page.keyboard.press("Control+j");
  await expect(page.getByRole("log", { name: "Conversation with Sahayak" }).getByText("Why does test 1 fail?")).toBeVisible();
  await expect(page.getByRole("log", { name: "Conversation with Sahayak" }).getByRole("article", { name: "Review of your last submission" })).toBeVisible();
});

test("on a phone, on paper: Aaj's Fail kyun and a lesson open Sahayak's sheet, and a lesson's conversation is kept", async ({ page, request }) => {
  const { site, day } = await seeded(page, request, "light", false);
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(`/practice/${site}?learn_v2=1&learn_full=1`);
  await page.getByRole("button", { name: "Ask why it fails" }).click();
  const sheet = page.getByRole("dialog", { name: "Sahayak" });
  await expect(sheet.getByRole("heading", { name: "Why did it fail?" })).toBeVisible();
  await expect(sheet.getByText(`On: ${day.now.title}`)).toBeVisible();
  await ask(page, sheet, "Which option did I miss?");
  await expect(sheet.getByRole("article", { name: "Answer" })).toContainText("Which type");
  await expect(sheet.getByText("85 credits left")).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
  expect(await seriousOrCritical(page)).toEqual([]);
  await sheet.getByRole("button", { name: "Close" }).click();

  // A lesson: Sahayak reads it with the question; the API keeps what was asked.
  const lesson = day.lessons[0]!;
  await page.goto(`/practice/${site}/lessons/${lesson.slug}?learn_v2=1&learn_full=1`);
  await askOnLesson(page);
  await expect(sheet.getByText(`On: ${lesson.title}`)).toBeVisible();
  await ask(page, sheet, "Why does this matter?");
  await expect(sheet.getByText("70 credits left")).toBeVisible();
  await page.reload();
  await askOnLesson(page);
  await expect(sheet.getByRole("log", { name: "Conversation with Sahayak" }).getByText("Why does this matter?")).toBeVisible();
  expect(await seriousOrCritical(page)).toEqual([]);
});

test("on a page with nothing to read, it says what it answers on and leads there", async ({ page, request }) => {
  const { site } = await seeded(page, request, "dark", false);
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto(`/practice/${site}/practice?learn_v2=1&learn_full=1`);
  await page.getByRole("banner").getByRole("button", { name: "Sahayak" }).click();
  const pane = page.getByRole("complementary", { name: "Sahayak" });
  await expect(pane.getByRole("heading", { name: "Sahayak answers on a problem or a lesson" })).toBeVisible();
  // The page beside it gives way: nothing of it is under the pane.
  const [main, side] = await Promise.all([page.getByRole("main").boundingBox(), pane.boundingBox()]);
  expect(main!.x + main!.width).toBeLessThanOrEqual(side!.x + 1);
  expect(await seriousOrCritical(page)).toEqual([]);
  await expect(pane.getByRole("link", { name: "Pick a problem" })).toBeVisible();
  await pane.getByRole("link", { name: "Pick a lesson" }).click();
  await expect(page.getByRole("heading", { level: 1, name: "Courses" })).toBeVisible();
});

/**
 * Opens Sahayak on a lesson once the page has settled. The lesson's way back to its track and its note arrive after the
 * lesson and push the button down; a click while the page moves can press on the button and let go on the article
 * (Firefox in CI), and the sheet never opens.
 */
async function askOnLesson(page: Page): Promise<void> {
  await expect(page.getByRole("main").getByText("DSA for placements", { exact: true }).first()).toBeVisible();
  await expect(page.getByRole("button", { name: "Write a note" })).toBeVisible();
  await page.getByRole("button", { name: "Ask Sahayak about this lesson" }).click();
  await expect(page.getByRole("dialog", { name: "Sahayak" })).toBeVisible();
}
