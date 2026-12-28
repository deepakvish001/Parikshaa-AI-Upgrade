import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";

/**
 * Learn v2's shell (tracker row 139, K1-3) behind the flag `learn_v2`: off, a
 * practice site is today's; on (`?learn_v2=1`, with `learn_full=1` for the
 * full app rather than launch mode, learn-launch.spec.ts), the shell loads at a laptop's
 * width and a phone's, and axe finds nothing serious or critical in it, dark
 * or on paper; its words are English only, with no language in the ⋯ menu
 * (tracker row 142u). Signed out (no session on this
 * device) the shell reads nothing of the learner's, so any site's address
 * shows it, with Aaj asking to sign in and no rail beside it; Aaj on a
 * learner's own day is learn-aaj.spec.ts. Its images are learn.visual.ts.
 * Every Learn spec but learn-launch.spec.ts opens the full app the same way.
 */
const SITE = "learn-shell";

/** The older practice site is drawn: this address has no site behind it, and it says so. (#root is never empty: index.html has words in it.) */
const olderSite = (page: Page) => expect(page.getByText("Check the address with your institution. A site that is closed is not shown.")).toBeVisible();

async function seriousOrCritical(page: Page): Promise<string[]> {
  // Colours are scored at rest, not mid-fade.
  await page.addStyleTag({ content: "*, *::before, *::after { animation: none !important; transition: none !important; }" });
  const result = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22a", "wcag22aa"]).analyze();
  return result.violations
    .filter((v) => v.impact === "serious" || v.impact === "critical")
    .map((v) => `${v.id} (${v.impact}): ${v.help} — ${v.nodes.map((n) => n.target.join(" ")).join(", ")}`);
}

test("with the flag off, a practice site is today's, without Learn's shell", async ({ page }) => {
  await page.goto(`/practice/${SITE}`);
  await olderSite(page);
  await expect(page.getByRole("navigation", { name: "Learn menu" })).toHaveCount(0);
  await expect(page.locator(".ln-app")).toHaveCount(0);
});

for (const [name, viewport] of [
  ["a laptop (1440 px)", { width: 1440, height: 900 }],
  ["a phone (390 px)", { width: 390, height: 844 }],
] as const) {
  test(`with the flag on, the shell loads on ${name}, and axe finds nothing serious`, async ({ page }) => {
    const phone = viewport.width <= 860;
    await page.setViewportSize(viewport);
    await page.goto(`/practice/${SITE}?learn_v2=1&learn_full=1`);
    await expect(page.getByRole("heading", { level: 1, name: "Today" })).toBeVisible();
    await expect(page.getByRole("heading", { level: 2, name: "Sign in to see your day" })).toBeVisible();
    const theme = () => page.evaluate(() => document.documentElement.dataset["theme"]);
    await expect.poll(theme).toBe("dark");
    if (phone) {
      const tabs = page.getByRole("navigation", { name: "Main tabs" });
      await expect(tabs).toBeVisible();
      await expect(page.getByRole("navigation", { name: "Learn menu" })).toHaveCount(0);
      // Every tab is a 40 px target or more (DESIGN-SYSTEM §9).
      for (const tab of await tabs.locator("a, button").all()) {
        const box = await tab.boundingBox();
        expect(box?.height ?? 0).toBeGreaterThanOrEqual(40);
        expect(box?.width ?? 0).toBeGreaterThanOrEqual(40);
      }
      // Signed out, the top bar has the way to sign in, and fits the smallest phone.
      await expect(page.getByRole("banner").getByRole("link", { name: "Sign in" })).toBeVisible();
      await page.setViewportSize({ width: 360, height: 780 });
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(360);
      await page.setViewportSize(viewport);
    } else {
      await expect(page.getByRole("navigation", { name: "Learn menu" })).toBeVisible();
      const top = page.getByRole("banner");
      await expect(top.getByRole("button", { name: "Search problems, plans and pages" })).toBeVisible();
      // The list scrolls by itself: Code editor, Settings and Help stay on show under it.
      await expect(page.getByRole("navigation", { name: "Learn menu" }).getByRole("link", { name: "Help" })).toBeInViewport({ ratio: 1 });
      // Signed out, the top bar offers the way to sign in, and Today has nothing beside it (that is the learner's own week).
      await expect(top.getByRole("link", { name: "Sign in" })).toHaveAttribute("href", `/practice/${SITE}/signin`);
      await expect(page.getByRole("complementary", { name: "Beside your day" })).toHaveCount(0);
    }
    expect(await seriousOrCritical(page)).toEqual([]);

    // The Courses page, reached as a learner would: this address has no practice site behind it, and the page says so.
    if (phone) {
      await page.getByRole("banner").getByRole("button", { name: "Menu" }).click();
      await page.getByRole("dialog", { name: "More" }).getByRole("link", { name: "Courses" }).click();
    } else await page.getByRole("navigation", { name: "Learn menu" }).getByRole("link", { name: "Courses" }).click();
    await expect(page.getByRole("heading", { level: 1, name: "Courses" })).toBeVisible();
    await expect(page.getByRole("heading", { level: 2, name: "This practice site is closed or does not exist" })).toBeVisible();
    await expect(page).toHaveURL(new RegExp(`/practice/${SITE}/courses$`));
    expect(await seriousOrCritical(page)).toEqual([]);

    // On paper, from the ⋯ menu, which has no language in it: Learn's words are English only.
    await page.getByRole("button", { name: "More options" }).click();
    await expect(page.getByRole("menu").getByRole("menuitemradio")).toHaveCount(0);
    await page.getByRole("menuitem", { name: "Paper (light)" }).click();
    await expect.poll(theme).toBe("light");
    await expect(page.locator(".ln-app")).toHaveAttribute("lang", "en");
    expect(await seriousOrCritical(page)).toEqual([]);

    // The search, from its button.
    await page.getByRole("button", { name: /^Search/ }).first().click();
    const search = page.getByRole("dialog", { name: "Search and go" });
    await expect(search).toBeVisible();
    await search.getByRole("combobox").fill("SQL");
    await expect(search.getByRole("option")).toHaveCount(1);
    expect(await seriousOrCritical(page)).toEqual([]);
    await page.keyboard.press("Enter");
    await expect(page.getByRole("heading", { level: 1, name: "SQL" })).toBeVisible();
  });
}

