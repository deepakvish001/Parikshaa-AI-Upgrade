import { expect, test, type Page } from "@playwright/test";
import { DRY_RUN_KEY, DRY_RUN_SUMMARY, dryRunDoc } from "../tests/dry-run-doc.js";
import { BIG_COUNTRIES, istDay, seedLearnAptitude, seedLearnDay, seedLearnLaunch, seedLearnSql } from "../tests/learn-day.js";
import { setupOnce } from "./setup-once.js";
import { expectWhole } from "./whole.js";

/**
 * Learn v2 with the flag `learn_v2` on, held to its committed images (K1-4;
 * Aaj on real data since K2-1, tracker row 140): Aaj on a seeded learner's
 * day, one placeholder screen, the ⋯ menu open, and on a phone the "More"
 * sheet; since K2-4 the DSA sheet (the first learner's plan track), a
 * lesson with its quiz (the second learner's), Abhyas (the problems) and the
 * problem of the day, whose calendar is moved onto one fixed day; since K2-2 also Learn's sign-in (signed out), onboarding's first
 * question and Mera plan; since K2-3 revision (a card's front), Meri lists and
 * Notes, on a second learner seeded with them; since K2-5 a code problem's workspace (the second
 * learner's site), at rest and, last of all, after a wrong submission (its time and memory set to one text, then masked);
 * since K2-6 Sahayak's panel: the workspace's pane on that verdict and, on a phone, the sheet Aaj's "Ask why it fails"
 * opens, both as the launch has them (tracker row 142t: "Coming soon in paid plan", every way in marked "Soon"; the
 * site's overview is answered with `ai: "soon"` on every page, whatever the stack's default); since K2-7 SQL on a third site that took in the SQL
 * starter pack: the SQL screen, an SQL problem's workspace (on a phone its Problem tab, the tables) and, last,
 * a wrong query's result beside the expected; since K2-8 aptitude on a fourth site holding the aptitude starter pack's
 * questions (one right, one wrong): the hub and a topic's set (its explanation shut at 1/3);
 * at 1440 and 390, dark (Learn's default) and light,
 * and the narrow side bar at 1100. Signed in as the seeded learner, except on
 * the sign-in page (the side bar shows their name). What the date changes is in `.ln-dated`: set to one date,
 * then masked. The page's clock is held at 7 pm in India today, so the
 * greeting is the evening's. The theme is Learn's own
 * (`parikshaa.learn.theme`, set before the page loads), not the browser's.
 * All of these open the full app (`learn_full=1`), except the launch preview's
 * (launch.ts; courses.ts, 1 Dec 2026): Aaj on the default course, the Courses
 * page and C++, DSA and CP at 1440 dark and light and at 390 dark, C++
 * from zero at 1440 dark, and the proctored contests' list (shown in launch
 * mode since 15 Dec 2026) at 1440 dark, on a site of their own. Learn's words are English
 * only (tracker row 142u).
 */

const SITE = "visual-learn";
// Revision, lists and notes (K2-3) on a learner of their own: two cards due, a list, three notes.
const MINE = "visual-learn-mine";
let token = "";
let mineToken = "";
// The searching lesson: the second of the plan's track, with a quiz on the learner seeded with `mine`.
let lesson = "";
// The code problem on the second learner's site (K2-5).
let code = "";
// SQL (K2-7): a site of its own with the SQL starter pack, its learner's plan on that track.
const SQL = "visual-learn-sql";
let sqlToken = "";
// Aptitude (K2-8): a site of its own with the aptitude starter pack's questions.
const APT = "visual-learn-aptitude";
let aptToken = "";
const APT_SET = "/aptitude/aptitude-quant-percentages";
// The launch preview (packages/web/src/learn/launch.ts): Aaj, the Courses page and the courses in launch mode, on a site of their own.
const LAUNCH = "visual-learn-launch";
let launchSession = "";

test.beforeAll(async ({ request }, info) => {
  ({ launchSession, token, sqlToken, aptToken, mineToken, lesson, code } = await setupOnce(info, async () => {
    const { session: launchSession } = await seedLearnLaunch(request, { org: "e2e-learn-visual-launch", site: LAUNCH, learner: { name: "Asha Verma", email: "asha.launch@visual.test" } });
    const { token } = await seedLearnDay(request, { org: "e2e-learn-visual", site: SITE, learner: { name: "Asha Verma", email: "asha@students.learn-visual.test" } });
    const { token: sqlToken } = await seedLearnSql(request, { org: "e2e-learn-visual-sql", site: SQL, learner: { name: "Asha Verma", email: "asha@students.learn-sql-visual.test" } });
    const { token: aptToken } = await seedLearnAptitude(request, { org: "e2e-learn-visual-apt", site: APT, learner: { name: "Asha Verma", email: "asha@students.learn-apt-visual.test" } });
    const mine = await seedLearnDay(request, { org: "e2e-learn-visual-mine", site: MINE, learner: { name: "Asha Verma", email: "asha@students.learn-mine-visual.test" }, mine: true, code: true });
    return { launchSession, token, sqlToken, aptToken, mineToken: mine.token, lesson: mine.lessons[1]!.slug, code: mine.code!.slug };
  }));
});

