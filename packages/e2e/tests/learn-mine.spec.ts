import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";
import { seedLearnDay, type LearnDay, type LearnMine } from "./learn-day.js";

/**
 * Learn's revision, My lists and Notes on the real API (tracker row 140,
 * K2-3), flag `learn_v2` on: a seeded learner with two cards due today, a
 * bookmark and a list of their own, and three notes. Each screen does what
 * the API allows (grade, take out, make a list, write, delete), and axe finds
 * nothing serious or critical at a laptop's width (dark) and a phone's (on paper).
 */

const unique = () => Math.random().toString(36).slice(2, 8);

async function seriousOrCritical(page: Page): Promise<string[]> {
  await page.addStyleTag({ content: "*, *::before, *::after { animation: none !important; transition: none !important; }" });
  const result = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22a", "wcag22aa"]).analyze();
  return result.violations
    .filter((v) => v.impact === "serious" || v.impact === "critical")
    .map((v) => `${v.id} (${v.impact}): ${v.help} — ${v.nodes.map((n) => n.target.join(" ")).join(", ")}`);
}

async function seeded(page: Page, request: Parameters<typeof seedLearnDay>[0], theme: "dark" | "light"): Promise<{ site: string; day: LearnDay; mine: LearnMine }> {
  const site = `learn-${unique()}`;
  const day = await seedLearnDay(request, { org: `e2e-learn-${unique()}`, site, learner: { name: "Asha Verma", email: `asha.${unique()}@learners.e2e.test` }, mine: true });
  await page.addInitScript(([key, token, t]) => {
    localStorage.setItem(key!, token!);
    localStorage.setItem("parikshaa.learn.theme", t!);
  }, [`parikshaa.practice.${site}.session`, day.token, theme]);
  return { site, day, mine: day.mine! };
}

