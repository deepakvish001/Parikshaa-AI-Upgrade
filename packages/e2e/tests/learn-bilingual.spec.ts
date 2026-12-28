import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";
import { connect } from "@parikshaa/store";
import { ownerUrl } from "../src/database.js";
import { seedLearnAptitude, seedLearnDay } from "./learn-day.js";

/**
 * Reading content in English or Hinglish (tracker row 142q, H5 + H6; STAGING-FINISH 2D) on the real API, flag
 * `learn_v2` on: an aptitude question with a Hinglish text, its card's switch (`EN | HG`), the option chosen kept by
 * its place across a switch, the choice kept over a reload, the problems bank's titles following it; a lesson, its
 * sheet and track in Hinglish from the kept choice; a switch whose read fails keeping the page, back in English; on a
 * phone (390 and 320 px) the switch with nothing spilling sideways. Axe finds nothing serious or critical.
 *
 * The Hinglish is written straight into the rows, as publishing writes it (content-publish.ts `textOf`; the
 * import's re-project on staging): the legacy staff routes that seed these sites take English only.
 */

const unique = () => Math.random().toString(36).slice(2, 8);
const KEY = "parikshaa.learn.text";

async function seriousOrCritical(page: Page): Promise<string[]> {
  await page.addStyleTag({ content: "*, *::before, *::after { animation: none !important; transition: none !important; }" });
  const result = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22a", "wcag22aa"]).analyze();
  return result.violations
    .filter((v) => v.impact === "serious" || v.impact === "critical")
    .map((v) => `${v.id} (${v.impact}): ${v.help} — ${v.nodes.map((n) => n.target.join(" ")).join(", ")}`);
}

/** Write a row's Hinglish, as publishing does, on the schema owner's connection. */
async function hinglish(table: "practice_problems" | "prep_lessons" | "prep_tracks", org: string, slug: string, text: Record<string, unknown>): Promise<void> {
  const sql = connect(ownerUrl, { max: 1 });
  try {
    // updated_at moves as publishing's write moves it: the API's kept content (published-content.ts StampedCache) is read again.
    const rows = await sql.query(`UPDATE ${table} SET translations = jsonb_build_object('hi-Latn', $3::jsonb), updated_at = now() WHERE org_id = $1 AND slug = $2 RETURNING slug`, [org, slug, JSON.stringify(text)]);
    expect(rows, `${table} ${slug}`).toHaveLength(1);
  } finally {
    await sql.end();
  }
}

const PRICE = {
  title: "Daam jo badhta hai, phir girta hai",
  stem: "Pune ki ek chai ki tapri sardi me cutting chai ka daam 20% badhati hai. Garmi me naye daam ko 20% ghatati hai. Asli daam se kitna badlav hua?",
  options: ["4% kam", "Koi badlav nahi", "4% zyada", "5% kam"],
  editorial: "### Samjho\nDo badlav ek ke baad ek hote hain.",
  hint: "",
};

async function aptitude(page: Page, request: Parameters<typeof seedLearnAptitude>[0]) {
  const site = `learn-hg-${unique()}`;
  const org = `e2e-learn-hg-${unique()}`;
  const apt = await seedLearnAptitude(request, { org, site, learner: { name: "Asha Verma", email: `asha.${unique()}@learners.e2e.test` } });
  await hinglish("practice_problems", org, apt.miss.slug, PRICE);
  await page.addInitScript(([key, token]) => localStorage.setItem(key!, token!), [`parikshaa.practice.${site}.session`, apt.token]);
  return { site, apt };
}

/** Nothing on the page is wider than the screen. */
const spills = (page: Page) => page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);

test("an aptitude question in Hinglish: the card's switch, the same option kept, the choice kept over a reload, the bank's titles with it", async ({ page, request }) => {
  const { site, apt } = await aptitude(page, request);
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto(`/practice/${site}/aptitude/${apt.miss.topic}?learn_v2=1&learn_full=1`);
  await expect(page.getByRole("heading", { level: 2, name: apt.miss.title })).toBeVisible();
  const reading = page.locator(".qz-q .vk-bh").getByRole("radiogroup", { name: "Reading language" });
  await expect(reading.getByRole("radio", { name: "English (EN)" })).toBeChecked();
  await expect(page.locator(".qz-s")).toHaveAttribute("lang", "en");
  expect(await seriousOrCritical(page)).toEqual([]);

  await page.getByRole("radio", { name: apt.miss.options[2]! }).check();
  // By keyboard, as a radio group goes: the arrow moves and picks.
  await reading.getByRole("radio", { name: "English (EN)" }).focus();
  await page.keyboard.press("ArrowRight");
  await expect(page.getByRole("heading", { level: 2, name: PRICE.title })).toHaveAttribute("lang", "en-IN");
  await expect(page.locator(".qz-s")).toContainText("chai ki tapri");
  await expect(page.locator(".qz-s")).toHaveAttribute("lang", "en-IN");
  await expect(page.getByRole("radio", { name: PRICE.options[2]! })).toBeChecked();
  await expect(reading.getByRole("radio", { name: "Hinglish (HG)" })).toBeFocused();
  expect(await page.evaluate((key) => localStorage.getItem(key), KEY)).toBe("hi-Latn");
  expect(await seriousOrCritical(page)).toEqual([]);

  // A reload opens in Hinglish.
  await page.reload();
  await expect(page.getByRole("heading", { level: 2, name: PRICE.title })).toBeVisible();
  await expect(page.locator(".qz-q .vk-bh").getByRole("radio", { name: "Hinglish (HG)" })).toBeChecked();

  // An English-only question (time and work, a topic of its own) says so, quietly, after the learner chose Hinglish.
  await page.goto(`/practice/${site}/aptitude/aptitude-quant-time-and-work?learn_v2=1&learn_full=1`);
  await expect(page.getByRole("heading", { level: 2, name: "Two tailors on one order" })).toHaveAttribute("lang", "en");
  await expect(page.locator(".qz-q .vk-bh .tl-only")).toHaveText("English");
  await expect(page.getByText("This is in English only for now.")).toBeVisible();

  // The bank lists the question by its Hinglish title (a site with quiz questions alone lists them there).
  await page.goto(`/practice/${site}/practice?learn_v2=1&learn_full=1`);
  await expect(page.getByRole("link", { name: PRICE.title })).toBeVisible();
  expect(await seriousOrCritical(page)).toEqual([]);
});

