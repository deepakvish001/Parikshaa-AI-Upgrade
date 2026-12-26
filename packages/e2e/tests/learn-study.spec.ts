import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";
import { seedLearnDay, type LearnDay } from "./learn-day.js";

/**
 * Learn's DSA sheet and lesson reader on the real API (tracker rows 140 +
 * 142v, K2-4 + STAGING-FINISH 2E; TP1 L2b), flag `learn_v2` on: a seeded learner's plan
 * track, module by module with their standing in tables, by level, and Focus mode
 * opening the next item; a lesson read as Markdown on
 * the mock's paper (`##` as h2, the reading-progress bar), in three panes at
 * a laptop's width (TP1 L3: the track's contents, the lesson, "On this page"
 * with how much is read; on a phone the contents in a drawer and "On this
 * page" a bar), bookmarked on the device, marked done, its quick check answered one
 * question at a time and a note written; axe finding nothing serious or
 * critical at a laptop's width (dark), a phone's (on paper) and 320 px, with no
 * sideways scroll.
 */

const unique = () => Math.random().toString(36).slice(2, 8);

async function seriousOrCritical(page: Page): Promise<string[]> {
  await page.addStyleTag({ content: "*, *::before, *::after { animation: none !important; transition: none !important; }" });
  const result = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22a", "wcag22aa"]).analyze();
  return result.violations
    .filter((v) => v.impact === "serious" || v.impact === "critical")
    .map((v) => `${v.id} (${v.impact}): ${v.help} — ${v.nodes.map((n) => n.target.join(" ")).join(", ")}`);
}

async function seeded(page: Page, request: Parameters<typeof seedLearnDay>[0], theme: "dark" | "light"): Promise<{ site: string; day: LearnDay }> {
  const site = `learn-${unique()}`;
  const day = await seedLearnDay(request, { org: `e2e-learn-${unique()}`, site, learner: { name: "Asha Verma", email: `asha.${unique()}@learners.e2e.test` }, mine: true });
  await page.addInitScript(([key, token, t]) => {
    localStorage.setItem(key!, token!);
    localStorage.setItem("parikshaa.learn.theme", t!);
  }, [`parikshaa.practice.${site}.session`, day.token, theme]);
  return { site, day };
}

