import { expect, test, type APIRequestContext, type Page } from "@playwright/test";
import { hashPassword } from "@parikshaa/api/passwords";
import { seedPrepOrganisation } from "../src/database.js";
import { hallStories } from "../src/hall-stories.js";
import { turnOnTwoStep, visitAgain } from "../tests/support.js";
import { setupOnce } from "./setup-once.js";
import { expectWhole, oneYear } from "./whole.js";

/**
 * Lane H's pages held to their images: the outside landing page and blog (the server's own HTML, light and dark as the learner
 * chose in Learn) and Learn's blog, pricing, referral and hall of fame, at 1440 and 390, on a site with their first
 * words and three stories whose captions differ in length. Nothing is for sale on it and no post is up; a second site
 * sells a plan, for the pages that say more then. No date and no count is on them.
 */

const SITE = "visual-public";
const SELLS = "visual-public-sells";
let tokens: Record<string, string> = {};

async function open(request: APIRequestContext, site: string): Promise<{ readonly headers: Record<string, string>; readonly token: string }> {
  const owner = await seedPrepOrganisation(hashPassword);
  const login = (await (await request.post("/api/auth/login", { data: { email: owner.email, password: owner.password } })).json()) as { token: string };
  const headers = { authorization: `Bearer ${login.token}` };
  await turnOnTwoStep(request, login.token, owner.password);
  expect((await request.put("/api/practice-admin/site", { headers, data: { slug: site, title: "Open College", welcome: "", open: true } })).status()).toBe(200);
  const read = (await (await request.get("/api/practice-admin/learn-config", { headers })).json()) as { config: { screens: { id: string; state: string }[]; features: Record<string, boolean> }; version: number };
  const config = { ...read.config, screens: read.config.screens.map((s) => (["blog", "pricing", "hall-of-fame", "referral"].includes(s.id) ? { ...s, state: "on" } : s)), features: { ...read.config.features, landing: true } };
  expect((await request.put("/api/practice-admin/learn-config", { headers, data: { config, version: read.version } })).status()).toBe(200);
  const { draft } = (await (await request.get("/api/practice-admin/public/pages/landing", { headers })).json()) as { draft: object };
  expect((await request.put("/api/practice-admin/public/pages/landing", { headers, data: { draft, version: 0 } })).status()).toBe(200);
  expect((await request.post("/api/practice-admin/public/pages/landing/live", { headers, data: { live: true, version: 1 } })).status()).toBe(200);
  const up = await request.post(`/api/practice/${site}/signup`, { data: { name: "Asha Verma", email: `asha.${site}@visual.test`, password: "a long enough password" } });
  return { headers, token: ((await up.json()) as { token: string }).token };
}

test.beforeAll(async ({ request }, info) => {
  tokens = await setupOnce(info, async () => {
    const free = await open(request, SITE);
    await hallStories(request, SITE, free.headers);
    const { headers, token } = await open(request, SELLS);
    expect((await request.put("/api/practice-admin/plus", { headers, data: { plusEnabled: true } })).status()).toBe(200);
    for (const [title, days, pricePaise] of [["Plus, 1 month", 30, 49_900], ["Plus, 6 months", 180, 199_900]] as const)
      expect((await request.post("/api/practice-admin/plus/products", { headers, data: { title, kind: "plus", days, credits: 0, pricePaise, active: true } })).ok()).toBe(true);
    return { [SITE]: free.token, [SELLS]: token };
  });
});

