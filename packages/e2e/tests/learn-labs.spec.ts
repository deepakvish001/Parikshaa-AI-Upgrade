import AxeBuilder from "@axe-core/playwright";
import { expect, test, type APIRequestContext, type APIResponse, type Page } from "@playwright/test";
import { createServer } from "node:http";
import type { AddressInfo } from "node:net";
import { hashPassword } from "@parikshaa/api/passwords";
import { seedOrganisation } from "../src/database.js";
import { ownAddress, turnOnTwoStep } from "./support.js";
import { answered, answerOf, seedCatalogue, seedLab, wrongOf } from "./learn-labs-seed.js";
import { pasteOver } from "./web-studio-seed.js";

/**
 * A notebook in Labs (docs/learn/DATA-LABS.md DL1; row 198) in a real browser: Python comes from this site, reads our table,
 * draws, fails in plain words, is stopped in an endless loop, and keeps the learner's cells. What it runs can reach
 * nothing: not this page's session, not this site, not another. `LB_SHOTS=<dir>` keeps a picture of each step.
 */
async function ok(res: Promise<APIResponse>, status = 200) {
  const got = await res;
  expect(got.status(), await got.text()).toBe(status);
  return (await got.json()) as Record<string, any>;
}
async function seed(request: APIRequestContext, labs: "on" | "off"): Promise<{ readonly site: string; readonly org: string; readonly token: string }> {
  const name = Math.random().toString(36).slice(2, 8);
  const site = `learn-labs-${name}`;
  const org = `e2e-learn-labs-${name}`;
  const owner = await seedOrganisation(hashPassword, org, "Nalanda Institute of Technology");
  const signedIn = await ok(request.post("/api/auth/login", { data: { email: owner.email, password: owner.password } }));
  await turnOnTwoStep(request, signedIn["token"], owner.password);
  const headers = { authorization: `Bearer ${signedIn["token"]}` };
  await ok(request.put("/api/practice-admin/site", { headers, data: { slug: site, title: "Nalanda Practice", welcome: "", open: true } }));
  const { config, version } = await ok(request.get("/api/practice-admin/learn-config", { headers }));
  const screens = config.screens.map((s: { id: string }) => (s.id === "labs" ? { ...s, state: labs } : s));
  await ok(request.put("/api/practice-admin/learn-config", { headers, data: { version, config: { ...config, launch: false, screens } } }));
  const learner = await ok(request.post(`/api/practice/${site}/signup`, { headers: ownAddress(), data: { name: "Asha Verma", email: `asha.${name}@example.com`, password: "a long enough password" } }), 201);
  return { site, org, token: learner["token"] };
}

const shots = process.env["LB_SHOTS"];
async function fits(page: Page, name: string) {
  for (const [width, height] of [[390, 844], [1440, 900]] as const) {
    await page.setViewportSize({ width, height });
    await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth), { message: `${name} at ${width}`, timeout: 3000 }).toBeLessThanOrEqual(0);
    // Nor may a pane of a lab scroll sideways, which the page's own width does not tell.
    expect(await page.locator(".dl-scroll:visible").evaluateAll((all) => all.filter((e) => e.scrollWidth > e.clientWidth + 1).length), `${name} at ${width}: panes`).toBe(0);
    expect(await page.evaluate(() => (document.querySelector(".ln-focus") === null ? 0 : document.documentElement.scrollHeight - window.innerHeight)), `${name} at ${width}: a focus screen stands still`).toBeLessThanOrEqual(0);
    // From its top: scrolled, the bar that stays covers what is passing under it, and axe takes that for a small button.
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.addStyleTag({ content: "*, *::before, *::after { animation: none !important; transition: none !important; }" });
    const result = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22a", "wcag22aa"]).analyze();
    expect(result.violations.filter((v) => v.impact === "serious" || v.impact === "critical").map((v) => `${v.id}: ${v.nodes.map((n) => `${n.target.join(" ")} ${n.failureSummary ?? ""}`).join(", ")}`), `${name} at ${width}`).toEqual([]);
    if (shots !== undefined) await page.screenshot({ path: `${shots}/${name}-${width}.png`, fullPage: true });
  }
}
/** The judge starts Python and pandas afresh for each table. */
const JUDGED = { timeout: 45_000 };
const begin = async (page: Page, request: APIRequestContext, theme: "dark" | "light") => {
  page.setDefaultTimeout(15_000);
  const { site, org, token } = await seed(request, "on");
  await page.addInitScript(([key, value, t]) => {
    localStorage.setItem(key!, value!);
    localStorage.setItem("parikshaa.learn.theme", t!);
  }, [`parikshaa.practice.${site}.session`, token, theme]);
  return { site, org, token, main: page.getByRole("main"), open: (path: string) => page.goto(`/practice/${site}/${path}?learn_v2=1`) };
};
const cell = (page: Page, n: number) => page.getByRole("region", { name: `Cell ${n}`, exact: true });
const write = (page: Page, n: number, code: string) => pasteOver(page, cell(page, n).getByRole("textbox"), code);
const run = (page: Page, n: number) => cell(page, n).getByRole("button", { name: `Run cell ${n}` }).click();
/** The first start of Python: seconds, and more on a busy machine in three browsers at once. */
const UP = { timeout: 90_000 };

