import { expect, test, type Page } from "@playwright/test";
import { StaffSecrets } from "@parikshaa/api/secrets";
import { confirmLearner, dayAfterRejection, JOBS_PROBLEM, LEARN_AND_JOBS, proveAddress, SECRET } from "../src/database.js";
import { mail, mailsTo, nextCode, operatorSignIn, person, resume, unique } from "./hire-support.js";

/**
 * One whole hiring in real browsers (docs/HIRE-V2.md §10; H10): a company, Parikshaa's operator and a candidate, each in
 * a browser of their own, from signing up to hired. The AI is the e2e server's scripted one.
 */

const PASSWORD = "our first hire, carefully";
interface Company {
  readonly page: Page;
  readonly name: string;
  readonly token: string;
  readonly publicId: string;
}

/** A company signs itself up and confirms its address, and is in its console. */
async function signUp(page: Page): Promise<Company> {
  const id = unique();
  const [name, email] = [`Tarang ${id}`, `owner@tarang-${id}.e2e.test`];
  await page.goto("/console/");
  await page.getByRole("button", { name: "Make your institution's account" }).click();
  await page.getByRole("radio", { name: /company/i }).check();
  await page.getByLabel("Company", { exact: true }).fill(name);
  await page.getByLabel("Your name").fill("Nisha Rao");
  await page.getByLabel("Work email").fill(email);
  await page.getByLabel("Password", { exact: true }).fill(PASSWORD);
  await page.getByRole("button", { name: "Make the account" }).click();
  await expect(page.locator(".org-name")).toHaveText(name);
  const token = (await page.evaluate(() => sessionStorage.getItem("parikshaa.console.session")))!;
  const me = (await (await page.request.get("/api/auth/me", { headers: { authorization: `Bearer ${token}` } })).json()) as { id: string; organisation: { publicId: string } };
  await page.goto(`/console/?verify=${encodeURIComponent(new StaffSecrets(SECRET).emailToken(me.id, email))}`);
  await expect(page.getByText("Your email address is confirmed.")).toBeVisible();
  return { page, name, token, publicId: me.organisation.publicId };
}

/** The test the job sends: two questions, no camera, made as the company's own tooling would. */
async function makeTest(company: Company): Promise<string> {
  const title = `SQL basics ${unique()}`;
  const made = await company.page.request.post("/api/exams", {
    headers: { authorization: `Bearer ${company.token}` },
    data: {
      id: `sql-${unique()}`,
      title,
      questions: [
        { id: "q1", kind: "mcq", stem: "Which clause filters groups?", maxScore: 1, rubric: [], options: ["WHERE", "HAVING"], correctIndex: 1 },
        { id: "q2", kind: "mcq", stem: "Which join keeps every row of the left table?", maxScore: 1, rubric: [], options: ["LEFT JOIN", "INNER JOIN"], correctIndex: 0 },
      ],
      policy: { durationMs: 1_800_000, allowRevision: true, vivaTriggerRatio: 0.99 },
    },
  });
  expect(made.status(), await made.text()).toBe(201);
  return title;
}

const hiring = (page: Page) => page.getByRole("navigation", { name: "Account" }).getByRole("button", { name: "Hiring" });
const next = (page: Page) => page.getByRole("button", { name: "Next", exact: true }).click();

/** Post a job through the editor; `drop`: rounds of the usual six it does without. Gives the link to share. */
async function postJob(company: Company, title: string, test: string | null, drop: readonly string[] = []): Promise<string> {
  const { page } = company;
  await hiring(page).click();
  await page.getByRole("button", { name: "Post a job" }).or(page.getByRole("link", { name: "Post a job" })).first().click();
  await page.getByLabel("Paste the job description").fill("You will own the weekly numbers for 40,000 shops.\n\n## What you will do\n- Write the SQL\n- Say what changed, and why");
  await page.getByLabel("Job title").fill(title);
  await page.getByLabel("City").fill("Pune");
  await page.getByLabel("Must know").fill("SQL");
  await page.getByLabel("Must know").press("Enter");
  await next(page);
  for (const round of drop) await page.getByRole("button", { name: `Remove ${round}` }).click();
  if (test !== null) {
    await page.getByRole("button", { name: "Settings of Online test" }).click();
    await page.getByLabel("Test", { exact: true }).selectOption({ label: test });
  }
  await next(page);
  await page.getByRole("button", { name: "Add a question" }).click();
  await page.getByRole("textbox", { name: "Question 1" }).fill("Can you work from Pune three days a week?");
  await page.getByLabel("An answer that ends the application").selectOption({ label: "No" });
  await next(page);
  await page.getByRole("button", { name: "Publish", exact: true }).click();
  await expect(page.getByRole("heading", { level: 1, name: title })).toBeVisible();
  const jobId = new URL(page.url()).searchParams.get("hire")!;
  const job = (await (await page.request.get(`/api/hire/jobs/${jobId}`, { headers: { authorization: `Bearer ${company.token}` } })).json()) as { publicCode: string };
  return `/jobs/${company.publicId}.${job.publicCode}`;
}

