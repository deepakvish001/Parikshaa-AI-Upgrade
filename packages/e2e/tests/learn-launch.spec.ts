import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Locator, type Page } from "@playwright/test";
import { seedLaunchImport, seedLearnLaunch } from "./learn-day.js";

/**
 * Learn's launch mode (packages/web/src/learn/launch.ts and courses.ts;
 * owner, 30 Nov and 1 Dec 2026) on the real API, flag `learn_v2` on and
 * nothing else asked: a learner sees only Aaj, Courses and Contests (the
 * proctored contests' list; owner, 15 Dec 2026). Aaj is the course
 * this device follows (C++, DSA and CP to begin with: where they are, the
 * next thing, the module's chapters, every stage); the Courses page shows
 * only the courses with something published (S0 and S1 here: the two tracks
 * and C++ and Java from zero, no DSA or CP yet); a course lays the one track
 * out in its own stages and language (S1's module, made first, after S0's
 * two), its lessons show its language's code only and its problems open in
 * it; what is done in one course is done in the others. A hidden screen's
 * address opens the Courses page, Contests' its list, and `?learn_full=1` shows the full app. At
 * a laptop's width and a phone's, dark and on paper, axe finds nothing
 * serious or critical. Its images are in learn.visual.ts.
 */
// One organisation and site per browser project (they share the database), named in beforeAll.
let SITE = "";
let session = "";
let next = { slug: "", title: "" };

test.describe.configure({ mode: "serial" });

test.beforeAll(async ({ request, browserName }) => {
  SITE = `e2e-learn-launch-${browserName}`;
  ({ session, next } = await seedLearnLaunch(request, { org: SITE, site: SITE, learner: { name: "Asha Verma", email: `asha@${SITE}.test` } }));
});

async function seriousOrCritical(page: Page): Promise<string[]> {
  await page.addStyleTag({ content: "*, *::before, *::after { animation: none !important; transition: none !important; }" });
  const result = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22a", "wcag22aa"]).analyze();
  return result.violations
    .filter((v) => v.impact === "serious" || v.impact === "critical")
    .map((v) => `${v.id} (${v.impact}): ${v.help} — ${v.nodes.map((n) => n.target.join(" ")).join(", ")}`);
}

async function signIn(page: Page) {
  await page.addInitScript(([key, value]) => localStorage.setItem(key!, value!), [`parikshaa.practice.${SITE}.session`, session]);
}

/** The Courses page's cards, by their titles, in order. */
const cards = (page: Page) => page.getByRole("main").locator("a.cat-card h3");
/** The page's folders: in the side bar, or on a phone in the sheet their button opens. */
const foldersOf = async (page: Page, phone: boolean) => {
  if (!phone) return page.getByRole("navigation", { name: "Folders" });
  const sheet = page.getByRole("dialog");
  if ((await sheet.count()) === 0) await page.locator(".sf-open").click();
  return sheet;
};
const readOrPractise = (page: Page, mode: "Read" | "Practise") => page.getByRole("radiogroup", { name: "Read or practise" }).getByRole("radio", { name: mode }).click();
/** A folder of the course's sheet, opened if it is shut. */
async function openFolder(page: Page, name: RegExp) {
  const folder = page.getByRole("main").getByRole("button", { name }).first();
  if ((await folder.getAttribute("aria-expanded")) !== "true") await folder.click();
  await expect(folder).toHaveAttribute("aria-expanded", "true");
}

/** Each dry run of the part comes as it is scrolled to: its place gives way to the player, which is taller and moves what is under it. */
async function runsIn(article: Locator) {
  const places = article.locator("figure[data-visual]");
  for (let left = await places.count(); left > 0; left = await places.count()) {
    await places.evaluateAll((all) => all[0]?.scrollIntoView({ block: "center" }));
    await expect.poll(() => places.count()).toBeLessThan(left);
  }
}

