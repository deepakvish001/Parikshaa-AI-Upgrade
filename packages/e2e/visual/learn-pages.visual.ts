import { expect, test, type Page } from "@playwright/test";
import { expectWhole } from "./whole.js";

/**
 * The pages of the approved mock (docs/learn/mock-v6) that ask the server for little or nothing: Projects and one
 * project, whose demos run in the browser, and Mock interviews with one company's rounds, on a list of tests answered
 * here. Signed out, at 1440 and 390, dark and light.
 */

const SITE = "visual-learn-pages";

const mock = (n: number, company: string, minutes: number, problems: number) => ({
  id: `mock-${company.toLowerCase().replace(/\W+/g, "-")}-${n}`,
  kind: "contest",
  title: `${company}-style mock ${n}`,
  textLanguage: "en",
  afterModule: company,
  minutes,
  problems,
  passPercent: 66,
  need: 2,
  sets: 1,
  attempts: 0,
  passed: false,
  best: null,
  last: null,
});
const SHAPES: readonly (readonly [string, readonly (readonly [number, number])[]])[] = [
  ["Amazon", [[90, 3], [90, 3], [60, 2]]],
  ["Google", [[90, 3], [90, 3], [45, 1]]],
  ["Microsoft", [[75, 3], [75, 3], [60, 2]]],
  ["Meta", [[45, 2], [45, 2], [90, 4]]],
  ["TCS", [[90, 3], [90, 3], [90, 3]]],
  ["Zoho", [[90, 4], [120, 5]]],
];
const TESTS = {
  stages: [],
  contests: [{ track: "company-mocks", stage: "mocks", title: "Company mocks", stageTests: SHAPES.flatMap(([company, tests]) => tests.map(([minutes, problems], i) => mock(i + 1, company, minutes, problems))) }],
  running: null,
};

async function open(page: Page, path: string, theme: "light" | "dark") {
  await page.route(/\/api\/practice\/[^/]+\/stage-tests(\?.*)?$/, (route) => route.fulfill({ json: TESTS }));
  await page.addInitScript((t) => localStorage.setItem("parikshaa.learn.theme", t), theme);
  await page.goto(`/practice/${SITE}${path}?learn_v2=1&learn_full=1`);
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  await page.waitForLoadState("networkidle");
  // Drawings further down load as they come near: all of them, before the picture.
  await page.evaluate(async () => {
    for (const img of document.querySelectorAll("img")) img.loading = "eager";
    await Promise.all([...document.images].map((img) => img.decode().catch(() => undefined)));
    await document.fonts.ready;
  });
  await page.mouse.move(0, 0);
}

for (const theme of ["dark", "light"] as const) {
  for (const width of [1440, 390] as const) {
    test.describe(`learn pages · ${width} · ${theme}`, () => {
      test.use({ viewport: { width, height: width === 1440 ? 900 : 844 }, colorScheme: theme });

      for (const [name, path] of [
        ["projects", "/build"],
        ["project", "/build/hash"],
        ["interview", "/interview"],
        ["interview-company", "/interview/amazon"],
        ["to-come", "/jobs"],
      ] as const) {
        test(name, async ({ page }) => {
          await open(page, path, theme);
          await expectWhole(page, `learn-pages-${name}-${width}-${theme}.png`);
        });
      }
    });
  }
}
