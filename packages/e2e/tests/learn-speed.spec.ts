import { expect, test, type Page } from "@playwright/test";
import { seedLearnDay } from "./learn-day.js";

/**
 * Learn asks for a page's own reads without waiting for the site's settings (tracker row 144;
 * packages/web/src/learn/early.ts), and the settings still decide what shows. The settings' answer is held back by the
 * test itself, so nothing here depends on how fast a machine is.
 */

// The service worker would make the requests in the page's place once it is in charge.
test.use({ serviceWorkers: "block" });

const unique = () => Math.random().toString(36).slice(2, 8);

/** Hold the site's settings back; `answer` lets them through, with the practice screen as given. */
async function holdSettings(page: Page, practice: "on" | "off"): Promise<{ answer: () => void }> {
  let answer: () => void = () => undefined;
  const held = new Promise<void>((resolve) => (answer = resolve));
  await page.route("**/learn-config", async (route) => {
    const response = await route.fetch();
    const config = (await response.json()) as { screens: { id: string; state: string }[] };
    await held;
    await route.fulfill({ response, json: { ...config, screens: config.screens.map((s) => (s.id === "practice" ? { ...s, state: practice } : s)) } });
  });
  return { answer: () => answer() };
}

for (const practice of ["on", "off"] as const) {
  test(`the practice page asks for its list before the settings answer; with the screen ${practice} it is ${practice === "on" ? "shown, asked for once" : "never shown"}`, async ({ page, request }) => {
    const site = `learn-${unique()}`;
    const day = await seedLearnDay(request, { org: `e2e-learn-${unique()}`, site, learner: { name: "Asha Verma", email: `asha.${unique()}@learners.e2e.test` } });
    const lists: string[] = [];
    page.on("request", (r) => {
      if (/\/problems\?/.test(r.url())) lists.push(r.url());
    });
    const settings = await holdSettings(page, practice);
    const problem = page.getByRole("link", { name: day.potd.title });

    const list = page.waitForResponse(/\/problems\?/);
    await page.goto(`/practice/${site}/practice?learn_v2=1`);
    // The list has been asked for and answered, and the settings have not: the page waits, and shows nothing of it.
    expect((await list).ok()).toBe(true);
    await expect(page.getByRole("navigation", { name: "Learn menu" })).toBeVisible();
    await expect(problem).toHaveCount(0);

    settings.answer();
    if (practice === "on") {
      await expect(problem).toBeVisible();
      expect(new URL(page.url()).pathname).toBe(`/practice/${site}/practice`);
    } else {
      await expect(page).toHaveURL(new RegExp(`/practice/${site}/courses`));
      await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
      await expect(problem).toHaveCount(0);
    }
    expect(lists).toHaveLength(1);
  });
}