/** A lesson read part by part to its end: its headings, the languages of its code and its text. */
async function readWhole(page: Page, title: string) {
  const article = page.getByRole("article", { name: title });
  const next = article.getByRole("button", { name: "Next part" });
  const headings: string[] = [];
  const languages: string[] = [];
  let text = "";
  for (;;) {
    await expect(article.locator(".ll-body")).not.toBeEmpty();
    await runsIn(article);
    headings.push(...(await article.locator(".ll-body").getByRole("heading").allInnerTexts()));
    languages.push(...(await article.locator("pre[data-language]").evaluateAll((all) => all.map((pre) => (pre as HTMLElement).dataset["language"] ?? ""))));
    text += await article.locator(".ll-body").innerText();
    if ((await next.count()) === 0) return { headings, languages, text };
    const shown = page.url();
    await next.click();
    await expect(page).not.toHaveURL(shown);
  }
}

/** `lang`'s code somewhere in the lesson, never the other's, nor `missing`, a section about that one. */
async function readsOnly(page: Page, title: string, lang: string, other: string, missing: string) {
  const { headings, languages } = await readWhole(page, title);
  expect(languages).toContain(lang);
  expect(languages).not.toContain(other);
  expect(headings).not.toContain(missing);
}

for (const [name, viewport] of [
  ["a laptop (1440 px)", { width: 1440, height: 900 }],
  ["a phone (390 px)", { width: 390, height: 844 }],
] as const) {
  test(`Aaj, the Courses page and a course on ${name}: only what is live, the course's order and language`, async ({ page }) => {
    const phone = viewport.width <= 860;
    await page.setViewportSize(viewport);
    await signIn(page);
    await page.goto(`/practice/${SITE}?learn_v2=1`);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(/^[A-Z][a-z]+day, \d+ [A-Z][a-z]+$/);
    const now = page.getByRole("region", { name: next.title });
    await expect(now.getByText("S0 · First program and first mistakes", { exact: false })).toBeVisible();
    await expect(now.getByRole("link", { name: /Continue/ })).toHaveAttribute("href", `/practice/${SITE}/problems/${next.slug}?course=track-cpp`);
    await expect(page.getByRole("region", { name: "Your course: C++, DSA and CP" }).getByText(/^\d+ of \d+ done$/)).toBeVisible();
    if (phone) {
      const tabs = page.getByRole("navigation", { name: "Main tabs" });
      await expect(tabs.getByRole("link")).toHaveText(["Today", "Courses"]);
      for (const tab of await tabs.locator("a, button").all()) expect((await tab.boundingBox())?.height ?? 0).toBeGreaterThanOrEqual(40);
      // Three tabs; Contests is in the menu's sheet.
      await page.getByRole("button", { name: "Menu" }).click();
      const sheet = page.getByRole("dialog", { name: "More" });
      await expect(sheet.getByRole("link")).toHaveText(["Today", "Courses", "Contests"]);
      await sheet.getByRole("button", { name: "Close" }).click();
      await expect(sheet).toHaveCount(0);
    } else {
      const menu = page.getByRole("navigation", { name: "Learn menu" });
      await expect(menu.getByRole("listitem")).toHaveCount(3);
      await expect(menu.getByRole("link", { name: "Contests" })).toHaveAttribute("href", `/practice/${SITE}/contests`);
    }
    expect(await seriousOrCritical(page)).toEqual([]);

    // The Courses page, reached as a learner would: the four courses S0 and S1 make live, and nothing of DSA or CP.
    if (phone) await page.getByRole("navigation", { name: "Main tabs" }).getByRole("link", { name: "Courses" }).click();
    else await page.getByRole("navigation", { name: "Learn menu" }).getByRole("link", { name: "Courses" }).click();
    await expect(page).toHaveURL(new RegExp(`/practice/${SITE}/courses$`));
    await expect(page.getByRole("heading", { level: 1, name: "Courses" })).toBeVisible();
    await expect(cards(page)).toHaveText(["C++, DSA and CP", "Java, DSA and CP", "C++ from zero", "Java from zero"]);
    await expect(page.getByText("DSA in C++")).toHaveCount(0);
    const show = page.getByRole("main").getByRole("combobox");
    await expect(show.getByRole("option", { name: "DSA", exact: true })).toHaveCount(0);
    await show.selectOption({ label: "Java" });
    await expect(cards(page)).toHaveText(["Java, DSA and CP", "Java from zero"]);
    await show.selectOption({ index: 0 });
    await expect(cards(page)).toHaveCount(4);
    expect(await seriousOrCritical(page)).toEqual([]);

    // On paper too: the covers' words keep their contrast.
    await page.getByRole("button", { name: "More options" }).click();
    await page.getByRole("menuitem", { name: "Paper (light)" }).click();
    await expect.poll(() => page.evaluate(() => document.documentElement.dataset["theme"])).toBe("light");
    expect(await seriousOrCritical(page)).toEqual([]);

    // C++ from zero, read to begin with: its three published modules as folders, in order; S2 and S3 said to be on their way.
    await page.getByRole("link", { name: /^C\+\+ from zero/ }).click();
    await expect(page).toHaveURL(new RegExp(`/practice/${SITE}/course/cpp$`));
    await expect(page.getByRole("heading", { level: 1, name: "C++ from zero" })).toBeVisible();
    const folders = await foldersOf(page, phone);
    await expect(folders.getByRole("listitem").getByRole("button")).toHaveText([/^How to learn/, /^First program and first mistakes/, /^Storing, reading and calculating data|^Variables/]);
    if (phone) await page.keyboard.press("Escape");
    await expect(page.getByText(/^Coming soon: /)).toBeVisible();
    expect(await seriousOrCritical(page)).toEqual([]);

    // Practised: the Hello chapter's problems are the C++ hands-on, not Java's.
    await readOrPractise(page, "Practise");
    await openFolder(page, /^First program and first mistakes/);
    await openFolder(page, /^Hello world in the Studio/);
    await expect(page.getByRole("link", { name: "Hello with braces (C++)", exact: true })).toBeVisible();
    await expect(page.getByRole("link", { name: "Hello with braces (Java)", exact: true })).toHaveCount(0);
    expect(await seriousOrCritical(page)).toEqual([]);

    // Its lesson: C++'s code only, no section about Java, and the way back to the course.
    await page.getByRole("link", { name: "Hello world in the Studio", exact: true }).click();
    await expect(page.getByRole("heading", { level: 1, name: "Hello world in the Studio" })).toBeVisible();
    await readsOnly(page, "Hello world in the Studio", "cpp", "java", "The shape of a Java program");
    // A phone has no room for the crumbs: Practise goes back to the course's sheet, on this chapter's folder.
    if (phone) await readOrPractise(page, "Practise");
    else await page.getByRole("navigation", { name: "You are here" }).getByRole("link", { name: "C++ from zero" }).click();
    await expect(page).toHaveURL(new RegExp(`/practice/${SITE}/course/cpp(\\?at=.*)?$`));
    await expect(page.getByRole("heading", { level: 1, name: "C++ from zero" })).toBeVisible();

    // A problem in three languages opens in the course's.
    await openFolder(page, /^First program and first mistakes/);
    await openFolder(page, /^Errors are friends/);
    await page.getByRole("link", { name: "Say hello to a name", exact: true }).click();
    await expect(page).toHaveURL(new RegExp(`/practice/${SITE}/problems/say-hello-name\\?course=cpp$`));
    await expect(page.getByRole("combobox", { name: "Language" })).toHaveValue("cpp");
  });
}

