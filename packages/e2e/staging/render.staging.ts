import AxeBuilder from "@axe-core/playwright";
import { expect, type Page } from "@playwright/test";
import { test } from "./kept-assets.js";
import { BASE, LOAD_BUDGET_MS, SEED, SITE, api, chromeHinglish, finding, metric, sample } from "./lib.js";
import { readRepo, renderPages, renderShare, type RenderPage } from "./sample.js";

/**
 * T2, pages in the browser (STAGING-FINISH §9): a seeded sample of lessons,
 * DSA problems (their page, where the editorial is) and hands-on exercises
 * from every stage, signed out, at 1440 px dark, 390 px dark and 320 px dark,
 * and one lesson a stage on paper with Hinglish asked for. On each, and on each
 * part of a lesson:
 *
 *   200, no console or page error, no 4xx/5xx; no raw `|…|` table line, every
 *   table a <table>; every picture loaded (lazy ones too); a player wherever
 *   the lesson has a dry run; axe finds nothing serious or critical; nothing
 *   wider than the screen; the heading within 4 s; the chrome in English
 *   (Hinglish only inside [data-content] and the course's own titles); every
 *   Sahayak button says "Coming soon in paid plan" and nothing asks the AI.
 *
 * The player waits on its lanes (3A serves a lesson's dry runs, 1E/3C draw
 * them): until the API serves the lesson's `visuals`, a page without one is
 * counted as waiting (`page.playerWaiting`), not failed; STAGING_EXPECT_VISUALS=1
 * makes it required. A dry run's place fetches its player only near the screen
 * (3C, visuals.tsx `data-visual-state`: idle, loading, offline, failed): each
 * place is scrolled to, and the page waits until none is loading; a place left
 * idle or failed, or a player's fallback, is a fault, and the players must be as
 * many as the visuals the page's API serves (a lesson's, or a problem's while its
 * editorial is open). A problem's editorial is locked to a signed-out reader:
 * T3 checks those through the API.
 *
 * STAGING_SEED picks the pages (default: today, IST); STAGING_T2_PER_STAGE=1
 * takes one of each a stage for a quick run. A screenshot of the first screen
 * of every page goes into the report (never into the repository).
 *
 * The site's scripts and styles are asked of the host once a worker (kept-assets.ts). The first page of each kind a
 * stage, at 390 px, is a new visitor's instead, with nothing kept: its time is `page.firstLoadMs`, the others'
 * `page.loadMs`, a page opened by someone who has been here.
 */

interface Variant {
  readonly name: string;
  readonly width: number;
  readonly height: number;
  readonly theme: "dark" | "light";
  /** Ask for the Hinglish reading of the text (the switch of lane 2D; until then ignored). */
  readonly hinglish: boolean;
}

const SCREENS: readonly Variant[] = [
  { name: "1440-dark", width: 1440, height: 900, theme: "dark", hinglish: false },
  { name: "390-dark", width: 390, height: 844, theme: "dark", hinglish: false },
  { name: "320-dark", width: 320, height: 640, theme: "dark", hinglish: false },
];
const PAPER_HG: Variant = { name: "1440-light-hg", width: 1440, height: 900, theme: "light", hinglish: true };

/** The AI's endpoints (packages/web/src/practice/client.ts): while AI is "coming soon", no page calls them. */
const AI_CALL = /\/api\/practice\/[^/]+\/(?:.*\/)?(?:tutor|credits)(?:[/?]|$)/;
const COMING_SOON = /Coming soon in paid plan/i;
/** The dry-run player's root (lane 1E, packages/brand/src/dryrun.tsx: `<figure class="dry …">`); its fallback says the dry run could not be shown. */
const PLAYER = "figure.dry:not(.dry-fallback)";
const PLAYER_FALLBACK = "figure.dry-fallback";
/** A dry run's place before its player comes (3C, visuals.tsx): `figure.lv[data-visual]`, with why in `data-visual-state`. */
const PLACE_STATE = "data-visual-state";
const EXPECT_VISUALS = process.env["STAGING_EXPECT_VISUALS"] === "1";

const repo = readRepo();
const lessonOf = new Map(repo.lessons.map((l) => [l.slug, l]));
const pages = renderPages(SITE, SEED, renderShare());
/** The pages a new visitor opens: the first of each kind a stage. */
const firstOfKind = new Set(pages.filter((p, i, all) => all.findIndex((q) => q.kind === p.kind && q.stage === p.stage) === i));
const paperFor = new Set(pages.filter((p, i, all) => p.kind === "lesson" && all.findIndex((q) => q.kind === "lesson" && q.stage === p.stage) === i).map((p) => p.slug));

