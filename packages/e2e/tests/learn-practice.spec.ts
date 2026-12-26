import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";
import { istDay, seedLearnDay, type LearnDay } from "./learn-day.js";

/**
 * Learn's problems bank (Abhyas) and problem of the day on the real API
 * (tracker row 140, K2-4), flag `learn_v2` on: a seeded learner's three
 * problems with their standing, filtered; today's problem and the month's
 * calendar with yesterday's (solved later) and the day before's (missed);
 * axe finding nothing serious or critical at a laptop's width (dark) and a
 * phone's (on paper).
 */

const unique = () => Math.random().toString(36).slice(2, 8);

async function seriousOrCritical(page: Page): Promise<string[]> {
  await page.addStyleTag({ content: "*, *::before, *::after { animation: none !important; transition: none !important; }" });
  const result = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22a", "wcag22aa"]).analyze();
  return result.violations
    .filter((v) => v.impact === "serious" || v.impact === "critical")
    .map((v) => `${v.id} (${v.impact}): ${v.help} — ${v.nodes.map((n) => n.target.join(" ")).join(", ")}`);
}

async function seeded(page: Page, request: Parameters<typeof seedLearnDay>[0], theme: "dark" | "light", code = false): Promise<{ site: string; day: LearnDay }> {
  const site = `learn-${unique()}`;
  const day = await seedLearnDay(request, { org: `e2e-learn-${unique()}`, site, learner: { name: "Asha Verma", email: `asha.${unique()}@learners.e2e.test` }, code });
  await page.addInitScript(([key, token, t]) => {
    localStorage.setItem(key!, token!);
    localStorage.setItem("parikshaa.learn.theme", t!);
  }, [`parikshaa.practice.${site}.session`, day.token, theme]);
  return { site, day };
}

