import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";
import { hashPassword } from "@parikshaa/api/passwords";
import { seedPrepOrganisation } from "../src/database.js";
import { consoleSignIn, ownAddress, turnOnTwoStep } from "./support.js";
import { bilingualMcq } from "../../api/src/testing/content-v11-fixtures.js";
import { bundleJson, MANIFEST } from "../../api/src/testing/content-fixtures.js";

/**
 * The takedown drill (docs/OPERATIONS.md "Taking content down") on a real Postgres: an owner pastes a page's link on the
 * console's Takedowns page and takes the problem down; the learner's page and list lose it at once; put back, they have
 * it again. Once, in Chromium: what keeps it away is the database's. `TD_SHOTS=<dir>` keeps a picture of each step.
 */
test.skip(({ browserName }) => browserName !== "chromium", "The rule is the database's, alike for every browser; once is enough.");

const shots = process.env["TD_SHOTS"];
async function sound(page: Page, name: string) {
  for (const [width, height] of [[390, 844], [1440, 900]] as const) {
    await page.setViewportSize({ width, height });
    await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth), { message: `${name} at ${width}`, timeout: 3000 }).toBeLessThanOrEqual(0);
    await page.addStyleTag({ content: "*, *::before, *::after { animation: none !important; transition: none !important; }" });
    const result = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22a", "wcag22aa"]).analyze();
    expect(result.violations.filter((v) => v.impact === "serious" || v.impact === "critical").map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(" ")).join(", ")}`), `${name} at ${width}`).toEqual([]);
    if (shots !== undefined) await page.screenshot({ path: `${shots}/${name}-${width}.png`, fullPage: true });
  }
}

test("a problem taken down on the console is gone from the learner's page and list at once, and comes back as it was", async ({ page, request, browser }) => {
  test.setTimeout(180_000);
  const owner = await seedPrepOrganisation(hashPassword);
  const login = await request.post("/api/auth/login", { data: { email: owner.email, password: owner.password } });
  expect(login.status(), await login.text()).toBe(200);
  const token = (await login.json()).token as string;
  const staff = { authorization: `Bearer ${token}` };
  const site = `takedown-${Math.random().toString(36).slice(2, 8)}`;
  expect((await request.put("/api/practice-admin/site", { headers: staff, data: { slug: site, title: "Takedown College", welcome: "", open: true } })).status()).toBe(200);
  const { recoveryCodes } = await turnOnTwoStep(request, token, owner.password);

  const sent = await request.post("/api/practice-admin/content/uploads", { headers: staff, data: { name: "batch.json", file: Buffer.from(bundleJson([bilingualMcq()], MANIFEST)).toString("base64") } });
  expect(sent.status(), await sent.text()).toBe(201);
  const upload = (await sent.json()).id as string;
  await expect.poll(async () => (await (await request.get(`/api/practice-admin/content/uploads/${upload}`, { headers: staff })).json()).state, { timeout: 60_000 }).toBe("done");
  const published = await request.post("/api/practice-admin/content/publish", { headers: staff, data: { upload } });
  expect(published.status(), await published.text()).toBe(200);

  const problem = "apt-quant-two-numbers";
  const title = "Two piles of mangoes";
  const signup = await request.post(`/api/practice/${site}/signup`, { headers: ownAddress(), data: { name: "Asha Verma", email: `asha.${site}@example.com`, password: "a long enough password" } });
  expect(signup.status(), await signup.text()).toBe(201);
  const learner = (await signup.json()).token as string;
  const listed = async () => JSON.stringify(await (await request.get(`/api/practice/${site}/problems`, { headers: { authorization: `Bearer ${learner}` } })).json()).includes(problem);
  const theirs = await browser.newPage();
  await theirs.addInitScript(([key, value]) => localStorage.setItem(key!, value!), [`parikshaa.practice.${site}.session`, learner]);
  const link = `/practice/${site}/problems/${problem}?learn_v2=1&learn_full=1`;
  const gone = theirs.getByText("No problem at this address");
  await theirs.goto(link);
  await expect(theirs.getByRole("heading", { level: 1, name: title })).toBeVisible();
  expect(await listed()).toBe(true);

  await consoleSignIn(page, { email: owner.email, password: owner.password }, recoveryCodes[0]!);
  await page.getByRole("navigation", { name: "Account" }).getByRole("button", { name: "Content", exact: true }).click();
  await page.getByRole("tab", { name: "Takedowns", exact: true }).click();
  await expect(page.getByText("Nothing is taken down.")).toBeVisible();
  await page.getByLabel("Its address").fill(`https://learn.example.com${link}`);
  await page.getByRole("button", { name: "Look" }).click();
  const form = page.getByRole("form", { name: `Take ${title} down` });
  await expect(form).toContainText("Learners see it now.");
  await form.getByLabel("Why").selectOption("copyright");
  await form.getByLabel("Which complaint it answers").fill("report 42");
  await sound(page, "takedown-look");
  await form.getByRole("button", { name: "Take it down" }).click();
  await expect(page.getByText(`${title} is taken down.`)).toBeVisible();
  await sound(page, "takedown-down");

  await theirs.goto(link);
  await expect(gone).toBeVisible();
  expect(await listed()).toBe(false);

  await page.getByRole("button", { name: `Put back ${title}` }).click();
  const back = page.getByRole("form", { name: `Put ${title} back` });
  await back.getByLabel("Why it may come back").fill("Ours after all");
  await sound(page, "takedown-back");
  await back.getByRole("button", { name: "Put it back" }).click();
  await expect(page.getByText(`${title} is back, as it was.`)).toBeVisible();

  await theirs.goto(link);
  await expect(theirs.getByRole("heading", { level: 1, name: title })).toBeVisible();
  expect(await listed()).toBe(true);
  await theirs.close();
});
