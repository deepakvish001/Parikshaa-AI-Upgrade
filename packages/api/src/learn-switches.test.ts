import type { PGlite } from "@electric-sql/pglite";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { orgId } from "@parikshaa/core";
import { IdentityStore, LearnSettingsChanged, LearnSettingsStore, LedgerStore, pgliteExecutor, PracticeStore, staffScope } from "@parikshaa/store";
import { LearnSettings } from "./learn-settings.js";
import { setSwitches, type SwitchDeps, type SwitchInput } from "./learn-switches.js";
import { freshDatabase } from "./testing/harness.js";

/** A page and its feature on and off together, as learn-proof-cli.ts does it. Runs as `parikshaa_app`. */
const A = orgId("org-a");
let db: PGlite;
let deps: SwitchDeps & { readonly settings: LearnSettings; readonly ledger: LedgerStore };
let proof: Omit<SwitchInput, "on" | "dryRun">;
beforeEach(async () => {
  db = await freshDatabase();
  const sql = pgliteExecutor(db);
  await new IdentityStore(sql).createOrganisation(A, "A");
  const practice = new PracticeStore(sql);
  await practice.saveSite({ orgId: A, slug: "demo", title: "Demo", welcome: "", open: true });
  await db.exec("SET ROLE parikshaa_app");
  deps = { settings: new LearnSettings({ store: new LearnSettingsStore(sql) }), ledger: new LedgerStore(sql) };
  proof = { site: (await practice.siteBySlug("demo"))!, screen: "pramaan", features: ["verified"], by: "learn-proof-cli", action: "learn.proof_on" };
});
afterEach(() => db.close());

describe("Verified and its page", () => {
  it("are said in a dry run, turned on once, together, and off again as they were", async () => {
    const before = (await deps.settings.view(A)).config;
    expect(await setSwitches(deps, { ...proof, on: true, dryRun: true })).toEqual(["screens.pramaan: off → on", "features.verified: off → on"]);
    expect((await deps.settings.view(A)).config).toEqual(before);
    await setSwitches(deps, { ...proof, on: true, dryRun: false });
    const on = (await deps.settings.view(A)).config;
    expect([on.features.verified, on.screens.find((s) => s.id === "pramaan")!.state]).toEqual([true, "on"]);
    expect(await setSwitches(deps, { ...proof, on: true, dryRun: false })).toEqual([]);
    await setSwitches(deps, { ...proof, on: false, dryRun: false, action: "learn.proof_off" });
    expect((await deps.settings.view(A)).config).toEqual(before);
    expect((await deps.ledger.listAudit(staffScope(A))).map((a) => a.action).filter((a) => a.startsWith("learn.proof")).sort()).toEqual(["learn.proof_off", "learn.proof_on"]);
  });

  it("are worked out again when somebody saved the settings meanwhile", async () => {
    let first = true;
    const settings = {
      view: (org: typeof A) => deps.settings.view(org),
      save: (...args: Parameters<LearnSettings["save"]>) => {
        if (!first) return deps.settings.save(...args);
        first = false;
        return Promise.reject(new LearnSettingsChanged(1));
      },
    };
    expect(await setSwitches({ ...deps, settings }, { ...proof, on: true, dryRun: false })).toHaveLength(2);
    expect((await deps.settings.view(A)).config.features.verified).toBe(true);
  });
});