test("the problems bank and the problem of the day on a laptop: the API's problems and calendar", async ({ page, request }) => {
  const { site, day } = await seeded(page, request, "dark");
  await page.setViewportSize({ width: 1440, height: 900 });

  await page.goto(`/practice/${site}/practice?learn_v2=1&learn_full=1`);
  await expect(page.getByRole("heading", { level: 1, name: "Problems" })).toBeVisible();
  await expect(page.getByRole("status")).toHaveText("3 of 3 problems");
  await expect(page.getByRole("row").filter({ hasText: "Shortest paths" })).toContainText("Solved");
  // MCQs alone, no DSA problem: the learner's progress counts DSA only, so it has no number.
  await expect(page.locator(".lp-solved")).toHaveCount(0);
  await expect(page.getByRole("row").filter({ hasText: day.now.title })).toContainText("Tried");
  await expect(page.getByRole("row").filter({ hasText: "Shortest paths" })).toContainText("Asked at Infosys");
  expect(await seriousOrCritical(page)).toEqual([]);
  await page.getByRole("combobox", { name: "Difficulty" }).selectOption("medium");
  await expect(page.getByRole("status")).toHaveText("1 of 3 problems");
  await expect(page.getByRole("table").getByRole("link", { name: day.potd.title })).toBeVisible();
  await page.getByRole("button", { name: /^Graphs/ }).click();
  await expect(page.getByText("No problem matches these filters.")).toBeVisible();
  await page.getByRole("button", { name: "Clear filters" }).click();
  await page.getByRole("combobox", { name: "Status" }).selectOption("solved");
  await expect(page.getByRole("status")).toHaveText("1 of 3 problems");

  // The problem of the day: today's, the streak, and the month.
  await page.getByRole("link", { name: "Problem of the day" }).first().click();
  await expect(page.getByRole("heading", { level: 2, name: day.potd.title })).toBeVisible();
  await expect(page.getByRole("link", { name: /Solve today's problem/ })).toHaveAttribute("href", new RegExp(`/problems/${day.potd.slug}$`));
  const grid = page.getByRole("table", { name: /^[A-Z][a-z]+ \d{4}$/ });
  await expect(grid.locator('[aria-current="date"]')).toContainText(day.potd.title);
  // Yesterday and the day before, when this month holds them.
  if (istDay(-2).slice(0, 7) === istDay().slice(0, 7)) {
    await expect(grid.getByRole("link", { name: /Shortest paths, solved later/ })).toBeVisible();
    await expect(grid.getByRole("link", { name: new RegExp(`${day.now.title}, missed`) })).toBeVisible();
  }
  await expect(page.getByText("Current streak")).toBeVisible();
  expect(await seriousOrCritical(page)).toEqual([]);
  await page.getByRole("button", { name: "Previous month" }).click();
  await expect(page.getByRole("button", { name: "Next month" })).toBeEnabled();
});

test("on a phone, on paper: the bank and the calendar fit and pass axe", async ({ page, request }) => {
  const { site, day } = await seeded(page, request, "light");
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(`/practice/${site}/practice?learn_v2=1&learn_full=1`);
  await expect(page.getByRole("table").getByRole("link", { name: day.potd.title })).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
  expect(await seriousOrCritical(page)).toEqual([]);
  await page.goto(`/practice/${site}/potd?learn_v2=1&learn_full=1`);
  await expect(page.getByRole("heading", { level: 2, name: day.potd.title })).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
  expect(await seriousOrCritical(page)).toEqual([]);
});

test("practice views, filters in the address, the company panel and the ring (TP1 L5b)", async ({ page, request }) => {
  // Two code problems, one asked at Infosys, besides the three MCQs: the bank and the ring have code alone (owner, 17 Dec).
  const { site, day } = await seeded(page, request, "dark", true);
  const staff = { headers: day.staff };
  const json = async (sent: ReturnType<typeof request.get>) => {
    const answer = await sent;
    expect(answer.ok(), await answer.text()).toBe(true);
    return answer.json();
  };
  const filed = (await json(request.post("/api/bank", { ...staff, data: { question: { kind: "code", stem: "Reachable rooms\n\nPrint how many rooms can be reached.", maxScore: 1, rubric: [], language: "python", languages: ["python"], starter: "", starters: { python: "" }, tests: [{ id: "t1", input: "1\n", expected: "1\n", weight: 1, hidden: false }, { id: "t2", input: "2\n", expected: "2\n", weight: 1, hidden: true }] }, difficulty: "hard", tags: ["graphs"] } }))) as { id: string };
  await json(request.post("/api/practice-admin/problems", { ...staff, data: { bankQuestionId: filed.id } }));
  const listed = (await json(request.get("/api/practice-admin/problems", staff))) as { problems: { id: string; slug: string }[] };
  const infosys = ((await json(request.get("/api/practice-admin/companies", staff))) as { companies: { id: string; name: string }[] }).companies.find((c) => c.name === "Infosys")!;
  await json(request.post(`/api/practice-admin/companies/${infosys.id}/reports`, { ...staff, data: { problemIds: [listed.problems.find((p) => p.slug === day.code!.slug)!.id], reportedOn: istDay() } }));
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto(`/practice/${site}/practice?learn_v2=1&learn_full=1`);
  await expect(page.getByRole("status")).toHaveText("2 of 2 problems");
  await expect(page.getByRole("link", { name: "Shortest paths" })).toHaveCount(0);
  // The learner's progress, DSA only: the code problem, none solved yet (the MCQ solved earlier does not count).
  const progress = page.getByRole("region", { name: "Your progress" });
  await expect(progress.getByRole("progressbar", { name: "Problems solved" })).toBeVisible();
  await expect(progress).toContainText("0 of 2 solved");

  // Views: by company (a section per company), most asked, back to all; each in the address.
  const views = page.getByRole("radiogroup", { name: "View" });
  await views.getByRole("radio", { name: "By company" }).click();
  await expect(page).toHaveURL(/[?&]view=company/);
  await expect(page.locator("details.lp-group").filter({ hasText: "Infosys" })).toContainText("1 problem");
  await views.getByRole("radio", { name: "Most asked" }).click();
  await expect(page.getByRole("columnheader", { name: "Asked" })).toBeVisible();
  expect(await seriousOrCritical(page)).toEqual([]);
  await views.getByRole("radio", { name: "All" }).click();

  // The company panel: Infosys, as a filter.
  const panel = page.getByRole("complementary", { name: /^Top companies/ });
  // The rail's search box keeps its own height in the panel's column (no empty box under it).
  const box = await panel.locator(".lp-panel-search").boundingBox();
  expect(box?.height ?? 0).toBeLessThanOrEqual(48);
  // A hovered chip keeps the quiet hover, readable (never base.css's primary button fill under ink text).
  await panel.getByRole("button", { name: /Infosys/ }).hover();
  expect(await seriousOrCritical(page)).toEqual([]);
  await panel.getByRole("button", { name: /Infosys/ }).click();
  await expect(page).toHaveURL(/[?&]company=infosys/);
  await expect(page.getByRole("status")).toHaveText("1 of 2 problems");
  await panel.getByRole("button", { name: /Infosys/ }).click();

  // A link carrying filters opens the page filtered (the dashboard's topics, search's results).
  await page.goto(`/practice/${site}/practice?topic=graphs&learn_v2=1&learn_full=1`);
  await expect(page.getByRole("button", { name: "graphs", exact: true })).toHaveAttribute("aria-pressed", "true");
  await expect(page.getByRole("status")).toHaveText("1 of 2 problems");

  // The top bar's streak, signed in: it opens the problem of the day.
  await page.getByRole("link", { name: /^Streak: \d+ days?\. Open the problem of the day$/ }).click();
  await expect(page.getByRole("heading", { level: 2, name: day.potd.title })).toBeVisible();
});

test("Ctrl+K finds a problem on the site and opens it (TP1 L5b)", async ({ page, request }) => {
  const { site } = await seeded(page, request, "light");
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto(`/practice/${site}/practice?learn_v2=1&learn_full=1`);
  await expect(page.getByRole("status")).toHaveText("3 of 3 problems");
  await page.keyboard.press("ControlOrMeta+k");
  const search = page.getByRole("dialog", { name: "Search and go" });
  await search.getByRole("combobox").fill("Shortest paths");
  const problems = search.getByRole("group", { name: "Problems" });
  await expect(problems.getByRole("option").first()).toContainText("Shortest paths");
  await expect(problems.getByRole("option").first()).toContainText("Solved");
  expect(await seriousOrCritical(page)).toEqual([]);
  await problems.getByRole("option").first().click();
  await expect(page).toHaveURL(/\/problems\/[a-z0-9-]+/);
});
