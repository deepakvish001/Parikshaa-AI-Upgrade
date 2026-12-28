import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";
import { seedWebSite, type WebSite } from "./web-studio-seed.js";

/**
 * A Node problem from the console's upload to Accepted (docs/learn/WEB-STUDIO.md, part three): checked by the gates on the
 * judge, then opened in Code Studio, run, asked by hand, submitted wrong and right. The judge is the real one, with no root
 * here: its sandbox has tests of its own (packages/webjudge/src/server/box.test.ts).
 */
const APP = (rules: string) => `const express = require("express");
const { z } = require("zod");
const app = express();
app.use(express.json());
const tokens = [];
app.get("/tokens", (req, res) => res.json(tokens));
${rules}
app.listen(process.env.PORT, () => console.log("counter open"));
`;
const ADD = (guard: string) => `app.post("/tokens", (req, res) => {
  ${guard}
  const token = { n: tokens.length + 1, name: req.body.name };
  tokens.push(token);
  res.status(201).json(token);
});`;
const GUARD = `if (!z.object({ name: z.string().min(1) }).safeParse(req.body).success) return res.status(400).json({ error: "a name is needed" });`;
const words = (en: string, hg: string) => ({ en, hg });
const add = (json: object) => ({ do: "request", method: "POST", path: "/tokens", json });
const ITEM = {
  schema: "parikshaa.content/web-problem@1",
  slug: "web-clinic-token-counter",
  version: 1,
  title: "The clinic's token counter",
  tier: "public",
  text_language: "en",
  difficulty: "easy",
  level: "L1",
  tags: { topics: ["express"], patterns: ["rest-api"] },
  statement: "The health centre gives each patient a token at the door. **Write its API** with Express: `POST /tokens` with a `name` gives the next number, and `GET /tokens` lists them all. A request without a name is answered with 400.",
  setup: { runtime: "node", entry: "server.js", allow_new: true, files: [{ path: "server.js", content: APP("// POST /tokens goes here") }] },
  reference: [{ path: "server.js", content: APP(ADD(GUARD)) }],
  wrong: [
    { id: "no-guard", why: "gives a token to nobody", files: [{ path: "server.js", content: APP(ADD("")) }] },
    { id: "always-one", why: "gives every patient number 1", files: [{ path: "server.js", content: APP(ADD(GUARD)).replace("tokens.length + 1", "1") }] },
  ],
  checks: [
    { id: "first", hidden: false, title: words("The first patient gets token 1", "Pehle mareez ko token 1 milta hai"), steps: [add({ name: "Asha" }), { expect: "status", is: 201 }, { expect: "json", is: { name: "Asha", n: 1 } }] },
    { id: "list", hidden: false, title: words("Every token is in the list", "Har token list me hai"), steps: [add({ name: "Asha" }), add({ name: "Ravi" }), { do: "request", method: "GET", path: "/tokens" }, { expect: "json", at: "$[*].name", is: ["Asha", "Ravi"] }] },
    { id: "empty", hidden: false, title: words("The list starts empty", "List khaali shuru hoti hai"), steps: [{ do: "request", method: "GET", path: "/tokens" }, { expect: "json", is: [] }] },
    { id: "second", hidden: true, title: words("Numbers go up", "Number badhte hain"), steps: [add({ name: "Meera" }), add({ name: "John" }), { expect: "json", at: "$.n", is: 2 }] },
    { id: "nameless", hidden: true, title: words("No name, no token", "Naam nahi to token nahi"), steps: [add({}), { expect: "status", is: 400 }, { do: "request", method: "GET", path: "/tokens" }, { expect: "json", count: 0 }] },
  ],
  translations: {
    "hi-Latn": {
      title: "Clinic ka token counter",
      statement: "Health centre har mareez ko darwaze par ek token deta hai. **Express se iska API likho**: `name` ke saath `POST /tokens` agla number deta hai, aur `GET /tokens` sabki list. Bina naam ke request ka jawab 400 hai.",
      hints: ["Kaunsa method kuchh jodta hai?", "Tokens ki list handler ke bahar rakho.", "Jodne se pehle body dekho."],
      editorial: `## Baat kya hai\n\n${"List ko handlers ke bahar rakho, taaki har request ko wahi ek list dikhe, aur kuchh jodne se pehle body ko dekh lo. ".repeat(5)}\n\n## Program\n\n[[code-tabs]]\n\n${"Number list ki lambai se ek zyada hai, token jodne se pehle padha hua. ".repeat(5)}\n`,
    },
  },
  hints: ["Which method adds something?", "Keep the tokens in a list outside the handler.", "Look at the body before you add."],
  editorial: `## The idea\n\n${"Keep the list outside the handlers, so that every request sees the same one, and look at the body before anything is added to it. ".repeat(5)}\n\n## The program\n\n[[code-tabs]]\n\n${"The number is the length of the list and one more, read before the token goes in. ".repeat(4)}\n`,
};

