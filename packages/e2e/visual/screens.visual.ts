import { expect, test, type APIRequestContext, type Page } from "@playwright/test";
// The password hash alone: the whole API would load Fastify into the test runner.
import { hashPassword } from "@parikshaa/api/passwords";
import { seedOrganisation } from "../src/database.js";
import { MCQ, seedSitting, type Sitting } from "../tests/support.js";
import { setupOnce } from "./setup-once.js";
import { expectWhole, stillSignIn } from "./whole.js";

/**
 * The console, page by page, held to its committed images: at 1440 in light
 * and dark, and the pages an invigilator opens on a phone at 390 — the
 * redesign plan's bar for the console (Phase C). Everything is seeded in an
 * organisation of its own, so no other check can change what these pages
 * show; what changes from run to run (dates, "2 min ago", the greeting) is
 * set to a fixed wording before each capture. The candidate's pages are in
 * candidate.visual.ts.
 */

const NUMERIC = { id: "q2", kind: "numeric", stem: "A train covers 180 km in 2.5 hours. What is its average speed in km/h?", maxScore: 2, rubric: [], expected: 72, tolerance: 0 };
const DRIVE = "Campus Drive 2026 — Aptitude";
const MIDTERM = "Semester 5 — Data Structures Mid-term";
const PEOPLE = ["Aarav Sharma", "Diya Patel", "Ishaan Reddy", "Ananya Iyer"];

let owner: { email: string; password: string };
let drive: Sitting;

/** Sit one candidate's paper through the API; graded unless told otherwise. */
async function sit(request: APIRequestContext, sitting: Sitting, ref: string, answers: Record<string, string>, finish: boolean) {
  const code = decodeURIComponent(new URL(sitting.links[ref]!).searchParams.get("invite")!);
  const { token, attemptId } = await (await request.post("/api/invitations/redeem", { data: { code } })).json();
  const headers = { authorization: `Bearer ${token}` };
  for (const [questionId, answer] of Object.entries(answers)) {
    expect((await request.post("/api/attempts/me/answers", { headers, data: { questionId, answer } })).status()).toBe(202);
  }
  if (!finish) return;
  expect((await request.post("/api/attempts/me/submit", { headers })).status()).toBe(200);
  expect((await request.post(`/api/attempts/${attemptId}/grade`, { headers: { authorization: `Bearer ${sitting.token}` } })).status()).toBe(200);
}

test.beforeAll(async ({ request }, info) => {
  ({ owner, drive } = await setupOnce(info, async () => {
    const owner = await seedOrganisation(hashPassword, "e2e-visual", "Nalanda Institute of Technology");
    const drive = await seedSitting(request, { owner, title: DRIVE, questions: [MCQ, NUMERIC], refs: ["CS001", "CS002", "CS003", "CS004"], names: PEOPLE, cutoff: { percent: 50 } });
    await sit(request, drive, "CS001", { q1: "1", q2: "72" }, true);
    await sit(request, drive, "CS002", { q1: "1", q2: "70" }, true);
    await sit(request, drive, "CS003", { q1: "0", q2: "65" }, true);
    await sit(request, drive, "CS004", { q1: "1" }, false); // still answering
    await seedSitting(request, { owner, title: MIDTERM, questions: [MCQ], refs: ["DS101", "DS102"], names: ["Vikram Joshi", "Pooja Bansal"] });
    const headers = { authorization: `Bearer ${drive.token}` };
    for (const [stem, topic, difficulty] of [
      ["Which sorting algorithm is stable?", "Sorting", "easy"],
      ["What is the time complexity of binary search?", "Searching", "medium"],
    ] as const) {
      await request.post("/api/bank", {
        headers,
        data: { question: { kind: "mcq", stem, maxScore: 2, rubric: [], options: ["One", "Two"], correctIndex: 1 }, topic, difficulty, tags: [] },
      });
    }
    return { owner, drive };
  }));
});

async function signIn(page: Page) {
  await page.goto("/console/");
  await page.getByLabel("Email").fill(owner.email);
  await page.getByLabel("Password", { exact: true }).fill(owner.password);
  await page.getByRole("button", { name: "Sign in", exact: true }).click();
  await expect(page.getByRole("heading", { level: 1, name: "Home" })).toBeVisible();
}

/** On a phone the sidebar is a closed drawer: open it with Menu first (choosing a page closes it again). */
async function nav(page: Page, name: string) {
  const menu = page.getByRole("button", { name: "Menu", exact: true });
  if (await menu.isVisible()) await menu.click();
  await page.getByRole("navigation", { name: "Account" }).getByRole("button", { name, exact: true }).click();
  await expect(page.locator(".shell.drawer-open")).toHaveCount(0);
}

