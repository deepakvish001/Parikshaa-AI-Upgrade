import type { PGlite } from "@electric-sql/pglite";
import { afterAll, beforeAll, expect, it } from "vitest";
import { orgId } from "@parikshaa/core";
import { IdentityStore, LearnSettingsChanged, LearnSettingsStore, LedgerStore, pgliteExecutor, PracticeStore, staffScope } from "@parikshaa/store";
import { setContestChecks, type ChecksSwitchDeps } from "./contest-checks-switch.js";
import { setFeature } from "./feature-switch.js";
import { LearnSettings } from "./learn-settings.js";
import { freshDatabase } from "./testing/harness.js";

/** The contest wizard's own checks, on and off for a site from the operator's command (contest-checks-switch.ts). */

const A = orgId("org-a");
let db: PGlite;
let deps: ChecksSwitchDeps & { settings: LearnSettings; ledger: LedgerStore };

beforeAll(async () => {
  db = await freshDatabase();
  const sql = pgliteExecutor(db);
  await new IdentityStore(sql).createOrganisation(A, "A");
  const practice = new PracticeStore(sql);
  await practice.saveSite({ orgId: A, slug: "demo", title: "Demo", welcome: "", open: true });
  await db.exec("SET ROLE parikshaa_app");
  deps = { practice, settings: new LearnSettings({ store: new LearnSettingsStore(sql) }), ledger: new LedgerStore(sql) };
});
afterAll(() => db.close());

it("is off until turned on; a dry run writes nothing, a second run changes nothing, and each change is on the record", async () => {
  const on = async () => (await deps.settings.view(A)).config.features.contestChecks;
  const before = (await deps.settings.view(A)).config;
  expect(before.features.contestChecks).toBe(false);
  expect(await setContestChecks(deps, { site: "demo", on: true, dryRun: true })).toEqual({ kind: "done", changed: true, dryRun: true });
  expect(await on()).toBe(false);
  // Someone saves the settings in between: theirs are kept.
  let met = 0;
  const settings: ChecksSwitchDeps["settings"] = {
    view: (id) => deps.settings.view(id),
    save: (...args) => {
      if (met++ === 0) throw new LearnSettingsChanged(1);
      return deps.settings.save(...args);
    },
  };
  expect(await setContestChecks({ ...deps, settings }, { site: "demo", on: true, dryRun: false })).toMatchObject({ changed: true });
  expect((await deps.settings.view(A)).config).toEqual({ ...before, features: { ...before.features, contestChecks: true } });
  expect(await setContestChecks(deps, { site: "demo", on: true, dryRun: false })).toMatchObject({ changed: false });
  await setContestChecks(deps, { site: "demo", on: false, dryRun: false });
  expect(await on()).toBe(false);
  expect((await deps.ledger.listAudit(staffScope(A))).map((a) => a.action).filter((a) => a.startsWith("learn.contest_checks")).sort()).toEqual(["learn.contest_checks_off", "learn.contest_checks_on"]);
  expect(await setContestChecks(deps, { site: "nowhere", on: true, dryRun: false })).toEqual({ kind: "no_site" });
});

it("turns Projects on the same way, and nothing else with it", async () => {
  const PROJECTS = { feature: "projects", action: "learn.projects", by: "learn-projects-cli" } as const;
  const before = (await deps.settings.view(A)).config;
  expect(await setFeature(deps, PROJECTS, { site: "demo", on: true, dryRun: true })).toEqual({ kind: "done", changed: true, dryRun: true });
  expect((await deps.settings.view(A)).config).toEqual(before);
  await setFeature(deps, PROJECTS, { site: "demo", on: true, dryRun: false });
  expect((await deps.settings.view(A)).config).toEqual({ ...before, features: { ...before.features, projects: true } });
  await setFeature(deps, PROJECTS, { site: "demo", on: false, dryRun: false });
  expect((await deps.settings.view(A)).config).toEqual(before);
  expect((await deps.ledger.listAudit(staffScope(A))).filter((a) => a.action.startsWith("learn.projects")).map((a) => [a.action, a.target]).sort()).toEqual([["learn.projects_off", "projects"], ["learn.projects_on", "projects"]]);
});