test("a lab, from its first activity to its result: right only on the judge's word, on both tables", async ({ page, request }) => {
  test.setTimeout(300_000);
  const { org, open, main } = await begin(page, request, "dark");
  await seedLab(org);
  await open("labs");
  await expect(main.getByText("10 activities, about 40 minutes")).toBeVisible();
  await main.getByRole("link", { name: "Start Mandi prices" }).click();
  await expect(main.getByRole("heading", { level: 1, name: "Mandi prices" })).toBeVisible();
  const mine = main.getByRole("tabpanel");
  const one = (title: string) => mine.getByRole("listitem").filter({ has: page.getByRole("button", { name: title }) });
  const own = (id: string) => main.locator(`[data-cell="${id}"]`);
  const code = (id: string, source: string) => pasteOver(page, own(id).getByRole("textbox"), source);
  const check = (title: string) => one(title).getByRole("button", { name: "Check", exact: true }).click();

  await main.getByRole("button", { name: "Start Python" }).click();
  await expect(own("head").getByRole("table")).toBeVisible(UP);
  await fits(page, "lab-dark");

  // Not right yet, and why; a value written by hand is right on the learner's table alone.
  const onions = "Keep only the onions";
  await check(onions);
  await expect(one(onions)).toContainText("Write your code in this activity's cell first.");
  await code("onion", wrongOf("onion", "small-o"));
  await check(onions);
  await expect(one(onions)).toContainText("onion has 0 rows. It should have 4,772.", JUDGED);
  await code("onion", `${answerOf("onion")}\nonion.tail(2)`);
  await own("onion").getByRole("button", { name: /^Run/ }).click();
  await expect(own("onion")).toContainText("2 rows × 6 columns");
  await check(onions);
  await expect(one(onions)).toContainText("Right, in 2 tries.", JUDGED);
  await one(onions).getByRole("button", { name: "Next" }).click();
  const states = "Two states";
  await code("two", wrongOf("two", "the-word-or"));
  await check(states);
  await expect(one(states)).toContainText("ValueError", JUDGED);
  await code("two", wrongOf("two", "mandis-by-hand"));
  await check(states);
  await expect(one(states)).toContainText("Right on your table, but not on a second one", JUDGED);
  await fits(page, "lab-second-table");
  await code("two", answerOf("two"));
  await check(states);
  await expect(one(states)).toContainText("Right, in 3 tries.", JUDGED);

  // Hints one by one, then our answer, put in the cell.
  const three = "Three columns";
  await one(three).getByRole("button", { name: three }).click();
  for (const name of ["Hint", "Hint 2 of 3", "Hint 3 of 3", "Show the answer"]) await one(three).getByRole("button", { name, exact: true }).click();
  await expect(one(three).getByRole("list", { name: "Hints" }).getByRole("listitem")).toHaveCount(3);
  await one(three).getByRole("button", { name: "Put it in the cell" }).click();
  await expect(own("short")).toContainText('two[["date", "mandi", "price"]]');
  await check(three);
  await expect(one(three)).toContainText("Right, with help.", JUDGED);

  for (const [id, title] of [["high", "High price, low supply"], ["clean", "Fill them fairly"], ["monthly", "One price a month"]] as const) {
    await one(title).getByRole("button", { name: title }).click();
    await code(id, answerOf(id));
    await check(title);
    await expect(one(title)).toContainText("Right, first try.", JUDGED);
  }
  // Our answers are right in the browser's own pandas too: every cell runs, to the chart.
  await main.getByRole("button", { name: "Run all" }).click();
  await expect(own("chart").getByRole("img", { name: "Chart: Onion, average price in each month" })).toBeVisible(UP);
  await expect(main.getByRole("region").getByRole("alert")).toHaveCount(0);

  const top = "The highest of them";
  await one(top).getByRole("button", { name: top }).click();
  await one(top).getByRole("textbox", { name: "Your answer" }).fill("₹3,870");
  await one(top).getByRole("button", { name: "Check" }).click();
  await expect(one(top)).toContainText("Right, first try.");
  for (const [title, option] of [["How many gaps?", "464"], ["When do onions cost the most?", "November"]] as const) {
    await one(title).getByRole("button", { name: title }).click();
    if (option === "464") {
      await one(title).getByRole("button", { name: "120" }).click();
      await expect(one(title)).toContainText("how many are not empty");
    }
    await one(title).getByRole("button", { name: option }).click();
    await expect(one(title)).toContainText("Right,");
  }

  // All of it is with the account: another visit, on a device that kept nothing.
  await expect(main.getByText("Saved to your account")).toBeVisible();
  await page.evaluate(() => Object.keys(localStorage).filter((k) => k.includes("notebook")).forEach((k) => localStorage.removeItem(k)));
  // Today has it to go on with, and the day is kept: of the nine, eight were right without our answer.
  await open("");
  const begun = main.getByRole("region", { name: "A lab you began" });
  await expect(begun.getByText("9 of 10 activities done")).toBeVisible();
  await expect(main.getByText("1 day streak")).toBeVisible();
  await expect(main.getByRole("region", { name: "This week" }).locator("[aria-current=date]")).toContainText("9 right in labs");
  await fits(page, "lab-today");
  await begun.getByRole("link", { name: "Continue: Mandi prices" }).click();
  await expect(main.getByText("9 of 10")).toBeVisible();
  await expect(own("onion")).toContainText("onion.tail(2)");
  const why = "Why not one average?";
  await one(why).getByRole("button", { name: "Garlic and onion prices are far apart" }).click();
  await one(why).getByRole("button", { name: "See your result" }).click();
  await expect(main.getByText("Finished")).toBeVisible();
  await expect(main.getByText("6 of 10")).toBeVisible();
  await fits(page, "lab-result");
  await main.getByRole("link", { name: "All labs" }).click();
  // The catalogue counts it, in its track, and has no other lab to offer next.
  await main.getByRole("button", { name: "Questions to a table 1 of 1 lab done" }).click();
  await expect(page.getByRole("dialog").getByRole("link", { name: "Find rows and fill gaps Mandi prices. Done" })).toBeVisible();
  await expect(main.getByRole("link", { name: /^(Start|Go on) / })).toHaveCount(0);
});

