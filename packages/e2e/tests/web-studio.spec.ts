import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";
import { mkdtemp } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { encodeWebFiles } from "@parikshaa/core";
import { chromiumPath, webJudge } from "@parikshaa/webjudge";
import { itemsOf, pasteOver, seedWebSite, type WebSite } from "./web-studio-seed.js";

/**
 * Code Studio, end to end on the real API: a web problem uploaded and published as staff do it, opened in Learn, edited,
 * seen in the preview, run in the browser, submitted wrong and submitted right to the web judge (a Chromium of its own in
 * the e2e server), and the draft found again on another device. While the switch is off there is no such problem.
 */
// In order, on one site; not serial: each stands alone, so one that fails hides no other.
test.describe.configure({ mode: "default" });
// The practice site's worker asks for the draft itself once it has the page, past `page.route`.
test.use({ serviceWorkers: "block" });

/** TypeScript and React: built on the page's own worker for the preview and Run, and in the judge's sandbox for Submit. */
const REACT = itemsOf("W5").find((i) => (i["setup"].files as { path: string }[]).some((f) => f.path.endsWith(".tsx")))!;
/** One whose page itself is the learner's to write. */
const FORM = "web-mess-feedback-form";
const SLUG = "web-tea-bill-split";
const ITEM = itemsOf("W2").find((i) => i["slug"] === SLUG)!;
const SCRIPT = (ITEM["reference"] as { path: string; content: string }[]).find((f) => f.path.endsWith(".js"))!;
const WRONG = (ITEM["wrong"] as { id: string; files: { path: string; content: string }[] }[]).find((w) => w.id === "empty-is-zero")!.files[0]!;
let web: WebSite;

test.beforeAll(async ({ request }) => {
  test.setTimeout(180_000);
  web = await seedWebSite(request, ["W0", "W2", "W5"], [FORM, SLUG, REACT["slug"] as string]);
  await web.turn(request, true);
});

const open = async (page: Page) => {
  await page.addInitScript(([key, value]) => localStorage.setItem(key!, value!), [`parikshaa.practice.${web.site}.session`, web.token]);
  await page.goto(`/practice/${web.site}/problems/${SLUG}?learn_v2=1&learn_full=1`);
};
const editor = (page: Page) => page.getByRole("textbox", { name: /your code/ }).filter({ visible: true });
const write = (page: Page, text: string) => pasteOver(page, editor(page), text);

test("while the switch is off there is no web problem, and no way to submit one", async ({ request }) => {
  const at = (path = "") => `/api/practice/${web.site}/problems${path}`;
  await web.turn(request, false);
  expect((await request.get(at(`/${SLUG}`), { headers: web.learner })).status()).toBe(404);
  expect((await request.post(at(`/${SLUG}/submit`), { headers: web.learner, data: { answer: "{}", language: "web" } })).status()).toBe(404);
  expect((await request.get(at(`/${SLUG}/draft`), { headers: web.learner })).status()).toBe(404);
  expect(JSON.stringify(await (await request.get(at())).json())).not.toContain(SLUG);
  await web.turn(request, true);
  const served = await request.get(at(`/${SLUG}`), { headers: web.learner });
  expect(served.status()).toBe(200);
  // What a learner is sent holds no hidden check, no reference and no wrong answer.
  const text = await served.text();
  for (const check of ITEM["checks"] as { id: string; hidden: boolean; title: { en: string } }[]) if (check.hidden) expect(text).not.toContain(check.title.en);
  expect(text).not.toContain(JSON.stringify(SCRIPT.content).slice(1, 80));
});

