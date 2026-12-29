import AxeBuilder from "@axe-core/playwright";
import { expect, test, type APIRequestContext, type Page } from "@playwright/test";
import type { LearnConfig } from "@parikshaa/core";
import { connect } from "@parikshaa/store";
import { ownerUrl } from "../src/database.js";
import { seedLearnSpace } from "./learn-space-seed.js";

/**
 * A learner's own page, `/u/<username>` (docs/learn/PROOF-BUILD.md P1), on the real API: opened by its owner in Learn, read
 * by anyone with and without a script, shared, renamed and closed; on a laptop in light and in dark, and on a phone of 320.
 * Axe finds nothing serious or critical, and nothing spills sideways.
 */
const unique = () => Math.random().toString(36).slice(2, 8);

async function clean(page: Page, name: string) {
  await page.addStyleTag({ content: "*, *::before, *::after { animation: none !important; transition: none !important; }" });
  const result = await new AxeBuilder({ page }).options({ runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22a", "wcag22aa"] }, rules: { "heading-order": { enabled: true } } }).analyze();
  expect(result.violations.filter((v) => v.impact === "serious" || v.impact === "critical" || v.id === "heading-order").map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(" ")).join(", ")}`), name).toEqual([]);
  expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth), `${name}: sideways`).toBeLessThanOrEqual(0);
}

/** A site with the page on, and a learner with a year behind them: solves of three kinds, and four rated contests. */
async function seeded(request: APIRequestContext) {
  const site = `page-${unique()}`;
  const org = `e2e-page-${unique()}`;
  const email = `asha.${unique()}@learners.e2e.test`;
  const day = await seedLearnSpace(request, { org, site, learner: { name: "Asha Verma", email } });
  const { config, version } = (await (await request.get("/api/practice-admin/learn-config", { headers: day.staff })).json()) as { config: LearnConfig; version: number };
  const saved = await request.put("/api/practice-admin/learn-config", { headers: day.staff, data: { config: { ...config, features: { ...config.features, profilePage: true } }, version } });
  expect(saved.status(), await saved.text()).toBe(200);
  const sql = connect(ownerUrl, { max: 1 });
  try {
    const [me] = await sql.query<{ id: string }>(`SELECT id FROM learners WHERE org_id = $1 AND email = $2`, [org, email]);
    for (const [slug, title, level, tag] of [["web-profile-card", "A profile card", "medium", "layout"], ["ml-one-step", "One step down", "hard", "gradients"]] as const)
      await sql.query(
        `INSERT INTO practice_problems (org_id, id, slug, title, question, difficulty, tags, position, published)
         SELECT org_id, id || $2, $2, $3, question, $4, ARRAY[$5], position + 9, true FROM practice_problems WHERE org_id = $1 AND slug = $6`,
        [org, slug, title, level, tag, day.code!.slug],
      );
    await sql.query(
      `INSERT INTO practice_submissions (org_id, id, learner_id, problem_id, language, answer, status, created_at)
       SELECT p.org_id, 'pg-' || p.id || '-' || d, $2, p.id, 'python', '', 'passed', now() - make_interval(days => d * 9 + (p.position % 5))
         FROM practice_problems p, generate_series(0, 38) d WHERE p.org_id = $1 AND p.question->>'kind' = 'code' AND p.published`,
      [org, me!.id],
    );
    for (const [n, rank, before, after] of [[1, 9, 1200, 1262], [2, 14, 1262, 1241], [3, 3, 1241, 1388], [4, 1, 1388, 1487]] as const) {
      await sql.query(`INSERT INTO contests (org_id, id, slug, title, starts_at, ends_at, problem_ids) VALUES ($1, $2, $3, $4, now() - make_interval(days => $5::int, hours => 2), now() - make_interval(days => $5::int), ARRAY['x'])`, [org, `${site}-c${n}`, `weekly-${n}`, `Weekly contest ${n}`, 60 - n * 10]);
      await sql.query(`INSERT INTO prep_ratings (org_id, contest_id, learner_id, rank, before, after, rated_at) VALUES ($1, $2, $3, $4, $5, $6, now() - make_interval(days => $7::int))`, [org, `${site}-c${n}`, me!.id, rank, before, after, 60 - n * 10]);
    }
  } finally {
    await sql.end();
  }
  const headers = { authorization: `Bearer ${day.token}` };
  const told = await request.put(`/api/practice/${site}/space/profile`, {
    headers,
    data: {
      headline: "Final year CSE, looking for backend roles", about: "I like graphs, and code that says what it does.", cover: "paper", skills: ["C++", "Go", "PostgreSQL"],
      projects: [{ title: "Bus tracker", what: "Shows where the college bus is now, from the driver's phone.", link: "https://example.com/bus", tech: ["Go", "React"] }],
      work: [{ place: "Acme", role: "Intern", from: "2026-05", to: "2026-07", what: "Moved a report from a night job to a page." }],
      education: [{ place: "NIT Trichy", course: "B.Tech, Computer Science", from: "2023-08", to: null }],
      coding: [{ label: "Codeforces", url: "https://codeforces.com/profile/asha" }], social: [{ label: "GitHub", url: "https://github.com/asha" }], other: [], keptBack: [],
    },
  });
  expect(told.status(), await told.text()).toBe(200);
  return { site, day, headers, token: day.token };
}

test("a profile is opened in Learn, read by anyone at its own page, shared, renamed and closed", async ({ page, request, browser }) => {
  test.setTimeout(120_000);
  const s = await seeded(request);
  const [first, second] = [`asha-${unique()}`, `verma-${unique()}`];
  await page.addInitScript(([key, token]) => localStorage.setItem(key!, token!), [`parikshaa.practice.${s.site}.session`, s.token]);
  await page.setViewportSize({ width: 1440, height: 900 });
  expect((await request.get(`/u/${first}`)).status()).toBe(404);

  await page.goto(`/practice/${s.site}/profile?learn_v2=1`);
  await page.getByRole("button", { name: "Share", exact: true }).click();
  const dialog = page.getByRole("dialog", { name: "Share your profile" });
  await dialog.getByRole("textbox").fill(first);
  await dialog.getByRole("checkbox", { name: "Work", exact: true }).uncheck();
  await dialog.getByRole("checkbox", { name: "I am 18 or older" }).check();
  await clean(page, "the words to agree to");
  await dialog.getByRole("button", { name: "Open to others" }).click();
  await expect(page.getByRole("link", { name: new RegExp(`/u/${first}$`) })).toBeVisible();

  // The card, as the picture it is.
  await page.getByRole("button", { name: "Share card" }).click();
  const card = page.getByRole("img", { name: /^Your card/ });
  await expect.poll(() => card.evaluate((img: HTMLImageElement) => img.naturalWidth)).toBe(1200);
  await expect(page.getByRole("textbox", { name: "Your page" })).toHaveValue(new RegExp(`/u/${first}$`));
  await clean(page, "the share dialog");
  await page.getByRole("dialog").getByRole("button", { name: "Done" }).click();

  // Anyone, from either older address, and without a script.
  const context = await browser.newContext();
  const visitor = await context.newPage();
  for (const path of [`/practice/${s.site}/u/${first}?learn_v2=0`, `/practice/${s.site}/profile/${first}?learn_v2=1`]) {
    await visitor.goto(path);
    await visitor.waitForURL(`**/u/${first}`);
  }
  await expect(visitor.getByRole("heading", { level: 1, name: "Asha Verma" })).toBeVisible();
  await expect(visitor.getByRole("region", { name: "Contests" })).toContainText("Weekly contest 4");
  await expect(visitor.getByRole("region", { name: "Work", exact: true })).toHaveCount(0);
  await expect(visitor.getByText("Not verified")).toBeVisible();
  await visitor.getByText("Share", { exact: true }).click();
  await expect(visitor.getByRole("link", { name: /^WhatsApp/ })).toHaveAttribute("href", new RegExp(`^https://wa\\.me/\\?text=.*${first}$`));
  await visitor.getByRole("button", { name: "Copy link" }).click();
  await expect(visitor.getByRole("button", { name: /Copied|Press copy/ })).toBeVisible();
  const still = await (await browser.newContext({ javaScriptEnabled: false })).newPage();
  await still.goto(`/u/${first}`);
  await expect(still.getByRole("region", { name: "Problems solved" })).toContainText("Machine learning");
  await expect(still.getByRole("button", { name: "Copy link" })).toBeHidden();
  await still.context().close();

  // Another name: the first leads to it, and is nobody else's; closed, neither says anything.
  const rename = await request.put(`/api/practice/${s.site}/space/profile/open`, { headers: s.headers, data: { on: true, username: second, adult: true, notice: 2 } });
  expect(rename.status(), await rename.text()).toBe(200);
  await visitor.goto(`/u/${first}`);
  await visitor.waitForURL(`**/u/${second}`);
  await page.reload();
  await page.getByRole("button", { name: "Sharing" }).click();
  await expect(page.getByRole("dialog")).toContainText("It can change again on");
  await page.getByRole("dialog").getByRole("button", { name: "Close to others" }).click();
  await expect(page.getByText("Only you can see this page", { exact: false })).toBeVisible();
  for (const name of [first, second]) {
    expect((await request.get(`/u/${name}`, { maxRedirects: 0 })).status()).toBe(404);
    expect((await request.get(`/u/${name}/card.png`, { maxRedirects: 0 })).status()).toBe(404);
  }
  await visitor.goto(`/u/${second}`);
  await expect(visitor.getByRole("heading", { level: 1, name: "There is no page here" })).toBeVisible();
  await clean(visitor, "no such page");
  await context.close();
});

