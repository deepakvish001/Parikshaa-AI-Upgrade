import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";
import { seedCourse } from "./learn-course-seed.js";

/**
 * Practice from 1 to the last (packages/web/src/learn/LearnProblems.tsx, course-order.ts) on the real API and database:
 * the course's problems in its order under its headings, a filter that keeps the numbers, the second list, and a
 * problem's previous and next in the same order. At a laptop's width and two phones', in both themes.
 */
let SITE = "";
test.describe.configure({ mode: "serial" });

test.beforeAll(async ({ request, browserName }) => {
  SITE = `e2e-order-${browserName}`;
  await seedCourse(request, SITE);
});

async function sound(page: Page, where: string) {
  await page.addStyleTag({ content: "*, *::before, *::after { animation: none !important; transition: none !important; }" });
  // From the top: a control scrolled half under the fixed top bar would count as too small to press.
  await page.evaluate(() => window.scrollTo(0, 0));
  const result = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22a", "wcag22aa"]).analyze();
  expect(result.violations.filter((v) => v.impact === "serious" || v.impact === "critical").map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(" ")).join(", ")}`), where).toEqual([]);
  expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth), `${where}: past the edge`).toBeLessThanOrEqual(0);
}

for (const [width, height, theme] of [
  [1440, 900, "dark"],
  [390, 844, "light"],
  [320, 640, "dark"],
] as const) {
  test(`from 1 to the last at ${width} px, ${theme}`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    await page.addInitScript((t) => localStorage.setItem("parikshaa.learn.theme", t), theme);
    const reads: string[] = [];
    page.on("request", (r) => (/\/api\/practice\/[^/]+\/(problems|tracks\/|catalog\/sheets)/.test(r.url()) ? reads.push(new URL(r.url()).pathname) : undefined));
    await page.goto(`/practice/${SITE}/practice?learn_v2=1`);
    const table = page.getByRole("table");
    await expect(table.getByRole("link")).toHaveText(["Number 1. Say hello", "Number 2. Count to ten", "Number 3. Print a grid", "Number 4. Sum of digits"]);
    // The course's stages, to go to one of them, are among the filters.
    await page.getByRole("button", { name: "More filters" }).click();
    const strip = page.getByRole("region", { name: "Jump to a stage" });
    await expect(strip).toContainText("You are in Getting started");
    await strip.getByRole("button", { name: /^Stage 1: Foundations 1, 3 problems/ }).click();
    await expect(strip).toContainText("You are in Foundations 1");
    // The list is one read: its order and headings come in it.
    expect(reads.filter((r) => r.endsWith("/problems"))).toHaveLength(1);
    expect(reads.filter((r) => !r.endsWith("/problems"))).toEqual([]);
    await sound(page, "the course");
    if (process.env["PLAN_SHOTS"] !== undefined) await page.screenshot({ path: `${process.env["PLAN_SHOTS"]}/course-${width}.png`, fullPage: true });

    await page.getByRole("combobox", { name: "Difficulty" }).selectOption("Hard");
    await expect(table.locator("tbody tr").filter({ hasText: "Print a grid" })).toContainText("3");
    await expect(page.getByRole("status")).toHaveText("1 of 4 problems");
    await page.getByRole("button", { name: "Clear filters" }).click();
    await strip.getByRole("button", { name: /^Other practice/ }).click();
    await expect(table.getByRole("link")).toHaveText(["Clean a table"]);
    await expect(page).toHaveURL(/\?list=other|&list=other/);
    await sound(page, "other practice");
    await strip.getByRole("button", { name: /^Stage 0/ }).click();

    await page.getByRole("link", { name: "Start: #1 Say hello" }).click();
    await expect(page).toHaveURL(/\/problems\/say-hello\?order=course$/);
    // A phone opens on the code; the way on stands under the problem.
    const problemTab = page.getByRole("tab", { name: "Problem", exact: true });
    if (width <= 860) await problemTab.click();
    const next = page.getByRole("link", { name: "Next problem" }).filter({ visible: true }).first();
    await expect(page.getByText("#1 of 4").filter({ visible: true }).first()).toBeVisible();
    await expect(next).toHaveAttribute("href", /\/problems\/count-to-ten\?order=course$/);
    await next.click();
    await expect(page).toHaveURL(/\/problems\/count-to-ten\?order=course$/);
    if (width <= 860) await problemTab.click();
    await expect(page.getByRole("link", { name: "Previous problem" }).filter({ visible: true }).first()).toHaveAttribute("href", /\/problems\/say-hello\?order=course$/);
  });
}