/** Our answers hold in the browser's own pandas, its SQLite and NumPy alone, down to the charts: scripts/labs-in-browser.mjs has every lab, and draws nothing. */
for (const [name, title, charts, last] of [
  ["tiffin-orders", "Tiffin orders", ["Rupees from each area", "Orders on each day of the week"], "Which area pays the most?"],
  ["city-cycles", "City cycles", ["Rides that began in each hour"], "Two plans, side by side"],
  ["night-photo", "A small photo", ["The street at night", "edges"], "Make it soft"],
] as const) {
  test(`${title}: our answers run in the browser to the last chart, and the judge says so too`, async ({ page, request }) => {
    test.setTimeout(240_000);
    const { site, org, token, open, main } = await begin(page, request, name === "tiffin-orders" ? "dark" : "light");
    await seedLab(org, name);
    const headers = { authorization: `Bearer ${token}` };
    // As it comes first: an activity's cell is not its answer.
    await open(`labs/${name}`);
    await expect(main.getByRole("heading", { level: 1, name: title })).toBeVisible();
    await fits(page, `${name}-first`);
    await ok(request.put(`/api/practice/${site}/labs/${name}/cells`, { headers, data: { cells: answered(name), saves: 0 } }));
    await page.reload();
    await main.getByRole("button", { name: "Start Python" }).click();
    await expect(main.getByRole("button", { name: "Run all" })).toBeEnabled(UP);
    await main.getByRole("button", { name: "Run all" }).click();
    for (const chart of charts) await expect(main.getByRole("img", { name: `Chart: ${chart}` })).toBeVisible(UP);
    // The last of them has run, and none of them failed.
    await expect(main.getByRole("button", { name: "Run all" })).toBeEnabled(UP);
    await expect(main.getByRole("region").getByRole("alert")).toHaveCount(0);
    const activity = main.getByRole("tabpanel").getByRole("listitem").filter({ has: page.getByRole("button", { name: last }) });
    await activity.getByRole("button", { name: last }).click();
    await activity.getByRole("button", { name: "Check", exact: true }).click();
    await expect(activity).toContainText("Right, first try.", JUDGED);
    await fits(page, `${name}-done`);
  });
}

