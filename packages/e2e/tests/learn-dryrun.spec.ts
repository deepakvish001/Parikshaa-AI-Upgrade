import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page, type Request } from "@playwright/test";
import { DRY_RUN_KEY, DRY_RUN_SUMMARY, dryRunDoc } from "./dry-run-doc.js";
import { seedLearnDay, type LearnDay } from "./learn-day.js";

/**
 * Dry runs in Learn (P25a, STAGING-FINISH wave 3 lane 3C) on the real API, the seeded problem's editorial and a
 * seeded lesson answered with a dry-run marker and its visual by page.route, as lane 3A's publish will write them
 * (the rows themselves are lane 3A's to test): no byte of the player or its doc before the editorial opens; the
 * workspace's Editorial tab plays it, its code line in the Code pane's language; the editorial's page draws it in its
 * step at 1440, 390 and 320 px, laid out as the mock's `editorial-player-320-dark` (stage, variables, step pill and
 * caption, the five buttons, the slider, speed, EN | HG, Table, Code with its line, expand), every control a 40 px
 * target, nothing spilling sideways, keyboard to the last frame; at 320 px a long alt whole in its place while the
 * dry run loads, fails and waits for the network, and the network bringing it back by itself; a lesson's dry run in
 * its section; axe finding nothing serious or critical.
 *
 * The site's service worker (a production build) takes the page from the first load on, and routing does not see
 * what it fetches: blocked, as learn-workspace.spec.ts does.
 */
test.use({ serviceWorkers: "block" });

const unique = () => Math.random().toString(36).slice(2, 8);

async function seriousOrCritical(page: Page): Promise<string[]> {
  await page.addStyleTag({ content: "*, *::before, *::after { animation: none !important; transition: none !important; }" });
  const result = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22a", "wcag22aa"]).analyze();
  return result.violations
    .filter((v) => v.impact === "serious" || v.impact === "critical")
    .map((v) => `${v.id} (${v.impact}): ${v.help} — ${v.nodes.map((n) => n.target.join(" ")).join(", ")}`);
}

const KEY = DRY_RUN_KEY;
const SUMMARY = DRY_RUN_SUMMARY;
const EDITORIAL = [
  "## Problem",
  "Find two positions whose values add up to `target`.",
  "## Coming Up With The Solution",
  "Walk two pointers in from both ends.",
  `[[visual:${KEY}]]`,
  "Each step throws one value away for good.",
  "## Writing The Solution",
  "```python\nprint(-1)\n```",
].join("\n\n");

interface Seen {
  /** The doc's reads, in order. */
  readonly docs: string[];
  /** The player's chunk (dryrun-*.js) and styles, as the page fetched them. */
  readonly chunks: string[];
}

/** The seeded problem served with its editorial open and its dry run listed (`open`), or locked as seeded. */
async function serveProblem(page: Page, site: string, slug: string, open: () => boolean): Promise<Seen> {
  const seen: Seen = { docs: [], chunks: [] };
  page.on("request", (request: Request) => {
    if (/\/assets\/dryrun-[\w-]+\.(js|css)$/.test(request.url())) seen.chunks.push(request.url());
  });
  await page.route(new RegExp(`/api/practice/${site}/problems/${slug}(\\?.*)?$`), async (route) => {
    const url = new URL(route.request().url());
    const response = await route.fetch();
    const body = (await response.json()) as Record<string, unknown>;
    // Learn asks with its markers kept (embeds=1, data.tsx): only then does the API keep them.
    expect(url.searchParams.get("embeds")).toBe("1");
    await route.fulfill({ response, json: open() ? { ...body, status: "solved", editorial: EDITORIAL, editorialLocked: false, visuals: [SUMMARY] } : { ...body, visuals: [] } });
  });
  await page.route(new RegExp(`/api/practice/${site}/problems/${slug}/visuals/${KEY}$`), async (route) => {
    seen.docs.push(route.request().url());
    await route.fulfill({ json: dryRunDoc() });
  });
  return seen;
}

