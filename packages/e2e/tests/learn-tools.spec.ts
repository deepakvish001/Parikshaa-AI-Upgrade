import { readFileSync } from "node:fs";
import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";
import { consoleSignIn } from "./support.js";
import { seedLearnTools, type LearnTools } from "./learn-tools-seed.js";

/**
 * TP7 on the real API (lane G): aptitude by topic, a set against the server's clock, handed in and marked, and taken
 * up again after a reload; a module's quiz after its lesson; the IDE with a run on the judge, saved into a folder and
 * opened again; core CS from the catalog. Each page fits 320, 390 and 1440 px, and axe finds nothing serious.
 */

const unique = () => Math.random().toString(36).slice(2, 8);

async function seriousOrCritical(page: Page, within?: string): Promise<string[]> {
  await page.addStyleTag({ content: "*, *::before, *::after { animation: none !important; transition: none !important; }" });
  const axe = new AxeBuilder({ page });
  const result = await (within === undefined ? axe : axe.include(within)).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22a", "wcag22aa"]).analyze();
  return result.violations.filter((v) => v.impact === "serious" || v.impact === "critical").map((v) => `${v.id}: ${v.nodes.map((n) => `${n.target.join(" ")} ${n.failureSummary ?? ""}`).join(", ")}`);
}

/** Nothing spills sideways on a small phone, a phone and a laptop; axe on each. */
async function fits(page: Page, name: string) {
  for (const [width, height] of [[320, 640], [390, 844], [1440, 900]] as const) {
    await page.setViewportSize({ width, height });
    // Polled: the shell changes to its phone form just after the window does.
    await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth), { message: `${name} at ${width}`, timeout: 3000 }).toBeLessThanOrEqual(0);
    expect(await seriousOrCritical(page), `${name} at ${width}`).toEqual([]);
    if (process.env["LG_SHOTS"] !== undefined) await page.screenshot({ path: `${process.env["LG_SHOTS"]}/${name}-${width}.png`, fullPage: true });
  }
}

async function open(page: Page, tools: LearnTools, path: string, theme: "light" | "dark" = "light") {
  await page.addInitScript(([key, token, t]) => {
    localStorage.setItem(key!, token!);
    localStorage.setItem("parikshaa.learn.theme", t!);
  }, [`parikshaa.practice.${tools.site}.session`, tools.token, theme]);
  await page.goto(`/practice/${tools.site}/${path}?learn_v2=1`);
}

test("aptitude: a topic's theory and cheat sheet, a set taken up again after a reload, handed in and marked", async ({ page, request }) => {
  const tools = await seedLearnTools(request, unique());
  await open(page, tools, "aptitude");
  await expect(page.getByRole("heading", { level: 1, name: "Aptitude, topic by topic" })).toBeVisible();
  await fits(page, "hub");
  // A topic read: its theory and its cheat sheet; its sets and mocks are Practise's.
  await page.getByRole("main").getByRole("button", { name: /^Percentages/ }).click();
  await expect(page.getByRole("heading", { level: 2, name: "Two changes, one after the other" })).toBeVisible();
  await fits(page, "topic");
  const papers = page.getByRole("navigation", { name: "More on Percentages" });
  await expect(papers.getByRole("link")).toHaveText(["Cheat sheet"]);
  await page.getByRole("radiogroup", { name: "Read or practise" }).getByRole("radio", { name: "Practise" }).click();
  await papers.getByRole("link", { name: "Theory" }).click();
  await expect(page).toHaveURL(/\/aptitude\/percentages$/);
  await expect(page.getByRole("heading", { level: 2, name: "Two changes, one after the other" })).toBeVisible();
  await expect(page.locator("math").first()).toBeVisible();
  await fits(page, "theory");
  await page.getByRole("navigation", { name: "Folders" }).getByRole("link", { name: "Cheat sheet" }).click();
  await expect(page.getByRole("columnheader", { name: "Situation" })).toBeVisible();
  await fits(page, "cheat");

  await page.getByRole("navigation", { name: "Folders" }).getByRole("link", { name: /Set 1/ }).click();
  await expect(page.getByText("15 minutes")).toBeVisible();
  await fits(page, "intro");
  await page.getByRole("button", { name: "Start practising" }).click();
  await expect(page.getByRole("timer")).toHaveText(/14:\d\d|15:00/);
  await fits(page, "paper");
  const kept = page.waitForResponse((r) => r.url().endsWith("/answers") && r.request().method() === "PUT");
  await page.getByRole("radio", { name: "4% decrease" }).check();
  expect((await kept).status()).toBe(204);
  await page.reload();
  await page.getByRole("button", { name: "Go on with it" }).click();
  // The next one to answer, with the first one's answer kept.
  await expect(page.getByRole("button", { name: "Question 1: answered" })).toBeVisible();
  await page.getByRole("button", { name: "Question 1: answered" }).click();
  await expect(page.getByRole("radio", { name: "4% decrease" })).toBeChecked();
  // Handed in while the last answer is still on its way: it counts.
  const slow = /\/answers$/;
  await page.route(slow, async (route) => {
    await new Promise((r) => setTimeout(r, 4000));
    await route.continue().catch(() => undefined);
  });
  await page.getByRole("button", { name: "Clear my answer" }).click();
  await page.getByRole("radio", { name: "4% decrease" }).check();
  page.once("dialog", (dialog) => void dialog.accept());
  await page.getByRole("button", { name: "Hand in" }).click();
  await expect(page.getByText("1 of 3", { exact: true }).first()).toBeVisible();
  await page.unrouteAll({ behavior: "ignoreErrors" });
  await page.getByText("Solution", { exact: true }).first().click();
  await expect(page.getByText("Work with multipliers.", { exact: false }).first()).toBeVisible();
  await fits(page, "result");
});

