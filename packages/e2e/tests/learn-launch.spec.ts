import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";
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
/** Shows one of a course's modules (on the left of its page). */
const openModule = (page: Page, name: RegExp) => page.getByRole("navigation", { name: "Stages" }).getByRole("button", { name }).click();

for (const [name, viewport] of [
  ["a laptop (1440 px)", { width: 1440, height: 900 }],
  ["a phone (390 px)", { width: 390, height: 844 }],
] as const) {
  test(`Aaj, the Courses page and a course on ${name}: only what is live, the course's order and language`, async ({ page }) => {
    const phone = viewport.width <= 860;
    await page.setViewportSize(viewport);
    await signIn(page);
    await page.goto(`/practice/${SITE}?learn_v2=1`);
    await expect(page.getByRole("heading", { level: 1 })).toContainText("Asha");
    const now = page.getByRole("region", { name: next.title });
    await expect(now.getByText("S0 · First program and first mistakes", { exact: false })).toBeVisible();
    await expect(now.getByRole("link", { name: /Continue/ })).toHaveAttribute("href", `/practice/${SITE}/problems/${next.slug}?course=track-cpp`);
    await expect(page.getByRole("region", { name: "Your course: C++, DSA and CP" }).getByRole("listitem")).toHaveCount(14);
    await expect(page.getByRole("complementary", { name: "Beside the page" })).toHaveCount(0);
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
    const chips = page.getByRole("group", { name: "Show courses" });
    await expect(chips.getByRole("button", { name: "DSA" })).toHaveCount(0);
    await chips.getByRole("button", { name: "Java" }).click();
    await expect(cards(page)).toHaveText(["Java, DSA and CP", "Java from zero"]);
    await chips.getByRole("button", { name: "All" }).click();
    await expect(cards(page)).toHaveCount(4);
    expect(await seriousOrCritical(page)).toEqual([]);

    // On paper too: the covers' words keep their contrast.
    await page.getByRole("button", { name: "More options" }).click();
    await page.getByRole("menuitem", { name: "Paper (light)" }).click();
    await expect.poll(() => page.evaluate(() => document.documentElement.dataset["theme"])).toBe("light");
    expect(await seriousOrCritical(page)).toEqual([]);

    // C++ from zero: S0 to S3, S0 open with its two modules in order, S1 after it, S2 and S3 on their way.
    await page.getByRole("link", { name: /^C\+\+ from zero/ }).click();
    await expect(page).toHaveURL(new RegExp(`/practice/${SITE}/course/cpp$`));
    await expect(page.getByRole("heading", { level: 1, name: "C++ from zero" })).toBeVisible();
    const stages = page.getByRole("navigation", { name: "Stages" });
    await expect(stages.getByRole("heading", { level: 3 })).toHaveCount(4);
    await expect(stages.getByRole("button")).toHaveText([/^How to learn/, /^First program and first mistakes/, /^Storing, reading and calculating data|^Variables/]);
    await expect(stages.getByRole("button", { name: /^First program/ })).toHaveAttribute("aria-current", "true");
    for (const stage of ["S2", "S3"]) await expect(stages.getByRole("heading", { level: 3, name: new RegExp(`^${stage} `) })).toContainText("Coming soon");
    // The Hello chapter, where the next thing is, shows its problems: the C++ hands-on, not Java's.
    await expect(page.getByRole("link", { name: "Hello with braces (C++)" })).toBeVisible();
    await expect(page.getByRole("link", { name: "Hello with braces (Java)" })).toHaveCount(0);
    expect(await seriousOrCritical(page)).toEqual([]);

    // Its lesson: C++'s code only, no section about Java, and the way back to the course.
    await page.getByRole("link", { name: /^Hello world in the Studio/ }).click();
    await expect(page.getByRole("heading", { level: 1, name: "Hello world in the Studio" })).toBeVisible();
    const article = page.getByRole("article", { name: "Hello world in the Studio" });
    await expect(article.locator('pre[data-language="cpp"]')).toHaveCount(1);
    await expect(article.locator('pre[data-language="java"]')).toHaveCount(0);
    await expect(article.getByRole("heading", { name: "The shape of a Java program" })).toHaveCount(0);
    // The way back sits in the row above the paper (lane 2E, the mock's layout), not inside the article.
    await page.locator(".ll-top").getByRole("link", { name: "C++ from zero" }).click();
    await expect(page).toHaveURL(new RegExp(`/practice/${SITE}/course/cpp$`));

    // A problem in three languages opens in the course's.
    await page.getByRole("button", { name: /^Errors are friends \d+ of \d+ problems$/ }).click();
    await page.getByRole("link", { name: "Say hello to a name" }).click();
    await expect(page).toHaveURL(new RegExp(`/practice/${SITE}/problems/say-hello-name\\?course=cpp$`));
    await expect(page.getByRole("combobox", { name: "Language" })).toHaveValue("cpp");
  });
}