/** A candidate opens the job's link, signs in with the mailed code and applies. */
async function apply(page: Page, link: string, name: string, email: string, inPune = true): Promise<void> {
  await page.goto(`${link}?src=linkedin`);
  await page.getByRole("link", { name: "Apply", exact: true }).click();
  const code = await nextCode(email, async () => {
    await page.getByRole("textbox", { name: "Email" }).fill(email);
    await page.getByRole("button", { name: "Email me a code" }).click();
  });
  await page.getByLabel("Six-digit code").fill(code);
  await page.getByRole("button", { name: "Sign in", exact: true }).click();
  await page.getByRole("textbox", { name: "Name" }).fill(name);
  await page.getByTestId("resume-file").setInputFiles(resume([name, email, `Built the weekly sales report in SQL. ${unique()}`]));
  await expect(page.getByText(/^Added/)).toBeVisible();
  await next(page);
  await page.getByRole("group", { name: /Can you work from Pune/ }).getByRole("radio", { name: inPune ? "Yes" : "No" }).check();
  await next(page);
  await page.getByRole("checkbox", { name: /I am 18 or older/ }).check();
  await page.getByRole("button", { name: "Send application" }).click();
}

/** The company opens one applicant from the job's list. */
async function openApplicant(page: Page, name: string): Promise<void> {
  await page.getByRole("region", { name: "Applicants" }).getByRole("button", { name, exact: true }).or(page.getByRole("region", { name: "Applicants" }).getByRole("link", { name, exact: true })).first().click();
  await expect(page.getByRole("heading", { level: 1, name })).toBeVisible();
}
/** India's clock, `minutes` from now, as a date and time field takes it. */
const inIndia = (minutes: number): string => new Date(Date.now() + minutes * 60_000 + 5.5 * 3_600_000).toISOString().slice(0, 16);

