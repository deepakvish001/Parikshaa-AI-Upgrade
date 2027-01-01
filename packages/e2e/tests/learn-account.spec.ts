import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";
import { seedLearnDay } from "./learn-day.js";

/**
 * Learn's own sign-in, onboarding and My plan on the real API (tracker row
 * 140, K2-2), flag `learn_v2` on: a learner signs up in Learn, answers the
 * questions, starts a plan the API lays out, changes it, signs out and in
 * again; Google's way back (`#session=`) lands on Aaj with the session out of
 * the address; and axe finds nothing serious or critical, at a laptop's width
 * and a phone's, dark and on paper.
 */

const unique = () => Math.random().toString(36).slice(2, 8);

async function seriousOrCritical(page: Page): Promise<string[]> {
  await page.addStyleTag({ content: "*, *::before, *::after { animation: none !important; transition: none !important; }" });
  const result = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22a", "wcag22aa"]).analyze();
  return result.violations
    .filter((v) => v.impact === "serious" || v.impact === "critical")
    .map((v) => `${v.id} (${v.impact}): ${v.help} — ${v.nodes.map((n) => n.target.join(" ")).join(", ")}`);
}

async function paper(page: Page) {
  await page.getByRole("button", { name: "More options" }).click();
  await page.getByRole("menuitem", { name: "Paper (light)" }).click();
  await expect.poll(() => page.evaluate(() => document.documentElement.dataset["theme"])).toBe("light");
}

/** Today is hers: the day with what her own plan still asks of it, no session left in the address, and her name on her settings. */
async function herDay(page: Page, site: string) {
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(/^[A-Z][a-z]+day, \d{1,2} [A-Z][a-z]+$/);
  await expect(page.getByText(/^\d+ left today, about \d+ minutes\.$/)).toBeVisible();
  expect(new URL(page.url()).hash).toBe("");
  await page.goto(`/practice/${site}/account`);
  await expect(page.getByText(/^Asha Verma, asha\./)).toBeVisible();
}