test("Java from zero is the mirror, with what was done in the other courses done here too", async ({ page }) => {
  await signIn(page);
  await page.goto(`/practice/${SITE}/course/java?learn_v2=1`);
  await expect(page.getByRole("heading", { level: 1, name: "Java from zero" })).toBeVisible();
  const stages = page.getByRole("navigation", { name: "Stages" });
  await expect(stages.getByRole("heading", { level: 3 })).toHaveCount(4);
  await expect(page.getByRole("link", { name: "Hello with braces (Java)" })).toBeVisible();
  await expect(page.getByRole("link", { name: "Hello with braces (C++)" })).toHaveCount(0);
  // The seed read S0's first module: done in this course too.
  await expect(stages.getByRole("button", { name: /^How to learn/ })).toContainText("2 of 2 done");
  await page.getByRole("link", { name: /^Hello world in the Studio/ }).click();
  const article = page.getByRole("article", { name: "Hello world in the Studio" });
  await expect(article.locator('pre[data-language="java"]')).toHaveCount(1);
  await expect(article.locator('pre[data-language="cpp"]')).toHaveCount(0);
  await expect(article.getByRole("heading", { name: "The shape of a Java program" })).toBeVisible();
  await page.locator(".ll-top").getByRole("link", { name: "Java from zero" }).click();
  await page.getByRole("button", { name: /^Errors are friends \d+ of \d+ problems$/ }).click();
  await page.getByRole("link", { name: "Say hello to a name" }).click();
  await expect(page.getByRole("combobox", { name: "Language" })).toHaveValue("java");
});

