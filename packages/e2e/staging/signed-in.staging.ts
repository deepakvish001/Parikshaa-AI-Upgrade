import { expect, test } from "@playwright/test";
import { BASE, SEED, SITE, asked, finding, metric, onSite } from "./lib.js";
import { as, learner, post, renewed, signInPage } from "./learner.js";
import { pick, readRepo, seeded } from "./sample.js";

/**
 * T3, a learner's day (STAGING-FINISH §9), signed in: a new learner signs up
 * and lands on Aaj; a lesson marked done stays done after a reload; the reading
 * language is remembered (lane 2D's switch); every AI endpoint answers 403
 * `coming_soon` while the author's first hint stays free and no credit moves
 * (lane 1B; hint 1 is asked for only while it is the learner's next, since a
 * learner given by STAGING_LEARNER_EMAIL keeps it from run to run); sign out,
 * and in again.
 *
 * Writes to staging (an account, a lesson done, a hint opened), so it runs only
 * with STAGING_T3=1: at night IST, when the owner is not testing.
 */

test.describe.configure({ mode: "serial", retries: 0 });
test.skip(!asked("STAGING_T3"), "Writes to staging: run with STAGING_T3=1 (at night IST; docs/learn/launch/STAGING-ACCEPTANCE.md)");

const random = seeded(`signed-in:${SEED}`);
const repo = readRepo();
const lesson = pick(
  repo.lessons.filter((l) => l.stage === "S0"),
  1,
  random,
)[0]!;
/** A DSA problem with hints the author wrote: the first is free, AI or no AI. */
const problem = pick(
  repo.problems.filter((p) => p.stage === "S1"),
  1,
  random,
)[0]!;

test("a new learner signs up and lands on Aaj, without an error", async ({ page }) => {
  await onSite(page);
  const me = await learner(page, "day");
  metric("learner", me.made ? "new" : "given");
  const who = await as(page, me.token, "GET", "/me");
  expect(who.status).toBe(200);
  expect((JSON.parse(who.text) as { email: string }).email).toBe(me.email);

  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text());
  });
  await signInPage(page, me.token);
  await page.goto(`${BASE}/practice/${SITE}`);
  await expect(page.locator("h1").first()).toBeVisible({ timeout: 20_000 });
  await page.waitForLoadState("networkidle", { timeout: 15_000 }).catch(() => undefined);
  expect(errors).toEqual([]);
});

test("a lesson marked done stays done after a reload", async ({ page }) => {
  await onSite(page);
  const me = await learner(page, "day");
  const done = await post(page, `/lessons/${lesson.slug}/done`, me.token, {});
  expect(done.status, done.text.slice(0, 200)).toBe(200);
  await signInPage(page, me.token);
  await page.goto(`${BASE}/practice/${SITE}/lessons/${lesson.slug}`);
  await expect(page.locator("h1").first()).toBeVisible({ timeout: 20_000 });
  await page.reload();
  await expect(page.locator("h1").first()).toBeVisible({ timeout: 20_000 });
  const again = await as(page, me.token, "GET", `/lessons/${lesson.slug}`);
  expect((JSON.parse(again.text) as { done: boolean }).done).toBe(true);
  metric("lessonDone", lesson.slug);
});

test("the reading language is remembered across a reload", async ({ page }) => {
  await onSite(page);
  const me = await learner(page, "day");
  await signInPage(page, me.token);
  await page.goto(`${BASE}/practice/${SITE}/lessons/${lesson.slug}`);
  await expect(page.locator("h1").first()).toBeVisible({ timeout: 20_000 });
  const control = page.getByRole("radio", { name: /hinglish/i }).or(page.getByRole("button", { name: /hinglish/i })).first();
  test.skip((await control.count()) === 0, "waiting: the reading-language switch is lane 2D's");
  const english = await page.locator("[data-content]").first().innerText();
  await control.click();
  await expect.poll(async () => page.locator("[data-content]").first().innerText()).not.toBe(english);
  await page.reload();
  await expect(page.locator("h1").first()).toBeVisible({ timeout: 20_000 });
  await expect.poll(async () => page.locator("[data-content]").first().innerText()).not.toBe(english);
});