async function seeded(page: Page, request: Parameters<typeof seedLearnDay>[0], theme: "dark" | "light"): Promise<{ site: string; day: LearnDay & { code: NonNullable<LearnDay["code"]> } }> {
  const site = `learn-${unique()}`;
  const day = await seedLearnDay(request, { org: `e2e-learn-${unique()}`, site, learner: { name: "Asha Verma", email: `asha.${unique()}@learners.e2e.test` }, code: true });
  await page.addInitScript(([key, token, t]) => {
    localStorage.setItem(key!, token!);
    localStorage.setItem("parikshaa.learn.theme", t!);
  }, [`parikshaa.practice.${site}.session`, day.token, theme]);
  return { site, day: day as LearnDay & { code: NonNullable<LearnDay["code"]> } };
}

/** Nothing wider than the page: no sideways scroll at the phone's width. */
async function fits(page: Page): Promise<void> {
  const over = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  expect(over).toBeLessThanOrEqual(0);
}

test("the workspace: no player byte before the editorial opens; its tab plays it, the line in the Code pane's language", async ({ page, request }) => {
  const { site, day } = await seeded(page, request, "dark");
  let open = false;
  const seen = await serveProblem(page, site, day.code.slug, () => open);
  await page.setViewportSize({ width: 1440, height: 900 });

  // Locked: the statement and the Editorial tab, and nothing of the dry run fetched.
  await page.goto(`/practice/${site}/problems/${day.code.slug}?learn_v2=1&learn_full=1`);
  await expect(page.getByRole("heading", { level: 1, name: day.code.title })).toBeVisible();
  await page.getByRole("tab", { name: "Editorial" }).click();
  await expect(page.getByText(/opens once you solve this problem/)).toBeVisible();
  expect(seen).toEqual({ docs: [], chunks: [] });

  // Solved: the tab's "Watch it run" plays it.
  open = true;
  await page.reload();
  await expect(page.getByRole("heading", { level: 1, name: day.code.title })).toBeVisible();
  expect(seen.docs).toEqual([]);
  await page.getByRole("combobox", { name: "Language" }).selectOption("cpp");
  await page.getByRole("tab", { name: "Editorial" }).click();
  const watch = page.getByRole("region", { name: "Watch it run" });
  const player = watch.getByRole("group", { name: /Two pointers on a = / });
  await expect(player).toBeVisible();
  expect(seen.docs).toHaveLength(1);
  expect(seen.chunks.some((u) => u.endsWith(".js"))).toBe(true);
  await player.getByRole("button", { name: /Code/ }).click();
  await expect(player.getByLabel("C++ code")).toContainText("long long sum");
  // The learner turns to Python: the line follows, the doc is not read again.
  await page.getByRole("combobox", { name: "Language" }).selectOption("python");
  await expect(player.getByLabel("Python code")).toContainText("s = a[L] + a[R]");
  expect(seen.docs).toHaveLength(1);
  expect(await seriousOrCritical(page)).toEqual([]);
});

