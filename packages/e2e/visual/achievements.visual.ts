import { expect, test, type Page } from "@playwright/test";
// The password hash alone: the whole API would load Fastify into the test runner.
import { hashPassword } from "@parikshaa/api/passwords";
import { seedPrepOrganisation } from "../src/database.js";
import { consoleSignIn, turnOnTwoStep } from "../tests/support.js";
import { setupOnce } from "./setup-once.js";
import { expectWhole } from "./whole.js";

/**
 * TP2 lane A's screens (docs/learn/launch/tp2/TP2-PLAN.md §17): Achievements' badges, rewards and what coins buy, the streak's panel and the What's new
 * window at 1440 and 390, dark and light, on the component tests' own fixtures (every state, no date of today's); and the
 * console's badges, rewards and one badge's editor, on a site as it starts.
 */
/** The component tests' answers. Loaded by name: the web's sources are another TypeScript project (JSX), not this one's to check. */
const FIXTURES: string = "../../web/src/learn/fixtures-badges.js";
const COINS: string = "../../web/src/learn/fixtures-coins.js";
let coins: Readonly<Record<"COIN_STORE" | "COIN_HISTORY", unknown>>;
let fixtures: Readonly<Record<"STREAK" | "ACHIEVEMENTS" | "REWARDS" | "NEAREST" | "WHATS_NEW", unknown>>;
let site = "";
let token = "";
let owner = { email: "", password: "", code: "" };

test.beforeAll(async ({ request }, info) => {
  fixtures = (await import(FIXTURES)) as typeof fixtures;
  coins = (await import(COINS)) as typeof coins;
  ({ site, token, owner } = await setupOnce(info, async () => {
    const made = await seedPrepOrganisation(hashPassword);
    const json = async (answer: ReturnType<typeof request.get>) => {
      const res = await answer;
      expect(res.status(), await res.text()).toBeLessThan(300);
      return (await res.json()) as Record<string, unknown>;
    };
    const signedIn = await json(request.post("/api/auth/login", { data: { email: made.email, password: made.password } }));
    const { recoveryCodes } = await turnOnTwoStep(request, String(signedIn["token"]), made.password);
    const owner = { email: made.email, password: made.password, code: recoveryCodes[0]! };
    const headers = { authorization: `Bearer ${String(signedIn["token"])}` };
    const site = "visual-achievements";
    await json(request.put("/api/practice-admin/site", { headers, data: { slug: site, title: "Nalanda Practice", welcome: "", open: true } }));
    const { config, version } = (await json(request.get("/api/practice-admin/learn-config", { headers }))) as unknown as { config: { screens: { id: string }[]; features: object }; version: number };
    await json(
      request.put("/api/practice-admin/learn-config", {
        headers,
        data: { config: { ...config, screens: config.screens.map((s) => (s.id === "achievements" ? { ...s, state: "on" } : s)), features: { ...config.features, streakPanel: true, rewards: true, whatsNew: true } }, version },
      }),
    );
    for (const [title, priceCoins, translations] of [["Sticker", 100, { "hi-Latn": { title: "Sticker", line: "Laptop ke liye" } }], ["A long poster for the wall", 900, undefined]] as const) {
      await json(request.post("/api/practice-admin/store/items", { headers, data: { title, kind: "digital", priceCoins, ...(translations === undefined ? {} : { translations }) } }));
    }
    const token = String((await json(request.post(`/api/practice/${site}/signup`, { data: { name: "Asha Verma", email: "asha@students.achievements-visual.test", password: "a learner's password, long enough" } })))["token"]);
    return { site, token, owner };
  }));
});

async function open(page: Page, path: string, theme: "dark" | "light", window = false) {
  await page.clock.setFixedTime(new Date("2026-10-08T13:30:00Z"));
  await page.addInitScript(([key, value, t]) => {
    localStorage.setItem(key!, value!);
    localStorage.setItem("parikshaa.learn.theme", t!);
  }, [`parikshaa.practice.${site}.session`, token, theme]);
  for (const [route, json] of [["streak", fixtures.STREAK], ["achievements", fixtures.ACHIEVEMENTS], ["achievements/next", { badge: fixtures.NEAREST }], ["rewards", fixtures.REWARDS], ["store", coins.COIN_STORE], ["coins", coins.COIN_HISTORY], ["whats-new", { window: window ? fixtures.WHATS_NEW : null }]] as const) {
    await page.route(new RegExp(`/api/practice/${site}/${route}(\\?.*)?$`), (r) => r.fulfill({ json }));
  }
  await page.goto(`/practice/${site}/${path}?learn_v2=1`);
}

