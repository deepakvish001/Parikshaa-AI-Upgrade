import { mkdirSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { expect, type Page, type TestInfo } from "@playwright/test";
import { test } from "./kept-assets.js";
import { api, asked, BASE, fetchIn, finding, metric, onSite, sample, SITE } from "./lib.js";
import { learner, post, signInPage } from "./learner.js";
import { Challenged, isChallenge, unlessChallenged, visit } from "./visit.js";

/**
 * T5, the pages TP2 to TP8 built (docs/learn/launch/TUF-PARITY-PLAN.md §2), each visited once as a signed-in learner and only read
 * (visit.ts says what is looked for), at 1440 and 390 px. A page whose screen or feature is off on the site is
 * "waiting" (skipped), so the tier follows what the owner has opened.
 *
 * Signed in as the learner the environment gives (STAGING_LEARNER_EMAIL and _PASSWORD), else as a new one, which only
 * STAGING_T3=1 allows to be made. One page at a time, STAGING_PACE_MS apart (default 4 s; none on this machine): the
 * host's firewall stops visits that come fast. When it does, that visit says so in its own words and the rest are not
 * tried.
 */
interface Listed {
  readonly path: string;
  /** The tab's name for it (web/src/learn/screens.ts). */
  readonly name: string;
  readonly screen: string;
  readonly feature?: string;
}
const page = (screen: string, name: string, below: { readonly path?: string; readonly feature?: string } = {}): Listed => ({ path: below.path ?? screen, name, screen, ...(below.feature === undefined ? {} : { feature: below.feature }) });
const PAGES: readonly Listed[] = [
  page("aaj", "Today"),
  page("practice", "DSA Problems"),
  page("ml", "ML Problems"),
  page("web", "Web Problems"),
  page("plan", "My Prep"),
  page("plan", "My Prep", { path: "plan/new", feature: "planWizard" }),
  page("achievements", "Achievements"),
  page("achievements", "Achievements", { path: "achievements/rewards", feature: "rewards" }),
  page("achievements", "Achievements", { path: "achievements/rewards/coins", feature: "rewards" }),
  page("leaderboard", "Leaderboard", { feature: "leaderboard" }),
  page("aptitude", "Aptitude"),
  page("contests", "Contests"),
  page("interview", "Mock Interview"),
  page("roadmap", "Roadmap"),
  page("build", "Projects"),
  page("revision", "Revision"),
  page("potd", "Problem of the day"),
  page("sql", "SQL"),
  page("study-plans", "Study Plans"),
  page("ai-track", "Work with AI"),
  ...["drill/first-index", "reading", "course", "rounds", "report"].map((sub) => page("ai-track", "Work with AI", { path: `ai-track/${sub}` })),
  page("ai-track", "Ask for one change at a time", { path: "ai-track/lessons/one-thing" }),
  page("ai-track", "Canteen Queue", { path: "ai-track/labs/canteen" }),
  page("companies", "Companies"),
  page("experiences", "Interview experiences"),
  page("profile", "Profile"),
  page("core-cs", "Core CS"),
  page("blog", "Articles"),
  page("ide", "Code editor"),
  page("saved-code", "Saved code"),
  page("lists", "My lists"),
  page("notes", "Notes"),
  page("posts", "My posts"),
  page("reports", "My reports"),
  page("account", "Settings"),
  page("help", "Help"),
  page("hall-of-fame", "Hall of fame"),
  page("pricing", "Plans"),
  page("referral", "Refer a friend"),
];

const local = ["localhost", "127.0.0.1"].includes(new URL(BASE).hostname);
const PACE_MS = Number.parseInt(process.env["STAGING_PACE_MS"] || (local ? "0" : "4000"), 10);
const given = (process.env["STAGING_LEARNER_EMAIL"] ?? "") !== "" && (process.env["STAGING_LEARNER_PASSWORD"] ?? "") !== "";

test.describe.configure({ retries: 0 });
test.skip(!given && !asked("STAGING_T3"), "waiting: signs in as a learner. Set STAGING_LEARNER_EMAIL and STAGING_LEARNER_PASSWORD, or STAGING_T3=1 to make one");

/** The host stopped a visit of this run: a folder in the run's own output, for the run, not the worker, which a failed test ends. */
const STOPPED = `host-stopped-${process.ppid}`;
const wasStopped = (info: TestInfo): boolean => {
  mkdirSync(info.project.outputDir, { recursive: true });
  return readdirSync(info.project.outputDir).includes(STOPPED);
};

interface Config {
  readonly screens: readonly { readonly id: string; readonly state: string }[];
  readonly features: Readonly<Record<string, boolean>>;
}
let config: Config | null = null;
async function settings(p: Page): Promise<Config> {
  const got = await fetchIn(p, api("/learn-config"));
  expect(got.status, "Learn's settings").toBe(200);
  return (config ??= JSON.parse(got.text) as Config);
}

for (const target of PAGES) {
  test(`${target.path}: opens, whole, at 1440 and 390 px`, async ({ page: p }, info) => {
    test.skip(wasStopped(info), "not tried: the host's firewall stopped an earlier visit of this run");
    await p.waitForTimeout(PACE_MS);
    try {
      const me = await unlessChallenged(p, async () => {
        // The cheapest page of the site, to ask from: once, and never asked again to get past the host (lib.ts `onSite` waits for it).
        const first = await p.goto(`${BASE}/api/health`);
        if (first === null || !isChallenge(first)) expect(first?.status(), "the site answers").toBe(200);
        const { screens, features } = config ?? (await settings(p));
        const open = screens.find((s) => s.id === target.screen)?.state === "on" && (target.feature === undefined || features[target.feature] === true);
        test.skip(!open, `waiting: ${target.feature ?? target.screen} is off on ${SITE}`);
        return learner(p, "pages");
      });
      await signInPage(p, me.token);
      // Staging's build opens Learn by itself; one made on this machine asks for it (web/src/learn/flag.ts).
      if (local) await p.addInitScript(() => localStorage.setItem("parikshaa.flag.learn_v2", "1"));
      const { faults, loadMs } = await visit(p, { url: `${BASE}/practice/${SITE}/${target.path}`, name: target.name, widths: [1440, 390] });
      metric("learn.loadMs", loadMs, info);
      await info.attach(`${target.path.replaceAll("/", "-")}-390.jpg`, { body: await p.screenshot({ type: "jpeg", quality: 60 }), contentType: "image/jpeg" });
      for (const [what, list] of Object.entries(faults)) {
        if (list.length > 0) finding(`${target.path}, ${what}:\n${sample([...list], 8)}`, info);
        expect.soft(list, what).toEqual([]);
      }
    } catch (error) {
      if (error instanceof Challenged) {
        mkdirSync(join(info.project.outputDir, STOPPED), { recursive: true });
        finding(error.message, info);
      }
      throw error;
    }
  });
}

/** Work with AI runs the learner's own code: a drill to its end and a lab's tests, by the site's judge, as a learner made for it. */
test("ai-track: a drill is proved and fixed, and a ticket's change is tried, by the judge", async ({ page: p }, info) => {
  test.skip(!asked("STAGING_T3"), "waiting: writes as a new learner. Set STAGING_T3=1");
  test.skip(wasStopped(info), "not tried: the host's firewall stopped an earlier visit of this run");
  await onSite(p);
  const { screens } = config ?? (await settings(p));
  test.skip(screens.find((s) => s.id === "ai-track")?.state !== "on", `waiting: ai-track is off on ${SITE}`);
  const me = await learner(p, "ai-work");
  const send = async (path: string, body: object) => {
    const got = await post(p, `/ai-work/${path}`, me.token, body);
    expect(got.status, `${path} ${JSON.stringify(body)}: ${got.text.slice(0, 200)}`).toBe(200);
    return JSON.parse(got.text) as unknown;
  };

  const drill = async (body: object) => ((await send("drills/first-index", body)) as { drill: { step: string; proof: object | null } }).drill;
  expect(await drill({ do: "pick", line: 3 })).toMatchObject({ step: "prove" });
  expect(await drill({ do: "prove", args: ["[5]", "5"] })).toMatchObject({ step: "fix", proof: { got: "-1", want: "0" } });
  expect(await drill({ do: "fix", line: "  while (lo <= hi) {" })).toMatchObject({ step: "done" });

  interface Lab {
    readonly results: readonly { readonly ok: boolean | null }[];
    readonly messages: readonly { readonly change?: { readonly file: string } | null }[];
  }
  const lab = async (body: object) => (await send("labs/canteen", body)) as Lab;
  const run = async () => (await lab({ do: "run" })).results.filter((r) => r.ok).length;
  await lab({ do: "plan", checks: { "T-101": "3 samosas and 1 tea cost 48.30", "T-102": "The same order sent 2 times is saved once", "T-103": "07:30 UTC shows 1:00 pm" }, not: "Old bills", risk: "" });
  const before = await run();
  metric("ai-work.lab.red", before, info);
  expect(before).toBeLessThan(9);
  // The helper's first change for this ticket is almost right, its second is right.
  for (const text of ["Fix T-101 in bill.js: 3 samosas and 1 tea must cost 48.30", "T-101 is still red"]) {
    expect((await lab({ do: "ask", text })).messages.at(-1)?.change).toMatchObject({ file: "bill.js" });
    await lab({ do: "decide", yes: true, why: "It meets my check" });
  }
  expect(await run(), "the right change turns the ticket's tests green").toBeGreaterThan(before);
});