/**
 * Fonts in, nothing moving, and what depends on the clock worded the same
 * every run: the day an exam was made, when its window closes, how long ago
 * someone was seen, the greeting.
 */
async function settle(page: Page) {
  await page.evaluate(() => {
    const set = (selector: string, text: string) => document.querySelectorAll(selector).forEach((el) => (el.textContent = text));
    set(".exam-table td.muted", "1 Oct 2026");
    set(".page-meta > span:not(.home-greeting):not(.editor-facts)", "Open until 1 Oct, 1:00 pm IST · 60 min · 6 marks · qualifies at 50%");
    set(".home-greeting", "Good morning, Ravi.");
    set(".freshness", "Updated just now");
    document.querySelectorAll(".seen-at").forEach((el) => {
      const dot = el.querySelector(".seen-dot");
      el.textContent = "Here now";
      if (dot !== null) el.prepend(dot);
      el.className = "seen-at here";
    });
    document.querySelectorAll(".live-table td.num").forEach((el) => {
      if (/min|Time up/.test(el.textContent ?? "")) el.textContent = "58 min";
    });
  });
  await page.evaluate(() => document.fonts.ready);
  await page.mouse.move(0, 0);
  await page.waitForTimeout(150);
}

/** Pages whose clock-bound parts cannot be worded the same, covered instead. */
// The proxy card prints when attempts were opened: the wall clock, not the seeded one.
const masks = (page: Page) => [page.locator(".home-calendar"), page.locator(".activity"), page.locator(".proxy-time")];

/**
 * The Sittings calendar opens on this month, and a month takes five or six rows (November 2026 six, October five), so its
 * height, and all below it, changed with the date. It is masked; before the picture it is moved back to one month,
 * October 2026, the month its images were made in.
 */
async function oneMonth(page: Page) {
  const month = page.locator(".home-calendar .month-head strong");
  await expect(month).toBeVisible();
  for (let i = 0; i < 120 && (await month.textContent()) !== "October 2026"; i++) await page.locator(".home-calendar").getByRole("button", { name: "Previous month" }).click();
  await expect(month).toHaveText("October 2026");
  // As the page was before: nothing focused, at the top (a click scrolls a phone's page to the calendar).
  await page.evaluate(() => {
    (document.activeElement as HTMLElement | null)?.blur();
    window.scrollTo(0, 0);
  });
}

/**
 * Recent activity is listed by day, India's: at midnight there (18:30 UTC) what the run itself did is today's and
 * yesterday's, and the second day's heading made the card, masked as it is, a line taller (1 January 2027). One day here.
 */
const ONE_DAY = ".activity-day + .activity-day { margin-top: var(--space-3) } .activity-day + .activity-day .agenda-date { display: none }";

