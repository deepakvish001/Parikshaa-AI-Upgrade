import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";
import { seedLearnLaunch } from "./learn-day.js";

/**
 * The roadmap (TP1 L2a; packages/web/src/learn/LearnHub.tsx) on the real API, a site with no catalog of its own: the
 * built-in launch catalog's hub, its headline, its one roadmap's four steps (a language first, then DSA, then
 * competing, then everything in one), the courses S0 and S1 make live as links to their pages (C++ and Java from
 * zero, the two tracks), the DSA and CP courses as dashed cards that open on what their chapters will teach, and where the learner is. The Roadmaps
 * screen is off in launch mode, so the full app is asked for (`?learn_full=1`), and Learn v2 too (`?learn_v2=1`: the
 * e2e build has the flag off, so a fresh browser gets the old Practice app). At a laptop's width and a phone's, axe
 * finds nothing serious or critical. Its images are in learn.visual.ts (`learn-roadmap-*`).
 */
let SITE = "";
let session = "";

test.describe.configure({ mode: "serial" });

test.beforeAll(async ({ request, browserName }) => {
  SITE = `e2e-learn-hub-${browserName}`;
  ({ session } = await seedLearnLaunch(request, { org: SITE, site: SITE, learner: { name: "Meera Iyer", email: `meera@${SITE}.test` } }));
});

async function seriousOrCritical(page: Page): Promise<string[]> {
  await page.addStyleTag({ content: "*, *::before, *::after { animation: none !important; transition: none !important; }" });
  const result = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22a", "wcag22aa"]).analyze();
  return result.violations
    .filter((v) => v.impact === "serious" || v.impact === "critical")
    .map((v) => `${v.id} (${v.impact}): ${v.help} — ${v.nodes.map((n) => n.target.join(" ")).join(", ")}`);
}

for (const [name, viewport] of [
  ["a laptop (1440 px)", { width: 1440, height: 900 }],
  ["a phone (390 px)", { width: 390, height: 844 }],
] as const) {
  test(`the launch hub on ${name}: its steps in order, the live courses to open, the rest with their chapters to see`, async ({ page }) => {
    await page.setViewportSize(viewport);
    await page.addInitScript(([key, value]) => localStorage.setItem(key!, value!), [`parikshaa.practice.${SITE}.session`, session]);
    await page.goto(`/practice/${SITE}/roadmap?learn_v2=1&learn_full=1`);
    await expect(page.getByRole("heading", { level: 1, name: "Roadmap" })).toBeVisible();
    const steps = page.getByRole("list", { name: "Steps" }).locator(":scope > li");
    await expect(steps.locator("h2")).toHaveText(["Step 1: Start with a language", "Step 2: Learn DSA", "Step 3: Compete", "Step 4: Everything in one"]);
    // One roadmap: no tabs.
    await expect(page.getByRole("tablist")).toHaveCount(0);
    // S0 and S1 are published: the language courses open, the learner is at the first step.
    const first = steps.nth(0);
    await expect(first).toHaveAttribute("aria-current", "step");
    await expect(first.getByText("You are here")).toBeVisible();
    await expect(first.getByRole("link", { name: /^C\+\+ from zero/ })).toHaveAttribute("href", `/practice/${SITE}/course/cpp`);
    await expect(first.getByRole("link", { name: /^Java from zero/ })).toBeVisible();
    // DSA and CP have nothing published yet: dashed cards that open on what their chapters will teach.
    await expect(steps.nth(1).getByRole("link", { name: /^DSA in C\+\+.*Lessons coming soon\s*See the chapters$/ })).toHaveAttribute("href", `/practice/${SITE}/course/dsa-cpp`);
    await expect(steps.nth(2).getByRole("link", { name: /^CP in Java.*Lessons coming soon\s*See the chapters$/ })).toBeVisible();
    await expect(steps.nth(3).getByRole("link", { name: /^C\+\+, DSA and CP/ })).toBeVisible();
    expect(await seriousOrCritical(page)).toEqual([]);

    // A course card opens its page, as on the Courses page.
    await first.getByRole("link", { name: /^C\+\+ from zero/ }).click();
    await expect(page).toHaveURL(new RegExp(`/practice/${SITE}/course/cpp$`));
    await expect(page.getByRole("heading", { level: 1, name: "C++ from zero" })).toBeVisible();
  });
}

test("the hub's own address opens it, and an address that is no hub says so", async ({ page }) => {
  await page.goto(`/practice/${SITE}/roadmap/learn?learn_v2=1&learn_full=1`);
  await expect(page.getByRole("heading", { level: 1, name: "Courses" })).toBeVisible();
  // Signed out: the way to sign in that comes back here.
  await expect(page.getByRole("link", { name: "Sign in to keep your progress" })).toHaveAttribute("href", `/practice/${SITE}/signin?next=roadmap`);
  await page.goto(`/practice/${SITE}/roadmap/nope?learn_v2=1`);
  await expect(page.getByRole("heading", { level: 2, name: "No roadmap at this address" })).toBeVisible();
  await expect(page.getByRole("link", { name: "See the roadmaps" })).toHaveAttribute("href", `/practice/${SITE}/roadmap`);
});
