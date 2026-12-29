import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";
// The password hash alone: the whole API would load Fastify into the test runner.
import { hashPassword } from "@parikshaa/api/passwords";
import { seedOrganisation } from "../src/database.js";

/** Questions the AI drafts for a company's bank (Hire H6): asked for, read, changed and approved, on a computer and a phone, light and dark. */

const STEM = /A payment service gets the same request twice/;

async function clean(page: Page, what: string) {
  // Colours are what they are once a dialog has faded in and a button has settled: endless ones (a spinner) aside.
  await page.evaluate(() => Promise.allSettled(document.getAnimations().filter((x) => x.effect?.getComputedTiming().iterations !== Infinity).map((x) => x.finished)));
  const { violations } = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"]).analyze();
  expect(violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(" ")).join(", ")}`), what).toEqual([]);
  expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth), `${what}: no scrolling sideways`).toBeLessThanOrEqual(0);
}

for (const [name, viewport, theme] of [
  ["a computer, light", { width: 1440, height: 900 }, "light"],
  ["a phone, dark", { width: 390, height: 844 }, "dark"],
] as const) {
  test(`a question the AI drafts is in the bank only once a person approves it: ${name}`, async ({ page }) => {
    const id = `drafts-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
    const owner = await seedOrganisation(hashPassword, id, "Tarang Systems");
    await page.setViewportSize(viewport);
    await page.emulateMedia({ colorScheme: theme });
    await page.goto("/console/?view=bank");
    await page.getByLabel("Email").fill(owner.email);
    await page.getByLabel("Password", { exact: true }).fill(owner.password);
    await page.getByRole("button", { name: "Sign in", exact: true }).click();
    if (viewport.width < 800) await page.getByRole("button", { name: /menu/i }).first().click();
    await page.getByRole("navigation", { name: "Account" }).getByRole("button", { name: "Question bank", exact: true }).click();

    await page.getByRole("button", { name: "Draft with AI" }).click();
    const ask = page.getByRole("dialog", { name: "Draft with AI" });
    await ask.getByLabel("Skill").fill("Safe retries");
    await clean(page, "asking");
    await ask.getByRole("button", { name: "Draft 5" }).click();

    const drafts = page.getByRole("region", { name: "Drafts by AI" });
    await expect(drafts.getByText("AI draft", { exact: true })).toBeVisible({ timeout: 20_000 });
    await expect(drafts.getByText("1 of 5 questions on Safe retries written.")).toBeVisible();
    await expect(page.getByRole("region", { name: "Question bank" }).getByText(STEM)).toHaveCount(0);
    await clean(page, "the list");

    await drafts.getByRole("button", { name: /^Read: / }).click();
    const reader = page.getByRole("dialog", { name: "Draft by AI" });
    await expect(reader.getByText("Right answer")).toBeVisible();
    await clean(page, "reading one");
    await reader.getByRole("button", { name: "Edit" }).click();
    const form = page.getByRole("form", { name: "Edit the AI's draft" });
    await form.getByLabel("Difficulty").selectOption("hard");
    await clean(page, "changing one");
    await form.getByRole("button", { name: "Save the draft" }).click();
    await drafts.getByRole("button", { name: /^Read: / }).click();
    await reader.getByRole("button", { name: "Approve" }).click();

    const row = page.getByRole("region", { name: "Question bank" }).getByRole("row").filter({ hasText: STEM });
    await expect(row).toContainText("Hard");
    await expect(row).toContainText("Fresh");
    await expect(drafts.getByText("AI draft", { exact: true })).toHaveCount(0);
    await clean(page, "the bank after");
  });
}
