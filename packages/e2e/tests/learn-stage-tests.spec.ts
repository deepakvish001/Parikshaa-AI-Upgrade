import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";
import { verifyLearner } from "../src/database.js";
import { SUM_SOLUTION, SUM_WRONG } from "../src/contest-seed.js";
import { CONTESTS, hurry, seedStageTest, SETS, slugOf, TEST } from "./learn-stage-tests-seed.js";
import { ownAddress } from "./support.js";

/**
 * A stage test (P44, P45; packages/web/src/learn/LearnStageTests.tsx) on the real API, database and judge: found at the
 * end of its stage on the course's page, started, a problem solved and one missed in the workspace under the server's
 * clock with everything a test closes left out, the clock kept over a reload, finished, the result with its editorials
 * and what to go over again; the retake with other problems, ended by its own time; and a reserved problem found
 * nowhere else. Then a practice contest, from its list on the Contests page to its result and the same set again. At a
 * laptop's width and two phones', axe finding nothing serious.
 */
let SITE = "";
test.describe.configure({ mode: "serial" });
test.setTimeout(120_000);
// The production build's service worker would answer some reads itself.
test.use({ serviceWorkers: "block" });

test.beforeAll(async ({ request, browserName }) => {
  SITE = `e2e-stage-${browserName}`;
  await seedStageTest(request, SITE);
});

