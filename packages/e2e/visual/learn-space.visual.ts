import { expect, test, type Page } from "@playwright/test";
import { seedLearnSpace, type LearnSpaceSeed } from "../tests/learn-space-seed.js";
import { setupOnce } from "./setup-once.js";
import { expectWhole } from "./whole.js";

/**
 * Lane D's screens (TP4) held to their committed images, once the coordinator makes them on CI's machine
 * (`visual:update`): lists, a list, companies, a company, write-ups, one of them, the form, my posts and the
 * profile, dark and on paper, on a laptop and a phone. What a date changes is written over or masked.
 */
const SITE = "visual-learn-space";
let day: LearnSpaceSeed;

test.beforeAll(async ({ request }, info) => {
  day = await setupOnce(info, () => seedLearnSpace(request, { org: "e2e-learn-visual-space", site: SITE, learner: { name: "Asha Verma", email: "asha@students.learn-space-visual.test" } }));
});

const PAGES = [
  ["lists", "/lists", (page: Page) => page.getByRole("list", { name: "Your lists" })],
  ["companies", "/companies", (page: Page) => page.getByRole("list", { name: "Companies" })],
  ["company", "/companies/infosys", (page: Page) => page.getByRole("table")],
  ["experiences", "/experiences", (page: Page) => page.getByRole("list", { name: "Write-ups" })],
  ["experience", "", (page: Page) => page.getByRole("heading", { level: 2, name: "HR" })],
  ["write", "/experiences/new", (page: Page) => page.getByRole("textbox", { name: "Role" })],
  ["posts", "/posts", (page: Page) => page.getByRole("tab", { name: /^All/ })],
  ["profile", "/profile", (page: Page) => page.getByRole("button", { name: "Edit profile" })],
] as const;

for (const [width, height] of [
  [1440, 900],
  [390, 844],
] as const) {
  for (const theme of ["dark", "light"] as const) {
    test.describe(`learn space · ${width} · ${theme}`, () => {
      test.use({ viewport: { width, height }, colorScheme: theme, reducedMotion: "reduce" });
      for (const [name, path, ready] of PAGES) {
        test(name, async ({ page }) => {
          await page.addInitScript(([key, token, t]) => {
            localStorage.setItem(key!, token!);
            localStorage.setItem("parikshaa.learn.theme", t!);
          }, [`parikshaa.practice.${SITE}.session`, day.token, theme]);
          await page.goto(`/practice/${SITE}${path === "" ? `/experiences/${day.story}` : path}?learn_v2=1`);
          await expect(ready(page).first()).toBeVisible();
          await page.waitForLoadState("networkidle");
          await page.evaluate(() => document.fonts.ready);
          await page.evaluate(() => {
            for (const el of document.querySelectorAll(".ln-dated")) el.textContent = "1 Oct 2026";
          });
          // The year's squares, its totals and "Here since" move with the calendar.
          const moving = [page.locator(".lds-heat"), page.locator(".lds-stats"), page.locator(".lds-who-text .ln-faint")];
          await expectWhole(page, `learn-space-${name}-${width}-${theme}.png`, { mask: moving });
        });
      }
    });
  }
}
