import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";
import { PAIR_SOLUTION, seedLearnDay, type LearnDay } from "./learn-day.js";

/**
 * Learn's problem workspace on the real API and the e2e stack's judge
 * (tracker row 140, K2-5), flag `learn_v2` on: Aaj's task opens the
 * workspace; a code problem is run on its examples and submitted wrong (the
 * first failing visible test shown) and then right (accepted, the editorial's
 * short form in its tab, then its own page: lane 2F); the author's first hint
 * opens free (from the "Hints (n)" chip, TP1 L4b); the submissions list both;
 * the code pane's tools (code tabs, re-indent, the Tests tab, the editor's
 * settings, a like); a choice problem is answered in the
 * same panes; a 10,000-word editorial's page on a 320 px phone and at a
 * laptop's width ("On this page" following the reading, nothing spilling
 * sideways); an editorial whose code tabs hold their place while the code's
 * colours are still to come; axe finding nothing serious or critical at a laptop's width
 * (dark) and a phone's (on paper).
 */

const unique = () => Math.random().toString(36).slice(2, 8);

async function seriousOrCritical(page: Page): Promise<string[]> {
  // From the top of the page: a jump to a heading leaves the links above it part way under the sticky top bar, and axe
  // measures only the strip still showing (32px links read as too small a target when the scroll stops there).
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
  await page.addStyleTag({ content: "*, *::before, *::after { animation: none !important; transition: none !important; }" });
  const result = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22a", "wcag22aa"]).analyze();
  return result.violations
    .filter((v) => v.impact === "serious" || v.impact === "critical")
    .map((v) => `${v.id} (${v.impact}): ${v.help} — ${v.nodes.map((n) => n.target.join(" ")).join(", ")}`);
}

async function seeded(page: Page, request: Parameters<typeof seedLearnDay>[0], theme: "dark" | "light"): Promise<{ site: string; day: LearnDay & { code: NonNullable<LearnDay["code"]> } }> {
  const site = `learn-${unique()}`;
  const day = await seedLearnDay(request, { org: `e2e-learn-${unique()}`, site, learner: { name: "Asha Verma", email: `asha.${unique()}@learners.e2e.test` }, code: true });
  await page.addInitScript(([key, token, t]) => {
    localStorage.setItem(key!, token!);
    localStorage.setItem("parikshaa.learn.theme", t!);
  }, [`parikshaa.practice.${site}.session`, day.token, theme]);
  return { site, day: day as LearnDay & { code: NonNullable<LearnDay["code"]> } };
}

/** The editor's own text box: filled in one go (keys typed faster than a frame can be lost in Firefox). */
async function write(page: Page, source: string) {
  await expect(page.locator(".cm-content")).toBeVisible();
  const editor = page.getByRole("textbox", { name: "Your code" });
  await editor.fill(source);
  await expect(editor).toContainText(source.split("\n")[0]!);
}