async function seriousOrCritical(page: Page): Promise<string[]> {
  // From the top, as the e2e specs do. Left where the last dry run was looked for, the bar that stays over the text half
  // covers whatever scrolls under it, and a button of 28 px was read as a target of 17.
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.addStyleTag({ content: "*, *::before, *::after { animation: none !important; transition: none !important; }" });
  const result = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22a", "wcag22aa"]).analyze();
  return result.violations
    .filter((v) => v.impact === "serious" || v.impact === "critical")
    .map((v) => `${v.id} (${v.impact}): ${v.help} — ${v.nodes.slice(0, 3).map((n) => n.target.join(" ")).join(", ")}`);
}

/**
 * How far the page is wider than the screen, measured again a second later
 * (fonts and late styles settle), and the outermost elements that stick out
 * without a scrolling box of their own around them.
 */
async function wider(page: Page): Promise<{ by: number; culprits: string[] }> {
  const measure = () =>
    page.evaluate(() => {
      const width = document.documentElement.clientWidth;
      const by = document.documentElement.scrollWidth - width;
      if (by <= 1) return { by, culprits: [] as string[] };
      const culprits: string[] = [];
      for (const el of document.querySelectorAll("body *")) {
        if (el.getBoundingClientRect().right <= width + 1) continue;
        let boxed = false;
        for (let a = el.parentElement; a !== null && a !== document.body; a = a.parentElement) {
          if (getComputedStyle(a).overflowX !== "visible") {
            boxed = true;
            break;
          }
        }
        if (boxed || (el.parentElement !== null && el.parentElement.getBoundingClientRect().right > width + 1 && el.parentElement !== document.body)) continue;
        culprits.push(`<${el.tagName.toLowerCase()} class="${el.getAttribute("class") ?? ""}"> to ${Math.round(el.getBoundingClientRect().right)} px`);
      }
      return { by, culprits: culprits.length > 0 ? culprits.slice(0, 5) : ["(no single element: a box inside a scrolling area grew)"] };
    });
  const first = await measure();
  if (first.by <= 1) return first;
  await page.waitForTimeout(1_000);
  return measure();
}

interface Seen {
  readonly rawPipes: readonly string[];
  readonly tables: number;
  readonly images: number;
  readonly brokenImages: readonly string[];
  readonly players: number;
  readonly fallbacks: readonly string[];
  readonly unplayed: readonly string[];
  readonly content: number;
}

/** What is on the page now: its tables, its pictures once each has loaded or failed, and its dry runs once each was scrolled to. */
async function look(page: Page): Promise<Seen> {
  // A picture below the fold (loading="lazy", as Paper.tsx draws them) loads only when scrolled to: asked for now, so
  // "did not load" means it failed, not that nobody scrolled.
  await page.evaluate(() => {
    for (const img of document.images) if (img.loading === "lazy") img.loading = "eager";
  });
  await page.waitForFunction(() => [...document.images].every((i) => i.complete), null, { timeout: 10_000 }).catch(() => undefined);
  // Each dry run's place fetches its player only near the screen (3C): scroll to each, then wait for none loading.
  for (const place of await page.locator(`[${PLACE_STATE}="idle"]`).elementHandles()) {
    await place.scrollIntoViewIfNeeded({ timeout: 5_000 }).catch(() => undefined);
    await page.waitForFunction(([el, attr]) => !el.isConnected || (el as Element).getAttribute(attr) !== "idle", [place, PLACE_STATE] as const, { timeout: 5_000 }).catch(() => undefined);
  }
  await page.waitForFunction((attr) => document.querySelectorAll(`[${attr}="loading"]`).length === 0, PLACE_STATE, { timeout: 20_000 }).catch(() => undefined);

  return page.evaluate(
    ([player, fallback, state]) => {
      const text = (e: Element) => (e.textContent ?? "").trim();
      return {
        // A table's row left as text ("| a | b |", "|---|"), not a line of lengths ("|c| = |a| + |b|").
        rawPipes: [...document.querySelectorAll("p, li")].map(text).filter((t) => /^\|(?:\s.*\s|[\s:|-]+)\|$/.test(t)).slice(0, 5),
        tables: document.querySelectorAll("table").length,
        images: document.images.length,
        brokenImages: [...document.images].filter((i) => !i.complete || i.naturalWidth === 0).map((i) => i.currentSrc || i.src),
        players: document.querySelectorAll(player).length,
        fallbacks: [...document.querySelectorAll(fallback)].map((f) => (f.getAttribute("aria-label") ?? text(f)).slice(0, 80)),
        // A place still idle (never fetched), loading (never came), offline or failed: no player for that dry run.
        unplayed: [...document.querySelectorAll(`[${state}]`)].map((f) => `${f.getAttribute("data-visual") ?? "?"}: ${f.getAttribute(state) ?? "?"}`),
        content: document.querySelectorAll("[data-content]").length,
      };
    },
    [PLAYER, PLAYER_FALLBACK, PLACE_STATE] as const,
  );
}

