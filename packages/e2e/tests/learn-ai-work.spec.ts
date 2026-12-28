import AxeBuilder from "@axe-core/playwright";
import { expect, test, type APIRequestContext, type APIResponse, type Page } from "@playwright/test";
import { hashPassword } from "@parikshaa/api/passwords";
import { seedOrganisation } from "../src/database.js";
import { ownAddress, turnOnTwoStep } from "./support.js";

/**
 * Work with AI (row 175) on the real API and the real judge: a drill from the wrong line to the fix, a ticket lab from the
 * plan to its result with the helper's almost right change caught by the tests, the code to read, a lesson, the report.
 * Each page fits 390 and 1440 px, and axe finds nothing serious. `AW_SHOTS=<dir>` keeps a picture of each.
 */

async function ok(res: Promise<APIResponse>, status = 200) {
  const got = await res;
  expect(got.status(), await got.text()).toBe(status);
  return (await got.json()) as Record<string, any>;
}
async function seed(request: APIRequestContext): Promise<{ readonly site: string; readonly token: string }> {
  const name = Math.random().toString(36).slice(2, 8);
  const site = `learn-ai-${name}`;
  const owner = await seedOrganisation(hashPassword, `e2e-learn-ai-${name}`, "Nalanda Institute of Technology");
  const signedIn = await ok(request.post("/api/auth/login", { data: { email: owner.email, password: owner.password } }));
  await turnOnTwoStep(request, signedIn["token"], owner.password);
  const headers = { authorization: `Bearer ${signedIn["token"]}` };
  await ok(request.put("/api/practice-admin/site", { headers, data: { slug: site, title: "Nalanda Practice", welcome: "", open: true } }));
  const { config, version } = await ok(request.get("/api/practice-admin/learn-config", { headers }));
  await ok(request.put("/api/practice-admin/learn-config", { headers, data: { version, config: { ...config, launch: false, screens: config.screens.map((s: { id: string }) => ({ ...s, state: ["ai-track", "practice", "aaj", "courses"].includes(s.id) ? "on" : "off" })) } } }));
  const learner = await ok(request.post(`/api/practice/${site}/signup`, { headers: ownAddress(), data: { name: "Asha Verma", email: `asha.${name}@example.com`, password: "a long enough password" } }), 201);
  return { site, token: learner["token"] };
}

const shots = process.env["AW_SHOTS"];
async function fits(page: Page, name: string) {
  for (const [width, height] of [[390, 844], [1440, 900]] as const) {
    await page.setViewportSize({ width, height });
    await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth), { message: `${name} at ${width}`, timeout: 3000 }).toBeLessThanOrEqual(0);
    await page.addStyleTag({ content: "*, *::before, *::after { animation: none !important; transition: none !important; }" });
    const result = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22a", "wcag22aa"]).analyze();
    expect(result.violations.filter((v) => v.impact === "serious" || v.impact === "critical").map((v) => `${v.id}: ${v.nodes.map((n) => `${n.target.join(" ")} ${n.failureSummary ?? ""}`).join(", ")}`), `${name} at ${width}`).toEqual([]);
    if (shots !== undefined) await page.screenshot({ path: `${shots}/${name}-${width}.png`, fullPage: true });
  }
}