test("open, edit, preview, run, submit wrong, submit right", async ({ page, request }) => {
  test.setTimeout(150_000);
  await open(page);
  const frame = page.locator("iframe[sandbox]").first();
  await expect(frame).toBeVisible();
  expect(await frame.getAttribute("sandbox")).toBe("allow-scripts");
  const preview = page.frameLocator("iframe[sandbox]").first();
  await expect(preview.locator("body")).not.toBeEmpty();

  // The starter does not pass here.
  await page.getByRole("tab", { name: SCRIPT.path, exact: false }).first().click();
  await page.getByRole("button", { name: "Run", exact: true }).click();
  await expect(page.getByText(/0 of 3 checks pass here/)).toBeVisible({ timeout: 30_000 });

  // A wrong answer that every visible check lets through: only the judge's hidden ones catch it.
  await write(page, WRONG.content);
  await page.getByRole("button", { name: "Run", exact: true }).click();
  await expect(page.getByText("Every check here passes. Submit to have it judged.")).toBeVisible({ timeout: 30_000 });
  await page.getByRole("button", { name: "Submit", exact: true }).click();
  await expect(page.getByText("Not accepted yet")).toBeVisible({ timeout: 60_000 });
  await expect(page.getByText(/5 of 6 checks pass/)).toBeVisible();
  if (process.env["SHOTS"] !== undefined) await page.screenshot({ path: `${process.env["SHOTS"]}/wrong.png` });

  await write(page, SCRIPT.content);
  await page.getByRole("button", { name: "Submit", exact: true }).click();
  await expect(page.getByText("Accepted", { exact: true })).toBeVisible({ timeout: 60_000 });
  const mine = await (await request.get(`/api/practice/${web.site}/problems/${SLUG}/submissions`, { headers: web.learner })).json();
  expect((mine.submissions as { status: string; language: string }[]).map((s) => [s.status, s.language])).toEqual([["passed", "web"], ["wrong_answer", "web"]]);
});

test("Web Problems lists it, DSA Problems does not, and it opens in Studio", async ({ page, request }) => {
  const list = async (family: string) => ((await (await request.get(`/api/practice/${web.site}/problems?family=${family}`, { headers: web.learner })).json()).problems as { slug: string }[]).map((p) => p.slug);
  expect(await list("web")).toEqual([FORM, SLUG, REACT["slug"]]);
  expect(await list("dsa")).toEqual([]);
  await page.addInitScript(([key, value]) => localStorage.setItem(key!, value!), [`parikshaa.practice.${web.site}.session`, web.token]);
  await page.goto(`/practice/${web.site}/web?learn_v2=1&learn_full=1`);
  await expect(page.getByRole("heading", { level: 1, name: "Web Problems" })).toBeVisible();
  if (process.env["SHOTS"] !== undefined) await page.screenshot({ path: `${process.env["SHOTS"]}/list.png` });
  await page.getByRole("main").getByRole("link", { name: new RegExp(ITEM["title"] as string) }).first().click();
  await expect(page.locator("iframe[sandbox]").first()).toBeVisible();
});

test("the files are with the account: another device opens them", async ({ page: here, browser, request }) => {
  const line = "// Kept with the account, not with this browser.";
  await open(here);
  await here.getByRole("tab", { name: SCRIPT.path, exact: false }).first().click();
  await write(here, `${line}\n${SCRIPT.content}`);
  await expect.poll(async () => (await request.get(`/api/practice/${web.site}/problems/${SLUG}/draft`, { headers: web.learner })).text(), { timeout: 20_000 }).toContain(line);

  const context = await browser.newContext();
  const page = await context.newPage();
  await open(page);
  await page.getByRole("tab", { name: SCRIPT.path, exact: false }).first().click();
  await expect(editor(page)).toContainText(line);
  await context.close();
});

test("no name turns the pen's blue under the pointer: a file's, or a tab's of the problem", async ({ page }) => {
  await open(page);
  await expect(editor(page).first()).toBeVisible();
  const blue = await page.evaluate(() => {
    const at = document.createElement("i");
    at.style.color = "var(--pen)";
    document.body.append(at);
    return getComputedStyle(at).color;
  });
  await page.getByRole("tab", { name: "Files" }).click();
  await page.getByRole("button", { name: "Open a new tab: Problem" }).click();
  const names = [...(await page.locator(".sto-file-open").all()), ...(await page.locator(".sto-chip").all()), ...(await page.locator('.sto-tab button[role="tab"]').all())];
  expect(names.length).toBeGreaterThan(20);
  for (const one of names) {
    await one.hover();
    await page.waitForTimeout(250);
    expect(await one.evaluate((e) => getComputedStyle(e).backgroundColor), await one.innerText()).not.toBe(blue);
  }
});

