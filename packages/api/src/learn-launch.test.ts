import type { PGlite } from "@electric-sql/pglite";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { DEFAULT_LEARN_CONFIG, LEARN_FEATURE_IDS, orgId, type OrgId } from "@parikshaa/core";
import { IdentityStore, LearnContestsStore, LearnLabsStore, LearnProjectsStore, LearnSettingsStore, LedgerStore, pgliteExecutor, PracticeStore } from "@parikshaa/store";
import { LAUNCH_FEATURES, LAUNCH_LEFT_OUT, LAUNCH_SCREENS, LAUNCH_WAITS, setLaunch, type LaunchDeps } from "./learn-launch.js";
import { LearnSettings } from "./learn-settings.js";
import { freshDatabase } from "./testing/harness.js";

/** Opening Learn on production as staging has it, and putting the switches back (learn-launch.ts). Runs as `parikshaa_app`. */
const A: OrgId = orgId("org-a");
let db: PGlite;
let settings: LearnSettings;
let deps: LaunchDeps;
/** What is live, by address. */
let live: string[];

beforeEach(async () => {
  db = await freshDatabase();
  const sql = pgliteExecutor(db);
  await new IdentityStore(sql).createOrganisation(A, "A");
  const practice = new PracticeStore(sql);
  await practice.saveSite({ orgId: A, slug: "learn", title: "Learn", welcome: "", open: true });
  await db.exec("SET ROLE parikshaa_app");
  settings = new LearnSettings({ store: new LearnSettingsStore(sql) });
  live = ["two-sum"];
  deps = {
    practice: { siteBySlug: (slug) => practice.siteBySlug(slug), problemBriefs: async () => live.map((slug) => ({ slug, published: !slug.endsWith("-draft") })) as never },
    settings, contests: new LearnContestsStore(sql), ledger: new LedgerStore(sql), labs: new LearnLabsStore(sql), projects: new LearnProjectsStore(sql), wait: async () => undefined, webJudge: true,
  };
});
afterEach(() => db.close());

const run = async (open: boolean, dryRun = false) => {
  const done = await setLaunch(deps, { site: "learn", open, dryRun });
  if (done.kind !== "done") throw new Error(done.kind);
  return done;
};
const on = async () => {
  const { config } = await settings.view(A);
  return new Set([...config.screens.filter((s) => s.state === "on").map((s) => s.id as string), ...Object.entries(config.features).filter(([, v]) => v).map(([id]) => id)]);
};

describe("opening Learn for the launch", () => {
  it("knows every switch: opened, waiting for content, on already, or left out with a reason", () => {
    const known = new Set<string>([...LAUNCH_SCREENS, ...LAUNCH_FEATURES, ...LAUNCH_WAITS.flatMap((w) => [...w.screens, ...w.features]), ...Object.keys(LAUNCH_LEFT_OUT)]);
    const already = new Set([...DEFAULT_LEARN_CONFIG.screens.filter((s) => s.state === "on").map((s) => s.id as string), ...LEARN_FEATURE_IDS.filter((id) => DEFAULT_LEARN_CONFIG.features[id])]);
    expect([...DEFAULT_LEARN_CONFIG.screens.map((s) => s.id as string), ...LEARN_FEATURE_IDS].filter((id) => !known.has(id) && !already.has(id))).toEqual([]);
    expect([...LAUNCH_SCREENS, ...LAUNCH_FEATURES].filter((id) => id in LAUNCH_LEFT_OUT)).toEqual([]);
  });

  it("writes nothing in a dry run, then opens what has content, and the rest on a later run", async () => {
    live.push("web-first-page-draft", "ml-nearest-shop");
    const dry = await run(true, true);
    expect([dry.changes.includes("screens.practice: off → on"), dry.empty]).toEqual([true, ["Web Problems", "FDE Problems", "LLD Problems", "HLD Problems", "Projects", "Labs"]]);
    expect((await settings.view(A)).version).toBe(0);

    await run(true);
    let open = await on();
    for (const id of ["practice", "ml", "battles", "battleChat", "verified", "leaderboard", "potd"]) expect(open.has(id), id).toBe(true);
    for (const id of ["web", "webStudio", "projects", "labs", "pricing", "termsPage", "privacyPage", "landing", "oneDevice"]) expect(open.has(id), id).toBe(false);

    live.push("web-first-page");
    expect((await run(true)).changes).toEqual(["screens.web: off → on", "features.webStudio: off → on"]);
    open = await on();
    expect(open.has("web") && open.has("webStudio")).toBe(true);
    expect((await run(true)).changes).toEqual([]);
  });

  it("leaves what the web judge judges closed while there is none", async () => {
    live.push("web-first-page", "ml-nearest-shop");
    deps = { ...deps, webJudge: false, projects: { projects: async () => [{}] as never } };
    const done = await run(true);
    expect(done.unjudged).toEqual(["Web Problems", "Projects"]);
    expect(done.empty).not.toContain("Web Problems");
    const open = await on();
    expect([open.has("ml"), open.has("web"), open.has("webStudio"), open.has("projects")]).toEqual([true, false, false, false]);
    deps = { ...deps, webJudge: true };
    expect((await run(true)).changes).toEqual(["screens.web: off → on", "features.webStudio: off → on", "features.projects: off → on"]);
  });

  it("gives every switch back as it was, after two openings too", async () => {
    await run(true);
    live.push("web-first-page");
    await run(true);
    await run(false);
    expect((await settings.view(A)).config).toEqual(DEFAULT_LEARN_CONFIG);
    expect(await setLaunch(deps, { site: "nowhere", open: true, dryRun: false })).toEqual({ kind: "no_site" });
  });
});
