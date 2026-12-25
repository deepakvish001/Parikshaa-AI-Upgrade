import AxeBuilder from "@axe-core/playwright";
import { expect, test, type APIRequestContext, type Page } from "@playwright/test";
// The password hash alone: the whole API would load Fastify into the test runner.
import { hashPassword } from "@parikshaa/api/passwords";
import { connect } from "@parikshaa/store";
import { ownerUrl, ripenLearner, seedPrepOrganisation } from "../src/database.js";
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

/** Learners with coins to spend and a milestone reached, on a site where both may be claimed and bought. */
async function buyers(request: APIRequestContext, names: readonly string[], coins = 500) {
  const s = await seed(request);
  const call = async (method: "GET" | "POST" | "PUT" | "DELETE", token: string, path: string, data?: object) => {
    const res = await request.fetch(`/api${path}`, { method, headers: { authorization: `Bearer ${token}` }, ...(data === undefined ? {} : { data }) });
    const text = await res.text();
    // A refusal is said as one; a deadlock or a broken rule would be a fault of ours.
    expect(res.status(), `${method} ${path}: ${text}`).toBeLessThan(500);
    return { status: res.status(), body: text === "" ? null : (JSON.parse(text) as Record<string, unknown>) };
  };
  const people = [];
  for (const name of names) {
    const email = `${name.toLowerCase()}.${unique()}@learners.e2e.test`;
    const { body } = await call("POST", "", `/practice/${s.site}/signup`, { name, email, password: PASSWORD });
    await ripenLearner(s.owner.id, email, coins);
    people.push({ email, token: String(body!["token"]) });
  }
  const sql = connect(ownerUrl, { max: 1 });
  await sql.query("UPDATE learners SET email_verified_at = now() WHERE email = ANY($1::text[])", [people.map((p) => p.email)]);
  const staff = s.staff.authorization.slice("Bearer ".length);
  const shop = (who: { token: string }) => call("GET", who.token, `/practice/${s.site}/store`).then(({ body }) => body as unknown as { balance: number; items: { id: string; left: number }[]; orders: { id: string; status: string }[] });
  const stock = async (item: string) => Number((await sql.query<{ stock: number }>("SELECT stock FROM prep_store_items WHERE id = $1", [item]))[0]!.stock);
  const add = async (over: object = {}) => String((await call("POST", staff, "/practice-admin/store/items", { title: `Sticker ${unique()}`, kind: "digital", priceCoins: 100, stock: 1, perLearner: 5, ...over })).body!["id"]);
  const buy = (who: { token: string }, item: string, key?: string) => call("POST", who.token, `/practice/${s.site}/store/${item}/redeem`, key === undefined ? {} : { key });
  const takeBack = (who: { token: string }, order: string) => call("DELETE", who.token, `/practice/${s.site}/rewards/claims/${order}`);
  const refuse = (order: string) => call("POST", staff, `/practice-admin/orders/${order}/refuse`, { reason: "It was damaged" });
  return { ...s, staffToken: staff, sql, people, call, shop, stock, add, buy, takeBack, refuse };
}

test("the last one is sold once, however many ask at once, and only its buyer pays", async ({ request }) => {
  // Enough for one learner to win all six rounds and the purchase after them: with 500, one who had won five was
  // refused the sixth for want of coins (402), not for want of stock (CI on main, 25 Dec 2026).
  const s = await buyers(request, ["Meera", "Ravi", "Zoya"], 700);
  try {
    let bought = 0;
    for (let round = 0; round < 6; round += 1) {
      const item = await s.add();
      const before = await Promise.all(s.people.map(async (p) => (await s.shop(p)).balance));
      // Another one first each time.
      const asking = s.people.map((_, i) => s.people[(i + round) % s.people.length]!);
      const answers = await Promise.all(asking.map((p) => s.buy(p, item)));
      expect(answers.map((a) => a.status).sort()).toEqual([201, 409, 409]);
      expect(answers.filter((a) => a.status === 409).map((a) => a.body!["error"])).toEqual(["sold_out", "sold_out"]);
      const winner = s.people.indexOf(asking[answers.findIndex((a) => a.status === 201)]!);
      expect(await Promise.all(s.people.map(async (p) => (await s.shop(p)).balance))).toEqual(before.map((b, i) => (i === winner ? b - 100 : b)));
      expect(await s.stock(item)).toBe(0);
      bought += 1;
    }
    expect((await Promise.all(s.people.map((p) => s.shop(p)))).flatMap((x) => x.orders)).toHaveLength(bought);
    // One tap sent four times is one purchase.
    const item = await s.add({ stock: 5 });
    const taps = await Promise.all([1, 2, 3, 4].map(() => s.buy(s.people[0]!, item, "one-tap-0001")));
    expect(new Set(taps.map((t) => (t.body!["order"] as { id: string }).id)).size).toBe(1);
    expect(await s.stock(item)).toBe(4);
  } finally {
    await s.sql.end();
  }
});