for (const theme of ["dark", "light"] as const) {
  const begin = async (page: Page, request: APIRequestContext) => {
    page.setDefaultTimeout(15_000);
    const { site, token } = await seed(request);
    await page.addInitScript(([key, value, t]) => {
      localStorage.setItem(key!, value!);
      localStorage.setItem("parikshaa.learn.theme", t!);
    }, [`parikshaa.practice.${site}.session`, token, theme]);
    const open = (path: string) => page.goto(`/practice/${site}/${path}?learn_v2=1`);
    return { open, main: page.getByRole("main") };
  };

  test(`Work with AI, ${theme}: the page, a drill, the code to read and a lesson`, async ({ page, request }) => {
    test.setTimeout(120_000);
    const { open, main } = await begin(page, request);
    await open("ai-track");
    await expect(main.getByRole("heading", { level: 1, name: "Work with AI" })).toBeVisible();
    await expect(main.getByRole("link", { name: /^Ticket labs finished 0 of 1$/ })).toBeVisible();
    await fits(page, `home-${theme}`);

    // The drill: a wrong line, the right one, an input it gets right, one it gets wrong, a bad fix, a good one.
    await open("ai-track/drill/first-index");
    await main.getByRole("button", { name: /^Line 2 / }).click();
    await expect(main.getByText("Line 2 is fine.")).toBeVisible();
    await fits(page, `drill-find-${theme}`);
    await main.getByRole("button", { name: /^Line 3 / }).click();
    await main.getByRole("button", { name: "Run both" }).click();
    await expect(main.getByText("The mistake does not show here.")).toBeVisible();
    await main.getByLabel("a A sorted list").fill("[5]");
    await main.getByLabel("target A number").fill("5");
    await main.getByRole("button", { name: "Run both" }).click();
    await expect(main.getByText("a = [5], target = 5")).toBeVisible();
    await main.getByRole("button", { name: "Run 8 tests" }).click();
    await expect(main.getByText("Still wrong for")).toBeVisible();
    await fits(page, `drill-fix-${theme}`);
    await main.getByLabel("Now fix line 3").fill("  while (lo <= hi) {");
    await main.getByRole("button", { name: "Run 8 tests" }).click();
    await expect(main.getByText("All 8 tests pass")).toBeVisible();
    await fits(page, `drill-done-${theme}`);

    // The code to read.
    await open("ai-track/reading");
    await main.getByRole("button", { name: "₹10", exact: true }).click();
    await main.getByRole("button", { name: "Yes, but it should be no" }).click();
    await main.getByRole("button", { name: /^Line 20 / }).click();
    await expect(main.getByText("Line 20 is not it.")).toBeVisible();
    await main.getByRole("button", { name: /^Line 19 / }).click();
    await fits(page, `reading-${theme}`);
    await main.getByRole("textbox", { name: "Your answer" }).fill("The book stays in due, so handing it in again later gives a fine.");
    await main.getByRole("button", { name: "Compare" }).click();
    await expect(main.getByText("You know this class now.")).toBeVisible();

    // A lesson, the course and the two rounds.
    await open("ai-track/lessons/read-a-change");
    await fits(page, `lesson-${theme}`);
    await main.getByRole("button", { name: "Mark read, next" }).click();
    await expect(page).toHaveURL(/ai-track\/lessons\/almost-right/);
    await open("ai-track/course");
    await expect(main.getByRole("link", { name: "Continue" })).toBeVisible();
    await fits(page, `course-${theme}`);
    await open("ai-track/report");
    await expect(main.getByText("1 of 1")).toBeVisible();
    await open("ai-track/rounds");
    await fits(page, `rounds-${theme}`);
    await open("ai-track");
    await expect(main.getByRole("link", { name: /^Lessons read 1 of 18$/ })).toBeVisible();
    await fits(page, `home-done-${theme}`);
  });

  test(`Work with AI, ${theme}: a ticket lab from the plan to its result, and what it says of the learner`, async ({ page, request }) => {
    test.setTimeout(120_000);
    const { open, main } = await begin(page, request);
    await open("ai-track/labs/canteen");
    await fits(page, `lab-tickets-${theme}`);
    await main.getByRole("button", { name: "Write the plan" }).click();
    const start = main.getByRole("button", { name: "Start fixing" });
    await expect(start).toBeDisabled();
    await expect(main.getByText("No example yet.")).toBeVisible();
    await fits(page, `lab-plan-${theme}`);
    await main.getByLabel("Fixed when").nth(2).fill("07:30 UTC shows 1:00 pm");
    await main.getByLabel("Not doing").fill("Double orders already in the database");
    await start.click();
    const status = main.getByRole("region", { name: "Tests" }).getByRole("status");
    const run = async (says: string) => {
      await main.getByRole("button", { name: "Run tests" }).click();
      await expect(status).toHaveText(says, { timeout: 20_000 });
    };
    await run("4 of 9 pass");
    const ask = async (ticket: string) => {
      await main.getByRole("button", { name: ticket, exact: true }).click();
      await main.getByRole("button", { name: "Send" }).click();
    };
    const say = async (word: "Yes, use it" | "No", why: string) => {
      await main.getByLabel("Yes or no, and why?").fill(why);
      await main.getByRole("button", { name: word, exact: true }).click();
      await expect(main.getByText(`You said ${word === "No" ? "no" : "yes"}: ${why}`)).toBeVisible();
    };
    await ask("T-101");
    await say("Yes, use it", "It rounds the usual way now");
    await expect(status).toHaveText("The code changed. Run them again.");
    await run("4 of 9 pass");
    await ask("T-101");
    await say("Yes, use it", "Added first, rounded once");
    await run("5 of 9 pass");
    await ask("T-102");
    await expect(main.getByLabel("The change in OrderButton.jsx")).toBeVisible();
    await fits(page, `lab-fix-${theme}`);
    await say("No", "A second phone can still send it");
    await expect(main.getByLabel("The change in orders.js")).toBeVisible();
    await say("No", "Orders without a key would all be one");
    await expect(main.getByText(/^Good catch/)).toBeVisible();
    await say("Yes, use it", "Only when a key was sent");
    await run("6 of 9 pass");
    await ask("T-103");
    await say("No", "India is 5 h 30 min ahead");
    await say("Yes, use it", "330 minutes, and the day moves too");
    await run("9 of 9 pass");
    await fits(page, `lab-green-${theme}`);
    // By hand, in the editor: the tests are of what was there before.
    await main.getByRole("tab", { name: /^time\.js/ }).click();
    await main.getByRole("textbox", { name: "time.js" }).click();
    await page.keyboard.press("Control+End");
    await page.keyboard.type("// checked by hand");
    await expect(status).toHaveText("The code changed. Run them again.");
    await run("9 of 9 pass");
    await main.getByRole("button", { name: "Explain it" }).click();
    for (const n of [0, 1, 2]) {
      await main.getByRole("textbox", { name: "Your answer" }).nth(n).fill("Three samosas alone round to 38, and one tea to 11.");
      await main.getByRole("button", { name: "Compare with a good answer" }).first().click();
      await main.getByRole("group", { name: "Was this in your answer?" }).nth(n).getByRole("button", { name: n === 1 ? "Partly" : "Yes" }).click();
    }
    await expect(main.getByText("3 of 3 answered")).toBeVisible();
    await fits(page, `lab-explain-${theme}`);
    await main.getByRole("button", { name: "See the result" }).click();
    await expect(main.getByRole("heading", { name: "Read the change before you say yes." })).toBeVisible();
    await expect(main.getByText("9/9")).toBeVisible();
    await fits(page, `lab-result-${theme}`);
    await open("ai-track/report");
    await main.getByRole("button", { name: /^Said no to a change that was wrong/ }).click();
    await expect(main.getByText("Yes: It rounds the usual way now")).toBeVisible();
    await fits(page, `report-${theme}`);
  });
}
