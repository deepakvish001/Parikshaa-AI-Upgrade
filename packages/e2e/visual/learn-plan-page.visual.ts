import { expect, test } from "@playwright/test";
import { seedCourse } from "../tests/learn-course-seed.js";
import { seedPlanner } from "../tests/learn-planner-seed.js";
import { setupOnce } from "./setup-once.js";
import { expectWhole } from "./whole.js";

/**
 * The plan page (the box, and what was understood) and Practice in the course's order, held to their images, signed
 * out, at 1440 and 390, dark and light. What the date changes is masked; less motion is asked for, so the caret stands.
 */
const PLAN = "visual-learn-plan-page";
const COURSE = "visual-learn-course-order";

test.beforeAll(async ({ request }, info) => {
  await setupOnce(info, async () => {
    await seedPlanner(request, PLAN, true);
    await seedCourse(request, COURSE);
    return "";
  });
});

for (const theme of ["dark", "light"] as const) {
  for (const width of [1440, 390] as const) {
    test(`the plan page and the course's order at ${width}, ${theme}`, async ({ page }) => {
      await page.setViewportSize({ width, height: width === 1440 ? 900 : 844 });
      await page.emulateMedia({ reducedMotion: "reduce" });
      await page.addInitScript((t) => localStorage.setItem("parikshaa.learn.theme", t), theme);
      await page.goto(`/practice/${PLAN}/plan?learn_v2=1`);
      const box = page.getByRole("textbox", { name: "What are you preparing for?" });
      await expect(box).toBeVisible();
      await box.blur();
      // The weeks beside the box, where today's square moves down a row a day.
      await expectWhole(page, `learn-plan-page-box-${width}-${theme}.png`, { mask: [page.locator(".pa-cal")] });
      await box.fill("Campus placement in 2 months, 1 hour a day");
      await box.press("Enter");
      const preview = page.getByRole("region", { name: "Your plan would be" });
      await expect(preview).toContainText("It fits before");
      await expectWhole(page, `learn-plan-page-understood-${width}-${theme}.png`, { mask: [page.getByRole("group", { name: "Ready by" }), preview.locator(".pa-facts dd"), preview.getByRole("status")] });
      await page.goto(`/practice/${COURSE}/practice?learn_v2=1`);
      await expect(page.getByRole("table").getByRole("link", { name: "Say hello" })).toBeVisible();
      await expectWhole(page, `learn-course-order-${width}-${theme}.png`);
    });
  }
}