test.describe("a lesson whose code comes late", () => {
  // The site's worker would ask for the held files itself, past `page.route`.
  test.use({ serviceWorkers: "block" });
  for (const [name, width, height, theme] of [["a laptop, light", 1440, 900, "light"], ["a laptop, dark", 1440, 900, "dark"], ["a phone", 360, 740, "light"]] as const) {
    test(`does not move when its Run and its colours come, and one press is enough: ${name}`, async ({ page }) => {
      await page.setViewportSize({ width, height });
      await signIn(page);
      await page.addInitScript((t) => localStorage.setItem("parikshaa.learn.theme", t), theme);
      const held: (() => void)[] = [];
      let free = false;
      await page.route(/\/assets\/(CodeRun|code-view)-[^/]*\.js/, async (route) => {
        if (!free) await new Promise<void>((resolve) => held.push(resolve));
        await route.continue();
      });
      // Not until "load": WebKit counts the held files to it when it asks for them before then (CI, 29 Dec 2026), and they come only below.
      await page.goto(`/practice/${SITE}/lessons/hello-world-in-studio?track=dsa-cp&course=java&learn_v2=1`, { waitUntil: "commit" });
      const article = page.getByRole("article", { name: "Hello world in the Studio" });
      const run = article.getByRole("button", { name: "Run this Java code" });
      const next = article.getByRole("button", { name: "Next part" });
      await expect(run).toBeDisabled();
      // The rest of the page is there: what the lesson is read in, too.
      await expect(width < 700 ? page.locator(".sf-open") : page.getByRole("navigation", { name: "You are here" })).toBeVisible();
      await expect.poll(() => held.length).toBeGreaterThan(0);
      // Not `fonts.ready`: in WebKit it can wait for the page's "load" too, which the held files hold up (CI, 29 Dec 2026).
      await expect.poll(() => page.evaluate(() => document.fonts.status)).toBe("loaded");
      const places = () => article.evaluate((el) => [...el.querySelectorAll(".md-code-box, .md-code-box pre, .cr-run, .fo-foot")].map((x) => { const { top, height } = x.getBoundingClientRect(); return [x.className.split(" ")[0], Math.round(top + scrollY), Math.round(height)]; }));
      const before = await places();
      expect(before.length).toBeGreaterThanOrEqual(4);
      free = true;
      for (const go of held) go();
      await expect(run).toBeEnabled();
      await expect(article.locator(".md-code-box .md-kw").first()).toBeVisible();
      expect(await places()).toEqual(before);
      const shown = page.url();
      await next.click();
      await expect(page).not.toHaveURL(shown);
    });
  }
});