const PAGES: readonly (readonly [string, (page: Page) => Promise<void>])[] = [
  [
    "home",
    async (page) => {
      await oneMonth(page);
      await page.addStyleTag({ content: ONE_DAY });
    },
  ],
  [
    "exams",
    async (page) => {
      await nav(page, "Exams");
      await expect(page.getByRole("button", { name: DRIVE, exact: true })).toBeVisible();
    },
  ],
  [
    "exam-overview",
    async (page) => {
      await nav(page, "Exams");
      await page.getByRole("button", { name: DRIVE, exact: true }).click();
      await expect(page.getByRole("complementary", { name: "Candidates at a glance" }).getByText("Qualified", { exact: true })).toBeVisible();
      await expect(page.getByRole("region", { name: "Attempts" })).toBeVisible();
      // Loaded on its own, after the page: wait for it, so the picture never races it.
      await expect(page.getByRole("region", { name: "Paper review" })).toBeVisible();
    },
  ],
  [
    "results",
    async (page) => {
      await nav(page, "Exams");
      await page.getByRole("button", { name: DRIVE, exact: true }).click();
      await page.getByRole("navigation", { name: "Exam" }).getByRole("button", { name: "Results" }).click();
      await expect(page.getByRole("region", { name: "How the marks fell" })).toBeVisible();
      await expect(page.getByRole("region", { name: "Shortlists for hiring managers" })).toBeVisible();
      await expect(page.getByRole("region", { name: "Signs of a proxy" })).not.toHaveAttribute("aria-busy", "true");
      await page.waitForLoadState("networkidle");
      // The masked times change width with the clock (3:39 pm, 10:39 am): one width, so the mask is the same size each run.
      await page.addStyleTag({ content: ".proxy-time { display: inline-block; width: 16em; }" });
    },
  ],
  [
    "live",
    async (page) => {
      await nav(page, "Exams");
      await page.getByRole("button", { name: DRIVE, exact: true }).click();
      await page.getByRole("navigation", { name: "Exam" }).getByRole("button", { name: "Live sitting" }).click();
      await expect(page.getByRole("region", { name: "Candidates now" }).getByText("CS004")).toBeVisible();
      // Loaded on its own, after the page: wait for it, so the picture never races it.
      await expect(page.getByRole("region", { name: "Lab mode" })).toBeVisible();
    },
  ],
  [
    "editor",
    async (page) => {
      await page.getByRole("button", { name: "New exam" }).click();
      await expect(page.getByRole("heading", { name: "New exam" })).toBeVisible();
    },
  ],
  // TP1 L6: the content manager (P17), on a site with no content yet, and a new item's editor (P29a-lite).
  [
    "content",
    async (page) => {
      await nav(page, "Content");
      await page.getByRole("tab", { name: "Content", exact: true }).click();
      await expect(page.getByText(/No content yet/)).toBeVisible();
    },
  ],
  [
    "content-new",
    async (page) => {
      await nav(page, "Content");
      await page.getByRole("tab", { name: "Content", exact: true }).click();
      await page.getByRole("region", { name: "Content", exact: true }).getByRole("button", { name: "New item" }).first().click();
      await expect(page.getByLabel("The item in English, as JSON")).toBeVisible();
    },
  ],
  [
    "bank",
    async (page) => {
      await nav(page, "Question bank");
      await expect(page.getByText("Which sorting algorithm is stable?")).toBeVisible();
    },
  ],
  [
    "staff",
    async (page) => {
      await nav(page, "Staff");
      await expect(page.getByRole("region", { name: "Staff" }).getByText("Ravi Kumar")).toBeVisible();
      await expect(page.getByRole("region", { name: "Departments" }).getByRole("combobox", { name: "Department for Ravi Kumar" })).toBeVisible();
      await expect(page.getByRole("region", { name: "Add staff from a sheet" })).toBeVisible();
    },
  ],
  [
    // TP1 L1: Learn's catalog builder, as a site still on the built-in launch catalog first sees it.
    "catalog",
    async (page) => {
      await nav(page, "Content");
      await page.getByRole("tab", { name: "Catalog", exact: true }).click();
      await expect(page.getByRole("region", { name: "Catalog" }).getByText(/Learn is showing the built-in launch catalog/)).toBeVisible();
    },
  ],
];

/** What an invigilator opens on a phone, and (TP1) the catalog builder and the content manager in their phone layouts. */
const ON_A_PHONE = new Set(["exams", "exam-overview", "results", "live", "catalog", "content"]);

for (const scheme of ["light", "dark"] as const) {
  test.describe(`1440 · ${scheme}`, () => {
    test.use({ viewport: { width: 1440, height: 900 }, colorScheme: scheme });

    test("sign-in", async ({ page }) => {
      await page.goto("/console/");
      await expect(page.getByRole("button", { name: "Sign in", exact: true })).toBeVisible();
      await expect(page.getByRole("button", { name: "Make your institution's account" })).toBeVisible();
      await stillSignIn(page);
      await settle(page);
      await expect(page).toHaveScreenshot(`console-sign-in-1440-${scheme}.png`);
    });

    for (const [name, open] of PAGES) {
      test(name, async ({ page }) => {
        await signIn(page);
        await open(page);
        await settle(page);
        await expectWhole(page, `console-${name}-1440-${scheme}.png`, { mask: masks(page) });
      });
    }

    test("the design system", async ({ page }) => {
      await signIn(page);
      await page.goto("/console/?gallery");
      await expect(page.getByRole("heading", { name: "Design system" })).toBeVisible();
      // Its parts come in a chunk after the heading.
      await expect(page.locator(".drop-zone").first()).toBeVisible();
      await page.waitForLoadState("networkidle");
      await settle(page);
      await expectWhole(page, `design-system-${scheme}.png`);
    });
  });
}

test.describe("390 · light", () => {
  test.use({ viewport: { width: 390, height: 844 }, colorScheme: "light" });

  test("sign-in", async ({ page }) => {
    await page.goto("/console/");
    await expect(page.getByRole("button", { name: "Sign in", exact: true })).toBeVisible();
    await expect(page.getByRole("button", { name: "Make your institution's account" })).toBeVisible();
    await stillSignIn(page);
    await settle(page);
    await expect(page).toHaveScreenshot("console-sign-in-390-light.png");
  });

  for (const [name, open] of PAGES.filter(([n]) => ON_A_PHONE.has(n))) {
    test(name, async ({ page }) => {
      await signIn(page);
      await open(page);
      await settle(page);
      await expectWhole(page, `console-${name}-390-light.png`, { mask: masks(page) });
    });
  }
});