for (const [width, height] of [
  [1440, 900],
  [390, 844],
  [320, 700],
] as const) {
  test(`the editorial's page at ${width} px: the dry run in its step, as the mock lays it out, by keyboard to the end`, async ({ page, request }) => {
    const { site, day } = await seeded(page, request, "dark");
    const seen = await serveProblem(page, site, day.code.slug, () => true);
    await page.setViewportSize({ width, height });
    await page.goto(`/practice/${site}/problems/${day.code.slug}/editorial?learn_v2=1&learn_full=1`);
    const article = page.getByRole("article");
    await expect(article.getByRole("heading", { level: 2 })).toHaveCount(3);
    const player = article.getByRole("group", { name: /Two pointers on a = / });
    await player.scrollIntoViewIfNeeded();
    await expect(player).toBeVisible();
    expect(seen.docs).toHaveLength(1);
    // The mock's editorial-player-320-dark, top to bottom: the stage, the variables, the step and its caption, the
    // five buttons, the slider, speed, the caption language and Table, the code's line and expand.
    await expect(player.getByText("Step 1 / 5")).toBeVisible();
    // Exact: the step's line for screen readers ("Step 1 of 5. …", visually hidden) holds the caption too.
    await expect(player.getByText("a[0] + a[5] = 1 + 11 = 12, more than 10, so R moves left.", { exact: true })).toBeVisible();
    for (const name of ["First step", "Previous step", "Play", "Next step", "Last step", "Expand"]) await expect(player.getByRole("button", { name })).toBeVisible();
    await expect(player.getByRole("slider", { name: "Step" })).toBeVisible();
    await expect(player.getByRole("radiogroup", { name: "Speed" })).toBeVisible();
    await expect(player.getByRole("radiogroup", { name: "Caption language" })).toBeVisible();
    await expect(player.getByRole("button", { name: /Table/ })).toBeVisible();
    await expect(player.getByRole("button", { name: /Code/ })).toContainText("line 7");
    // Every control a 40 px target on a phone (DESIGN-SYSTEM §5: "phone / touch par"); on a laptop the kit's buttons
    // (36 px) and at least WCAG 2.2's 24 px.
    const least = width < 860 ? 40 : 24;
    const small = await player.locator("button, input").evaluateAll(
      (els, min) =>
        els
          .filter((el) => (el as HTMLElement).offsetParent !== null)
          .map((el) => el.getBoundingClientRect())
          .filter((r) => r.width < min - 0.5 && r.height < min - 0.5).length,
      least,
    );
    expect(small).toBe(0);
    await fits(page);
    // By keyboard: the player's own keys, to the last frame, whose caption is the answer.
    await player.focus();
    await page.keyboard.press("End");
    await expect(player.getByText("Step 5 / 5")).toBeVisible();
    await expect(player.locator(".dry-capt").getByText(/Found it: print 2 3\./)).toBeVisible();
    await page.keyboard.press("Home");
    await expect(player.getByText("Step 1 / 5")).toBeVisible();
    // From the top: where the keys leave the page, the bar "On this page" may lie over half of a step's own button,
    // which axe then counts as a small one.
    await page.evaluate(() => scrollTo(0, 0));
    expect(await seriousOrCritical(page)).toEqual([]);
  });
}

/** Every piece of a dry run's place (its alt, the skeleton, the offline note) lies inside its box: no word cut. */
async function holdsItsWords(page: Page): Promise<void> {
  const cut = await page.locator("figure.lv[data-visual]").evaluate((box) => {
    const outer = box.getBoundingClientRect();
    return [...box.querySelectorAll(".lv-in > *")]
      .map((piece) => ({ piece: piece.className, r: piece.getBoundingClientRect() }))
      .filter(({ r }) => r.top < outer.top - 0.5 || r.bottom > outer.bottom + 0.5 || r.right > outer.right + 0.5)
      .map(({ piece, r }) => `${piece}: ${Math.round(r.top - outer.top)}..${Math.round(r.bottom - outer.top)} in a box ${Math.round(outer.height)} high`);
  });
  expect(cut).toEqual([]);
}

