import { expect, test, type Page } from "@playwright/test";
import { ok, seedPlanner } from "../tests/learn-planner-seed.js";
import { setupOnce } from "./setup-once.js";
import { expectWhole } from "./whole.js";

/**
 * The planner held to its images: the landing signed out, the wizard's subjects, the open prep as a board and as a
 * sheet, every prep the learner keeps, "Adjust my prep", the history, and the whole prep, at 1440 and 390, dark (Learn's
 * default) and light. Less motion is asked for, so the landing's demo stands still on its first step. What the date
 * changes is masked.
 */
const SITE = "visual-learn-planner";
let token = "";

test.beforeAll(async ({ request }, info) => {
  token = await setupOnce(info, async () => {
    await seedPlanner(request, SITE);
    const token = (await ok(request, "post", `/practice/${SITE}/signup`, { name: "Meera Iyer", email: `meera@${SITE}.test`, password: "Practice-pass-1" }))["token"] as string;
    // A day in India, as the planner counts: after 18:30 UTC it is tomorrow there.
    const day = (n: number) => new Date(Date.now() + n * 86_400_000 + 5.5 * 3_600_000).toISOString().slice(0, 10);
    const deadline = day(90);
    const draft = { answers: { aim: "first-job", experience: "student", companies: "campus", region: "india" }, template: "campus", codeLang: "cpp", deadline, subjects: [{ subject: "dsa", level: "basics" }], dailyMinutes: 120, weekendMinutes: null, offDays: [], removed: [], onlyFits: false };
    const { id } = await ok(request, "put", `/practice/${SITE}/planner/draft`, { step: "subjects", draft }, token);
    await ok(request, "post", `/practice/${SITE}/planner`, { draft: id }, token);
    // One kept beside it, then this one: some of it done, a holiday ahead.
    const second = await ok(request, "put", `/practice/${SITE}/planner/draft`, { step: "review", draft: { ...draft, name: "Coding contests", dailyMinutes: 60 } }, token);
    await ok(request, "post", `/practice/${SITE}/planner`, { draft: second["id"] }, token);
    const headers = { authorization: `Bearer ${token}` };
    const { plans } = (await (await request.get(`/api/practice/${SITE}/planner/plans`, { headers })).json()) as { plans: { id: string; name: string }[] };
    await ok(request, "post", `/practice/${SITE}/planner/plans/${plans.find((p) => p.name === "Campus placement")!.id}/open`, {}, token);
    const { tasks } = (await (await request.get(`/api/practice/${SITE}/planner/tasks`, { headers })).json()) as { tasks: { id: string }[] };
    await ok(request, "put", `/practice/${SITE}/plan/tasks/${tasks[0]!.id}`, { done: true }, token);
    await ok(request, "post", `/practice/${SITE}/planner/adjust`, { preview: false, span: { from: day(1), to: day(1), minutes: 0, kind: "off", reason: "Going home" }, fit: "move" }, token);
    // Another draft, for the wizard's page.
    await ok(request, "put", `/practice/${SITE}/planner/draft`, { step: "subjects", draft }, token);
    return token;
  });
});

/**
 * What the date changes, masked: the days it names, and a prep's small bars, whose weeks start on Mondays. A mask is as
 * wide as its text ("Thu 24 Dec", "Fri 25 Dec"), so each day drew another picture: those that end with their text are
 * given one size first.
 */
const dated = async (page: Page) => {
  // Today has a line around it, a hair outside the mask over the days: around another column each morning.
  await page.addStyleTag({ content: ".lc-dayrow .ln-faint { display: inline-block; width: 5.5rem; overflow: hidden; white-space: nowrap; } .mb-day { border-color: transparent !important; box-shadow: none !important; }" });
  return [page.locator(".ln-dated"), page.locator(".lc-sub"), page.locator(".lc-sprint-main .lc-task-meta"), page.locator(".lc-dayrow .ln-faint"), page.locator(".pl-weeks")];
};

