import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";
import { verifyLearner } from "../src/database.js";
import { answerOf, hurryRun, seedProjects, wrongOf } from "./learn-projects-seed.js";
import { ownAddress } from "./support.js";
import { pasteOver } from "./web-studio-seed.js";

/**
 * Projects (docs/learn/PROJECTS-PLAN.md; packages/web/src/learn/projects) on the real API, database and judge, the last
 * without its sandbox, which has tests of its own: found in the side bar, Seat Hold started, run, submitted with an
 * answer only the hidden checks catch, then a right one, its time lengthened and run out, gone on with late, ended,
 * explained, and our answer read. At a laptop's width and a phone's, in both themes, axe finding nothing serious.
 */
let SITE = "";
test.describe.configure({ mode: "serial" });
test.setTimeout(180_000);
test.use({ serviceWorkers: "block" });
test.beforeAll(async ({ request, browserName }) => {
  SITE = `e2e-proj-${browserName}`;
  await seedProjects(request, SITE);
});

const shots = process.env["PROJECT_SHOTS"];
async function sound(page: Page, name: string, tag: string) {
  await page.addStyleTag({ content: "*, *::before, *::after { animation: none !important; transition: none !important; }" });
  const result = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22a", "wcag22aa"]).analyze();
  expect(result.violations.filter((v) => v.impact === "serious" || v.impact === "critical").map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(" ")).join(", ")}`), name).toEqual([]);
  expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth), `${name}: past the edge`).toBeLessThanOrEqual(0);
  if (shots !== undefined) await page.screenshot({ path: `${shots}/${tag}-${name}.png`, fullPage: !name.startsWith("work") });
}

/** A learner signed in on this browser, without going through the form (learn-account.spec.ts does). */
async function signedIn(page: Page, email: string): Promise<void> {
  const made = (await (await page.request.post(`/api/practice/${SITE}/signup`, { headers: ownAddress(), data: { name: "Asha Rao", email, password: "a long enough password" } })).json()) as { token: string };
  await verifyLearner(SITE, email);
  await page.addInitScript(([site, token]) => localStorage.setItem(`parikshaa.practice.${site}.session`, token!), [SITE, made.token]);
}

for (const [tag, width, height, theme, language, file] of [
  ["laptop-light", 1440, 900, "light", "node", "seats.js"],
  ["phone-dark", 390, 844, "dark", "python", "seats.py"],
] as const) {
  test(`a project from the list to its result: ${tag}`, async ({ page }) => {
    const phone = width <= 860;
    await page.setViewportSize({ width, height });
    await page.addInitScript((t) => localStorage.setItem("parikshaa.learn.theme", t), theme);
    await signedIn(page, `asha.${width}@${SITE}.test`);
    const main = page.getByRole("main");
    const pane = async (name: string) => (phone ? page.getByRole("tab", { name, exact: true }).click() : undefined);

    await page.goto(`/practice/${SITE}/build?learn_v2=1`);
    const card = page.getByRole("link", { name: /Seat Hold/ });
    await expect(card).toContainText("45 min");
    if (!phone) await expect(page.getByRole("navigation", { name: "Learn" }).getByRole("link", { name: "Projects" })).toBeVisible();
    await sound(page, "list", tag);
    await card.click();
    await expect(page.getByRole("heading", { level: 1, name: "Seat Hold" })).toBeVisible();
    await expect(main).toContainText("6 you can see, 7 hidden");
    await sound(page, "page", tag);

    // The start, in the language chosen; the tour once.
    await page.getByRole("button", { name: "Start", exact: true }).click();
    const dialog = page.getByRole("dialog");
    await dialog.getByRole("radio", { name: language === "node" ? "Node.js" : "Python" }).check();
    await expect(dialog).toContainText("3 of today's 3 runs are left.");
    await sound(page, "start", tag);
    await dialog.getByRole("button", { name: "Start", exact: true }).click();
    await page.getByRole("button", { name: "Next" }).click();
    await page.getByRole("button", { name: "Next" }).click();
    await page.getByRole("button", { name: "Open the project" }).click();
    await expect(page.getByRole("region", { name: "README.md" })).toContainText(file);
    const timer = page.getByRole("timer", { name: "Time left" });
    await expect(timer).toHaveText(/^4[45]:\d\d$/);
    await sound(page, "work-readme", tag);

    // An answer that keeps the paid seats in memory alone passes every check that is shown, and not the hidden ones.
    await page.getByRole("button", { name: file }).click();
    const editor = page.getByRole("textbox", { name: `${file}, your code` });
    await pasteOver(page, editor, wrongOf(language, "memory-only"));
    await expect(page.getByText("Saved", { exact: true })).toBeVisible();
    await page.getByRole("button", { name: "Run", exact: true }).click();
    await expect(page.getByText("Every check here passes.")).toBeVisible({ timeout: 60_000 });
    await sound(page, "work-checks", tag);
    await page.getByRole("tab", { name: "Requests" }).click();
    await expect(page.locator(".sto-requests")).toContainText("/seats");
    await sound(page, "work-requests", tag);
    await page.getByRole("button", { name: "Submit", exact: true }).click();
    await expect(page.locator(".pr-score > b")).toHaveText("85", { timeout: 90_000 });
    await expect(page.locator(".pr-groups")).toContainText("Hidden");
    await sound(page, "work-points", tag);

    // A page read again is as it was left, its clock too.
    await page.reload();
    await expect(timer).toHaveText(/^4[0-4]:\d\d$/);
    await page.getByRole("button", { name: "Add 15 minutes, 3 left" }).click();
    await expect(timer).toHaveText(/^5\d:\d\d$/);
    await page.getByRole("button", { name: file }).click();
    await pasteOver(page, editor, answerOf(language));
    await expect(page.getByText("Saved", { exact: true })).toBeVisible();
    await page.getByRole("button", { name: /^Changes in/ }).click();
    await expect(page.getByRole("region", { name: "What you changed" })).toContainText(file);
    await sound(page, "work-changes", tag);

    // The time runs out: what was there is sent, and is right.
    const run = page.url().split("/").at(-1)!;
    await hurryRun(SITE, run, 6);
    await page.reload();
    const over = page.getByRole("dialog", { name: "Time is over" });
    await expect(over).toBeVisible({ timeout: 30_000 });
    await over.getByRole("button", { name: "Go on" }).click();
    await expect(main).toContainText("No clock");
    await pane("Checks");
    await page.getByRole("tab", { name: "Points" }).click();
    await expect(page.locator(".pr-score > b")).toHaveText("100", { timeout: 90_000 });
    await pane("Hints");
    await page.getByRole("button", { name: "Show a hint" }).first().click();
    await sound(page, "work-hints", tag);
    await page.getByRole("button", { name: "End", exact: true }).click();
    await page.getByRole("button", { name: "End it" }).click();

    // The result, in the learner's own words, and our answer.
    await expect(page.getByRole("heading", { level: 1, name: "All 100 points" })).toBeVisible();
    await page.getByRole("textbox").first().fill("The look and the hold are done together, with nothing between them.");
    await page.getByRole("button", { name: "Compare with a good answer" }).first().click();
    await expect(main).toContainText("A good answer");
    await page.getByRole("button", { name: "Partly" }).click();
    await expect(page.getByRole("button", { name: "Partly" })).toHaveAttribute("aria-pressed", "true");
    await page.getByRole("button", { name: "Show our answer" }).click();
    await expect(page.getByRole("group", { name: `Our ${file}` })).toBeVisible();
    await sound(page, "result", tag);
    await page.goto(`/practice/${SITE}/build`);
    await expect(card).toContainText("100 points");
    // The workspace of a run that is over leads to its result.
    await page.goto(`/practice/${SITE}/build/work/${run}`);
    await expect(page).toHaveURL(new RegExp(`/build/run/${run}$`));
  });
}