test("a code problem on a laptop: run, a wrong answer, a hint, the right answer, the editorial and the submissions", async ({ page, request }) => {
  const { site, day } = await seeded(page, request, "dark");
  await page.setViewportSize({ width: 1440, height: 900 });

  // Aaj's task at hand opens the workspace, not "not in Learn yet". Exact: the side bar's own links are there
  // before Aaj's day loads, and a name otherwise matches any link that holds the word.
  await page.goto(`/practice/${site}?learn_v2=1&learn_full=1`);
  await page.getByRole("link", { name: "Continue", exact: true }).click();
  await expect(page.getByRole("heading", { level: 1, name: day.now.title })).toBeVisible();
  await expect(page.getByRole("radio").first()).toBeVisible();

  await page.goto(`/practice/${site}/problems/${day.code.slug}?learn_v2=1&learn_full=1`);
  await expect(page.getByRole("heading", { level: 1, name: day.code.title })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Example 1" })).toBeVisible();
  // The author's hints come with the problem, free (TP1 L4b): the chip says how many.
  await expect(page.getByRole("button", { name: "Hints (1)" })).toBeVisible();
  await write(page, "print(-1)");
  expect(await seriousOrCritical(page)).toEqual([]);

  // Run: the examples only, recorded nowhere.
  await page.getByRole("button", { name: "Run" }).click();
  const result = page.getByRole("tabpanel", { name: "Result" });
  await expect(result.getByText("1 of 2 examples pass")).toBeVisible({ timeout: 30_000 });

  // Submit wrong: the judge's verdict, the first failing test (visible, so its input and the expected output). The
  // judge stops there (practice.ts SUBMIT_STOP): test 2, which -1 would pass, is not run, so none of the 4 pass.
  await page.getByRole("button", { name: "Submit", exact: true }).click();
  await expect(result.getByText("Wrong answer", { exact: true })).toBeVisible({ timeout: 30_000 });
  await expect(result.getByText("0 of 4 tests pass")).toBeVisible();
  const failing = result.getByRole("region", { name: "The first failing test: test 1" });
  await expect(failing.getByLabel("Expected")).toHaveText("2 3");
  await expect(failing.getByLabel("Yours")).toHaveText("-1");
  // And it says so (the verdict's `stopped`), so "0 of 4" does not read as four failures.
  await expect(failing.getByText("The judge stops at the first failing test: the tests after it were not run.")).toBeVisible();
  expect(await seriousOrCritical(page)).toEqual([]);

  // The editorial is still shut; the author's first hint opens free from its chip.
  await page.getByRole("tab", { name: "Editorial" }).click();
  await expect(page.getByText("The editorial opens once you solve this problem, or after 3 wrong submissions.")).toBeVisible();
  await page.getByRole("tab", { name: "Problem", exact: true }).click();
  await page.getByRole("button", { name: "Hints (1)" }).click();
  await expect(page.getByText("The array is sorted. What does a sum that is too small tell you?")).toBeVisible();
  // Only the statement's pane scrolls to the hints: the page itself is exactly one screen tall and stays put
  // (nothing absolute, such as a screen-reader-only span, escapes the pane to stretch it).
  expect(await page.evaluate(() => ({ tall: document.scrollingElement!.scrollHeight - window.innerHeight, y: window.scrollY }))).toEqual({ tall: 0, y: 0 });
  // Other learners' solutions are off until the site turns them on (Learn settings): no tab.
  await expect(page.getByRole("tab", { name: "Solutions" })).toHaveCount(0);

  // "Why does it fail? Ask" opens Sahayak's pane (with "Soon" on it while AI comes with the paid plan: learn-ai-soon.spec.ts).
  await result.getByRole("button", { name: /^Why does it fail\? Ask/ }).click();
  await expect(page.getByRole("heading", { name: "Sahayak", exact: true })).toBeVisible();
  await page.getByRole("button", { name: "Close" }).click();

  // Submit right: accepted, and the editorial's short form opens in the tab: its steps and the way to its page.
  await write(page, PAIR_SOLUTION);
  await page.getByRole("button", { name: "Submit", exact: true }).click();
  await expect(result.getByText("Accepted", { exact: true })).toBeVisible({ timeout: 30_000 });
  await expect(result.getByText("4 of 4 tests pass")).toBeVisible();
  await result.getByRole("button", { name: "Read the editorial" }).click();
  const tab = page.getByRole("tabpanel", { name: "Editorial" });
  await expect(tab.getByText("Sort once, then walk in from both ends.")).toBeVisible();
  await expect(tab.getByRole("navigation", { name: "Its steps" }).getByRole("link")).toHaveText(["1 Brute force", "2 Optimal"]);
  await expect(tab.getByRole("region", { name: "The solution's code" })).toContainText("while l < r:");
  expect(await seriousOrCritical(page)).toEqual([]);

  // The editorial's own page (lane 2F): numbered steps, the approaches' links, "On this page", and back to the problem.
  await tab.getByRole("link", { name: /Read the editorial/ }).click();
  await expect(page).toHaveURL(new RegExp(`/practice/${site}/problems/${day.code.slug}/editorial`));
  await expect(page.getByRole("heading", { level: 1, name: day.code.title })).toBeVisible();
  const article = page.getByRole("article");
  await expect(article.getByRole("heading", { level: 2 })).toHaveText(["1 Brute force", "2 Optimal"]);
  await expect(page.getByRole("navigation", { name: "On this page" }).filter({ visible: true }).getByRole("link")).toHaveText(["1 Brute force", "2 Optimal"]);
  await article.getByRole("navigation", { name: "Approaches" }).getByRole("link", { name: "Optimal" }).click();
  await expect(page.getByRole("heading", { level: 2, name: "2 Optimal" })).toBeFocused();
  await expect(article.locator("pre").first()).toContainText("while l < r:");
  expect(await seriousOrCritical(page)).toEqual([]);
  await page.getByRole("link", { name: "Back to the problem" }).click();
  await expect(page.getByRole("tab", { name: "Editorial" })).toBeVisible();

  // Both submissions, newest first; the draft survives a reload.
  await page.getByRole("tab", { name: /Submissions/ }).click();
  const list = page.getByRole("tabpanel", { name: /Submissions/ });
  await expect(list.getByRole("button")).toHaveCount(2);
  await expect(list.getByRole("button").first()).toContainText("Accepted");
  await expect(list.getByRole("button").nth(1)).toContainText("Wrong answer");
  expect(await seriousOrCritical(page)).toEqual([]);
  await page.reload();
  await expect(page.locator(".cm-content")).toContainText("while l < r:");
});

/** A 10,000-word editorial in the launch shape (EDITORIAL-STYLE §1): five steps of six parts, code tabs in two of them. */
const LONG_EDITORIAL = ["Problem", "Understand The Problem", "Coming Up With The Solution", "Writing The Solution", "Testing / Reflection"]
  .map((title, s) =>
    [
      `## ${title}`,
      Array.from({ length: 320 }, (_, i) => `lead${i % 53}`).join(" "),
      ...Array.from({ length: 6 }, (_, p) =>
        [
          `### Part ${s + 1}.${p + 1}`,
          Array.from({ length: 300 }, (_, i) => `word${(i * (p + 3)) % 89}`).join(" "),
          p === 3 && s >= 2 ? "```cpp\nlong long sum = (long long)a[L] + a[R];\n```\n\n```java\nlong sum = (long) a[L] + a[R];\n```" : "",
        ].join("\n\n"),
      ),
    ].join("\n\n"),
  )
  .join("\n\n");

// The problem is answered by page.route (its editorial swapped for a long one). The site's service worker (web/public/sw.js,
// in a production build) takes the page from the first load on, and routing does not see what it fetches: blocked, as
// Playwright advises (learn-ai-soon.spec.ts).
test.describe("a long editorial", () => {
  test.use({ serviceWorkers: "block" });

  test("a 10,000-word editorial's page: 'On this page' follows the reading on a laptop, and on a 320 px phone its bar opens the steps", async ({ page, request }) => {
    const { site, day } = await seeded(page, request, "dark");
    // The seeded problem, its editorial opened and swapped for a long one: the page as a solver sees it.
    await page.route(new RegExp(`/api/practice/${site}/problems/${day.code.slug}(\\?.*)?$`), async (route) => {
      const response = await route.fetch();
      const body = (await response.json()) as Record<string, unknown>;
      await route.fulfill({ response, json: { ...body, editorial: LONG_EDITORIAL, editorialLocked: false } });
    });
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto(`/practice/${site}/problems/${day.code.slug}/editorial?learn_v2=1&learn_full=1`);
    const article = page.getByRole("article");
    await expect(article.getByRole("heading", { level: 2 })).toHaveCount(5);
    await expect(article.getByRole("heading", { level: 3 })).toHaveCount(30);
    const rail = page.locator(".le-toc-wide");
    await expect(rail).toBeVisible();
    await expect(page.locator(".le-toc-bar")).toBeHidden();
    // Read on to step 4: the rail stays in view and marks it, with its parts listed.
    await page.evaluate(() => document.getElementById("e-4")?.scrollIntoView({ block: "start" }));
    await expect(rail.locator('[aria-current="location"]')).toContainText("Writing The Solution");
    await expect(rail.getByRole("link", { name: "Part 4.1" })).toBeVisible();
    await expect(rail).toBeInViewport();
    await rail.getByRole("link", { name: /Testing \/ Reflection/ }).click();
    await expect(page.getByRole("heading", { level: 2, name: "5 Testing / Reflection" })).toBeFocused();
    await expect(page.getByRole("heading", { level: 2, name: "5 Testing / Reflection" })).toBeInViewport();
    expect(await seriousOrCritical(page)).toEqual([]);

    // A 320 px phone: the bar under the top bar names the step and opens the list; nothing spills sideways.
    await page.setViewportSize({ width: 320, height: 640 });
    await page.goto(`/practice/${site}/problems/${day.code.slug}/editorial?learn_v2=1&learn_full=1`);
    await expect(article.getByRole("heading", { level: 2 })).toHaveCount(5);
    const bar = page.locator(".le-toc-bar");
    await expect(rail).toBeHidden();
    const open = bar.getByRole("button", { name: /On this page/ });
    await expect(open).toContainText("1. Problem");
    await open.click();
    await bar.getByRole("link", { name: /Coming Up With The Solution/ }).click();
    await expect(open).toHaveAttribute("aria-expanded", "false");
    const step = page.getByRole("heading", { level: 2, name: "3 Coming Up With The Solution" });
    await expect(step).toBeFocused();
    await expect(step).toBeInViewport();
    await expect(bar).toBeInViewport();
    await expect(open).toContainText("3. Coming Up With The Solution");
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
    expect(await seriousOrCritical(page)).toEqual([]);
  });
});

/** One answer in three languages, a set of tabs, then a block alone and words below them. */
const TABBED_EDITORIAL = [
  "## The code",
  "```cpp\nint main() {\n  int a = 1;\n  int b = 2;\n  return a + b;\n}\n```\n\n```java\nint a = 1;\nint b = 2;\nreturn a + b;\n```\n\n```python\nreturn 1 + 2\n```",
  "The same in one line:",
  "```python\nprint(1 + 2)\n```",
  "## After it",
  "What stands below the code.",
].join("\n\n");

test.describe("an editorial whose code's colours come late", () => {
  // The site's worker would ask for the held file itself, past `page.route`.
  test.use({ serviceWorkers: "block" });
  for (const [name, width, height, theme] of [["a laptop, light", 1440, 900, "light"], ["a laptop, dark", 1440, 900, "dark"], ["a phone", 360, 740, "light"]] as const) {
    test(`has its code tabs from the first, and nothing moves when the colours come: ${name}`, async ({ page, request }) => {
      const { site, day } = await seeded(page, request, theme);
      await page.route(new RegExp(`/api/practice/${site}/problems/${day.code.slug}(\\?.*)?$`), async (route) => {
        const response = await route.fetch();
        const body = (await response.json()) as Record<string, unknown>;
        await route.fulfill({ response, json: { ...body, editorial: TABBED_EDITORIAL, editorialLocked: false } });
      });
      const held: (() => void)[] = [];
      let free = false;
      await page.route(/\/assets\/code-view-[^/]*\.js/, async (route) => {
        if (!free) await new Promise<void>((resolve) => held.push(resolve));
        await route.continue();
      });
      await page.setViewportSize({ width, height });
      await page.goto(`/practice/${site}/problems/${day.code.slug}/editorial?learn_v2=1&learn_full=1`, { waitUntil: "domcontentloaded" }); // Its load may wait for the file that is held.
      const article = page.getByRole("article");
      await expect(article.getByRole("tab")).toHaveText(["C++", "Java", "Python"]);
      await expect.poll(() => held.length).toBeGreaterThan(0);
      await expect(article.locator(".md-kw")).toHaveCount(0);
      // A tab can be chosen already, and stays chosen.
      await article.getByRole("tab", { name: "Java" }).click();
      await expect(article.getByRole("tabpanel")).toContainText("return a + b;");
      await page.evaluate(() => document.fonts.ready);
      const places = () => article.evaluate((el) => [...el.querySelectorAll("h2, p, .md-tabs, .md-tab, .md-copy, pre")].map((x) => { const { top, left, width: w, height: h } = x.getBoundingClientRect(); return [x.className || x.tagName, ...[top + scrollY, left, w, h].map(Math.round)]; }));
      const before = await places();
      expect(before.length).toBeGreaterThanOrEqual(12);
      free = true;
      for (const go of held) go();
      await expect(article.getByRole("tabpanel").locator(".md-kw").first()).toBeVisible();
      expect(await places()).toEqual(before);
      await expect(article.getByRole("tab", { name: "Java" })).toHaveAttribute("aria-selected", "true");
    });
  }
});

test("on a phone, on paper: the panes are tabs, a choice problem is answered, and nothing spills sideways", async ({ page, request }) => {
  const { site, day } = await seeded(page, request, "light");
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(`/practice/${site}/problems/${day.code.slug}?learn_v2=1&learn_full=1`);
  await expect(page.getByRole("heading", { level: 1, name: day.code.title })).toBeVisible();
  const tabs = page.getByRole("tablist", { name: "Workspace panes" });
  await expect(tabs.getByRole("tab", { name: "Code" })).toHaveAttribute("aria-selected", "true");
  await expect(page.getByRole("button", { name: "Run" })).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
  expect(await seriousOrCritical(page)).toEqual([]);
  await tabs.getByRole("tab", { name: "Problem" }).click();
  await expect(page.getByRole("heading", { level: 2, name: day.code.title })).toBeVisible();
  expect(await seriousOrCritical(page)).toEqual([]);

  // A choice problem (the plan's task at hand): the same panes, an answer in place of the editor.
  await page.goto(`/practice/${site}/problems/${day.potd.slug}?learn_v2=1&learn_full=1`);
  await expect(page.getByRole("heading", { level: 1, name: day.potd.title })).toBeVisible();
  await tabs.getByRole("tab", { name: "Answer" }).click();
  await page.getByRole("radio", { name: "11" }).check();
  await page.getByRole("button", { name: "Submit", exact: true }).click();
  await expect(page.getByRole("status").filter({ hasText: /^Correct/ })).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
  expect(await seriousOrCritical(page)).toEqual([]);
});

test("the code pane's tools on a laptop: code tabs, re-indent, the Tests tab, settings, and a like (TP1 L4b)", async ({ page, request }) => {
  const { site, day } = await seeded(page, request, "dark");
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto(`/practice/${site}/problems/${day.code.slug}?learn_v2=1&learn_full=1`);
  await expect(page.getByRole("heading", { level: 1, name: day.code.title })).toBeVisible();
  await write(page, "print(-1)");

  // A second code tab is its own draft (from the starter); Run takes the tab in front; the first keeps its code.
  const strip = page.getByRole("tablist", { name: "Code tabs" });
  await page.getByRole("button", { name: "Add a code tab" }).click();
  await expect(strip.getByRole("tab", { name: "Code 2" })).toHaveAttribute("aria-selected", "true");
  await write(page, PAIR_SOLUTION);
  await page.getByRole("button", { name: "Run" }).click();
  await expect(page.getByRole("tabpanel", { name: "Result" }).getByText("2 of 2 examples pass")).toBeVisible({ timeout: 30_000 });
  await strip.getByRole("tab", { name: "Code 1" }).click();
  await expect(page.locator(".cm-content")).toContainText("print(-1)");

  // The Tests tab: each example's pass or fail from the last Run.
  await page.getByRole("tab", { name: "Tests" }).click();
  const tests = page.getByRole("tabpanel", { name: "Tests" });
  await expect(tests.getByText("Pass", { exact: true })).toHaveCount(2);
  await expect(tests.getByText("Submit to see how many hidden tests pass. Their inputs stay hidden.")).toBeVisible();

  // Re-indent; the editor's settings on this device (Escape closes them).
  await strip.getByRole("tab", { name: "Code 2" }).click();
  await page.getByRole("button", { name: "Re-indent" }).click();
  await expect(page.getByRole("status").filter({ hasText: /Indentation fixed|already right/ })).toBeVisible();
  await page.getByRole("button", { name: "Editor settings" }).click();
  await page.getByRole("combobox", { name: "Font size" }).selectOption("18");
  await page.keyboard.press("Escape");
  await expect(page.getByRole("button", { name: "Editor settings" })).toBeFocused();
  expect(await page.evaluate(() => localStorage.getItem("parikshaa.learn.editor"))).toContain("18");

  // A like, and taking it back (counts show only at the site's floor, so none here).
  const like = page.getByRole("button", { name: "Like", exact: true });
  await like.click();
  await expect(like).toHaveAttribute("aria-pressed", "true");
  await like.click();
  await expect(like).toHaveAttribute("aria-pressed", "false");
  expect(await seriousOrCritical(page)).toEqual([]);
});
