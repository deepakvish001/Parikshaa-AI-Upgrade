import type { PGlite } from "@electric-sql/pglite";
import { afterEach, beforeEach, expect, it } from "vitest";
import { orgId, type OrgId } from "@parikshaa/core";
import { IdentityStore, LearnSettingsChanged, LearnSettingsStore, LedgerStore, pgliteExecutor, PracticeStore, staffScope } from "@parikshaa/store";
import { setProfilePage, type ProfileSwitchDeps } from "./learn-profile-switch.js";
import { LearnSettings } from "./learn-settings.js";
import { freshDatabase } from "./testing/harness.js";

/** The profile's page on and off for a site (learn-profile-switch.ts). Runs as `parikshaa_app`. */

const A: OrgId = orgId("org-a");
let db: PGlite;
let deps: ProfileSwitchDeps;
let ledger: LedgerStore;
beforeEach(async () => {
  db = await freshDatabase();
  const sql = pgliteExecutor(db);
  await new IdentityStore(sql).createOrganisation(A, "A");
  const practice = new PracticeStore(sql);
  await practice.saveSite({ orgId: A, slug: "demo", title: "Demo", welcome: "", open: true });
  await db.exec("SET ROLE parikshaa_app");
  ledger = new LedgerStore(sql);
  deps = { practice, settings: new LearnSettings({ store: new LearnSettingsStore(sql) }), ledger };
});
afterEach(() => db.close());
const run = (on: boolean, dryRun = false, over: Partial<ProfileSwitchDeps> = {}) => setProfilePage({ ...deps, ...over }, { site: "demo", on, dryRun });
const config = async () => (await deps.settings.view(A)).config;

it("says what it would do and writes nothing in a dry run; opens with three switches and closes with one, each once", async () => {
  const before = await config();
  const changes = ["screens.profile: off → on", "features.publicProfile: off → on", "features.profilePage: off → on"];
  expect(await run(true, true)).toEqual({ kind: "done", changes, siteOpen: true });
  expect(await config()).toEqual(before);
  expect(await run(true)).toMatchObject({ changes });
  expect(await run(true)).toMatchObject({ changes: [] });
  expect(await run(false)).toMatchObject({ changes: ["features.profilePage: on → off"] });
  expect((await config()).features).toEqual({ ...before.features, publicProfile: true });
  expect((await ledger.listAudit(staffScope(A))).map((a) => a.action).filter((a) => a.startsWith("learn.profile_page")).sort()).toEqual(["learn.profile_page_off", "learn.profile_page_on"]);
  expect(await setProfilePage(deps, { site: "nowhere", on: true, dryRun: false })).toEqual({ kind: "no_site" });
});

it("works it out again over settings somebody saved meanwhile", async () => {
  let first = true;
  const { settings } = deps;
  const busy: ProfileSwitchDeps["settings"] = {
    view: (org) => settings.view(org),
    save: async (org, next, version, by) => {
      if (first) {
        first = false;
        throw new LearnSettingsChanged(now.version + 1);
      }
      return settings.save(org, next, version, by);
    },
  };
  await run(true, false, { settings: busy });
  expect((await config()).features.profilePage).toBe(true);
});