test("Java from zero is the mirror, with what was done in the other courses done here too", async ({ page }) => {
  await signIn(page);
  await page.goto(`/practice/${SITE}/course/java?learn_v2=1`);
  await expect(page.getByRole("heading", { level: 1, name: "Java from zero" })).toBeVisible();
  // The seed read S0's first module: done in this course too.
  await expect(page.getByRole("navigation", { name: "Folders" }).getByRole("button", { name: /^How to learn.*, 2 of 2 done$/ })).toBeVisible();
  await readOrPractise(page, "Practise");
  await openFolder(page, /^First program and first mistakes/);
  await openFolder(page, /^Hello world in the Studio/);
  await expect(page.getByRole("link", { name: "Hello with braces (Java)", exact: true })).toBeVisible();
  await expect(page.getByRole("link", { name: "Hello with braces (C++)", exact: true })).toHaveCount(0);
  await page.getByRole("link", { name: "Hello world in the Studio", exact: true }).click();
  await readsOnly(page, "Hello world in the Studio", "java", "cpp", "The shape of a C++ program");
  await page.getByRole("navigation", { name: "You are here" }).getByRole("link", { name: "Java from zero" }).click();
  await openFolder(page, /^First program and first mistakes/);
  await openFolder(page, /^Errors are friends/);
  await page.getByRole("link", { name: "Say hello to a name", exact: true }).click();
  await expect(page.getByRole("combobox", { name: "Language" })).toHaveValue("java");
});

test("a hidden screen's address opens the Courses page; Contests opens its list; /course goes on to a course; ?learn_full=1 shows every screen and is kept, ?learn_full=0 goes back", async ({ page }) => {
  await signIn(page);
  await page.goto(`/practice/${SITE}/plan?learn_v2=1`);
  await expect(page.getByRole("heading", { level: 1, name: "Courses" })).toBeVisible();
  await expect(page).toHaveURL(new RegExp(`/practice/${SITE}/courses\\?learn_v2=1$`));

  // The proctored contests' list, shown in launch mode (owner, 15 Dec 2026), at its own address.
  await page.goto(`/practice/${SITE}/contests`);
  await expect(page.getByRole("heading", { level: 1, name: "Contests" })).toBeVisible();
  await expect(page).toHaveURL(new RegExp(`/practice/${SITE}/contests$`));
  await expect(page.getByRole("navigation", { name: "Learn menu" }).getByRole("link", { name: "Contests" })).toHaveAttribute("aria-current", "page");

  await page.goto(`/practice/${SITE}/course`);
  await expect(page.getByRole("heading", { level: 1, name: "C++, DSA and CP" })).toBeVisible();
  await expect(page).toHaveURL(new RegExp(`/practice/${SITE}/course/track-cpp$`));

  await page.goto(`/practice/${SITE}/plan?learn_full=1`);
  await expect(page.getByRole("heading", { level: 1, name: "My Prep" })).toBeVisible();
  // "More" is folded until it is opened.
  await page.getByRole("navigation", { name: "Learn menu" }).getByRole("button", { name: "More" }).click();
  await expect(page.getByRole("navigation", { name: "Learn menu" }).getByRole("link", { name: "DSA sheet" })).toBeVisible();
  await page.goto(`/practice/${SITE}/sheet`);
  await readOrPractise(page, "Practise");
  await expect(page.getByRole("navigation", { name: "Learn menu" }).getByRole("link", { name: "DSA sheet" })).toHaveAttribute("aria-current", "page");

  await page.goto(`/practice/${SITE}/sheet?learn_full=0`);
  await expect(page).toHaveURL(new RegExp(`/practice/${SITE}/courses\\?learn_full=0$`));
  await expect(page.getByRole("navigation", { name: "Learn menu" }).getByRole("listitem")).toHaveCount(3);
});