function check(target: RenderPage, variant: Variant, firstVisit = false): void {
  test(`${target.stage} ${target.kind} ${target.slug} @ ${variant.name}`, async ({ page }, info) => {
    await page.setViewportSize({ width: variant.width, height: variant.height });
    await page.addInitScript(
      ([theme, hinglish, local]) => {
        try {
          // Staging's build opens Learn by itself; one made on this machine asks for it (web/src/learn/flag.ts).
          if (local) localStorage.setItem("parikshaa.flag.learn_v2", "1");
          localStorage.setItem("parikshaa.learn.theme", theme);
          if (hinglish) localStorage.setItem("parikshaa.learn.text", "hi-Latn");
        } catch {
          // Storage refused: the page's own default then.
        }
      },
      [variant.theme, variant.hinglish, ["localhost", "127.0.0.1"].includes(new URL(BASE).hostname)] as const,
    );
    const errors: string[] = [];
    const bad: string[] = [];
    const ai: string[] = [];
    page.on("pageerror", (e) => errors.push(`page: ${e.message}`));
    page.on("console", (m) => {
      if (m.type() === "error") errors.push(`console: ${m.text()}`);
    });
    page.on("response", (r) => {
      if (r.status() >= 400) bad.push(`${r.status()} ${r.request().method()} ${r.url().replace(BASE, "")}`);
    });
    page.on("request", (r) => {
      if (AI_CALL.test(r.url())) ai.push(`${r.method()} ${r.url().replace(BASE, "")}`);
    });

    const start = Date.now();
    const response = await page.goto(`${BASE}${target.path}`, { waitUntil: "domcontentloaded" });
    expect(response?.status(), "the page answers 200").toBe(200);
    // The heading is there (on a phone a problem opens on its Code tab, so it may be off screen).
    await expect(page.locator("h1").first()).toBeAttached({ timeout: 20_000 });
    const loadMs = Date.now() - start;
    await page.waitForLoadState("networkidle", { timeout: 15_000 }).catch(() => undefined);
    // A lesson is read a part at a time (LearnLesson.tsx `partsOf`): each of its parts is looked at, as the reader turns them.
    const parts: Seen[] = [];
    const axe: string[] = [];
    let overflow: { by: number; culprits: string[] } = { by: 0, culprits: [] };
    let shot: Buffer | undefined;
    for (;;) {
      parts.push(await look(page));
      const wide = await wider(page);
      if (wide.by > overflow.by) overflow = wide;
      shot ??= await page.screenshot({ type: "jpeg", quality: 60 });
      axe.push(...(await seriousOrCritical(page)).map((v) => (parts.length === 1 ? v : `part ${parts.length}: ${v}`)));
      const next = page.getByRole("button", { name: "Next part" });
      if (target.kind !== "lesson" || (await next.count()) === 0) break;
      const shown = page.url();
      await next.evaluate((el: HTMLElement) => el.click());
      await expect(page, "the next part opens").not.toHaveURL(shown);
    }
    const all = <K extends keyof Seen>(k: K) => parts.flatMap((p) => p[k] as readonly string[]);
    const sum = (k: "tables" | "images" | "players" | "content") => parts.reduce((n, p) => n + p[k], 0);
    const seen: Seen = { rawPipes: all("rawPipes"), tables: sum("tables"), images: sum("images"), brokenImages: all("brokenImages"), players: sum("players"), fallbacks: all("fallbacks"), unplayed: all("unplayed"), content: sum("content") };
    // The visuals the page's API serves (the page asks with embeds=1; the list is the same without): a lesson's, or a
    // problem's while its editorial is open (never here, signed out). One player for each, none left unplayed. A
    // problem's scene, served with its statement, is not a dry-run player.
    const served =
      target.kind === "lesson" || target.kind === "problem"
        ? await page.evaluate(async (path) => {
            const r = await fetch(path, { cache: "no-store" }).catch(() => null);
            const body = (await r?.json().catch(() => null)) as { visuals?: unknown } | null;
            return Array.isArray(body?.visuals) ? body.visuals.filter((v: { takenDown?: unknown; kind?: unknown }) => v?.takenDown !== true && v?.kind !== "scene").length : 0;
          }, api(`/${target.kind === "lesson" ? "lessons" : "problems"}/${encodeURIComponent(target.slug)}`))
        : 0;
    // Where the lesson has a dry run (repo), a player: once the API serves the lesson's dry runs (3A), or when asked.
    const dryRuns = target.kind === "lesson" ? (lessonOf.get(target.slug)?.visuals.dryRun ?? 0) : 0;
    const playerFaults: string[] = [...seen.unplayed.map((u) => `a dry run's place with no player (${u})`)];
    if (dryRuns > 0) {
      metric("page.dryRunsServed", served, info);
      if (served === 0 && !EXPECT_VISUALS) metric("page.playerWaiting", 1, info);
      // Each of the lesson's dry runs is a document (3A: all 112 of S0-S5's build); its tables are not.
      else if (served !== dryRuns) playerFaults.push(`the lesson has ${dryRuns} dry run(s), the API serves ${served} visual(s)`);
    }
    if (served > 0 && seen.players !== served) playerFaults.push(`the API serves ${served} visual(s), the page shows ${seen.players} player(s) (${PLAYER})`);
    metric(firstVisit ? "page.firstLoadMs" : "page.loadMs", loadMs, info);
    metric("page.tables", seen.tables, info);
    metric("page.images", seen.images, info);
    metric("page.players", seen.players, info);
    // How many pages mark their content (lane 1C): the English-UI check counts only words outside it.
    metric("page.contentMarked", seen.content > 0 ? 1 : 0, info);

    await info.attach(`${target.slug}-${variant.name}.jpg`, { body: shot, contentType: "image/jpeg" });

    const hinglish = await chromeHinglish(page, repo.titles);

    // Every Sahayak button opens "Coming soon in paid plan" (lane 1C), and asks the AI nothing.
    const sahayak = page.getByRole("button", { name: /sahayak/i });
    const buttons = await sahayak.count();
    let soon = true;
    if (buttons > 0) {
      // The first one on screen: each screen size and page shows a different one (side bar, focus bar, "ask about this lesson").
      let first = sahayak.first();
      for (const b of await sahayak.all()) {
        if (await b.isVisible()) {
          first = b;
          break;
        }
      }
      await first.click({ timeout: 5_000 }).catch(() => undefined);
      soon = await page
        .getByText(COMING_SOON)
        .first()
        .waitFor({ state: "visible", timeout: 5_000 })
        .then(
          () => true,
          () => false,
        );
    }

    const faults: Record<string, readonly string[]> = {
      "console or page errors": errors,
      "4xx/5xx responses": bad,
      "raw table lines (|…|) instead of a <table>": seen.rawPipes,
      "pictures that did not load": seen.brokenImages,
      "a dry run without its player": playerFaults,
      "a player that could not show its dry run": seen.fallbacks,
      "axe: serious or critical": axe,
      [`wider than the screen by ${overflow.by} px`]: overflow.culprits,
      [`heading after ${loadMs} ms (budget ${LOAD_BUDGET_MS})`]: loadMs > LOAD_BUDGET_MS ? ["slow"] : [],
      "Hinglish in the UI's own words (outside [data-content] and the course's titles)": hinglish.map((h) => `${h.word} ×${h.count}: "${h.sample}"`),
      'a Sahayak button that does not say "Coming soon in paid plan"': soon ? [] : [`${buttons} Sahayak button(s); none opened the coming-soon card`],
      "requests to the AI": ai,
    };
    for (const [what, list] of Object.entries(faults)) {
      if (list.length > 0) finding(`${what}:\n${sample([...list], 8)}`, info);
      expect.soft(list, what).toEqual([]);
    }
  });
}

const isFirstVisit = (target: RenderPage, variant: Variant): boolean => variant.name === "390-dark" && firstOfKind.has(target);

test.describe(`T2 pages (seed ${SEED})`, () => {
  for (const target of pages) {
    for (const variant of SCREENS) if (!isFirstVisit(target, variant)) check(target, variant);
    if (paperFor.has(target.slug)) check(target, PAPER_HG);
  }
  test.describe("a new visitor's phone", () => {
    test.use({ firstVisit: true });
    for (const target of pages) for (const variant of SCREENS) if (isFirstVisit(target, variant)) check(target, variant, true);
  });
});
