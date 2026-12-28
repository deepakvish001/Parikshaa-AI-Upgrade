import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";
import { itemsOf, seedWebSite, type WebSite } from "./web-studio-seed.js";

/**
 * Problems with a server side in Code Studio (docs/content/SERVER-PROBLEM.md), from the console's upload to Accepted: an
 * Express server and a program, of the launch content. The judge is the real one with no root, so with no sandbox here:
 * that has tests of its own (packages/webjudge/src/server/sandbox.test.ts).
 */
const DESK = itemsOf("W7").find((i) => i["slug"] === "web-lost-and-found-desk")!;
const LEDGER = itemsOf("W6").find((i) => i["slug"] === "web-milk-ledger-bill")!;
const shown = (item: Record<string, any>): number => (item["checks"] as { hidden: boolean }[]).filter((c) => !c.hidden).length;
type File = { path: string; content: string };
const filesOf = (item: Record<string, any>, wrong?: string): File[] => {
  const over = [...(item["reference"] as File[]), ...(wrong === undefined ? [] : (item["wrong"] as { id: string; files: File[] }[]).find((w) => w.id === wrong)!.files)];
  return [...new Map(over.map((f) => [f.path, f])).values()];
};

let web: WebSite;
// Playwright gives a page the clipboard, which these write their code through, in Chromium alone; as web-studio.spec.ts.
test.skip(({ browserName }) => browserName !== "chromium", "The judge is the server's, alike for every browser; once is enough.");
test.describe.configure({ mode: "serial" });
test.beforeAll(async ({ request }) => {
  test.setTimeout(240_000);
  web = await seedWebSite(request, ["W6", "W7"], [LEDGER["slug"], DESK["slug"]]);
  await web.turn(request, true);
});
const open = async (page: Page, item: Record<string, any>) => {
  await page.addInitScript(([key, value]) => localStorage.setItem(key!, value!), [`parikshaa.practice.${web.site}.session`, web.token]);
  await page.goto(`/practice/${web.site}/problems/${item["slug"] as string}?learn_v2=1&learn_full=1`);
  await expect(page.locator(".sto")).toBeVisible();
};
const write = async (page: Page, files: File[]) => {
  for (const { path, content } of files) {
    await page.getByRole("tab", { name: path, exact: true }).click();
    await page.getByRole("textbox", { name: `${path}, your code` }).click();
    await page.keyboard.press("ControlOrMeta+a");
    await page.evaluate((t) => navigator.clipboard.writeText(t), content);
    await page.keyboard.press("ControlOrMeta+v");
  }
};
const run = async (page: Page) => page.getByRole("button", { name: "Run", exact: true }).click();
const ALL = "Every check here passes. Submit to have it judged.";

test("an Express server: run, requests of one's own, submit wrong, submit right", async ({ page, context }) => {
  test.setTimeout(150_000);
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await open(page, DESK);
  await run(page);
  await expect(page.locator(".sto-sum")).toHaveText(new RegExp(`^\\d of ${shown(DESK)} checks pass here`), { timeout: 60_000 });
  // One that only a hidden check catches passes here, and not there.
  await write(page, filesOf(DESK, "memory-only"));
  await run(page);
  await expect(page.getByText(ALL)).toBeVisible({ timeout: 60_000 });
  const pane = page.locator(".sto-requests");
  await expect(pane.locator(".sto-seen")).toHaveCount(shown(DESK));
  const first = pane.locator(".sto-seen").first().locator("details").first();
  await first.locator("summary").click();
  await expect(first).toContainText("content-type: application/x-www-form-urlencoded");

  await pane.getByRole("textbox", { name: "Path" }).fill("/nowhere");
  await pane.getByRole("button", { name: "Send another before it" }).click();
  await pane.getByRole("textbox", { name: "Path" }).fill("/items");
  await pane.getByRole("button", { name: "Send", exact: true }).click();
  const own = pane.locator(".sto-seen", { has: page.getByRole("heading", { name: "Your requests" }) });
  await expect(own.locator("summary", { hasText: "/nowhere" })).toContainText("404", { timeout: 60_000 });
  await expect(own.locator("summary", { hasText: "/items" })).toBeVisible();

  const submit = page.getByRole("button", { name: "Submit", exact: true });
  await submit.click();
  await expect(page.getByText("Not accepted yet")).toBeVisible({ timeout: 90_000 });
  for (const c of DESK["checks"] as { hidden: boolean; title: { en: string } }[]) if (c.hidden) await expect(page.locator(".lw-verdict")).not.toContainText(c.title.en);
  await write(page, filesOf(DESK));
  await submit.click();
  await expect(page.locator(".lw-verdict").getByText("Accepted", { exact: true })).toBeVisible({ timeout: 90_000 });
});

test("a program: run, a run of one's own, submit right", async ({ page, context }) => {
  test.setTimeout(120_000);
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await open(page, LEDGER);
  await write(page, filesOf(LEDGER));
  await run(page);
  await expect(page.getByText(ALL)).toBeVisible({ timeout: 60_000 });
  const pane = page.locator(".sto-requests");
  await pane.getByRole("textbox", { name: "Arguments" }).fill("no-such-file.txt");
  await pane.getByRole("button", { name: "Start" }).click();
  const own = pane.locator(".sto-seen", { has: page.getByRole("heading", { name: "Your run" }) });
  await expect(own.locator("summary").first()).toContainText(/no-such-file\.txt\s*exit [1-9]/, { timeout: 60_000 });
  await page.getByRole("button", { name: "Submit", exact: true }).click();
  await expect(page.locator(".lw-verdict").getByText("Accepted", { exact: true })).toBeVisible({ timeout: 90_000 });
});

for (const [name, width, height, dark] of [["laptop-light", 1366, 768, false], ["laptop-dark", 1366, 768, true], ["phone-light", 360, 780, false], ["phone-dark", 360, 780, true]] as const) {
  test(`axe finds nothing serious, and nothing is wider than the screen: ${name}`, async ({ page }) => {
    test.setTimeout(90_000);
    const phone = width < 700;
    const pane = (tab: string) => (phone ? page.getByRole("tablist", { name: /panes/i }).getByRole("tab", { name: tab }).click() : Promise.resolve());
    await page.setViewportSize({ width, height });
    await page.addInitScript((d) => localStorage.setItem("parikshaa.learn.theme", d ? "dark" : "light"), dark);
    await open(page, DESK);
    await pane("Code");
    await run(page);
    await expect(page.locator(".sto-sum").filter({ hasText: /checks pass here|Every check here passes/ })).toBeVisible({ timeout: 60_000 });
    await pane("Requests");
    await page.getByText("Headers and body").click();
    await page.getByRole("button", { name: "Send another before it" }).click();
    await page.locator(".sto-seen summary").first().click();
    await page.addStyleTag({ content: "*, *::before, *::after { animation: none !important; transition: none !important; }" });
    const found = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22a", "wcag22aa"]).analyze();
    expect(found.violations.filter((v) => v.impact === "serious" || v.impact === "critical").map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(" ")).join(", ")}`)).toEqual([]);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
    if (process.env["SHOTS"] !== undefined) await page.screenshot({ path: `${process.env["SHOTS"]}/server-${name}.png` });
  });
}
