import type { PGlite } from "@electric-sql/pglite";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { DEFAULT_LEARN_CONFIG, LEARN_FEATURE_IDS, orgId, type LearnConfig, type OrgId } from "@parikshaa/core";
import { IdentityStore, LearnContestsStore, LearnSettingsStore, LedgerStore, pgliteExecutor, PracticeStore, staffScope } from "@parikshaa/store";
import { isReviewPlace, REVIEW_FEATURES, REVIEW_LEFT_OUT, REVIEW_SCREENS, setReview, type ReviewDeps } from "./learn-review.js";
import { LEARN_CONFIG_CACHE_MS, LearnSettings } from "./learn-settings.js";
import { freshDatabase } from "./testing/harness.js";

/** Opening staging's new pages for the owner and putting the switches back (learn-review.ts). Runs as `parikshaa_app`. */

const A: OrgId = orgId("org-a");
let db: PGlite;
let settings: LearnSettings;
let ledger: LedgerStore;
let deps: ReviewDeps;
let contests: LearnContestsStore;
let waited: number[];

beforeEach(async () => {
  db = await freshDatabase();
  const sql = pgliteExecutor(db);
  await new IdentityStore(sql).createOrganisation(A, "A");
  const practice = new PracticeStore(sql);
  await practice.saveSite({ orgId: A, slug: "demo", title: "Demo", welcome: "", open: true });
  await db.exec("SET ROLE parikshaa_app");
  settings = new LearnSettings({ store: new LearnSettingsStore(sql) });
  ledger = new LedgerStore(sql);
  waited = [];
  contests = new LearnContestsStore(sql);
  deps = { publicUrl: "https://staging.example.test", practice, settings, contests, ledger, wait: async (ms) => void waited.push(ms) };
});
afterEach(() => db.close());

const run = async (open: boolean, dryRun = false, over: Partial<ReviewDeps> = {}) => {
  const done = await setReview({ ...deps, ...over }, { site: "demo", open, dryRun });
  if (done.kind !== "done") throw new Error(done.kind);
  return done;
};
const config = async () => (await settings.view(A)).config;
const state = (c: LearnConfig, id: string) => c.screens.find((s) => s.id === id)!.state;
const edit = async (change: (c: LearnConfig) => LearnConfig) => {
  const { config: now, version } = await settings.view(A);
  await settings.save(A, change(now), version, "Olivia");
};

