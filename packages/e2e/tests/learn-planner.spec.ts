import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";
import { DEFAULT_PLANNER_CONFIG } from "@parikshaa/core";
import { ok, seedPlanner } from "./learn-planner-seed.js";

/**
 * The planner (TP3; packages/web/src/learn/LearnPlanner.tsx) on the real API and database: staff set what it offers and
 * turn it on; a learner comes from the landing through the wizard's steps to a plan, sees it on the dashboard and on
 * home, times a task on its lesson, finishes it, adjusts the plan, moves a task by hand, takes a change back, reads the
 * same tasks as a sheet, and keeps a second prep beside it. At a laptop's width and a phone's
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
  test(`from the landing to a plan, a timed task, an adjusted week, a moved task and a second prep, on ${name}`, async ({ page, request }) => {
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
    await expect(page.getByRole("progressbar", { name: "Prep done" })).toHaveAttribute("aria-valuenow", "0");
    await sound(page, "dashboard");
    await page.getByRole("link", { name: "Sorting: the idea", exact: true }).click();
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
    await expect(page.getByRole("progressbar", { name: "Prep done" })).not.toHaveAttribute("aria-valuenow", "0");
    await page.goto(`/practice/${SITE}/plan/sprints/1`);
    await expect(page.getByRole("button", { name: "Close sprint" })).toBeDisabled();
    await sound(page, "the whole plan");

    await page.goto(`/practice/${SITE}/plan`);
    // Four hours a day in place of one: the outcome is shown before anything moves.
    await page.getByRole("button", { name: "Adjust", exact: true }).click();
    const adjust = page.getByRole("dialog", { name: "Adjust my prep" });
    await adjust.getByRole("button", { name: /^Daily time/ }).click();
    for (const part of ["Weekdays", "Weekends"]) for (let i = 0; i < 12; i++) await adjust.getByRole("button", { name: `${part}: 15 minutes more` }).click();
    await expect(adjust.getByText(/to a new day/)).toBeVisible();
    await expect(adjust.getByText(/^Your last day/)).toBeVisible();
    await sound(page, "adjust");
    const last = await adjust.getByText(/^Your last day/).textContent();
    await adjust.getByRole("button", { name: "Update my prep" }).click();
    await expect(adjust).toBeHidden();
    await expect(page.getByRole("status").filter({ hasText: "Your prep is updated." })).toBeVisible();
    expect(last).toMatch(/^Your last day: .+ to .+/);

    // A task sent to another day by its button; on the laptop, dragged there too.
    const movable = page.getByRole("button", { name: /^Move .* to another day$/ });
    await movable.first().click();
    const move = page.getByRole("dialog", { name: "Move to another day" });
    const title = (await move.locator("p").first().textContent())!;
    await sound(page, "move");
    await move.locator(".mx-kinds button").nth(5).click();
    await expect(move).toBeHidden();
    await expect(page.getByRole("status").filter({ hasText: /^Moved to / })).toBeVisible();
    if (viewport.width > 1180) {
      // Both ends of the way in view: a page that scrolls under a held card starts no drag.
      await page.setViewportSize({ width: viewport.width, height: 2000 });
      const card = page.getByRole("article").filter({ hasText: title });
      const today = page.locator('.mb-day[aria-current="date"]');
      await card.dragTo(today);
      await expect(today.getByRole("article").filter({ hasText: title })).toBeVisible();
      await page.setViewportSize(viewport);
    }

    // The history has each change; the latest is taken back.
    await page.getByRole("button", { name: "History" }).click();
    const history = page.getByRole("dialog", { name: "History" });
    const changes = history.getByRole("listitem");
    const count = viewport.width > 1180 ? 4 : 3;
    await expect(changes).toHaveCount(count);
    await expect(history.getByRole("button", { name: "Undo this change" })).toHaveCount(1);
    await sound(page, "history");
    await history.getByRole("button", { name: "Undo this change" }).click();
    await expect(page.getByRole("status").filter({ hasText: "That change is undone." })).toBeVisible();
    await page.getByRole("button", { name: "History" }).click();
    await expect(changes).toHaveCount(count - 1);
    await page.keyboard.press("Escape");

    // The same tasks as a sheet, which the page remembers.
    await page.getByRole("radio", { name: "Sheet" }).click();
    await expect(page.getByRole("region", { name: "Topics of this prep" })).toBeVisible();
    await sound(page, "sheet");
    await page.reload();
    await expect(page.getByRole("region", { name: "Topics of this prep" })).toBeVisible();
    await page.getByRole("radio", { name: "Board", exact: true }).click();

    // A second prep beside it: made by the API, found on My prep, opened, renamed, and deleted.
    const draft = { answers: {}, template: null, codeLang: "cpp", deadline: new Date(Date.now() + 60 * 86_400_000).toISOString().slice(0, 10), subjects: [{ subject: "dsa", level: "basics" }], dailyMinutes: 60, weekendMinutes: null, offDays: [], removed: [], onlyFits: false, name: "GATE CS" };
    const { id } = await ok(request, "put", `/practice/${SITE}/planner/draft`, { step: "review", draft }, token as string);
    await ok(request, "post", `/practice/${SITE}/planner`, { draft: id }, token as string);
    await page.goto(`/practice/${SITE}/plan/all`);
    await expect(page.getByRole("article")).toHaveCount(2);
    await sound(page, "every prep");
    await page.getByRole("button", { name: "Open Campus placement" }).click();
    await page.getByRole("button", { name: "Campus placement", exact: true }).click();
    await sound(page, "the other preps");
    await page.getByRole("group", { name: "My preps" }).getByRole("button", { name: /^GATE CS/ }).click();
    await expect(page.getByRole("heading", { level: 1, name: "GATE CS" })).toBeVisible();
    await page.goto(`/practice/${SITE}/plan/all`);
    await page.getByRole("button", { name: "More for GATE CS" }).click();
    await page.getByRole("menuitem", { name: "Rename" }).click();
    await page.getByRole("textbox", { name: "Name of this prep" }).fill("GATE 2028");
    await page.getByRole("button", { name: "Save" }).click();
    await page.getByRole("button", { name: "More for GATE 2028" }).click();
    await page.getByRole("menuitem", { name: "Delete" }).click();
    await sound(page, "delete");
    await page.getByRole("dialog").getByRole("button", { name: "Delete" }).click();
    await expect(page.getByRole("article")).toHaveCount(1);
    await page.goto(`/practice/${SITE}/plan`);
    await expect(page.getByRole("heading", { level: 1, name: "Campus placement" })).toBeVisible();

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