test("a module's quiz after its lesson, core CS from the catalog, and everything refused while it is off", async ({ page, request }) => {
  const tools = await seedLearnTools(request, unique());
  await open(page, tools, `lessons/${tools.lesson}`, "dark");
  const quiz = page.getByRole("region", { name: "Module quiz" });
  await quiz.getByRole("button", { name: "Start the quiz" }).click();
  await quiz.getByRole("radio", { name: "13.5 days" }).check();
  page.once("dialog", (dialog) => void dialog.accept());
  await quiz.getByRole("button", { name: "Hand in" }).click();
  await expect(quiz.getByText("Passed", { exact: true })).toBeVisible();
  await fits(page, "quiz");

  await page.goto(`/practice/${tools.site}/core-cs`);
  await expect(page.getByRole("heading", { level: 1, name: "Core CS, in depth" })).toBeVisible();
  await expect(page.getByRole("region", { name: "Lessons and courses, in order" }).getByRole("heading", { name: /Start with databases/ })).toBeVisible();
  await fits(page, "core-cs");

  await tools.off(["aptitude", "ide"]);
  expect((await request.get(`/api/practice/${tools.site}/aptitude`)).status()).toBe(403);
  expect((await request.get(`/api/practice/${tools.site}/ide`)).status()).toBe(403);
});

test("the IDE runs code on the judge, saves it in a folder, and opens it again", async ({ page, request }) => {
  const tools = await seedLearnTools(request, unique());
  await open(page, tools, "ide");
  await page.getByRole("combobox", { name: "Language" }).selectOption("python");
  await expect(page.locator(".cm-content")).toBeVisible();
  await page.locator(".cm-content").click();
  await page.keyboard.press("ControlOrMeta+a");
  await page.keyboard.type("print(int(input()) * 2)");
  await expect(page.getByText("Ln 1, Col 24")).toBeVisible();
  await page.getByRole("textbox", { name: "Input", exact: true }).fill("21");
  await fits(page, "ide");
  await page.getByRole("button", { name: "Run" }).click();
  await expect(page.getByRole("group", { name: "Output" })).toHaveText("42\n");
  const [file] = await Promise.all([page.waitForEvent("download"), page.getByRole("button", { name: "Download the code" }).click()]);
  expect(readFileSync(await file.path(), "utf8")).toBe("print(int(input()) * 2)");

  await page.getByRole("button", { name: "Save", exact: true }).click();
  await page.getByRole("dialog").getByRole("textbox", { name: "Name" }).fill("Doubler");
  await page.getByRole("dialog").getByRole("button", { name: "Save" }).click();
  await expect(page.getByRole("tab", { name: "Doubler" })).toBeVisible();
  await page.getByRole("link", { name: "Open saved code" }).click();
  await page.getByRole("button", { name: "New folder" }).click();
  await page.getByRole("dialog").getByRole("textbox", { name: "Folder name" }).fill("Warm-ups");
  await page.getByRole("dialog").getByRole("button", { name: "Save" }).click();
  await page.getByRole("combobox", { name: "Folder of Doubler" }).selectOption({ label: "Warm-ups" });
  await page.getByRole("navigation", { name: "Folders" }).getByRole("link", { name: /Warm-ups/ }).click();
  await expect(page.getByRole("link", { name: "Doubler" })).toBeVisible();
  await fits(page, "saved-code");
  // On another device: nothing on it but the account.
  await page.evaluate((site) => Object.keys(localStorage).filter((k) => k.startsWith(`parikshaa.learn.${site}.ide`)).forEach((k) => localStorage.removeItem(k)), tools.site);
  await page.getByRole("link", { name: "Doubler" }).click();
  await expect(page.getByRole("tab", { name: "Doubler" })).toHaveAttribute("aria-selected", "true");
  await expect(page.locator(".cm-content")).toContainText("print(int(input()) * 2)");
});