test("a lab with a model: scikit-learn comes with the cell that uses it, and guesses are scored on answers nobody is told", async ({ page, request }) => {
  test.setTimeout(240_000);
  const { site, org, token, open, main } = await begin(page, request, "dark");
  await seedLab(org, "flat-rents");
  const headers = { authorization: `Bearer ${token}` };
  await open("labs/flat-rents");
  await expect(main.getByRole("heading", { level: 1, name: "Flat rents" })).toBeVisible();
  await ok(request.put(`/api/practice/${site}/labs/flat-rents/cells`, { headers, data: { cells: answered("flat-rents"), saves: 0 } }));
  await page.reload();
  await main.getByRole("button", { name: "Start Python" }).click();
  await expect(main.getByText("Python is ready")).toBeVisible(UP);
  await main.getByRole("button", { name: "Run all" }).click();
  await expect(main.getByText("Getting scikit-learn, 19 MB the first time…")).toBeVisible(UP);
  await expect(main.getByText("Python is ready")).toBeVisible(UP);
  await expect(main.getByRole("region").getByRole("alert")).toHaveCount(0);

  const last = main.getByRole("listitem").filter({ has: page.getByRole("button", { name: /Guess, and be scored$/ }) });
  await last.getByRole("button", { name: /Guess, and be scored$/ }).click();
  await expect(last).toContainText("Scored by mean absolute error.");
  await last.getByRole("button", { name: "Check", exact: true }).click();
  await expect(last).toContainText("Right, first try.", JUDGED);
  for (const name of ["Your table", "Second table", "Your best"]) await expect(last.getByText(name, { exact: true })).toBeVisible();
  await expect(last.getByText("How others did shows here once 5 learners are past the bar.")).toBeVisible();
  await expect(last.getByRole("heading", { name: "Our model" })).toHaveCount(0);
  await fits(page, "flat-rents-scored");
  // What the page was given has the bar and no answer, and says nothing of a second table's.
  const given = await (await request.get(`/api/practice/${site}/labs/flat-rents`, { headers })).text();
  expect(given).toContain('"bar"');
  expect(given).not.toContain("answers");
  await last.getByRole("button", { name: "Show our model" }).click();
  await expect(last.getByRole("heading", { name: "Our model" })).toBeVisible();
});

test("the catalogue: every lab of ours in its track, and every table with its file", async ({ page, request }) => {
  test.setTimeout(120_000);
  const { org, open, main } = await begin(page, request, "light");
  const labs = await seedCatalogue(org);
  await open("labs");
  await expect(main.getByText(`0 of ${labs} labs done`)).toBeVisible();
  // Each is in a track, so none is left over; the tracks' own counts add up to all of them.
  await expect(main.getByRole("heading", { name: "More labs" })).toHaveCount(0);
  const counts = await main.getByRole("table").getByRole("button").locator("small").allInnerTexts();
  expect(counts.reduce((n, c) => n + Number.parseInt(c, 10), 0)).toBe(labs);
  await fits(page, "catalogue-light");
  await main.getByRole("button", { name: /Clean a messy table/ }).click();
  const pop = page.getByRole("dialog", { name: "Clean a messy table" });
  await expect(pop.getByRole("link", { name: /Duplicates and wrong types/ })).toBeVisible();
  await fits(page, "catalogue-track");
  await pop.getByRole("link", { name: /Duplicates and wrong types/ }).click();
  await expect(main.getByRole("heading", { level: 1, name: "Tiffin orders" })).toBeVisible();

  await page.addInitScript(() => {
    localStorage.setItem("parikshaa.learn.text", "hi-Latn");
    localStorage.setItem("parikshaa.learn.theme", "dark");
  });
  await open("labs/tables");
  await main.getByRole("searchbox", { name: "Find a table" }).fill("orders.csv");
  const one = main.getByRole("group").filter({ hasText: "8,277 rows" });
  await one.locator("summary").click();
  await expect(one.getByText("Kitni plate")).toBeVisible();
  await fits(page, "tables-dark");
  const [file] = await Promise.all([page.waitForEvent("download"), one.getByRole("link", { name: /Download/ }).click()]);
  expect(file.suggestedFilename()).toBe("orders.csv");
  await main.getByRole("searchbox", { name: "Find a table" }).fill("");
  await fits(page, "tables-all-dark");
});

