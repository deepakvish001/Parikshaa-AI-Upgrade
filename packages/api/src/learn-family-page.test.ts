import type { PGlite } from "@electric-sql/pglite";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { orgId, type LearnConfig, type OrgId, type OwnFamily } from "@parikshaa/core";
import { IdentityStore, LearnSettingsChanged, LearnSettingsStore, LedgerStore, pgliteExecutor, PracticeStore, staffScope } from "@parikshaa/store";
import { setFamilyPage, type FamilyPageDeps } from "./learn-family-page.js";
import { LearnSettings } from "./learn-settings.js";
import { freshDatabase } from "./testing/harness.js";

/** ML Problems, Web Problems, FDE Problems, LLD Problems and HLD Problems on and off for a site (learn-family-page.ts). Runs as `parikshaa_app`. */

const A: OrgId = orgId("org-a");
let db: PGlite;
let settings: LearnSettings;
let ledger: LedgerStore;
let deps: FamilyPageDeps;

const brief = (slug: string, published = true) => ({ id: slug, slug, published }) as never;
beforeEach(async () => {
  db = await freshDatabase();
  const sql = pgliteExecutor(db);
  await new IdentityStore(sql).createOrganisation(A, "A");
  const practice = new PracticeStore(sql);
  await practice.saveSite({ orgId: A, slug: "demo", title: "Demo", welcome: "", open: true });
  await db.exec("SET ROLE parikshaa_app");
  settings = new LearnSettings({ store: new LearnSettingsStore(sql) });
  ledger = new LedgerStore(sql);
  deps = { practice: { siteBySlug: (slug) => practice.siteBySlug(slug), problemBriefs: async () => [brief("two-sum"), brief("ml-one-neuron"), brief("ml-draft", false), brief("web-tea-bill-split"), brief("fde-courier-says-wait"), brief("lld-parking-lot"), brief("hld-short-links")] }, settings, ledger };
});
afterEach(() => db.close());

const run = (family: OwnFamily, on: boolean, dryRun = false, over: Partial<FamilyPageDeps> = {}) => setFamilyPage({ ...deps, ...over }, { site: "demo", family, on, dryRun });
const config = async (): Promise<LearnConfig> => (await settings.view(A)).config;
const screen = (c: LearnConfig, id: string) => c.screens.find((s) => s.id === id)!.state;

describe("a family's page", () => {
  it("says what it would do and writes nothing in a dry run; then turns that page on alone, once, and off again", async () => {
    const before = await config();
    expect(await run("ml", true, true)).toEqual({ kind: "done", changes: ["screens.ml: off → on"], live: 1, dryRun: true, siteOpen: true });
    expect(await config()).toEqual(before);
    await run("ml", true);
    const on = await config();
    expect(on).toEqual({ ...before, screens: before.screens.map((s) => (s.id === "ml" ? { ...s, state: "on" } : s)) });
    expect(await run("ml", true)).toMatchObject({ changes: [] });
    await run("ml", false);
    expect(await config()).toEqual(before);
    expect((await ledger.listAudit(staffScope(A))).map((a) => a.action).filter((a) => a.startsWith("learn.family")).sort()).toEqual(["learn.family_page_off", "learn.family_page_on"]);
  });

  it("turns Web Problems and the switch its problems hang on together, whichever of the two was on", async () => {
    expect(await run("web", true)).toMatchObject({ changes: ["screens.web: off → on", "features.webStudio: off → on"] });
    expect([screen(await config(), "web"), (await config()).features.webStudio, screen(await config(), "ml")]).toEqual(["on", true, "off"]);
    const { config: now, version } = await settings.view(A);
    await settings.save(A, { ...now, features: { ...now.features, webStudio: false } }, version, "Olivia");
    expect(await run("web", true)).toMatchObject({ changes: ["features.webStudio: off → on"] });
    await run("web", false);
    expect([screen(await config(), "web"), (await config()).features.webStudio]).toEqual(["off", false]);
  });

  it("turns FDE Problems on with its page alone: its servers wait for the web problems' own switch", async () => {
    expect(await run("fde", true)).toMatchObject({ changes: ["screens.fde: off → on"], live: 1 });
    expect((await config()).features.webStudio).toBe(false);
  });

  it.each(["lld", "hld"] as const)("turns %s Problems on with its page alone", async (family) => {
    const before = await config();
    expect(await run(family, true)).toMatchObject({ changes: [`screens.${family}: off → on`], live: 1 });
    expect(await config()).toEqual({ ...before, screens: before.screens.map((s) => (s.id === family ? { ...s, state: "on" } : s)) });
  });

  it("does not open an empty page, but closes one; and knows no site it was not given", async () => {
    const none = { practice: { ...deps.practice, problemBriefs: async () => [brief("two-sum"), brief("ml-draft", false)] } };
    expect(await run("ml", true, false, none)).toEqual({ kind: "empty" });
    expect(screen(await config(), "ml")).toBe("off");
    expect(await run("ml", false, false, none)).toMatchObject({ kind: "done", changes: [], live: 0 });
    expect(await setFamilyPage(deps, { site: "nowhere", family: "ml", on: true, dryRun: false })).toEqual({ kind: "no_site" });
  });

  it("works it out again over settings somebody saved meanwhile", async () => {
    let first = true;
    const busy: FamilyPageDeps["settings"] = {
      view: (org) => settings.view(org),
      save: async (org, next, version, by) => {
        if (first) {
          first = false;
          const now = await settings.view(org);
          await settings.save(org, { ...now.config, freezesPerMonth: 5 }, now.version, "Olivia");
          throw new LearnSettingsChanged(now.version + 1);
        }
        return settings.save(org, next, version, by);
      },
    };
    await run("ml", true, false, { settings: busy });
    expect([screen(await config(), "ml"), (await config()).freezesPerMonth]).toEqual(["on", 5]);
  });
});
