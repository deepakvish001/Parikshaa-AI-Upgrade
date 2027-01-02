import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";
import AxeBuilder from "@axe-core/playwright";
import { expect, test, type APIRequestContext, type Browser, type Page } from "@playwright/test";
import { hashPassword } from "@parikshaa/api/passwords";
import { appUrl, seedPrepOrganisation } from "../src/database.js";
import { hallStories } from "../src/hall-stories.js";
import { consoleSignIn, inInstrument, turnOnTwoStep, visitAgain } from "./support.js";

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

/** The site sells one plan: its pricing page has the plans, the table and the questions, and an invite is worth something. */
async function sellPlan(request: APIRequestContext, headers: Record<string, string>): Promise<void> {
  expect((await request.put("/api/practice-admin/plus", { headers, data: { plusEnabled: true } })).status()).toBe(200);
  const made = await request.post("/api/practice-admin/plus/products", { headers, data: { title: "Plus, 6 months", kind: "plus", days: 180, credits: 0, pricePaise: 199_900, active: true } });
  expect(made.ok(), await made.text()).toBe(true);
}

/** The operator's command, as the Staging admin workflow runs it in the API's container (the runtime role's database). */
function landingCli(...args: readonly string[]) {
  const done = spawnSync(process.execPath, [fileURLToPath(new URL("../../api/dist/learn-landing-cli.js", import.meta.url)), ...args], { encoding: "utf8", env: { ...process.env, DATABASE_URL: appUrl } });
  return { status: done.status, said: `${done.stdout}${done.stderr}` };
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

  // With nothing for sale, the plans' page says that what is open is free, and no more.
  await page.goto(`/site/${site.slug}/pricing`);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Everything open here is free");
  await expect(page.getByRole("table")).toHaveCount(0);
  for (const path of ["/pricing", "/blog"]) {
    await page.goto(`/site/${site.slug}${path}`);
    for (const width of [320, 1440]) {
      await page.setViewportSize({ width, height: 900 });
      await clean(page, `${path} with nothing in it, ${width}`);
    }
  }
  await sellPlan(request, site.headers);

  await consoleSignIn(page, site, site.recoveryCode);
  await page.getByRole("navigation", { name: "Account" }).getByRole("button", { name: "Content", exact: true }).click();
  await page.getByRole("tab", { name: "Landing and blog", exact: true }).click();
  await page.getByRole("button", { name: "Open Landing page" }).click();
  await page.getByText("Edit Top").click();
  await page.getByRole("textbox", { name: "Heading" }).first().fill("Learn it here");
  await page.getByRole("region", { name: "Preview" }).getByRole("button", { name: "Show the preview" }).click();
  await expect(page.frameLocator('iframe[title="Preview of the page"]').getByRole("heading", { level: 1 })).toHaveText("Learn it here");
  await page.getByRole("button", { name: "Save draft" }).click();
  await expect(page.getByText(/^Saved as a draft/)).toBeVisible();
  await page.getByRole("button", { name: "Publish", exact: true }).click();
  await expect(page.getByText(/^Published\. Visitors/)).toBeVisible();

  await page.getByRole("button", { name: "Landing and blog", exact: true }).click();
  await page.getByRole("button", { name: "New post" }).click();
  await page.getByRole("textbox", { name: "Title", exact: true }).fill("Two pointers");
  await page.getByRole("textbox", { name: "Summary", exact: true }).fill("When one loop is enough.");
  await page.getByRole("textbox", { name: "Text, in Markdown", exact: true }).fill("## The idea\n\nMove **both** ends.\n\n| n | steps |\n|---|---|\n| 10 | 10 |\n\n```python\nl, r = 0, n - 1\n```");
  await expect(page.getByText("Hinglish")).toHaveCount(0);
  await page.getByRole("textbox", { name: /^Topics/ }).fill("arrays, interview");
  await page.getByRole("textbox", { name: /^Written by/ }).fill("Open College");
  await page.getByRole("button", { name: "Save draft" }).click();
  await expect(page.getByRole("heading", { level: 2, name: "Two pointers" })).toBeVisible();
  await page.getByRole("button", { name: "Publish", exact: true }).click();
  await expect(page.getByText(/^Published\. Readers/)).toBeVisible();

  // Anyone, on a browser with scripts off. The kept copies are up to 30 s old: ask until this one is in.
  await expect.poll(async () => (await request.get(`/site/${site.slug}/blog/two-pointers`)).status(), { timeout: 45_000 }).toBe(200);
  // Without a script a page is dark, whatever the browser prefers; the learner's own choice of light needs one.
  for (const colorScheme of ["light", "dark"] as const) {
    const context = await browser.newContext({ javaScriptEnabled: false, colorScheme, baseURL: test.info().project.use.baseURL! });
    const visitor = await context.newPage();
    await visitor.goto(`/site/${site.slug}`);
    await expect(visitor.getByRole("heading", { level: 1 })).toHaveText("Learn it here");
    await visitor.getByText("I have never written code. Where do I begin?").click();
    await expect(visitor.getByText("The first problem only asks you to print a line", { exact: false })).toBeVisible();
    await expect(visitor.getByRole("link", { name: /Hinglish/ })).toHaveCount(0);
    await visitor.getByRole("contentinfo").getByRole("link", { name: "Articles" }).click();
    await visitor.getByRole("link", { name: "Two pointers" }).click();
    await expect(visitor.getByRole("cell", { name: "10" }).first()).toBeVisible();
    // The kinds of feature on the pricing page, from the keyboard: the chosen kind's rows take the place of all.
    await visitor.goto(`/site/${site.slug}/pricing`);
    await visitor.getByRole("radio", { name: /^All/ }).focus();
    await visitor.keyboard.press("ArrowDown");
    await expect(visitor.getByRole("rowheader", { name: "Problems with hidden tests" })).toBeVisible();
    await expect(visitor.getByRole("rowheader", { name: "A study plan around your date" })).toBeHidden();
    await context.close();
    // Axe needs scripts: the same pages again, at each width.
    const checked = await chose(browser, colorScheme);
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
  // Nothing is sold yet: no table, no promise and no link to make.
  for (const [path, said] of [
    ["pricing", "Everything open here is free"],
    ["referral", "Nothing to share yet"],
  ] as const) {
    await page.goto(`/practice/${site.slug}/${path}?learn_v2=1`);
    await expect(page.getByRole("heading", { level: 2, name: said })).toBeVisible();
    await expect(page.getByRole("main").getByRole("table")).toHaveCount(0);
    await expect(page.getByRole("button", { name: "Make my link" })).toHaveCount(0);
    for (const width of [320, 390, 1440]) {
      await page.setViewportSize({ width, height: 900 });
      await clean(page, `${path} with nothing for sale, ${width}`);
    }
  }
  await sellPlan(request, site.headers);
  // Plus switched off again with its plan still listed: nothing can be bought, so still no promise and no link.
  expect((await request.put("/api/practice-admin/plus", { headers: site.headers, data: { plusEnabled: false } })).status()).toBe(200);
  await page.goto(`/practice/${site.slug}/referral?learn_v2=1`);
  await expect(page.getByRole("heading", { level: 2, name: "Nothing to share yet" })).toBeVisible();
  await expect(page.getByRole("button", { name: "Make my link" })).toHaveCount(0);
  expect((await request.put("/api/practice-admin/plus", { headers: site.headers, data: { plusEnabled: true } })).status()).toBe(200);
  for (const [path, heading] of [
    ["blog", "Articles"],
    ["pricing", "Choose a plan"],
    ["referral", "Bring a friend to Learn"],
    ["hall-of-fame", "Found a job? Tell others what helped"],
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
  await expect.poll(async () => (await (await request.get(`/site/${site.slug}/pricing`)).text()).includes("<table"), { timeout: 45_000 }).toBe(true);
  await page.goto(`/site/${site.slug}/pricing`);
  await page.getByRole("group", { name: "Part of Learn" }).getByText("Lessons", { exact: true }).click();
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
  await page.getByRole("button", { name: "Write your story" }).press("Enter");
  await page.getByRole("textbox", { name: "Company" }).fill("Acme");
  await page.getByRole("textbox", { name: "Role" }).fill("SDE");
  await page.getByRole("textbox", { name: /How you got there/ }).fill("I solved two problems a day for four months, then revised them on Sundays.");
  await page.getByRole("button", { name: "Send it" }).press("Enter");
  await expect(page.getByRole("region", { name: "Your stories" })).toContainText("Our team is reading this story");
  await clean(page, "a story sent");
});

test("the operator's command puts the starter landing up and takes it off, and leaves staff's words alone", async ({ browser, request }) => {
  // It waits three times for the server's kept copies to run out.
  test.setTimeout(300_000);
  const site = await openSite(request);
  const at = `/site/${site.slug}`;
  const off = async () => (await request.get(at, { maxRedirects: 0 })).status();
  const on = ["--site", site.slug, "--on"];
  expect(landingCli(...on)).toMatchObject({ status: 1, said: expect.stringContaining("exactly one of --dry-run") });
  expect(landingCli(...on, "--dry-run")).toMatchObject({ status: 0, said: expect.stringContaining("nothing is written") });
  expect(await off()).toBe(302);
  expect(landingCli(...on, "--confirm")).toMatchObject({ status: 0, said: expect.stringContaining("switch: landing is on now") });
  expect(landingCli(...on, "--confirm")).toMatchObject({ status: 0, said: expect.stringContaining("published already") });
  // Another process wrote it: this server's kept copies are up to 30 s old, twice (the page and the settings).
  await expect.poll(off, { timeout: 75_000 }).toBe(200);

  // All parts of Learn on, so every word of the starter is drawn.
  const read = (await (await request.get("/api/practice-admin/learn-config", { headers: site.headers })).json()) as { config: { screens: { id: string; state: string }[]; features: Record<string, boolean> }; version: number };
  expect(read.config.features["landing"]).toBe(true);
  const parts = ["courses", "practice", "ml", "study-plans", "aptitude", "sheet", "roadmap", "revision", "contests", "plan", "blog", "build", "interview", "labs", "ai-track", "battles"];
  const config = { ...read.config, screens: read.config.screens.map((s) => (parts.includes(s.id) ? { ...s, state: "on" } : s)) };
  expect((await request.put("/api/practice-admin/learn-config", { headers: site.headers, data: { config, version: read.version } })).status()).toBe(200);
  await expect.poll(async () => (await (await request.get(at)).text()).includes("Plan it"), { timeout: 45_000 }).toBe(true);
  for (const colorScheme of ["light", "dark"] as const) {
    const context = await chose(browser, colorScheme);
    const page = await context.newPage();
    await page.goto(at);
    await expect(page.getByRole("heading", { level: 1, name: "Log kya kahenge? “Selected.”" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Unhe kehne do. Tum code karo." })).toBeVisible();
    expect(await page.evaluate(() => getComputedStyle(document.body).backgroundColor), colorScheme).toBe(colorScheme === "light" ? "rgb(243, 245, 249)" : "rgb(0, 0, 0)");
    for (const width of [320, 390, 768, 1440]) {
      await page.setViewportSize({ width, height: 900 });
      await clean(page, `the starter, ${width}, ${colorScheme}`);
    }
    // Four doors in the bar at the top, on one line, whatever else is open; the rest is at the foot.
    const bar = page.getByRole("navigation", { name: "Main" }).getByRole("link");
    await expect(bar).toHaveText(["Problems", "Courses", "Projects", "Mock Interview"]);
    expect(new Set(await bar.evaluateAll((links) => links.map((a) => Math.round(a.getBoundingClientRect().top)))).size).toBe(1);
    await expect(page.getByRole("contentinfo").getByRole("link", { name: "Articles" })).toBeVisible();
    await context.close();
  }
  await moves(browser, at);
  await finish(browser, at);
  await standIns(browser, at);
  await dryRun(browser, request, site.headers, at);

  // Staff write over it: the command says it leaves their words, and does.
  const page = (await (await request.get("/api/practice-admin/public/pages/landing", { headers: site.headers })).json()) as { draft: { sections: { title: { en: string } }[] }; version: number };
  page.draft.sections[0]!.title.en = "Our own first words";
  expect((await request.put("/api/practice-admin/public/pages/landing", { headers: site.headers, data: page })).status()).toBe(200);
  expect(landingCli(...on, "--confirm")).toMatchObject({ status: 0, said: expect.stringMatching(/the starter landing page is published, and staff have a draft.*LEFT AS IT IS/) });
  const after = (await (await request.get("/api/practice-admin/public/pages/landing", { headers: site.headers })).json()) as { draft: { sections: { title: { en: string } }[] } };
  expect(after.draft.sections[0]!.title.en).toBe("Our own first words");
  expect(landingCli("--site", site.slug, "--off", "--confirm")).toMatchObject({ status: 0, said: expect.stringContaining("landing is off now") });
  await expect.poll(off, { timeout: 75_000 }).toBe(302);
});

/** A visitor who chose light or dark in Learn: the server's pages open as they did. */
async function chose(browser: Browser, theme: "light" | "dark") {
  const context = await browser.newContext({ baseURL: test.info().project.use.baseURL!, colorScheme: theme === "light" ? "dark" : "light" });
  await context.addInitScript((t) => localStorage.setItem("parikshaa.learn.theme", t), theme);
  return context;
}

/** What moves on the home page: the plan lays itself out again, the theme turns and is kept, the dots stop when asked. */
async function moves(browser: Browser, at: string): Promise<void> {
  const context = await browser.newContext({ baseURL: test.info().project.use.baseURL! });
  const page = await context.newPage();
  await page.goto(at);
  await expect(page.locator("#lastday")).toHaveText("Last day: day 16");
  await page.getByRole("button", { name: "Exam week" }).click();
  await expect(page.locator("#lastday")).toHaveText("Last day: day 20");
  await expect(page.getByRole("button", { name: "Exam week" })).toHaveAttribute("aria-pressed", "true");
  await page.getByRole("button", { name: "As planned" }).click();
  await expect(page.locator("#lastday")).toHaveText("Last day: day 16");
  // The line the AI got wrong: a right one says so, the wrong one answers with what the code does.
  await page.getByRole("button", { name: /return best/ }).click();
  await expect(page.locator("#bugsay")).toContainText("That line is fine");
  await page.getByRole("button", { name: /let best = 0/ }).click();
  await expect(page.locator("#bugsay")).toContainText("This code answers 0; the hottest day was -4");
  await page.locator("#battle").scrollIntoViewIfNeeded();
  await expect(page.locator("#battle .you b")).not.toHaveText("0", { timeout: 10_000 });
  await page.getByRole("button", { name: "Light or dark" }).click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  const pause = page.getByRole("button", { name: "Pause the animation" });
  await expect(pause.first()).toBeVisible();
  await pause.first().click();
  // One button for all of them.
  await expect(pause).toHaveCount(0);
  await expect(page.getByRole("button", { name: "Play the animation" }).first()).toBeVisible();
  await page.getByRole("button", { name: "See it Accepted" }).click();
  await expect(page.getByRole("button", { name: "See it Accepted" })).toHaveAttribute("aria-pressed", "true");
  // The goal goes to the plan page as it was typed.
  await page.getByRole("textbox", { name: "Your goal" }).fill("ICPC in 10 weeks & more");
  await page.getByRole("button", { name: "Plan it" }).click();
  await expect(page).toHaveURL(/\/plan\/ask/);
  await context.close();
}

/** A font file of the packages here, as an address a page of ours may load it from. */
const fontFile = (file: string) => readFileSync(createRequire(import.meta.url).resolve(file));
const inPage = (file: string) => `url(data:font/woff2;base64,${fontFile(file).toString("base64")})`;
const ROBOTO = { 400: "@fontsource/roboto/files/roboto-latin-400-normal.woff2", 700: "@fontsource/roboto/files/roboto-latin-700-normal.woff2" } as const;

/**
 * What stands in for our face while it loads takes the room ours takes: its size in the page's stylesheet is held to the
 * width of the page's own words in both, from the real files, and with Roboto (a phone's own) the first screen's blocks
 * are as tall as they will be.
 */
async function standIns(browser: Browser, at: string): Promise<void> {
  const baseURL = test.info().project.use.baseURL!;
  const context = await browser.newContext({ baseURL, reducedMotion: "reduce" });
  const page = await context.newPage();
  // In our own face, which is what the stand-in is held to.
  await visitAgain(page, at);
  const css = await page.evaluate(() => document.querySelector("style")!.textContent);
  const said = (local: string) => Number(new RegExp(`src:local\\("${local}"\\)[^}]*size-adjust:([\\d.]+)%`).exec(css)?.[1]);
  const words = await page.evaluate(() => {
    const out: Record<string, string> = {};
    const walk = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    while (walk.nextNode()) {
      const { fontFamily, fontWeight } = getComputedStyle(walk.currentNode.parentElement!);
      if (fontFamily.startsWith('"Instrument Sans"')) out[Number(fontWeight) < 550 ? "400" : "700"] = `${out[Number(fontWeight) < 550 ? "400" : "700"] ?? ""} ${walk.currentNode.textContent!.trim()}`;
    }
    return out;
  });
  const bench = await context.newPage();
  // At 200 px: a machine that draws each letter on whole pixels rounds its width, at 20 px by enough to move the ratio two points.
  await bench.setContent(
    `<style>@font-face{font-family:Ours;font-weight:400 700;src:${inPage("@parikshaa/brand/fonts/instrument-sans-87-latin.woff2")}}
    @font-face{font-family:Phone;font-weight:400;src:${inPage(ROBOTO[400])}}@font-face{font-family:Phone;font-weight:700;src:${inPage(ROBOTO[700])}}
    @font-face{font-family:Desk;font-weight:400;src:local("Arial"),local("Liberation Sans")}@font-face{font-family:Desk;font-weight:700;src:local("Arial Bold"),local("Liberation Sans Bold")}span{font-size:200px;white-space:nowrap}</style>`,
  );
  for (const [weight, desk, phone] of [["400", said("Arial"), said("Roboto")], ["700", said("Arial Bold"), said("Roboto Bold")]] as const) {
    const wide = await bench.evaluate(
      async ([text, w]) => {
        const out: Record<string, number> = {};
        for (const family of ["Ours", "Phone", "Desk"]) {
          // Refused when the machine has none: then nothing was measured, and this says so.
          if ((await document.fonts.load(`${w} 200px ${family}`)).length === 0) throw new Error(`no ${family}`);
          const span = document.createElement("span");
          // Ours at the weight the page has it (450 for words, 600 for names); the others at the nearest they come in.
          Object.assign(span.style, { fontFamily: family, fontWeight: family === "Ours" ? (w === "400" ? "450" : "600") : w });
          span.textContent = text;
          document.body.append(span);
          out[family] = span.getBoundingClientRect().width;
        }
        return out;
      },
      [words[weight]!, weight] as const,
    );
    for (const [name, size, family] of [["Arial", desk, "Desk"], ["Roboto", phone, "Phone"]] as const)
      expect(Math.abs(size - (wide["Ours"]! / wide[family]!) * 100), `${name} ${weight}: ${size}% in the stylesheet, ${(wide["Ours"]! / wide[family]!) * 100} measured`).toBeLessThan(1.6);
  }
  const phone = await context.newPage();
  await phone.route("**/site/-/fonts/**", async (route) => {
    const weight = /stand-in-(400|700)/.exec(route.request().url())?.[1];
    await (weight === undefined ? route.abort() : route.fulfill({ contentType: "font/woff2", body: fontFile(ROBOTO[weight as "400"]) }));
  });
  await phone.route((url) => url.pathname === at, async (route) => {
    const answer = await route.fetch();
    const body = (await answer.text())
      // Ours are in the page itself: taken out, as before they were.
      .replace(/<script type="application\/json" id="faces">[^<]*<\/script>/, "")
      .replaceAll('"Instrument near Arial",', "")
      .replaceAll('"Headline near Arial",', "")
      .replace(/local\("Roboto"\)[^;]*/, 'url("/site/-/fonts/stand-in-400.woff2")')
      .replace(/local\("Roboto Bold"\)[^;]*/g, 'url("/site/-/fonts/stand-in-700.woff2")');
    await route.fulfill({ response: answer, body });
  });
  await phone.goto(at);
  const tall = (on: Page) => on.evaluate(() => ["header.top", "h1", ".lead1", ".hc"].map((q) => [q, Math.round(document.querySelector(q)!.getBoundingClientRect().height)]));
  for (const p of [page, phone]) await p.evaluate(() => document.fonts.ready.then(() => undefined));
  expect(await phone.evaluate(() => [...document.fonts].filter((f) => f.status === "loaded").map((f) => f.family.replaceAll('"', "")))).toContain("Instrument near Roboto");
  for (const width of [360, 375, 384, 393, 412, 430, 768, 1280, 1440]) {
    for (const p of [page, phone]) await p.setViewportSize({ width, height: 900 });
    expect(await tall(phone), `${width}: with Roboto until ours is there`).toEqual(await tall(page));
  }
  await context.close();
}

/** The dry run, in a section the starter has off: staff's preview of the same page with it on, at the page's own address. */
async function dryRun(browser: Browser, request: APIRequestContext, headers: Record<string, string>, at: string): Promise<void> {
  const { draft } = (await (await request.get("/api/practice-admin/public/pages/landing", { headers })).json()) as { draft: { sections: { id: string; on: boolean }[] } };
  const { html } = (await (await request.post("/api/practice-admin/public/preview", { headers, data: { kind: "landing", draft: { ...draft, sections: draft.sections.map((s) => (s.id === "features" ? { ...s, on: true } : s)) } } })).json()) as { html: string };
  // What the program prints is not there before the line that prints it: the dry run held at two of its steps, then let go.
  const run = await browser.newContext({ baseURL: test.info().project.use.baseURL! });
  const held = await run.newPage();
  await held.addInitScript(() => {
    document.addEventListener("DOMContentLoaded", () => {
      const sheet = new CSSStyleSheet();
      sheet.replaceSync("*{animation-play-state:paused!important}");
      document.adoptedStyleSheets = [sheet];
    });
  });
  await held.route((url) => url.pathname === at, (route) => route.fulfill({ contentType: "text/html", body: html }));
  await held.goto(at);
  const hold = (ms: number) => held.evaluate((t) => document.getAnimations().forEach((a) => (a.currentTime = t)), ms);
  for (const [ms, says] of [[500, "top starts at 42"], [3500, "top is now 48"]] as const) {
    await hold(ms);
    await expect(held.getByText(says, { exact: true })).toBeVisible();
    await expect(held.locator(".scene .said")).toBeHidden();
    await expect(held.getByText("Sample passed")).toBeHidden();
  }
  await held.evaluate(() => document.getAnimations().forEach((a) => a.finish()));
  await expect(held.getByText("Prints 48", { exact: true })).toBeVisible();
  await expect(held.locator(".scene .said")).toHaveText("48");
  await expect(held.locator(".scene .said")).toBeVisible();
  await run.close();
  const still = await browser.newContext({ baseURL: test.info().project.use.baseURL!, reducedMotion: "reduce" });
  const page = await still.newPage();
  await page.route((url) => url.pathname === at, (route) => route.fulfill({ contentType: "text/html", body: html }));
  await page.goto(at);
  // With less motion asked for, the last step is there at once.
  expect(await page.evaluate(() => document.getAnimations().length)).toBe(0);
  await expect(page.getByText("Prints 48", { exact: true })).toBeVisible();
  // Every row of cards is full at a desktop's width, and a whole card is its link.
  await page.setViewportSize({ width: 1440, height: 900 });
  const features = page.locator("#features");
  const [list, rows] = await features.locator("ul").evaluate((ul) => {
    const box = ul.getBoundingClientRect();
    const right = new Map<number, number>();
    for (const li of ul.children) {
      const r = li.getBoundingClientRect();
      right.set(Math.round(r.top), Math.max(right.get(Math.round(r.top)) ?? 0, r.right));
    }
    return [box.right, [...right.values()]] as const;
  });
  for (const right of rows) expect(Math.abs(right - list)).toBeLessThan(1.5);
  const card = features.getByRole("listitem").last();
  await card.getByRole("link").focus();
  await card.click({ position: { x: 12, y: 12 }, trial: true });
  expect(await card.evaluate((li) => document.elementFromPoint(li.getBoundingClientRect().left + 12, li.getBoundingClientRect().top + 12)?.closest("a")?.className)).toBe("all");
  await still.close();
}

/** The starter landing page's finish: Learn's own fonts, nothing that moves when they are late, and room for wider ones. */
async function finish(browser: Browser, at: string): Promise<void> {
  const baseURL = test.info().project.use.baseURL!;
  // The home page carries its own faces: with every file late it is in them from the first paint, no line breaks anew, and
  // the scene comes into the room kept for it.
  for (const width of [320, 356, 368, 390, 446, 768, 900, 1440]) {
    const context = await browser.newContext({ baseURL, viewport: { width, height: 900 } });
    const page = await context.newPage();
    for (const late of ["**/site/-/fonts/**", "**/art/**"])
      await page.route(late, async (route) => {
        await new Promise((r) => setTimeout(r, 1500));
        await route.continue();
      });
    await page.addInitScript(() => {
      const seen = window as unknown as { shift: number; largest: number };
      seen.shift = 0;
      new PerformanceObserver((list) => {
        for (const entry of list.getEntries()) seen.shift += (entry as unknown as { value: number }).value;
      }).observe({ type: "layout-shift", buffered: true });
      new PerformanceObserver((list) => {
        for (const entry of list.getEntries()) if ((entry as unknown as { url: string }).url === "") seen.largest = entry.startTime; // the words: the scene is a picture
      }).observe({ type: "largest-contentful-paint", buffered: true });
    });
    const asked: string[] = [];
    page.on("request", (r) => asked.push(new URL(r.url()).pathname));
    await page.goto(at, { waitUntil: "commit" });
    // As soon as there is anything to see, it is in our own face, and neither of its files was asked for.
    await page.waitForFunction(() => performance.getEntriesByName("first-contentful-paint").length > 0);
    expect(await inInstrument(page), `${width}: in our own face`).toBe(true);
    expect(asked.filter((path) => /\/fonts\/(instrument-sans|headline)\./.test(path)), `${width}: its faces came with it`).toEqual([]);
    // The late files have come by now: whatever they could move, they have.
    await page.waitForLoadState("networkidle");
    await page.evaluate(() => document.fonts.ready.then(() => undefined));
    const seen = await page.evaluate(() => ({ ...(window as unknown as { shift: number; largest: number }), first: performance.getEntriesByName("first-contentful-paint")[0]!.startTime }));
    // Under a thousandth is the browser's rounding of glyph edges, not a move anyone sees.
    expect(seen.shift, `${width}: layout shift`).toBeLessThan(0.001);
    expect(seen.largest - seen.first, `${width}: the largest text is in the first paint`).toBeLessThan(50);
    await context.close();
  }
  // Any other page asks for them, reads at once in the stand-in, and ends in ours on the first visit too.
  const other = await browser.newContext({ baseURL });
  const first = await other.newPage();
  await first.route("**/site/-/fonts/**", async (route) => {
    await new Promise((r) => setTimeout(r, 1500));
    await route.continue();
  });
  await first.goto(`${at}/pricing`, { waitUntil: "domcontentloaded" });
  expect(await inInstrument(first), "the words are there before the font").toBe(false);
  await expect.poll(() => inInstrument(first)).toBe(true);
  await other.close();
  // No font of ours comes, and the machine's own is wide: nothing is cut off and nothing spills.
  const context = await browser.newContext({ baseURL, reducedMotion: "reduce" });
  const page = await context.newPage();
  await page.route("**/site/-/fonts/**", (route) => route.abort());
  for (const path of ["", "/pricing", "/blog", "/hall-of-fame"]) {
    await page.goto(`${at}${path}`);
    for (const style of ["", 'body, .btn, input, select { font-family: "DejaVu Sans", Verdana, sans-serif !important; letter-spacing: 0.04em; }']) {
      if (style !== "") await page.addStyleTag({ content: style });
      for (const width of [320, 390, 768, 1440]) {
        await page.setViewportSize({ width, height: 900 });
        expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth), `${path || "landing"}, ${width}, ${style === "" ? "no fonts" : "a wide font"}`).toBeLessThanOrEqual(0);
      }
    }
  }
  await context.close();
}

test("a legal page: refused while a [to fill] is left, then open, linked and read at each width", async ({ page, request }) => {
  const site = await openSite(request);
  const read = (await (await request.get("/api/practice-admin/learn-config", { headers: site.headers })).json()) as { config: { features: Record<string, boolean>; screens: { id: string; state: string }[] }; version: number };
  const config = { ...read.config, features: { ...read.config.features, privacyPage: true }, screens: read.config.screens.map((s) => (s.id === "blog" ? { ...s, state: "on" } : s)) };
  expect((await request.put("/api/practice-admin/learn-config", { headers: site.headers, data: { config, version: read.version } })).status()).toBe(200);

  await consoleSignIn(page, site, site.recoveryCode);
  await page.getByRole("navigation", { name: "Account" }).getByRole("button", { name: "Content", exact: true }).click();
  await page.getByRole("tab", { name: "Landing and blog", exact: true }).click();
  await page.getByRole("button", { name: "Open Privacy policy" }).click();
  await expect(page.getByText("A lawyer must read this page before you publish it.")).toBeVisible();
  await page.getByRole("button", { name: "Save draft" }).click();
  await expect(page.getByText(/^Saved as a draft/)).toBeVisible();
  await page.getByRole("button", { name: "Publish", exact: true }).click();
  await expect(page.getByRole("alert")).toContainText("still has [to fill]");
  expect((await request.get(`/site/${site.slug}/privacy-policy`)).status()).toBe(404);

  const saved = (await (await request.get("/api/practice-admin/public/pages/privacy", { headers: site.headers })).json()) as { draft: object; version: number };
  const draft = JSON.parse(JSON.stringify(saved.draft).replaceAll(/\[to fill[^\]]*\]/g, "Words a lawyer has read")) as object;
  const put = (await (await request.put("/api/practice-admin/public/pages/privacy", { headers: site.headers, data: { draft, version: saved.version } })).json()) as { version: number };
  expect((await request.post("/api/practice-admin/public/pages/privacy/live", { headers: site.headers, data: { live: true, version: put.version } })).status()).toBe(200);
  await page.goto(`/site/${site.slug}/blog`);
  await page.getByRole("navigation", { name: "Footer" }).getByRole("link", { name: "Privacy" }).click();
  await expect(page.getByRole("heading", { level: 1, name: "Privacy policy" })).toBeVisible();
  for (const width of [320, 390, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await clean(page, `privacy, ${width}`);
  }
  await page.goto(`/practice/${site.slug}/blog?learn_v2=1`);
  await expect(page.getByRole("navigation", { name: "Legal" }).getByRole("link", { name: "Privacy" })).toHaveAttribute("href", `/site/${site.slug}/privacy-policy`);
});