test("revision, lists and notes on a laptop: the learner's own, changed on the API", async ({ page, request }) => {
  const { site, mine } = await seeded(page, request, "dark");
  await page.setViewportSize({ width: 1440, height: 900 });

  // Revision: two cards due today, one at a time; a grade is sent and the next card comes.
  await page.goto(`/practice/${site}/revision?learn_v2=1&learn_full=1`);
  await expect(page.getByRole("heading", { level: 1, name: "Revision" })).toBeVisible();
  await expect(page.getByRole("heading", { level: 2, name: "2 cards before you forget." })).toBeVisible();
  const first = page.getByRole("article", { name: "Card 1 of 2" });
  await expect(first.getByRole("heading", { level: 2 })).toHaveText(mine.cards[0]!.title);
  expect(await seriousOrCritical(page)).toEqual([]);
  await page.getByRole("button", { name: /^Show the answer/ }).click();
  await expect(first.getByText("Halve the range at every")).toBeVisible();
  await expect(first.locator("pre code")).toHaveText("int mid = lo + (hi - lo) / 2;");
  const grades = page.getByRole("group", { name: "How well did you remember?" });
  await expect(grades.getByRole("button")).toHaveText(["Again1 dback tomorrow", "Hard1 dback tomorrow", "Good3 dback in 3 days", "Easy7 dback in 7 days"]);
  expect(await seriousOrCritical(page)).toEqual([]);
  const graded = page.waitForResponse((r) => r.url().endsWith(`/revise/${mine.cards[0]!.slug}`) && r.request().method() === "POST");
  await grades.getByRole("button", { name: /^Good/ }).click();
  expect((await graded).status()).toBe(200);
  await expect(page.getByRole("status")).toHaveText(`${mine.cards[0]!.title}: back in 3 days.`);
  const second = page.getByRole("article", { name: "Card 2 of 2" });
  await expect(second.getByRole("heading", { level: 2 })).toHaveText(mine.cards[1]!.title);
  // The board under it: the card has left today for the week it comes back in.
  await expect(page.getByRole("region", { name: "Today" }).getByRole("link")).toHaveCount(1);
  await expect(page.getByRole("region", { name: "This week" }).getByRole("link")).toContainText([mine.cards[0]!.title]);
  await page.keyboard.press("Space");
  await expect(second.getByText("No note on this problem yet.", { exact: false })).toBeVisible();
  await page.keyboard.press("1");
  await expect(page.getByRole("heading", { level: 3, name: "Today's revision is done." })).toBeVisible();
  await page.reload();
  await expect(page.getByRole("heading", { level: 2, name: "Nothing to revise today" })).toBeVisible();

  // Lists: bookmarks first; the learner's own list; a problem taken out; a new list from saved problems.
  await page.goto(`/practice/${site}/lists?learn_v2=1&learn_full=1`);
  await expect(page.getByRole("heading", { level: 1, name: "My lists" })).toBeVisible();
  await expect(page.getByRole("region", { name: "Bookmarks" }).getByRole("link", { name: mine.bookmarked.title })).toHaveAttribute("href", `/practice/${site}/problems/${mine.bookmarked.slug}`);
  expect(await seriousOrCritical(page)).toEqual([]);
  await page.getByRole("button", { name: new RegExp(`^${mine.list.name}`) }).click();
  const own = page.getByRole("region", { name: mine.list.name });
  const out = mine.list.problems[1]!;
  await own.getByRole("button", { name: `Take ${out.title} out of ${mine.list.name}` }).click();
  await expect(page.getByText(`${out.title} is out of ${mine.list.name}.`)).toBeVisible();
  await expect(own.getByRole("link", { name: out.title })).toHaveCount(0);
  await page.getByRole("button", { name: "New list" }).click();
  const dialog = page.getByRole("dialog", { name: "New list" });
  await dialog.getByLabel("Name").fill("Sunday revision");
  await dialog.getByRole("checkbox", { name: mine.bookmarked.title }).check();
  expect(await seriousOrCritical(page)).toEqual([]);
  await dialog.getByRole("button", { name: "Make the list" }).click();
  await expect(page.getByText("List made: Sunday revision.")).toBeVisible();
  await expect(page.getByRole("region", { name: "Sunday revision" }).getByRole("link", { name: mine.bookmarked.title })).toBeVisible();

  // Notes: the newest opens, drawn from Markdown; written and saved; a topic note made and deleted.
  await page.goto(`/practice/${site}/notes?learn_v2=1&learn_full=1`);
  const note = page.getByRole("article", { name: mine.note.title });
  await expect(note.locator("pre code")).toHaveText("int mid = lo + (hi - lo) / 2;");
  await expect(note.getByRole("link", { name: "Open the problem" })).toHaveAttribute("href", `/practice/${site}/problems/${mine.note.slug}`);
  expect(await seriousOrCritical(page)).toEqual([]);
  await note.getByRole("button", { name: "Edit" }).click();
  await note.getByLabel("Your note").fill("Halve the range: lo + (hi - lo) / 2.");
  await note.getByRole("button", { name: "Save" }).click();
  await expect(page.getByText("Note saved.")).toBeVisible();
  await expect(note).toContainText("Halve the range: lo + (hi - lo) / 2.");
  await page.getByLabel("New note on a topic").fill("DBMS normal forms");
  await page.getByRole("button", { name: "Write" }).click();
  const topic = page.getByRole("article", { name: "DBMS normal forms" });
  await topic.getByLabel("Your note").fill("1NF: atomic values.");
  await topic.getByRole("button", { name: "Save" }).click();
  await expect(page.getByRole("button", { name: /^DBMS normal forms/ })).toBeVisible();
  await page.getByRole("button", { name: /^DBMS normal forms/ }).click();
  await page.getByRole("article", { name: "DBMS normal forms" }).getByRole("button", { name: "Delete note" }).click();
  await page.getByRole("dialog", { name: "Delete note" }).getByRole("button", { name: "Delete note" }).click();
  await expect(page.getByText("Note deleted.")).toBeVisible();
  await expect(page.getByRole("button", { name: /^DBMS normal forms/ })).toHaveCount(0);
});

test("on a phone, on paper: Today's cards to see again lead to revision, and the three screens pass axe", async ({ page, request }) => {
  const { site, mine } = await seeded(page, request, "light");
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(`/practice/${site}?learn_v2=1&learn_full=1`);
  await expect.poll(() => page.evaluate(() => document.documentElement.dataset["theme"])).toBe("light");
  const again = page.getByRole("region", { name: "See again before you forget" });
  await expect(again.getByRole("listitem")).toHaveCount(2);
  await again.getByRole("link", { name: "Revision" }).click();
  await expect(page).toHaveURL(new RegExp(`/practice/${site}/revision$`));
  await expect(page.getByRole("article", { name: "Card 1 of 2" })).toBeVisible();
  expect(await seriousOrCritical(page)).toEqual([]);
  await page.getByRole("button", { name: /^Show the answer/ }).click();
  await expect(page.getByRole("group", { name: "How well did you remember?" })).toBeVisible();
  expect(await seriousOrCritical(page)).toEqual([]);

  await page.goto(`/practice/${site}/lists?learn_v2=1&learn_full=1`);
  await expect(page.getByRole("region", { name: "Bookmarks" })).toBeVisible();
  expect(await seriousOrCritical(page)).toEqual([]);

  await page.goto(`/practice/${site}/notes?learn_v2=1&learn_full=1`);
  await expect(page.getByRole("article", { name: mine.note.title })).toBeVisible();
  expect(await seriousOrCritical(page)).toEqual([]);
});