test("a learner signs up in Learn, makes a plan on the API, changes it, and signs out and in again", async ({ page, request }) => {
  const site = `learn-${unique()}`;
  await seedLearnDay(request, { org: `e2e-learn-${unique()}`, site, learner: { name: "Ravi Kumar", email: `ravi.${unique()}@learners.e2e.test` } });
  const email = `asha.${unique()}@learners.e2e.test`;
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto(`/practice/${site}/signup?learn_v2=1&learn_full=1`);
  await expect(page.getByRole("heading", { level: 1, name: "Start with line one." })).toBeVisible();
  expect(await seriousOrCritical(page)).toEqual([]);
  await page.getByLabel("Your name").fill("Asha Verma");
  await page.getByLabel("Email").fill(email);
  await page.getByLabel("Password").fill("practice every single day");
  await page.getByRole("button", { name: "Make my account" }).click();

  // Onboarding, each answer from the site's own tracks and companies.
  await expect(page).toHaveURL(new RegExp(`/practice/${site}/onboarding$`));
  await expect(page.getByText(`We sent a link to ${email}`)).toBeVisible();
  await expect(page.getByRole("heading", { level: 1, name: "What are you preparing?" })).toBeVisible();
  expect(await seriousOrCritical(page)).toEqual([]);
  const next = () => page.getByRole("button", { name: "Next", exact: true }).click();
  await page.getByRole("button", { name: /^DSA for placements/ }).click();
  await next();
  await page.getByRole("button", { name: "Software engineer (SDE)" }).click();
  await next();
  const target = page.waitForResponse((r) => r.url().endsWith(`/api/practice/${site}/companies/infosys/target`) && r.status() === 200);
  await page.getByRole("button", { name: /^Infosys/ }).click();
  await target;
  await next();
  await page.getByRole("button", { name: "In about 3 months" }).click();
  await next();
  await page.getByRole("button", { name: "About 1 hour" }).click();
  await next();
  await page.getByRole("button", { name: /^Comfortable with the basics/ }).click();
  await expect(page.getByRole("complementary", { name: "Plan for Asha" })).toContainText("Infosys");
  await page.getByRole("button", { name: "Write my plan" }).click();
  await expect(page.getByRole("heading", { level: 1, name: /^Ready by/ })).toBeVisible();
  expect(await seriousOrCritical(page)).toEqual([]);
  const started = page.waitForResponse((r) => r.url().endsWith(`/api/practice/${site}/plan`) && r.request().method() === "POST");
  await page.getByRole("button", { name: "Start my plan" }).click();
  expect((await started).status()).toBe(201);
  await page.getByRole("link", { name: "See the whole plan" }).click();

  // My plan, as the API laid it out.
  await expect(page).toHaveURL(new RegExp(`/practice/${site}/plan$`));
  await expect(page.getByRole("heading", { level: 1, name: /DSA for placements, ready by/ })).toBeVisible();
  await page.getByRole("button", { name: "Change companies" }).click();
  await expect(page.getByRole("dialog").getByRole("button", { name: /Infosys/ })).toHaveAttribute("aria-pressed", "true");
  await page.keyboard.press("Escape");
  await expect(page.getByRole("region", { name: /Seven days/ }).getByRole("link", { name: "Stable sorting" }).first()).toBeVisible();
  expect(await seriousOrCritical(page)).toEqual([]);
  // Nothing done yet today, so a day off can still be taken.
  await page.getByRole("button", { name: "Make today lighter" }).click();
  await expect(page.getByRole("dialog", { name: "Make today lighter" })).toContainText("2 days off left this month");
  expect(await seriousOrCritical(page)).toEqual([]);
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog", { name: "Make today lighter" })).toBeHidden();
  await page.getByRole("button", { name: "Plan settings" }).click();
  const dialog = page.getByRole("dialog", { name: "Plan settings" });
  await dialog.getByLabel("Minutes on a weekday").fill("90");
  const changed = page.waitForResponse((r) => r.url().endsWith(`/api/practice/${site}/plan`) && r.request().method() === "PATCH");
  await dialog.getByRole("button", { name: "Save" }).click();
  expect((await changed).status()).toBe(200);
  await expect(page.getByText(/Saved. The plan now finishes .*\./)).toBeVisible();
  await expect(page.getByRole("heading", { level: 1 })).toContainText("DSA for placements");
  await paper(page);
  expect(await seriousOrCritical(page)).toEqual([]);

  // Out, and in again with the password: back on Aaj, the plan's first day.
  await page.getByRole("button", { name: "More options" }).click();
  await page.getByRole("menuitem", { name: "Sign out" }).click();
  await expect(page).toHaveURL(new RegExp(`/practice/${site}/signin$`));
  expect(await page.evaluate((key) => localStorage.getItem(key), `parikshaa.practice.${site}.session`)).toBeNull();
  await page.getByLabel("Email").fill(email);
  await page.getByLabel("Password").fill("practice every single day");
  await page.getByRole("button", { name: "Sign in" }).click();
  await expect(page).toHaveURL(new RegExp(`/practice/${site}/aaj$`));
  await herDay(page, site);
});

test("on a phone, signing in and the seeded learner's plan read well, dark and on paper", async ({ page, request }) => {
  const site = `learn-${unique()}`;
  const day = await seedLearnDay(request, { org: `e2e-learn-${unique()}`, site, learner: { name: "Asha Verma", email: `asha.${unique()}@learners.e2e.test` } });
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(`/practice/${site}/signin?learn_v2=1&learn_full=1`);
  await expect(page.getByRole("heading", { level: 1, name: "Welcome back." })).toBeVisible();
  expect(await seriousOrCritical(page)).toEqual([]);
  // Outside the shell the theme has a button of its own.
  await page.getByRole("button", { name: "Paper (light)" }).click();
  await expect.poll(() => page.evaluate(() => document.documentElement.dataset["theme"])).toBe("light");
  expect(await seriousOrCritical(page)).toEqual([]);

  // Google's way back: the session in the fragment, kept and taken out of the address.
  await page.evaluate((key) => localStorage.setItem(key, String(Date.now())), `parikshaa.practice.${site}.left`);
  await page.goto(`/practice/${site}?learn_v2=1&learn_full=1#session=${day.token}`);
  await herDay(page, site);
  await page.goto(`/practice/${site}/plan`);
  await expect(page.getByRole("heading", { level: 1, name: /DSA for placements, ready by/ })).toBeVisible();
  await expect(page.getByRole("region", { name: /Seven days/ })).toContainText(day.now.title);
  expect(await seriousOrCritical(page)).toEqual([]);
  await page.getByRole("button", { name: "Make today lighter" }).click();
  await expect(page.getByRole("dialog", { name: "Make today lighter" })).toContainText("Today counts already, so it needs no day off.");
  expect(await seriousOrCritical(page)).toEqual([]);
});
