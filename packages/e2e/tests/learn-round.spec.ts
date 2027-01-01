import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";
import { PAIR_SOLUTION, seedLearnDay } from "./learn-day.js";

/**
 * A practice contest in Learn on the real API and the e2e stack's judge (tracker row 226): its page while it runs, a
 * problem of it solved in Learn's workspace and counted on the contest's scoreboard. These were the older site's pages.
 */

const unique = () => Math.random().toString(36).slice(2, 8);

async function seriousOrCritical(page: Page): Promise<string[]> {
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
  await page.addStyleTag({ content: "*, *::before, *::after { animation: none !important; transition: none !important; }" });
  const result = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22a", "wcag22aa"]).analyze();
  return result.violations.filter((v) => v.impact === "serious" || v.impact === "critical").map((v) => `${v.id} (${v.impact}): ${v.help}: ${v.nodes.map((n) => n.target.join(" ")).join(", ")}`);
}

test("a practice contest that runs: its page, a problem solved in its workspace, and the scoreboard", async ({ page, request }) => {
  const site = `learn-${unique()}`;
  const day = await seedLearnDay(request, { org: `e2e-learn-${unique()}`, site, learner: { name: "Asha Verma", email: `asha.${unique()}@learners.e2e.test` }, code: true });
  const pair = day.code!;
  const listed = (await (await request.get("/api/practice-admin/problems", { headers: day.staff })).json()) as { problems: { id: string; slug: string }[] };
  const made = await request.post("/api/practice-admin/contests", {
    headers: day.staff,
    data: {
      title: "Sunday Round",
      description: "One problem, an hour.",
      startsAt: new Date(Date.now() - 5 * 60_000).toISOString(),
      endsAt: new Date(Date.now() + 55 * 60_000).toISOString(),
      problemIds: [listed.problems.find((p) => p.slug === pair.slug)!.id],
    },
  });
  expect(made.status(), await made.text()).toBe(201);
  const { slug } = (await made.json()) as { slug: string };

  await page.addInitScript(([key, token]) => localStorage.setItem(key!, token!), [`parikshaa.practice.${site}.session`, day.token]);
  await page.setViewportSize({ width: 1440, height: 900 });
  const at = `/practice/${site}/contests/${slug}`;
  await page.goto(`${at}?learn_v2=1`);
  await expect(page.getByRole("heading", { level: 1, name: "Sunday Round" })).toBeVisible();
  await expect(page.getByRole("navigation", { name: "Learn menu" })).toBeVisible();
  await expect(page.getByRole("timer", { name: "Time left" })).toBeVisible();
  await expect(page.getByText("Nobody has submitted yet.")).toBeVisible();
  expect(await seriousOrCritical(page)).toEqual([]);

  await page.getByRole("link", { name: pair.title }).click();
  await expect(page).toHaveURL(new RegExp(`${at}/${pair.slug}$`));
  const bar = page.getByRole("region", { name: "Your contest" });
  await expect(bar).toContainText("Sunday Round");
  await expect(page.locator(".cm-content")).toBeVisible();
  const editor = page.getByRole("textbox", { name: "Your code" });
  await editor.fill(PAIR_SOLUTION);
  await expect(editor).toContainText("n = int(input())");
  await page.getByRole("button", { name: "Submit", exact: true }).click();
  await expect(page.getByText("Accepted", { exact: false }).first()).toBeVisible({ timeout: 30_000 });
  expect(await seriousOrCritical(page)).toEqual([]);

  // Counted in the contest, not only on the problem's own page.
  await bar.getByRole("link", { name: "All problems" }).click();
  const board = page.getByRole("region", { name: "Scoreboard" }).getByRole("table");
  await expect(board.getByRole("row", { name: /^1 You 1 \d+ First to solve it, at \d+ minutes$/ })).toBeVisible();
  await expect(page.getByText("Solved", { exact: true }).first()).toBeVisible();

  for (const width of [390, 320]) {
    await page.setViewportSize({ width, height: 900 });
    await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth), { message: `${width} px`, timeout: 3000 }).toBeLessThanOrEqual(0);
    expect(await seriousOrCritical(page), `${width} px`).toEqual([]);
  }
});
