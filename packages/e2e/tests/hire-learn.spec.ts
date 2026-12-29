import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";
import { connect } from "@parikshaa/store";
import { strToU8, zipSync } from "fflate";
import { ORG, ownerUrl } from "../src/database.js";
import { seedLearnLaunch } from "./learn-day.js";
import { ownerToken } from "./support.js";

/**
 * One sign-in for Learn and Jobs in a real browser (docs/HIRE-V2.md §10 M1; tracker row 192): from Learn into Jobs and
 * back, a record shared with one application and taken back, the company seeing it only in between. The threat cases are
 * the API's own test (hire-learn.test.ts).
 */
const SITE = "jobs-learn";
const KEY = `parikshaa.practice.${SITE}.session`;

const sql = async (text: string, params: unknown[] = []): Promise<readonly Record<string, string>[]> => {
  const db = connect(ownerUrl, { max: 1 });
  try {
    return await db.query<Record<string, string>>(text, params);
  } finally {
    await db.end();
  }
};
async function serious(page: Page): Promise<string[]> {
  const result = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22a", "wcag22aa"]).analyze();
  return result.violations.filter((v) => v.impact === "serious" || v.impact === "critical").map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(" ")).join(", ")}`);
}
const fits = (page: Page) => page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth);

test("from Learn into Jobs without a code, the record shared and taken back, and into Learn again", async ({ page, request, browserName }) => {
  test.skip(browserName !== "chromium", "One Learn site of this name: made once");
  const email = `asha.${Date.now()}@learners.e2e.test`;
  const { session } = await seedLearnLaunch(request, { org: "e2e-jobs-learn", site: SITE, learner: { name: "Asha Verma", email } });
  await sql("UPDATE learners SET email_verified_at = now() WHERE email = $1", [email]);
  await sql(
    `INSERT INTO practice_submissions (org_id, id, learner_id, problem_id, language, answer, status, created_at)
     SELECT p.org_id, 'jobs-learn-1', l.id, p.id, 'cpp', '', 'passed', now() FROM practice_problems p JOIN learners l ON l.org_id = p.org_id
      WHERE l.email = $1 AND p.question->>'kind' = 'code' AND p.difficulty = 'easy' LIMIT 1`,
    [email],
  );
  await sql("UPDATE organisations SET verified_at = now(), verified_by = 'e2e' WHERE id = $1", [ORG]);

  const staff = { authorization: `Bearer ${await ownerToken(request)}` };
  const post = async (url: string, headers: Record<string, string>, data: unknown = {}) => {
    const res = await request.post(url, { headers, data });
    expect(res.ok(), `${url}: ${await res.text()}`).toBe(true);
    return (await res.json()) as Record<string, string>;
  };
  const made = await post("/api/hire/jobs", staff, { title: "Backend engineer", location: "Pune", description: "Run our API.", rounds: [{ kind: "offer", title: "Offer", config: {} }] });
  const job = await post(`/api/hire/jobs/${made["id"]}/publish`, staff);

  // Signed in to Learn with a password alone: a code is asked for, and the reason said.
  await page.goto("/my");
  await page.evaluate(([key, token]) => localStorage.setItem(key!, token!), [KEY, session]);
  await page.reload();
  const go = page.getByRole("button", { name: "Go on with my Learn account" });
  await go.click();
  await expect(page.getByRole("alert")).toContainText("Enter the code we send to your email");
  // The address shown to be theirs, as Google's word or a mailed link shows it: in, with no code.
  await sql("UPDATE learner_sessions SET address_proved = true WHERE learner_id = (SELECT id FROM learners WHERE email = $1)", [email]);
  await page.reload();
  await expect(go).toBeVisible();
  expect(await serious(page)).toEqual([]);
  await go.click();
  await expect(page.getByRole("heading", { level: 1, name: "My applications" })).toBeVisible();

  const mine = { authorization: `Bearer ${await page.evaluate(() => sessionStorage.getItem("parikshaa.candidate"))}` };
  expect((await request.put("/api/candidate/profile", { headers: mine, data: { name: "Asha Verma", phone: null, details: {} } })).ok()).toBe(true);
  const docx = zipSync({
    "[Content_Types].xml": strToU8('<Types><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/></Types>'),
    "word/document.xml": strToU8("<w:document><w:body><w:p><w:r><w:t>Go and SQL</w:t></w:r></w:p></w:body></w:document>"),
  });
  expect((await request.put("/api/candidate/resume", { headers: mine, data: { name: "cv.docx", file: Buffer.from(docx).toString("base64") } })).ok()).toBe(true);
  const company = await request.get("/api/candidate/learn", { headers: mine });
  expect(await company.json()).toMatchObject({ state: "same", sharedWith: [], record: { solved: { total: 1, easy: 1 } } });

  // Applying, by its own page: the record is not shared until ticked, and here it is left alone.
  const publicId = (await sql("SELECT public_id FROM organisations WHERE id = $1", [ORG]))[0]!["public_id"];
  await page.goto(`/jobs/${publicId}.${job["publicCode"]}/apply`);
  await page.getByRole("button", { name: "Next" }).click();
  const tick = page.getByRole("checkbox", { name: "Share my Learn record" });
  await expect(tick).not.toBeChecked();
  await tick.check();
  await expect(page.getByText("1: 1 easy, 0 medium, 0 hard")).toBeVisible();
  expect(await serious(page)).toEqual([]);
  await tick.uncheck();
  await page.getByRole("checkbox", { name: /I am 18 or older/ }).check();
  await page.getByRole("button", { name: "Send application" }).click();
  await expect(page).toHaveURL(/\/my\/[^/]+$/);
  const id = new URL(page.url()).pathname.split("/")[2]!;
  const seen = async () => (await (await request.get(`/api/hire/applications/${id}/learn-record`, { headers: staff })).json()) as { shared: boolean };
  expect(await seen()).toEqual({ shared: false });

  await page.getByRole("button", { name: "Share it" }).click();
  await expect(page.getByRole("dialog")).toContainText("1: 1 easy, 0 medium, 0 hard");
  expect(await serious(page)).toEqual([]);
  await page.getByRole("dialog").getByRole("button", { name: /^Share with/ }).click();
  await expect(page.getByText("Learn record: shared")).toBeVisible();
  expect(await seen()).toMatchObject({ shared: true, record: { solved: { total: 1 } } });
  await page.setViewportSize({ width: 360, height: 740 });
  expect(await fits(page)).toBe(true);

  await page.goto("/my/profile");
  const box = page.getByRole("region", { name: "Learn record" });
  await expect(box).toContainText("Shared with 1 application");
  await page.emulateMedia({ colorScheme: "dark" });
  expect(await serious(page)).toEqual([]);
  expect(await fits(page)).toBe(true);
  await box.getByRole("button", { name: "Stop sharing with everyone" }).click();
  await expect(box).toContainText("No company sees it");
  expect(await seen()).toEqual({ shared: false });

  await box.getByRole("button", { name: "Open Learn" }).click();
  await expect(page).toHaveURL(new RegExp(`/practice/${SITE}`));
  await expect.poll(() => page.evaluate((key) => localStorage.getItem(key), KEY)).not.toBe(session);
  const me = await request.get(`/api/practice/${SITE}/me`, { headers: { authorization: `Bearer ${await page.evaluate((key) => localStorage.getItem(key), KEY)}` } });
  expect(await me.json()).toMatchObject({ email });
});