for (const [width, height] of [[1440, 1000], [390, 844]] as const) {
  for (const theme of ["dark", "light"] as const) {
    test(`achievements at ${width}, ${theme}`, async ({ page }) => {
      await page.setViewportSize({ width, height });
      await open(page, "achievements", theme);
      await expect(page.getByRole("heading", { name: "Your badges" })).toBeVisible();
      await expectWhole(page, `learn-badges-${width}-${theme}.png`);
      await page.getByRole("button", { name: /^Streak: 12 days/ }).click();
      await expect(page.getByRole("dialog", { name: "Your streak" })).toBeVisible();
      await expect(page).toHaveScreenshot(`learn-streak-panel-${width}-${theme}.png`);
      await page.keyboard.press("Escape");
      await page.getByRole("tab", { name: "Rewards" }).click();
      await expect(page.getByRole("heading", { name: "Streak milestones" })).toBeVisible();
      await expectWhole(page, `learn-rewards-${width}-${theme}.png`);
    });
  }
  test(`spending coins at ${width}`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    await open(page, "achievements/rewards/coins", "dark");
    await page.getByRole("button", { name: "Coin history" }).click();
    await expect(page.getByText("Bought with coins")).toBeVisible();
    await expectWhole(page, `learn-coins-${width}-dark.png`);
    await page.getByRole("listitem", { name: "Arena T-shirt" }).getByRole("button", { name: "Buy" }).click();
    await expect(page.getByRole("dialog", { name: "Where should we send it?" })).toBeVisible();
    await expect(page).toHaveScreenshot(`learn-coins-address-${width}-dark.png`);
  });
  test(`home's next goals at ${width}`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    await open(page, "", "dark");
    const card = page.getByRole("region", { name: "Next goals" });
    await expect(card.getByText("9 of 15 problems")).toBeVisible();
    await expectWhole(card, `learn-next-goals-${width}.png`);
  });
  test(`the What's new window at ${width}`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    await open(page, "achievements", "dark", true);
    // The page's clock stands still, so the window's wait is moved on by hand.
    await page.clock.runFor(1200);
    await expect(page.getByRole("dialog", { name: "What's new" })).toBeVisible();
    await expect(page).toHaveScreenshot(`learn-whats-new-${width}-dark.png`);
  });
}

test("the console's badges, a badge's editor and milestones", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 1000 });
  await consoleSignIn(page, owner, owner.code);
  const nav = page.getByRole("navigation", { name: "Account" });
  await nav.getByRole("button", { name: "Community", exact: true }).click();
  await page.getByRole("tab", { name: "Badges and streaks", exact: true }).click();
  await expect(page.getByRole("button", { name: "Edit Warm start" })).toBeVisible();
  const main = page.getByRole("region", { name: "Badges and streaks" });
  await expectWhole(main, "console-badges-1440.png");
  await page.getByRole("button", { name: "Edit Warm start" }).click();
  await expectWhole(main, "console-badge-editor-1440.png");
  await nav.getByRole("button", { name: "Commerce", exact: true }).click();
  await page.getByRole("tab", { name: "Rewards", exact: true }).click();
  const rewards = page.getByRole("region", { name: "Rewards" });
  await rewards.getByRole("tab", { name: "Milestones" }).click();
  await expect(rewards.getByText("300 days", { exact: true })).toBeVisible();
  await expectWhole(rewards, "console-milestones-1440.png");
  await page.getByRole("tab", { name: "Coin store", exact: true }).click();
  const store = page.getByRole("region", { name: "Coin store" });
  await expect(store.getByRole("form", { name: "New item" })).toBeVisible();
  await expectWhole(store, "console-coin-store-1440.png");
});
