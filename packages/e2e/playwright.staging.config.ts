import { defineConfig, devices } from "@playwright/test";

/**
 * Staging's acceptance suite (docs/learn/launch/STAGING-ACCEPTANCE.md): the
 * deployed site checked from outside, as a learner's browser sees it, before
 * the owner tests it. One project per tier of STAGING-FINISH §9:
 *
 *   t0  infra       health and its commit, the API's machine closed, headers, noindex, the sign-in throttle
 *   t1  catalogue   every item of the course through the API, against the repository (scripts/staging-sweep.mjs)
 *   t2  render      a seeded sample of pages in the browser: errors, tables, pictures, axe, 320 px, load time, English UI, AI "coming soon"
 *   t3  signed-in   a new learner's day, the judge's verdicts, a lesson's code run (writes to staging: only with STAGING_T3=1)
 *   t4  negative    what must stay shut: hidden tests, later stages, locked editorials, the AI endpoints
 *   t5  pages       the pages TP2 to TP8 built, signed in, each opened once and only read, slowly (STAGING_PACE_MS)
 *
 *   npx playwright test -c playwright.staging.config.ts --project t0 --project t1      # from packages/e2e
 *
 * Nothing is started here: STAGING_URL (default https://staging.parikshaa.org)
 * is the site. STAGING_CHROME runs a Chromium already on the machine instead of
 * Playwright's own. The report: playwright-report/staging (HTML),
 * test-results/staging-summary.{md,json} (the numbers and the record row).
 */
const env = (name: string): string => process.env[name] ?? "";
const ci = env("CI") !== "";
const chrome = env("STAGING_CHROME");

// The day that picks the pages, once for the whole run: every worker reads the test files again, and one started after
// midnight in India would look for another day's pages ("Test not found in the worker process", 24 Dec 2026).
if (env("STAGING_SEED") === "") process.env["STAGING_SEED"] = new Date(Date.now() + 5.5 * 3_600_000).toISOString().slice(0, 10);

export default defineConfig({
  testDir: "./staging",
  testMatch: /.*\.staging\.ts$/,
  outputDir: "test-results/staging",
  timeout: 120_000,
  expect: { timeout: 15_000 },
  fullyParallel: true,
  forbidOnly: ci,
  // A run against a live site meets the odd network blip; the probes that must not be repeated say so themselves.
  retries: ci ? 1 : 0,
  // Staging's API is one small machine shared with the people testing it.
  workers: Number.parseInt(env("STAGING_WORKERS") || "2", 10),
  reporter: [
    ["list"],
    ["html", { open: "never", outputFolder: "playwright-report/staging" }],
    ["./staging/reporter.ts", { outputFile: "test-results/staging-summary" }],
  ],
  use: {
    ...devices["Desktop Chrome"],
    baseURL: (env("STAGING_URL") || "https://staging.parikshaa.org").replace(/\/+$/, ""),
    // India, as learners are.
    locale: "en-IN",
    timezoneId: "Asia/Kolkata",
    trace: "retain-on-failure",
    screenshot: "only-on-failure",
    ...(chrome === "" ? {} : { launchOptions: { executablePath: chrome } }),
  },
  projects: [
    { name: "t0", testMatch: /infra\.staging\.ts$/ },
    { name: "t1", testMatch: /catalogue\.staging\.ts$/ },
    { name: "t2", testMatch: /render\.staging\.ts$/ },
    { name: "t3", testMatch: /(signed-in|judge|lesson-run)\.staging\.ts$/, fullyParallel: false },
    { name: "t4", testMatch: /negative\.staging\.ts$/ },
    // One visit at a time: the host's firewall stops the ones that come fast.
    { name: "t5", testMatch: /learn-pages\.staging\.ts$/, fullyParallel: false, workers: 1 },
  ],
});
