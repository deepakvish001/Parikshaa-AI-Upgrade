import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";
import { seedLearnAptitude, type LearnAptitude } from "./learn-day.js";

/**
 * Aptitude in Learn on the real API (tracker row 140, K2-8), flag `learn_v2`
 * on, on a site holding the aptitude starter pack's ten questions: its sections
 * as folders to read or to practise, a topic's questions where a
 * wrong answer marks only the option chosen and the explanation stays shut
 * (its tries counted), then a right answer opens it with its shortcut; on a
 * phone, on paper, the misses and a reading question's passage, nothing
 * spilling sideways. Axe finds nothing serious or critical.
 */

const unique = () => Math.random().toString(36).slice(2, 8);

async function seriousOrCritical(page: Page): Promise<string[]> {
  await page.addStyleTag({ content: "*, *::before, *::after { animation: none !important; transition: none !important; }" });
  const result = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22a", "wcag22aa"]).analyze();
  return result.violations
    .filter((v) => v.impact === "serious" || v.impact === "critical")
    .map((v) => `${v.id} (${v.impact}): ${v.help} — ${v.nodes.map((n) => n.target.join(" ")).join(", ")}`);
}

async function seeded(page: Page, request: Parameters<typeof seedLearnAptitude>[0], theme: "dark" | "light"): Promise<{ site: string; apt: LearnAptitude }> {
  const site = `learn-apt-${unique()}`;
  const apt = await seedLearnAptitude(request, { org: `e2e-learn-apt-${unique()}`, site, learner: { name: "Asha Verma", email: `asha.${unique()}@learners.e2e.test` } });
  await page.addInitScript(([key, token, t]) => {
    localStorage.setItem(key!, token!);
    localStorage.setItem("parikshaa.learn.theme", t!);
  }, [`parikshaa.practice.${site}.session`, apt.token, theme]);
  return { site, apt };
}

test("aptitude on a laptop: a topic read and practised, a wrong answer that names only the choice, then right and the explanation", async ({ page, request }) => {
  const { site, apt } = await seeded(page, request, "dark");
  await page.setViewportSize({ width: 1440, height: 900 });

  await page.goto(`/practice/${site}/aptitude?learn_v2=1&learn_full=1`);
  await expect(page.getByRole("heading", { level: 1, name: "Aptitude" })).toBeVisible();
  const sections = page.getByRole("navigation", { name: "Sections" });
  for (const section of ["Quantitative", "Reasoning", "Verbal"]) await expect(sections.getByRole("link", { name: new RegExp(`^${section} .* right$`) })).toBeVisible();
  await expect(page.getByRole("link", { name: "1 mistake" })).toBeVisible();
  // Read to begin with: the section's topics in the side bar and as cards.
  const folders = page.getByRole("navigation", { name: "Folders" });
  await expect(folders.getByRole("button", { name: /^Percent and money/ })).toBeVisible();
  expect(await seriousOrCritical(page)).toEqual([]);
  // A topic read: its questions, how each is worked out still shut, and the way to answer.
  await page.getByRole("main").getByRole("button", { name: /^Percentages/ }).click();
  await expect(page).toHaveURL(/[?&]at=percentages/);
  await expect(page.getByRole("heading", { level: 2, name: apt.miss.title })).toBeVisible();
  await expect(page.getByText("How it is worked out opens once you get it right, or after three tries.").first()).toBeVisible();
  expect(await seriousOrCritical(page)).toEqual([]);

  // Practised: the sheet, on the same folder, and all of the topic one question at a time.
  await page.getByRole("radiogroup", { name: "Read or practise" }).getByRole("radio", { name: "Practise" }).click();
  await expect(page.getByRole("table").getByRole("link", { name: apt.miss.title, exact: true })).toBeVisible();
  await expect(page.getByRole("navigation", { name: "Learn menu" })).toBeVisible();
  expect(await seriousOrCritical(page)).toEqual([]);
  await page.getByRole("link", { name: "Practise Percentages" }).click();
  await expect(page).toHaveURL(new RegExp(`/practice/${site}/aptitude/${apt.miss.topic}$`));
  await expect(page.getByRole("heading", { level: 2, name: apt.miss.title })).toBeVisible();
  await expect(page.getByText("The explanation opens once you get it right, or after 3 wrong tries (1/3).")).toBeVisible();
  await expect(page.getByRole("region", { name: "Your earlier answers" })).toContainText("B");

  // Wrong: only the chosen option is marked; the right one is not; the explanation stays shut, at 2/3.
  await page.getByRole("radio", { name: apt.miss.options[2]! }).check();
  await page.getByRole("button", { name: "Check" }).click();
  await expect(page.locator(".la-v-title")).toHaveText(/Not right/);
  await expect(page.getByRole("radio", { name: apt.miss.options[2]! })).toHaveAccessibleDescription("Your choice: not right");
  await expect(page.locator(".ln-choice-opt.ln-right")).toHaveCount(0);
  await expect(page.getByText("The explanation opens once you get it right, or after 3 wrong tries (2/3).")).toBeVisible();
  expect(await seriousOrCritical(page)).toEqual([]);

  // Right: marked right, and the explanation opens with its steps and shortcut.
  await page.getByRole("radio", { name: apt.miss.options[0]! }).check();
  await page.getByRole("button", { name: "Check" }).click();
  await expect(page.locator(".la-v-title")).toHaveText(/^Right/);
  const explanation = page.getByRole("region", { name: "Explanation" });
  await expect(explanation.getByRole("heading", { name: "Understand" })).toBeVisible();
  await expect(explanation).toContainText("Shortcut:");
  await expect(page.getByRole("navigation", { name: "Questions" }).getByRole("button", { name: /^Question 1: right/ })).toBeVisible();
  expect(await seriousOrCritical(page)).toEqual([]);
});

test("aptitude on a phone, on paper: the misses, a reading question's passage, nothing spills sideways", async ({ page, request }) => {
  const { site, apt } = await seeded(page, request, "light");
  await page.setViewportSize({ width: 390, height: 844 });

  await page.goto(`/practice/${site}/aptitude/misses?learn_v2=1&learn_full=1`);
  await expect(page.getByRole("heading", { level: 1, name: "Your mistakes" })).toBeVisible();
  await expect(page.getByRole("navigation", { name: "Questions" }).getByRole("button")).toHaveCount(1);
  await expect(page.getByRole("heading", { level: 2, name: apt.miss.title })).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
  expect(await seriousOrCritical(page)).toEqual([]);

  await page.goto(`/practice/${site}/aptitude/${apt.reading.topic}?learn_v2=1&learn_full=1`);
  await expect(page.getByRole("heading", { level: 2, name: apt.reading.title })).toBeVisible();
  await expect(page.getByRole("region", { name: apt.reading.passage, exact: true })).toContainText("Bhopal");
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
  expect(await seriousOrCritical(page)).toEqual([]);
});
