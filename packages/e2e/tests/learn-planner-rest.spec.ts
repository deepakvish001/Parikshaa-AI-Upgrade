import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";
import { ok } from "./learn-planner-seed.js";
import { planLearner, seedPlannerRest } from "./learn-planner-rest-seed.js";

/**
 * The rest of the plan on the real API and database: the problems a learner's target company asks, in the review and in
 * the plan with why they are there; a sprint closed and its quiz taken, or skipped; and a lesson opened outside a course
 * in the learner's own code language. At three widths nothing runs past the edge and axe finds nothing serious.
 */
let SITE = "";
let staff = "";

test.describe.configure({ mode: "serial" });

test.beforeAll(async ({ request, browserName }) => {
  SITE = `e2e-plan-rest-${browserName}`;
  staff = await seedPlannerRest(request, SITE);
});

async function sound(page: Page, where: string) {
  // From its top: a button scrolled half under the bar that stays is measured as half a button.
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.addStyleTag({ content: "*, *::before, *::after { animation: none !important; transition: none !important; }" });
  const result = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22a", "wcag22aa"]).analyze();
  expect(result.violations.filter((v) => v.impact === "serious" || v.impact === "critical").map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(" ")).join(", ")}`), where).toEqual([]);
  expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth), `${where}: past the edge`).toBeLessThanOrEqual(0);
}

for (const [name, viewport] of [
  ["a laptop (1440 px)", { width: 1440, height: 900 }],
  ["a phone (390 px)", { width: 390, height: 844 }],
  ["a small phone (320 px)", { width: 320, height: 640 }],
] as const) {
  test(`company problems in a plan, a closed sprint and its quiz, on ${name}`, async ({ page, request }) => {
    test.setTimeout(120_000);
    await page.setViewportSize(viewport);
    await page.emulateMedia({ reducedMotion: "reduce" });
    const { token } = await planLearner(request, SITE, `meera-${viewport.width}@${SITE}.test`);
    await page.goto(`/practice/${SITE}/plan?learn_v2=1`);
    await page.evaluate(([key, value]) => localStorage.setItem(key!, value!), [`parikshaa.practice.${SITE}.session`, token]);

    await page.goto(`/practice/${SITE}/plan/new/review`);
    const part = page.getByRole("region", { name: "Problems of your target companies" });
    await expect(part.getByRole("listitem")).toHaveCount(2);
    await expect(part).toContainText("Asked at Acme Labs");
    await part.getByRole("button", { name: /^Remove: Longest window/ }).click();
    await expect(part.getByRole("button", { name: /^Put back: Longest window/ })).toBeVisible();
    await sound(page, "review");
    await page.getByRole("button", { name: "Make this plan" }).click();
    await expect(page.getByRole("heading", { level: 1, name: "Your plan is made" })).toBeVisible();
    await page.getByRole("button", { name: "Open my plan" }).click();

    // The whole plan is one sprint: its lesson, its two questions, the company's problem and the revision.
    await page.goto(`/practice/${SITE}/plan/sprints/1`);
    await expect(page.getByText(/Problem · Asked at Acme Labs/)).toBeVisible();
    await expect(page.getByRole("link", { name: /Longest window/ })).toHaveCount(0);
    const ticks = page.getByRole("checkbox", { name: /^Done: / });
    for (const tick of await ticks.all()) {
      await tick.click();
      await expect(tick).toBeChecked();
    }
    await page.getByRole("button", { name: "Close sprint" }).click();
    await expect(page.getByRole("heading", { name: "Sprint 1 is complete" })).toBeVisible();
    await sound(page, "the closed sprint");

    await page.getByRole("link", { name: "Take the quiz of Sprint 1" }).click();
    await expect(page.getByRole("heading", { level: 1, name: "Sprint 1 quiz" })).toBeVisible();
    // By keyboard: into the first question's choices, and its second one.
    await page.getByRole("radio", { name: "Linear search" }).focus();
    await page.keyboard.press("ArrowDown");
    await expect(page.getByRole("radio", { name: "Binary search" })).toBeChecked();
    await page.getByRole("radio", { name: "The newest item" }).check();
    await sound(page, "the quiz");
    await page.getByRole("button", { name: "Hand in" }).click();
    await expect(page.getByRole("heading", { name: "Not passed yet: 1 of 2 right" })).toBeFocused();
    await expect(page.getByText("The answer is The oldest item.")).toBeVisible();
    await sound(page, "the result");
    await page.getByRole("link", { name: "Open revision" }).click();
    await expect(page.getByText("What does a queue give back first?").first()).toBeVisible();
    await page.goto(`/practice/${SITE}/plan/sprints/1`);
    await expect(page.getByText("1 of 2", { exact: true })).toBeVisible();
  });
}

test("a lesson outside a course opens in the learner's code language, with the way to every other", async ({ page, request }) => {
  const { token } = await planLearner(request, SITE, `java@${SITE}.test`);
  await ok(request, "put", `/practice/${SITE}/account/preferences`, { theme: null, textLang: null, codeLang: "java", editor: { fontSize: 14, tabSize: null, font: "learn", colours: "page" }, hideDifficulty: false, hideCompanies: false }, token);
  await page.goto(`/practice/${SITE}/plan?learn_v2=1`);
  await page.evaluate(([key, value]) => localStorage.setItem(key!, value!), [`parikshaa.practice.${SITE}.session`, token]);
  await page.goto(`/practice/${SITE}/lessons/reading-input`);
  await expect(page.getByText("Code in Java, your language.")).toBeVisible();
  await expect(page.getByText("in.nextInt()")).toBeVisible();
  await expect(page.getByText("cin >> n")).toHaveCount(0);
  await sound(page, "the lesson");
  await page.getByRole("button", { name: "Show every language" }).click();
  await expect(page.getByRole("tab", { name: "C++" })).toBeVisible();
});

test("staff close the company problems and the quiz, and learners are offered neither", async ({ page, request }) => {
  const read = await request.get("/api/practice-admin/planner", { headers: { authorization: `Bearer ${staff}` } });
  const { config, version } = (await read.json()) as { config: Record<string, unknown>; version: number };
  await ok(request, "put", "/practice-admin/planner", { version, config: { ...config, companies: { on: false, max: 10 }, sprintQuiz: false } }, staff);
  // The planner's setting is kept half a minute, and what it offers five, except in the process that saved it: this one.
  const { token } = await planLearner(request, SITE, `off@${SITE}.test`);
  await page.goto(`/practice/${SITE}/plan?learn_v2=1`);
  await page.evaluate(([key, value]) => localStorage.setItem(key!, value!), [`parikshaa.practice.${SITE}.session`, token]);
  await page.goto(`/practice/${SITE}/plan/new/review`);
  await expect(page.getByText(/of study in all\./)).toBeVisible();
  await expect(page.getByText(/tasks? in \d+ sprints?/)).toBeVisible();
  await expect(page.getByRole("region", { name: "Problems of your target companies" })).toHaveCount(0);
  await page.getByRole("button", { name: "Make this plan" }).click();
  await expect(page.getByRole("heading", { level: 1, name: "Your plan is made" })).toBeVisible();
  await page.goto(`/practice/${SITE}/plan/quiz/1`);
  await expect(page.getByText("There is no quiz here")).toBeVisible();
});
