import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";
import { verifyLearner } from "../src/database.js";
import { answerOf, seedProjects } from "./learn-projects-seed.js";
import { ownAddress } from "./support.js";
import { pasteOver } from "./web-studio-seed.js";

/**
 * Sahayak in a project's workspace (docs/learn/PROJECTS-PLAN.md §7) on the real API, database and judge, its model
 * scripted (api fake-model.ts): asked for a change, which waits; rejected with a reason, asked again, accepted, and then
 * true in the file and at the judge; a question answered; and the result marked as made with it. At a laptop's width and
 * a phone's, in both themes, axe finding nothing serious.
 */
let SITE = "";
test.describe.configure({ mode: "serial" });
test.setTimeout(150_000);
test.use({ serviceWorkers: "block" });
test.beforeAll(async ({ request, browserName }) => {
  SITE = `e2e-projai-${browserName}`;
  await seedProjects(request, SITE, { sahayak: true });
});

const shots = process.env["PROJECT_SHOTS"];
async function sound(page: Page, name: string, tag: string) {
  await page.addStyleTag({ content: "*, *::before, *::after { animation: none !important; transition: none !important; }" });
  const result = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22a", "wcag22aa"]).analyze();
  expect(result.violations.filter((v) => v.impact === "serious" || v.impact === "critical").map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(" ")).join(", ")}`), name).toEqual([]);
  expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth), `${name}: past the edge`).toBeLessThanOrEqual(0);
  if (shots !== undefined) await page.screenshot({ path: `${shots}/${tag}-${name}.png` });
}

for (const [tag, width, height, theme, language, file] of [
  ["laptop-light", 1440, 900, "light", "node", "seats.js"],
  ["laptop-dark", 1280, 800, "dark", "node", "seats.js"],
  ["phone-light", 390, 844, "light", "python", "seats.py"],
  ["phone-dark", 390, 844, "dark", "python", "seats.py"],
] as const) {
  test(`Sahayak suggests and the learner decides: ${tag}`, async ({ page }) => {
    const phone = width <= 860;
    await page.setViewportSize({ width, height });
    await page.addInitScript((t) => localStorage.setItem("parikshaa.learn.theme", t), theme);
    const email = `asha.${tag}@${SITE}.test`;
    const { token } = (await (await page.request.post(`/api/practice/${SITE}/signup`, { headers: ownAddress(), data: { name: "Asha Rao", email, password: "a long enough password" } })).json()) as { token: string };
    await verifyLearner(SITE, email);
    await page.addInitScript(([site, t]) => localStorage.setItem(`parikshaa.practice.${site}.session`, t!), [SITE, token]);
    const pane = async (name: string) => (phone ? page.getByRole("tab", { name, exact: true }).click() : undefined);

    await page.goto(`/practice/${SITE}/build/seat-hold?learn_v2=1`);
    await page.getByRole("button", { name: "Start", exact: true }).click();
    const dialog = page.getByRole("dialog");
    await dialog.getByRole("radio", { name: language === "node" ? "Node.js" : "Python" }).check();
    await dialog.getByRole("button", { name: "Start", exact: true }).click();
    for (let i = 0; i < 3; i++) await page.getByRole("button", { name: "Next", exact: true }).click();
    await expect(page.getByRole("dialog")).toContainText("Sahayak suggests, you decide");
    await page.getByRole("button", { name: "Open the project" }).click();

    await pane("Sahayak");
    const talk = page.getByRole("log", { name: "Talk with Sahayak" });
    await expect(talk).toContainText("I cannot see the hidden checks");
    await expect(page.getByText("40 messages left")).toBeVisible();
    await sound(page, "ai-start", tag);
    const ask = async (text: string) => {
      await page.getByRole("textbox", { name: "Ask Sahayak" }).fill(text);
      await page.getByRole("button", { name: "Send" }).click();
    };
    const waiting = page.getByRole("region", { name: `Change to ${file}` }).last();
    const why = page.getByRole("textbox", { name: "Yes or no, and why?" });

    // A change waits: nothing else is asked, and the file is as it was.
    await ask("A held seat must not be in the free list");
    await expect(page.getByRole("button", { name: "Accept" })).toBeDisabled({ timeout: 60_000 });
    await expect(talk).toContainText(/Ran the checks: \d of 6 passed/);
    await expect(waiting.locator(".pr-add").first()).toBeVisible();
    await why.fill("I want to try it myself first");
    await sound(page, "ai-change", tag);
    await page.getByRole("button", { name: "Reject" }).click();
    await expect(waiting).toContainText("You said no: I want to try it myself first");

    // Asked again and accepted, it is in the file, and the judge sees it.
    await ask("Show me that change again");
    await why.fill("A hold is what takes a seat off the list", { timeout: 60_000 });
    await page.getByRole("button", { name: "Accept" }).click();
    await expect(waiting).toContainText("You said yes");
    await expect(page.getByText("38 messages left")).toBeVisible();
    await sound(page, "ai-accepted", tag);
    await pane("Code");
    const editor = page.getByRole("textbox", { name: `${file}, your code` });
    await expect(editor).toContainText("held");
    await page.getByRole("button", { name: "Run", exact: true }).click();
    await expect(page.locator(".lw-console").getByText("A held seat is not in the free list")).toBeVisible({ timeout: 60_000 });

    await pane("Sahayak");
    await page.getByRole("button", { name: "Why does a check fail?" }).click();
    await page.getByRole("button", { name: "Send" }).click();
    await expect(talk).toContainText("Look at what free returns.", { timeout: 60_000 });
    // The talk is the run's: read again, it is all there.
    await page.reload();
    await pane("Sahayak");
    await expect(talk).toContainText("You said yes: A hold is what takes a seat off the list");
    await expect(page.getByText("37 messages left")).toBeVisible();

    await pane("Code");
    await page.getByRole("button", { name: file }).click();
    await pasteOver(page, editor, answerOf(language));
    await expect(page.getByText("Saved", { exact: true })).toBeVisible();
    await page.getByRole("button", { name: "Submit", exact: true }).click();
    await expect(page.locator(".pr-score > b")).toHaveText("100", { timeout: 90_000 });
    await pane("Sahayak");
    await expect(page.getByText("Sahayak is closed now.")).toBeVisible();
    await page.getByRole("button", { name: "End", exact: true }).click();
    await page.getByRole("button", { name: "End it" }).click();
    await expect(page.getByRole("heading", { level: 1, name: "All 100 points" })).toBeVisible();
    await expect(page.getByRole("main")).toContainText(", with AI");
    await expect(page.getByRole("region", { name: "How you worked" })).toContainText("1 accepted, 1 rejected");
    await sound(page, "ai-result", tag);
  });
}