/** The launch (tracker row 142t): the site's overview says AI is "soon", so Sahayak is "Coming soon in paid plan". */
async function aiSoon(page: Page) {
  await page.route(/\/api\/practice\/[^/]+\/plus$/, async (route) => {
    const response = await route.fetch();
    await route.fulfill({ response, json: { ...((await response.json()) as Record<string, unknown>), ai: "soon" } });
  });
}

const DATED = ".ln-dated";
// The problem of the day's calendar is drawn on one fixed day, so its month does not change the image (K2-4).
const POTD_DAY = "2026-10-29";
const shiftDay = (day: string, by: number) => new Date(Date.parse(`${day}T00:00:00Z`) + by * 86_400_000).toISOString().slice(0, 10);

/** The API's real calendar (the last 30 days, seeded relative to today), every date moved by the same days onto POTD_DAY. */
async function onFixedDay(page: Page, site: string) {
  await page.route(`**/api/practice/${site}/potd**`, async (route) => {
    const real = new URL(route.request().url());
    real.searchParams.delete("month");
    const response = await route.fetch({ url: real.toString() });
    const body = (await response.json()) as { today: { day: string } | null; calendar: { day: string }[]; date: string; daysOff: string[] };
    const by = Math.round((Date.parse(`${POTD_DAY}T00:00:00Z`) - Date.parse(`${body.date}T00:00:00Z`)) / 86_400_000);
    const moved = {
      today: body.today === null ? null : { ...body.today, day: shiftDay(body.today.day, by) },
      calendar: body.calendar.map((d) => ({ ...d, day: shiftDay(d.day, by) })),
      date: POTD_DAY,
      daysOff: body.daysOff.map((d) => shiftDay(d, by)),
    };
    await route.fulfill({ response, json: moved });
  });
}
/** Every date, and what stands by the weekday or the date: Today's week, with its day marked, and the days under Revision's bars. */
const masks = (page: Page) => [page.locator(DATED), page.locator(".td-week"), page.locator(".lr-bars > span > span")];
/** A set of questions runs on the page's own clock: how long it took so far is never the same twice. */
const timed = (page: Page) => [page.getByRole("timer"), page.locator(".qz-sum p")];

