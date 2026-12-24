import AxeBuilder from "@axe-core/playwright";
import { expect, test, type APIRequestContext, type Page } from "@playwright/test";
import { hashPassword } from "@parikshaa/api/passwords";
import { seedPrepOrganisation } from "../src/database.js";
import { hallStories } from "../src/hall-stories.js";
import { consoleSignIn, turnOnTwoStep } from "./support.js";

/**
 * Lane H end to end on a real Postgres: with every switch off nothing opens; an owner writes and publishes the landing
 * page and a post in the console, sees the preview, and both are pages of their own with no script needed; Learn shows
 * the blog, the prices, the invite link and the hall of fame at 320, 390 and 1440. Axe finds nothing serious or critical,
 * and nothing spills sideways.
 */

test.skip(({ browserName }) => browserName !== "chromium", "The rules are the server's; once is enough.");

const unique = () => Math.random().toString(36).slice(2, 8);

async function clean(page: Page, name: string): Promise<void> {
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.addStyleTag({ content: "*, *::before, *::after { animation: none !important; transition: none !important; }" });
  const result = await new AxeBuilder({ page })
    .options({ runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22a", "wcag22aa"] }, rules: { "heading-order": { enabled: true } } })
    .analyze();
  expect(
    result.violations.filter((v) => v.impact === "serious" || v.impact === "critical" || v.id === "heading-order").map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(" ")).join(", ")}`),
    name,
  ).toEqual([]);
  expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth), `${name}: sideways`).toBeLessThanOrEqual(0);
}

async function openSite(request: APIRequestContext) {
  const owner = await seedPrepOrganisation(hashPassword);
  const login = await request.post("/api/auth/login", { data: { email: owner.email, password: owner.password } });
  const headers = { authorization: `Bearer ${((await login.json()) as { token: string }).token}` };
  const slug = `public-${unique()}`;
  const site = await request.put("/api/practice-admin/site", { headers, data: { slug, title: "Open College", welcome: "", open: true } });
  expect(site.status(), await site.text()).toBe(200);
  const { recoveryCodes } = await turnOnTwoStep(request, headers.authorization.slice(7), owner.password);
  return { slug, email: owner.email, password: owner.password, recoveryCode: recoveryCodes[0]!, headers };
}

test("the landing page and a post: drafted, previewed and published in the console, then open to anyone", async ({ page, request, browser }) => {
  const site = await openSite(request);
  // Off: the address leads to the practice site, and the blog is not there.
  expect((await request.get(`/site/${site.slug}`, { maxRedirects: 0 })).headers()["location"]).toBe(`/practice/${site.slug}`);
  expect((await request.get(`/site/${site.slug}/blog`)).status()).toBe(404);
  const read = (await (await request.get("/api/practice-admin/learn-config", { headers: site.headers })).json()) as { config: { screens: { id: string; state: string }[]; features: Record<string, boolean> }; version: number };
  const config = { ...read.config, screens: read.config.screens.map((s) => (["blog", "pricing", "hall-of-fame", "referral"].includes(s.id) ? { ...s, state: "on" } : s)), features: { ...read.config.features, landing: true } };
  const saved = await request.put("/api/practice-admin/learn-config", { headers: site.headers, data: { config, version: read.version } });
  expect(saved.status(), await saved.text()).toBe(200);

  await consoleSignIn(page, site, site.recoveryCode);
  await page.getByRole("navigation", { name: "Account" }).getByRole("button", { name: "Content", exact: true }).click();
  await page.getByRole("tab", { name: "Landing and blog", exact: true }).click();
  await page.getByRole("button", { name: "Open Landing page" }).click();
  await page.getByText("Edit Top").click();
  await page.getByRole("textbox", { name: "Heading, English" }).first().fill("Learn it here");
  await page.getByRole("region", { name: "Preview" }).getByRole("button", { name: "English", exact: true }).click();
  await expect(page.frameLocator('iframe[title="Preview, English"]').getByRole("heading", { level: 1 })).toHaveText("Learn it here");
  await page.getByRole("button", { name: "Save draft" }).click();
  await expect(page.getByText(/^Saved as a draft/)).toBeVisible();
  await page.getByRole("button", { name: "Publish", exact: true }).click();
  await expect(page.getByText(/^Published\. Visitors/)).toBeVisible();

  await page.getByRole("button", { name: "Landing and blog", exact: true }).click();
  await page.getByRole("button", { name: "New post" }).click();
  await page.getByRole("textbox", { name: "Title, English", exact: true }).fill("Two pointers");
  await page.getByRole("textbox", { name: "Title, Hinglish", exact: true }).fill("Do pointers");
  await page.getByRole("textbox", { name: "Summary, English", exact: true }).fill("When one loop is enough.");
  await page.getByRole("textbox", { name: "Text, in Markdown, English", exact: true }).fill("## The idea\n\nMove **both** ends.\n\n| n | steps |\n|---|---|\n| 10 | 10 |\n\n```python\nl, r = 0, n - 1\n```");
  await page.getByRole("textbox", { name: "Text, in Markdown, Hinglish", exact: true }).fill("## Baat kya hai\n\nDono sire chalao.");
  await page.getByRole("textbox", { name: /^Topics/ }).fill("arrays, interview");
  await page.getByRole("textbox", { name: /^Written by/ }).fill("Open College");
  await page.getByRole("button", { name: "Save draft" }).click();
  await expect(page.getByRole("heading", { level: 2, name: "Two pointers" })).toBeVisible();
  await page.getByRole("button", { name: "Publish", exact: true }).click();
  await expect(page.getByText(/^Published\. Readers/)).toBeVisible();

  // Anyone, on a browser with scripts off. The kept copies are up to 30 s old: ask until this one is in.
  await expect.poll(async () => (await request.get(`/site/${site.slug}/blog/two-pointers`)).status(), { timeout: 45_000 }).toBe(200);
  for (const colorScheme of ["light", "dark"] as const) {
    const context = await browser.newContext({ javaScriptEnabled: false, colorScheme, baseURL: test.info().project.use.baseURL! });
    const visitor = await context.newPage();
    await visitor.goto(`/site/${site.slug}`);
    await expect(visitor.getByRole("heading", { level: 1 })).toHaveText("Learn it here");
    await visitor.getByText("Do I need to know programming first?").click();
    await expect(visitor.getByText("The first lessons start at printing a line", { exact: false })).toBeVisible();
    // The questions' groups, from the keyboard: the other group's questions take the place of these.
    await visitor.getByRole("radio", { name: "Getting started" }).focus();
    await visitor.keyboard.press("ArrowDown");
    await expect(visitor.getByText("Can I delete my account?")).toBeVisible();
    await expect(visitor.getByText("Do I need to know programming first?")).toBeHidden();
    await visitor.getByRole("navigation", { name: "Main" }).getByRole("link", { name: "Blog" }).click();
    await visitor.getByRole("link", { name: "Two pointers" }).click();
    await expect(visitor.getByRole("cell", { name: "10" }).first()).toBeVisible();
    await visitor.getByRole("link", { name: /Hinglish/ }).click();
    await expect(visitor.getByRole("heading", { name: "Baat kya hai" })).toBeVisible();
    await context.close();
    // Axe needs scripts: the same pages again, at each width.
    const checked = await browser.newContext({ colorScheme, baseURL: test.info().project.use.baseURL! });
    const look = await checked.newPage();
    for (const path of ["", "/blog", "/blog/two-pointers", "/pricing", "/hall-of-fame"]) {
      await look.goto(`/site/${site.slug}${path}`);
      for (const width of [320, 390, 1440]) {
        await look.setViewportSize({ width, height: 900 });
        await clean(look, `${path === "" ? "landing" : path}, ${width}, ${colorScheme}`);
      }
    }
    await checked.close();
  }
});

test("Learn's blog, prices, invite link and hall of fame at each width", async ({ page, request }) => {
  const site = await openSite(request);
  const read = (await (await request.get("/api/practice-admin/learn-config", { headers: site.headers })).json()) as { config: { screens: { id: string; state: string }[] }; version: number };
  const config = { ...read.config, screens: read.config.screens.map((s) => (["blog", "pricing", "hall-of-fame", "referral"].includes(s.id) ? { ...s, state: "on" } : s)) };
  expect((await request.put("/api/practice-admin/learn-config", { headers: site.headers, data: { config, version: read.version } })).status()).toBe(200);
  const up = await request.post(`/api/practice/${site.slug}/signup`, { data: { name: "Asha Verma", email: `asha.${unique()}@learners.e2e.test`, password: "a long enough password" } });
  const { token } = (await up.json()) as { token: string };
  await page.addInitScript(([key, value]) => localStorage.setItem(key!, value!), [`parikshaa.practice.${site.slug}.session`, token]);

  // Names and companies of different lengths, for the cards' sizes.
  await hallStories(request, site.slug, site.headers);
  for (const [path, heading] of [
    ["blog", "Blog"],
    ["pricing", "Upgrade your plan"],
    ["referral", "Invite friends, earn together"],
    ["hall-of-fame", "Got placed? Take your place here"],
  ] as const) {
    await page.goto(`/practice/${site.slug}/${path}?learn_v2=1`);
    await expect(page.getByRole("heading", { level: 1, name: heading })).toBeVisible();
    for (const width of [320, 390, 1440]) {
      await page.setViewportSize({ width, height: 900 });
      await clean(page, `${path}, ${width}`);
      if (path !== "hall-of-fame") continue;
      // Every company's tile fills its card, and all are one size, whatever the words below.
      const sizes = await page.locator(".lh-hall > li").evaluateAll((cards) =>
        cards.map((c) => {
          const [card, tile] = [c.getBoundingClientRect(), c.querySelector(".lh-ini")!.getBoundingClientRect()];
          return { full: card.width - tile.width < 4, width: Math.round(tile.width), height: Math.round(tile.height) };
        }),
      );
      expect(sizes).toHaveLength(3);
      for (const size of sizes) expect(size).toEqual({ full: true, width: sizes[0]!.width, height: sizes[0]!.height });
    }
  }
  // The free-and-Plus table on the open web shows one kind of feature at a time.
  await page.goto(`/site/${site.slug}/pricing`);
  await page.getByText("Learn with clarity", { exact: true }).first().click();
  await expect(page.getByRole("rowheader", { name: "Dry runs, line by line" })).toBeVisible();
  await expect(page.getByRole("rowheader", { name: "Problem of the day and streak" })).toBeHidden();
  await page.goto(`/site/${site.slug}/hall-of-fame`);
  await clean(page, "the outside hall of fame, with stories");

  // An address that is not confirmed is told so, and gets no link.
  await page.goto(`/practice/${site.slug}/referral?learn_v2=1`);
  await page.getByRole("button", { name: "Make my link" }).click();
  await expect(page.getByRole("alert")).toContainText("Confirm your email address first");
  // From the keyboard, a story goes to the readers.
  await page.goto(`/practice/${site.slug}/hall-of-fame?learn_v2=1`);
  await page.getByRole("button", { name: "Submit your achievement" }).press("Enter");
  await page.getByRole("textbox", { name: "Company" }).fill("Acme");
  await page.getByRole("textbox", { name: "Role" }).fill("SDE");
  await page.getByRole("textbox", { name: /How you got there/ }).fill("I solved two problems a day for four months, then revised them on Sundays.");
  await page.getByRole("button", { name: "Send it" }).press("Enter");
  await expect(page.getByRole("region", { name: "Your stories" })).toContainText("Our team is reading this story");
  await clean(page, "a story sent");
});