const shots = process.env["STAGE_TEST_SHOTS"];
async function sound(page: Page, name: string, width: number) {
  await page.addStyleTag({ content: "*, *::before, *::after { animation: none !important; transition: none !important; }" });
  const result = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22a", "wcag22aa"]).analyze();
  expect(result.violations.filter((v) => v.impact === "serious" || v.impact === "critical").map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(" ")).join(", ")}`), name).toEqual([]);
  expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth), `${name}: past the edge`).toBeLessThanOrEqual(0);
  if (shots !== undefined) await page.screenshot({ path: `${shots}/${name}-${width}.png`, fullPage: true });
}

/** A learner signed in on this browser, without going through the form (learn-account.spec.ts does). */
async function signedIn(page: Page, email: string): Promise<string> {
  const made = (await (await page.request.post(`/api/practice/${SITE}/signup`, { headers: ownAddress(), data: { name: "Asha Rao", email, password: "a long enough password" } })).json()) as { token: string };
  await verifyLearner(SITE, email);
  await page.addInitScript(([site, token]) => localStorage.setItem(`parikshaa.practice.${site}.session`, token!), [SITE, made.token]);
  return made.token;
}

async function solve(page: Page, title: string, source: string, verdict: string, phone: boolean, bar = "Your stage test") {
  await page.getByRole("link", { name: title }).click();
  await expect(page.getByRole("region", { name: bar })).toBeVisible();
  if (phone) await page.getByRole("tab", { name: "Code", exact: true }).click();
  const editor = page.getByRole("textbox", { name: "Your code" });
  // The editor itself, not the plain box that stands in until its code is here.
  await expect(page.locator(".cm-content")).toBeVisible();
  await editor.click();
  await page.keyboard.press("ControlOrMeta+A");
  await page.keyboard.press("Delete");
  await page.keyboard.insertText(source);
  await page.getByRole("button", { name: "Submit", exact: true }).click();
  await expect(page.locator(".lw-v-title")).toHaveText(verdict, { timeout: 30_000 });
}

for (const [width, height, theme] of [
  [1440, 900, "dark"],
  [390, 844, "dark"],
  [320, 640, "light"],
] as const) {
  test(`taken, finished and retaken at ${width} px`, async ({ page }) => {
    const phone = width <= 860;
    await page.setViewportSize({ width, height });
    await page.addInitScript((t) => localStorage.setItem("parikshaa.learn.theme", t), theme);
    const token = await signedIn(page, `asha.${width}@${SITE}.test`);
    const main = page.getByRole("main");

    // The way in: at the end of the stage on the course's page, in the launch settings.
    await page.goto(`/practice/${SITE}/course/track-cpp?learn_v2=1`);
    const row = page.getByRole("link", { name: new RegExp(TEST.title) });
    await expect(row).toContainText("45 min · 3 problems · 2 to pass");
    await expect(row).toContainText("Not tried");
    await sound(page, "course", width);
    await row.click();
    await expect(page.getByRole("heading", { level: 1, name: TEST.title })).toBeVisible();
    await expect(main).toContainText("cannot be paused");
    await sound(page, "start", width);

    // The start: the first set, on the server's clock, which a reload does not touch.
    await page.getByRole("button", { name: "Start the test: 45 min" }).click();
    await expect(page.getByRole("heading", { level: 2, name: "3 problems" })).toBeVisible();
    for (const title of SETS[0]) await expect(main).toContainText(title);
    const timer = page.getByRole("timer", { name: "Time left" });
    await expect(timer).toHaveText(/^4[45]:\d\d$/);
    await page.reload();
    await expect(timer).toHaveText(/^44:\d\d$/);
    const attempt = page.url().split("/").at(-1)!;
    // While it runs: no editorial, by the page or by the API.
    const own = { headers: { authorization: `Bearer ${token}` } };
    const during = await (await page.request.get(`/api/practice/${SITE}/stage-tests/attempts/${attempt}/problems/${slugOf(SETS[0][0])}`, own)).json();
    expect([during.editorial, during.hints, during.tags]).toEqual([null, [], []]);

    // One solved and one missed.
    await solve(page, SETS[0][0], SUM_SOLUTION, "Accepted", phone);
    await expect(page.getByRole("button", { name: /Sahayak|Guide me|Read the editorial/ })).toHaveCount(0);
    await sound(page, "problem", width);
    await page.getByRole("link", { name: "All problems" }).click();
    await expect(page.getByRole("link", { name: SETS[0][0] })).toContainText("Solved after");
    await solve(page, SETS[0][1], SUM_WRONG, "Wrong answer", phone);
    await page.getByRole("link", { name: "All problems" }).click();
    await expect(page.getByRole("link", { name: SETS[0][1] })).toContainText("Wrong answer · 1 try");
    await sound(page, "running", width);
    // Elsewhere in Learn: the test's clock, and the way back.
    await page.goto(`/practice/${SITE}/courses`);
    const line = page.getByRole("region", { name: "Your stage test" });
    await expect(line).toContainText(`Test running: ${TEST.title}`);
    await sound(page, "elsewhere", width);
    await line.getByRole("link", { name: "Back to the test" }).click();

    await page.getByRole("button", { name: "Finish test" }).click();
    const dialog = page.getByRole("dialog", { name: "Finish the test?" });
    await expect(dialog).toContainText("2 problems are not solved yet.");
    await sound(page, "finish", width);
    await dialog.getByRole("button", { name: "Finish now" }).click();

    // The result: a miss, its problems and editorials, and what to go over again.
    await expect(page.getByRole("heading", { level: 1, name: "Not passed yet" })).toBeVisible();
    await expect(main).toContainText("You solved 1 of 3; 2 were needed.");
    const repair = page.getByRole("region", { name: "Go over these first" });
    await expect(repair.getByRole("heading", { level: 3, name: "Your first program" })).toBeVisible();
    await expect(repair.getByRole("link", { name: "Sum of two" })).toHaveAttribute("href", `/practice/${SITE}/problems/sum-of-two`);
    await sound(page, "result", width);
    await page.getByRole("link", { name: `Editorial: ${SETS[0][1]}` }).click();
    await expect(page.getByRole("heading", { level: 1, name: SETS[0][1] })).toBeVisible();
    await expect(main).toContainText("Print the sum of two numbers.");
    await sound(page, "editorial", width);
    await page.getByRole("link", { name: "Back to the problem" }).click();
    await expect(page.getByRole("region", { name: "Your stage test" })).toContainText("Test over");
    await expect(page.getByRole("button", { name: "Submit", exact: true })).toHaveCount(0);
    await page.getByRole("link", { name: "Back to the result" }).click();

    // The retake: other problems, and this one ends when its time is up.
    await page.getByRole("link", { name: "Retake with new problems" }).click();
    await expect(main).toContainText("This try has other problems than your last one.");
    await page.getByRole("button", { name: /Start the test/ }).click();
    for (const title of SETS[1]) await expect(page.getByRole("link", { name: title })).toBeVisible();
    for (const title of SETS[0]) await expect(page.getByText(title)).toHaveCount(0);
    await expect(page).not.toHaveURL(new RegExp(attempt));
    await hurry(SITE, page.url().split("/").at(-1)!, 12);
    await page.reload();
    await expect(main).toContainText("under 10 min left");
    await sound(page, "last-minutes", width);
    await expect(page.getByText("Time is up, so the test ended by itself. Here is your result.")).toBeVisible({ timeout: 20_000 });
    await expect(main).toContainText("You solved 0 of 3");

    // The list keeps the best of the two.
    await page.goto(`/practice/${SITE}/stage-tests`);
    await expect(page.getByRole("link", { name: new RegExp(TEST.title) })).toContainText("Try again · best 1 of 3");
    await sound(page, "list", width);

    // The full app's Practice leads there too.
    await page.goto(`/practice/${SITE}/practice?learn_full=1`);
    await expect(main.getByRole("link", { name: "Stage tests" })).toHaveAttribute("href", `/practice/${SITE}/stage-tests`);
    await sound(page, "practice", width);

    // A reserved problem, solved in a test, is found nowhere else.
    const problem = await page.request.get(`/api/practice/${SITE}/problems/${slugOf(SETS[0][0])}`, own);
    expect(problem.status()).toBe(404);
    for (const path of ["problems", "progress", "home"]) expect(await (await page.request.get(`/api/practice/${SITE}/${path}`, own)).text(), path).not.toContain(slugOf(SETS[0][0]));
    await page.goto(`/practice/${SITE}/problems/${slugOf(SETS[0][0])}`);
    await expect(page.getByText("No problem at this address")).toBeVisible();
  });
}

for (const [width, height] of [
  [1440, 900],
  [390, 844],
] as const) {
  test(`a practice contest from its list to its result at ${width} px`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    await signedIn(page, `bala.${width}@${SITE}.test`);
    const main = page.getByRole("main");
    const [contest, , , team] = CONTESTS;
    await page.goto(`/practice/${SITE}/contests?learn_v2=1`);
    const part = page.getByRole("region", { name: "Practice contests" });
    await expect(part.getByRole("heading", { level: 3 })).toHaveCount(3);
    await expect(part.getByRole("listitem").filter({ hasText: contest.title })).toContainText("1 h 30 min · 3 problems");
    await expect(part).not.toContainText(TEST.title);
    await sound(page, "contests-new", width);
    await part.getByRole("link", { name: `Start: ${team.title}` }).click();
    await expect(main).toContainText("Made for a team of three on one computer. You can also take it alone.");
    await sound(page, "contest-team-start", width);
    await page.getByRole("link", { name: "See every contest" }).click();
    await part.getByRole("link", { name: `Start: ${contest.title}` }).click();
    await expect(main).toContainText("with the same problems");
    await sound(page, "contest-start", width);

    await page.getByRole("button", { name: "Start the contest: 1 h 30 min" }).click();
    await solve(page, SETS[0][0], SUM_SOLUTION, "Accepted", width <= 860, "Your contest");
    await page.getByRole("link", { name: "All problems" }).click();
    await expect(main).toContainText("1 solved · 2 to aim for");
    await sound(page, "contest-running", width);
    await page.goto(`/practice/${SITE}/contests`);
    await expect(part.getByRole("listitem").filter({ hasText: contest.title })).toContainText("Running, 1 h 30 min left");
    await sound(page, "contests-running", width);
    await part.getByRole("link", { name: `Go on: ${contest.title}` }).click();
    await page.getByRole("button", { name: "Finish contest" }).click();
    await page.getByRole("dialog", { name: "Finish the contest?" }).getByRole("button", { name: "Finish now" }).click();
    await expect(page.getByRole("heading", { level: 1, name: "You solved 1 of 3" })).toBeVisible();
    await expect(page.getByRole("region", { name: "Go over these first" })).toBeVisible();
    await sound(page, "contest-result", width);

    await page.getByRole("link", { name: "See every contest" }).click();
    await expect(part.getByRole("listitem").filter({ hasText: contest.title })).toContainText("Best 1 of 3");
    await expect(part.getByRole("link", { name: `See result: ${contest.title}` })).toBeVisible();
    await sound(page, "contests-taken", width);
    await part.getByRole("link", { name: contest.title, exact: true }).click();
    await expect(main).toContainText("This try has the same problems as the one before.");
    await page.getByRole("button", { name: /Start the contest/ }).click();
    for (const title of SETS[0]) await expect(page.getByRole("link", { name: title })).toBeVisible();
  });
}