test("tabs open where the learner wants them, are dragged between panes, and stay so", async ({ page, browserName }) => {
  await open(page);
  const row = (pane: string) => page.getByRole("tablist", { name: `${pane}: open tabs` }).getByRole("tab");
  await expect(editor(page)).toBeVisible();
  await page.getByRole("button", { name: "Open a new tab: Code" }).click();
  await page.getByRole("button", { name: "Console" }).click();
  await expect(row("Code").last()).toHaveText(/^Console/);
  await expect(row("Preview")).toHaveCount(2);
  // Firefox starts no drag from a button; there, as from the keyboard, the pane's own menu moves a tab.
  if (browserName === "chromium") await row("Preview").filter({ hasText: "Run tests" }).dragTo(row("Problem").first(), { targetPosition: { x: 4, y: 10 } });
  else {
    await row("Preview").filter({ hasText: "Run tests" }).click();
    await page.getByRole("button", { name: "Preview: tab options" }).click();
    await page.getByRole("menuitem", { name: "Move this tab to Problem" }).click();
  }
  await expect(row("Problem").filter({ hasText: "Run tests" })).toHaveAttribute("aria-selected", "true");
  if (browserName === "chromium") await expect(row("Problem").first()).toHaveText("Run tests");
  await expect(row("Preview")).toHaveCount(1);
  // The results stand beside the page they are of.
  await page.getByRole("button", { name: "Run", exact: true }).click();
  await expect(page.locator(".sto-sum")).toContainText(/checks pass here|Every check/, { timeout: 30_000 });
  await expect(page.locator("iframe[sandbox]").first()).toBeVisible();
  await page.reload();
  await expect(row("Problem").filter({ hasText: "Run tests" })).toHaveAttribute("aria-selected", "true");
  await expect(row("Code").last()).toHaveText(/^Console/);
});

test("the browser goes to a page of the project by its address and its links, and back", async ({ page }) => {
  const files = [
    { path: "index.html", content: `<!doctype html><html lang="en"><head><title>1</title></head><body><h1>One</h1><a href="two.html?from=one">Two</a></body></html>` },
    { path: "two.html", content: `<!doctype html><html lang="en"><head><title>2</title></head><body><h1>Two</h1></body></html>` },
  ];
  const path = `/api/practice/${web.site}/problems/${FORM}`;
  await page.route((url) => url.pathname === path, async (route) => {
    const response = await route.fetch();
    const body = (await response.json()) as { question: { starters: Record<string, string> } };
    body.question.starters["web"] = JSON.stringify({ entry: "index.html", allowNew: true, files });
    await route.fulfill({ response, json: body });
  });
  await page.route((url) => url.pathname === `${path}/draft`, (route) => route.fulfill({ json: { source: null, updatedAt: null } }));
  await page.addInitScript(([key, value]) => localStorage.setItem(key!, value!), [`parikshaa.practice.${web.site}.session`, web.token]);
  await page.goto(`/practice/${web.site}/problems/${FORM}?learn_v2=1&learn_full=1`);
  const address = page.getByRole("textbox", { name: "Page address" });
  const shown = page.frameLocator('iframe[title="Preview of your page"]').last().getByRole("heading");
  await expect(shown).toHaveText("One");
  await page.frameLocator('iframe[title="Preview of your page"]').last().getByRole("link").click();
  await expect(shown).toHaveText("Two");
  await expect(address).toHaveValue("/two.html?from=one");
  await page.getByRole("button", { name: "Back", exact: true }).click();
  await expect(shown).toHaveText("One");
  await expect(address).toHaveValue("/");
  await page.getByRole("button", { name: "Forward", exact: true }).click();
  await expect(shown).toHaveText("Two");
  await address.fill("/three.html");
  await address.press("Enter");
  await expect(page.getByText("This project has no page /three.html.")).toBeVisible();
  await address.fill("/");
  await address.press("Enter");
  await expect(shown).toHaveText("One");
});

test("a loop that never ends does not take Studio with it, and the page cannot reach ours", async ({ page }) => {
  await open(page);
  await page.getByRole("tab", { name: SCRIPT.path, exact: false }).first().click();
  await write(
    page,
    `const tried = {};
for (const [name, reach] of Object.entries({ parent: () => parent.document.title, top: () => top.location.href, cookie: () => document.cookie })) { try { tried[name] = String(reach()); } catch (e) { tried[name] = "refused"; } }
fetch("/api/health").then(() => "open", () => "refused").then((f) => console.log("reach " + JSON.stringify({ ...tried, fetch: f })));
while (true) {}`,
  );
  await page.getByRole("tab", { name: /Console/ }).click();
  await expect(page.getByText(/reach \{"parent":"refused","top":"refused","cookie":"refused","fetch":"refused"\}/)).toBeVisible({ timeout: 20_000 });
  // Studio still answers.
  await write(page, SCRIPT.content);
  await expect(editor(page)).not.toContainText("while (true)");
});