test("at 320 px a dry run's place holds all of a long alt while it loads, when it fails and offline; then the network brings it", async ({ page, request }) => {
  const { site, day } = await seeded(page, request, "dark");
  // Content's alts run to 718 characters (S0-S5); this one is past 300, in a wide, low drawing.
  const words = "Dry run of two pointers on a = [1, 3, 4, 6, 8, 11] with target 10: L starts at 0 and R at 5. Each step adds a[L] and a[R]; a sum above 10 moves R left, a sum below 10 moves L right, and each move throws one value away for good. The pointers meet the pair a[2] + a[3] = 4 + 6 = 10 on the fourth step, and the answer printed is 2 3.";
  expect(words.length).toBeGreaterThan(300);
  const summary = { ...SUMMARY, alt: { en: words, "hi-Latn": words }, size: { w: 520, h: 200 } };
  let release!: () => void;
  const held = new Promise<void>((r) => (release = r));
  let fail = true;
  await page.route(new RegExp(`/api/practice/${site}/problems/${day.code.slug}(\\?.*)?$`), async (route) => {
    const response = await route.fetch();
    const body = (await response.json()) as Record<string, unknown>;
    await route.fulfill({ response, json: { ...body, status: "solved", editorial: EDITORIAL, editorialLocked: false, visuals: [summary] } });
  });
  await page.route(new RegExp(`/api/practice/${site}/problems/${day.code.slug}/visuals/${KEY}$`), async (route) => {
    await held;
    if (fail) await route.fulfill({ status: 503, json: { error: "unavailable" } });
    else await route.fulfill({ json: dryRunDoc() });
  });
  await page.setViewportSize({ width: 320, height: 700 });
  await page.goto(`/practice/${site}/problems/${day.code.slug}/editorial?learn_v2=1&learn_full=1`);
  const place = page.locator("figure.lv[data-visual]");
  await place.scrollIntoViewIfNeeded();
  await expect(place).toHaveAttribute("data-visual-state", "loading");
  await expect(place).toContainText(words);
  await holdsItsWords(page);
  release();
  await expect(place).toHaveAttribute("data-visual-state", "failed");
  await expect(page.locator(".lv-wrap").getByRole("alert")).toContainText("The dry run did not load");
  await holdsItsWords(page);
  await fits(page);
  // The network goes: it waits for it, and says so, in place of the error.
  await page.context().setOffline(true);
  await expect(place).toHaveAttribute("data-visual-state", "offline");
  await expect(place).toContainText("The dry run plays once you are back online.");
  await expect(page.locator(".lv-wrap").getByRole("alert")).toHaveCount(0);
  await holdsItsWords(page);
  expect(await seriousOrCritical(page)).toEqual([]);
  // Back: read again by itself, no "Try again".
  fail = false;
  await page.context().setOffline(false);
  await expect(page.getByRole("article").getByRole("group", { name: /Two pointers on a = / })).toBeVisible();
});

test("a lesson's dry run in its section, its doc from the lesson, on a phone on paper", async ({ page, request }) => {
  const { site, day } = await seeded(page, request, "light");
  const lesson = day.lessons[1]!;
  const docs: string[] = [];
  await page.route(new RegExp(`/api/practice/${site}/lessons/${lesson.slug}(\\?.*)?$`), async (route) => {
    const response = await route.fetch();
    const body = (await response.json()) as Record<string, unknown>;
    await route.fulfill({ response, json: { ...body, body: `## Halving\n\nWatch two pointers first.\n\n[[visual:${KEY}]]\n\nThen read on.`, visuals: [SUMMARY] } });
  });
  await page.route(new RegExp(`/api/practice/${site}/lessons/${lesson.slug}/visuals/${KEY}$`), async (route) => {
    docs.push(route.request().url());
    await route.fulfill({ json: dryRunDoc() });
  });
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(`/practice/${site}/lessons/${lesson.slug}?learn_v2=1&learn_full=1`);
  const article = page.getByRole("article", { name: lesson.title });
  await expect(article.getByText("Then read on.")).toBeVisible();
  const player = article.getByRole("group", { name: /Two pointers on a = / });
  // The lazy player can swap its element while it mounts; Firefox then finds the first one detached (CI, 15 Dec
  // 2026). Scroll again until the one that stays is in view.
  await expect(async () => {
    await player.scrollIntoViewIfNeeded({ timeout: 2_000 });
    await expect(player).toBeVisible({ timeout: 1_000 });
  }).toPass();
  expect(docs).toHaveLength(1);
  await expect(article).not.toContainText("[[visual:");
  await fits(page);
  // From the top: scrolled to the player, the lesson's Save button lies under Learn's sticky bar, and axe counts the
  // two as overlapping targets.
  await page.evaluate(() => window.scrollTo(0, 0));
  expect(await seriousOrCritical(page)).toEqual([]);
});