test("the flag stays on through a reload, and the ⋯ menu turns it off", async ({ page }) => {
  await page.goto(`/practice/${SITE}/sql?learn_v2=1&learn_full=1`);
  await expect(page.getByRole("heading", { level: 1, name: "SQL" })).toBeVisible();
  await page.goto(`/practice/${SITE}/potd`);
  await expect(page.getByRole("heading", { level: 1, name: "Problem of the day" })).toBeVisible();
  await page.getByRole("button", { name: "More options" }).click();
  await page.getByRole("menuitem", { name: "Current practice site" }).click();
  await expect(page).toHaveURL(new RegExp(`/practice/${SITE}\\?learn_v2=0$`));
  await olderSite(page);
  await expect(page.locator(".ln-app")).toHaveCount(0);
  await page.goto(`/practice/${SITE}`);
  await olderSite(page);
  await expect(page.locator(".ln-app")).toHaveCount(0);
});

test("the item on show stands in the same place in the narrow side bar whether the typeface comes at once or late", async ({ browser }) => {
  const stands = async (late: number) => {
    const context = await browser.newContext({ baseURL: test.info().project.use.baseURL!, viewport: { width: 1100, height: 800 } });
    const page = await context.newPage();
    if (late > 0)
      await page.route("**/*.woff2", async (route) => {
        await new Promise((r) => setTimeout(r, late));
        await route.continue();
      });
    const open = () => page.goto(`/practice/${SITE}/roadmap?learn_v2=1&learn_full=1`, { waitUntil: "networkidle" });
    await open();
    // A second visit has it in the browser's cache: there before the list is.
    if (late === 0) await open();
    const item = page.getByRole("navigation", { name: "Learn menu" }).locator('[aria-current="page"]');
    await expect(item).toBeInViewport();
    await page.evaluate(() => document.fonts.ready.then(() => new Promise((r) => requestAnimationFrame(() => r(undefined)))));
    const at = Math.round((await item.boundingBox())!.y);
    await context.close();
    return at;
  };
  expect(await stands(0)).toBe(await stands(400));
});