for (const theme of ["dark", "light"] as const) {
  for (const width of [1440, 390] as const) {
    test(`the planner at ${width}, ${theme}`, async ({ page }) => {
      await page.setViewportSize({ width, height: width === 1440 ? 900 : 844 });
      await page.emulateMedia({ reducedMotion: "reduce" });
      await page.addInitScript((t) => localStorage.setItem("parikshaa.learn.theme", t), theme);
      await page.goto(`/practice/${SITE}/plan?learn_v2=1`);
      await expect(page.getByRole("link", { name: "Make my plan" })).toBeVisible();
      await expectWhole(page, `learn-planner-landing-${width}-${theme}.png`);
      await page.evaluate(([key, value]) => localStorage.setItem(key!, value!), [`parikshaa.practice.${SITE}.session`, token]);
      await page.goto(`/practice/${SITE}/plan/new/subjects`);
      await expect(page.getByRole("heading", { level: 1, name: "Choose your subjects" })).toBeVisible();
      await expectWhole(page, `learn-planner-subjects-${width}-${theme}.png`);
      await page.goto(`/practice/${SITE}/plan`);
      await expect(page.getByRole("progressbar", { name: "Prep done" })).toBeVisible();
      await expect(page.getByRole("list", { name: /^Days from/ }).first()).toBeVisible();
      // The prep starts today: from a Friday on it runs into next week, and how many tasks this week's tallest day has goes
      // with the day too. Its first week, at the height it has in the image (to a tenth: what stands under it is rounded by it).
      const week = await page.addStyleTag({ content: `.mb-board section + section { display: none; } .mb-board .mb-days { box-sizing: border-box; height: ${width === 1440 ? 643.9 : 652}px; }` });
      await expectWhole(page, `learn-planner-board-${width}-${theme}.png`, { mask: [...(await dated(page)), page.getByRole("list", { name: /^Days from/ }), page.getByRole("navigation", { name: "Weeks of this prep" })] });
      await week.evaluate((el) => (el as Element).remove());
      await page.getByRole("button", { name: "Adjust" }).click();
      const adjust = page.getByRole("dialog", { name: "Adjust my prep" });
      await expect(adjust.getByText(/to a new day/)).toBeVisible();
      // As wide whatever day it names: "Sat 28 Mar" is narrower than "Sun 29 Mar".
      await adjust.getByText(/^Your last day/).evaluate((el) => (el.style.cssText = "display: inline-block; width: 13rem; overflow: hidden; white-space: nowrap;"));
      await expect(adjust).toHaveScreenshot(`learn-planner-adjust-${width}-${theme}.png`, { mask: [adjust.locator('input[type="date"]'), adjust.getByText(/^Your last day/)] });
      await page.keyboard.press("Escape");
      await page.getByRole("button", { name: "History" }).click();
      const history = page.getByRole("dialog", { name: "History" });
      await expect(history.getByRole("button", { name: "Undo this change" })).toBeVisible();
      // As wide whatever day it names: "31 Dec" is narrower than "30 Dec".
      await page.addStyleTag({ content: ".mx-entry .ln-dated { width: 38px; overflow: hidden; white-space: nowrap; }" });
      await expect(history).toHaveScreenshot(`learn-planner-history-${width}-${theme}.png`, { mask: [history.locator(".ln-dated"), history.locator("p:not(.mx-entry)")] });
      await page.keyboard.press("Escape");
      await page.getByRole("radio", { name: "Sheet" }).click();
      await expect(page.getByRole("table", { name: "Sorting" })).toBeVisible();
      await expectWhole(page, `learn-planner-sheet-${width}-${theme}.png`, { mask: await dated(page) });
      await page.getByRole("radio", { name: "Board", exact: true }).click();
      await page.goto(`/practice/${SITE}/plan/all`);
      await expect(page.getByRole("heading", { level: 2, name: "Coding contests" })).toBeVisible();
      await expectWhole(page, `learn-planner-all-${width}-${theme}.png`, { mask: await dated(page) });
      await page.goto(`/practice/${SITE}/plan/sprints/1`);
      await expect(page.getByRole("heading", { name: "Close this sprint" })).toBeVisible();
      await expectWhole(page, `learn-planner-sprint-${width}-${theme}.png`, { mask: await dated(page) });
    });
  }
}
