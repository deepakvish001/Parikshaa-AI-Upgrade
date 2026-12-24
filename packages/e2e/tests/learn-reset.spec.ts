import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";
import { LearnerReset } from "@parikshaa/api";
import { OutboxLog } from "@parikshaa/api/testing";
import { connect, PracticeStore, type OutboxItem } from "@parikshaa/store";
import { ownerUrl } from "../src/database.js";
import { seedLearnLaunch } from "./learn-day.js";

/**
 * A learner's forgotten password, end to end (audit row 146(1)): asked for from Learn's sign-in, the queued mail sent
 * as the server's worker sends it (no worker runs in this suite, server.ts), its link opened, the new password set and
 * the older device signed out; the same from a site that shows the older pages; at 390 and 320 px, by keyboard, dark
 * and on paper, axe finding nothing.
 */

const unique = () => Math.random().toString(36).slice(2, 8);
const OLD = "practice every single day";

async function seriousOrCritical(page: Page): Promise<string[]> {
  await page.addStyleTag({ content: "*, *::before, *::after { animation: none !important; transition: none !important; }" });
  const result = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22a", "wcag22aa"]).analyze();
  return result.violations.filter((v) => v.impact === "serious" || v.impact === "critical").map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(" ")).join(", ")}`);
}
const fits = (page: Page) => page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth);

/** What the worker does with this learner's newest password mail: the mail, as they would read it. */
async function mailTo(email: string, purpose: string, origin: string): Promise<string> {
  const sql = connect(ownerUrl, { max: 2 });
  try {
    const rows = await sql.query<{ id: string; org_id: string; kind: OutboxItem["kind"]; subject: Record<string, unknown>; attempts: number }>(
      `SELECT o.id, o.org_id, o.kind, o.subject, o.attempts FROM outbox o
        WHERE o.kind = 'learner_email' AND o.purpose = $2 AND o.org_id = (SELECT org_id FROM learners WHERE email = $1)
        ORDER BY o.created_at DESC LIMIT 1`,
      [email, purpose],
    );
    const row = rows[0]!;
    const store = new PracticeStore(sql);
    const mailer = new OutboxLog();
    const reset = new LearnerReset({
      sql,
      practice: { siteFor: (orgId) => store.siteOf(orgId), sessionFor: () => Promise.reject(new Error("not here")) },
      settings: async () => ({ supportEmail: null }),
      publicUrl: origin,
      mailer,
    });
    expect(await reset.mail({ id: row.id, orgId: row.org_id, kind: row.kind, subject: row.subject, purpose, attempts: Number(row.attempts) })).toBe("sent");
    const [message] = mailer.sent as unknown as readonly { readonly to: string; readonly text: string }[];
    expect(message!.to).toBe(email);
    return message!.text;
  } finally {
    await sql.end();
  }
}
const linkIn = (text: string) => /https?:\/\/\S+#token=\S+/.exec(text)![0];

async function newSite(request: Parameters<typeof seedLearnLaunch>[0]): Promise<{ readonly site: string; readonly email: string; readonly session: string }> {
  const site = `reset-${unique()}`;
  await seedLearnLaunch(request, { org: `e2e-reset-${unique()}`, site, learner: { name: "Ravi Kumar", email: `ravi.${unique()}@learners.e2e.test` } });
  const email = `asha.${unique()}@learners.e2e.test`;
  const made = await request.post(`/api/practice/${site}/signup`, { data: { name: "Asha Verma", email, password: OLD } });
  expect(made.status(), await made.text()).toBe(201);
  return { site, email, session: ((await made.json()) as { token: string }).token };
}

test("a learner who forgot the password gets a link by mail, sets a new one, and is signed in here alone", async ({ page, request, baseURL }) => {
  const { site, email, session } = await newSite(request);
  const me = (token: string) => request.get(`/api/practice/${site}/me`, { headers: { authorization: `Bearer ${token}` } });
  expect((await me(session)).status()).toBe(200);

  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(`/practice/${site}/signin?learn_v2=1`);
  await page.getByRole("link", { name: "Forgot password?" }).click();
  await expect(page.getByRole("heading", { level: 1, name: "Forgot your password?" })).toBeVisible();
  expect(await seriousOrCritical(page)).toEqual([]);
  expect(await fits(page)).toBe(true);
  // By the keyboard alone.
  await page.getByLabel("Email").focus();
  await page.keyboard.type(email);
  await page.keyboard.press("Enter");
  await expect(page.getByRole("heading", { level: 1, name: "Check your email." })).toBeFocused();
  await expect(page.getByText(`If an account here uses ${email}`)).toBeVisible();
  await page.setViewportSize({ width: 320, height: 640 });
  expect(await fits(page)).toBe(true);
  expect(await seriousOrCritical(page)).toEqual([]);

  const link = linkIn(await mailTo(email, "password_reset", baseURL!));
  const token = new URL(link).hash.slice("#token=".length);
  expect(new URL(link).pathname).toBe(`/practice/${site}/reset-password`);
  // Nothing the page asks for carries the token in its address or its Referer.
  const leaks: string[] = [];
  page.on("request", (r) => {
    if (r.url().includes(token) || (r.headers()["referer"] ?? "").includes(token)) leaks.push(r.url());
  });
  await page.goto(link);
  await expect(page.getByLabel("New password", { exact: true })).toBeVisible();
  expect(page.url()).toBe(`${baseURL}/practice/${site}/reset-password`);
  expect(await fits(page)).toBe(true);
  expect(await seriousOrCritical(page)).toEqual([]);
  await page.getByRole("button", { name: "More options" }).click();
  await page.getByRole("menuitem", { name: "Paper (light)" }).click();
  await expect.poll(() => page.evaluate(() => document.documentElement.dataset["theme"])).toBe("light");
  expect(await seriousOrCritical(page)).toEqual([]);

  await page.getByLabel("New password", { exact: true }).fill("a brand new password");
  await page.keyboard.press("Enter");
  await expect(page.getByRole("heading", { level: 1, name: "Your password is changed." })).toBeFocused();
  expect(leaks).toEqual([]);
  expect(await seriousOrCritical(page)).toEqual([]);
  // The older device is out; this one is in, with the address confirmed.
  expect((await me(session)).status()).toBe(401);
  const here = await page.evaluate((key) => localStorage.getItem(key), `parikshaa.practice.${site}.session`);
  expect(await (await me(here!)).json()).toMatchObject({ email, emailVerified: true });
  await page.getByRole("link", { name: "Continue" }).click();
  await expect(page).toHaveURL(new RegExp(`/practice/${site}/aaj$`));
  const signIn = (password: string) => request.post(`/api/practice/${site}/signin`, { data: { email, password } });
  expect((await signIn(OLD)).status()).toBe(401);
  expect((await signIn("a brand new password")).status()).toBe(200);
  expect(await mailTo(email, "password_changed", baseURL!)).toContain("was changed");

  // The link again: used.
  await page.goto("about:blank");
  await page.goto(link);
  await page.getByLabel("New password", { exact: true }).fill("one more new password");
  await page.getByRole("button", { name: "Save the new password" }).click();
  await expect(page.getByRole("alert")).toHaveText("This link was used already, or has run out.");
  expect(await seriousOrCritical(page)).toEqual([]);
  await page.getByRole("link", { name: "Ask for a new link" }).click();
  await expect(page.getByRole("heading", { level: 1, name: "Forgot your password?" })).toBeVisible();
});

test("from the older pages too: Learn's two pages, then back in the older ones", async ({ page, request, baseURL }) => {
  const { site, email } = await newSite(request);
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto(`/practice/${site}/signin?learn_v2=0`);
  await page.getByRole("link", { name: "Forgot password?" }).click();
  await page.getByLabel("Email").fill(email);
  await page.getByRole("button", { name: "Send the link" }).click();
  await expect(page.getByRole("heading", { level: 1, name: "Check your email." })).toBeVisible();
  await page.goto(linkIn(await mailTo(email, "password_reset", baseURL!)));
  await page.getByLabel("New password", { exact: true }).fill("a brand new password");
  await page.getByRole("button", { name: "Save the new password" }).click();
  await expect(page.getByRole("heading", { level: 1, name: "Your password is changed." })).toBeVisible();
  await page.getByRole("link", { name: "Continue" }).click();
  await expect(page).toHaveURL(new RegExp(`/practice/${site}/home$`));
  await expect(page.locator(".me-name")).toHaveText("Asha Verma");
});
