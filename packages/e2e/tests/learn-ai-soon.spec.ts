import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page, type Request } from "@playwright/test";
import { seedLearnDay, type LearnDay } from "./learn-day.js";

/**
 * The launch (owner, 3 Dec 2026; tracker rows 142t and 142u): everything is
 * free, and Sahayak and the other AI parts are "Coming soon in paid plan".
 * On the real API, flag `learn_v2` on, with the site's overview answered as
 * the launch's (`ai: "soon"`, whatever the stack's default): every way into
 * Sahayak says "Soon" (the side bar, the top bar, Aaj's "Ask why it fails",
 * the workspace's pane and its "Why does it fail? Ask", a lesson's "Ask
 * Sahayak", a phone's tab, the workspace's tab on a phone); each opens one
 * card, "Coming soon in paid plan" and "Every course, lesson, problem and
 * editorial is free now", with no credits and no way to buy them; Ctrl+J
 * opens it too; the author's own first hint still opens, free, and the next
 * says it is coming (the tutor history is answered as a real server's, hint 2
 * "soon", over the stack's open AI; the overview alone would decide it too:
 * LearnWorkspace.test.tsx); nothing asks the tutor for an answer. Learn's words are English: outside what a learner reads
 * (`data-content`), no Hinglish word shows. Axe finds nothing serious or
 * critical. Sahayak with AI on (a paid plan) is learn-sahayak.spec.ts.
 */

// The overview and the tutor history are answered in `seeded` with page.route. The site's service worker
// (web/public/sw.js, in a production build) takes the page from the first load on, and WebKit's routing does not
// see a request made from a page a service worker controls: every page after the first would get the stack's own
// answers (AI open), not the launch's. Playwright's advice for routing: block service workers.
test.use({ serviceWorkers: "block" });

const unique = () => Math.random().toString(36).slice(2, 8);
const TITLE = "Coming soon in paid plan";
const FREE = "Every course, lesson, problem and editorial is free now.";
// Words of the Hinglish the chrome used to speak; none may show outside content (STAGING-FINISH §9 T2).
const HINGLISH = /\b(karo|kholo|baaki|nahi|aapka|aapki|aapke|chuno|dikhao|poochho|jaari|rakho|seekho|abhyas|kaam|mera|meri|taiyari|dekho|likho|padho)\b/i;

async function seriousOrCritical(page: Page): Promise<string[]> {
  await page.addStyleTag({ content: "*, *::before, *::after { animation: none !important; transition: none !important; }" });
  const result = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22a", "wcag22aa"]).analyze();
  return result.violations
    .filter((v) => v.impact === "serious" || v.impact === "critical")
    .map((v) => `${v.id} (${v.impact}): ${v.help} — ${v.nodes.map((n) => n.target.join(" ")).join(", ")}`);
}

/** The launch's overview, seeded learner and theme; and every request to the tutor or for credits, as it is made. */
async function seeded(page: Page, request: Parameters<typeof seedLearnDay>[0], theme: "dark" | "light"): Promise<{ site: string; day: LearnDay; asked: Request[] }> {
  const site = `learn-soon-${unique()}`;
  const day = await seedLearnDay(request, { org: `e2e-learn-${unique()}`, site, learner: { name: "Asha Verma", email: `asha.${unique()}@learners.e2e.test` }, code: true });
  await page.route(/\/api\/practice\/[^/]+\/plus$/, async (route) => {
    const response = await route.fetch();
    await route.fulfill({ response, json: { ...((await response.json()) as Record<string, unknown>), ai: "soon" } });
  });
  // The stack keeps Sahayak's AI open (packages/e2e/src/server.ts, unless SAHAYAK=soon), so its tutor history calls
  // every next hint open. A real server, AI coming soon, opens only the author's own first hint (0 credits) and calls
  // every other one "soon" (sahayak.ts history()): the history is answered as that server would answer it.
  await page.route(/\/api\/practice\/[^/]+\/problems\/[^/]+\/tutor$/, async (route) => {
    if (route.request().method() !== "GET") return route.fallback();
    const response = await route.fetch();
    const history = (await response.json()) as { nextHint: { level: number; credits: number; soon?: boolean } | null };
    const nextHint = history.nextHint === null ? null : { ...history.nextHint, soon: !(history.nextHint.level === 1 && history.nextHint.credits === 0) };
    await route.fulfill({ response, json: { ...history, nextHint } });
  });
  await page.addInitScript(([key, token, t]) => {
    localStorage.setItem(key!, token!);
    localStorage.setItem("parikshaa.learn.theme", t!);
  }, [`parikshaa.practice.${site}.session`, day.token, theme]);
  const asked: Request[] = [];
  page.on("request", (r) => {
    const path = new URL(r.url()).pathname;
    if (path.startsWith("/api/") && (path.includes("/tutor") || path.endsWith("/credits"))) asked.push(r);
  });
  return { site, day, asked };
}

/** The card, in the pane or the sheet given; nothing to type, no credits, no way to buy. */
async function card(where: ReturnType<Page["getByRole"]>) {
  await expect(where.getByRole("heading", { name: TITLE })).toBeVisible();
  await expect(where.getByText(FREE)).toBeVisible();
  await expect(where.getByRole("textbox")).toHaveCount(0);
  await expect(where.getByText(/credits/)).toHaveCount(0);
  await expect(where.locator('a[href*="/plus"]')).toHaveCount(0);
}