test("the page reads well on a laptop in light and dark, and on a phone of 320", async ({ page, request }) => {
  const s = await seeded(request);
  const name = `asha-${unique()}`;
  const opened = await request.put(`/api/practice/${s.site}/space/profile/open`, { headers: s.headers, data: { on: true, username: name, adult: true, notice: 2 } });
  expect(opened.status(), await opened.text()).toBe(200);
  for (const [width, theme] of [[1440, "light"], [1440, "dark"], [320, "light"], [320, "dark"]] as const) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto(`/u/${name}`);
    await page.evaluate((t) => localStorage.setItem("parikshaa.learn.theme", t), theme);
    await page.reload();
    await expect(page.locator("html")).toHaveAttribute("data-theme", theme);
    // The newest weeks are in sight, not the year's start.
    expect(await page.getByRole("group", { name: "The year, day by day" }).evaluate((el) => el.scrollLeft + el.clientWidth >= el.scrollWidth - 1)).toBe(true);
    await clean(page, `${width} ${theme}`);
    const shots = process.env["PROFILE_SHOTS"];
    if (shots !== undefined) await page.screenshot({ path: `${shots}/u-${width}-${theme}.png`, fullPage: true });
    await page.getByText("Share", { exact: true }).click();
    await clean(page, `${width} ${theme}, sharing`);
    if (shots !== undefined) await page.screenshot({ path: `${shots}/u-${width}-${theme}-share.png` });
  }
});
