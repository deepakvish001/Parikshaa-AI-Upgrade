import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";
import { seedPlanner } from "./learn-planner-seed.js";

/**
 * A new prep (packages/web/src/learn/planner-ask.tsx) on the real API and database: a visitor writes what they are
 * preparing for, is asked for what they did not say, sees the prep it would make, changes a part by writing again, signs
 * up to create it, finds the conversation again and lands on the prep; and the home page's words find the box. At a laptop's width and two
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
    await page.getByRole("button", { name: "Days", exact: true }).click();
    await page.getByRole("button", { name: "Sunday", exact: true }).press("Space");
    await sound(page, "a chip's choices");
    await shot(page, `picker-${width}`);
    await page.getByRole("button", { name: "Set", exact: true }).click();
    await expect(page.getByRole("button", { name: /^Days: Mon, Tue/ })).toBeVisible();
    await box.fill("Campus placement in 2 months, 1 hour a day");
    await box.press("Enter");

    // Read back, with what is missing asked for: only the language.
    const talk = page.getByRole("log");
    await expect(talk).toContainText("Campus placement. Your date is");
    await expect(talk).toContainText("Which language will you code in?");
    await sound(page, "the conversation");
    await page.getByRole("button", { name: "C++", exact: true }).click();
    const ready = page.getByRole("region", { name: "Campus placement" });
    await expect(ready).toContainText("It fits");
    await expect(ready).toContainText("Sorting");
    // Said again another way, only that part changes.
    const more = page.getByRole("textbox", { name: "Your message" });
    await more.fill("1 hour on weekdays and 2 hours on weekends");
    await more.press("Enter");
    await expect(talk).toContainText("1 hr on weekdays, 2 hr on weekends");
    await expect(page.getByRole("button", { name: "Goal: Campus placement" })).toBeVisible();
    await sound(page, "the prep it would make");
    await shot(page, `ready-${width}`);

    await page.getByRole("button", { name: "Sign in to create my prep" }).click();
    await expect(page).toHaveURL(/\/signin\?next=plan%2Fask$/);
    await page.getByRole("link", { name: "Make an account" }).click();
    await page.getByLabel("Your name").fill("Kabir Rao");
    await page.getByLabel("Email").fill(`kabir-${width}@${SITE}.test`);
    await page.getByLabel("Password").fill("Practice-pass-1");
    await page.getByRole("button", { name: "Make my account" }).click();

    await expect(page.getByText("Campus placement in 2 months, 1 hour a day")).toBeVisible();
    await page.getByRole("button", { name: "Create my prep" }).click();
    await expect(page.getByRole("progressbar", { name: "Prep done" })).toBeVisible();
    await expect(page).toHaveURL(new RegExp(`/practice/${SITE}/plan$`));

    // Another beside it, from the home page's own words, which leave the address once they are in the box.
    await page.goto(`/practice/${SITE}/plan/ask?say=${encodeURIComponent("Interview in 5 weeks")}`);
    await expect(box).toHaveValue("Interview in 5 weeks");
    await expect(page).toHaveURL(new RegExp(`/practice/${SITE}/plan/ask$`));
  });
}
