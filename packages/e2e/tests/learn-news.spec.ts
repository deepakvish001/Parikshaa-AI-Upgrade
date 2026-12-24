import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";
import { as } from "./community-seed.js";
import { seedNews } from "./learn-news-seed.js";

/**
 * Replies are told to the learner (migration 0112), end to end on a real Postgres: the counts in the side bar and on a
 * phone's menu, cleared by reading, and what the learner chooses to be told of. The message itself is the API's tests'
 * (learn-notices.test.ts): no worker runs here.
 */

test.skip(({ browserName }) => browserName !== "chromium", "The rules are the server's; once is enough.");

async function fine(page: Page, name: string): Promise<void> {
  await page.addStyleTag({ content: "*, *::before, *::after { animation: none !important; transition: none !important; }" });
  const result = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22a", "wcag22aa"]).analyze();
  expect(result.violations.filter((v) => v.impact === "serious" || v.impact === "critical").map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(" ")).join(", ")}`), name).toEqual([]);
}
async function fits(page: Page, name: string): Promise<void> {
  for (const width of [320, 390, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth), { message: `${name} at ${width}`, timeout: 3000 }).toBeLessThanOrEqual(0);
  }
}

test("a learner sees that the desk and others answered, on a laptop and a phone, until they have read it", async ({ page, request }) => {
  test.setTimeout(120_000);
  const s = await seedNews(request);
  await page.setViewportSize({ width: 1440, height: 900 });
  await as(page, s, s.learners.asha, "posts");
  const side = page.getByRole("navigation", { name: "Learn menu" });
  await expect(side.getByRole("link", { name: "My reports 1 new" })).toBeVisible();
  await expect(side.getByRole("link", { name: "My posts 1 new" })).toBeVisible();
  await expect(page.getByRole("listitem").getByText("New replies")).toBeVisible();
  await fine(page, "my posts");
  await fits(page, "my posts");

  // On a phone the menu says so before it is opened, and by keyboard.
  await page.setViewportSize({ width: 390, height: 844 });
  await page.getByRole("button", { name: "Menu 2 new" }).focus();
  await page.keyboard.press("Enter");
  const sheet = page.getByRole("dialog", { name: "More" });
  await expect(sheet.getByRole("link", { name: "My posts 1 new" })).toBeVisible();
  await fine(page, "the phone's menu");
  await sheet.getByRole("link", { name: "My reports 1 new" }).click();
  await page.getByRole("link", { name: /New reply/ }).click();
  await expect(page.getByText("You are right, and it is fixed.")).toBeVisible();
  await expect(page.getByRole("button", { name: "Menu 1 new" })).toBeVisible();

  // The post opens in its discussion; its replies on the screen are read.
  await page.setViewportSize({ width: 1440, height: 900 });
  await as(page, s, s.learners.asha, "posts");
  await page.getByRole("link", { name: "Echo a number" }).click();
  await expect(page.getByRole("region", { name: "The post you opened" }).getByText("Then nothing needs changing here at all.")).toBeVisible();
  await expect
    .poll(async () => ((await (await request.get(`/api/practice/${s.site}/me`, { headers: { authorization: `Bearer ${s.learners.asha}` } })).json()) as { news: unknown }).news)
    .toEqual({ reports: 0, posts: 0 });
  await as(page, s, s.learners.asha, "posts");
  await expect(side.getByRole("link", { name: "My posts", exact: true })).toBeVisible();
  await expect(page.getByText("New replies")).toHaveCount(0);

  // What she is told of when she is away: the desk's answers at first; the rest as she turns it on.
  await as(page, s, s.learners.asha, "account/preferences");
  await expect(page.getByRole("switch", { name: "Our answers to your reports" })).toBeChecked();
  const replies = page.getByRole("switch", { name: "Replies in discussions" });
  await expect(replies).not.toBeChecked();
  await replies.click();
  await expect(replies).toBeChecked();
  await page.reload();
  await expect(replies).toBeChecked();
  await fine(page, "what she is told of");
  await fits(page, "what she is told of");

  // A link in a message that is not ours stops nothing, and says so, in the first shell that opens.
  await page.goto(`/practice/${s.site}/reminders?off=not.a.link`);
  await expect(page.getByRole("alert")).toBeVisible();
});
