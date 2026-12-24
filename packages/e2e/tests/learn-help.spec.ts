import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Browser, type Page } from "@playwright/test";
import { LEARNER_PASSWORD as PASSWORD, openHelpSite } from "./learn-help-seed.js";
import { consoleSignIn, ownAddress } from "./support.js";

/**
 * Account, reports and help (TP5, lane E), end to end on a real Postgres: staff open the screens and the help pages, a
 * learner searches help, reports what is wrong and reads the desk's reply; their preferences follow them to another
 * browser, which they then sign out from here. Each page passes axe and fits 320, 390 and 1440 px.
 */

test.skip(({ browserName }) => browserName !== "chromium", "The rules are the server's; once is enough.");


async function fine(page: Page, name: string): Promise<void> {
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.addStyleTag({ content: "*, *::before, *::after { animation: none !important; transition: none !important; }" });
  const result = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22a", "wcag22aa"]).analyze();
  expect(result.violations.filter((v) => v.impact === "serious" || v.impact === "critical").map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(" ")).join(", ")}`), name).toEqual([]);
}

async function fits(page: Page, name: string): Promise<void> {
  for (const width of [320, 390, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    // Asked again for a moment: the side menu goes only once the page has heard of its new width.
    await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth), { message: `${name} at ${width}`, timeout: 3000 }).toBeLessThanOrEqual(0);
  }
}

async function learnerPage(browser: Browser, slug: string, token: string): Promise<Page> {
  const context = await browser.newContext();
  await context.addInitScript(([key, value]) => localStorage.setItem(key!, value!), [`parikshaa.practice.${slug}.session`, token]);
  return context.newPage();
}

test("a learner finds help, reports what is wrong and reads the reply; their account is theirs on every device", async ({ page: desk, browser, request }) => {
  test.setTimeout(180_000);
  const site = await openHelpSite(request);
  const signUp = await request.post(`/api/practice/${site.slug}/signup`, { headers: ownAddress(), data: { name: "Asha Verma", email: "asha@students.test", password: PASSWORD } });
  expect(signUp.status(), await signUp.text()).toBe(201);
  const learner = await learnerPage(browser, site.slug, (await signUp.json()).token as string);
  const to = (path: string) => `/practice/${site.slug}/${path}?learn_v2=1`;

  // The desk adds the starter pages, publishes one and says that running code is slow.
  await consoleSignIn(desk, site, site.recoveryCode);
  await desk.getByRole("navigation", { name: "Account" }).getByRole("button", { name: "Learners", exact: true }).click();
  await desk.getByRole("tab", { name: "Help pages" }).click();
  await desk.getByRole("button", { name: "Add starter pages" }).click();
  await desk.getByRole("button", { name: 'Publish "Run or Submit does nothing"' }).click();
  await expect(desk.getByRole("button", { name: 'Hide "Run or Submit does nothing"' })).toBeVisible();
  await fine(desk, "help pages");
  await desk.getByRole("tab", { name: "Reports" }).click();
  await desk.getByRole("button", { name: "Say something is wrong" }).click();
  await desk.getByRole("textbox", { name: /What is wrong/ }).fill("Running code is slow");
  await desk.getByRole("button", { name: "Show it" }).click();
  await expect(desk.getByText("1 on now")).toBeVisible();

  // The learner searches, reads the answer, and reports.
  await learner.goto(to("help"));
  await expect(learner.getByRole("status", { name: "Status" })).toContainText("Running code is slow");
  await learner.getByRole("searchbox", { name: "Search help" }).fill("submit");
  await expect(learner.getByRole("heading", { name: "1 answer" })).toBeVisible();
  await learner.getByRole("button", { name: "Run or Submit does nothing" }).first().click();
  await expect(learner.getByText("Look at the top of the page", { exact: false }).first()).toBeVisible();
  await fine(learner, "help");
  await fits(learner, "help");
  await learner.getByRole("button", { name: "Report a problem" }).click();
  const form = learner.getByRole("dialog", { name: "Report a problem" });
  await form.getByRole("textbox").fill("Submit stays grey after I sign in again.");
  await fine(learner, "the report form");
  await fits(learner, "the report form");
  await form.getByRole("button", { name: "Send report" }).click();
  await learner.getByRole("link", { name: "Open my reports" }).click();
  await expect(learner.getByText("Submit stays grey after I sign in again.")).toBeVisible();

  // The desk answers; the learner sees it.
  await desk.reload();
  await desk.getByRole("navigation", { name: "Account" }).getByRole("button", { name: "Learners", exact: true }).click();
  await desk.getByRole("tab", { name: "Reports" }).click();
  await desk.getByRole("button", { name: "General", exact: true }).click();
  await desk.getByRole("textbox", { name: "Reply to the learner" }).fill("Fixed now: reload the page.");
  await desk.getByRole("button", { name: "Send reply" }).click();
  await expect(desk.getByText("Fixed now: reload the page.")).toBeVisible();
  await fine(desk, "the queue");
  await learner.goto(to("reports"));
  await learner.getByRole("link", { name: /New reply/ }).click();
  await expect(learner.getByText("Fixed now: reload the page.")).toBeVisible();
  await fine(learner, "a report");
  await fits(learner, "a report");
  await learner.goto(to("reports"));
  await expect(learner.getByText("Being looked at")).toBeVisible();
  await expect(learner.getByText("New reply")).toHaveCount(0);

  // Preferences, here and on another browser.
  await learner.goto(to("account/preferences"));
  await learner.getByRole("radio", { name: "Paper" }).click();
  await expect(learner.getByText("Saved", { exact: true })).toBeVisible();
  await fine(learner, "preferences");
  await fits(learner, "preferences");
  // A second save, then other pages without a reload: what was in the cache undoes neither.
  await learner.getByRole("switch", { name: "Hide difficulty tags" }).click();
  await expect(learner.locator("html")).toHaveAttribute("data-hide-difficulty", "");
  await expect(learner.getByText("Saved", { exact: true })).toBeVisible();
  await learner.setViewportSize({ width: 390, height: 844 });
  await learner.getByRole("link", { name: "Privacy and data" }).click();
  await expect(learner.getByRole("heading", { level: 1, name: "Privacy and data" })).toBeVisible();
  await expect(learner.getByRole("navigation", { name: "Account pages" }).getByRole("link", { name: "Privacy and data" })).toBeInViewport({ ratio: 1 });
  await learner.setViewportSize({ width: 1440, height: 900 });
  await learner.waitForTimeout(500);
  await expect(learner.locator("html")).toHaveAttribute("data-theme", "light");
  await expect(learner.locator("html")).toHaveAttribute("data-hide-difficulty", "");

  // A problem's page: the notice in a line above the panes, and the level nowhere.
  await learner.goto(to(`problems/${site.problem}`));
  await expect(learner.getByRole("status", { name: "Status" })).toContainText("Running code is slow");
  await expect(learner.locator(".lw-meta")).toBeVisible();
  await expect(learner.locator("html")).toHaveAttribute("data-hide-difficulty", "");
  await expect(learner.locator(".kit-fbar")).not.toContainText(/Easy|Medium|Hard/);
  await expect(learner.locator(".lw-lvl")).toBeHidden();
  await fine(learner, "a problem with a notice");
  await fits(learner, "a problem with a notice");

  const signIn = await request.post(`/api/practice/${site.slug}/signin`, { headers: ownAddress(), data: { email: "asha@students.test", password: PASSWORD } });
  const other = await learnerPage(browser, site.slug, (await signIn.json()).token as string);
  await other.goto(to("courses"));
  await expect(other.locator("html")).toHaveAttribute("data-theme", "light");

  // Signed out there, from here.
  await learner.goto(to("account/devices"));
  await learner.getByRole("button", { name: "Sign out everywhere else" }).click();
  await expect(learner.getByText("You are signed in only here.")).toBeVisible();
  await fine(learner, "devices");
  await fits(learner, "devices");
  await other.goto(to("account"));
  await expect(other.getByRole("link", { name: "Sign in" }).first()).toBeVisible();

  // The download, then the account's end.
  await learner.goto(to("account/privacy"));
  const download = learner.waitForEvent("download");
  await learner.getByRole("button", { name: "Download my data" }).click();
  expect((await download).suggestedFilename()).toBe(`my-data-${site.slug}.json`);
  await fine(learner, "privacy");
  await fits(learner, "privacy");
  await learner.goto(to("account"));
  await fine(learner, "the account");
  await fits(learner, "the account");
  await learner.getByRole("button", { name: "Delete my account" }).click();
  await learner.getByRole("dialog").getByRole("textbox").fill("asha@students.test");
  await learner.getByRole("dialog").getByRole("button", { name: "Delete my account" }).click();
  await expect(learner.getByText("Your account is deleted.")).toBeVisible();
  const gone = await request.post(`/api/practice/${site.slug}/signin`, { headers: ownAddress(), data: { email: "asha@students.test", password: PASSWORD } });
  expect(gone.status()).toBe(401);
  for (const page of [learner, other]) await page.context().close();
});
