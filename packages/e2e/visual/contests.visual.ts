import { expect, test, type Page } from "@playwright/test";
import { hashPassword } from "@parikshaa/api/passwords";
import { connect } from "@parikshaa/store";
import { seedContest, seedLearners } from "../src/contest-seed.js";
import { ownerUrl } from "../src/database.js";
import { DRY_RUN_KEY, DRY_RUN_SUMMARY, dryRunDoc } from "../tests/dry-run-doc.js";
import { setupOnce } from "./setup-once.js";
import { expectWhole } from "./whole.js";

/**
 * TP6 lane F's pages, each at 1440 and 390 px, dark and light: contests in one list with the learner's rating, a past
 * contest with a clock running, that clock on one of its problems' pages, and a released editorial with its dry run.
 * What they show is fixed here, so no date or name in the pictures moves; what the server answers is contest-after.spec's.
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
/** The same with a round on now, three to come and one by invitation. */
const LIVE_LIST = {
  ...LIST,
  contests: [
    listed({ slug: "weekend-9", title: "Weekend Round 9", when: "live", startsAt: at(-49), endsAt: at(71), problems: 6, people: 312, resultsOut: false, mine: "registered", after: { released: false, practice: false } }),
    listed({ slug: "new-year-cup", title: "New Year Cup", when: "upcoming", startsAt: at(4 * DAY), endsAt: at(4 * DAY + 90), problems: 5, people: 41, resultsOut: false, after: { released: false, practice: false } }),
    listed({ slug: "college-round", title: "College round", when: "upcoming", startsAt: at(9 * DAY), endsAt: at(9 * DAY + 120), problems: 6, people: 12, rated: false, invited: true, resultsOut: false, mine: "registered", after: { released: false, practice: false } }),
    listed({ slug: "weekly-14", title: "Weekly 14", kind: "practice", preset: null, when: "upcoming", startsAt: at(15 * DAY), endsAt: at(15 * DAY + 300), problems: 12, people: null, resultsOut: false, after: { released: false, practice: false } }),
    ...LIST.contests,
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

const EDITORIAL = { letter: "A", slug: "lift", title: "The lift", editorial: `Walk in from both ends.\n\n[[visual:${DRY_RUN_KEY}]]\n\nEach step throws one value away.`, visuals: [DRY_RUN_SUMMARY], media: [], textLanguage: "en", textLanguages: ["en", "hi-Latn"] };

let site = "";
let session = "";
let problem = { slug: "", title: "" };
test.beforeAll(async ({ baseURL }, info) => {
  ({ site, session, problem } = await setupOnce(info, async () => {
    const contest = await seedContest(`${baseURL ?? "http://localhost:4173"}/api`, hashPassword, { preset: "standard" });
    const session = (await seedLearners(contest.org, 1, "Asha", hashPassword))[0]!.token;
    const { config, version } = await contest.owner.json<{ config: { features: Record<string, boolean> }; version: number }>("GET", "/practice-admin/learn-config");
    await contest.owner.json("PUT", "/practice-admin/learn-config", { config: { ...config, features: { ...config.features, contestRating: true, contestVirtual: true, contestOneList: true, contestShell: true } }, version });
    // In practice, so its page opens.
    const sql = connect(ownerUrl, { max: 1 });
    await sql.query(`UPDATE practice_problems SET published = true WHERE org_id = $1`, [contest.org]).finally(() => sql.end());
    const { problems } = await contest.owner.json<{ problems: { slug: string; title: string }[] }>("GET", "/practice-admin/problems");
    return { site: contest.site, session, problem: { slug: problems[0]!.slug, title: problems[0]!.title } };
  }));
});

async function open(page: Page, path: string, theme: "dark" | "light", title: string, after: object = {}, list: object = LIST) {
  await page.clock.setFixedTime(new Date(at(0)));
  await page.route("**/contest-list", (route) => route.fulfill({ json: list }));
  await page.route("**/contest-rating", (route) => route.fulfill({ json: RATING }));
  await page.route("**/contest-after/**", (route) => {
    const { pathname } = new URL(route.request().url());
    return route.fulfill({ json: pathname.includes("/visuals/") ? dryRunDoc() : pathname.includes("/editorials/") ? EDITORIAL : { ...AFTER, ...after } });
  });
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
        await expect(page.getByText("Coder. 67 more to Expert.")).toBeVisible();
        await expectWhole(page, `contests-list-${width}-${theme}.png`);
      });

      test("a round on now, and what is next", async ({ page }) => {
        await open(page, "/contests", theme, "Contests", {}, LIVE_LIST);
        await expect(page.getByRole("timer", { name: "Time left" })).toHaveText("01:11:00");
        await expectWhole(page, `contests-live-${width}-${theme}.png`);
      });

      test("a past contest against its clock", async ({ page }) => {
        await open(page, "/contest/practice/weekly-13", theme, "Weekly 13");
        await expect(page.getByRole("timer", { name: "Time left" })).toBeVisible();
        await expectWhole(page, `contests-after-${width}-${theme}.png`);
      });

      test("its clock on a problem's page", async ({ page }) => {
        await page.route(/\/api\/practice\/[a-z0-9-]+\/problems\/[a-z0-9-]+\?/, async (route) => {
          const answer = await route.fetch();
          const run = { id: "r1", kind: "practice", slug: "weekly-13", title: "Weekly 13", letter: "B", endsAt: at(41), now: at(0) };
          await route.fulfill({ response: answer, json: { ...((await answer.json()) as object), run } });
        });
        await open(page, `/problems/${problem.slug}`, theme, problem.title);
        const clock = page.getByRole("region", { name: "Your contest clock" });
        await expect(clock.getByRole("timer")).toHaveText("41:00");
        await expectWhole(clock, `contests-run-clock-${width}-${theme}.png`);
      });

      test("a released editorial", async ({ page }) => {
        await open(page, "/contest/practice/weekly-13", theme, "Weekly 13", { runs: { closed: null, mine: [] } });
        await page.getByRole("button", { name: "Editorial of A" }).click();
        const editorial = page.getByRole("region", { name: "Editorial of A" });
        await editorial.scrollIntoViewIfNeeded();
        await expect(editorial.getByRole("group", { name: /Two pointers on a = / })).toBeVisible();
        await expectWhole(editorial, `contests-editorial-${width}-${theme}.png`);
      });
    });
