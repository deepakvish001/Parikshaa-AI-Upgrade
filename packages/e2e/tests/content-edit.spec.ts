import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";
// The password hash alone: the whole API would load Fastify into the test runner.
import { hashPassword } from "@parikshaa/api/passwords";
import { seedPrepOrganisation } from "../src/database.js";
import { consoleSignIn, turnOnTwoStep } from "./support.js";
// The API's own content fixtures: an MCQ that passes the format's schemas and rules, with a real solver, and its Hinglish.
import { bilingualMcq } from "../../api/src/testing/content-v11-fixtures.js";
import { bundleJson, MANIFEST } from "../../api/src/testing/content-fixtures.js";

/**
 * The console's content manager (TP1 L6: P17, P26, P29a-lite), end to end on a real Postgres: an uploaded MCQ is in the
 * Content list with its languages; its page shows it; the editor changes its English and adds its Hinglish as JSON,
 * checks it and saves a draft, which goes through every gate on the code runner (in-process, E2E_RUNNER=local); the
 * item's page publishes it, and the practice API serves the new words. Once, in Chromium: the gates are the server's.
 */

test.skip(({ browserName }) => browserName !== "chromium", "The gates run on the server, alike for every browser; once is enough.");

const unique = () => Math.random().toString(36).slice(2, 8);

async function seriousOrCritical(page: Page): Promise<string[]> {
  await page.addStyleTag({ content: "*, *::before, *::after { animation: none !important; transition: none !important; }" });
  const result = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22a", "wcag22aa"]).analyze();
  return result.violations
    .filter((v) => v.impact === "serious" || v.impact === "critical")
    .map((v) => `${v.id} (${v.impact}): ${v.help} — ${v.nodes.map((n) => n.target.join(" ")).join(", ")}`);
}

test("an editor finds an item, edits its English and Hinglish, saves a draft through the gates, and a reviewer publishes it", async ({ page, request }) => {
  test.setTimeout(180_000);
  const owner = await seedPrepOrganisation(hashPassword);
  const login = await request.post("/api/auth/login", { data: { email: owner.email, password: owner.password } });
  expect(login.status(), await login.text()).toBe(200);
  const token = (await login.json()).token as string;
  const staff = { authorization: `Bearer ${token}` };
  const slug = `edit-${unique()}`;
  expect((await request.put("/api/practice-admin/site", { headers: staff, data: { slug, title: "Edit College", welcome: "", open: true } })).status()).toBe(200);
  const { recoveryCodes } = await turnOnTwoStep(request, token, owner.password);

  // An MCQ comes in through an upload, as the team's content does, in English only.
  const { translations, ...english } = bilingualMcq();
  const sent = await request.post("/api/practice-admin/content/uploads", { headers: staff, data: { name: "batch.json", file: Buffer.from(bundleJson([english], MANIFEST)).toString("base64") } });
  expect(sent.status(), await sent.text()).toBe(201);
  await expect
    .poll(async () => (await (await request.get(`/api/practice-admin/content/uploads/${(await sent.json()).id}`, { headers: staff })).json()).state, { timeout: 60_000 })
    .toBe("done");

  await consoleSignIn(page, { email: owner.email, password: owner.password }, recoveryCodes[0]!);
  await page.getByRole("navigation", { name: "Account" }).getByRole("button", { name: "Content", exact: true }).click();
  await page.getByRole("tab", { name: "Content", exact: true }).click();

  // The list: the item, its languages (no Hinglish yet, said in words), its state.
  const list = page.getByRole("region", { name: "Content", exact: true });
  await page.getByRole("searchbox", { name: "Search by title or address" }).fill("mangoes");
  const row = list.getByRole("row").filter({ hasText: "Two piles of mangoes" });
  await expect(row).toContainText("Hinglish missing");
  await expect(row).toContainText("Draft");
  expect(await seriousOrCritical(page)).toEqual([]);
  await row.getByRole("button", { name: "Two piles of mangoes" }).click();

  // Its page, then its editor.
  await expect(page.getByRole("heading", { level: 2, name: "Two piles of mangoes" })).toBeVisible();
  expect(await seriousOrCritical(page)).toEqual([]);
  await page.getByRole("button", { name: "Edit", exact: true }).click();
  const base = page.getByLabel("The item in English, as JSON");
  const item = JSON.parse(await base.inputValue()) as Record<string, unknown>;
  await base.fill(JSON.stringify({ ...item, title: "Two piles of ripe mangoes" }, null, 2));
  await page.getByRole("radio", { name: "Hinglish" }).click();
  await page.getByLabel("Its Hinglish, as JSON: translations.hi-Latn").fill(JSON.stringify(translations["hi-Latn"], null, 2));
  await page.getByRole("button", { name: "Check" }).click();
  await expect(page.getByRole("status").filter({ hasText: "find nothing wrong" })).toBeVisible();
  expect(await seriousOrCritical(page)).toEqual([]);
  await page.getByRole("button", { name: "Save draft" }).click();
  const report = page.getByRole("region", { name: /^Report: Edited: Two piles of ripe mangoes/ });
  await expect(report).toContainText("Checked: 1 passed, 0 failed.", { timeout: 120_000 });
  await page.getByRole("button", { name: "Open the item" }).click();

  // The reviewer publishes it from its page; the practice API serves the new words, in both languages.
  await expect(page.getByRole("heading", { level: 2, name: "Two piles of ripe mangoes" })).toBeVisible();
  await page.getByRole("button", { name: "Publish version 1" }).click();
  await expect(page.getByText("Version 1 is live.")).toBeVisible();
  await expect(page.locator(".content-overview")).toContainText("Live");
  await expect(page.locator(".content-overview")).not.toContainText("Hinglish missing");
  const live = await request.get(`/api/practice/${slug}/problems/apt-quant-two-numbers`);
  expect(live.status(), await live.text()).toBe(200);
  expect(JSON.stringify(await live.json())).toContain("Two piles of ripe mangoes");
});