/**
 * The stages whose lessons are not written yet (LearnChapter.tsx): S6 opens like any other, its chapters listed with
 * "Lesson coming soon" and their live problems; a chapter's page says what the lesson will teach, at the address the
 * lesson will have, with its problems to practise now and the chapters before and after.
 */
test.describe("the chapters still to come", () => {
  let site = "";
  let learner = "";

  test.beforeAll(async ({ request, browserName }) => {
    site = `e2e-learn-to-come-${browserName}`;
    ({ session: learner } = await seedLearnLaunch(request, { org: site, site, trees: true, learner: { name: "Kabir Das", email: `kabir@${site}.test` } }));
  });

  for (const [name, viewport] of [
    ["a laptop (1440 px)", { width: 1440, height: 900 }],
    ["a phone (390 px)", { width: 390, height: 844 }],
  ] as const) {
    test(`S6 opens on ${name}: a chapter with problems, one with none, and the way between them`, async ({ page }) => {
      await page.setViewportSize(viewport);
      await page.addInitScript(([key, value]) => localStorage.setItem(key!, value!), [`parikshaa.practice.${site}.session`, learner]);
      await page.goto(`/practice/${site}/course/track-cpp?learn_v2=1`);
      // S2 has neither lessons nor outlines; S6 has four problems; S9 to S13 what their chapters will teach.
      const phone = viewport.width <= 860;
      await expect(page.getByText(/^Coming soon: /)).toBeVisible();
      const folders = await foldersOf(page, phone);
      await expect(folders.getByRole("button", { name: /^Graph basics/ })).toBeVisible();
      await folders.getByRole("button", { name: /^Binary trees/ }).click();
      if (phone) await page.keyboard.press("Escape");
      // Its chapters as cards, each saying its lesson is still to come.
      const chapters = page.getByRole("main").getByRole("listitem").filter({ hasText: "Lesson coming soon" });
      await expect(chapters).toHaveCount(6);
      expect(await seriousOrCritical(page)).toEqual([]);

      // A chapter with problems: what it will teach, and its three problems first.
      await chapters.getByRole("link").first().click();
      await expect(page).toHaveURL(new RegExp(`/practice/${site}/lessons/tree-basics-traversals\\?track=dsa-cp&course=track-cpp$`));
      const article = page.getByRole("article", { name: "Binary trees: basics and three traversals" });
      await expect(article.getByRole("heading", { level: 1 })).toBeVisible();
      await expect(article.getByText("Lesson coming soon")).toBeVisible();
      await expect(article.getByRole("link", { name: /: Mirror a family chart$/ })).toHaveAttribute("href", `/practice/${site}/problems/mirror-a-family-chart?course=track-cpp`);
      for (const h of ["What you will learn", "What the lesson will cover", "Worked examples planned", "Mistakes to avoid"]) await expect(page.getByRole("heading", { level: 2, name: h })).toBeVisible();
      // Not a lesson: nothing to mark done, no bookmark, no quiz.
      await expect(page.getByRole("button", { name: /Mark as done|Bookmark|Check/ })).toHaveCount(0);
      expect(await seriousOrCritical(page)).toEqual([]);
      // Its three problems, in the course's sheet, on this chapter's folder.
      await article.getByRole("button", { name: "Practise 3 problems" }).click();
      await expect(page).toHaveURL(new RegExp(`/practice/${site}/course/track-cpp\\?at=tree-basics-traversals$`));
      const first = page.getByRole("link", { name: "Mirror a family chart", exact: true });
      await expect(first).toHaveAttribute("href", `/practice/${site}/problems/mirror-a-family-chart?course=track-cpp`);
      await expect(page.getByRole("table").getByRole("row")).toHaveCount(4);
      expect(await seriousOrCritical(page)).toEqual([]);
      await page.goBack();

      // On to the next two: one problem, then none; and back.
      await page.getByRole("link", { name: /^Next chapter: / }).click();
      await expect(page).toHaveURL(/\/lessons\/heap-internals\?/);
      await expect(page.getByRole("button", { name: "Practise 1 problem" })).toBeVisible();
      await page.getByRole("link", { name: /^Next chapter: / }).click();
      await expect(page).not.toHaveURL(/heap-internals/);
      await expect(page.getByRole("heading", { level: 2, name: "What you will learn" })).toBeVisible();
      await expect(page.getByRole("button", { name: /^Practise \d/ })).toHaveCount(0);
      await page.getByRole("link", { name: /^Previous chapter: / }).click();
      await expect(page).toHaveURL(/\/lessons\/heap-internals\?/);
      await page.getByRole("link", { name: /^Previous chapter: / }).click();
      // Before S6's first chapter, the last chapter the site has: S1's lesson.
      await page.getByRole("link", { name: "Previous chapter: Variables and data types" }).click();
      await expect(page.getByRole("article", { name: "Variables and data types" })).toBeVisible();

      // Every number is of what is published: its five lessons and their problems.
      await page.goto(`/practice/${site}/course/track-cpp`);
      await expect(page.getByRole("main").getByText(/^\d+ of \d+ done$/).first()).toBeVisible();
    });
  }

  test("an address that is no chapter still says there is no lesson", async ({ page }) => {
    await page.goto(`/practice/${site}/lessons/no-such-chapter?learn_v2=1`);
    await expect(page.getByRole("heading", { level: 2, name: "No lesson at this address" })).toBeVisible();
  });
});

