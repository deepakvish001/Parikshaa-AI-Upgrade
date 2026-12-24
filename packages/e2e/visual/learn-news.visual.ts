import { expect, test } from "@playwright/test";
import { as, type Seeded } from "../tests/community-seed.js";
import { seedNews } from "../tests/learn-news-seed.js";
import { setupOnce } from "./setup-once.js";
import { expectWhole } from "./whole.js";

/**
 * What is new for a learner (migration 0112): My posts with a discussion replied in and the counts in the side bar, at 1440
 * and 1024 px (the narrow bar), and a phone's page and menu, in both themes. Nothing here reads a thread, so the
 * counts stay.
 */

let s: Pick<Seeded, "site"> & { readonly asha: string };
test.beforeAll(async ({ request }, info) => {
  s = await setupOnce(info, async () => {
    const made = await seedNews(request);
    return { site: made.site, asha: made.learners.asha };
  });
});

for (const theme of ["dark", "light"] as const) {
  for (const [width, height] of [[1440, 900], [1024, 768], [390, 844]] as const) {
    test(`news, ${width} px, ${theme}`, async ({ page }) => {
      await page.setViewportSize({ width, height });
      await page.addInitScript((t) => localStorage.setItem("parikshaa.learn.theme", t), theme);
      await as(page, s, s.asha, "posts");
      await expect(page.getByText("New replies")).toBeVisible();
      await expect(page.locator(".ln-new").first()).toBeVisible();
      await page.evaluate(() => document.fonts.ready);
      await expectWhole(page, `learn-news-posts-${width}-${theme}.png`, { mask: [page.locator(".ln-dated")] });
      if (width !== 390) return;
      await page.getByRole("button", { name: "Menu 2 new" }).click();
      await expect(page.getByRole("dialog", { name: "More" })).toBeVisible();
      await expect(page).toHaveScreenshot(`learn-news-menu-${theme}.png`);
    });
  }
}
