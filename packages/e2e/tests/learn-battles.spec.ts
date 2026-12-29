import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Browser, type Page } from "@playwright/test";
import { verifyLearner } from "../src/database.js";
import { SUM_SOLUTION, SUM_WRONG } from "../src/contest-seed.js";
import { seedBattles } from "./learn-battles-seed.js";
import { ownAddress } from "./support.js";

/**
 * Battles (docs/learn/BATTLES.md; packages/web/src/learn/battles) on the real API, database and judge: a new one asks
 * topic, level, time and opponent; one against the computer, won in the usual workspace; two learners found for each
 * other, a wrong try that shuts Submit, words, giving up and the rating; and a friend's link. At a laptop's width and a
 * phone's, axe finding nothing serious.
 */
let SITE = "";
test.setTimeout(120_000);
// The production build's service worker would answer some reads itself.
test.use({ serviceWorkers: "block" });

test.beforeAll(async ({ request, browserName }, info) => {
  // A site for each worker: whoever waits on one is found by that test's own learners alone.
  SITE = `e2e-battle-${browserName}-${info.workerIndex}`;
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

/** A learner of their own, signed in on a browser of their own without going through the form. */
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

/** The first three questions of a new battle. */
async function choose(page: Page) {
  await page.getByRole("button", { name: /^Arrays/ }).click();
  await expect(page.getByRole("heading", { level: 2, name: "How hard?" })).toBeFocused();
  await expect(page.getByRole("button", { name: /^Hard/ })).toBeDisabled();
  await page.getByRole("button", { name: /^Easy/ }).click();
  await page.getByRole("button", { name: /^10 min/ }).click();
  await expect(page.getByRole("button", { name: "Topic Arrays Change it" })).toBeVisible();
}

/** The battle itself: the problem in the workspace under both rows of tests. */
async function running(page: Page) {
  await expect(page.getByRole("region", { name: "The battle" })).toBeVisible({ timeout: 20_000 });
  await expect(page.getByRole("timer", { name: "Time left" })).toHaveText(/^(9:5\d|10:00)$/);
}

async function submit(page: Page, source: string) {
  if (page.viewportSize()!.width <= 860) await page.getByRole("tab", { name: "Code", exact: true }).click();
  // The editor itself, not the plain box that stands in until its code is here.
  await expect(page.locator(".cm-content")).toBeVisible();
  await page.getByRole("textbox", { name: "Your code" }).click();
  await page.keyboard.press("ControlOrMeta+A");
  await page.keyboard.press("Delete");
  await page.keyboard.insertText(source);
  await page.getByRole("button", { name: "Submit", exact: true }).click();
}

for (const size of [
  [1440, 900, "dark"],
  [390, 844, "light"],
] as const) {
  const at = `at ${size[0]} px, ${size[2]}`;

  test(`topic, level, time, then the computer, ${at}`, async ({ browser }) => {
    const page = await learner(browser, "solo", size);
    await open(page, "battles");
    await expect(page.getByRole("link", { name: "Start a battle" })).toBeVisible();
    await page.getByRole("button", { name: "Pause the sample" }).click();
    await sound(page, "play");
    await page.getByRole("link", { name: "Start a battle" }).click();
    await expect(page.getByRole("heading", { level: 2, name: "What do you want to battle on?" })).toBeVisible();
    await sound(page, "new-topic");
    await choose(page);
    await sound(page, "new-opponent");
    await page.getByRole("button", { name: /^Relaxed/ }).click();
    await expect(page.getByRole("heading", { level: 1, name: "You and the computer" })).toBeVisible();
    await sound(page, "countdown");
    await running(page);
    await expect(page.getByRole("button", { name: /Sahayak|Guide me|Read the editorial/ })).toHaveCount(0);
    await sound(page, "battle");
    // The clock and the place are the server's: a reload comes back to them.
    await page.reload();
    await expect(page.getByRole("region", { name: "The battle" })).toBeVisible();
    await submit(page, SUM_SOLUTION);
    await expect(page.getByRole("heading", { level: 1, name: "You won" })).toBeAttached({ timeout: 30_000 });
    await expect(page.getByText(/You passed all 8 tests at \d:\d\d\. Computer had 0\./)).toBeVisible();
    await sound(page, "won");
    await page.getByRole("link", { name: "See how it went" }).click();
    await expect(page.getByRole("heading", { level: 2, name: "How it went" })).toBeVisible();
    await expect(page.getByText("Not rated").first()).toBeVisible();
    await sound(page, "result");
    await page.getByRole("link", { name: "Your code and the editorial" }).click();
    await expect(page.getByRole("link", { name: "See the result" })).toBeVisible();
    await sound(page, "code");
    await open(page, "battles/history");
    await expect(page.getByRole("link", { name: /Won.*Computer/ })).toBeVisible();
    await sound(page, "history");
    await open(page, "battles/rules");
    await expect(page.getByRole("heading", { level: 1, name: "How battles work" })).toBeVisible();
    await sound(page, "rules");
    await page.context().close();
  });

  test(`two learners found for each other, ${at}`, async ({ browser }) => {
    const [one, two] = [await learner(browser, "one", size), await learner(browser, "two", size)];
    await open(one, "battles/new");
    await choose(one);
    await one.getByRole("button", { name: /^Find a player/ }).click();
    await expect(one.getByRole("heading", { level: 1, name: "Finding a player" })).toBeVisible();
    await sound(one, "finding");
    // The other sees that somebody waits, and joins with one press.
    await open(two, "battles");
    await expect(two.getByRole("heading", { level: 2, name: "Waiting for a player now" })).toBeVisible();
    await sound(two, "waiting");
    // After a while alone, the computer and a friend are offered on the same page.
    await expect(one.getByRole("button", { name: /^Play the computer now/ })).toBeVisible({ timeout: 25_000 });
    await sound(one, "nobody");
    await two.getByRole("button", { name: /^Join/ }).click();
    await Promise.all([running(one), running(two)]);
    // A wrong try: Submit shuts for a while, Run does not, and the other sees how far it got.
    await submit(one, SUM_WRONG);
    await expect(one.getByRole("button", { name: /^Submit in 0:\d\d$/ })).toBeDisabled({ timeout: 30_000 });
    await expect(one.getByRole("button", { name: "Run", exact: true })).toBeEnabled();
    await expect(two.getByRole("region", { name: "The battle" })).toContainText(/1 try/);
    await sound(one, "wrong");
    await one.getByRole("button", { name: "Say something" }).click();
    await sound(one, "words");
    await one.getByRole("button", { name: "Good luck" }).click();
    await expect(two.getByRole("region", { name: "The battle" })).toContainText("Good luck");
    await two.getByRole("button", { name: "Give up" }).click();
    const dialog = two.getByRole("dialog", { name: "Give up this battle?" });
    await expect(dialog).toContainText("your battle rating drops");
    await sound(two, "give-up");
    await dialog.getByRole("button", { name: "Give up" }).click();
    await expect(one.getByRole("heading", { level: 1, name: "You won" })).toBeAttached();
    await expect(one.locator(".lbt-rated")).toContainText("1216");
    await expect(two.locator(".lbt-foot")).toContainText("You gave up");
    await sound(two, "lost");
    // Again: asked by one, taken by the other.
    await one.getByRole("button", { name: "Ask for a rematch" }).click();
    await two.getByRole("button", { name: /^Accept .* rematch$/ }).click();
    await Promise.all([running(one), running(two)]);
    await one.getByRole("button", { name: "Give up" }).click();
    await one.getByRole("dialog").getByRole("button", { name: "Give up" }).click();
    await expect(two.getByRole("heading", { level: 1, name: "You won" })).toBeAttached();
    await Promise.all([one.context().close(), two.context().close()]);
  });

  test(`a friend's link, ${at}`, async ({ browser }) => {
    const [host, friend] = [await learner(browser, "host", size), await learner(browser, "friend", size)];
    await open(host, "battles/new");
    await choose(host);
    await host.getByRole("button", { name: /^Challenge a friend/ }).click();
    const link = await host.getByRole("textbox", { name: "The link to send" }).inputValue();
    expect(link).toContain("/battles/join/");
    await sound(host, "link");
    // Whoever has no account sees who asks, and the way in.
    const stranger = await browser.newContext({ serviceWorkers: "block", viewport: { width: size[0], height: size[1] } });
    const outside = await stranger.newPage();
    await outside.goto(`${link}?learn_v2=1`);
    await expect(outside.getByRole("link", { name: "Make a free account and play" })).toHaveAttribute("href", /signup\?next=/);
    await sound(outside, "invited-out");
    await stranger.close();
    await friend.goto(`${link}?learn_v2=1`);
    await expect(friend.getByRole("heading", { level: 1, name: /wants a battle$/ })).toBeVisible();
    await sound(friend, "invited");
    await friend.getByRole("button", { name: "Accept and start" }).click();
    await Promise.all([running(host), running(friend)]);
    await submit(friend, SUM_SOLUTION);
    await expect(friend.getByRole("heading", { level: 1, name: "You won" })).toBeAttached({ timeout: 30_000 });
    await expect(host.locator(".lbt-foot")).toContainText("passed all 8 tests");
    await Promise.all([host.context().close(), friend.context().close()]);
  });
}