test("the preview marks a used field for :user-invalid as the judge does, and hears a form once", async ({ page }) => {
  await page.addInitScript(([key, value]) => localStorage.setItem(key!, value!), [`parikshaa.practice.${web.site}.session`, web.token]);
  await page.goto(`/practice/${web.site}/problems/${FORM}?learn_v2=1&learn_full=1`);
  await page.getByRole("tab", { name: "index.html", exact: false }).first().click();
  await write(
    page,
    `<!doctype html><html lang="en"><head><title>x</title><style>input { color: rgb(1, 1, 1) } input:user-invalid { color: rgb(200, 0, 0) } input:user-valid { color: rgb(0, 120, 0) }</style></head>
<body><form><input id="a" required><input id="b" required value="ok"><button>Send</button><button type="reset">Clear</button></form><p id="n">0</p>
<script>document.querySelector("form").addEventListener("submit", (e) => { e.preventDefault(); n.textContent = Number(n.textContent) + 1; });</script></body></html>`,
  );
  const inside = page.frameLocator("iframe[sandbox]").first();
  const [a, b] = [inside.locator("#a"), inside.locator("#b")];
  await expect(a).toHaveCSS("color", "rgb(1, 1, 1)");
  await inside.getByRole("button", { name: "Send" }).click();
  await expect(a).toHaveCSS("color", "rgb(200, 0, 0)");
  await expect(b).toHaveCSS("color", "rgb(0, 120, 0)");
  await a.fill("x");
  await inside.getByRole("button", { name: "Send" }).click();
  await expect(a).toHaveCSS("color", "rgb(0, 120, 0)");
  // Heard once: the frame still has no allow-forms.
  await expect(inside.locator("#n")).toHaveText("1");
  await inside.getByRole("button", { name: "Clear" }).click();
  await expect(b).toHaveCSS("color", "rgb(1, 1, 1)");
});

for (const [name, width, height] of [["a laptop", 1440, 900], ["a phone", 360, 740]] as const) {
  test(`Run's own frame is painted, on ${name}: animation frames, and a media query that changes`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    // The problem as it is, with one shown check of this test's own.
    const check = {
      title: { en: "Follows the width", hg: "Chaudai ke saath" },
      width: 1100,
      height: 700,
      steps: [{ expect: "text", on: { css: "#w" }, is: "wide" }, { do: "resize", width: 400 }, { expect: "text", on: { css: "#w" }, is: "narrow" }, { do: "resize", width: 1000 }, { expect: "text", on: { css: "#w" }, is: "wide" }, { expect: "text", on: { css: "#f" }, is: "8 frames" }],
    };
    await page.route((url) => url.pathname === `/api/practice/${web.site}/problems/${FORM}`, async (route) => {
      const response = await route.fetch();
      const body = (await response.json()) as { question: { samples: unknown[] } };
      body.question.samples = [{ input: JSON.stringify(check), output: "", explanation: null }];
      await route.fulfill({ response, json: body });
    });
    await page.addInitScript(([key, value]) => localStorage.setItem(key!, value!), [`parikshaa.practice.${web.site}.session`, web.token]);
    await page.goto(`/practice/${web.site}/problems/${FORM}?learn_v2=1&learn_full=1`);
    if (width < 700) await page.getByRole("tablist", { name: /panes/i }).getByRole("tab", { name: "Code" }).click();
    await write(
      page,
      `<!doctype html><html lang="en"><head><title>x</title></head><body><p id="w"></p><p id="f"></p><script>
const q = matchMedia("(max-width: 600px)"); const say = () => { w.textContent = q.matches ? "narrow" : "wide"; }; say(); q.addEventListener("change", say);
let n = 0; const tick = () => { n++; f.textContent = n + " frames"; if (n < 8) requestAnimationFrame(tick); }; requestAnimationFrame(tick);
</script></body></html>`,
    );
    await page.getByRole("button", { name: "Run", exact: true }).click();
    await expect(page.locator(".sto-sum")).toContainText(/checks pass|Every check/, { timeout: 30_000 });
    await expect(page.getByText("Every check here passes. Submit to have it judged.")).toBeVisible();
    // It leaves nothing behind, and the page did not grow by it.
    await expect(page.locator(".sto-offstage")).toHaveCount(0);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
  });
}