test("a hidden screen's address opens the Courses page; Contests opens its list; /course goes on to a course; ?learn_full=1 shows every screen and is kept, ?learn_full=0 goes back", async ({ page }) => {
  await signIn(page);
  await page.goto(`/practice/${SITE}/plan?learn_v2=1`);
  await expect(page.getByRole("heading", { level: 1, name: "Courses" })).toBeVisible();
  await expect(page).toHaveURL(new RegExp(`/practice/${SITE}/courses\\?learn_v2=1$`));

  // The proctored contests' list, shown in launch mode (owner, 15 Dec 2026), at its own address.
  await page.goto(`/practice/${SITE}/contests`);
  await expect(page.getByRole("heading", { level: 1, name: "Proctored contests" })).toBeVisible();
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
      const stages = page.getByRole("navigation", { name: "Stages" });
      await expect(stages.getByRole("heading", { level: 3 })).toHaveCount(14);
      // S2 has neither lessons nor outlines; S6 has four problems; S9 to S13 what their chapters will teach.
      await expect(stages.getByRole("heading", { level: 3, name: /^S2 / })).toContainText("Coming soon");
      await expect(stages.getByRole("button", { name: /^Graph basics/ })).toBeVisible();
      await stages.getByRole("button", { name: /^Binary trees 6 chapters/ }).click();
      const trees = page.getByRole("region", { name: "Binary trees", exact: true });
      await expect(trees).toContainText(/Module \d+ of \d+ · S6 DSA 3/);
      await expect(trees.getByRole("listitem").filter({ hasText: "Lesson coming soon" })).toHaveCount(6);
      // Its first chapter with problems has them open.
      await expect(trees.getByRole("button", { name: "Binary trees 0 of 3 problems" })).toHaveAttribute("aria-expanded", "true");
      await expect(trees.getByRole("link", { name: "Mirror a family chart" })).toHaveAttribute("href", `/practice/${site}/problems/mirror-a-family-chart?course=track-cpp`);
      expect(await seriousOrCritical(page)).toEqual([]);

      // A chapter with problems: what it will teach, and its three problems first.
      await trees.getByRole("link", { name: /^Binary trees basics and three traversals/ }).click();
      await expect(page).toHaveURL(new RegExp(`/practice/${site}/lessons/tree-basics-traversals\\?track=dsa-cp&course=track-cpp$`));
      await expect(page.getByRole("heading", { level: 1, name: "Binary trees: basics and three traversals" })).toBeVisible();
      await expect(page.getByText("Lesson coming soon")).toBeVisible();
      const practise = page.getByRole("region", { name: "Practise now: 3 problems" });
      await expect(practise.getByRole("table").getByRole("link")).toHaveCount(3);
      await expect(page.getByRole("link", { name: /^Solve the first one ?: Mirror a family chart$/ })).toHaveAttribute("href", `/practice/${site}/problems/mirror-a-family-chart?course=track-cpp`);
      for (const h of ["What you will learn", "What the lesson will cover", "Worked examples planned", "Mistakes to avoid"]) await expect(page.getByRole("heading", { level: 2, name: h })).toBeVisible();
      // Not a lesson: nothing to mark done, no bookmark, no quiz.
      await expect(page.getByRole("button", { name: /Mark as done|Bookmark|Check/ })).toHaveCount(0);
      await expect(page.getByRole("article")).toHaveCount(0);
      expect(await seriousOrCritical(page)).toEqual([]);

      // On to the next two: one problem, then none; and back.
      const around = page.getByRole("navigation", { name: "Chapters before and after" });
      await around.getByRole("link", { name: /^Next chapter/ }).click();
      await expect(page).toHaveURL(/\/lessons\/heap-internals\?/);
      await expect(page.getByRole("region", { name: "Practise now: 1 problem" })).toBeVisible();
      await around.getByRole("link", { name: /^Next chapter/ }).click();
      await expect(page).not.toHaveURL(/heap-internals/);
      await expect(page.getByRole("heading", { level: 2, name: "What you will learn" })).toBeVisible();
      await expect(page.getByRole("region", { name: /^Practise now/ })).toHaveCount(0);
      await around.getByRole("link", { name: /^Previous chapter/ }).click();
      await expect(page).toHaveURL(/\/lessons\/heap-internals\?/);
      await around.getByRole("link", { name: /^Previous chapter/ }).click();
      // Before S6's first chapter, the last chapter the site has: S1's lesson.
      await around.getByRole("link", { name: "Previous chapter Variables and data types" }).click();
      await expect(page.getByRole("article", { name: "Variables and data types" })).toBeVisible();

      // Every number is of what is published: five lessons.
      await page.goto(`/practice/${site}/course/track-cpp`);
      await expect(page.getByRole("list", { name: "In numbers" })).toContainText(/5\s*lessons/);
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
    await expect(page.getByRole("heading", { level: 1 })).toContainText("Ravi");
    await expect(page.getByRole("navigation", { name: "Learn menu" }).getByRole("listitem")).toHaveCount(3);

    await page.getByRole("navigation", { name: "Learn menu" }).getByRole("link", { name: "Courses" }).click();
    await expect(page).toHaveURL(new RegExp(`/practice/${site}/courses$`));
    await expect(cards(page)).toHaveText(["C++, DSA and CP", "Java, DSA and CP", "C++ from zero", "Java from zero"]);

    await page.getByRole("link", { name: /^C\+\+ from zero/ }).click();
    await expect(page).toHaveURL(new RegExp(`/practice/${site}/course/cpp$`));
    await expect(page.getByRole("heading", { level: 1, name: "C++ from zero" })).toBeVisible();
    const stages = page.getByRole("navigation", { name: "Stages" });
    await expect(stages.getByRole("button")).toHaveText([/^How to learn/, /^First program and first mistakes/]);
    for (const [module, lessons] of [
      [/^How to learn/, ["How to learn coding: a little every day, learn from mistakes, pick C++ or Java", "What is a program: algorithm, compiler, JVM and judge"]],
      [/^First program/, ["Your first program in the Studio: Hello", "Errors are friends: compile error, runtime error, wrong answer", "The output rule: spaces, newlines, exactly the same"]],
    ] as const) {
      await openModule(page, module);
      // A card says a title's two halves on two lines.
      for (const lesson of lessons) await expect(page.getByRole("link", { name: lesson.replace(": ", " ") })).toBeVisible();
    }
    await expect(stages.getByRole("heading", { level: 3, name: /^S1 / })).toContainText("Coming soon");
    expect(await seriousOrCritical(page)).toEqual([]);

    // The Hello chapter's problems: its hands-on task in C++, not in Java.
    const problems = page.getByRole("button", { name: /^Your first program in the Studio \d+ of \d+ problems$/ });
    if ((await problems.getAttribute("aria-expanded")) !== "true") await problems.click();
    await expect(problems).toHaveAttribute("aria-expanded", "true");
    await expect(page.getByRole("link", { name: "Hello with braces (C++)" })).toBeVisible();
    await expect(page.getByRole("link", { name: "Hello with braces (Java)" })).toHaveCount(0);

    // The lesson: the shape of a C++ program, not Java's, and the way back to the course.
    await page.getByRole("link", { name: "Your first program in the Studio Hello" }).click();
    const hello = page.getByRole("article", { name: "Your first program in the Studio: Hello" });
    await expect(hello.getByRole("heading", { name: "The shape of a C++ program" })).toBeVisible();
    await expect(hello.getByRole("heading", { name: "The shape of a Java program" })).toHaveCount(0);
    await expect(hello.locator('pre[data-language="java"]')).toHaveCount(0);
    await page.locator(".ll-top").getByRole("link", { name: "C++ from zero" }).click();
    await expect(page).toHaveURL(new RegExp(`/practice/${site}/course/cpp$`));
    await page.getByRole("link", { name: "Errors are friends compile error, runtime error, wrong answer" }).click();
    const errors = page.getByRole("article", { name: "Errors are friends: compile error, runtime error, wrong answer" });
    await expect(errors.getByRole("heading", { name: "Worked examples (C++ and Java)" })).toBeVisible();
    await expect(errors.getByRole("heading", { name: "Java: reading an exception and its stack trace" })).toHaveCount(0);
    await page.locator(".ll-top").getByRole("link", { name: "C++ from zero" }).click();

    // A problem opens in the workspace beside the editor, in C++.
    const hellos = page.getByRole("button", { name: /^Your first program in the Studio \d+ of \d+ problems$/ });
    if ((await hellos.getAttribute("aria-expanded")) !== "true") await hellos.click();
    await page.getByRole("link", { name: "Namaste board at the school gate" }).first().click();
    await expect(page).toHaveURL(new RegExp(`/practice/${site}/problems/namaste-board\\?course=cpp$`));
    await expect(page.getByRole("heading", { level: 1, name: "Namaste board at the school gate" })).toBeVisible();
    await expect(page.getByRole("textbox", { name: "Your code" })).toBeVisible();
    await expect(page.getByRole("combobox", { name: "Language" })).toHaveValue("cpp");

    // Java from zero: the mirror.
    await page.goto(`/practice/${site}/course/java`);
    await expect(page.getByRole("heading", { level: 1, name: "Java from zero" })).toBeVisible();
    await openModule(page, /^First program/);
    const javaHello = page.getByRole("button", { name: /^Your first program in the Studio \d+ of \d+ problems$/ });
    if ((await javaHello.getAttribute("aria-expanded")) !== "true") await javaHello.click();
    await expect(page.getByRole("link", { name: "Hello with braces (Java)" })).toBeVisible();
    await expect(page.getByRole("link", { name: "Hello with braces (C++)" })).toHaveCount(0);
    await page.getByRole("link", { name: "Your first program in the Studio Hello" }).click();
    const javaLesson = page.getByRole("article", { name: "Your first program in the Studio: Hello" });
    await expect(javaLesson.getByRole("heading", { name: "The shape of a Java program" })).toBeVisible();
    await expect(javaLesson.getByRole("heading", { name: "The shape of a C++ program" })).toHaveCount(0);
    // Its worked examples are Java's only; a section whose one example is in C++ ("The starter") stays, as the only example of its idea.
    await expect(javaLesson.getByText("Example 1 in C++", { exact: false })).toHaveCount(0);
    await expect(javaLesson.getByText("Example 1 in Java", { exact: false }).first()).toBeVisible();
    await page.locator(".ll-top").getByRole("link", { name: "Java from zero" }).click();
    if ((await javaHello.getAttribute("aria-expanded")) !== "true") await javaHello.click();
    await page.getByRole("link", { name: "Namaste board at the school gate" }).first().click();
    await expect(page.getByRole("combobox", { name: "Language" })).toHaveValue("java");
  });
});
