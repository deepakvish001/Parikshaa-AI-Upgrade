import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";
import { seedLaunchImport, seedLearnLaunch } from "./learn-day.js";

/**
 * Learn's launch mode (packages/web/src/learn/launch.ts; owner, 30 Nov 2026)
 * on the real API, flag `learn_v2` on and nothing else asked: a learner sees
 * only Aaj and the DSA + CP course. Aaj is the course (where they are, the
 * next thing, the module's chapters, every stage), the course lays the track
 * out in the curriculum's 13 stages (S1's module, made first, after S0's two),
 * a hidden screen's address opens the course, and `?learn_full=1` shows the
 * full app. At a laptop's width and a phone's, dark and on paper, axe finds
 * nothing serious or critical. Its images are in learn.visual.ts.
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

for (const [name, viewport] of [
  ["a laptop (1440 px)", { width: 1440, height: 900 }],
  ["a phone (390 px)", { width: 390, height: 844 }],
] as const) {
  test(`Aaj and the course on ${name}: the course's order, the next thing, and nothing of the hidden screens`, async ({ page }) => {
    const phone = viewport.width <= 860;
    await page.setViewportSize(viewport);
    await signIn(page);
    await page.goto(`/practice/${SITE}?learn_v2=1`);
    await expect(page.getByRole("heading", { level: 1 })).toContainText("Asha");
    const now = page.getByRole("region", { name: next.title });
    await expect(now.getByText("S0 · First program and first mistakes", { exact: false })).toBeVisible();
    await expect(now.getByRole("link", { name: /Jaari rakho/ })).toHaveAttribute("href", `/practice/${SITE}/problems/${next.slug}`);
    await expect(page.getByRole("region", { name: "Aapka course" }).getByRole("listitem")).toHaveCount(13);
    await expect(page.getByRole("complementary", { name: "Page ke saath" })).toHaveCount(0);
    if (phone) {
      const tabs = page.getByRole("navigation", { name: "Mukhya tabs" });
      await expect(tabs.getByRole("link")).toHaveText(["Aaj", "Course"]);
      for (const tab of await tabs.locator("a, button").all()) expect((await tab.boundingBox())?.height ?? 0).toBeGreaterThanOrEqual(40);
    } else {
      await expect(page.getByRole("navigation", { name: "Learn menu" }).getByRole("listitem")).toHaveCount(2);
    }
    expect(await seriousOrCritical(page)).toEqual([]);

    // The course, reached as a learner would: S0 open with its two modules in order, S1 after it, S2 on its way.
    if (phone) await page.getByRole("navigation", { name: "Mukhya tabs" }).getByRole("link", { name: "Course" }).click();
    else await page.getByRole("navigation", { name: "Learn menu" }).getByRole("link", { name: "DSA + CP course" }).click();
    await expect(page).toHaveURL(new RegExp(`/practice/${SITE}/course$`));
    await expect(page.getByRole("heading", { level: 1, name: "DSA + competitive programming" })).toBeVisible();
    await expect(page.getByRole("button", { name: /^S0 / })).toHaveAttribute("aria-expanded", "true");
    await expect(page.getByRole("heading", { level: 3 })).toHaveText(["How to learn", "First program and first mistakes"]);
    await expect(page.getByRole("button", { name: /^S1 / })).toHaveAttribute("aria-expanded", "false");
    await expect(page.getByRole("heading", { level: 2, name: /^S2 / })).toContainText("Jald aa raha");
    await expect(page.getByRole("link", { name: "Two lines of hello" }).first()).toBeVisible();
    expect(await seriousOrCritical(page)).toEqual([]);

    // On paper too.
    await page.getByRole("button", { name: "Aur vikalp" }).click();
    await page.getByRole("menuitem", { name: "Kaagaz (light)" }).click();
    await expect.poll(() => page.evaluate(() => document.documentElement.dataset["theme"])).toBe("light");
    expect(await seriousOrCritical(page)).toEqual([]);

    // A lesson opens in the reader, with the way back to the course.
    await page.getByRole("link", { name: "Hello world in the Studio" }).click();
    await expect(page.getByRole("heading", { level: 1, name: "Hello world in the Studio" })).toBeVisible();
    await page.getByRole("link", { name: "DSA + competitive programming" }).click();
    await expect(page).toHaveURL(new RegExp(`/practice/${SITE}/course$`));
  });
}

test("a hidden screen's address opens the course; ?learn_full=1 shows every screen and is kept, ?learn_full=0 goes back", async ({ page }) => {
  await signIn(page);
  await page.goto(`/practice/${SITE}/plan?learn_v2=1`);
  await expect(page.getByRole("heading", { level: 1, name: "DSA + competitive programming" })).toBeVisible();
  await expect(page).toHaveURL(new RegExp(`/practice/${SITE}/course\\?learn_v2=1$`));

  await page.goto(`/practice/${SITE}/plan?learn_full=1`);
  await expect(page.getByRole("heading", { level: 1, name: "Mera plan" })).toBeVisible();
  await expect(page.getByRole("navigation", { name: "Learn menu" }).getByRole("link", { name: "DSA sheet" })).toBeVisible();
  await page.goto(`/practice/${SITE}/sheet`);
  await expect(page.getByRole("navigation", { name: "Learn menu" }).getByRole("link", { name: "DSA sheet" })).toHaveAttribute("aria-current", "page");

  await page.goto(`/practice/${SITE}/sheet?learn_full=0`);
  await expect(page).toHaveURL(new RegExp(`/practice/${SITE}/course\\?learn_full=0$`));
  await expect(page.getByRole("navigation", { name: "Learn menu" }).getByRole("listitem")).toHaveCount(2);
});

/**
 * The whole path once, on the real content: content/launch/S0 put on a site
 * by the import CLI the "Content import (VM)" workflow runs (seedLaunchImport),
 * then Learn in launch mode on it. Only Aaj and the course are offered, the
 * course lists S0's two modules and its five chapters (each lesson with its
 * problems), the later stages are on their way, a lesson opens in the reader
 * and a problem in the workspace.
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

  test("Learn offers only Aaj and the course, the course lists S0's chapters, a lesson and a problem open", async ({ page }) => {
    expect(imported.report).toMatch(/^S0: (\d+) items: \1 passed, 0 skipped \(same version\), 0 failed; \1 live$/m);
    await page.addInitScript(([key, value]) => localStorage.setItem(key!, value!), [`parikshaa.practice.${site}.session`, imported.session]);
    await page.goto(`/practice/${site}?learn_v2=1`);
    await expect(page.getByRole("heading", { level: 1 })).toContainText("Ravi");
    await expect(page.getByRole("navigation", { name: "Learn menu" }).getByRole("listitem")).toHaveCount(2);

    await page.getByRole("navigation", { name: "Learn menu" }).getByRole("link", { name: "DSA + CP course" }).click();
    await expect(page).toHaveURL(new RegExp(`/practice/${site}/course$`));
    await expect(page.getByRole("heading", { level: 1, name: "DSA + competitive programming" })).toBeVisible();
    await expect(page.getByRole("button", { name: /^S0 / })).toHaveAttribute("aria-expanded", "true");
    await expect(page.getByRole("heading", { level: 3 })).toHaveText(["How to learn", "First program and first mistakes"]);
    for (const lesson of [
      "How to learn coding: a little every day, learn from mistakes, pick C++ or Java",
      "What is a program: algorithm, compiler, JVM and judge",
      "Your first program in the Studio: Hello",
      "Errors are friends: compile error, runtime error, wrong answer",
      "The output rule: spaces, newlines, exactly the same",
    ]) {
      await expect(page.getByRole("link", { name: lesson }).first()).toBeVisible();
    }
    await expect(page.getByRole("heading", { level: 2, name: /^S1 / })).toContainText("Jald aa raha");
    expect(await seriousOrCritical(page)).toEqual([]);

    // A lesson opens in the reader, with the way back to the course.
    await page.getByRole("link", { name: "What is a program: algorithm, compiler, JVM and judge" }).first().click();
    await expect(page.getByRole("heading", { level: 1, name: "What is a program: algorithm, compiler, JVM and judge" })).toBeVisible();
    await page.getByRole("link", { name: "DSA + competitive programming" }).click();
    await expect(page).toHaveURL(new RegExp(`/practice/${site}/course$`));

    // A chapter's problems open under its lesson, and a problem opens in the workspace beside the editor.
    const problems = page.getByRole("button", { name: /^Problems \d+\/\d+ , Your first program in the Studio: Hello$/ });
    await problems.click();
    await expect(problems).toHaveAttribute("aria-expanded", "true");
    await page.getByRole("link", { name: "Namaste board at the school gate" }).first().click();
    await expect(page).toHaveURL(new RegExp(`/practice/${site}/problems/namaste-board$`));
    await expect(page.getByRole("heading", { level: 1, name: "Namaste board at the school gate" })).toBeVisible();
    await expect(page.getByRole("textbox", { name: "Aapka code" })).toBeVisible();
  });
});