let web: WebSite;
test.describe.configure({ mode: "serial" });
test.beforeAll(async ({ request }) => {
  test.setTimeout(180_000);
  const { authoring } = (await import("./web-studio-seed.js")).itemsOf("W0")[0]!;
  web = await seedWebSite(request, ["W0"], [], [{ ...ITEM, authoring }]);
});
const at = () => `/practice/${web.site}/problems/${ITEM.slug}`;
const open = async (page: Page) => {
  await page.addInitScript(([key, value]) => localStorage.setItem(key!, value!), [`parikshaa.practice.${web.site}.session`, web.token]);
  await page.goto(`${at()}?learn_v2=1&learn_full=1`);
};
const write = async (page: Page, text: string) => {
  await page.getByRole("textbox", { name: "server.js, your code" }).click();
  await page.keyboard.press("ControlOrMeta+a");
  await page.evaluate((t) => navigator.clipboard.writeText(t), text);
  await page.keyboard.press("ControlOrMeta+v");
};

test("a Node problem is nowhere until its own switch is on", async ({ request }) => {
  const status = async () => (await request.get(`/api${at()}`, { headers: web.learner })).status();
  await web.turn(request, true);
  expect(await status()).toBe(404);
  await web.turn(request, true, true);
  expect(await status()).toBe(200);
});

test("run, a request of one's own, submit wrong, submit right", async ({ page, context }) => {
  test.setTimeout(90_000);
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await open(page);
  await page.getByRole("button", { name: "Run", exact: true }).click();
  await expect(page.locator(".sto-sum")).toHaveText("1 of 3 checks pass here", { timeout: 30_000 });
  await expect(page.getByText("POST /tokens, the status: expected 201, got 404.")).toBeVisible();
  await write(page, ITEM.wrong[0]!.files[0]!.content);
  await page.getByRole("button", { name: "Run", exact: true }).click();
  await expect(page.getByText("Every check here passes. Submit to have it judged.")).toBeVisible({ timeout: 30_000 });
  // The check's own requests, and what the program printed.
  const pane = page.locator(".sto-requests");
  await pane.locator("summary", { hasText: "/tokens" }).first().click();
  await expect(pane.getByText('"n": 1').first()).toBeVisible();
  await pane.getByRole("combobox", { name: "Method" }).selectOption("POST");
  await pane.getByRole("textbox", { name: "Path" }).fill("/tokens");
  await pane.getByText("Headers and body").click();
  await pane.getByRole("textbox", { name: "Body" }).fill("{}");
  await pane.getByRole("button", { name: "Send" }).click();
  await expect(pane.getByRole("heading", { name: "Your request" })).toBeVisible({ timeout: 30_000 });
  await expect(pane.locator(".sto-seen").first()).toContainText("201");

  await page.getByRole("button", { name: "Submit", exact: true }).click();
  await expect(page.getByText("Not accepted yet")).toBeVisible({ timeout: 30_000 });
  await expect(page.getByText("4 of 5 checks pass")).toBeVisible();
  // A hidden check says that it failed, and nothing of what it asked.
  await expect(page.locator(".lw-verdict")).not.toContainText("400");
  await write(page, ITEM.reference[0]!.content);
  await page.getByRole("button", { name: "Submit", exact: true }).click();
  await expect(page.locator(".lw-verdict").getByText("Accepted", { exact: true })).toBeVisible({ timeout: 30_000 });
});

for (const [name, width, height, dark] of [["laptop-light", 1366, 768, false], ["laptop-dark", 1366, 768, true], ["phone-light", 390, 844, false], ["phone-dark", 390, 844, true]] as const) {
  test(`axe finds nothing serious: ${name}`, async ({ page }) => {
    test.setTimeout(90_000);
    const phone = width < 700;
    const pane = (tab: string) => (phone ? page.getByRole("tablist", { name: /panes/i }).getByRole("tab", { name: tab }).click() : Promise.resolve());
    await page.setViewportSize({ width, height });
    await page.addInitScript((d) => localStorage.setItem("parikshaa.learn.theme", d ? "dark" : "light"), dark);
    await open(page);
    await pane("Code");
    await page.getByRole("button", { name: "Run", exact: true }).click();
    const done = page.locator(".sto-sum").filter({ hasText: /checks pass here|Every check here passes/ });
    const tooFast = page.getByText("Too many runs in a short while. Wait ten seconds, then run again.");
    await expect(done.or(tooFast)).toBeVisible({ timeout: 30_000 });
    if (await tooFast.isVisible()) {
      // One learner's runs are held to a rate; what they are told to do works.
      await page.waitForTimeout(10_000);
      await page.getByRole("button", { name: "Run", exact: true }).click();
      await expect(done).toBeVisible({ timeout: 30_000 });
    }
    await pane("Requests");
    await expect(page.getByRole("textbox", { name: "Path" })).toBeVisible();
    await page.locator(".sto-requests summary", { hasText: "/tokens" }).first().click();
    await page.addStyleTag({ content: "*, *::before, *::after { animation: none !important; transition: none !important; }" });
    const found = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22a", "wcag22aa"]).analyze();
    expect(found.violations.filter((v) => v.impact === "serious" || v.impact === "critical").map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(" ")).join(", ")}`)).toEqual([]);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
    if (process.env["SHOTS"] !== undefined) await page.screenshot({ path: `${process.env["SHOTS"]}/node-${name}.png` });
  });
}