// Safari gives a script no focus in a check's frame, whatever the frame allows; Chromium does as much when it is told so.
const REFUSE = () => {
  const own = Object.getOwnPropertyDescriptor(HTMLIFrameElement.prototype, "allow")!;
  Object.defineProperty(HTMLIFrameElement.prototype, "allow", { ...own, set(this: HTMLIFrameElement, value: string) { own.set!.call(this, value.replace("activation *", "activation 'none'")); } });
};
for (const [focus, refuse] of [["the browser's own focus", async () => undefined], ["no focus given to a script", (page: Page) => page.addInitScript(REFUSE)]] as const) {
test(`Run does as the judge where a script's hand is not a real one: double click, Tab, links, the focus ring; ${focus}`, async ({ page }) => {
  await refuse(page);
  const step = (title: string, ...steps: unknown[]) => ({ title: { en: title, hg: title }, steps });
  const text = (css: string, is: string) => ({ expect: "text", on: { css }, is });
  const checks = [
    step("one sending for a double click", { do: "dblclick", on: { role: "button", name: "Order" } }, text("#n", "1")),
    step("Tab by number, then one radio of a group", { do: "press", key: "Tab" }, { expect: "focused", on: { css: "#second" } }, { do: "press", key: "Tab" }, { expect: "focused", on: { css: "#order" } }, { do: "press", key: "Tab" }, { expect: "focused", on: { css: "#r2" } }, { do: "press", key: "Tab" }, { expect: "focused", on: { css: "#kept" } }),
    step("Tab stops at a link that shows itself only with the focus", { do: "focus", on: { css: "#kept" } }, { do: "press", key: "Tab" }, { do: "press", key: "Tab" }, { do: "press", key: "Tab" }, { expect: "focused", on: { css: "#shy" } }, { expect: "style", on: { css: "#shy" }, prop: "opacity", is: "1" }),
    step("a link stopped by returning false", { do: "click", on: { css: "#kept" } }, { expect: "stays" }, text("#n", "0")),
    step("a link to a page of the project", { do: "click", on: { css: "#two" } }, text("h1", "Two"), { expect: "count", on: { css: "form" }, is: 0 }),
    step("what a page keeps, and the end of its address, go with a link", { do: "click", on: { css: "#keep" } }, { do: "click", on: { css: "#two" } }, text("#kept2", "a/b//"), { do: "click", on: { css: "#back" } }, text("#kept2", "a/b/?q=1/#day=3")),
    step("a link to a place on the same page stays", { do: "click", on: { css: "#here" } }, text("#kept2", "///#n,changed"), { expect: "stays" }),
    step("Tab goes on from where the focus was: not a stop itself, hidden, taken away", { do: "click", on: { css: "#aim" } }, { do: "press", key: "Tab" }, { expect: "focused", on: { css: "#go" } }, { do: "press", key: "Enter" }, { do: "press", key: "Tab" }, { expect: "focused", on: { css: "#after" } }),
    step("a click is for what stands there", { do: "click", on: { css: "#still" } }, text("#hit", "SECTION"), { do: "click", on: { css: "#icon" } }, text("#hit", "B")),
    step("Escape twice in a row closes a dialog that says no, and with no answer", { do: "click", on: { css: "#ask" } }, { do: "click", on: { css: "#yes" } }, { do: "click", on: { css: "#ask" } }, { do: "press", key: "Escape" }, { expect: "count", on: { css: "dialog[open]" }, is: 1 }, { do: "press", key: "Escape" }, { expect: "count", on: { css: "dialog[open]" }, is: 0 }, text("#said2", "yes|"), { do: "click", on: { css: "#ask" } }, { do: "click", on: { css: "#yes" } }, { do: "click", on: { css: "#ask" } }, { do: "click", on: { css: "#none" } }, text("#said2", "yes||yes|yes")),
    step("a link out leaves the page", { do: "click", on: { css: "#out" } }, { do: "wait", ms: 400 }, { expect: "count", on: { css: "form" }, is: 0 }),
    step(
      "keys do in a control what they do by themselves",
      { do: "press", key: "ArrowRight", on: { css: "#slide" } }, { expect: "value", on: { css: "#slide" }, is: "6" }, text("#said", "slide:6"),
      { do: "press", key: "ArrowDown", on: { css: "#r2" } }, { expect: "checked", on: { css: "#r1" } }, { expect: "focused", on: { css: "#r1" } },
      { do: "press", key: "ArrowDown", on: { css: "#pick" } }, { expect: "value", on: { css: "#pick" }, is: "c" },
      { do: "type", on: { css: "#word" }, text: "abcdefg" }, { expect: "value", on: { css: "#word" }, is: "abcde" }, { do: "press", key: "Backspace" }, { expect: "value", on: { css: "#word" }, is: "abcd" },
      { do: "type", on: { css: "#num" }, text: "2.5", clear: true }, { expect: "value", on: { css: "#num" }, is: "2.5" }, { do: "press", key: "ArrowUp" }, { expect: "value", on: { css: "#num" }, is: "3" },
      { do: "type", on: { css: "#num" }, text: "-3", clear: true }, { expect: "value", on: { css: "#num" }, is: "-3" },
    ),
    step("minlength holds what is typed; Enter finds a button outside its form", { do: "type", on: { css: "#code" }, text: "ab" }, { do: "press", key: "Enter" }, text("#sent", ""), { do: "type", on: { css: "#code" }, text: "cd" }, { do: "press", key: "Enter" }, text("#sent", "abcd")),
    step("Enter in a form of two fields and no button sends nothing", { do: "type", on: { css: "#one" }, text: "x" }, { do: "press", key: "Enter" }, { expect: "stays" }),
    step("no ring for a pointer", { do: "click", on: { css: "#order" } }, { expect: "style", on: { css: "#order" }, prop: "outline-style", is: "none" }),
  ];
  const files = {
    "index.html": `<!doctype html><html lang="en"><head><title>x</title><style>button { outline: none } button:focus-visible { outline: 3px solid } #shy { opacity: 0 } #shy:focus { opacity: 1 }</style></head><body>
<form><button id="order">Order</button></form><p id="n">0</p><input type="radio" name="r" id="r1"><input type="radio" name="r" id="r2" checked>
<a id="kept" href="gone.html" onclick="return false">Kept</a><button id="second" tabindex="2">Second</button><a id="two" href="two.html">Two</a><a id="out" href="https://x.example/">Out</a><a id="shy" href="#n">Shy</a><button id="keep" tabindex="-1" onclick="localStorage.a='a';sessionStorage.b='b'">Keep</button><a id="here" tabindex="-1" href="index.html#n">Here</a><section id="box"><button id="aim" tabindex="-1">Aim</button><button id="go" tabindex="-1" onclick="this.remove()">Go</button><button id="after" tabindex="-1">After</button><button id="still" inert tabindex="-1">Still</button><button id="icon" tabindex="-1"><b style="display:block">I</b></button></section><p id="hit"></p>
<button id="ask" tabindex="-1" onclick="dlg.showModal()">Ask</button><dialog id="dlg"><form method="dialog"><button id="yes" value="yes">Yes</button><button id="none">None</button></form></dialog><p id="said2"></p>
<script>aim.onclick = () => { go.tabIndex = after.tabIndex = 0; go.before(aim); }; box.addEventListener("click", (e) => (hit.textContent = e.target.tagName)); const all = []; dlg.addEventListener("cancel", (e) => e.preventDefault()); dlg.addEventListener("close", () => { all.push(dlg.returnValue); said2.textContent = all.join("|"); });</script>
<p id="kept2"></p><script>const say = () => (kept2.textContent = [localStorage.a ?? "", sessionStorage.getItem("b") ?? "", location.search, location.hash].join("/")); say(); addEventListener("hashchange", () => (kept2.textContent = say() + ",changed"));</script>
<input id="slide" type="range" min="0" max="10" value="5" tabindex="-1"><p id="said"></p><select id="pick" tabindex="-1"><option>a</option><option disabled>b</option><option>c</option></select>
<input id="word" maxlength="5" tabindex="-1"><input id="num" type="number" value="7" tabindex="-1"><form id="f"><input id="code" minlength="4" tabindex="-1"></form><button form="f" tabindex="-1">Go</button><p id="sent"></p>
<form><input id="one" tabindex="-1"><input tabindex="-1"></form>
<script>slide.addEventListener("input", () => { said.textContent = "slide:" + slide.value; }); f.addEventListener("submit", (e) => { e.preventDefault(); sent.textContent = code.value; });
document.querySelector("form").addEventListener("submit", (e) => { e.preventDefault(); order.disabled = n.textContent = Number(n.textContent) + 1; setTimeout(() => (order.disabled = false), 50); });</script></body></html>`,
    "two.html": `<!doctype html><html lang="en"><head><title>2</title></head><body><h1>Two</h1><a id="back" href="index.html?q=1#day=3">Back</a><p id="kept2"></p><script>kept2.textContent = [localStorage.a ?? "", sessionStorage.b ?? "", location.search, location.hash].join("/")</script></body></html>`,
  };
  const path = `/api/practice/${web.site}/problems/${FORM}`;
  await page.route((url) => url.pathname === path, async (route) => {
    const response = await route.fetch();
    const body = (await response.json()) as { question: { samples: unknown[]; starters: Record<string, string> } };
    body.question.samples = checks.map((c) => ({ input: JSON.stringify(c), output: "", explanation: null }));
    body.question.starters["web"] = JSON.stringify({ entry: "index.html", allowNew: true, files: Object.entries(files).map(([name, content]) => ({ path: name, content })) });
    await route.fulfill({ response, json: body });
  });
  await page.route((url) => url.pathname === `${path}/draft`, (route) => route.fulfill({ json: { source: null, updatedAt: null } }));
  await page.addInitScript(([key, value]) => localStorage.setItem(key!, value!), [`parikshaa.practice.${web.site}.session`, web.token]);
  await page.goto(`/practice/${web.site}/problems/${FORM}?learn_v2=1&learn_full=1`);
  await page.getByRole("button", { name: "Run", exact: true }).click();
  await expect(page.locator(".sto-sum")).toContainText(/checks pass|Every check/, { timeout: 60_000 });
  expect(await page.locator(".sto-checks .sto-failed").allInnerTexts()).toEqual([]);
  // And the judge itself says the same of the same page.
  const judged = await webJudge(chromiumPath)({ language: "web", source: encodeWebFiles(files), tests: checks.map((c, i) => ({ id: String(i), input: JSON.stringify(c), expected: "" })) }, { workRoot: await mkdtemp(join(tmpdir(), "web-same-")), slot: null });
  expect(judged.compiled && judged.tests.map((t) => t.stdout)).toEqual(checks.map(() => ""));
});

test(`a key reaches React's onChange in Run; ${focus}`, async ({ page }) => {
  await refuse(page);
  const steps = [{ do: "type", on: { css: "input" }, text: "12" }, { expect: "text", on: { css: "p" }, is: "12" }, { do: "press", key: "Backspace" }, { expect: "text", on: { css: "p" }, is: "1" }, { do: "press", key: "7" }, { expect: "text", on: { css: "p" }, is: "17" }, { expect: "value", on: { css: "input" }, is: "17" }];
  const files = [
    { path: "index.html", content: `<!doctype html><html lang="en"><head><title>x</title></head><body><div id="root"></div><script type="module" src="main.jsx"></script></body></html>` },
    { path: "main.jsx", content: `import { useState } from "react";\nimport { createRoot } from "react-dom/client";\nfunction App() { const [v, set] = useState(""); return <><input aria-label="n" value={v} onChange={(e) => set(e.target.value)} /><p>{v}</p></>; }\ncreateRoot(document.getElementById("root")).render(<App />);\n` },
  ];
  const path = `/api/practice/${web.site}/problems/${FORM}`;
  await page.route((url) => url.pathname === path, async (route) => {
    const response = await route.fetch();
    const body = (await response.json()) as { question: { samples: unknown[]; starters: Record<string, string> } };
    body.question.samples = [{ input: JSON.stringify({ title: { en: "Keys", hg: "Keys" }, steps }), output: "", explanation: null }];
    body.question.starters["web"] = JSON.stringify({ entry: "index.html", allowNew: true, files });
    await route.fulfill({ response, json: body });
  });
  await page.route((url) => url.pathname === `${path}/draft`, (route) => route.fulfill({ json: { source: null, updatedAt: null } }));
  await page.addInitScript(([key, value]) => localStorage.setItem(key!, value!), [`parikshaa.practice.${web.site}.session`, web.token]);
  await page.goto(`/practice/${web.site}/problems/${FORM}?learn_v2=1&learn_full=1`);
  await page.getByRole("button", { name: "Run", exact: true }).click();
  await expect(page.locator(".sto-sum")).toContainText(/checks pass|Every check/, { timeout: 60_000 });
  expect(await page.locator(".sto-checks .sto-failed").allInnerTexts()).toEqual([]);
});
}

