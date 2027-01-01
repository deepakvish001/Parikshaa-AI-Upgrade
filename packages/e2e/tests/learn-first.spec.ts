import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import { hashPassword } from "@parikshaa/api/passwords";
import { seedPrepOrganisation } from "../src/database.js";

/** A learner's first minutes (feature `firstSteps`; owner, 1 Jan 2027): an account made, the tour once, then what is left to set up. */

const PASSWORD = "practice every single day";

test.skip(({ browserName }) => browserName !== "chromium", "The rules are the same everywhere; once is enough.");

test("a new learner is shown round once, then told what is left to set up", async ({ page, request }) => {
  test.setTimeout(120_000);
  const tag = Math.random().toString(36).slice(2, 8);
  const owner = await seedPrepOrganisation(hashPassword);
  const login = await request.post("/api/auth/login", { data: { email: owner.email, password: owner.password } });
  const headers = { authorization: `Bearer ${((await login.json()) as { token: string }).token}` };
  const slug = `first-${tag}`;
  const site = await request.put("/api/practice-admin/site", { headers, data: { slug, title: "First days", welcome: "", open: true } });
  expect(site.status(), await site.text()).toBe(200);
  const read = (await (await request.get("/api/practice-admin/learn-config", { headers })).json()) as { config: { screens: { id: string; state: string }[]; features: Record<string, boolean> }; version: number };
  const on = ["aaj", "plan", "practice", "courses", "contests", "battles", "profile", "help"];
  const config = { ...read.config, features: { ...read.config.features, firstSteps: true, planWizard: true, profilePage: true, projects: true }, screens: read.config.screens.map((s) => (on.includes(s.id) ? { ...s, state: "on" } : s)) };
  expect((await request.put("/api/practice-admin/learn-config", { headers, data: { config, version: read.version } })).status()).toBe(200);

  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto(`/practice/${slug}/signup?learn_v2=1`);
  await expect(page.getByRole("button", { name: "More options" })).toHaveCount(0);
  await page.getByLabel("Your name").fill("Asha Verma");
  await page.getByLabel("Email").fill(`asha-${tag}@example.com`);
  await page.getByLabel("Password", { exact: true }).fill(PASSWORD);
  await page.getByRole("button", { name: "Make my account" }).click();

  const tour = page.getByRole("dialog", { name: "A look around" });
  await expect(tour).toBeVisible({ timeout: 20_000 });
  for (const title of ["Start each day here", "Get a plan for your date", "Learn a topic from the start", "Solve problems"]) {
    await expect(tour.getByRole("heading", { name: title })).toBeVisible();
    // The card stands beside its place in the side bar, both on the screen.
    const [ring, card] = [await page.locator(".fs-ring").boundingBox(), await tour.boundingBox()];
    expect(card!.x).toBeGreaterThan(ring!.x + ring!.width);
    expect(card!.y + card!.height).toBeLessThanOrEqual(900);
    await tour.getByRole("button", { name: "Next" }).click();
  }
  // On a phone there is no side bar: the same words alone.
  await page.setViewportSize({ width: 390, height: 844 });
  await expect(page.locator(".fs-ring")).toHaveCount(0);
  expect((await new AxeBuilder({ page }).include(".fs-card").analyze()).violations.filter((v) => v.impact === "serious" || v.impact === "critical")).toEqual([]);
  await tour.getByRole("button", { name: "Skip" }).click();
  await expect(tour).toHaveCount(0);

  for (const width of [390, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto(`/practice/${slug}`);
    await expect(page.getByRole("heading", { level: 2, name: "Finish setting up" })).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBeLessThanOrEqual(0);
  }
  await expect(tour).toHaveCount(0);
  await page.getByRole("link", { name: "Write it: Say who you are" }).click();
  const edit = page.getByRole("dialog", { name: "Edit profile" });
  await edit.getByLabel("One line about you").fill("Third year, CSE. Looking for an internship.");
  await edit.getByRole("button", { name: "Save" }).click();
  await expect(edit).toHaveCount(0);
  await page.goto(`/practice/${slug}`);
  await expect(page.getByText("1 of 5 done")).toBeVisible();
});