test("staff change a cheat sheet and build a mock in the console, and Learn follows", async ({ page, request }) => {
  const tools = await seedLearnTools(request, unique());
  await page.setViewportSize({ width: 1440, height: 900 });
  await consoleSignIn(page, tools.owner, tools.recoveryCode);
  await page.getByRole("navigation", { name: "Account" }).getByRole("button", { name: "Content", exact: true }).click();
  await page.getByRole("tab", { name: "Aptitude and quizzes", exact: true }).click();
  const narrow = async (name: string) => {
    for (const width of [320, 390]) {
      await page.setViewportSize({ width, height: 800 });
      await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth), { message: `console ${name} at ${width}`, timeout: 3000 }).toBeLessThanOrEqual(0);
      // The top bar's search is an icon alone at this width, and still says what it is.
      await expect(page.locator(".search-trigger")).toHaveAccessibleName(/^Search/);
      // The page's own part: the console's frame around it has checks of its own.
      expect(await seriousOrCritical(page, ".lg-admin"), `console ${name} at ${width}`).toEqual([]);
    }
    await page.setViewportSize({ width: 1440, height: 900 });
  };
  await expect(page.getByRole("region", { name: "Topics table" })).toBeVisible();
  await narrow("topics");
  await page.getByRole("button", { name: "Sets and mocks" }).click();
  await expect(page.getByRole("region", { name: "Sets and mocks table" })).toBeVisible();
  await narrow("sets");
  await page.getByRole("button", { name: "Lesson quizzes" }).click();
  await narrow("quizzes");
  await page.getByRole("button", { name: "Topics", exact: true }).click();
  await page.getByRole("button", { name: "Open Percentages" }).click();
  const topic = page.getByRole("form", { name: "Change the topic" });
  await topic.getByRole("textbox", { name: "Title", exact: true }).fill("Percentages and change");
  await topic.getByRole("textbox", { name: "Title of part 2" }).fill("Quick ways");
  expect(await seriousOrCritical(page)).toEqual([]);
  if (process.env["LG_SHOTS"] !== undefined) await page.screenshot({ path: `${process.env["LG_SHOTS"]}/console-topic.png`, fullPage: true });
  await topic.getByRole("button", { name: "Save" }).click();
  await expect(page.getByText("Saved. Learners see it now.")).toBeVisible();

  await page.getByRole("button", { name: "Sets and mocks" }).click();
  await page.getByRole("button", { name: "Mock test", exact: true }).click();
  const mock = page.getByRole("form", { name: "New mock test" });
  await expect(mock.getByRole("combobox", { name: "Number" })).toHaveValue("2");
  await mock.getByRole("searchbox").fill("train");
  await mock.getByRole("button", { name: /^Add A train/ }).click();
  await mock.getByRole("checkbox", { name: "Shown to learners" }).check();
  expect(await seriousOrCritical(page)).toEqual([]);
  if (process.env["LG_SHOTS"] !== undefined) await page.screenshot({ path: `${process.env["LG_SHOTS"]}/console-set.png`, fullPage: true });
  await mock.getByRole("button", { name: "Save" }).click();
  await expect(page.getByRole("rowheader", { name: "Mock test 2" })).toBeVisible();
  await page.getByRole("button", { name: "Screens", exact: true }).click();
  await expect(page.getByRole("form", { name: "Screens" })).toBeVisible();
  expect(await seriousOrCritical(page)).toEqual([]);
  if (process.env["LG_SHOTS"] !== undefined) await page.screenshot({ path: `${process.env["LG_SHOTS"]}/console-screens.png`, fullPage: true });

  await open(page, tools, "aptitude");
  await page.getByRole("main").getByRole("button", { name: /^Percentages and change/ }).click();
  await page.getByRole("radiogroup", { name: "Read or practise" }).getByRole("radio", { name: "Practise" }).click();
  const papers = page.getByRole("navigation", { name: "More on Percentages and change" });
  await expect(papers.getByRole("link", { name: "Mock 2" })).toBeVisible();
  await papers.getByRole("link", { name: "Cheat sheet" }).click();
  await expect(page.getByRole("heading", { name: "Quick ways" })).toBeVisible();
});
