import { expect, test, type Page } from "@playwright/test";
import { ok, seedPlanner } from "../tests/learn-planner-seed.js";
import { setupOnce } from "./setup-once.js";
import { expectWhole } from "./whole.js";

/**
 * The planner (TP3) held to its images: the landing signed out, the wizard's subjects, the dashboard and the whole
 * plan, at 1440 and 390, dark (Learn's default) and light. Less motion is asked for, so the landing's demo stands
 * still on its first step. What the date changes is masked.
 */
const SITE = "visual-learn-planner";
let token = "";

test.beforeAll(async ({ request }, info) => {
  token = await setupOnce(info, async () => {
    await seedPlanner(request, SITE);
    const token = (await ok(request, "post", `/practice/${SITE}/signup`, { name: "Meera Iyer", email: `meera@${SITE}.test`, password: "Practice-pass-1" }))["token"] as string;
    const deadline = new Date(Date.now() + 90 * 86_400_000).toISOString().slice(0, 10);
    const draft = { answers: { aim: "first-job", experience: "student", companies: "campus", region: "india" }, template: "campus", codeLang: "cpp", deadline, subjects: [{ subject: "dsa", level: "basics" }], dailyMinutes: 120, weekendMinutes: null, offDays: [], removed: [], onlyFits: false };
    const { id } = await ok(request, "put", `/practice/${SITE}/planner/draft`, { step: "subjects", draft }, token);
    await ok(request, "post", `/practice/${SITE}/planner`, { draft: id }, token);
    // Another draft, for the wizard's page.
    await ok(request, "put", `/practice/${SITE}/planner/draft`, { step: "subjects", draft }, token);
    return token;
  });
});

/**
 * What the date changes, masked. A mask is as wide as its text ("Thu 24 Dec", "Fri 25 Dec"), so each day drew another
 * picture: those that end with their text are given one size first.
 */
const dated = async (page: Page) => {
  await page.addStyleTag({ content: ".lc-day-name .ln-faint, .lc-dayrow .ln-faint { display: inline-block; width: 5.5rem; overflow: hidden; white-space: nowrap; } .lc-foot-date { width: 26rem; max-width: 100%; height: 4rem; overflow: hidden; }" });
  return [page.locator(".lc-sub"), page.locator(".lc-day-name .ln-faint"), page.locator(".lc-foot-date"), page.locator(".lc-sprint-main .lc-task-meta"), page.locator(".lc-dayrow .ln-faint")];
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
      await expect(page.getByRole("heading", { level: 2, name: "Overall progress" })).toBeVisible();
      await expectWhole(page, `learn-planner-dashboard-${width}-${theme}.png`, { mask: await dated(page) });
      await page.goto(`/practice/${SITE}/plan/sprints/1`);
      await expect(page.getByRole("heading", { name: "Close this sprint" })).toBeVisible();
      await expectWhole(page, `learn-planner-sprint-${width}-${theme}.png`, { mask: await dated(page) });
    });
  }
}