test("a React problem in TypeScript: the starter runs, a type error is named, the reference is accepted", async ({ page }) => {
  test.setTimeout(120_000);
  await page.addInitScript(([key, value]) => localStorage.setItem(key!, value!), [`parikshaa.practice.${web.site}.session`, web.token]);
  await page.goto(`/practice/${web.site}/problems/${REACT["slug"]}?learn_v2=1&learn_full=1`);
  await expect(page.frameLocator("iframe[sandbox]").first().locator("body")).toContainText(/\w/, { timeout: 30_000 });
  const files = REACT["reference"] as { path: string; content: string }[];
  const put = async (extra: string) => {
    for (const f of files) {
      await page.getByRole("tab", { name: f.path, exact: false }).first().click();
      await write(page, f.content + (f === files[0] ? extra : ""));
    }
  };
  await put("\nconst wrong: number = 'x';\n");
  await page.getByRole("button", { name: "Submit", exact: true }).click();
  await expect(page.getByText(/is not assignable to type 'number'/).first()).toBeVisible({ timeout: 60_000 });
  if (process.env["SHOTS"] !== undefined) await page.screenshot({ path: `${process.env["SHOTS"]}/react-type-error.png` });
  await put("");
  await page.getByRole("button", { name: "Run", exact: true }).click();
  await expect(page.getByText("Every check here passes. Submit to have it judged.")).toBeVisible({ timeout: 60_000 });
  await page.getByRole("button", { name: "Submit", exact: true }).click();
  await expect(page.getByText("Accepted", { exact: true })).toBeVisible({ timeout: 60_000 });
  if (process.env["SHOTS"] !== undefined) await page.screenshot({ path: `${process.env["SHOTS"]}/react-ok.png` });
});

