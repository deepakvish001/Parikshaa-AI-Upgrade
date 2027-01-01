import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Browser, type Page } from "@playwright/test";
import { verifyLearner } from "../src/database.js";
import { SUM_SOLUTION } from "../src/contest-seed.js";
import { seedBattles } from "./learn-battles-seed.js";
import { ownAddress } from "./support.js";

/**
 * Friends in Battles (docs/learn/BATTLES.md, "Dost"; packages/web/src/learn/battles) on the real API and database, between
 * two browsers: a friend's link, asking and saying yes, turning messages on, writing to each other, a challenge that comes
 * over another page of Learn, writing beside the battle, and the leaderboard. At a laptop's width and a phone's, axe
 * finding nothing serious.
 */
let SITE = "";
test.setTimeout(120_000);
// The production build's service worker would answer some reads itself.
test.use({ serviceWorkers: "block" });

// A site for each test: its leaderboard has the two who played, whichever test ran before on this worker.
test.beforeEach(async ({ request, browserName }, info) => {
  SITE = `e2e-friends-${browserName}-${info.testId.replace(/[^a-z0-9]/g, "").slice(-10)}`;
  await seedBattles(request, SITE);
});

const shots = process.env["BATTLE_SHOTS"];
async function sound(page: Page, name: string) {
  const width = page.viewportSize()!.width;
  if (shots !== undefined) await page.screenshot({ path: `${shots}/${name}-${width}.png` });
  await page.addStyleTag({ content: "*, *::before, *::after { animation: none !important; transition: none !important; }" });
  const result = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22a", "wcag22aa"]).analyze();
  expect(result.violations.filter((v) => v.impact === "serious" || v.impact === "critical").map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(" ")).join(", ")}`), name).toEqual([]);
  expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth), `${name}: past the edge`).toBeLessThanOrEqual(0);
}

async function learner(browser: Browser, name: string, [width, height, theme]: readonly [number, number, string]): Promise<Page> {
  const context = await browser.newContext({ serviceWorkers: "block", viewport: { width, height } });
  const page = await context.newPage();
  const email = `${name}.${width}@${SITE}.test`;
  const made = (await (await page.request.post(`/api/practice/${SITE}/signup`, { headers: ownAddress(), data: { name: "Asha Rao", email, password: "a long enough password" } })).json()) as { token: string };
  await verifyLearner(SITE, email);
  await page.addInitScript(
    ([site, token, t]) => {
      localStorage.setItem(`parikshaa.practice.${site}.session`, token!);
      localStorage.setItem("parikshaa.learn.theme", t!);
    },
    [SITE, made.token, theme],
  );
  return page;
}
const open = (page: Page, path: string) => page.goto(`/practice/${SITE}/${path}?learn_v2=1`);
const nameOf = async (page: Page) => (await page.locator(".lbt-add b").textContent())!;

for (const size of [
  [1440, 900, "dark"],
  [390, 844, "light"],
] as const) {
  test(`friends: the link, messages, a challenge and the leaderboard, at ${size[0]} px, ${size[2]}`, async ({ browser }) => {
    const [one, two] = [await learner(browser, "one", size), await learner(browser, "two", size)];
    // One sends their link; the other opens it and asks.
    await open(one, "battles/friends");
    const link = await one.getByRole("textbox", { name: "Your friend link" }).inputValue();
    const [first, second] = [await nameOf(one), await (await open(two, "battles/friends"), nameOf(two))];
    await sound(one, "friends-none");
    await two.goto(`${link}?learn_v2=1`);
    await expect(two.getByRole("heading", { level: 1, name: `Be friends with ${first}?` })).toBeVisible();
    await sound(two, "friend-link");
    await two.getByRole("button", { name: `Add friend: ${first}` }).click();
    await expect(two.getByText("Asked", { exact: true })).toBeVisible();
    await one.getByRole("button", { name: `Accept ${second}` }).click({ timeout: 25_000 });
    await one.getByRole("link", { name: new RegExp(second) }).click();
    // Messages open once both have said they are 18 or older.
    await expect(one.getByRole("button", { name: "Turn on messages" })).toBeDisabled();
    await sound(one, "friend-agree");
    for (const page of [one, two]) {
      if (page === two) await two.getByRole("link", { name: "Your friends" }).click().then(() => two.getByRole("link", { name: new RegExp(first) }).click({ timeout: 25_000 }));
      await page.getByRole("checkbox", { name: "I am 18 or older" }).check();
      await page.getByRole("button", { name: "Turn on messages" }).click();
    }
    await one.getByRole("textbox", { name: `Write to ${second}` }).fill("Arrays today?");
    await one.keyboard.press("Enter");
    await expect(two.getByRole("log")).toContainText("Arrays today?");
    await two.getByRole("textbox", { name: `Write to ${first}` }).fill("Yes, ten minutes.\nI will win.");
    await two.getByRole("button", { name: "Send" }).click();
    await expect(one.getByRole("log")).toContainText("I will win.");
    await expect(one.getByRole("log")).toContainText(", read");
    await sound(one, "friend-talk");
    await two.getByRole("button", { name: "Report this message" }).click();
    await sound(two, "friend-report");
    await two.getByRole("dialog").getByRole("button", { name: "Cancel" }).click();
    if (size[0] < 1000) await one.getByRole("link", { name: "Back to your friends" }).click();
    await sound(one, "friends");

    // The challenge comes over whatever page the other one is on.
    await open(two, "battles/rules");
    await one.goto(`/practice/${SITE}/battles/new?learn_v2=1`);
    await one.getByRole("button", { name: /^Arrays/ }).click();
    await one.getByRole("button", { name: /^Easy/ }).click();
    await one.getByRole("button", { name: /^10 min/ }).click();
    await expect(one.getByRole("button", { name: new RegExp(`^Challenge ${second}`) })).toBeVisible();
    await sound(one, "new-friend");
    await one.getByRole("button", { name: new RegExp(`^Challenge ${second}`) }).click();
    await expect(one.getByRole("heading", { level: 2, name: second })).toBeVisible();
    const card = two.getByRole("region", { name: "A friend's challenge" });
    await expect(card).toContainText(`${first} wants a battle`, { timeout: 25_000 });
    await expect(card).toContainText("Arrays, Easy, 10 min");
    await sound(two, "bell");
    await sound(one, "offered");
    await card.getByRole("link", { name: "Play" }).click();
    await two.getByRole("button", { name: "Accept and start" }).click();
    for (const page of [one, two]) await expect(page.getByRole("region", { name: "The battle" })).toBeVisible({ timeout: 20_000 });

    // Beside the battle, to the one they play.
    await two.getByRole("button", { name: `Messages with ${first}` }).click();
    await two.getByRole("textbox", { name: `Write to ${first}` }).fill("Good luck");
    await two.keyboard.press("Enter");
    await expect(two.getByRole("log")).toContainText("Good luck");
    await sound(two, "battle-talk");
    await two.getByRole("button", { name: `Messages with ${first}` }).click();
    if (size[0] <= 860) await one.getByRole("tab", { name: "Code", exact: true }).click();
    await expect(one.locator(".cm-content")).toBeVisible();
    await one.getByRole("textbox", { name: "Your code" }).click();
    await one.keyboard.insertText(SUM_SOLUTION);
    await one.getByRole("button", { name: "Submit", exact: true }).click();
    await expect(one.getByRole("heading", { level: 1, name: "You won" })).toBeAttached({ timeout: 30_000 });

    await open(one, "battles/board");
    await expect(one.getByRole("region", { name: "Everyone" }).getByRole("listitem")).toHaveCount(2);
    await expect(one.getByRole("region", { name: "Everyone" })).toContainText(`${first} (you)`);
    await sound(one, "board");
    await one.getByRole("button", { name: "My friends" }).click();
    await expect(one.getByRole("region", { name: "My friends and I" })).toContainText("1 won, 0 lost");
    // Ending it.
    await open(two, "battles/friends");
    await two.getByRole("link", { name: new RegExp(first) }).click();
    await two.getByRole("button", { name: `More about ${first}` }).click();
    await two.getByRole("menuitem", { name: "Block" }).click();
    await two.getByRole("dialog").getByRole("button", { name: "Block" }).click();
    await expect(two.getByRole("button", { name: `Unblock ${first}` })).toBeVisible();
    await Promise.all([one.context().close(), two.context().close()]);
  });
}
