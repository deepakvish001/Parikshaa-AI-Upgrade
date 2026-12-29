import AxeBuilder from "@axe-core/playwright";
import { expect, test, type APIRequestContext, type APIResponse, type Page } from "@playwright/test";
import { createServer } from "node:http";
import type { AddressInfo } from "node:net";
import { hashPassword } from "@parikshaa/api/passwords";
import { seedOrganisation } from "../src/database.js";
import { ownAddress, turnOnTwoStep } from "./support.js";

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
async function seed(request: APIRequestContext, labs: "on" | "off"): Promise<{ readonly site: string; readonly token: string }> {
  const name = Math.random().toString(36).slice(2, 8);
  const site = `learn-labs-${name}`;
  const owner = await seedOrganisation(hashPassword, `e2e-learn-labs-${name}`, "Nalanda Institute of Technology");
  const signedIn = await ok(request.post("/api/auth/login", { data: { email: owner.email, password: owner.password } }));
  await turnOnTwoStep(request, signedIn["token"], owner.password);
  const headers = { authorization: `Bearer ${signedIn["token"]}` };
  await ok(request.put("/api/practice-admin/site", { headers, data: { slug: site, title: "Nalanda Practice", welcome: "", open: true } }));
  const { config, version } = await ok(request.get("/api/practice-admin/learn-config", { headers }));
  const screens = config.screens.map((s: { id: string }) => (s.id === "labs" ? { ...s, state: labs } : s));
  await ok(request.put("/api/practice-admin/learn-config", { headers, data: { version, config: { ...config, launch: false, screens } } }));
  const learner = await ok(request.post(`/api/practice/${site}/signup`, { headers: ownAddress(), data: { name: "Asha Verma", email: `asha.${name}@example.com`, password: "a long enough password" } }), 201);
  return { site, token: learner["token"] };
}

const shots = process.env["LB_SHOTS"];
async function fits(page: Page, name: string) {
  for (const [width, height] of [[390, 844], [1440, 900]] as const) {
    await page.setViewportSize({ width, height });
    await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth), { message: `${name} at ${width}`, timeout: 3000 }).toBeLessThanOrEqual(0);
    await page.addStyleTag({ content: "*, *::before, *::after { animation: none !important; transition: none !important; }" });
    const result = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22a", "wcag22aa"]).analyze();
    expect(result.violations.filter((v) => v.impact === "serious" || v.impact === "critical").map((v) => `${v.id}: ${v.nodes.map((n) => `${n.target.join(" ")} ${n.failureSummary ?? ""}`).join(", ")}`), `${name} at ${width}`).toEqual([]);
    if (shots !== undefined) await page.screenshot({ path: `${shots}/${name}-${width}.png`, fullPage: true });
  }
}
const begin = async (page: Page, request: APIRequestContext, theme: "dark" | "light") => {
  page.setDefaultTimeout(15_000);
  const { site, token } = await seed(request, "on");
  await page.addInitScript(([key, value, t]) => {
    localStorage.setItem(key!, value!);
    localStorage.setItem("parikshaa.learn.theme", t!);
  }, [`parikshaa.practice.${site}.session`, token, theme]);
  return { site, main: page.getByRole("main"), open: (path: string) => page.goto(`/practice/${site}/${path}?learn_v2=1`) };
};
const cell = (page: Page, n: number) => page.getByRole("region", { name: `Cell ${n}`, exact: true });
async function write(page: Page, n: number, code: string) {
  const box = cell(page, n).getByRole("textbox");
  await box.click();
  await page.keyboard.press("ControlOrMeta+A");
  await page.keyboard.press("Delete");
  // Typed whole, so the editor's own brackets and indents add nothing.
  await box.evaluate((el, text) => {
    const data = new DataTransfer();
    data.setData("text/plain", text);
    el.dispatchEvent(new ClipboardEvent("paste", { clipboardData: data, bubbles: true, cancelable: true }));
  }, code);
}
const run = (page: Page, n: number) => cell(page, n).getByRole("button", { name: `Run cell ${n}` }).click();
/** The first start of Python: seconds, and more on a busy machine in three browsers at once. */
const UP = { timeout: 90_000 };

test("a notebook: the table read, a chart, an error in plain words, Stop, and the cells kept", async ({ page, request }) => {
  test.setTimeout(240_000);
  const { open, main } = await begin(page, request, "dark");
  await open("labs");
  await expect(main.getByRole("heading", { level: 1, name: "Labs" })).toBeVisible();
  await fits(page, "home-dark");
  await main.getByRole("link", { name: "Open Mandi prices" }).click();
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
  await open("labs/mandi");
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
  for (const path of [`/practice/${site}/labs/mandi`, `/practice/${site}/contest/weekly-1`, "/"]) expect(await policy(path), path).not.toContain("unsafe-eval");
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