test("a company hires someone, from signing up to hired", async ({ browser, baseURL }) => {
  test.setTimeout(240_000);
  const [desk, office, home] = await Promise.all([person(browser, baseURL), person(browser, baseURL), person(browser, baseURL)]);
  const email = `asha-${unique()}@example.com`;

  const company = await signUp(desk);
  const exam = await makeTest(company);

  // Parikshaa's operator looks the company up and says it is real.
  await operatorSignIn(office);
  await office.getByRole("navigation", { name: "Account" }).getByRole("button", { name: "Companies" }).click();
  await office.getByRole("tab", { name: "Hiring companies" }).click();
  await office.getByLabel("Company, Company ID or city").fill(company.publicId);
  await office.getByRole("button", { name: company.name }).click();
  await office.getByRole("textbox", { name: "Website" }).fill("https://tarang.example");
  await office.getByLabel(/GSTIN or CIN/).fill("27AAECT1234F1Z5");
  await office.getByLabel("We spoke to the owner").check();
  await office.getByRole("button", { name: "Mark as checked" }).click();
  await expect(office.getByText("Checked", { exact: true }).first()).toBeVisible();

  const link = await postJob(company, "Data analyst", exam);
  // The company is checked, so its job is in the public list; one search finds it.
  await home.goto("/jobs");
  await home.getByRole("searchbox", { name: "Role, skill, company or city" }).fill(company.name);
  await expect(home.getByText("1 job shown")).toBeAttached();
  await home.getByRole("link", { name: "Data analyst", exact: true }).click();
  await expect(home).toHaveURL(new RegExp(`${link}$`));
  await apply(home, link, "Asha Rao", email);
  await expect(home.getByRole("heading", { level: 1, name: "Resume with the team" })).toBeVisible();
  await mail(email, /^Applied: Data analyst/);

  // A question from the application's page; the team answers where it reads it.
  await home.getByRole("textbox", { name: `Write to ${company.name}` }).fill("Is the test in English?");
  await home.getByRole("button", { name: "Send", exact: true }).click();
  await expect(home.getByText("You, today")).toBeVisible();

  // The team reads the resume, moves them on and sends the test.
  await desk.reload();
  await openApplicant(desk, "Asha Rao");
  await desk.getByRole("group", { name: "About Asha Rao" }).getByRole("button", { name: "Messages" }).click();
  await expect(desk.getByText("Is the test in English?")).toBeVisible();
  await desk.getByRole("textbox", { name: "Write to Asha" }).fill("Yes, all of it.");
  await desk.getByRole("button", { name: "Send", exact: true }).click();
  await mail(email, /^A message from/);
  await home.reload();
  await expect(home.getByText("Yes, all of it.")).toBeVisible();
  await desk.getByRole("button", { name: "Move to online test" }).click();
  await desk.getByRole("button", { name: "Send the test" }).click();
  await desk.getByRole("dialog").getByRole("button", { name: "Send the test" }).click();
  await mail(email, /^Your test is ready/);

  await home.reload();
  await expect(home.getByRole("heading", { level: 1, name: "Your turn: online test" })).toBeVisible();
  await home.getByRole("link", { name: "Take the test" }).click();
  await home.getByRole("checkbox", { name: "I have read the rules." }).check();
  await home.getByRole("button", { name: "Start the test" }).click();
  await home.getByRole("radio", { name: "HAVING" }).check();
  await home.getByRole("button", { name: "Save & next" }).click();
  await home.getByRole("radio", { name: "LEFT JOIN" }).check();
  await home.getByRole("button", { name: "Save answer" }).click();
  await home.getByLabel("Your reply to the follow-up").fill("HAVING looks at each group after it is made; WHERE has only rows to look at.");
  await home.getByRole("button", { name: "Send reply" }).click();
  await home.getByRole("button", { name: /^(Submit|Finish)/ }).first().click();
  await home.getByRole("dialog").getByRole("button", { name: "Yes, submit" }).click();
  await expect(home.getByRole("dialog")).toBeHidden();
  await home.getByRole("link", { name: "Track your application" }).click();
  await expect(home).toHaveURL(/\/my\/[^/]+$/);
  const application = home.url().split("/my/")[1]!;
  const back = async (heading: string | RegExp) => {
    await expect(async () => {
      await home.goto(`/my/${application}`);
      await expect(home.getByRole("heading", { level: 1, name: heading })).toBeVisible({ timeout: 2_000 });
    }).toPass({ timeout: 30_000 });
  };
  await back("Online test: with the team");

  // Moved to the AI interview, which the AI holds and a person reads.
  const at = async (button: string) => {
    await expect(async () => {
      await desk.reload();
      await expect(desk.getByRole("button", { name: button })).toBeVisible({ timeout: 3_000 });
    }).toPass({ timeout: 30_000 });
    await desk.getByRole("button", { name: button }).click();
  };
  const tab = (name: string) => desk.getByRole("group", { name: "About Asha Rao" }).getByRole("button", { name, exact: true }).click();
  // The team reads her test as she wrote it. It is marked some minutes after it is handed in, and the page says so.
  await desk.reload();
  await tab("Test");
  await expect(desk.getByText("Handed in, and being marked.")).toBeVisible();
  await desk.getByText(/Which clause filters groups/).first().click();
  await expect(desk.getByRole("region", { name: "Answers" }).getByText("HAVING", { exact: true }).first()).toBeVisible();
  await at("Move to AI interview");
  await desk.getByRole("button", { name: "Send the AI interview" }).click();
  await desk.getByRole("dialog").getByRole("button", { name: "Send the interview" }).click();
  await mail(email, /^Your AI interview is ready/);
  await back("Your turn: AI interview");
  await home.getByRole("link", { name: "Start the interview" }).click();
  await home.getByRole("button", { name: "Start the interview" }).click();
  const answer = home.getByRole("textbox", { name: "Your answer" });
  const over = home.getByRole("link", { name: "Track your application" });
  for (let n = 0; n < 20; n++) {
    await expect(answer.or(over).first()).toBeVisible();
    if (await over.isVisible()) break;
    await answer.fill(`Answer ${n + 1}: I would first count the rows, then check the join, because a wrong join doubles them.`);
    await home.getByRole("button", { name: "Send", exact: true }).click();
    await expect(home.getByText("Reading your answer…")).toBeHidden({ timeout: 20_000 });
  }
  await back("AI interview: with the team");
  await desk.reload();
  await tab("AI interview");
  await expect(desk.getByRole("region", { name: "The conversation" }).getByText(/^Answer 1: I would first count the rows/)).toBeVisible();

  // An interview with people, now; then the final check.
  for (const [round, title] of [
    ["live interview", "Live interview"],
    ["final check", "Final check"],
  ] as const) {
    await at(`Move to ${round}`);
    await desk.getByRole("group", { name: "About Asha Rao" }).getByRole("button", { name: "Live" }).click();
    await desk.getByRole("button", { name: /^Book/ }).click();
    await desk.getByLabel("Date and time").fill(inIndia(3));
    await desk.getByRole("dialog").getByRole("button", { name: "Book it" }).click();
    await back(`Your turn: ${round}`);
    await home.getByRole("link", { name: /^Join/ }).click();
    await expect(home.getByRole("region", { name: "Shared code" })).toBeVisible();
    const card = desk.getByRole("region", { name: "Your scorecard" });
    if (round === "final check") await card.getByRole("group", { name: "Is this who sat the test?" }).getByRole("button", { name: "Same person" }).click();
    for (const five of await card.getByRole("button", { name: /: 5 of 5$/ }).all()) await five.click();
    await card.getByRole("group", { name: "Would you take them on?" }).getByRole("button", { name: "Yes", exact: true }).click();
    await card.getByLabel("What you saw").fill("Clear about joins, and says what they do not know.");
    await card.getByRole("button", { name: "Save", exact: true }).click();
    await expect(desk.getByText("Saved. The interview is closed.")).toBeVisible();
    // Still in the room, they are told it is over.
    await expect(home.getByRole("heading", { name: "This interview is over" })).toBeVisible({ timeout: 25_000 });
    await back(`${title}: with the team`);
  }

  // The offer: made, read signed in, accepted with the mail's code.
  await at("Move to offer");
  await desk.getByRole("link", { name: "Make an offer" }).or(desk.getByRole("button", { name: "Make an offer" })).first().click();
  await desk.getByLabel(/^Pay a year/).fill("9");
  await desk.getByLabel("Joining date").fill(inIndia(30 * 1440).slice(0, 10));
  await desk.getByRole("button", { name: "Send offer" }).click();
  await desk.getByRole("dialog").getByRole("button", { name: "Send offer" }).click();
  const told = await mail(email, /^You have an offer/);
  expect(told.text).not.toMatch(/lakh|9,00,000/);
  await back("You have an offer");
  await home.getByRole("link", { name: "Read the offer" }).click();
  await expect(home.getByText("₹9,00,000")).toBeVisible();
  const code = await nextCode(email, () => home.getByRole("button", { name: "Accept offer" }).click());
  await home.getByRole("dialog").getByLabel("Code from the email").fill(code);
  await home.getByRole("dialog").getByRole("button", { name: "Accept offer" }).click();
  await expect(home.getByText(/^Accepted/)).toBeVisible();
  await mail(email, /^You accepted/);

  await expect(async () => {
    await desk.reload();
    await desk.getByRole("button", { name: "Mark as hired" }).click({ timeout: 3_000 });
  }).toPass({ timeout: 30_000 });
  await desk.getByRole("dialog").getByRole("button", { name: "Mark as hired" }).click();
  await expect(desk.getByText("Hired").first()).toBeVisible();
  await back("Offer accepted");
});

