import { expect, test, type Page } from "@playwright/test";
import { seedLearnTools, type LearnTools } from "../tests/learn-tools-seed.js";
import { setupOnce } from "./setup-once.js";
import { expectWhole } from "./whole.js";

/**
 * TP7's screens (lane G) on a site of their own: aptitude's hub, a topic's cheat sheet, a set before it starts and
 * under way, core CS, the IDE and an empty saved code, in both themes on a laptop and a phone. The clock of a paper
 * and the account's day are masked. Set 1 is started once with the site, so every image shows it as begun, whichever
 * test runs first or alone.
 */

let tools: Pick<LearnTools, "site" | "token">;
test.beforeAll(async ({ request }, info) => {
  tools = await setupOnce(info, async () => {
    const { site, token } = await seedLearnTools(request, "visual");
    const headers = { authorization: `Bearer ${token}` };
    const { sets } = (await (await request.get(`/api/practice/${site}/aptitude/topics/percentages`, { headers })).json()) as { sets: { id: string; kind: string; number: number }[] };
    const first = sets.find((s) => s.kind === "set" && s.number === 1);
    expect((await request.post(`/api/practice/${site}/sets/${first?.id}/attempts`, { headers })).ok()).toBe(true);
    return { site, token };
  });
});

async function open(page: Page, path: string, theme: "light" | "dark", heading: string) {
  await page.addInitScript(([key, token, t]) => {
    localStorage.setItem(key!, token!);
    localStorage.setItem("parikshaa.learn.theme", t!);
  }, [`parikshaa.practice.${tools.site}.session`, tools.token, theme]);
  await page.goto(`/practice/${tools.site}/${path}?learn_v2=1`);
  await expect(page.getByRole("heading", { level: 1, name: heading })).toBeAttached();
  await page.waitForLoadState("networkidle");
  await expect.poll(() => page.evaluate(() => document.documentElement.dataset["theme"])).toBe(theme);
}

for (const theme of ["dark", "light"] as const) {
  for (const [width, height] of [[1440, 900], [390, 844]] as const) {
    test.describe(`learn tools · ${width} · ${theme}`, () => {
      test.use({ viewport: { width, height }, colorScheme: theme });
      const shot = async (page: Page, name: string) =>
        expectWhole(page, `learn-tools-${name}-${width}-${theme}.png`, { mask: [page.locator(".ln-dated"), page.getByRole("timer")] });

      test("aptitude by topic", async ({ page }) => {
        await open(page, "aptitude", theme, "Aptitude, topic by topic");
        await shot(page, "aptitude");
        await open(page, "aptitude/percentages/cheat-sheet", theme, "Percentages");
        await shot(page, "cheat-sheet");
        await open(page, "aptitude/percentages/set-1", theme, "Set 1");
        await page.getByRole("button", { name: "Go on with it" }).click();
        await expect(page.getByRole("timer")).toBeVisible();
        await shot(page, "paper");
      });
      test("core CS, the IDE, saved code", async ({ page }) => {
        await open(page, "core-cs", theme, "Core CS, in depth");
        await shot(page, "core-cs");
        await open(page, "ide", theme, "Code editor");
        await expect(page.locator(".cm-content")).toBeVisible();
        await shot(page, "ide");
        await open(page, "saved-code", theme, "Saved code");
        await shot(page, "saved-code");
      });
    });
  }
}