test("a lab in Hinglish and light, on a phone, and signed out", async ({ page, request }) => {
  test.setTimeout(120_000);
  const { site, org, open, main } = await begin(page, request, "light");
  await seedLab(org);
  await page.addInitScript(() => localStorage.setItem("parikshaa.learn.text", "hi-Latn"));
  await page.setViewportSize({ width: 390, height: 844 });
  await open("labs/mandi-prices");
  await expect(main.getByRole("heading", { level: 1, name: "Mandi ke bhaav" })).toBeVisible();
  await main.getByRole("button", { name: "Kitni jagah khaali?" }).click();
  await main.getByRole("button", { name: "4,772" }).click();
  await expect(main.getByText("12,000 me se kitni bhari hain?")).toBeVisible();
  await main.getByRole("tab", { name: "Notebook" }).click();
  await expect(main.getByText("Writing code is easier on a laptop.")).toBeVisible();
  await fits(page, "lab-light");
  // The answers and the second table are never in what the page is given.
  const given = await (await request.get(`/api/practice/${site}/labs/mandi-prices`)).text();
  for (const secret of ["isin([\"", "Solapur", "3870", "correct"]) expect(given).not.toContain(secret);

  await page.addInitScript((key) => localStorage.removeItem(key), `parikshaa.practice.${site}.session`);
  await page.setViewportSize({ width: 1440, height: 900 });
  await open("labs/mandi-prices");
  await expect(main.getByText("to check your answer and get hints")).toBeVisible();
  await expect(main.getByRole("button", { name: "Check", exact: true })).toHaveCount(0);
});

test("a notebook: the table read, a chart, an error in plain words, Stop, and the cells kept", async ({ page, request }) => {
  test.setTimeout(240_000);
  const { open, main } = await begin(page, request, "dark");
  await open("labs");
  await expect(main.getByRole("heading", { level: 1, name: "Labs" })).toBeVisible();
  await fits(page, "home-dark");
  await main.getByRole("link", { name: "Open Mandi prices, the free notebook" }).click();
  await expect(main.getByRole("heading", { level: 1, name: "Mandi prices" })).toBeVisible();
  await expect(cell(page, 1).getByRole("button", { name: "Run cell 1" })).toBeDisabled();
  const from = Date.now();
  await main.getByRole("button", { name: "Start Python" }).click();
  await expect(cell(page, 2).getByRole("table")).toBeVisible(UP);
  test.info().annotations.push({ type: "first table", description: `${Date.now() - from} ms` });
  await expect(cell(page, 2).getByRole("columnheader")).toHaveText(["date", "mandi", "state", "crop", "price", "arrivals"]);
  await expect(cell(page, 2)).toContainText("5 rows × 6 columns");
  await expect(cell(page, 3)).toContainText("price     11536 non-null");
  await expect(main.getByText("12,000 rows, 6 columns").first()).toBeVisible();

  // A cell that needs one not run yet; then in their order, and a chart.
  await run(page, 5);
  await expect(cell(page, 5).getByRole("alert")).toContainText("NameError: name 'onion' is not defined");
  await run(page, 4);
  await expect(cell(page, 4)).toContainText("8 rows × 3 columns");
  await run(page, 5);
  await expect(cell(page, 5).getByRole("img", { name: "Chart: Onion, average price in each month" })).toBeVisible(UP);
  await fits(page, "notebook-dark");

  // The learner's own: Shift Enter runs, a wrong column says where, and an endless loop is stopped.
  await write(page, 6, 'print("so far")\ndf["prise"]');
  await page.keyboard.press("Shift+Enter");
  await expect(cell(page, 6).getByRole("alert")).toContainText("KeyError: 'prise'");
  await expect(cell(page, 6)).toContainText("Line 2 of this cell.");
  await expect(cell(page, 6)).toContainText("so far");
  await write(page, 6, "while True:\n    pass");
  await run(page, 6);
  await main.getByRole("button", { name: "Stop" }).click();
  await expect(cell(page, 6)).toContainText("You stopped this cell.");
  await expect(main.getByText("so its variables are gone")).toBeVisible();
  await main.getByRole("button", { name: "Read the table again" }).click(UP);
  await write(page, 6, 'df.groupby("crop")["price"].mean().round().idxmax()');
  await run(page, 6);
  await expect(cell(page, 6)).toContainText("'Garlic'", UP);

  // Another cell, deleted and brought back; all of it is there after a reload.
  await cell(page, 6).getByRole("button", { name: "Add a cell" }).click();
  await write(page, 7, "1 + 1");
  await cell(page, 7).getByRole("button", { name: "Delete cell 7" }).click();
  await expect(cell(page, 7)).toHaveCount(0);
  await main.getByRole("button", { name: "Undo" }).click();
  await expect(cell(page, 7)).toContainText("1 + 1");
  await page.reload();
  await expect(cell(page, 6)).toContainText("idxmax");
  await expect(cell(page, 7)).toContainText("1 + 1");
});