/** Rounds a short road does without: it goes from the resume straight to the offer. */
const SHORT = ["Online test", "AI interview", "Live interview", "Final check"];

test("one who is not moving on hears it a day later, kindly, and never why", async ({ browser, baseURL }) => {
  test.setTimeout(120_000);
  const [desk, home] = await Promise.all([person(browser, baseURL), person(browser, baseURL)]);
  const email = `ravi-${unique()}@example.com`;
  const company = await signUp(desk);
  await apply(home, await postJob(company, "Support engineer", null, SHORT), "Ravi Menon", email);
  await expect(home.getByRole("heading", { level: 1, name: "Resume with the team" })).toBeVisible();
  const page = home.url();

  await desk.reload();
  await openApplicant(desk, "Ravi Menon");
  await desk.getByRole("button", { name: "Not moving on" }).click();
  await desk.getByRole("dialog").getByLabel("Reason, for your team only").selectOption({ label: "Experience" });
  await desk.getByRole("dialog").getByRole("button", { name: "Stop here" }).click();
  await expect(desk.getByRole("button", { name: /restore|undo|bring/i })).toBeVisible();

  // For a day the company may still change its mind: nothing is said yet.
  await home.goto(page);
  await expect(home.getByRole("heading", { level: 1, name: "Resume with the team" })).toBeVisible();
  expect(mailsTo(email).some((m) => /^Your application to/.test(m.subject))).toBe(false);

  await dayAfterRejection(page.split("/my/")[1]!);
  await home.goto(page);
  await expect(home.getByRole("heading", { level: 1, name: "Not moving forward" })).toBeVisible();
  await expect(home.getByRole("button", { name: "Withdraw application" })).toHaveCount(0);
  const told = await mail(email, /^Your application to/);
  expect(told.text).toContain("Thank you for applying");
  for (const said of [told.text, await home.locator("main").innerText()]) expect(said).not.toMatch(/experience|score|reject/i);
});

