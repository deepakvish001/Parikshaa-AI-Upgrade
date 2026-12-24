import AxeBuilder from "@axe-core/playwright";
import { expect, test, type APIRequestContext, type Page } from "@playwright/test";
// The password hash alone: the whole API would load Fastify into the test runner.
import { hashPassword } from "@parikshaa/api/passwords";
import { connect } from "@parikshaa/store";
import { ownerUrl, seedPrepOrganisation } from "../src/database.js";
import { consoleSignIn, turnOnTwoStep } from "./support.js";

/**
 * TP2 lane A end to end on a real Postgres (docs/learn/launch/tp2/TP2-PLAN.md §17): staff add an item and a milestone, correct
 * a learner's day so their streak reaches it, the learner claims it, Finance (and only Finance's page) approves and sends it,
 * and the learner sees it sent. The learner's pages fit a laptop, a phone and a small phone, on both themes, and pass axe.
 */
test.skip(({ browserName }) => browserName !== "chromium", "The rules are the server's; once is enough.");

const unique = () => Math.random().toString(36).slice(2, 8);
const PASSWORD = "a learner's password, long enough";

async function seriousOrCritical(page: Page): Promise<string[]> {
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.addStyleTag({ content: "*, *::before, *::after { animation: none !important; transition: none !important; }" });
  const result = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22a", "wcag22aa"]).analyze();
  return result.violations.filter((v) => v.impact === "serious" || v.impact === "critical").map((v) => `${v.id} (${v.impact}): ${v.help} — ${v.nodes.map((n) => n.target.join(" ")).join(", ")}`);
}
const fits = async (page: Page) => expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);

async function seed(request: APIRequestContext) {
  const ok = async (answer: ReturnType<APIRequestContext["get"]>) => {
    const res = await answer;
    expect(res.status(), await res.text()).toBeLessThan(300);
    return res.status() === 204 ? {} : ((await res.json()) as Record<string, never>);
  };
  const owner = await seedPrepOrganisation(hashPassword);
  const { token } = await ok(request.post("/api/auth/login", { data: { email: owner.email, password: owner.password } }));
  const { recoveryCodes } = await turnOnTwoStep(request, token!, owner.password);
  const staff = { authorization: `Bearer ${String(token)}` };
  const site = `reward-${unique()}`;
  await ok(request.put("/api/practice-admin/site", { headers: staff, data: { slug: site, title: "Reward College", welcome: "", open: true } }));
  const { config, version } = (await ok(request.get("/api/practice-admin/learn-config", { headers: staff }))) as unknown as { config: { screens: { id: string; state: string }[]; features: Record<string, boolean> }; version: number };
  await ok(
    request.put("/api/practice-admin/learn-config", {
      headers: staff,
      data: { config: { ...config, screens: config.screens.map((s) => (s.id === "achievements" ? { ...s, state: "on" } : s)), features: { ...config.features, streakPanel: true, rewards: true, whatsNew: true } }, version },
    }),
  );
  await ok(request.put("/api/practice-admin/engagement/rules", { headers: staff, data: { rules: { lesson: true, revision: true, quizRight: 5, lateDayOff: true, minAccountDays: 0, addressKeepDays: 30, rewardsNote: "" }, version: 0 } }));
  const lesson = await ok(request.post("/api/practice-admin/lessons", { headers: staff, data: { title: "Queues", body: "First in, first out.", estMinutes: 5, published: true } }));
  // Finance: an account of its own, with two-step sign-in.
  const finance = { email: `finance.${unique()}@${owner.email.split("@")[1]!}`, password: "a finance password, long enough" };
  await ok(request.post("/api/staff", { headers: staff, data: { ...finance, name: "Meena Iyer", role: "finance" } }));
  const { token: financeToken } = await ok(request.post("/api/auth/login", { data: finance }));
  const financeCodes = (await turnOnTwoStep(request, financeToken!, finance.password)).recoveryCodes;
  // A learner with a confirmed email and today's day kept by a lesson.
  const email = `asha.${unique()}@learners.e2e.test`;
  const { token: learner } = await ok(request.post(`/api/practice/${site}/signup`, { data: { name: "Asha Verma", email, password: PASSWORD } }));
  const sql = connect(ownerUrl, { max: 1 });
  await sql.query("UPDATE learners SET email_verified_at = now() WHERE email = $1", [email]);
  await sql.end();
  const mine = { authorization: `Bearer ${String(learner)}` };
  await ok(request.post(`/api/practice/${site}/lessons/${String(lesson["slug"])}/done`, { headers: mine }));
  return { site, staff, owner, ownerCode: recoveryCodes[0]!, finance, financeCode: financeCodes[0]!, learner: String(learner), email };
}

async function asLearner(page: Page, site: string, token: string, theme: "dark" | "light") {
  await page.addInitScript(([key, value, t]) => {
    localStorage.setItem(key!, value!);
    localStorage.setItem("parikshaa.learn.theme", t!);
  }, [`parikshaa.practice.${site}.session`, token, theme]);
}
const nav = (page: Page) => page.getByRole("navigation", { name: "Account" });

