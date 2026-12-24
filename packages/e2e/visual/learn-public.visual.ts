import { expect, test, type Page } from "@playwright/test";
import { hashPassword } from "@parikshaa/api/passwords";
import { seedPrepOrganisation } from "../src/database.js";
import { hallStories } from "../src/hall-stories.js";
import { turnOnTwoStep } from "../tests/support.js";
import { setupOnce } from "./setup-once.js";

/**
 * Lane H's pages held to their images: the outside landing page and blog (the server's own HTML, light and dark by the
 * browser's scheme) and Learn's blog, pricing, referral and hall of fame, at 1440 and 390, on a site with their first
 * words and three stories whose captions differ in length. No date and no count is on them.
 */

const SITE = "visual-public";
let token = "";

test.beforeAll(async ({ request }, info) => {
  token = await setupOnce(info, async () => {
    const owner = await seedPrepOrganisation(hashPassword);
    const login = (await (await request.post("/api/auth/login", { data: { email: owner.email, password: owner.password } })).json()) as { token: string };
    const headers = { authorization: `Bearer ${login.token}` };
    await turnOnTwoStep(request, login.token, owner.password);
    expect((await request.put("/api/practice-admin/site", { headers, data: { slug: SITE, title: "Open College", welcome: "", open: true } })).status()).toBe(200);
    const read = (await (await request.get("/api/practice-admin/learn-config", { headers })).json()) as { config: { screens: { id: string; state: string }[]; features: Record<string, boolean> }; version: number };
    const config = { ...read.config, screens: read.config.screens.map((s) => (["blog", "pricing", "hall-of-fame", "referral"].includes(s.id) ? { ...s, state: "on" } : s)), features: { ...read.config.features, landing: true } };
    expect((await request.put("/api/practice-admin/learn-config", { headers, data: { config, version: read.version } })).status()).toBe(200);
    const { draft } = (await (await request.get("/api/practice-admin/public/pages/landing", { headers })).json()) as { draft: object };
    expect((await request.put("/api/practice-admin/public/pages/landing", { headers, data: { draft, version: 0 } })).status()).toBe(200);
    expect((await request.post("/api/practice-admin/public/pages/landing/live", { headers, data: { live: true, version: 1 } })).status()).toBe(200);
    const up = await request.post(`/api/practice/${SITE}/signup`, { data: { name: "Asha Verma", email: "asha.public@visual.test", password: "a long enough password" } });
    const { token } = (await up.json()) as { token: string };
    await hallStories(request, SITE, headers);
    return token;
  });
});

const shot = (page: Page, name: string) => expect(page).toHaveScreenshot(`${name}.png`, { fullPage: true });

for (const width of [1440, 390])
  for (const scheme of ["light", "dark"] as const) {
    test(`the outside pages, ${width} ${scheme}`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });
      await page.emulateMedia({ colorScheme: scheme });
      for (const [path, name] of [["", "landing"], ["/blog", "blog"]] as const) {
        await page.goto(`/site/${SITE}${path}`);
        await shot(page, `public-${name}-${width}-${scheme}`);
      }
    });
    test(`Learn's own, ${width} ${scheme}`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });
      await page.addInitScript(([key, value, theme]) => {
        localStorage.setItem(key!, value!);
        localStorage.setItem("parikshaa.learn.theme", theme!);
      }, [`parikshaa.practice.${SITE}.session`, token, scheme]);
      for (const path of ["blog", "pricing", "referral", "hall-of-fame"]) {
        await page.goto(`/practice/${SITE}/${path}?learn_v2=1`);
        await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
        await expect(page.locator(".kit-skel")).toHaveCount(0);
        await shot(page, `learn-${path}-${width}-${scheme}`);
      }
    });
  }