test("one who withdraws is let go at once, on both sides", async ({ browser, baseURL }) => {
  test.setTimeout(120_000);
  const [desk, home] = await Promise.all([person(browser, baseURL), person(browser, baseURL)]);
  const email = `zoya-${unique()}@example.com`;
  const company = await signUp(desk);
  const link = await postJob(company, "Office manager", null, SHORT);
  await apply(home, link, "Zoya Khan", email);
  await expect(home.getByRole("heading", { level: 1, name: "Resume with the team" })).toBeVisible();

  // The "Sent" line stands over this button, so it is put away first (WebKit in CI, 1 Jan 2027).
  await home.getByRole("button", { name: "Dismiss" }).click();
  await expect(home.getByText("Sent. We have written to your email too.")).toHaveCount(0);
  await home.getByRole("button", { name: "Withdraw application" }).click();
  await home.getByRole("dialog").getByRole("button", { name: "Withdraw", exact: true }).click();
  await expect(home.getByRole("heading", { level: 1, name: "Withdrawn" })).toBeVisible();
  expect((await mail(email, /^Withdrawn: Office manager/)).text).toContain("erased within 30 days");

  await desk.reload();
  await desk.getByLabel("Show", { exact: true }).selectOption({ index: 0 });
  await openApplicant(desk, "Zoya Khan");
  await expect(desk.getByText(/withdr/i).first()).toBeVisible();
  for (const name of ["Not moving on", "Make an offer", "Move to offer"]) await expect(desk.getByRole("button", { name })).toHaveCount(0);

  // Taking it back is not for good: they may apply to the same job again.
  await home.goto(link);
  await expect(home.getByRole("link", { name: "Apply", exact: true })).toBeVisible();
});