// On a real Postgres with a pool of connections: the unit tests' database runs one transaction at a time.
test("what comes at once is paid once: the day's coin cap, and one day off", async ({ request }) => {
  const s = await seed(request);
  const { staff } = s;
  const mine = { authorization: `Bearer ${s.learner}` };
  const json = async (res: Awaited<ReturnType<APIRequestContext["get"]>>) => {
    expect(res.status(), await res.text()).toBeLessThan(300);
    return (await res.json()) as Record<string, never>;
  };
  const { config, version } = (await json(await request.get("/api/practice-admin/learn-config", { headers: staff }))) as unknown as { config: { coins: Record<string, number> }; version: number };
  await json(await request.put("/api/practice-admin/learn-config", { headers: staff, data: { config: { ...config, coins: { ...config.coins, dailyCap: 22 } }, version } }));
  const slugs: string[] = [];
  for (let i = 0; i < 12; i += 1) slugs.push(String((await json(await request.post("/api/practice-admin/lessons", { headers: staff, data: { title: `At once ${i}`, body: "Read me.", estMinutes: 5, published: true } })))["slug"]));
  // One lesson (5 coins) was finished in the seed.
  const answers = await Promise.all(slugs.map((slug) => request.post(`/api/practice/${s.site}/lessons/${slug}/done`, { headers: mine })));
  expect(answers.map((r) => r.status())).toEqual(slugs.map(() => 200));
  const { history } = (await json(await request.get(`/api/practice/${s.site}/coins`, { headers: mine }))) as unknown as { history: { rule: string; amount: number }[] };
  expect(history.filter((h) => h.rule === "lesson").reduce((n, h) => n + h.amount, 0)).toBe(22);

  // Someone who did nothing today: four taps take one of the month's two.
  const { token } = await json(await request.post(`/api/practice/${s.site}/signup`, { data: { name: "Ravi", email: `ravi.${unique()}@learners.e2e.test`, password: PASSWORD } }));
  const his = { authorization: `Bearer ${String(token)}` };
  const off = await Promise.all([1, 2, 3, 4].map(() => request.post(`/api/practice/${s.site}/streak/freeze`, { headers: his })));
  expect(off.map((r) => r.status())).toEqual([200, 200, 200, 200]);
  expect(await json(await request.get(`/api/practice/${s.site}/home`, { headers: his }))).toMatchObject({ freezesLeft: 1, todayKept: true, frozenToday: true });
});