/** The chrome's own words, outside what a learner reads (`data-content`), hold no Hinglish. */
async function chromeIsEnglish(page: Page) {
  const text = await page.evaluate(() => {
    const copy = document.body.cloneNode(true) as HTMLElement;
    for (const el of copy.querySelectorAll("[data-content], script, style")) el.remove();
    return copy.textContent ?? "";
  });
  expect(text.match(HINGLISH)?.[0] ?? null).toBeNull();
}

test("on a laptop: Soon on every way in, the card from each, the author's hint 1 free, and no answer asked of the tutor", async ({ page, request }) => {
  const { site, day, asked } = await seeded(page, request, "dark");
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto(`/practice/${site}?learn_v2=1&learn_full=1`);
  await expect(page.getByRole("region", { name: day.now.title })).toBeVisible();
  const nav = page.getByRole("navigation", { name: "Learn menu" });
  await expect(nav.getByRole("button", { name: "Ask Sahayak Soon" })).toBeVisible();
  await expect(page.getByRole("banner").getByRole("button", { name: "Sahayak Soon" })).toBeVisible();
  await chromeIsEnglish(page);

  // Aaj's "Ask why it fails" and Ctrl+J: the card, beside the page.
  await page.getByRole("button", { name: "Ask why it fails Soon" }).click();
  const pane = page.getByRole("complementary", { name: "Sahayak" });
  await card(pane);
  expect(await seriousOrCritical(page)).toEqual([]);
  await pane.getByRole("button", { name: "Close" }).click();
  await expect(pane).toHaveCount(0);
  await page.keyboard.press("Control+j");
  await card(page.getByRole("complementary", { name: "Sahayak" }));
  await page.keyboard.press("Control+j");

  // The workspace: the author's first hint opens free; the next is coming; the pane and "Why does it fail? Ask" open the card.
  await page.goto(`/practice/${site}/problems/${day.code!.slug}?learn_v2=1&learn_full=1`);
  await expect(page.getByRole("heading", { level: 1, name: day.code!.title })).toBeVisible();
  await expect(page.locator(".cm-content")).toBeVisible();
  await page.getByRole("button", { name: "Open hint 1 · free" }).click();
  await expect(page.getByText("The array is sorted. What does a sum that is too small tell you?")).toBeVisible();
  await expect(page.getByText("Hint 2 · Coming soon in paid plan")).toBeVisible();
  await expect(page.getByRole("button", { name: /Open hint 2/ })).toHaveCount(0);
  await page.getByRole("textbox", { name: "Your code" }).fill("print(-1)");
  await page.getByRole("button", { name: "Submit", exact: true }).click();
  const result = page.getByRole("tabpanel", { name: "Result" });
  await expect(result.getByText("Wrong answer", { exact: true })).toBeVisible({ timeout: 30_000 });
  await result.getByRole("button", { name: "Why does it fail? Ask Soon" }).click();
  await card(page.locator(".lw-panes .kit-pane-ai"));
  await expect(page.getByRole("button", { name: "Sahayak Soon", pressed: true })).toBeVisible();
  await chromeIsEnglish(page);
  expect(await seriousOrCritical(page)).toEqual([]);

  // Only the author's hint was opened; no answer was asked of the tutor, and no credits were read.
  expect(asked.filter((r) => r.method() !== "GET").map((r) => new URL(r.url()).pathname)).toEqual([`/api/practice/${site}/problems/${day.code!.slug}/tutor/hint`]);
  expect(asked.filter((r) => r.url().endsWith("/credits"))).toEqual([]);
});

test("on a phone, on paper: the Sahayak tab and a lesson's Ask Sahayak open the card as a sheet, the workspace's Sahayak tab in its pane", async ({ page, request }) => {
  const { site, day, asked } = await seeded(page, request, "light");
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(`/practice/${site}?learn_v2=1&learn_full=1`);
  await expect(page.getByRole("region", { name: day.now.title })).toBeVisible();
  await page.getByRole("navigation", { name: "Main tabs" }).getByRole("button", { name: "Sahayak Soon" }).click();
  const sheet = page.getByRole("dialog", { name: "Sahayak" });
  await card(sheet);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
  expect(await seriousOrCritical(page)).toEqual([]);
  await sheet.getByRole("button", { name: "Close" }).click();

  const lesson = day.lessons[0]!;
  await page.goto(`/practice/${site}/lessons/${lesson.slug}?learn_v2=1&learn_full=1`);
  await expect(page.getByRole("main").getByRole("link", { name: "DSA for placements" })).toBeVisible();
  await page.getByRole("button", { name: "Ask Sahayak about this lesson Soon" }).click();
  await card(page.getByRole("dialog", { name: "Sahayak" }));
  await chromeIsEnglish(page);

  // The workspace on a phone: its panes are tabs, and Sahayak's says Soon in its name and opens the card.
  await page.goto(`/practice/${site}/problems/${day.code!.slug}?learn_v2=1&learn_full=1`);
  await expect(page.getByRole("heading", { level: 1, name: day.code!.title })).toBeVisible();
  await page.getByRole("tablist", { name: "Workspace panes" }).getByRole("tab", { name: "Sahayak Soon" }).click();
  await card(page.getByRole("tabpanel", { name: "Sahayak Soon" }));
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
  await chromeIsEnglish(page);
  expect(await seriousOrCritical(page)).toEqual([]);
  expect(asked.filter((r) => r.method() !== "GET")).toEqual([]);
});
