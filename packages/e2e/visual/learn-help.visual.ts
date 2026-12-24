import { expect, test, type Page } from "@playwright/test";
import { LEARNER_PASSWORD, openHelpSite } from "../tests/learn-help-seed.js";
import { ownAddress } from "../tests/support.js";
import { setupOnce } from "./setup-once.js";
import { expectWhole } from "./whole.js";

/**
 * The account area, My reports and the help centre (TP5, lane E), held to their committed images: a learner with one
 * answered report, two published help pages; at 1440 dark and light and at 390 dark. Dates (`.ln-dated`) are set to
 * one date, then masked.
 */

let site = "";
let token = "";

test.beforeAll(async ({ request }, info) => {
  ({ site, token } = await setupOnce(info, async () => {
    const { slug, headers } = await openHelpSite(request);
    const signUp = await request.post(`/api/practice/${slug}/signup`, { headers: ownAddress(), data: { name: "Asha Verma", email: "asha@help-visual.test", password: LEARNER_PASSWORD } });
    const token = ((await signUp.json()) as { token: string }).token;
    await request.post("/api/practice-admin/help/starter", { headers });
    const { articles } = (await (await request.get("/api/practice-admin/help", { headers })).json()) as { articles: { id: string; slug: string }[] };
    for (const a of articles) {
      const { id, updatedAt: _, updatedBy: __, ...page } = (await (await request.get(`/api/practice-admin/help/articles/${a.id}`, { headers })).json()) as Record<string, unknown>;
      const saved = await request.put(`/api/practice-admin/help/articles/${String(id)}`, { headers, data: { ...page, published: true } });
      expect(saved.status(), await saved.text()).toBe(200);
    }
    const report = await request.post(`/api/practice/${slug}/reports`, { headers: { authorization: `Bearer ${token}` }, data: { key: "visual-report", kind: "other", topic: "display", body: "The menu covers the page on my phone.", device: false } });
    const { id } = (await report.json()) as { id: string };
    await request.post(`/api/practice-admin/reports/${id}/messages`, { headers, data: { body: "Thank you. We have fixed the menu: reload the page.", internal: false } });
    return { site: slug, token };
  }));
});

async function open(page: Page, path: string, theme: "dark" | "light") {
  await page.addInitScript(([key, value, t]) => {
    localStorage.setItem(key!, value!);
    localStorage.setItem("parikshaa.learn.theme", t!);
  }, [`parikshaa.practice.${site}.session`, token, theme]);
  await page.goto(`/practice/${site}/${path}?learn_v2=1`);
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  await page.waitForLoadState("networkidle");
  await page.evaluate(() => {
    for (const el of document.querySelectorAll(".ln-dated")) el.textContent = "1 Oct 2026";
  });
  await page.evaluate(() => document.fonts.ready);
  await page.mouse.move(0, 0);
}

for (const [size, viewport, themes] of [
  [1440, { width: 1440, height: 900 }, ["dark", "light"]],
  [390, { width: 390, height: 844 }, ["dark"]],
] as const) {
  for (const theme of themes) {
    test.describe(`help and account · ${size} · ${theme}`, () => {
      test.use({ viewport, colorScheme: theme });
      for (const [name, path] of [
        ["help", "help"],
        ["help-page", "help/works-on-my-computer"],
        ["reports", "reports"],
        ["account", "account"],
        ["account-preferences", "account/preferences"],
        ["account-devices", "account/devices"],
        ["account-privacy", "account/privacy"],
      ] as const) {
        test(name, async ({ page }) => {
          await open(page, path, theme);
          await expectWhole(page, `learn-${name}-${size}-${theme}.png`, { mask: [page.locator(".ln-dated")] });
        });
      }
    });
  }
}