async function open(page: Page, path: string, theme: "light" | "dark", signedIn = true, site = SITE) {
  await page.clock.setFixedTime(new Date(`${path === "/potd" ? POTD_DAY : istDay()}T13:30:00Z`));
  if (path === "/potd") await onFixedDay(page, site);
  await aiSoon(page);
  await page.addInitScript(([key, value, t]) => {
    if (value !== "") localStorage.setItem(key!, value!);
    localStorage.setItem("parikshaa.learn.theme", t!);
  }, [`parikshaa.practice.${site}.session`, signedIn ? (site === MINE ? mineToken : site === SQL ? sqlToken : site === APT ? aptToken : token) : "", theme]);
  const [where, hash] = path.split("#");
  await page.goto(`/practice/${site}${where}?learn_v2=1&learn_full=1${hash === undefined ? "" : `#${hash}`}`);
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  if (path === "/revision") await expect(page.getByRole("article", { name: "Card 1 of 2" })).toBeVisible();
  if (path === "/lists") await expect(page.getByRole("region", { name: "Bookmarks" })).toContainText("Binary search");
  if (path === "/notes") await expect(page.getByRole("article", { name: "Binary search" }).locator("pre")).toBeVisible();
  if (path === "") {
    // The day, the verdict on the task at hand, and what is beside them, all in.
    await expect(page.getByText("Wrong answer")).toBeVisible();
    await expect(page.getByRole("region", { name: "This week" })).toContainText("Ready for Infosys");
    await expect(page.getByRole("region", { name: "Weekly Round 13" })).toBeVisible();
    await expect(page.getByRole("button", { name: "Ask why it fails Soon" })).toBeVisible();
  }
  if (path === "/practice") await expect(page.getByRole("status")).toHaveText("3 of 3 problems");
  if (path === "/sql") await expect(page.getByRole("status")).toHaveText("8 of 8 problems");
  if (path === "/aptitude") await expect(page.getByRole("link", { name: "1 mistake" })).toBeVisible();
  if (path === APT_SET) {
    await expect(page.getByText("or after 3 wrong tries (1/3)", { exact: false })).toBeVisible();
    await expect(page.getByRole("region", { name: "Your earlier answers" })).toBeVisible();
  }
  if (path === "/potd") {
    await expect(page.getByRole("table").locator('[aria-current="date"]')).toBeVisible();
    await expect(page.getByText("Current streak")).toBeVisible();
  }
  if (path === "/sheet") await expect(page.getByRole("link", { name: /^Next: / })).toBeVisible();
  if (path.startsWith("/lessons/")) {
    await expect(page.getByText("DSA for placements").first()).toBeVisible();
    await expect(page.getByRole("region", { name: "My note" }).getByText("No note on this lesson yet", { exact: false })).toBeVisible();
  }
  if (path === "/onboarding") await expect(page.getByRole("button", { name: /^DSA for placements/ })).toBeVisible();
  // A problem's workspace (not its editorial's own page, which has no editor: lane 2F checks that page itself).
  if (path.startsWith("/problems/") && !path.endsWith("/editorial")) {
    // The editor's own chunk, and the problem's extras' (in the problem pane, a hidden tab on a phone): since TP1 L4b
    // the author's hints come with the problem, free, and the statement ends with its foot (likes; the stopwatch in
    // the focus bar reads 0:00 under the fixed clock).
    await expect(page.locator(".cm-content")).toContainText(site === SQL ? "SELECT" : "n = int(input())");
    await expect(page.locator(".lw-foot")).toHaveCount(1);
  }
  await page.waitForLoadState("networkidle");
  await expect.poll(() => page.evaluate(() => document.documentElement.dataset["theme"])).toBe(theme);
  await page.evaluate((selector) => {
    for (const el of document.querySelectorAll(selector)) el.textContent = "1 Oct 2026";
  }, DATED);
  await page.evaluate(() => document.fonts.ready);
  await page.mouse.move(0, 0);
}

async function openMenu(page: Page) {
  await page.getByRole("button", { name: "More options" }).click();
  await expect(page.getByRole("menu")).toBeVisible();
  await page.mouse.move(0, 0);
}

for (const theme of ["dark", "light"] as const) {
  test.describe(`learn · 1440 · ${theme}`, () => {
    test.use({ viewport: { width: 1440, height: 900 }, colorScheme: theme });

    test("aaj", async ({ page }) => {
      await open(page, "", theme);
      await expectWhole(page, `learn-aaj-1440-${theme}.png`, { mask: masks(page) });
    });

    test("a placeholder screen", async ({ page }) => {
      await open(page, "/roadmap", theme);
      await expectWhole(page, `learn-roadmap-1440-${theme}.png`);
    });

    test("the ⋯ menu", async ({ page }) => {
      await open(page, "", theme);
      await openMenu(page);
      await expect(page).toHaveScreenshot(`learn-menu-1440-${theme}.png`, { mask: masks(page) });
    });

    for (const [name, path, signedIn] of [
      ["signin", "/signin", false],
      ["signup", "/signup", false],
      ["onboarding", "/onboarding", true],
      ["plan", "/plan", true],
    ] as const) {
      test(`${name} (K2-2)`, async ({ page }) => {
        await open(page, path, theme, signedIn);
        await expectWhole(page, `learn-${name}-1440-${theme}.png`, { mask: masks(page) });
      });
    }

    // A forgotten password (audit row 146(1)): asking for the link, and the page the link opens.
    for (const [name, path] of [
      ["forgot", "/forgot-password"],
      ["reset", `/reset-password#token=${"0".repeat(64)}`],
    ] as const) {
      test(`${name} (a forgotten password)`, async ({ page }) => {
        await open(page, path, theme, false);
        await expectWhole(page, `learn-${name}-1440-${theme}.png`, { mask: masks(page) });
      });
    }

    for (const name of ["revision", "lists", "notes"] as const) {
      test(`${name} (K2-3)`, async ({ page }) => {
        await open(page, `/${name}`, theme, true, MINE);
        await expectWhole(page, `learn-${name}-1440-${theme}.png`, { mask: masks(page) });
      });
    }

    test("DSA sheet (K2-4)", async ({ page }) => {
      await open(page, "/sheet", theme);
      await expectWhole(page, `learn-dsa-sheet-1440-${theme}.png`, { mask: masks(page) });
    });

    test("lesson (K2-4)", async ({ page }) => {
      await open(page, `/lessons/${lesson}`, theme, true, MINE);
      await expectWhole(page, `learn-lesson-1440-${theme}.png`, { mask: masks(page) });
    });

    for (const [name, path] of [
      ["problems", "/practice"],
      ["potd", "/potd"],
    ] as const) {
      test(`${name} (K2-4)`, async ({ page }) => {
        await open(page, path, theme);
        await expectWhole(page, `learn-${name}-1440-${theme}.png`, { mask: masks(page) });
      });
    }

    test("SQL: the screen and a problem's tables (K2-7)", async ({ page }) => {
      await open(page, "/sql", theme, true, SQL);
      await expectWhole(page, `learn-sql-1440-${theme}.png`, { mask: masks(page) });
      await open(page, "/problems/big-countries", theme, true, SQL);
      await expect(page.getByRole("region", { name: "Columns of World" })).toBeVisible();
      await expect(page).toHaveScreenshot(`learn-sql-workspace-1440-${theme}.png`, { mask: masks(page) });
    });

    test("aptitude: the hub and a topic's set (K2-8)", async ({ page }) => {
      await open(page, "/aptitude", theme, true, APT);
      await expectWhole(page, `learn-aptitude-hub-1440-${theme}.png`, { mask: masks(page) });
      // Practised: the topic's folder open in the sheet.
      await page.goto(`/practice/${APT}/aptitude/quant?at=percentages`);
      await page.getByRole("radiogroup", { name: "Read or practise" }).getByRole("radio", { name: "Practise" }).click();
      await expect(page.getByRole("table")).toBeVisible();
      await expectWhole(page, `learn-aptitude-sheet-1440-${theme}.png`, { mask: masks(page) });
      await open(page, APT_SET, theme, true, APT);
      await expectWhole(page, `learn-aptitude-set-1440-${theme}.png`, { mask: [...masks(page), ...timed(page)] });
      // Ended early: what was answered, and the way back to each.
      await page.getByRole("button", { name: "Finish" }).click();
      await page.getByRole("dialog").getByRole("button", { name: "Finish" }).click();
      await expect(page.getByRole("region", { name: "Your answers" })).toBeVisible();
      await expectWhole(page, `learn-aptitude-result-1440-${theme}.png`, { mask: [...masks(page), ...timed(page)] });
    });

    test("problem workspace (K2-5)", async ({ page }) => {
      await open(page, `/problems/${code}`, theme, true, MINE);
      await expect(page).toHaveScreenshot(`learn-workspace-1440-${theme}.png`, { mask: masks(page) });
    });
  });

  test.describe(`learn · 390 · ${theme}`, () => {
    test.use({ viewport: { width: 390, height: 844 }, colorScheme: theme });

    test("aaj", async ({ page }) => {
      await open(page, "", theme);
      await expectWhole(page, `learn-aaj-390-${theme}.png`, { mask: masks(page) });
    });

    test("a placeholder screen", async ({ page }) => {
      await open(page, "/roadmap", theme);
      await expect(page).toHaveScreenshot(`learn-roadmap-390-${theme}.png`);
    });

    test("Sahayak's sheet from Aaj's \"Ask why it fails\": coming soon in paid plan (K2-6, 142t)", async ({ page }) => {
      await open(page, "", theme);
      await page.getByRole("button", { name: "Ask why it fails Soon" }).click();
      const sheet = page.getByRole("dialog", { name: "Sahayak" });
      await expect(sheet.getByRole("heading", { name: "Coming soon in paid plan" })).toBeVisible();
      await expect(sheet.getByText("Every course, lesson, problem and editorial is free now.")).toBeVisible();
      await page.waitForLoadState("networkidle");
      await page.mouse.move(0, 0);
      // The sheet covers Aaj, so nothing dated shows: no mask (one would paint over the sheet).
      await expect(page).toHaveScreenshot(`learn-sahayak-390-${theme}.png`);
    });

    test("the Aur sheet", async ({ page }) => {
      await open(page, "", theme);
      await page.getByRole("navigation", { name: "Main tabs" }).getByRole("button", { name: "More" }).click();
      await expect(page.getByRole("dialog", { name: "More" })).toBeVisible();
      await page.mouse.move(0, 0);
      await expect(page).toHaveScreenshot(`learn-sheet-390-${theme}.png`, { mask: masks(page) });
    });

    test("the ⋯ menu", async ({ page }) => {
      await open(page, "", theme);
      await openMenu(page);
      await expect(page).toHaveScreenshot(`learn-menu-390-${theme}.png`, { mask: masks(page) });
    });

    for (const [name, path, signedIn] of [
      ["signin", "/signin", false],
      ["signup", "/signup", false],
      ["onboarding", "/onboarding", true],
      ["plan", "/plan", true],
    ] as const) {
      test(`${name} (K2-2)`, async ({ page }) => {
        await open(page, path, theme, signedIn);
        await expectWhole(page, `learn-${name}-390-${theme}.png`, { mask: masks(page) });
      });
    }

    // A forgotten password (audit row 146(1)): asking for the link, and the page the link opens.
    for (const [name, path] of [
      ["forgot", "/forgot-password"],
      ["reset", `/reset-password#token=${"0".repeat(64)}`],
    ] as const) {
      test(`${name} (a forgotten password)`, async ({ page }) => {
        await open(page, path, theme, false);
        await expectWhole(page, `learn-${name}-390-${theme}.png`, { mask: masks(page) });
      });
    }

    for (const name of ["revision", "lists", "notes"] as const) {
      test(`${name} (K2-3)`, async ({ page }) => {
        await open(page, `/${name}`, theme, true, MINE);
        await expectWhole(page, `learn-${name}-390-${theme}.png`, { mask: masks(page) });
      });
    }

    test("DSA sheet (K2-4)", async ({ page }) => {
      await open(page, "/sheet", theme);
      await expectWhole(page, `learn-dsa-sheet-390-${theme}.png`, { mask: masks(page) });
    });

    test("lesson (K2-4)", async ({ page }) => {
      await open(page, `/lessons/${lesson}`, theme, true, MINE);
      await expectWhole(page, `learn-lesson-390-${theme}.png`, { mask: masks(page) });
    });

    for (const [name, path] of [
      ["problems", "/practice"],
      ["potd", "/potd"],
    ] as const) {
      test(`${name} (K2-4)`, async ({ page }) => {
        await open(page, path, theme);
        await expectWhole(page, `learn-${name}-390-${theme}.png`, { mask: masks(page) });
      });
    }

    test("SQL: the screen and a problem's tables (K2-7)", async ({ page }) => {
      await open(page, "/sql", theme, true, SQL);
      await expectWhole(page, `learn-sql-390-${theme}.png`, { mask: masks(page) });
      await open(page, "/problems/big-countries", theme, true, SQL);
      await page.getByRole("tablist", { name: "Workspace panes" }).getByRole("tab", { name: "Problem" }).click();
      await expect(page.getByRole("region", { name: "Columns of World" })).toBeVisible();
      await page.mouse.move(0, 0);
      await expect(page).toHaveScreenshot(`learn-sql-workspace-390-${theme}.png`, { mask: masks(page) });
    });

    test("aptitude: the hub and a topic's set (K2-8)", async ({ page }) => {
      await open(page, "/aptitude", theme, true, APT);
      await expectWhole(page, `learn-aptitude-hub-390-${theme}.png`, { mask: masks(page) });
      // Practised: the topic's folder open in the sheet.
      await page.goto(`/practice/${APT}/aptitude/quant?at=percentages`);
      await page.getByRole("radiogroup", { name: "Read or practise" }).getByRole("radio", { name: "Practise" }).click();
      await expect(page.getByRole("table")).toBeVisible();
      await expectWhole(page, `learn-aptitude-sheet-390-${theme}.png`, { mask: masks(page) });
      await open(page, APT_SET, theme, true, APT);
      await expectWhole(page, `learn-aptitude-set-390-${theme}.png`, { mask: [...masks(page), ...timed(page)] });
      // Ended early: what was answered, and the way back to each.
      await page.getByRole("button", { name: "Finish" }).click();
      await page.getByRole("dialog").getByRole("button", { name: "Finish" }).click();
      await expect(page.getByRole("region", { name: "Your answers" })).toBeVisible();
      await expectWhole(page, `learn-aptitude-result-390-${theme}.png`, { mask: [...masks(page), ...timed(page)] });
    });

    test("problem workspace (K2-5)", async ({ page }) => {
      await open(page, `/problems/${code}`, theme, true, MINE);
      await expect(page).toHaveScreenshot(`learn-workspace-390-${theme}.png`, { mask: masks(page) });
    });
  });
}

/** Learn in launch mode (no `learn_full`), signed in as the launch site's learner, its page loaded (`ready` showing). */
async function openLaunch(page: Page, path: string, theme: "light" | "dark", ready = "S0 · First program and first mistakes") {
  await page.clock.setFixedTime(new Date(`${istDay()}T13:30:00Z`));
  await aiSoon(page);
  await page.addInitScript(([key, value, t]) => {
    localStorage.setItem(key!, value!);
    localStorage.setItem("parikshaa.learn.theme", t!);
  }, [`parikshaa.practice.${LAUNCH}.session`, launchSession, theme]);
  await page.goto(`/practice/${LAUNCH}${path}?learn_v2=1`);
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  await expect(page.getByText(ready, { exact: false }).first()).toBeVisible();
  await page.waitForLoadState("networkidle");
  await expect.poll(() => page.evaluate(() => document.documentElement.dataset["theme"])).toBe(theme);
  await page.evaluate((selector) => {
    for (const el of document.querySelectorAll(selector)) el.textContent = "1 Oct 2026";
  }, DATED);
  await page.evaluate(() => document.fonts.ready);
  await page.mouse.move(0, 0);
}

for (const theme of ["dark", "light"] as const) {
  test.describe(`learn · launch · 1440 · ${theme}`, () => {
    test.use({ viewport: { width: 1440, height: 900 }, colorScheme: theme });

    test("aaj on the default course", async ({ page }) => {
      await openLaunch(page, "", theme);
      await expectWhole(page, `learn-launch-aaj-1440-${theme}.png`, { mask: masks(page) });
    });

    test("the Courses page", async ({ page }) => {
      await openLaunch(page, "/courses", theme, "C++ from zero");
      await expectWhole(page, `learn-launch-courses-1440-${theme}.png`, { mask: masks(page) });
    });

    test("a whole track: C++, DSA and CP", async ({ page }) => {
      await openLaunch(page, "/course/track-cpp", theme, "First program and first mistakes");
      await expectWhole(page, `learn-launch-course-1440-${theme}.png`, { mask: masks(page) });
    });
  });
}

test.describe("learn · launch · 390 · dark", () => {
  test.use({ viewport: { width: 390, height: 844 }, colorScheme: "dark" });

  test("the Courses page", async ({ page }) => {
    await openLaunch(page, "/courses", "dark", "C++ from zero");
    await expectWhole(page, "learn-launch-courses-390-dark.png", { mask: masks(page) });
  });

  test("a whole track: C++, DSA and CP", async ({ page }) => {
    await openLaunch(page, "/course/track-cpp", "dark", "First program and first mistakes");
    await expectWhole(page, "learn-launch-course-390-dark.png", { mask: masks(page) });
  });
});

test.describe("learn · launch · 1440 · dark · contests", () => {
  test.use({ viewport: { width: 1440, height: 900 }, colorScheme: "dark" });

  test("the proctored contests' list (owner, 15 Dec 2026)", async ({ page }) => {
    await openLaunch(page, "/contests", "dark", "No contest is coming up yet");
    await expectWhole(page, "learn-launch-contests-1440-dark.png", { mask: masks(page) });
  });
});

test.describe("learn · launch · 1440 · dark · a stage-range course", () => {
  test.use({ viewport: { width: 1440, height: 900 }, colorScheme: "dark" });

  test("C++ from zero", async ({ page }) => {
    await openLaunch(page, "/course/cpp", "dark", "First program and first mistakes");
    await expectWhole(page, "learn-launch-course-cpp-1440-dark.png", { mask: masks(page) });
  });
});

test.describe("learn · 1100 · dark", () => {
  test.use({ viewport: { width: 1100, height: 800 }, colorScheme: "dark" });

  test("the narrow side bar", async ({ page }) => {
    await open(page, "/roadmap", "dark");
    await expect(page.locator(".ln-side")).toHaveClass(/ln-mini/);
    await expect(page).toHaveScreenshot("learn-roadmap-1100-dark.png");
  });
});

// Last, as it records a submission: the judge's verdict on a wrong answer, its time masked (K2-5).
for (const theme of ["dark", "light"] as const) {
  test.describe(`learn · workspace verdict · ${theme}`, () => {
    test.use({ viewport: { width: 1440, height: 900 }, colorScheme: theme });

    test("a wrong answer (K2-5)", async ({ page }) => {
      await open(page, `/problems/${code}`, theme, true, MINE);
      await page.getByRole("textbox", { name: "Your code" }).fill("print(-1)");
      await page.getByRole("button", { name: "Submit", exact: true }).click();
      await expect(page.getByRole("region", { name: "The first failing test: test 1" })).toBeVisible({ timeout: 30_000 });
      await page.waitForLoadState("networkidle");
      // The judge's time and memory change run to run: one fixed text (so the mask is one size), then masked.
      await page.evaluate(() => {
        for (const el of document.querySelectorAll(".lw-time")) el.textContent = " · 10 ms · 9.9 MB";
      });
      await page.mouse.move(0, 0);
      await expect(page).toHaveScreenshot(`learn-workspace-wa-1440-${theme}.png`, { mask: [...masks(page), page.locator(".lw-time")] });

      // "Why does it fail? Ask": Sahayak's pane on the last verdict, coming soon in paid plan (K2-6, 142t).
      await page.getByRole("tabpanel", { name: "Result" }).getByRole("button", { name: "Why does it fail? Ask Soon" }).click();
      await expect(page.getByRole("heading", { name: "Coming soon in paid plan" })).toBeVisible();
      await expect(page.getByText("Every course, lesson, problem and editorial is free now.")).toBeVisible();
      await page.waitForLoadState("networkidle");
      await page.evaluate(() => {
        for (const el of document.querySelectorAll(".lw-time")) el.textContent = " · 10 ms · 9.9 MB";
      });
      await page.mouse.move(0, 0);
      await expect(page).toHaveScreenshot(`learn-sahayak-1440-${theme}.png`, { mask: [...masks(page), page.locator(".lw-time")] });
    });

    test("a wrong SQL query: its rows beside the expected (K2-7)", async ({ page }) => {
      await open(page, "/problems/big-countries", theme, true, SQL);
      await page.getByRole("textbox", { name: "Your query" }).fill(BIG_COUNTRIES.wrong);
      await page.getByRole("button", { name: "Submit", exact: true }).click();
      await expect(page.getByRole("region", { name: "The first failing test: test 1" }).getByRole("group", { name: "Expected" })).toBeVisible({ timeout: 30_000 });
      await page.waitForLoadState("networkidle");
      await page.evaluate(() => {
        for (const el of document.querySelectorAll(".lw-time")) el.textContent = " · 10 ms · 9.9 MB";
      });
      await page.mouse.move(0, 0);
      await expect(page).toHaveScreenshot(`learn-sql-wa-1440-${theme}.png`, { mask: [...masks(page), page.locator(".lw-time")] });
    });
  });
}

/**
 * A problem's editorial on its own page (lane 2F, tracker row 142v; the mock's `editorial-1440-dark`,
 * `editorial-stack-1440-light-hg`, `editorial-table-390-dark`): the second learner's code problem, its editorial opened
 * and laid out as the launch ones are (EDITORIAL-STYLE §1: five steps, a note, a table, Brute force → Optimal, the code
 * tabs, the cheat sheet), in English and in Hinglish; and the workspace's Editorial tab, its short form.
 */
const EDITORIAL_EN = [
  "## Problem",
  "**Find two different positions `i < j` with `a[i] + a[j] = target` in a sorted array, or print `-1`.**",
  "```text\nInput            Output\n6                2 3\n1 3 4 6 8 11\n10\n```",
  "## Understand The Problem",
  "Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.",
  "> [!NOTE]\n> In an interview, ask before you write: can the array hold the same number twice?",
  "### Questions about the input",
  "| Question | Answer |\n|---|---|\n| Is the array sorted? | **Yes**, increasing |\n| How big is `n`? | Up to `2 · 10^5` |\n| Can values repeat? | Yes |",
  "### Questions about the output",
  "- Is there always an answer? **No**: then print `-1`.",
  "## Coming Up With The Solution",
  "Three examples, each chosen for a reason, then the slow way and the fast one.",
  "### Brute force",
  "Try every pair `i < j`: about `n² / 2` sums, `2 · 10^10` for the biggest `n`. Far too slow.",
  "### Optimal",
  "> [!STEPS]\n> 1. **Start at the ends**: `L = 0`, `R = n - 1`.\n> 2. **Compare**: add `a[L] + a[R]` and compare it with the target.\n> 3. **Move one**: too small moves `L` right, too big moves `R` left.",
  "> [!WARNING]\n> Two values up to `1.5 · 10^9` add up past what an `int` holds: use `long long`.",
  "## Writing The Solution",
  "If the examples and the pseudocode are done, this part is easy.",
  "```cpp\nvector<int> pairWithSum(vector<int>& a, long long target) {\n    int L = 0, R = a.size() - 1;\n    while (L < R) {\n        long long sum = (long long)a[L] + a[R];\n        if (sum == target) return {L, R};\n        if (sum < target) L++;\n        else R--;\n    }\n    return {-1};\n}\n```\n\n```java\nint[] pairWithSum(int[] a, long target) {\n    int L = 0, R = a.length - 1;\n    while (L < R) {\n        long sum = (long) a[L] + a[R];\n        if (sum == target) return new int[]{L, R};\n        if (sum < target) L++;\n        else R--;\n    }\n    return new int[]{-1};\n}\n```\n\n```python\ndef pair_with_sum(a, target):\n    L, R = 0, len(a) - 1\n    while L < R:\n        s = a[L] + a[R]\n        if s == target: return [L, R]\n        if s < target: L += 1\n        else: R -= 1\n    return [-1]\n```",
  "## Testing / Reflection",
  "> [!SUMMARY]\n> Sorted + pair → **two pointers**. `O(n)` time, `O(1)` space.",
  "### What is the time complexity?",
  "`O(n)`: every step moves one pointer, and they meet after at most `n` steps.",
].join("\n\n");
const EDITORIAL_HG = EDITORIAL_EN.replace("## Problem", "## Samasya")
  .replace("## Understand The Problem", "## Samasya samjho")
  .replace("## Coming Up With The Solution", "## Hal tak pahuncho")
  .replace("## Writing The Solution", "## Code likho")
  .replace("## Testing / Reflection", "## Jaancho aur seekho")
  .replace("Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.", "Seedha code par mat koodo. Pehle ek system se problem samjho, to aage galtiyan kam hongi.")
  .replace("### Questions about the input", "### Input ke baare me sawaal")
  .replace("### Questions about the output", "### Output ke baare me sawaal");

/**
 * The code problem's read, its editorial open and swapped for the fixture, in the reading language asked for; with
 * `dryRun`, its dry run (tests/dry-run-doc.ts) in step 3, listed and served as lane 3A's publish will (P25a).
 */
async function editorialOpen(page: Page, { dryRun = false }: { readonly dryRun?: boolean } = {}) {
  const run = (md: string) => (dryRun ? md.replace("### Brute force", `[[visual:${DRY_RUN_KEY}]]\n\n### Brute force`) : md);
  await page.route(new RegExp(`/api/practice/${MINE}/problems/${code}(\\?.*)?$`), async (route) => {
    const response = await route.fetch();
    const hinglish = new URL(route.request().url()).searchParams.get("textLang") === "hi-Latn";
    const body = (await response.json()) as Record<string, unknown>;
    await route.fulfill({
      response,
      json: {
        ...body,
        editorial: run(hinglish ? EDITORIAL_HG : EDITORIAL_EN),
        editorialLocked: false,
        textLanguage: hinglish ? "hi-Latn" : "en",
        textLanguages: ["en", "hi-Latn"],
        ...(dryRun ? { visuals: [DRY_RUN_SUMMARY] } : {}),
      },
    });
  });
  if (dryRun) await page.route(new RegExp(`/api/practice/${MINE}/problems/${code}/visuals/${DRY_RUN_KEY}(\\?.*)?$`), (route) => route.fulfill({ json: dryRunDoc() }));
}

for (const [width, theme, hinglish] of [
  [1440, "dark", false],
  [1440, "light", true],
  [390, "dark", false],
  [320, "dark", false],
] as const) {
  test.describe(`learn · editorial · ${width} · ${theme}${hinglish ? " · hg" : ""}`, () => {
    // The problem read goes through page.route (editorialOpen); Learn's service worker would answer it first.
    test.use({ viewport: { width, height: width === 1440 ? 900 : 844 }, colorScheme: theme, serviceWorkers: "block" });

    test("the editorial's page (lane 2F)", async ({ page }) => {
      await editorialOpen(page);
      if (hinglish) await page.addInitScript(() => localStorage.setItem("parikshaa.learn.text", "hi-Latn"));
      await open(page, `/problems/${code}/editorial`, theme, true, MINE);
      await expect(page.getByRole("article").getByRole("heading", { level: 2 })).toHaveCount(5);
      await expect(page.getByRole("article").getByRole("tab", { name: "Java" })).toBeVisible();
      await page.mouse.move(0, 0);
      await expectWhole(page, `learn-editorial-${width}-${theme}${hinglish ? "-hg" : ""}.png`, { mask: masks(page) });
    });
  });
}

// Mock parity (STAGING-FINISH §9): the mock's editorial-player-320-dark, and the same player at a laptop's width.
for (const [width, theme] of [
  [320, "dark"],
  [1440, "dark"],
] as const) {
  test.describe(`learn · editorial · dry run · ${width} · ${theme}`, () => {
    test.use({ viewport: { width, height: width === 1440 ? 900 : 844 }, colorScheme: theme, serviceWorkers: "block" });

    test("the dry-run player in the editorial's step (lane 3C, P25a)", async ({ page }) => {
      await editorialOpen(page, { dryRun: true });
      await open(page, `/problems/${code}/editorial`, theme, true, MINE);
      // The player mounts only once its place (figure.lv) comes near the screen (lane 3C's LazyVisual).
      await page.getByRole("article").locator("figure.lv[data-visual]").scrollIntoViewIfNeeded();
      const player = page.getByRole("article").getByRole("group", { name: /Two pointers on a = / });
      await player.scrollIntoViewIfNeeded();
      await expect(player.getByText("Step 1 / 5")).toBeVisible();
      await page.mouse.move(0, 0);
      await expectWhole(player, `learn-editorial-player-${width}-${theme}.png`);
    });
  });
}

test.describe("learn · editorial · the workspace's tab · 1440 · dark", () => {
  test.use({ viewport: { width: 1440, height: 900 }, colorScheme: "dark", serviceWorkers: "block" });

  test("the editorial's short form in the problem pane (lane 2F)", async ({ page }) => {
    await editorialOpen(page);
    await open(page, `/problems/${code}`, "dark", true, MINE);
    await page.getByRole("tab", { name: "Editorial" }).click();
    await expect(page.getByRole("region", { name: "The solution's code" }).getByRole("tab", { name: "Java" })).toBeVisible();
    await page.mouse.move(0, 0);
    await expect(page).toHaveScreenshot("learn-workspace-editorial-1440-dark.png", { mask: masks(page) });
  });
});
