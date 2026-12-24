import { expect, test, type Page } from "@playwright/test";
import { hashPassword } from "@parikshaa/api/passwords";
import { seedContest, seedLearners } from "../src/contest-seed.js";
import { setupOnce } from "./setup-once.js";
import { expectWhole } from "./whole.js";

/**
 * TP6 lane F's pages, each at 1440 and 390 px, dark and light: contests in one list with the learner's rating, and a past
 * contest with a clock running. What they show is fixed here, so no date or name in the pictures moves; what the server
 * answers is contest-after.spec's.
 */
const at = (minutes: number) => new Date(Date.parse("2026-12-24T10:00:00.000Z") + minutes * 60_000).toISOString();
const DAY = 24 * 60;
const listed = (over: object) => ({ kind: "proctored", when: "past", startsAt: at(-4 * DAY), endsAt: at(-4 * DAY + 120), problems: 4, people: 180, preset: "strict", rated: true, invited: false, resultsOut: true, mine: null, result: null, after: { released: true, practice: true }, ...over });
const LIST = {
  title: "Contests",
  lede: "Timed coding rounds with a real rank.",
  runs: [],
  contests: [
    listed({ slug: "december-cup", title: "December Cup", mine: "registered", result: { rank: 12, field: 160, change: 41 } }),
    listed({ slug: "weekly-13", title: "Weekly 13", kind: "practice", preset: null, mine: "took", startsAt: at(-11 * DAY), endsAt: at(-11 * DAY + 90), result: { rank: 30, field: 90, change: -8 } }),
    listed({ slug: "november-cup", title: "November Cup", startsAt: at(-32 * DAY), endsAt: at(-32 * DAY + 120), resultsOut: false, after: { released: false, practice: false } }),
  ],
};
/** The last two are the list's own contests, with its places and changes. */
const RATED = [
  ["weekly-10", 1520, 3, 90],
  ["weekly-11", 1561, 4, 90],
  ["weekly-12", 1500, 41, 90],
  ["weekly-13", 1492, 30, 90],
  ["december-cup", 1533, 12, 160],
] as const;
const RATING = {
  rating: 1533,
  title: "Coder",
  best: 1561,
  contests: 5,
  topThree: 1,
  next: { name: "Expert", from: 1600, toGo: 67 },
  bands: [
    { from: 1400, name: "Coder" },
    { from: 1600, name: "Expert" },
  ],
  history: RATED.map(([slug, after, rank, field], i) => ({
    kind: slug === "december-cup" ? "proctored" : "practice",
    slug,
    title: slug === "december-cup" ? "December Cup" : `Weekly ${10 + i}`,
    rank,
    field,
    before: RATED[i - 1]?.[1] ?? 1500,
    after,
    at: at((i === 4 ? -4 : i * 7 - 32) * DAY),
  })),
};
const AFTER = {
  kind: "practice",
  slug: "weekly-13",
  title: "Weekly 13",
  startsAt: at(-11 * DAY),
  endsAt: at(-11 * DAY + 90),
  minutes: 90,
  released: true,
  people: 180,
  took: true,
  problems: [
    { letter: "A", points: 100, title: "The lift", slug: "lift", difficulty: "easy", editorial: true, status: "solved", inContest: true },
    { letter: "B", points: 200, title: "The queue", slug: "queue", difficulty: "hard", editorial: false, status: null, inContest: false },
  ],
  runs: { closed: null, mine: [{ id: "r1", startedAt: at(-30), endsAt: at(60), finishedAt: null, scoring: "icpc", solved: 1, of: 2, penalty: 26, points: 100, place: null, problems: [{ letter: "A", minute: 6, wrong: 1 }, { letter: "B", minute: null, wrong: 0 }] }] },
};

let site = "";
let session = "";
test.beforeAll(async ({ baseURL }, info) => {
  ({ site, session } = await setupOnce(info, async () => {
    const contest = await seedContest(`${baseURL ?? "http://localhost:4173"}/api`, hashPassword, { preset: "standard" });
    const session = (await seedLearners(contest.org, 1, "Asha", hashPassword))[0]!.token;
    const { config, version } = await contest.owner.json<{ config: { features: Record<string, boolean> }; version: number }>("GET", "/practice-admin/learn-config");
    await contest.owner.json("PUT", "/practice-admin/learn-config", { config: { ...config, features: { ...config.features, contestRating: true, contestVirtual: true, contestOneList: true, contestShell: true } }, version });
    return { site: contest.site, session };
  }));
});

async function open(page: Page, path: string, theme: "dark" | "light", title: string) {
  await page.clock.setFixedTime(new Date(at(0)));
  await page.route("**/contest-list", (route) => route.fulfill({ json: LIST }));
  await page.route("**/contest-rating", (route) => route.fulfill({ json: RATING }));
  await page.route("**/contest-after/**", (route) => route.fulfill({ json: AFTER }));
  await page.addInitScript(([key, value, t]) => {
    localStorage.setItem(key!, value!);
    localStorage.setItem("parikshaa.learn.theme", t!);
  }, [`parikshaa.practice.${site}.session`, session, theme]);
  await page.goto(`/practice/${site}${path}?learn_v2=1`);
  await expect(page.getByRole("heading", { level: 1, name: title })).toBeVisible();
  await page.waitForLoadState("networkidle");
  await page.evaluate(() => document.fonts.ready);
  await page.mouse.move(0, 0);
}

for (const theme of ["dark", "light"] as const)
  for (const [width, height] of [[1440, 900], [390, 844]] as const)
    test.describe(`contests · ${width} · ${theme}`, () => {
      test.use({ viewport: { width, height }, colorScheme: theme });

      test("one list, with the learner's rating", async ({ page }) => {
        await open(page, "/contests", theme, "Contests");
        await expect(page.getByText("67 to Expert")).toBeVisible();
        await expectWhole(page, `contests-list-${width}-${theme}.png`);
      });

      test("a past contest against its clock", async ({ page }) => {
        await open(page, "/contest/practice/weekly-13", theme, "Weekly 13");
        await expect(page.getByRole("timer", { name: "Time left" })).toBeVisible();
        await expectWhole(page, `contests-after-${width}-${theme}.png`);
      });
    });
