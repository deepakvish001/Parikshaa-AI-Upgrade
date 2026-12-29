import type { LearnFeatureId } from "@parikshaa/core";
import { LearnSettingsChanged, staffScope, type LedgerStore, type PracticeStore } from "@parikshaa/store";
import type { LearnSettings } from "./learn-settings.js";

/**
 * One of a site's Learn switches on or off from an operator's command, without a sign-in to the console
 * (contest-checks-cli.ts, learn-projects-cli.ts). It goes through Learn's settings as the console's page does, naming the
 * version read; a second run changes nothing; each change is in the audit log, as `<action>_on` or `<action>_off`.
 */
const TRIES = 4;

export type FeatureSwitchOutcome = { readonly kind: "no_site" } | { readonly kind: "done"; readonly changed: boolean; readonly dryRun: boolean };

export interface FeatureSwitchDeps {
  readonly practice: Pick<PracticeStore, "siteBySlug">;
  readonly settings: Pick<LearnSettings, "view" | "save">;
  readonly ledger: Pick<LedgerStore, "appendAudit">;
}

export async function setFeature(
  deps: FeatureSwitchDeps,
  { feature, action, by }: { readonly feature: LearnFeatureId; readonly action: string; readonly by: string },
  input: { readonly site: string; readonly on: boolean; readonly dryRun: boolean },
): Promise<FeatureSwitchOutcome> {
  const site = await deps.practice.siteBySlug(input.site.trim());
  if (site === null) return { kind: "no_site" };
  for (let i = 1; ; i++) {
    const { config, version } = await deps.settings.view(site.orgId);
    const changed = config.features[feature] !== input.on;
    if (!changed || input.dryRun) return { kind: "done", changed, dryRun: input.dryRun };
    try {
      await deps.settings.save(site.orgId, { ...config, features: { ...config.features, [feature]: input.on } }, version, by);
    } catch (error) {
      // Someone saved the settings meanwhile: read theirs and work it out again.
      if (error instanceof LearnSettingsChanged && i < TRIES) continue;
      throw error;
    }
    await deps.ledger.appendAudit(staffScope(site.orgId), { actorKind: "system", actorId: null, action: `${action}_${input.on ? "on" : "off"}`, target: feature, detail: { by: "operator", via: by, site: site.slug } });
    return { kind: "done", changed, dryRun: false };
  }
}