test("what a notebook runs reaches nothing: no session, no site, no network", async ({ page, request }) => {
  test.setTimeout(240_000);
  const { site, open, main } = await begin(page, request, "light");
  // A server that takes anyone, on this machine: what counts is what reaches it, not what a browser says it tried.
  const reached: string[] = [];
  const outside = createServer((asked, answer) => {
    reached.push(asked.url ?? "");
    answer.setHeader("access-control-allow-origin", "*");
    answer.end("0");
  });
  await new Promise<void>((done) => outside.listen(0, "127.0.0.1", done));
  const there = `http://127.0.0.1:${(outside.address() as AddressInfo).port}`;
  expect(await (await fetch(`${there}/hello`)).text()).toBe("0");
  await open("labs/notebook/mandi");
  await main.getByRole("button", { name: "Start Python" }).click();
  await expect(cell(page, 2).getByRole("table")).toBeVisible(UP);
  await write(
    page,
    6,
    `import js
out = []
def attempt(name, go):
    try:
        out.append(name + ": " + str(go()))
    except BaseException as e:
        out.append(name + ": no")
def request():
    x = js.XMLHttpRequest.new()
    x.open("GET", "${there}/xhr", False)
    x.send()
    return x.status
attempt("xhr", request)
attempt("script", lambda: js.importScripts("${there}/script"))
attempt("socket", lambda: js.WebSocket.new("${there}/socket".replace("http", "ws")).readyState)
attempt("worker", lambda: js.Worker.new("${there}/worker"))
attempt("storage", lambda: js.localStorage.length)
attempt("cookie", lambda: js.document.cookie)
attempt("origin", lambda: js.self.origin)
try:
    r = await js.fetch("${there}/fetch")
    out.append("fetch: " + str(r.status))
except BaseException as e:
    out.append("fetch: no")
print(", ".join(out))`,
  );
  await run(page, 6);
  // How a browser refuses is its own (an error, a socket that never opens): the server below says whether it did.
  await expect(cell(page, 6)).toContainText(/xhr: .*, storage: no, cookie: no, origin: null, fetch: no/);
  if (shots !== undefined) test.info().annotations.push({ type: "tried", description: (await cell(page, 6).getByRole("group").innerText()) });
  await page.waitForTimeout(1500);
  expect(reached).toEqual(["/hello"]);
  outside.close();
  // Learner's HTML is words on the page, never a part of it.
  await write(page, 6, 'pd.DataFrame({"<img src=x>": ["<b>bold</b>"]})');
  await run(page, 6);
  await expect(cell(page, 6).getByRole("cell", { name: "<b>bold</b>" })).toBeVisible();
  await fits(page, "notebook-light");

  // Only the notebook's own frame may run WebAssembly; Learn's page and a contest's are as they were.
  const policy = async (path: string) => (await request.get(path, { headers: { accept: "text/html" } })).headers()["content-security-policy"]!;
  expect(await policy("/notebook-frame.html")).toMatch(/^sandbox allow-scripts; .*'wasm-unsafe-eval'.*connect-src 'none'/);
  for (const path of [`/practice/${site}/labs/notebook/mandi`, `/practice/${site}/contest/weekly-1`, "/"]) expect(await policy(path), path).not.toContain("unsafe-eval");
  expect((await request.get("/python/none/pyodide.js")).status()).toBe(404);
});

test("is not there while its screen is off", async ({ page, request }) => {
  const { site, token } = await seed(request, "off");
  await page.addInitScript(([key, value]) => localStorage.setItem(key!, value!), [`parikshaa.practice.${site}.session`, token]);
  await page.goto(`/practice/${site}/aaj?learn_v2=1`);
  const menu = page.getByRole("navigation").first();
  await expect(menu.getByRole("link", { name: "Courses" })).toBeVisible();
  await expect(menu.getByRole("link", { name: "Labs" })).toHaveCount(0);
});