test("the sheet and a lesson on a laptop: standing from the API, done, quiz and note sent", async ({ page, request }) => {
  const { site, day } = await seeded(page, request, "dark");
  await page.setViewportSize({ width: 1440, height: 900 });
  const [sorting, searching] = day.lessons;

  // The sheet: the plan's track, its first unfinished module open, the learner's standing in words.
  await page.goto(`/practice/${site}/sheet?learn_v2=1&learn_full=1`);
  await expect(page.getByRole("heading", { level: 1, name: day.track.title })).toBeVisible();
  // Done of total counts lessons and code problems; this track's problems are MCQs (quizzes), so its two lessons (owner, 17 Dec 2026).
  await expect(page.getByRole("progressbar", { name: "Sheet progress" })).toHaveAttribute("aria-valuetext", "1 of 2 done");
  await expect(page.getByRole("button", { name: /·\s*Sorting/ })).toHaveAttribute("aria-expanded", "true");
  // Each item a row of its module's table (TP1 L2b): the problem tried, the lesson done (ticked, as a lesson can be here).
  const tried = page.getByRole("row").filter({ has: page.getByRole("link", { name: day.now.title, exact: true }) }).filter({ hasText: "Quiz" });
  await expect(tried).toContainText("Tried, not solved yet");
  await expect(tried.getByRole("link", { name: `Editorial of ${day.now.title}` })).toBeVisible();
  const doneLesson = page.getByRole("row").filter({ has: page.getByRole("link", { name: sorting!.title, exact: true }) }).filter({ hasText: "Lesson" });
  await expect(doneLesson.getByRole("checkbox", { name: `Mark ${sorting!.title} done` })).toBeChecked();
  // Progress by level counts code problems: none here (MCQs only), so no donut and no empty card.
  await expect(page.getByRole("group", { name: "Problems by level" })).toHaveCount(0);
  const next = page.getByRole("region", { name: "Up next" });
  await expect(next).toContainText(day.now.title);
  expect(await seriousOrCritical(page)).toEqual([]);
  await page.getByRole("searchbox", { name: "Search this sheet" }).fill("search");
  await expect(page.getByRole("link", { name: searching!.title })).toBeVisible();
  await expect(page.getByRole("link", { name: "Shortest paths" })).toHaveCount(0);

  // The lesson, from the sheet: Markdown as elements, its place in the track.
  await page.getByRole("link", { name: searching!.title }).click();
  await expect(page).toHaveURL(new RegExp(`/practice/${site}/lessons/${searching!.slug}\\?track=${day.track.slug}$`));
  await expect(page.getByRole("heading", { level: 1, name: searching!.title })).toBeVisible();
  await expect(page.getByRole("heading", { level: 2, name: "The loop" })).toBeVisible();
  await expect(page.locator(".ll-paper")).toBeVisible();
  await expect(page.locator(".ll-prog")).toBeAttached();
  // Two columns beside the side bar, the contents behind their button; with the side bar narrow, three panes (TP1 L3):
  // the track's contents, the lesson, "On this page".
  await expect(page.getByRole("button", { name: "Contents" })).toBeVisible();
  await page.getByRole("button", { name: "Narrow side bar" }).click();
  const paper = await page.locator(".ll-paper").boundingBox();
  const contents = page.getByRole("navigation", { name: "Contents" });
  await expect(contents.getByRole("link", { name: new RegExp(searching!.title) })).toHaveAttribute("aria-current", "page");
  expect((await contents.boundingBox())!.x + (await contents.boundingBox())!.width).toBeLessThan(paper!.x);
  await expect(page.getByRole("button", { name: "Contents" })).toBeHidden();
  const onPage = page.locator(".ll-toc-wide");
  await expect(onPage).toBeVisible();
  await expect(page.locator(".ll-toc-bar")).toBeHidden();
  expect((await onPage.boundingBox())!.x).toBeGreaterThan(paper!.x + paper!.width);
  await expect(onPage).toContainText(/\d+% read/);
  await onPage.getByRole("link", { name: /The loop/ }).click();
  await expect(page.getByRole("heading", { level: 2, name: "The loop" })).toBeFocused();
  // Like and dislike in the foot.
  await expect(page.getByRole("group", { name: "Was this useful?" }).getByRole("button", { name: /^Like/ })).toHaveAttribute("aria-pressed", "false");
  await expect(page.locator(".ll-body pre code")).toContainText("int mid = lo + (hi - lo) / 2;");
  await expect(page.getByText("Module 2 · item 1 of 2")).toBeVisible();
  await expect(page.getByRole("link", { name: /Next: Binary search/ })).toHaveAttribute("href", /\/problems\//);
  expect(await seriousOrCritical(page)).toEqual([]);

  // A bookmark, on this device: kept across a reload.
  const bookmark = page.getByRole("button", { name: "Bookmark this lesson" });
  await bookmark.click();
  await expect(bookmark).toHaveAttribute("aria-pressed", "true");
  await page.reload();
  await expect(page.getByRole("button", { name: "Bookmark this lesson" })).toHaveAttribute("aria-pressed", "true");

  // Done, with the lesson's coins.
  const done = page.waitForResponse((r) => r.url().endsWith(`/lessons/${searching!.slug}/done`) && r.request().method() === "POST");
  await page.getByRole("button", { name: "Mark as done" }).click();
  expect((await done).status()).toBe(200);
  await expect(page.getByText(/^Lesson done\./)).toBeVisible();

  // The quick check, one question at a time: both right this time.
  const quiz = page.getByRole("region", { name: "Quick check" });
  await expect(quiz.getByText("1 / 2")).toBeVisible();
  await quiz.getByRole("radio", { name: "Merge sort" }).check();
  await quiz.getByRole("button", { name: "Check", exact: true }).click();
  await expect(quiz.getByText("Right.")).toBeVisible();
  await quiz.getByRole("button", { name: "Next question" }).click();
  await expect(quiz.getByText("2 / 2")).toBeVisible();
  await quiz.getByRole("radio", { name: "11" }).check();
  await quiz.getByRole("button", { name: "Check", exact: true }).click();
  await expect(quiz.getByText("Right.")).toBeVisible();
  // The route names the right option by its words ("11"), not its place: the checked 11 is marked right, nothing wrong.
  const eleven = quiz.locator("label.ll-option").filter({ has: page.getByRole("radio", { name: "11", exact: true }) });
  await expect(eleven).toHaveClass(/\bll-right\b/);
  await expect(eleven).not.toHaveClass(/\bll-wrong\b/);
  await expect(quiz.locator("label.ll-option.ll-wrong")).toHaveCount(0);
  await quiz.getByRole("button", { name: "See my score" }).click();
  await expect(quiz.getByRole("status")).toContainText("2 of 2 right");
  expect(await seriousOrCritical(page)).toEqual([]);

  // A note on the lesson, saved and shown as Markdown.
  const note = page.getByRole("region", { name: "My note" });
  await note.getByRole("button", { name: "Write a note" }).click();
  await note.getByRole("textbox").fill("Halve, and keep **lo** and **hi** honest.");
  const saved = page.waitForResponse((r) => r.url().endsWith(`/notes/lesson/${searching!.slug}`) && r.request().method() === "PUT");
  await note.getByRole("button", { name: "Save" }).click();
  expect((await saved).status()).toBe(200);
  await expect(note.locator("strong", { hasText: "lo" })).toBeVisible();

  // Back on the sheet, the lesson is done.
  await page.getByRole("link", { name: day.track.title }).first().click();
  await expect(page.getByRole("progressbar", { name: "Sheet progress" })).toHaveAttribute("aria-valuetext", "2 of 2 done");

  // Focus mode (TP1 L2b, #32): the next item opens, in the sheet's order; the filters stay in the address.
  await page.getByRole("radio", { name: /^To do/ }).click();
  await expect(page).toHaveURL(/[?&]show=todo/);
  await page.getByRole("button", { name: "Start focus mode" }).click();
  await expect(page).toHaveURL(new RegExp(`/practice/${site}/problems/${day.now.slug}`));
});

test("on a phone, a button in a lesson that takes the keyboard stands clear of the bars over the text", async ({ page, request }) => {
  const { site, day } = await seeded(page, request, "dark");
  const part = (n: number) => `## Part ${n}\n\nRead this line first.\n\n\`\`\`cpp\nint a = ${n};\n\`\`\`\n`;
  const made = await request.post("/api/practice-admin/lessons", { headers: day.staff, data: { title: "Many short programs", body: Array.from({ length: 16 }, (_, n) => part(n + 1)).join("\n"), estMinutes: 5, published: true } });
  expect(made.ok(), await made.text()).toBe(true);
  const { slug } = (await made.json()) as { slug: string };
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(`/practice/${site}/lessons/${slug}?learn_v2=1&learn_full=1`);
  const copy = page.getByRole("button", { name: "Copy code" });
  await expect(copy).toHaveCount(16);
  await expect(page.locator(".ll-toc-bar")).toBeVisible();
  const clear = (n: number) =>
    copy.nth(n).evaluate((el) => {
      const { top, bottom } = el.getBoundingClientRect();
      return top >= document.querySelector(".ll-toc-bar")!.getBoundingClientRect().bottom && bottom <= document.querySelector(".ln-tabs")!.getBoundingClientRect().top;
    });
  // Half under "On this page", then half under the phone's bar: focused, each comes out whole.
  for (const [n, bar, edge] of [[8, ".ll-toc-bar", "bottom"], [5, ".ln-tabs", "top"]] as const) {
    // Until it is really so: the code's buttons are drawn anew while the page settles, and the first bar sticks to the
    // top only once the page has scrolled, so its edge is known only then.
    await expect(async () => {
      const covered = await copy.nth(n).evaluate((el, [selector, side]) => {
        const past = () => {
          const box = el.getBoundingClientRect();
          return box.top + box.height / 2 - document.querySelector(selector)!.getBoundingClientRect()[side];
        };
        window.scrollBy(0, past());
        window.scrollBy(0, past());
        return el.getBoundingClientRect().height > 0 && Math.abs(past()) < 2;
      }, [bar, edge] as const);
      expect(covered, `half under ${bar}`).toBe(true);
    }).toPass({ timeout: 10_000 });
    expect(await clear(n), bar).toBe(false);
    await copy.nth(n).focus();
    await expect.poll(() => clear(n), bar).toBe(true);
  }
});

test("on a phone, on paper: the sheet and a lesson fit and pass axe; signed out the lesson still reads", async ({ page, request }) => {
  const { site, day } = await seeded(page, request, "light");
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(`/practice/${site}/sheet?learn_v2=1&learn_full=1`);
  await expect(page.getByRole("heading", { level: 1, name: day.track.title })).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
  expect(await seriousOrCritical(page)).toEqual([]);
  await page.goto(`/practice/${site}/lessons/${day.lessons[1]!.slug}?learn_v2=1&learn_full=1`);
  await expect(page.getByRole("region", { name: "Quick check" })).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
  // On a phone the rail comes under the paper, "On this page" is the bar over it, the contents a drawer (TP1 L3).
  const paper = await page.locator(".ll-paper").boundingBox();
  const rail = await page.locator(".ll-rail").boundingBox();
  expect(rail!.y).toBeGreaterThan(paper!.y + paper!.height - 1);
  await expect(page.locator(".ll-toc-bar")).toBeVisible();
  await expect(page.locator(".ll-toc-wide")).toBeHidden();
  await expect(page.locator(".ll-tree-pane")).toBeHidden();
  await page.getByRole("button", { name: "Contents" }).click();
  const drawer = page.getByRole("dialog", { name: "Contents" });
  await expect(drawer.getByRole("link", { name: new RegExp(day.lessons[1]!.title) })).toHaveAttribute("aria-current", "page");
  expect(await seriousOrCritical(page)).toEqual([]);
  await page.keyboard.press("Escape");
  await expect(drawer).toHaveCount(0);
  expect(await seriousOrCritical(page)).toEqual([]);

  // Next carries the other item's title (Before keeps it in its name): a long one wraps inside its button on a 320 px phone
  // (staging T2, 4 Dec 2026: "Next: <title>" pushed lesson pages up to 97 px wider than the screen).
  const long = ", with a title long enough that it cannot sit on one line of a small phone";
  await page.setViewportSize({ width: 320, height: 700 });
  const before = page.locator(".ll-foot a.ln-btn-pri").first();
  await expect(before).toBeVisible();
  // The title is lengthened in place: the track comes through the service worker, which page.route does not see.
  await before.evaluate((link, more) => {
    const label = [...link.childNodes].find((n) => n.nodeType === Node.TEXT_NODE && (n.textContent ?? "").trim() !== "");
    if (label === undefined) throw new Error("the Next button has no text");
    label.textContent = `${label.textContent ?? ""}${more}`;
  }, long);
  await expect(before).toContainText(long.slice(2));
  expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBeLessThanOrEqual(0);
  expect(await seriousOrCritical(page)).toEqual([]);
  await page.setViewportSize({ width: 390, height: 844 });

  await page.evaluate((key) => localStorage.removeItem(key), `parikshaa.practice.${site}.session`);
  await page.addInitScript((key) => localStorage.removeItem(key), `parikshaa.practice.${site}.session`);
  await page.reload();
  await expect(page.getByRole("heading", { level: 1, name: day.lessons[1]!.title })).toBeVisible();
  await expect(page.getByText("Sign in for the quiz, a note and your progress")).toBeVisible();
  await expect(page.getByRole("region", { name: "Quick check" })).toHaveCount(0);
});
