import { expect, test, type Page } from "@playwright/test";
import { setupOnce } from "./setup-once.js";
import { expectWhole, stillSignIn } from "./whole.js";

/**
 * A new institution's first day, held to its committed images: the form that
 * makes its account, the welcome on an empty console, a stop of the tour, and
 * the welcome once the sample exam is in. The organisation is made through
 * the API as a new one would be, and is new to every run.
 */

let token = "";

test.beforeAll(async ({ request }, info) => {
  token = await setupOnce(info, async () => {
    const email = `owner-${Date.now().toString(36)}@onboarding-visual.test`;
    const res = await request.post("/api/auth/signup", {
      data: { organisation: "Sahyadri College of Engineering", name: "Meera Kulkarni", email, password: "our first pilot, carefully" },
    });
    expect(res.status(), await res.text()).toBe(201);
    return ((await res.json()) as { token: string }).token;
  });
});

/** Signed in as the new owner, on Home, with the clock-bound greeting and the run's own address and Company ID worded the same every run. */
async function home(page: Page) {
  await page.addInitScript((session) => sessionStorage.setItem("parikshaa.console.session", session), token);
  await page.goto("/console/");
  await expect(page.getByRole("heading", { level: 1, name: "Home" })).toBeVisible();
  await expect(page.locator(".welcome, .sample-line").first()).toBeVisible();
  await oneMonth(page);
  await settle(page);
}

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

async function settle(page: Page) {
  await page.evaluate(() => {
    document.querySelectorAll(".home-greeting").forEach((el) => (el.textContent = "Good morning, Meera."));
    // Sign-up gives the organisation a random tail (organisationId), so its Company ID is new to every run too.
    document.querySelectorAll(".org-id").forEach((el) => (el.textContent = "PKC-5A1D7E"));
    // The address is new to every run; the words around it are what is held.
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    for (let node = walker.nextNode(); node !== null; node = walker.nextNode()) {
      node.textContent = node.textContent!.replace(/owner-[a-z0-9]+@onboarding-visual\.test/g, "meera@sahyadri.example");
    }
  });
  await page.evaluate(() => document.fonts.ready);
  await page.mouse.move(0, 0);
  await page.waitForTimeout(150);
}

const masks = (page: Page) => [page.locator(".home-calendar")];

for (const [label, viewport, schemes] of [
  ["1440", { width: 1440, height: 900 }, ["light", "dark"]],
  ["390", { width: 390, height: 844 }, ["light"]],
] as const) {
  for (const scheme of schemes) {
    test.describe(`${label} · ${scheme}`, () => {
      test.use({ viewport, colorScheme: scheme });

      test("sign-up", async ({ page }) => {
        await page.goto("/console/");
        await page.getByRole("button", { name: "Make your institution's account" }).click();
        await expect(page.getByLabel("Institution")).toBeVisible();
        await expect(page.getByText(/The first 25 attempts are free/)).toBeVisible();
        await stillSignIn(page);
        await settle(page);
        await expect(page).toHaveScreenshot(`console-sign-up-${label}-${scheme}.png`);
      });

      test("welcome", async ({ page }) => {
        await home(page);
        await expectWhole(page, `console-welcome-${label}-${scheme}.png`, { mask: masks(page) });
      });
    });
  }
}

test.describe("the tour and the sample", () => {
  test.use({ viewport: { width: 1440, height: 900 }, colorScheme: "light" });

  test("a stop of the tour", async ({ page }) => {
    await home(page);
    await page.getByRole("button", { name: "Take the tour" }).click();
    await page.getByTestId("tour").getByRole("button", { name: "Next", exact: true }).click();
    await expect(page.getByRole("dialog", { name: "Exams" })).toBeVisible();
    await settle(page);
    await expect(page).toHaveScreenshot("console-tour-1440-light.png", { mask: masks(page) });
  });

  test("the sample loaded", async ({ page, request }) => {
    expect((await request.post("/api/onboarding/sample", { headers: { authorization: `Bearer ${token}` } })).status()).toBe(200);
    await home(page);
    await expect(page.getByRole("button", { name: "Try it as a candidate" })).toBeVisible();
    await expectWhole(page, "console-welcome-sample-1440-light.png", { mask: masks(page) });
  });
});
