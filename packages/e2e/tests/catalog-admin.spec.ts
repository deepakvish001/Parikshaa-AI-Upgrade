import AxeBuilder from "@axe-core/playwright";
import { expect, test, type APIRequestContext, type Page } from "@playwright/test";
// The password hash alone: the whole API would load Fastify into the test runner.
import { hashPassword } from "@parikshaa/api/passwords";
import { seedPrepOrganisation } from "../src/database.js";
import { consoleSignIn, turnOnTwoStep } from "./support.js";

/**
 * Learn's catalog built in the console (TP1 lane L1), end to end on a real Postgres: a site still on the built-in
 * launch catalog copies it in, renames a course in Hinglish, moves one course up with the keyboard, hides another,
 * and Learn's catalog API (what the Courses page reads) shows each change.
 */

test.skip(({ browserName }) => browserName !== "chromium", "The builder's rules are the server's; once is enough.");

const unique = () => Math.random().toString(36).slice(2, 8);

async function seriousOrCritical(page: Page): Promise<string[]> {
  // From the top of the page: the console's top bar is sticky, and axe counts a control scrolled under it (where the
  // last click left the page) as too small a target, whatever the page itself is like.
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.addStyleTag({ content: "*, *::before, *::after { animation: none !important; transition: none !important; }" });
  const result = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22a", "wcag22aa"]).analyze();
  return result.violations
    .filter((v) => v.impact === "serious" || v.impact === "critical")
    .map((v) => `${v.id} (${v.impact}): ${v.help} — ${v.nodes.map((n) => n.target.join(" ")).join(", ")}`);
}

/** An organisation of this test's own with its practice site open; its owner has two-step sign-in on (publishing needs it). */
async function openSite(request: APIRequestContext): Promise<{ slug: string; email: string; password: string; recoveryCode: string }> {
  const owner = await seedPrepOrganisation(hashPassword);
  const login = await request.post("/api/auth/login", { data: { email: owner.email, password: owner.password } });
  expect(login.status(), await login.text()).toBe(200);
  const token = (await login.json()).token as string;
  const slug = `catalog-${unique()}`;
  const site = await request.put("/api/practice-admin/site", { headers: { authorization: `Bearer ${token}` }, data: { slug, title: "Catalog College", welcome: "", open: true } });
  expect(site.status(), await site.text()).toBe(200);
  const { recoveryCodes } = await turnOnTwoStep(request, token, owner.password);
  return { slug, email: owner.email, password: owner.password, recoveryCode: recoveryCodes[0]! };
}

interface Card {
  readonly slug: string;
  readonly title: string;
}

test("an owner copies the launch catalog in, renames a course in Hinglish, reorders, hides one, and Learn follows", async ({ page, request }) => {
  const site = await openSite(request);
  const catalog = async (query = ""): Promise<readonly Card[]> => {
    const res = await request.get(`/api/practice/${site.slug}/catalog${query}`);
    expect(res.status()).toBe(200);
    return ((await res.json()) as { courses: Card[] }).courses;
  };
  const before = await catalog();
  expect(before.slice(0, 4).map((c) => c.slug)).toEqual(["track-cpp", "track-java", "cpp", "java"]);

  await consoleSignIn(page, site, site.recoveryCode);
  await page.getByRole("navigation", { name: "Account" }).getByRole("button", { name: "Content", exact: true }).click();
  await page.getByRole("tab", { name: "Catalog", exact: true }).click();
  const builder = page.getByRole("region", { name: "Catalog" });
  await expect(builder).toContainText("Learn is showing the built-in launch catalog");
  expect(await seriousOrCritical(page)).toEqual([]);

  // Copied in: the same catalog, now the site's own rows.
  await builder.getByRole("button", { name: "Use the launch courses" }).click();
  const tree = builder.getByRole("navigation", { name: "Catalog parts" });
  await expect(tree.getByRole("button", { name: "Course C++ from zero" })).toBeVisible();
  expect(await catalog()).toEqual(before);

  // Renamed in Hinglish.
  await tree.getByRole("button", { name: "Course C++ from zero" }).click();
  const form = builder.getByRole("form", { name: /C\+\+ from zero/ });
  await form.getByRole("radio", { name: "Hinglish" }).click();
  await form.getByLabel("Title in Hinglish").fill("C++ bilkul shuru se");
  await form.getByRole("button", { name: "Save", exact: true }).click();
  await expect(builder.getByRole("status")).toHaveText("C++ from zero: saved.");
  expect(await seriousOrCritical(page)).toEqual([]);

  // A hovered name stays readable (a soft fill, not the primary's), and axe agrees.
  await tree.getByRole("button", { name: "Course Java from zero" }).hover();
  expect(await seriousOrCritical(page)).toEqual([]);

  // Moved up one, with Alt and the up arrow on its name.
  await tree.getByRole("button", { name: "Course C++ from zero" }).focus();
  await page.keyboard.press("Alt+ArrowUp");
  await expect(builder.getByRole("status")).toHaveText(`C++ from zero: moved to place 2 of ${before.length}.`);

  // Hidden from learners.
  await tree.getByRole("button", { name: "Course Java from zero" }).click();
  await builder.getByRole("button", { name: "Unpublish" }).click();
  await expect(builder.getByRole("status")).toHaveText("Java from zero: hidden from learners.");
  await expect(tree.getByRole("button", { name: "Course Java from zero" }).locator("xpath=..")).toContainText("Draft");

  // On a phone the tree's rows fit it: Live and Draft and the arrows show, without scrolling sideways.
  await page.setViewportSize({ width: 390, height: 844 });
  await builder.getByRole("radio", { name: "Tree" }).click();
  expect(await tree.evaluate((el) => el.scrollWidth - el.clientWidth)).toBeLessThanOrEqual(0);
  await page.setViewportSize({ width: 1280, height: 720 });

  // Learn's Courses page reads all three.
  const after = await catalog("?textLang=hi-Latn");
  expect(after.slice(0, 3).map((c) => c.slug)).toEqual(["track-cpp", "cpp", "track-java"]);
  expect(after.map((c) => c.slug)).not.toContain("java");
  expect(after.find((c) => c.slug === "cpp")?.title).toBe("C++ bilkul shuru se");
});
