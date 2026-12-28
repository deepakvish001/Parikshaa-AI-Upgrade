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

/**
 * The phone's own "Problem" tab. The wide screen has a tab of that name too, which stays in the page, hidden, when the
 * screen narrows: a click that found that one a moment too early would wait on it for ever.
 */
const problemPane = (page: Page) => page.getByRole("tablist", { name: "Workspace panes" }).getByRole("tab", { name: "Problem", exact: true });

async function serious(page: Page): Promise<string[]> {
  const result = await new AxeBuilder({ page }).include(".lsc").withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22a", "wcag22aa"]).analyze();
  return result.violations.map((v) => `${v.id}: ${v.nodes.map((n) => `${n.target.join(" ")} ${n.failureSummary ?? ""}`).join("; ")}`);
}

/**
 * Where everything of the player stands: each panel and its drawing, the readouts, the caption, the foot and its
 * parts, in whole pixels from the figure's corner. The same on every step, or the picture jumps while it plays.
 */
const places = (page: Page): Promise<Record<string, string>> =>
  page.getByRole("region", { name: "See it work" }).getByRole("figure").evaluate((figure) => {
    const from = figure.getBoundingClientRect();
    const out: Record<string, string> = { figure: `${Math.round(from.width)} x ${Math.round(from.height)}` };
    for (const part of [".sc-panel", ".sc-draw", ".sc-outs", ".sc-cap", ".sc-play", ".sc-steps .sc-range", ".sc-count", ".sc-more"])
      figure.querySelectorAll(part).forEach((el, i) => {
        const r = el.getBoundingClientRect();
        out[`${part} ${i}`] = [r.left - from.left, r.top - from.top, r.width, r.height].map(Math.round).join(" ");
      });
    return out;
  });

/** The same, once the player has settled: it takes its new width a moment after the screen has, and may then stack its panels. */
async function settled(page: Page): Promise<Record<string, string>> {
  let last = await places(page);
  await expect
    .poll(async () => {
      const before = JSON.stringify(last);
      await page.waitForTimeout(150);
      return JSON.stringify((last = await places(page))) === before;
    })
    .toBe(true);
  return last;
}

for (const [name, doc] of Object.entries(SCENE_FIXTURES))
  test(`${name}: nothing moves from step to step, side by side, stacked and at 360 px`, async ({ page, request }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.setViewportSize({ width: 2400, height: 1200 });
    await open(page, request, "light", doc);
    for (const width of [2400, 1280, 360]) {
      await page.setViewportSize({ width, height: 1000 });
      if (width === 360) await problemPane(page).click();
      const figure = page.getByRole("region", { name: "See it work" }).getByRole("figure");
      await expect(figure).toBeVisible();
      if (name === "jumpy" || name === "wide") await expect(figure).toHaveClass(width === 2400 ? /sc-beside/ : /^(?!.*sc-beside)/);
      await figure.press("Home");
      const first = await settled(page);
      // No panel, and nothing a panel shows, stands outside the figure or over the next panel.
      const out = await figure.evaluate((el) => {
        const box = el.getBoundingClientRect();
        const panels = [...el.querySelectorAll(".sc-panel")].map((p) => p.getBoundingClientRect());
        const beside = panels.length === 2 && panels[0]!.top === panels[1]!.top;
        return [...panels.filter((r) => r.left < box.left || r.right > box.right), ...(beside && panels[0]!.right > panels[1]!.left ? ["over the next"] : [])].length;
      });
      expect(out, `${width} px`).toBe(0);
      const next = figure.getByRole("button", { name: "Step forward" });
      const count = figure.locator(".sc-count");
      while (await next.isEnabled()) {
        // Until the step is drawn the button may still look enabled: on the last one a second click would wait for ever.
        const was = (await count.textContent()) ?? "";
        await next.click();
        await expect(count).not.toHaveText(was);
        expect(await places(page), `${width} px, ${await figure.locator(".sc-count").textContent()}`).toEqual(first);
      }
    }
  });

for (const theme of ["dark", "light"] as const)
  for (const [name, doc] of Object.entries(SCENE_FIXTURES))
    test(`${name}, ${theme}: wide and at 360 px`, async ({ page, request }) => {
      await page.emulateMedia({ reducedMotion: "reduce" });
      await page.setViewportSize({ width: 1440, height: 900 });
      const box = await open(page, request, theme, doc);
      expect(await serious(page)).toEqual([]);
      await page.setViewportSize({ width: 360, height: 780 });
      // A phone shows one pane at a time.
      await problemPane(page).click();
      await box.scrollIntoViewIfNeeded();
      await expect(box.getByRole("figure")).toBeVisible();
      expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)).toBeLessThanOrEqual(0);
      for (const button of await box.getByRole("figure").getByRole("button").all()) expect((await button.boundingBox())!.height).toBeGreaterThanOrEqual(44);
      expect(await serious(page)).toEqual([]);
      const room = (await box.boundingBox())!.height;
      await box.getByRole("button", { name: "Step forward" }).click();
      // To the pixel: an engine may give the same height with other last decimals.
      expect(Math.abs((await box.boundingBox())!.height - room)).toBeLessThan(0.5);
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
