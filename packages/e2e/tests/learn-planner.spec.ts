import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";
import { DEFAULT_PLANNER_CONFIG } from "@parikshaa/core";
import { ok, seedPlanner } from "./learn-planner-seed.js";

/**
 * The planner (TP3; packages/web/src/learn/LearnPlanner.tsx) on the real API and database: staff set what it offers and
 * turn it on; a learner comes from the landing through the wizard's steps to a plan, sees it on the dashboard and on
 * home, times a task on its lesson, finishes it, adjusts the plan and takes a break. At a laptop's width and a phone's
 * nothing runs past the page's edge and axe finds nothing serious or critical.
 */
const PASSWORD = "Practice-pass-1";
let SITE = "";

test.describe.configure({ mode: "serial" });

test.beforeAll(async ({ request, browserName }) => {
  SITE = `e2e-planner-${browserName}`;
  await seedPlanner(request, SITE);
});

async function sound(page: Page, where: string) {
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
  test(`from the landing to a plan, a timed task, an adjusted week and a break, on ${name}`, async ({ page, request }) => {
    test.setTimeout(120_000);
    await page.setViewportSize(viewport);
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto(`/practice/${SITE}/plan?learn_v2=1`);
    await expect(page.getByRole("heading", { level: 1, name: DEFAULT_PLANNER_CONFIG.landing.headline })).toBeVisible();
    await expect(page.getByRole("link", { name: "Make my plan" })).toHaveAttribute("href", `/practice/${SITE}/signin?next=plan%2Fnew`);
    await sound(page, "landing, signed out");

    const { token } = await ok(request, "post", `/practice/${SITE}/signup`, { name: "Meera Iyer", email: `meera-${viewport.width}@${SITE}.test`, password: PASSWORD });
    await page.evaluate(([key, value]) => localStorage.setItem(key!, value!), [`parikshaa.practice.${SITE}.session`, token as string]);
    await page.goto(`/practice/${SITE}/plan/new`);
    await expect(page.getByRole("heading", { level: 1, name: "About you" })).toBeVisible();
    for (const answer of ["My first job", "Still studying", "Campus recruiters", "India", "C++"]) await page.getByRole("radio", { name: answer, exact: true }).check();
    await sound(page, "about");
    await page.getByRole("button", { name: "Continue" }).click();

    await expect(page.getByText("Best match")).toBeVisible();
    await page.getByRole("radio", { name: /Campus placement/ }).check();
    await sound(page, "goal");
    // Left and opened again, the wizard goes on where it was.
    await page.getByRole("button", { name: "Continue" }).click();
    await expect(page.getByRole("heading", { level: 1, name: "Choose your subjects" })).toBeVisible();
    await page.goto(`/practice/${SITE}/plan`);
    await page.getByRole("link", { name: "Continue your plan" }).click();
    await expect(page.getByRole("heading", { level: 1, name: "Choose your subjects" })).toBeVisible();
    await expect(page.getByRole("checkbox", { name: /Placement DSA/ })).toBeChecked();
    await sound(page, "subjects");
    await page.getByRole("button", { name: "Continue" }).click();

    await expect(page.getByRole("heading", { level: 1, name: "Your week" })).toBeVisible();
    await page.getByRole("group", { name: "Time on a study day" }).getByRole("radio", { name: "1h", exact: true }).check();
    await page.getByRole("group", { name: "Time on Saturday and Sunday" }).getByRole("radio", { name: "Same as other days" }).check();
    await sound(page, "hours");
    await page.getByRole("button", { name: "Continue" }).click();

    await page.getByRole("checkbox", { name: /Trees/ }).check();
    await sound(page, "known");
    await page.getByRole("button", { name: "Continue" }).click();
    await expect(page.getByText("3h 10m of study in all.")).toBeVisible();
    await expect(page.getByRole("button", { name: "Put back: Trees" })).toBeVisible();
    await sound(page, "review");
    await page.getByRole("button", { name: "Make this plan" }).click();
    await expect(page.getByRole("heading", { level: 1, name: "Your plan is made" })).toBeVisible();
    await sound(page, "ready");
    await page.getByRole("button", { name: "Open my plan" }).click();

    // One lesson of 45 minutes a day: four days, and the sprint's revision.
    await expect(page.getByRole("heading", { level: 1, name: "Campus placement" })).toBeVisible();
    await expect(page.getByRole("progressbar", { name: "Plan done" })).toHaveAttribute("aria-valuenow", "0");
    await sound(page, "dashboard");
    await page.getByRole("link", { name: /^Go on with your plan/ }).click();
    await expect(page).toHaveURL(new RegExp(`/lessons/sorting-the-idea$`));
    const bar = page.getByRole("region", { name: "Your plan's task" });
    await expect(bar.getByRole("timer")).toHaveText(/0:0[2-9]/, { timeout: 15_000 });
    await bar.getByRole("button", { name: /^Task 1 \// }).click();
    await expect(bar.getByText("In progress")).toBeVisible();
    await sound(page, "task bar");
    await page.keyboard.press("Escape");
    await bar.getByRole("button", { name: "Pause the timer" }).click();

    // The task's tick on the dashboard, and the day on home.
    await page.goto(`/practice/${SITE}/plan`);
    await page.getByRole("checkbox", { name: "Done: Sorting: the idea" }).click();
    await expect(page.getByRole("progressbar", { name: "Plan done" })).not.toHaveAttribute("aria-valuenow", "0");
    await page.goto(`/practice/${SITE}/plan/sprints/1`);
    await expect(page.getByRole("button", { name: "Close sprint" })).toBeDisabled();
    await sound(page, "the whole plan");

    await page.goto(`/practice/${SITE}/plan`);
    await page.getByRole("button", { name: "Plan options" }).click();
    await page.getByRole("menuitem", { name: "Adjust plan" }).click();
    const adjust = page.getByRole("dialog", { name: "Adjust plan" });
    await adjust.getByRole("group", { name: "Time on a study day" }).getByRole("radio", { name: "4h", exact: true }).check();
    await adjust.getByRole("button", { name: "Check the date" }).click();
    await expect(adjust.getByRole("status")).toContainText("sooner than now");
    await sound(page, "adjust");
    await adjust.getByRole("button", { name: "Adjust plan" }).click();
    await expect(adjust).toBeHidden();
    await page.getByRole("button", { name: "Plan options" }).click();
    await page.getByRole("menuitem", { name: "Take a break" }).click();
    const rest = page.getByRole("dialog", { name: "Take a break" });
    await sound(page, "break");
    await rest.getByRole("button", { name: "Take a break" }).click();
    await expect(page.getByRole("heading", { name: /^You are on a break until/ })).toBeVisible();
    await page.getByRole("button", { name: "Resume now" }).click();
    await expect(page.getByRole("heading", { name: /^You are on a break until/ })).toHaveCount(0);

    await page.goto(`/practice/${SITE}/aaj`);
    if (viewport.width > 1180) {
      const card = page.getByRole("region", { name: "Daily planner" });
      await expect(card.getByRole("tab", { name: /^Ongoing/ })).toBeVisible();
      // The chosen tab looks chosen: underlined, on no button's background.
      const looks = await card.getByRole("tab").evaluateAll((tabs) => tabs.map((t) => [t.getAttribute("aria-selected"), getComputedStyle(t).backgroundColor, getComputedStyle(t).borderBottomColor]));
      expect(looks.map(([, back]) => back)).toEqual(Array(3).fill("rgba(0, 0, 0, 0)"));
      expect(new Set(looks.filter(([on]) => on === "false").map(([, , line]) => line)).size).toBe(1);
      expect(looks.find(([on]) => on === "true")![2]).not.toBe(looks.find(([on]) => on === "false")![2]);
      await sound(page, "home");
    }
  });
}