/**
 * The whole path once, on the real content: content/launch/S0 put on a site
 * by the import CLI the "Content import (VM)" workflow runs (seedLaunchImport),
 * then Learn in launch mode on it. Only Aaj, Courses and Contests are offered; S0 makes
 * the two tracks and C++ and Java from zero live; C++ from zero lists S0's
 * two modules and its five chapters (each lesson with its problems in C++),
 * the later stages are on their way, a lesson shows C++'s code and sections
 * only, and a problem opens in the workspace in C++. Java from zero is the
 * mirror.
 */
test.describe("content/launch/S0, imported as staging imports it", () => {
  let site = "";
  let imported = { session: "", report: "" };

  test.beforeAll(async ({ request, browserName }) => {
    // The import runs every generator and Python reference in S0: a few minutes on a small machine.
    test.setTimeout(900_000);
    site = `e2e-launch-s0-${browserName}`;
    imported = await seedLaunchImport(request, { org: site, site, stage: "S0", learner: { name: "Ravi Sharma", email: `ravi@${site}.test` } });
  });

  test("Learn offers only Aaj, Courses and Contests; C++ from zero and Java from zero list S0's chapters in their language, a lesson and a problem open in it", async ({ page }) => {
    expect(imported.report).toMatch(/^S0: (\d+) items: \1 passed, 0 skipped \(same version\), 0 failed; \1 live$/m);
    await page.addInitScript(([key, value]) => localStorage.setItem(key!, value!), [`parikshaa.practice.${site}.session`, imported.session]);
    await page.goto(`/practice/${site}?learn_v2=1`);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(/^[A-Z][a-z]+day, \d+ [A-Z][a-z]+$/);
    await expect(page.getByRole("navigation", { name: "Learn menu" }).getByRole("listitem")).toHaveCount(3);

    await page.getByRole("navigation", { name: "Learn menu" }).getByRole("link", { name: "Courses" }).click();
    await expect(page).toHaveURL(new RegExp(`/practice/${site}/courses$`));
    await expect(cards(page)).toHaveText(["C++, DSA and CP", "Java, DSA and CP", "C++ from zero", "Java from zero"]);

    await page.getByRole("link", { name: /^C\+\+ from zero/ }).click();
    await expect(page).toHaveURL(new RegExp(`/practice/${site}/course/cpp$`));
    await expect(page.getByRole("heading", { level: 1, name: "C++ from zero" })).toBeVisible();
    const folders = page.getByRole("navigation", { name: "Folders" });
    await expect(folders.getByRole("listitem").getByRole("button")).toHaveText([/^How to learn/, /^First program and first mistakes/]);
    for (const [module, chapters] of [
      [/^How to learn/, ["How to learn coding", "What is a program"]],
      [/^First program/, ["Your first program in the Studio", "Errors are friends", "The output rule"]],
    ] as const) {
      await folders.getByRole("button", { name: module }).first().click();
      const shown = page.getByRole("main").locator(".fo-cards");
      await expect(shown.getByRole("listitem")).toHaveCount(chapters.length);
      for (const chapter of chapters) await expect(shown.getByRole("link", { name: new RegExp(`^${chapter}`) })).toBeVisible();
    }
    await expect(page.getByText(/^Coming soon: /)).toBeVisible();
    expect(await seriousOrCritical(page)).toEqual([]);

    // The lesson: the shape of a C++ program, not Java's, and the way back to the course.
    await page.getByRole("main").getByRole("link", { name: /^Your first program in the Studio/ }).click();
    const hello = await readWhole(page, "Your first program in the Studio: Hello");
    expect(hello.headings).toContain("The shape of a C++ program");
    expect(hello.headings).not.toContain("The shape of a Java program");
    expect(hello.languages).not.toContain("java");
    const back = page.getByRole("navigation", { name: "You are here" }).getByRole("link", { name: "C++ from zero" });
    await back.click();
    await expect(page).toHaveURL(new RegExp(`/practice/${site}/course/cpp$`));
    await folders.getByRole("button", { name: /^First program/ }).click();
    await page.getByRole("main").getByRole("link", { name: /^Errors are friends/ }).click();
    const errors = await readWhole(page, "Errors are friends: compile error, runtime error, wrong answer");
    expect(errors.headings).toContain("Worked examples (C++ and Java)");
    expect(errors.headings).not.toContain("Java: reading an exception and its stack trace");

    // Practised, on this lesson's folder; the Hello chapter's problems: its hands-on task in C++, not in Java.
    await readOrPractise(page, "Practise");
    await expect(page).toHaveURL(/[?&]at=/);
    await openFolder(page, /^Your first program in the Studio/);
    await expect(page.getByRole("link", { name: "Hello with braces (C++)", exact: true })).toBeVisible();
    await expect(page.getByRole("link", { name: "Hello with braces (Java)", exact: true })).toHaveCount(0);

    // A problem opens in the workspace beside the editor, in C++.
    await page.getByRole("link", { name: "Greet a Visitor by Name", exact: true }).click();
    await expect(page).toHaveURL(new RegExp(`/practice/${site}/problems/namaste-board\\?course=cpp$`));
    await expect(page.getByRole("heading", { level: 1, name: "Greet a Visitor by Name" })).toBeVisible();
    await expect(page.getByRole("textbox", { name: "Your code" })).toBeVisible();
    await expect(page.getByRole("combobox", { name: "Language" })).toHaveValue("cpp");

    // Java from zero: the mirror.
    await page.goto(`/practice/${site}/course/java`);
    await expect(page.getByRole("heading", { level: 1, name: "Java from zero" })).toBeVisible();
    await openFolder(page, /^First program/);
    await openFolder(page, /^Your first program in the Studio/);
    await expect(page.getByRole("link", { name: "Hello with braces (Java)", exact: true })).toBeVisible();
    await expect(page.getByRole("link", { name: "Hello with braces (C++)", exact: true })).toHaveCount(0);
    await page.getByRole("link", { name: /^Your first program in the Studio: Hello$/ }).click();
    const javaLesson = await readWhole(page, "Your first program in the Studio: Hello");
    expect(javaLesson.headings).toContain("The shape of a Java program");
    expect(javaLesson.headings).not.toContain("The shape of a C++ program");
    // Its worked examples are Java's only; a section whose one example is in C++ ("The starter") stays, as the only example of its idea.
    expect(javaLesson.text).not.toContain("Example 1 in C++");
    expect(javaLesson.text).toContain("Example 1 in Java");
    await readOrPractise(page, "Practise");
    await page.getByRole("link", { name: "Greet a Visitor by Name", exact: true }).click();
    await expect(page.getByRole("combobox", { name: "Language" })).toHaveValue("java");
  });
});