describe("opening for review", () => {
  it("runs on staging and this machine alone; any other address counts as production", async () => {
    expect(["https://staging.example.test", "https://demo.staging.example.test/x", "http://localhost:4173"].map(isReviewPlace)).toEqual([true, true, true]);
    expect(["https://www.example.test", "https://example.test/staging", "https://notstaging.test", "https://staging-old.test", "", "staging"].map(isReviewPlace)).toEqual([false, false, false, false, false, false]);
    expect(await setReview({ ...deps, publicUrl: "https://www.example.test" }, { site: "demo", open: true, dryRun: false })).toEqual({ kind: "not_staging" });
    expect(await setReview(deps, { site: "nowhere", open: true, dryRun: false })).toEqual({ kind: "no_site" });
    expect((await settings.view(A)).version).toBe(0);
  });

  it("knows every feature: opened, or left out with a reason", () => {
    expect(LEARN_FEATURE_IDS.filter((id) => !(REVIEW_FEATURES as readonly string[]).includes(id) && !(id in REVIEW_LEFT_OUT))).toEqual([]);
    expect([...REVIEW_SCREENS, ...REVIEW_FEATURES].filter((id) => id in REVIEW_LEFT_OUT)).toEqual([]);
  });

  it("says what it would do and writes nothing in a dry run; then turns on the new pages and nothing else, once", async () => {
    const dry = await run(true, true);
    expect(dry.changes).toEqual(expect.arrayContaining(["screens.plan: off → on", "features.leaderboard: off → on"]));
    expect([(await settings.view(A)).version, (await ledger.listAudit(staffScope(A))).length]).toEqual([0, 0]);

    expect((await run(true)).changes).toEqual(dry.changes);
    const open = await config();
    for (const id of REVIEW_SCREENS) expect(state(open, id), id).toBe("on");
    for (const id of REVIEW_FEATURES) expect(open.features[id], id).toBe(true);
    for (const id of ["pricing", "referral", "hall-of-fame"]) expect(state(open, id), id).toBe("off");
    expect(open.features.oneDevice).toBe(false);
    expect({ ...open, screens: [], features: {} }).toEqual({ ...DEFAULT_LEARN_CONFIG, screens: [], features: {} });
    const audit = await ledger.listAudit(staffScope(A));
    // What it is about to change, then that it did.
    expect(audit.map((a) => a.action).filter((a) => a.startsWith("learn.review")).sort()).toEqual(["learn.review_open_done", "learn.review_opened"]);
    expect(audit.find((a) => a.action === "learn.review_opened")).toMatchObject({ actorKind: "system", action: "learn.review_opened", target: "learn_review", detail: { via: "learn-review-cli", site: "demo" } });

    expect((await run(true)).changes).toEqual([]);
    expect((await settings.view(A)).version).toBe(1);
  });

  it("puts back exactly what was there, a page that was on or Soon too, and leaves other edits alone", async () => {
    await edit((c) => ({ ...c, screens: c.screens.map((s) => (s.id === "plan" ? { ...s, state: "soon", signIn: true } : s.id === "help" ? { ...s, state: "on" } : s)), features: { ...c.features, outageCard: true } }));
    const before = await config();
    await run(true);
    await edit((c) => ({ ...c, freezesPerMonth: 5 }));
    const close = await run(false);
    expect(close.changes).toContain("screens.plan: on → soon");
    expect(await config()).toEqual({ ...before, freezesPerMonth: 5 });
    // Closed: a second time gives nothing back, and what staff open now stays.
    await edit((c) => ({ ...c, features: { ...c.features, rewards: true } }));
    expect(await run(false)).toMatchObject({ changes: [], kept: [] });
    expect((await config()).features.rewards).toBe(true);
  });

  it("leaves a switch somebody changed after the opening, and says so; opened twice, the first word holds", async () => {
    await run(true);
    await edit((c) => ({ ...c, screens: c.screens.map((s) => (s.id === "notes" ? { ...s, state: "soon" } : s)), features: { ...c.features, discussion: false } }));
    expect((await run(true)).changes).toEqual(["screens.notes: soon → on", "features.discussion: off → on"]);
    await edit((c) => ({ ...c, screens: c.screens.map((s) => (s.id === "notes" ? { ...s, state: "soon" } : s)) }));
    expect((await run(false)).kept).toEqual(["screens.notes: soon"]);
    const after = await config();
    expect([state(after, "notes"), after.features.discussion, state(after, "plan")]).toEqual(["soon", false, "off"]);
  });

  it("opens contest ratings with rating by itself off, first, and gives that back last", async () => {
    const { title, lede, minField, rankCoins, version } = await contests.settings(A);
    await contests.saveSettings(A, { title: "Cups", lede, minField, rankCoins, autoRate: true }, version, "Olivia", new Date());
    const order: string[] = [];
    const seen: Partial<ReviewDeps> = {
      contests: { settings: (org) => contests.settings(org), saveSettings: (...args) => (order.push(`autoRate ${args[1].autoRate}`), contests.saveSettings(...args)) },
      settings: { view: (org) => settings.view(org), save: (...args) => (order.push(`rating ${(args[1] as LearnConfig).features.contestRating}`), settings.save(...args)) },
    };
    expect((await run(true, false, seen)).changes).toContain("contests.autoRate: on → off");
    expect(await contests.settings(A)).toMatchObject({ title: "Cups", autoRate: false });
    await run(false, false, seen);
    expect(await contests.settings(A)).toMatchObject({ title: "Cups", autoRate: true });
    expect(order).toEqual(["autoRate false", "rating true", "rating false", "autoRate true"]);
    // Not before every server has seen that the rating is closed.
    expect(waited).toEqual([LEARN_CONFIG_CACHE_MS + 5_000]);
    expect(title).not.toBe("Cups");
  });

  it("reads again when someone saves at the same moment, and loses neither", async () => {
    let raced = false;
    const racing: ReviewDeps["settings"] = {
      view: (org) => settings.view(org),
      save: async (...args) => {
        if (!raced) {
          raced = true;
          // Staff touch a switch the command is about to open, too.
          await edit((c) => ({ ...c, freezesPerMonth: 7, screens: c.screens.map((s) => (s.id === "plan" ? { ...s, state: "soon" } : s)) }));
        }
        return settings.save(...args);
      },
    };
    await run(true, false, { settings: racing });
    const open = await config();
    expect([open.freezesPerMonth, state(open, "plan")]).toEqual([7, "on"]);
    await run(false);
    // What stood when it did open: My plan as staff had just set it, not as the refused try had read it.
    expect(await config()).toEqual({ ...DEFAULT_LEARN_CONFIG, freezesPerMonth: 7, screens: DEFAULT_LEARN_CONFIG.screens.map((s) => (s.id === "plan" ? { ...s, state: "soon" } : s)) });
  });
});
