import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";
import { SCENE_FIXTURES } from "../../brand/src/scene-fixtures.js";
import { seedLearnDay } from "./learn-day.js";

/**
 * The interactive picture under an ML problem's statement (docs/learn/ML-WEB-BUILD.md), in the workspace of the built
 * app: each panel in both themes, on a wide screen and at 360 px, with nothing spilling sideways, every control a
 * 44 px target on a phone, axe finding nothing serious (contrast too), Play running to the end, the fold remembered.
 * The scene is answered by page.route on a seeded problem; its publishing and its lock are the API's tests.
 */
test.use({ serviceWorkers: "block" });

const unique = () => Math.random().toString(36).slice(2, 8);
const SUMMARY = { key: "scene", kind: "scene", source: "authored", alt: { en: "What the picture shows and what moves." }, size: { w: 640, h: 360 }, frames: 3, hash: "a".repeat(64), takenDown: false };

async function open(page: Page, request: Parameters<typeof seedLearnDay>[0], theme: "dark" | "light", doc: unknown) {
  const site = `learn-${unique()}`;
  const day = await seedLearnDay(request, { org: `e2e-learn-${unique()}`, site, learner: { name: "Asha Verma", email: `asha.${unique()}@learners.e2e.test` }, code: true });
  const slug = day.code!.slug;
  await page.addInitScript(([key, token, t]) => {
    localStorage.setItem(key!, token!);
    localStorage.setItem("parikshaa.learn.theme", t!);
  }, [`parikshaa.practice.${site}.session`, day.token, theme]);
  await page.route(new RegExp(`/api/practice/${site}/problems/${slug}(\\?.*)?$`), async (route) => {
    const response = await route.fetch();
    await route.fulfill({ response, json: { ...((await response.json()) as object), visuals: [SUMMARY] } });
  });
  await page.route(new RegExp(`/api/practice/${site}/problems/${slug}/visuals/scene$`), (route) => route.fulfill({ json: { key: "scene", kind: "scene", source: "authored", hash: SUMMARY.hash, doc } }));
  await page.goto(`/practice/${site}/problems/${slug}?learn_v2=1&learn_full=1`);
  const box = page.getByRole("region", { name: "See it work" });
  await expect(box.getByRole("figure")).toBeVisible();
  return box;
}

async function serious(page: Page): Promise<string[]> {
  const result = await new AxeBuilder({ page }).include(".lsc").withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22a", "wcag22aa"]).analyze();
  return result.violations.map((v) => `${v.id}: ${v.nodes.map((n) => `${n.target.join(" ")} ${n.failureSummary ?? ""}`).join("; ")}`);
}

for (const theme of ["dark", "light"] as const)
  for (const [name, doc] of Object.entries(SCENE_FIXTURES))
    test(`${name}, ${theme}: wide and at 360 px`, async ({ page, request }) => {
      await page.emulateMedia({ reducedMotion: "reduce" });
      await page.setViewportSize({ width: 1440, height: 900 });
      const box = await open(page, request, theme, doc);
      expect(await serious(page)).toEqual([]);
      await page.setViewportSize({ width: 360, height: 780 });
      // A phone shows one pane at a time.
      await page.getByRole("tab", { name: "Problem", exact: true }).click();
      await box.scrollIntoViewIfNeeded();
      await expect(box.getByRole("figure")).toBeVisible();
      expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)).toBeLessThanOrEqual(0);
      for (const button of await box.getByRole("figure").getByRole("button").all()) expect((await button.boundingBox())!.height).toBeGreaterThanOrEqual(44);
      expect(await serious(page)).toEqual([]);
      const room = (await box.boundingBox())!.height;
      await box.getByRole("button", { name: "Step forward" }).click();
      expect((await box.boundingBox())!.height).toBe(room);
      await box.getByRole("button", { name: "Show as a table" }).click();
      expect(await serious(page)).toEqual([]);
    });

test("plays to the end, by keyboard too, and stays folded on the next visit", async ({ page, request }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  const box = await open(page, request, "dark", SCENE_FIXTURES.plot);
  await box.getByRole("button", { name: "Play" }).click();
  await expect(box.getByRole("button", { name: "Play again" })).toBeVisible();
  await expect(box.locator(".sc-cap-now")).toContainText("step 2");
  await box.getByRole("figure").focus();
  await page.keyboard.press("Home");
  await expect(box.locator(".sc-cap-now")).toContainText("step 0");
  await box.getByRole("button", { name: "See it work" }).click();
  await expect(box.getByRole("figure")).toBeHidden();
  await page.reload();
  await expect(box.getByRole("button", { name: "See it work" })).toHaveAttribute("aria-expanded", "false");
});