test("a reward from the console to the learner: item, milestone, a corrected day, a claim, Finance, sent", async ({ browser, page, request }) => {
  test.setTimeout(150_000);
  const s = await seed(request);

  // The owner adds an item and a milestone that gives it, writes a window, and corrects yesterday for the learner.
  await consoleSignIn(page, s.owner, s.ownerCode);
  await nav(page).getByRole("button", { name: "Commerce", exact: true }).click();
  await page.getByRole("tab", { name: "Rewards", exact: true }).click();
  const rewards = page.getByRole("region", { name: "Rewards" });
  await expect(rewards.getByText("Nothing to check.", { exact: false })).toBeVisible();
  await rewards.getByRole("tab", { name: "Items" }).click();
  await rewards.getByRole("button", { name: "Add an item" }).click();
  await rewards.getByLabel("Title", { exact: true }).fill("A signed certificate");
  await rewards.getByLabel(/How many there are/).fill("3");
  expect(await seriousOrCritical(page)).toEqual([]);
  await rewards.getByRole("button", { name: "Save item" }).click();
  await expect(rewards.getByText("Item saved.")).toBeVisible();
  await rewards.getByRole("tab", { name: "Milestones" }).click();
  await expect(rewards.getByText("300 days", { exact: true })).toBeVisible();
  expect(await seriousOrCritical(page)).toEqual([]);
  await rewards.getByRole("button", { name: "Add a milestone" }).click();
  await rewards.getByLabel("Days in one streak").fill("2");
  await rewards.getByLabel("Title", { exact: true }).fill("Two in a row");
  await rewards.getByLabel(/Item to claim/).selectOption({ label: "A signed certificate" });
  await rewards.getByRole("checkbox", { name: "On" }).check();
  await expect(rewards.getByText(/About 0 learners have a streak this long now/)).toBeVisible();
  await rewards.getByRole("button", { name: "Save milestone" }).click();
  await expect(rewards.getByText("Milestone saved.")).toBeVisible();

  await nav(page).getByRole("button", { name: "Site settings", exact: true }).click();
  await page.getByRole("tab", { name: "What's new", exact: true }).click();
  await page.getByRole("button", { name: "Write a window" }).click();
  await page.getByLabel("Name, for our team").fill("Milestones");
  await page.getByLabel("Title of page 1").fill("Your streak now pays");
  await page.getByRole("textbox", { name: /^Words/ }).fill("Reach a milestone and see what it gives.");
  await page.getByRole("checkbox", { name: "On" }).check();
  expect(await seriousOrCritical(page)).toEqual([]);
  await page.getByRole("button", { name: "Save", exact: true }).click();
  await expect(page.getByText("Showing", { exact: true })).toBeVisible();

  await nav(page).getByRole("button", { name: "Community", exact: true }).click();
  await page.getByRole("tab", { name: "Badges and streaks", exact: true }).click();
  await expect(page.getByText("Ten days, none missed").or(page.getByText("10 days in one streak", { exact: false })).first()).toBeVisible();
  expect(await seriousOrCritical(page)).toEqual([]);
  await page.getByRole("tab", { name: "One learner" }).click();
  await page.getByRole("searchbox").fill(s.email);
  await page.getByRole("button", { name: "Find", exact: true }).click();
  await page.getByRole("button", { name: /^Open Asha Verma/ }).click();
  await expect(page.getByRole("heading", { name: "1 day now, best 1" })).toBeVisible();
  await page.getByRole("group", { name: "The last 60 days" }).getByRole("button").nth(58).click();
  await page.getByLabel(/Reason, shown to the learner/).fill("The site was down that evening");
  expect(await seriousOrCritical(page)).toEqual([]);
  await page.getByRole("button", { name: "Correct the day" }).click();
  await expect(page.getByRole("heading", { name: "2 days now, best 2" })).toBeVisible();

  // The learner: the window once, the flame's panel, the path, the claim.
  const learnerPage = await (await browser.newContext({ viewport: { width: 1440, height: 900 } })).newPage();
  await asLearner(learnerPage, s.site, s.learner, "dark");
  await learnerPage.goto(`/practice/${s.site}/achievements?learn_v2=1`);
  const window = learnerPage.getByRole("dialog", { name: "What's new" });
  await expect(window.getByRole("heading", { name: "Your streak now pays" })).toBeVisible();
  expect(await seriousOrCritical(learnerPage)).toEqual([]);
  await window.getByRole("button", { name: "Done" }).click();
  await learnerPage.getByRole("button", { name: /^Streak: 2 days/ }).click();
  const panel = learnerPage.getByRole("dialog", { name: "Your streak" });
  await expect(panel.getByRole("heading", { name: "2 days in a row" })).toBeVisible();
  await expect(panel.getByText("The site was down that evening")).toBeVisible();
  expect(await seriousOrCritical(learnerPage)).toEqual([]);
  await learnerPage.keyboard.press("Escape");
  await learnerPage.getByRole("tab", { name: "Rewards" }).click();
  const stop = learnerPage.getByRole("listitem").filter({ hasText: "Two in a row" });
  await stop.getByRole("button", { name: "Claim" }).click();
  await learnerPage.getByRole("dialog", { name: "Claim this reward?" }).getByRole("button", { name: "Claim" }).click();
  await expect(stop.getByText("Being checked")).toBeVisible();
  expect(await seriousOrCritical(learnerPage)).toEqual([]);

  // Finance sees one group with one page, checks the claim and sends it.
  const desk = await (await browser.newContext()).newPage();
  await consoleSignIn(desk, s.finance, s.financeCode);
  await nav(desk).getByRole("button", { name: "Commerce", exact: true }).click();
  await expect(nav(desk).getByRole("button", { name: "Content", exact: true })).toHaveCount(0);
  await desk.getByRole("button", { name: "Open A signed certificate for Asha Verma" }).click();
  await expect(desk.getByText(/1 a lesson only/)).toBeVisible();
  expect(await seriousOrCritical(desk)).toEqual([]);
  await desk.getByRole("button", { name: "Approve" }).click();
  await desk.getByRole("button", { name: "To send (1)" }).click();
  await desk.getByRole("button", { name: "Open A signed certificate for Asha Verma" }).click();
  await desk.getByRole("button", { name: "Mark sent" }).click();
  await expect(desk.getByText("Marked sent.", { exact: false })).toBeVisible();

  // The window does not come back, and the claim is sent.
  await learnerPage.reload();
  await expect(stop.getByText(/^Sent /)).toBeVisible();
  await expect(window).toHaveCount(0);

  // On paper and on phones it fits, and passes axe.
  for (const [width, theme] of [[1440, "light"], [390, "dark"], [320, "light"]] as const) {
    const small = await (await browser.newContext({ viewport: { width, height: 800 } })).newPage();
    await asLearner(small, s.site, s.learner, theme);
    for (const [path, heading] of [["achievements", "Your badges"], ["achievements/rewards", "Streak milestones"]] as const) {
      await small.goto(`/practice/${s.site}/${path}?learn_v2=1`);
      await expect(small.getByRole("heading", { name: heading })).toBeVisible();
      await fits(small);
      expect(await seriousOrCritical(small), `${path} at ${width}`).toEqual([]);
    }
    await small.getByRole("button", { name: /^Streak: 2 days/ }).click();
    await expect(small.getByRole("dialog", { name: "Your streak" })).toBeInViewport({ ratio: width > 390 ? 1 : 0.9 });
    await fits(small);
    expect(await seriousOrCritical(small), `the panel at ${width}`).toEqual([]);
  }
});