test("an order taken back while staff refuse it, and while it is bought again: coins and stock right whoever is first", async ({ request }) => {
  const s = await buyers(request, ["Meera"]);
  const [meera] = s.people as [{ token: string; email: string }];
  try {
    const item = await s.add();
    for (let round = 0; round < 4; round += 1) {
      const { body } = await s.buy(meera, item);
      const id = (body!["order"] as { id: string }).id;
      expect([(await s.shop(meera)).balance, await s.stock(item)]).toEqual([400, 0]);
      const steps = [() => s.takeBack(meera, id), () => s.refuse(id)];
      const answers = await Promise.all((round % 2 === 0 ? steps : steps.reverse()).map((step) => step()));
      expect(answers.filter((a) => a.status < 300)).toHaveLength(1);
      expect([(await s.shop(meera)).balance, await s.stock(item)]).toEqual([500, 1]);
    }
    // Taken back while the same learner buys it again: whichever is first, what is paid is what is held.
    for (let round = 0; round < 3; round += 1) {
      const { body } = await s.buy(meera, item);
      const id = (body!["order"] as { id: string }).id;
      const steps = [() => s.takeBack(meera, id), () => s.buy(meera, item)];
      await Promise.all((round % 2 === 0 ? steps : steps.reverse()).map((step) => step()));
      const now = await s.shop(meera);
      const held = now.orders.filter((o) => o.status === "placed");
      expect(held.length).toBeLessThanOrEqual(1);
      expect([now.balance, await s.stock(item)]).toEqual([500 - 100 * held.length, 1 - held.length]);
      for (const o of held) expect((await s.takeBack(meera, o.id)).status).toBe(204);
    }
    const paid = await s.sql.query<{ total: string }>("SELECT sum(amount) AS total FROM prep_coins c JOIN learners l ON l.id = c.learner_id WHERE l.email = $1 AND c.rule IN ('store', 'store_refund')", [meera.email]);
    expect(Number(paid[0]!.total)).toBe(0);
  } finally {
    await s.sql.end();
  }
});

test("a milestone's last item goes to one of two, and a claim taken back while staff refuse it puts it back once", async ({ request }) => {
  const s = await buyers(request, ["Meera", "Ravi"]);
  try {
    const item = String((await s.call("POST", s.staffToken, "/practice-admin/engagement/items", { title: "Notebook", description: "", kind: "digital", stock: 1, plusDays: 0 })).body!["id"]);
    const milestone = String((await s.call("POST", s.staffToken, "/practice-admin/engagement/milestones", { milestone: { days: 2, title: "Two days", line: "", translations: {}, coins: 0, daysOff: 0, badgeId: null, itemId: item, claimDays: null, enabled: true } })).body!["id"]);
    await s.sql.query("INSERT INTO learn_milestones_reached (org_id, learner_id, milestone_id, reached_on, source, coins_paid, days_off_paid) SELECT org_id, id, $2, current_date, 'streak', 0, 0 FROM learners WHERE email = ANY($1::text[])", [s.people.map((p) => p.email), milestone]);
    const claim = (who: { token: string }) => s.call("POST", who.token, `/practice/${s.site}/rewards/${milestone}/claim`);
    for (let round = 0; round < 4; round += 1) {
      const answers = await Promise.all(s.people.map((p) => claim(p)));
      expect(answers.map((a) => a.status).sort()).toEqual([201, 409]);
      expect(await s.stock(item)).toBe(0);
      const winner = answers.findIndex((a) => a.status === 201);
      const id = String(answers[winner]!.body!["id"]);
      const steps = [() => s.takeBack(s.people[winner]!, id), () => s.refuse(id)];
      const moves = await Promise.all((round % 2 === 0 ? steps : steps.reverse()).map((step) => step()));
      expect(moves.filter((m) => m.status < 300)).toHaveLength(1);
      expect(await s.stock(item)).toBe(1);
      // A refused claim may not be made again until it is opened again: this round starts from the shelf.
      await s.sql.query("UPDATE prep_store_orders SET refused = false WHERE id = $1", [id]);
    }
    expect((await Promise.all(s.people.map((p) => s.shop(p)))).map((x) => x.balance)).toEqual([500, 500]);
  } finally {
    await s.sql.end();
  }
});

test("what coins buy fits a laptop and phones on both themes, and passes axe, with its dialogs", async ({ browser, request }) => {
  test.setTimeout(120_000);
  const s = await buyers(request, ["Meera"]);
  await s.sql.end();
  const [meera] = s.people as [{ token: string; email: string }];
  const sold = await s.add({ title: "Sticker pack", stock: 9 });
  await s.add({ title: "A very long poster for the wall beside your desk", kind: "physical", priceCoins: 250 });
  await s.add({ title: "Bag", priceCoins: 9000 });
  expect((await s.buy(meera, sold)).status).toBe(201);
  for (const [width, theme] of [[1440, "light"], [390, "dark"], [320, "light"]] as const) {
    const page = await (await browser.newContext({ viewport: { width, height: 800 } })).newPage();
    await asLearner(page, s.site, meera.token, theme);
    await page.goto(`/practice/${s.site}/achievements/rewards/coins?learn_v2=1`);
    await expect(page.getByRole("heading", { name: "My orders" })).toBeVisible();
    await page.getByRole("button", { name: "Coin history" }).click();
    await expect(page.getByText("Bought with coins")).toBeVisible();
    await fits(page);
    expect(await seriousOrCritical(page), `at ${width}`).toEqual([]);
    // By the keyboard: the address form opens, says what is missing, and gives the focus back.
    const buy = page.getByRole("listitem", { name: /^A very long poster/ }).getByRole("button", { name: "Buy" });
    await buy.focus();
    await page.keyboard.press("Enter");
    const dialog = page.getByRole("dialog", { name: "Where should we send it?" });
    await dialog.getByRole("button", { name: "Buy for 250 coins" }).press("Enter");
    await expect(dialog.getByText("PIN code is needed")).toBeVisible();
    await expect(dialog.getByLabel("Name on the parcel")).toBeFocused();
    await fits(page);
    expect(await seriousOrCritical(page), `the form at ${width}`).toEqual([]);
    await page.keyboard.press("Escape");
    await expect(buy).toBeFocused();
  }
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
