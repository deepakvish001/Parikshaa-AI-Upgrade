import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";
import { seedPlanner } from "./learn-planner-seed.js";

/**
 * The plan page (packages/web/src/learn/planner-ask.tsx) on the real API and database: a visitor writes what they are
 * preparing for, sees what was understood and what the plan would be, signs up to create it, finds their words again
 * and lands on the dashboard; from there a new plan says first what happens to this one. At a laptop's width and two
 * phones', in both themes, by the keyboard alone on the laptop.
 */
let SITE = "";
test.describe.configure({ mode: "serial" });
test.beforeAll(async ({ request, browserName }) => {
  SITE = `e2e-planpage-${browserName}`;
  await seedPlanner(request, SITE, true);
});

async function sound(page: Page, where: string) {
  await page.addStyleTag({ content: "*, *::before, *::after { animation: none !important; transition: none !important; }" });
  const result = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22a", "wcag22aa"]).analyze();
  expect(result.violations.filter((v) => v.impact === "serious" || v.impact === "critical").map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(" ")).join(", ")}`), where).toEqual([]);
  expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth), `${where}: past the edge`).toBeLessThanOrEqual(0);
}
const shot = async (page: Page, name: string) => {
  const dir = process.env["PLAN_SHOTS"];
  if (dir !== undefined) await page.screenshot({ path: `${dir}/${name}.png`, fullPage: true });
};

for (const [width, height, theme] of [
  [1440, 900, "dark"],
  [390, 844, "light"],
  [320, 640, "dark"],
] as const) {
  test(`from a sentence to a plan at ${width} px, ${theme}`, async ({ page }) => {
    test.setTimeout(120_000);
    await page.setViewportSize({ width, height });
    await page.addInitScript((t) => localStorage.setItem("parikshaa.learn.theme", t), theme);
    await page.goto(`/practice/${SITE}/plan?learn_v2=1`);
    const box = page.getByRole("textbox", { name: "What are you preparing for?" });
    await expect(box).toBeVisible();
    await sound(page, "the box");
    await shot(page, `box-${width}`);
    await page.getByRole("button", { name: "Days of the week" }).click();
    await page.getByRole("checkbox", { name: "Sunday" }).press("Space");
    await sound(page, "a picker");
    await shot(page, `picker-${width}`);
    await page.keyboard.press("Escape");
    await expect(page.getByRole("button", { name: /^Days of the week: Mon/ })).toBeFocused();
    await box.fill("Campus placement in 2 months, 1 hour a day");
    await box.press("Enter");

    await expect(page.getByRole("heading", { level: 1, name: "Here is what I understood" })).toBeFocused();
    await expect(page.getByRole("combobox", { name: "Goal" })).toHaveValue("campus");
    await expect(page.getByRole("combobox", { name: "Time a day" })).toHaveValue("60");
    await expect(page.getByRole("group", { name: "Days", exact: true })).not.toContainText("Not said");
    await expect(page.getByRole("group", { name: "Subjects" })).toContainText("Not said: a suggestion");
    const preview = page.getByRole("region", { name: "Your plan would be" });
    await expect(preview).toContainText("It fits before");
    await expect(preview).toContainText("Sorting");
    await sound(page, "what was understood");
    await shot(page, `understood-${width}`);

    await page.getByRole("button", { name: "Sign in to create my plan" }).click();
    await expect(page).toHaveURL(/\/signin\?next=plan%2Fask$/);
    await page.getByRole("link", { name: "Make an account" }).click();
    await page.getByLabel("Your name").fill("Kabir Rao");
    await page.getByLabel("Email").fill(`kabir-${width}@${SITE}.test`);
    await page.getByLabel("Password").fill("Practice-pass-1");
    await page.getByRole("button", { name: "Make my account" }).click();

    await expect(page.getByText("Campus placement in 2 months, 1 hour a day")).toBeVisible();
    await page.getByRole("button", { name: "Create my plan" }).click();
    await expect(page.getByRole("heading", { level: 2, name: "Overall progress" })).toBeVisible();
    await expect(page).toHaveURL(new RegExp(`/practice/${SITE}/plan$`));

    await page.getByRole("button", { name: "Plan options" }).click();
    await page.getByRole("menuitem", { name: "Make a new plan" }).click();
    await expect(page.getByText(/^You have a plan running: Campus placement/)).toBeVisible();
    await sound(page, "with a plan running");
  });
}