test('every AI endpoint answers 403 "coming_soon", the first hint stays free, and no credit moves', async ({ page }) => {
  await onSite(page);
  const me = await learner(page, "day");
  const credits = async () => (await as(page, me.token, "GET", "/credits")).text;
  const before = await credits();
  type NextHint = { level: number; credits: number; soon?: boolean } | null;
  const nextHint = async (): Promise<NextHint> => {
    const got = await as(page, me.token, "GET", `/problems/${problem.slug}/tutor`);
    expect(got.status, `the tutor's history of ${problem.slug}: ${got.text.slice(0, 200)}`).toBe(200);
    return (JSON.parse(got.text) as { nextHint: NextHint }).nextHint;
  };

  // The author's first hint: free, no AI, and given once a learner. A learner given by STAGING_LEARNER_EMAIL (every
  // scheduled run) may have opened it on an earlier run that picked the same problem (the same seed, or the same pick
  // on another day), and then the next rung is the AI's: read the ladder first, as T4 does, and ask for hint 1 only
  // while it is the next.
  const ladder = await nextHint();
  if (ladder !== null && ladder.level === 1 && ladder.soon !== true && ladder.credits === 0) {
    const first = await post(page, `/problems/${problem.slug}/tutor/hint`, me.token, { replyIn: "en" });
    metric("hint1", first.status);
    expect(first.status, `the first hint of ${problem.slug}: ${first.text.slice(0, 200)}`).toBe(200);
  } else {
    metric("hint1", ladder === null ? "every hint given already: not asked" : ladder.level > 1 ? `open already (next: hint ${ladder.level}): not asked` : "needs the AI (no author's hint): asked below");
  }

  const asks: [string, unknown][] = [
    [`/problems/${problem.slug}/tutor/review`, { replyIn: "en" }],
    [`/problems/${problem.slug}/tutor/followups`, { replyIn: "en" }],
    ["/tutor/doubt", { problem: problem.slug, question: "Why is my answer wrong?", replyIn: "en" }],
    ["/tutor/notes", { problem: problem.slug, replyIn: "en" }],
  ];
  // The next hint needs the AI now (hint 1 given, here or on an earlier run): refused too. None left: not asked.
  const next = await nextHint();
  if (next?.soon === true) asks.unshift([`/problems/${problem.slug}/tutor/hint`, { replyIn: "en" }]);
  metric("nextHint", next === null ? "none left: not asked" : `hint ${next.level}, ${next.soon === true ? "AI: asked" : "not the AI's: not asked"}`);
  const soon: string[] = [];
  for (const [path, body] of asks) {
    const got = await post(page, path, me.token, body);
    const error = got.status === 403 ? (JSON.parse(got.text) as { error?: string }).error : undefined;
    if (got.status !== 403 || error !== "coming_soon") soon.push(`${got.status} ${path}: ${got.text.slice(0, 120)}`);
  }
  if (soon.length > 0) finding(`AI endpoints not "coming soon":\n${soon.join("\n")}`);
  expect.soft(soon, 'every AI action answers 403 "coming_soon" (lane 1B)').toEqual([]);
  expect(await credits(), "no credit moved").toBe(before);
});

test("sign out, and in again", async ({ page }) => {
  await onSite(page);
  const me = await learner(page, "day");
  expect((await post(page, "/signout", me.token, {})).status).toBe(200);
  expect((await as(page, me.token, "GET", "/me")).status, "the old session is gone").toBe(401);
  const back = await post(page, "/signin", null, { email: me.email, password: me.password });
  expect(back.status).toBe(200);
  const token = (JSON.parse(back.text) as { token: string }).token;
  renewed("day", token);
  expect((await as(page, token, "GET", "/me")).status).toBe(200);
});
