import { expect, test } from "@playwright/test";
import { planLearner, seedPlannerRest } from "../tests/learn-planner-rest-seed.js";
import { ok } from "../tests/learn-planner-seed.js";
import { setupOnce } from "./setup-once.js";
import { expectWhole } from "./whole.js";

/**
 * The rest of the plan held to its images, at 1440 and 390, dark (Learn's default) and light: the review with the
 * problems of a target company, a closed sprint with its quiz to take, the quiz, and its result. What the date changes is masked.
 */
const SITE = "visual-learn-plan-rest";
/** A learner a theme and width: handing the quiz in changes what the next one would see. */
let learners: Record<string, string> = {};

test.beforeAll(async ({ request }, info) => {
  learners = await setupOnce(info, async () => {
    await seedPlannerRest(request, SITE);
    const made: Record<string, string> = {};
    for (const who of ["1440-dark", "390-dark", "1440-light", "390-light"]) {
      const { token, draft } = await planLearner(request, SITE, `meera-${who}@${SITE}.test`);
      const { plan } = await ok(request, "post", `/practice/${SITE}/planner`, { draft }, token);
      const sprint = (await (await request.get(`/api/practice/${SITE}/planner/sprints/1`, { headers: { authorization: `Bearer ${token}` } })).json()) as { days: { tasks: { id: string }[] }[] };
      expect((plan as { sprints: unknown[] }).sprints).toHaveLength(1);
      for (const t of sprint.days.flatMap((d) => d.tasks)) await ok(request, "put", `/practice/${SITE}/plan/tasks/${t.id}`, { done: true }, token);
      await ok(request, "post", `/practice/${SITE}/planner/sprints/1/wrap`, {}, token);
      // Another draft, for the review.
      await ok(request, "put", `/practice/${SITE}/planner/draft`, { step: "review", draft: { answers: { aim: "first-job", experience: "student", companies: "campus", region: "india" }, template: null, codeLang: "cpp", deadline: new Date(Date.now() + 40 * 86_400_000).toISOString().slice(0, 10), subjects: [{ subject: "dsa", level: "basics" }], dailyMinutes: 120, weekendMinutes: null, offDays: [], removed: [], onlyFits: false } }, token);
      made[who] = token;
    }
    return made;
  });
});

for (const theme of ["dark", "light"] as const) {
  for (const width of [1440, 390] as const) {
    test(`a plan's company problems and a sprint's quiz at ${width}, ${theme}`, async ({ page }) => {
      const shot = (name: string) => `learn-plan-${name}-${width}-${theme}.png`;
      await page.setViewportSize({ width, height: width === 1440 ? 900 : 844 });
      await page.emulateMedia({ reducedMotion: "reduce" });
      await page.addInitScript((t) => localStorage.setItem("parikshaa.learn.theme", t), theme);
      await page.goto(`/practice/${SITE}/plan?learn_v2=1`);
      await page.evaluate(([key, value]) => localStorage.setItem(key!, value!), [`parikshaa.practice.${SITE}.session`, learners[`${width}-${theme}`]!]);
      await page.goto(`/practice/${SITE}/plan/new/review`);
      await expect(page.getByRole("region", { name: "Problems of your target companies" }).getByRole("listitem")).toHaveCount(2);
      // Its dates, whose width a day changes.
      await page.addStyleTag({ content: ".lc-banner p { height: 3rem; overflow: hidden; }" });
      await expectWhole(page, shot("review-companies"), { mask: [page.locator(".lc-banner p")] });
      await page.goto(`/practice/${SITE}/plan/sprints/1`);
      await expect(page.getByRole("link", { name: "Take the quiz of Sprint 1" })).toBeVisible();
      await page.addStyleTag({ content: ".lc-dayrow .ln-faint, .lc-wrap-done .lc-facts > div:first-child { display: inline-block; width: 5.5rem; overflow: hidden; white-space: nowrap; }" });
      await expectWhole(page, shot("sprint-closed"), { mask: [page.locator(".ln-dated"), page.locator(".lc-sub"), page.locator(".lc-sprint-main .lc-task-meta"), page.locator(".lc-dayrow .ln-faint"), page.locator(".lc-wrap-done .lc-facts > div:first-child")] });
      await page.goto(`/practice/${SITE}/plan/quiz/1`);
      await page.getByRole("radio", { name: "Binary search" }).check();
      await expectWhole(page, shot("quiz"));
      await page.getByRole("radio", { name: "The newest item" }).check();
      await page.getByRole("button", { name: "Hand in" }).click();
      await expect(page.getByRole("heading", { name: "Not passed yet: 1 of 2 right" })).toBeVisible();
      await expectWhole(page, shot("quiz-result"));
    });
  }
}
