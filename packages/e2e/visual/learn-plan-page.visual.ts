import { expect, test } from "@playwright/test";
import { seedCourse } from "../tests/learn-course-seed.js";
import { seedPlanner } from "../tests/learn-planner-seed.js";
import { setupOnce } from "./setup-once.js";
import { expectWhole } from "./whole.js";

/**
 * A new prep (the box, a chip's choices, and the prep it would make) and Practice in the course's order, held to their images, signed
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
      await expectWhole(page, `learn-plan-page-box-${width}-${theme}.png`);
      await page.getByRole("button", { name: "Time", exact: true }).click();
      await page.getByRole("button", { name: "A different time for each day" }).click();
      await expect(page.getByRole("group", { name: "Time", exact: true })).toHaveScreenshot(`learn-plan-page-time-${width}-${theme}.png`);
      await page.keyboard.press("Escape");
      await box.fill("Campus placement in 2 months, 1 hour a day");
      await box.press("Enter");
      await expect(page.getByRole("log")).toContainText("Which days work for you?");
      await page.getByRole("button", { name: "Every day", exact: true }).click();
      await page.getByRole("button", { name: "C++", exact: true }).click();
      const ready = page.getByRole("region", { name: "Campus placement" });
      await expect(ready).toContainText("It fits");
      await expectWhole(page, `learn-plan-page-ready-${width}-${theme}.png`, { mask: [page.getByRole("log"), page.getByRole("button", { name: /^Date: / }), page.locator(".ln-dated")] });
      await page.goto(`/practice/${COURSE}/practice?learn_v2=1`);
      await expect(page.getByRole("table").getByRole("link", { name: "Say hello" })).toBeVisible();
      await expectWhole(page, `learn-course-order-${width}-${theme}.png`);
    });
  }
}
