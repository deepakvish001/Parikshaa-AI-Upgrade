import type { LearnConfig, LearnFeatureId } from "@parikshaa/core";
import { LearnSettingsChanged, staffScope, type LedgerStore, type PracticeStore } from "@parikshaa/store";
import type { LearnSettings } from "./learn-settings.js";

/**
 * The profile's page at `/u/<username>` and its share card, on or off for a practice site (learn-profile-page-cli.ts),
 * without a sign-in to the console. On takes three switches, in one save: the Profile screen, `publicProfile` (learners may
 * open theirs) and `profilePage`. Off takes the last alone, which closes every such page at once and leaves the rest as it
 * was before there were any. Nobody's profile is opened by this: each stays private until its owner opens it. A second run
 * changes nothing; each change is in the audit log.
 */

const BY = "learn-profile-page-cli";
const TRIES = 4;
const ON: readonly LearnFeatureId[] = ["publicProfile", "profilePage"];

export type ProfileSwitchOutcome = { readonly kind: "no_site" } | { readonly kind: "done"; readonly changes: readonly string[]; readonly siteOpen: boolean };

export interface ProfileSwitchDeps {
  readonly practice: Pick<PracticeStore, "siteBySlug">;
  readonly settings: Pick<LearnSettings, "view" | "save">;
  readonly ledger: Pick<LedgerStore, "appendAudit">;
}

export async function setProfilePage(deps: ProfileSwitchDeps, input: { readonly site: string; readonly on: boolean; readonly dryRun: boolean }): Promise<ProfileSwitchOutcome> {
  const site = await deps.practice.siteBySlug(input.site.trim());
  if (site === null) return { kind: "no_site" };
  for (let i = 1; ; i++) {
    const { config, version } = await deps.settings.view(site.orgId);
    const next: LearnConfig = input.on
      ? { ...config, screens: config.screens.map((s) => (s.id === "profile" ? { ...s, state: "on" } : s)), features: { ...config.features, ...Object.fromEntries(ON.map((id) => [id, true])) } }
      : { ...config, features: { ...config.features, profilePage: false } };
    const was = config.screens.find((s) => s.id === "profile")!.state;
    const changes = [
      ...(input.on && was !== "on" ? [`screens.profile: ${was} → on`] : []),
      ...ON.filter((id) => config.features[id] !== next.features[id]).map((id) => `features.${id}: ${config.features[id] ? "on" : "off"} → ${next.features[id] ? "on" : "off"}`),
    ];
    if (!input.dryRun && changes.length > 0) {
      try {
        await deps.settings.save(site.orgId, next, version, BY);
      } catch (error) {
        // Someone saved the settings meanwhile: read theirs and work it out again.
        if (error instanceof LearnSettingsChanged && i < TRIES) continue;
        throw error;
      }
      await deps.ledger.appendAudit(staffScope(site.orgId), { actorKind: "system", actorId: null, action: input.on ? "learn.profile_page_on" : "learn.profile_page_off", target: "profilePage", detail: { by: "operator", via: BY, site: site.slug, changed: changes } });
    }
    return { kind: "done", changes, siteOpen: site.open };
  }
}