test("one who comes from Learn applies with the same account, shares the record, and stops", async ({ browser, baseURL }) => {
  test.setTimeout(150_000);
  const [desk, home] = await Promise.all([person(browser, baseURL), person(browser, baseURL)]);
  const email = `tara-${unique()}@example.com`;
  const learn = `/practice/${LEARN_AND_JOBS}`;

  // A learner with a confirmed address and one question solved, signed in to Learn with a password.
  const signedUp = await home.request.post(`/api${learn}/signup`, { data: { name: "Tara Bose", email, password: "practice every single day" } });
  expect(signedUp.status(), await signedUp.text()).toBeLessThan(300);
  const bearer = { authorization: `Bearer ${((await signedUp.json()) as { token: string }).token}` };
  const solved = await home.request.post(`/api${learn}/problems/${JOBS_PROBLEM}/submit`, { headers: bearer, data: { language: "python", answer: "print(int(input()))" } });
  expect(solved.status(), await solved.text()).toBeLessThan(300);
  expect(await solved.text()).toContain("passed");
  await confirmLearner(email);
  await home.goto(`${learn}/signin?learn_v2=1`);
  await home.getByLabel("Email").fill(email);
  await home.getByLabel("Password", { exact: true }).fill("practice every single day");
  await home.getByRole("button", { name: "Sign in", exact: true }).click();
  await expect.poll(() => home.evaluate((site) => localStorage.getItem(`parikshaa.practice.${site}.session`), LEARN_AND_JOBS)).not.toBeNull();

  const company = await signUp(desk);
  const link = await postJob(company, "Report writer", null, SHORT);
  await home.goto(link);
  await home.getByRole("link", { name: "Apply", exact: true }).click();
  // A password alone does not open Jobs, which holds a resume and offers: the mailed code, this once.
  await home.getByRole("button", { name: "Go on with my Learn account" }).click();
  await expect(home.getByText(/^Enter the code we send to your email/)).toBeVisible();
  const code = await nextCode(email, async () => {
    await home.getByRole("textbox", { name: "Email" }).fill(email);
    await home.getByRole("button", { name: "Email me a code" }).click();
  });
  await home.getByLabel("Six-digit code").fill(code);
  await home.getByRole("button", { name: "Sign in", exact: true }).click();
  await home.getByRole("textbox", { name: "Name" }).fill("Tara Bose");
  await home.getByTestId("resume-file").setInputFiles(resume(["Tara Bose", email, `Writes weekly reports. ${unique()}`]));
  await expect(home.getByText(/^Added/)).toBeVisible();
  await next(home);
  await home.getByRole("group", { name: /Can you work from Pune/ }).getByRole("radio", { name: "Yes" }).check();
  await next(home);
  const share = home.getByRole("checkbox", { name: `Share my Learn record with ${company.name}` });
  await expect(share).not.toBeChecked();
  await expect(home.getByText("1 problem solved: 1 easy, 0 medium, 0 hard")).toBeVisible();
  await share.check();
  await home.getByRole("checkbox", { name: /I am 18 or older/ }).check();
  await home.getByRole("button", { name: "Send application" }).click();
  await expect(home.getByText("Learn record: shared")).toBeVisible();

  // What the company is given is what she was shown, and nothing the moment she stops.
  const application = home.url().split("/my/")[1]!;
  const seen = async () => (await desk.request.get(`/api/hire/applications/${application}/learn-record`, { headers: { authorization: `Bearer ${company.token}` } })).json();
  expect(await seen()).toEqual({ shared: true, record: { solved: { total: 1, easy: 1, medium: 0, hard: 0 }, contests: null, proof: null, projects: [] } });
  // The line that says it is sent comes up over the page's foot, where this button is: put away first, as a person does,
  // else a click just under its edge can land on it while it still moves (WebKit in CI, 30 Dec 2026).
  await home.getByRole("button", { name: "Dismiss" }).click();
  await expect(home.getByText("Sent. We have written to your email too.")).toHaveCount(0);
  await home.getByRole("button", { name: "Stop sharing my Learn record" }).click();
  await expect(home.getByText("Learn record: not shared")).toBeVisible();
  expect(await seen()).toEqual({ shared: false });

  // Out of Jobs and in again from Learn: no code, once Learn knows the address is hers (as signing in with Google shows).
  await home.getByRole("button", { name: "Sign out" }).click();
  await proveAddress(email);
  await home.goto("/my");
  await home.getByRole("button", { name: "Go on with my Learn account" }).click();
  await expect(home.getByRole("heading", { level: 1, name: "My applications" })).toBeVisible();
  await home.getByRole("button", { name: "Open Learn" }).click();
  await expect(home).toHaveURL(new RegExp(`${learn}`));
  const me = await home.evaluate(async (site) => (await fetch(`/api/practice/${site}/me`, { headers: { authorization: `Bearer ${localStorage.getItem(`parikshaa.practice.${site}.session`)}` } })).json(), LEARN_AND_JOBS);
  expect(me).toMatchObject({ email });
});