for (const [name, width, height, dark] of [["laptop, light", 1440, 900, false], ["laptop, dark", 1440, 900, true], ["phone, light", 360, 740, false], ["phone, dark", 360, 740, true]] as const) {
  test(`axe finds nothing serious: ${name}`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    await page.addInitScript((d) => localStorage.setItem("parikshaa.learn.theme", d ? "dark" : "light"), dark);
    await open(page);
    await expect(page.getByRole("heading", { name: ITEM["title"] as string }).last()).toBeVisible();
    await expect(page.locator(width < 700 ? ".kit-pane-tabs" : ".cm-editor:visible").first()).toBeVisible();
    // On a phone the panes are tabs: each is looked at.
    const panes = page.getByRole("tablist", { name: /panes/i }).getByRole("tab");
    const tabs = width < 700 ? await panes.count() : 0;
    if (width < 700) expect(tabs).toBeGreaterThanOrEqual(3);
    for (let i = 0; i < Math.max(tabs, 1); i++) {
      if (tabs > 0) await panes.nth(i).click();
      await page.waitForTimeout(400);
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
      if (process.env["SHOTS"] !== undefined) await page.screenshot({ path: `${process.env["SHOTS"]}/${name.replace(", ", "-")}-${i}.png` });
      await page.addStyleTag({ content: "*, *::before, *::after { animation: none !important; transition: none !important; }" });
      // The learner's own page is theirs: the frame is left out.
      const result = await new AxeBuilder({ page }).exclude("iframe").withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22a", "wcag22aa"]).analyze();
      expect(result.violations.filter((v) => v.impact === "serious" || v.impact === "critical").map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(" ")).join(", ")}`)).toEqual([]);
    }
  });
}
