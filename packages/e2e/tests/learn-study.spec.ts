import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";
import { seedLearnDay, type LearnDay } from "./learn-day.js";

/**
 * Learn's DSA sheet and lesson reader on the real API (tracker rows 140 + 142v; docs/learn/mock-v7), flag `learn_v2` on:
 * a seeded learner's plan track as folders to read or to practise, its sheet with their standing, filters kept in the
 * address and Focus mode opening the next item; a lesson read as Markdown a part at a time, in the frame of its sheet
 * with the folders in the side bar (on a phone behind their button), bookmarked on the device, marked done, its quick
 * check answered one question at a time and a note written; axe finding nothing serious or critical at a laptop's width
 * (dark), a phone's (on paper) and 320 px, with no sideways scroll.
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

  // The sheet, read to begin with: its modules as cards, and as folders in the side bar.
  await page.goto(`/practice/${site}/sheet?learn_v2=1&learn_full=1`);
  await expect(page.getByRole("heading", { level: 1, name: day.track.title })).toBeVisible();
  // Done of total counts lessons and code problems; this track's problems are MCQs (quizzes), so its two lessons (owner, 17 Dec 2026).
  const main = page.getByRole("main");
  await expect(main.getByText("1 of 2 done", { exact: true })).toBeVisible();
  const folders = page.getByRole("navigation", { name: "Folders" });
  await expect(folders.getByRole("button", { name: /Sorting.*1 of 1 done/ })).toBeVisible();
  expect(await seriousOrCritical(page)).toEqual([]);

  // Practised: the menu back in the side bar, the folders with their rows, the learner's standing in words.
  const ways = page.getByRole("radiogroup", { name: "Read or practise" });
  await ways.getByRole("radio", { name: "Practise" }).click();
  await expect(page.getByRole("navigation", { name: "Learn menu" })).toBeVisible();
  const module = main.getByRole("region", { name: /Sorting/ }).first();
  const opener = module.getByRole("button", { name: /Sorting/ }).first();
  if ((await opener.getAttribute("aria-expanded")) !== "true") await opener.click();
  const row = (title: string) => page.getByRole("row").filter({ has: page.getByRole("link", { name: title, exact: true }) });
  await expect(row(day.now.title).getByRole("img", { name: /tried/i })).toBeVisible();
  await expect(row(sorting!.title).getByRole("checkbox", { name: `Mark ${sorting!.title} done` })).toBeChecked();
  expect(await seriousOrCritical(page)).toEqual([]);
  // A search looks through every folder, and stays in the address.
  await page.getByRole("searchbox").fill("search");
  await expect(row(searching!.title)).toBeVisible();
  await expect(page).toHaveURL(/[?&]q=search/);
  await expect(page.getByRole("link", { name: "Shortest paths", exact: true })).toHaveCount(0);

  // The lesson, from the sheet: Markdown as elements, in the sheet's own frame, its folder open in the side bar.
  await page.getByRole("link", { name: searching!.title, exact: true }).click();
  await expect(page).toHaveURL(new RegExp(`/practice/${site}/lessons/${searching!.slug}\\?track=${day.track.slug}$`));
  const article = page.getByRole("article", { name: searching!.title });
  await expect(article.getByRole("heading", { level: 1, name: searching!.title })).toBeVisible();
  await expect(main.getByText(day.track.title).first()).toBeVisible();
  await expect(folders.getByRole("link", { name: new RegExp(searching!.title) })).toHaveAttribute("aria-current", "page");
  expect((await folders.boundingBox())!.x + (await folders.boundingBox())!.width).toBeLessThanOrEqual((await article.boundingBox())!.x);
  expect(await seriousOrCritical(page)).toEqual([]);

  // A bookmark, on this device: kept across a reload.
  const bookmark = page.getByRole("button", { name: "Bookmark this lesson" });
  await bookmark.click();
  await expect(bookmark).toHaveAttribute("aria-pressed", "true");
  await page.reload();
  await expect(page.getByRole("button", { name: "Bookmark this lesson" })).toHaveAttribute("aria-pressed", "true");

  // One part to it: no menu of parts, and what is done at its end stands at its foot.
  await expect(article.getByRole("combobox", { name: "Part" })).toHaveCount(0);
  await expect(page.getByRole("heading", { level: 2, name: "The loop" })).toBeVisible();
  await expect(page.locator(".ll-body pre code")).toContainText("int mid = lo + (hi - lo) / 2;");
  // Like and dislike under it.
  await expect(page.getByRole("group", { name: "Was this useful?" }).getByRole("button", { name: /^Like/ })).toHaveAttribute("aria-pressed", "false");
  // The last lesson of the sheet: no problem is offered as the next thing to read, and the lesson before it is a press away.
  await expect(page.getByRole("link", { name: /^Next: / })).toHaveCount(0);
  await expect(page.getByRole("link", { name: new RegExp(`: ${sorting!.title}$`) }).first()).toHaveAttribute("href", new RegExp(`/lessons/${sorting!.slug}`));
  expect(await seriousOrCritical(page)).toEqual([]);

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

  // Back on the sheet from the side bar, on this lesson's folder: the lesson is done.
  await folders.getByRole("button", { name: "Back to the menu" }).click();
  await expect(page).toHaveURL(new RegExp(`/practice/${site}/sheet/${day.track.slug}\\?at=`));
  await expect(main.getByText("2 of 2 done", { exact: true })).toBeVisible();
  await expect(row(searching!.title).getByRole("checkbox")).toBeChecked();

  // What is left to do, kept in the address; Focus mode (TP1 L2b, #32) opens the next item in the sheet's order.
  await page.getByRole("combobox", { name: "Status" }).selectOption("todo");
  await expect(page).toHaveURL(/[?&]show=todo/);
  await expect(row(searching!.title)).toHaveCount(0);
  await page.getByRole("button", { name: "More sheet options" }).click();
  await page.getByRole("menuitem", { name: "Start focus mode" }).click();
  await expect(page).toHaveURL(new RegExp(`/practice/${site}/problems/${day.now.slug}`));
});

test("on a phone, a button in a lesson that takes the keyboard stands clear of the bars over the text", async ({ page, request }) => {
  const { site, day } = await seeded(page, request, "dark");
  const part = (n: number) => `### Part ${n}\n\nRead this line first.\n\n\`\`\`cpp\nint a = ${n};\n\`\`\`\n`;
  const made = await request.post("/api/practice-admin/lessons", { headers: day.staff, data: { title: "Many short programs", body: `## To begin\n\nRead on.\n\n## Sixteen programs\n\n${Array.from({ length: 16 }, (_, n) => part(n + 1)).join("\n")}`, estMinutes: 5, published: true } });
  expect(made.ok(), await made.text()).toBe(true);
  const { slug } = (await made.json()) as { slug: string };
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(`/practice/${site}/lessons/${slug}?learn_v2=1&learn_full=1`);
  // Its parts one at a time, the one on show in the address, in the menu and at the foot.
  const article = page.getByRole("article", { name: "Many short programs" });
  await expect(article.getByText("Part 1 of 2")).toBeVisible();
  await article.getByRole("button", { name: "Next part" }).click();
  await expect(page).toHaveURL(/[?&]part=2/);
  await expect(article.getByText("Part 2 of 2")).toBeVisible();
  await expect(article.getByRole("combobox", { name: "Part" })).toHaveValue("1");
  const copy = page.getByRole("button", { name: "Copy code" });
  await expect(copy).toHaveCount(16);
  await expect(page.locator(".ln-top")).toBeVisible();
  const clear = (n: number) =>
    copy.nth(n).evaluate((el) => {
      const { top, bottom } = el.getBoundingClientRect();
      return top >= document.querySelector(".ln-top")!.getBoundingClientRect().bottom && bottom <= document.querySelector(".ln-tabs")!.getBoundingClientRect().top;
    });
  // Half under the top bar, then half under the phone's bar: focused, each comes out whole.
  for (const [n, bar, edge] of [[8, ".ln-top", "bottom"], [5, ".ln-tabs", "top"]] as const) {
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
  const article = page.getByRole("article", { name: day.lessons[1]!.title });
  await expect(article).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
  // On a phone the folders are behind their button, in a sheet of their own.
  await expect(page.getByRole("navigation", { name: "Folders" })).toHaveCount(0);
  await page.getByRole("button", { name: new RegExp(`${day.track.title}.*1 of 2 done`) }).click();
  const drawer = page.getByRole("dialog", { name: day.track.title });
  await expect(drawer.getByRole("link", { name: new RegExp(day.lessons[1]!.title) })).toHaveAttribute("aria-current", "page");
  expect(await seriousOrCritical(page)).toEqual([]);
  await page.keyboard.press("Escape");
  await expect(drawer).toHaveCount(0);
  await expect(page.getByRole("region", { name: "Quick check" })).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
  expect(await seriousOrCritical(page)).toEqual([]);

  // Next carries the other item's title (Before keeps it in its name): a long one wraps inside its button on a 320 px phone
  // (staging T2, 4 Dec 2026: "Next: <title>" pushed lesson pages up to 97 px wider than the screen).
  const long = ", with a title long enough that it cannot sit on one line of a small phone";
  await page.setViewportSize({ width: 320, height: 700 });
  await page.goto(`/practice/${site}/lessons/${day.lessons[0]!.slug}?learn_v2=1&learn_full=1`);
  const before = page.getByRole("link", { name: /^Next: / });
  await expect(before).toBeVisible();
  // The title is lengthened in place: the track comes through the service worker, which page.route does not see.
  await before.evaluate((link, more) => {
    const label = [...link.querySelector("span")!.childNodes].find((n) => n.nodeType === Node.TEXT_NODE && (n.textContent ?? "").trim() !== "");
    if (label === undefined) throw new Error("the Next button has no text");
    label.textContent = `${label.textContent ?? ""}${more}`;
  }, long);
  await expect(before).toContainText(long.slice(2));
  expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBeLessThanOrEqual(0);
  expect(await seriousOrCritical(page)).toEqual([]);
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(`/practice/${site}/lessons/${day.lessons[1]!.slug}?learn_v2=1&learn_full=1`);
  await expect(article).toBeVisible();

  await page.evaluate((key) => localStorage.removeItem(key), `parikshaa.practice.${site}.session`);
  await page.addInitScript((key) => localStorage.removeItem(key), `parikshaa.practice.${site}.session`);
  await page.reload();
  await expect(page.getByRole("heading", { level: 1, name: day.lessons[1]!.title })).toBeVisible();
  await expect(page.getByText("Sign in for the quiz, a note and your progress")).toBeVisible();
  await expect(page.getByRole("region", { name: "Quick check" })).toHaveCount(0);
});
