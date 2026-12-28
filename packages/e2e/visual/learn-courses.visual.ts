import { expect, test } from "@playwright/test";
import { seedLearnLaunch } from "../tests/learn-day.js";
import { serveFullCatalog } from "./learn-full-catalog.js";
import { setupOnce } from "./setup-once.js";
import { expectWhole } from "./whole.js";

/**
 * Study Plans, the Courses page, a course of chapters, a course of problems alone, a chapter, a plan's own page and the roadmap,
 * as the approved mock draws them (docs/learn/mock-v7), read and practised, with the whole catalog published (learn-full-catalog.ts), at
 * 1440 and 390, dark and light.
 */
const SITE = "visual-learn-full";
let session = "";

test.use({ serviceWorkers: "block" });

test.beforeAll(async ({ request }, info) => {
  session = await setupOnce(info, async () => (await seedLearnLaunch(request, { org: "e2e-learn-visual-full", site: SITE, learner: { name: "Asha Verma", email: "asha.courses@visual.test" } })).session);
});

/** Its name, its address, what says it is there, and how its folders are gone through. */
const PAGES = [
  ["study-plans", "/study-plans", "For interviews", "read"],
  ["courses", "/courses", "Learn a language", "read"],
  ["course-dsa", "/course/dsa-cpp", "Array techniques", "read"],
  ["course-module", "/course/dsa-cpp?at=0-prefix-sums", "Two pointers", "read"],
  ["course-sheet", "/course/dsa-cpp?at=two-pointers", "Two pointers", "practise"],
  ["course-search", "/course/dsa-cpp?q=two&level=1", "DSA in C++", "practise"],
  ["course-language", "/course/learn-cpp", "First programs and errors", "read"],
  ["chapter", "/lessons/two-pointers?track=dsa-cp&course=dsa-cpp", "Two pointers", "read"],
  ["plan", "/sheet/interview-75", "Arrays, hashing and grids", "read"],
  ["plan-sheet", "/sheet/interview-75?at=s0", "Arrays, hashing and grids", "practise"],
  ["roadmap", "/roadmap", "DSA 1", "read"],
] as const;

for (const theme of ["dark", "light"] as const) {
  for (const width of [1440, 390] as const) {
    for (const [name, path, ready, mode] of PAGES) {
      test(`${name} at ${width}, ${theme}`, async ({ page }) => {
        await page.setViewportSize({ width, height: width === 1440 ? 900 : 844 });
        await page.emulateMedia({ reducedMotion: "reduce" });
        await page.addInitScript(([key, value, t, m]) => {
          localStorage.setItem(key!, value!);
          localStorage.setItem("parikshaa.learn.theme", t!);
          localStorage.setItem("parikshaa.learn.read-mode", m!);
        }, [`parikshaa.practice.${SITE}.session`, session, theme, mode]);
        await serveFullCatalog(page);
        await page.goto(`/practice/${SITE}${path}${path.includes("?") ? "&" : "?"}learn_v2=1&learn_full=1`);
        await expect(page.getByRole("heading", { name: ready }).first()).toBeVisible();
        // The drawings below the fold load as they come near: all of them, before the picture.
        await page.evaluate(async () => {
          for (const img of document.querySelectorAll("img")) img.loading = "eager";
          await Promise.all([...document.images].map((img) => img.decode().catch(() => undefined)));
          await document.fonts.ready;
        });
        await page.waitForLoadState("networkidle");
        await expectWhole(page, `learn-full-${name}-${width}-${theme}.png`);
      });
    }
  }
}
