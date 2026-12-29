import { createHash } from "node:crypto";
import { expect, test, type APIRequestContext, type Page } from "@playwright/test";
import { local, OWNER, readyToBegin, seedSitting, submitAttempt } from "./support.js";

/**
 * Row 108 in a real browser: a test turned on for Safe Exam Browser in the
 * console, a candidate's link in an ordinary browser, and the test sat in
 * SEB. SEB itself is stood in for by its JavaScript API with the
 * Configuration Key of the very file the server gave: the page must find its
 * own way from there. A real SEB on Windows and a Mac is a person's to try
 * (docs/hire/lanes/L6.md).
 */

type Value = string | number | boolean | Value[] | { [key: string]: Value };

/** A property list, as SEB reads it. */
function settingsOf(file: string): { [key: string]: Value } {
  const tokens = [...file.slice(file.indexOf("<dict>")).matchAll(/<(dict|array)>|<\/(dict|array)>|<(key|string|integer)>([^<]*)<\/\3>|<(true|false)\/>/g)];
  let at = 0;
  const read = (): Value => {
    const t = tokens[at++]!;
    if (t[5] !== undefined) return t[5] === "true";
    if (t[3] !== undefined) return t[3] === "integer" ? Number(t[4]) : t[4]!.replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&");
    const list: Value[] = [];
    const dict: { [key: string]: Value } = {};
    while (tokens[at]![2] === undefined) {
      if (t[1] === "array") list.push(read());
      else {
        const key = String(read());
        dict[key] = read();
      }
    }
    at++;
    return t[1] === "array" ? list : dict;
  };
  return read() as { [key: string]: Value };
}
/** SEB's JSON, by its published rules. */
const json = (v: Value): string =>
  typeof v === "string"
    ? `"${v}"`
    : typeof v !== "object"
      ? String(v)
      : Array.isArray(v)
        ? `[${v.map(json).join(",")}]`
        : `{${Object.keys(v).sort((a, b) => (a.toLowerCase() < b.toLowerCase() ? -1 : 1)).map((k) => `"${k}":${json(v[k]!)}`).join(",")}}`;
const sha = (text: string) => createHash("sha256").update(text).digest("hex");

/** Open the file in "SEB": its first page, with SEB's object on it once the page has loaded. */
async function inSeb(page: Page, request: APIRequestContext, fileUrl: string): Promise<void> {
  const file = await request.get(local(fileUrl));
  expect(file.status()).toBe(200);
  const { originatorVersion: _, ...settings } = settingsOf(await file.text());
  const start = String(settings["startURL"]);
  await page.addInitScript((hash) => {
    const security: { configKey?: string; updateKeys: (done: () => void) => void } = { updateKeys: (done) => void setTimeout(() => ((security.configKey = hash), done()), 200) };
    Object.assign(window, { SafeExamBrowser: { version: "stand-in", security } });
  }, sha(`${start}${sha(json(settings))}`));
  await page.goto(local(start));
}

test("a test for Safe Exam Browser opens nowhere else, and is sat, reloaded and handed in there", async ({ page, request, browser }) => {
  const sitting = await seedSitting(request);

  // The console, on the exam's Live sitting page.
  await page.goto("/console/");
  await page.getByLabel("Email").fill(OWNER.email);
  await page.getByLabel("Password").fill(OWNER.password);
  await page.getByRole("button", { name: "Sign in", exact: true }).click();
  await page.getByRole("navigation", { name: "Account" }).getByRole("button", { name: "Exams", exact: true }).click();
  await page.getByRole("button", { name: sitting.title, exact: true }).click();
  await page.getByRole("button", { name: "Live sitting", exact: true }).click();
  const card = page.getByRole("region", { name: "Safe Exam Browser" });
  await card.getByRole("button", { name: "Open it only there" }).click();
  await expect(card).toContainText("the test opens nowhere else");

  // The candidate's link, in any other browser: how to open it, and nothing begun.
  const other = await browser.newPage({ userAgent: "Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/143.0" });
  await other.goto(local(sitting.links["CS001"]!));
  await expect(other.getByRole("heading", { name: "This test opens in Safe Exam Browser" })).toBeVisible();
  // The page would hand sebs: to the computer; there is no such program here.
  await other.evaluate(() => addEventListener("beforeunload", (e) => e.preventDefault()));
  await other.getByRole("button", { name: "Open the test" }).click();
  const file = await other.getByRole("link", { name: "Download the file" }).getAttribute("href");
  await other.close();

  const seb = await browser.newPage();
  await inSeb(seb, request, file!);
  await expect(seb.locator(".declare")).toBeVisible();
  await readyToBegin(seb);
  await expect(seb.getByRole("heading", { name: sitting.title })).toBeVisible();
  await seb.getByRole("radio", { name: "Merge sort" }).check();
  await seb.reload();
  await expect(seb.getByRole("heading", { name: sitting.title })).toBeVisible();
  await expect(seb.getByRole("radio", { name: "Merge sort" })).toBeChecked();
  await submitAttempt(seb);
  await expect(seb.getByRole("region", { name: "Your record" })).toBeVisible();
  await expect(seb.getByRole("link", { name: "Close Safe Exam Browser" })).toHaveAttribute("href", "/seb/quit");
  await seb.close();
});