/** Articles, as the server answers: fixed here, so no date or count in the pictures moves. */
const en = (words: string) => ({ en: words });
const post = (slug: string, title: string, summary: string, tags: readonly string[], featured = false) => ({ slug, title: en(title), summary: en(summary), tags, author: "Learn team", minutes: 6, featured, publishedAt: "2026-12-01T06:00:00Z", updatedAt: "2026-12-01T06:00:00Z", views: null });
const POSTS = [
  post("two-pointers", "Two pointers: a pair in one walk", "Find a pair without trying them all, and know when the trick does not hold.", ["arrays", "interview"], true),
  post("prefix-sums", "Prefix sums", "Answer many range questions after one pass.", ["arrays"]),
  post("reading-a-tree", "How to read a tree problem", "What each node must know, and what it tells its parent.", ["trees"]),
  post("first-dp", "Your first dynamic program", "From a slow recursion to a table, one step at a time.", ["dynamic-programming"]),
  post("the-hour-before", "The hour before an interview", "What to open, what to leave shut.", ["interview"]),
  post("keeping-a-plan", "Keeping a plan you made on a good day", "Small days count. Here is how to plan for them.", ["habits"]),
];
const section = (id: string, title: string, body: string, buttons: readonly object[] = []) => ({ id, on: true, eyebrow: en(""), title: en(title), body: en(body), buttons, items: [] });
const ARTICLES = { page: { seo: { title: en(""), description: en("") }, referral: null, sections: [section("hero", "Blog", "Guides on learning to code, practice and interviews."), section("promo", "Read, then solve one", "Reading helps most when you try it the same day.", [{ label: en("Start with a course"), to: "courses" }])] }, posts: POSTS, total: POSTS.length, tags: ["arrays", "interview", "trees", "dynamic-programming", "habits"] };
const TEXT = "A sorted list lets you drop a value for good after one look at its two ends.\n\n## The idea\n\nPut one finger on the smallest and one on the largest. If the sum is too small, move the left one.\n\n```cpp\nint l = 0, r = n - 1;\nwhile (l < r) {\n  if (a[l] + a[r] < target) l++;\n  else r--;\n}\n```\n\n## When it does not work\n\nOn a list that is not sorted, dropping an end can lose the answer. Sort first, or keep a map.\n\n## Try it\n\n1. Pair with a given sum\n2. Three numbers that add to zero";

const shot = async (page: Page, name: string) => {
  await page.evaluate(() => document.fonts.ready.then(() => undefined));
  // The dots are drawn by the machine's own WebGL, each in its way: not a thing to hold to an image.
  await page.addStyleTag({ content: "canvas { visibility: hidden; }" });
  await oneYear(page);
  await expect(page).toHaveScreenshot(`${name}.png`, { fullPage: true });
};

for (const width of [1440, 390])
  for (const scheme of ["light", "dark"] as const) {
    test(`the outside pages, ${width} ${scheme}`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });
      await page.addInitScript((theme) => localStorage.setItem("parikshaa.learn.theme", theme), scheme);
      for (const [site, path, name] of [[SITE, "", "landing"], [SITE, "/blog", "blog"], [SITE, "/pricing", "pricing"], [SITE, "/hall-of-fame", "hall-of-fame"], [SELLS, "/pricing", "pricing-plans"]] as const) {
        // Its fonts come from the cache: whether a first visit has them in time is a race, and no image may hang on it.
        await visitAgain(page, `/site/${site}${path}`);
        await shot(page, `public-${name}-${width}-${scheme}`);
      }
    });
    test(`Learn's own, ${width} ${scheme}`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });
      await page.addInitScript(([own, theme]) => {
        for (const [site, token] of Object.entries(own)) localStorage.setItem(`parikshaa.practice.${site}.session`, token);
        localStorage.setItem("parikshaa.learn.theme", theme);
      }, [tokens, scheme] as const);
      for (const [site, path, name] of [[SITE, "blog", "blog"], [SITE, "pricing", "pricing"], [SITE, "referral", "referral"], [SITE, "hall-of-fame", "hall-of-fame"], [SELLS, "pricing", "pricing-plans"], [SELLS, "referral", "referral-plans"]] as const) {
        await page.goto(`/practice/${site}/${path}?learn_v2=1`);
        await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
        await expect(page.locator(".kit-skel")).toHaveCount(0);
        await page.evaluate(() => document.fonts.ready.then(() => undefined));
        await expectWhole(page, `learn-${name}-${width}-${scheme}.png`);
      }
    });
    test(`articles, ${width} ${scheme}`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });
      await page.addInitScript(([key, token, theme]) => {
        localStorage.setItem(key, token);
        localStorage.setItem("parikshaa.learn.theme", theme);
      }, [`parikshaa.practice.${SITE}.session`, tokens[SITE]!, scheme] as const);
      await page.route(/\/api\/.*\/blog(\?.*)?$/, (r) => r.fulfill({ json: ARTICLES }));
      await page.route(/\/api\/.*\/blog\/two-pointers/, (r) => r.fulfill({ json: { card: POSTS[0], body: en(TEXT), next: POSTS.slice(1, 4) } }));
      for (const [path, title, name] of [["blog", "Articles", "articles"], ["blog/two-pointers", "Two pointers: a pair in one walk", "article"]] as const) {
        await page.goto(`/practice/${SITE}/${path}?learn_v2=1`);
        await expect(page.getByRole("heading", { level: 1, name: title })).toBeVisible();
        await expect(page.locator(".kit-skel")).toHaveCount(0);
        await page.evaluate(() => document.fonts.ready.then(() => undefined));
        await expectWhole(page, `learn-${name}-${width}-${scheme}.png`);
      }
    });
  }