test.describe("a failing read", () => {
  // The page's own requests go to the network, where the route below can fail them (a service worker's would not).
  test.use({ serviceWorkers: "block" });

  test("a switch whose Hinglish read fails keeps the question, the option picked and the switch, back in English", async ({ page, request }) => {
    const { site, apt } = await aptitude(page, request);
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto(`/practice/${site}/aptitude/${apt.miss.topic}?learn_v2=1&learn_full=1`);
    await expect(page.getByRole("heading", { level: 2, name: apt.miss.title })).toBeVisible();
    await page.getByRole("radio", { name: apt.miss.options[2]! }).check();
    // The network fails while the browser still says it is online (a timeout, lie-fi): every read in Hinglish.
    await page.route(/[?&]textLang=hi-Latn/, (route) => route.abort("internetdisconnected"));
    const reading = page.locator(".qz-q .vk-bh").getByRole("radiogroup", { name: "Reading language" });
    await reading.getByRole("radio", { name: "Hinglish (HG)" }).click();
    await expect(page.getByText("Hinglish did not load, so this stays in English.", { exact: false })).toBeVisible();
    await expect(reading.getByRole("radio", { name: "English (EN)" })).toBeChecked();
    await expect(page.getByRole("radio", { name: apt.miss.options[2]! })).toBeChecked();
    await expect(page.getByRole("heading", { level: 2, name: apt.miss.title })).toHaveAttribute("lang", "en");
    await expect(page.locator(".qz-s")).toHaveAttribute("lang", "en");
    expect(await page.evaluate((key) => localStorage.getItem(key), KEY)).toBe("en");
    expect(await seriousOrCritical(page)).toEqual([]);
  });
});

for (const width of [390, 320]) {
  test(`on a ${width} px phone: EN | HG in the card's head, switched, nothing spilling sideways`, async ({ page, request }) => {
    const { site, apt } = await aptitude(page, request);
    await page.setViewportSize({ width, height: 800 });
    await page.goto(`/practice/${site}/aptitude/${apt.miss.topic}?learn_v2=1&learn_full=1`);
    const reading = page.getByRole("radiogroup", { name: "Reading language" });
    await expect(reading.getByRole("radio", { name: "English (EN)" })).toBeVisible();
    expect(await spills(page)).toBeLessThanOrEqual(0);
    await reading.getByRole("radio", { name: "Hinglish (HG)" }).click();
    await expect(page.getByRole("heading", { level: 2, name: PRICE.title })).toBeVisible();
    expect(await spills(page)).toBeLessThanOrEqual(0);
    // A touch target the phone's size (kit Seg: 40 px).
    const box = await reading.getByRole("radio", { name: "Hinglish (HG)" }).boundingBox();
    expect(box?.height ?? 0).toBeGreaterThanOrEqual(40);
    expect(await seriousOrCritical(page)).toEqual([]);
  });
}

test("a lesson, its sheet and its track in Hinglish from the kept choice", async ({ page, request }) => {
  const site = `learn-hgday-${unique()}`;
  const org = `e2e-learn-hgday-${unique()}`;
  const day = await seedLearnDay(request, { org, site, learner: { name: "Ravi Kumar", email: `ravi.${unique()}@learners.e2e.test` } });
  const lesson = day.lessons[1]!;
  await hinglish("prep_lessons", org, lesson.slug, { title: "Sorted array me khojna", body: "Sorted array me beech ka ek element dekh kar pata chalta hai ki key kis aadhe me nahi ho sakti." });
  await hinglish("prep_tracks", org, day.track.slug, { title: "Placement ke liye DSA", description: "Sorting, searching aur graphs." });
  await page.addInitScript(
    ([session, token, key]) => {
      localStorage.setItem(session!, token!);
      localStorage.setItem(key!, "hi-Latn");
    },
    [`parikshaa.practice.${site}.session`, day.token, KEY],
  );
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto(`/practice/${site}/sheet/${day.track.slug}?learn_v2=1&learn_full=1`);
  await expect(page.getByRole("heading", { level: 1, name: "Placement ke liye DSA" })).toHaveAttribute("lang", "en-IN");
  // The lesson is in the second module's folder.
  await page.getByRole("navigation", { name: "Folders" }).getByRole("listitem").getByRole("button").nth(1).click();
  const lessonLink = page.getByRole("navigation", { name: "Folders" }).getByRole("link", { name: /Sorted array me khojna/ });
  await expect(lessonLink).toBeVisible();
  expect(await seriousOrCritical(page)).toEqual([]);
  await lessonLink.click();
  await expect(page.getByText("beech ka ek element dekh kar")).toBeVisible();
  expect(await seriousOrCritical(page)).toEqual([]);
});
