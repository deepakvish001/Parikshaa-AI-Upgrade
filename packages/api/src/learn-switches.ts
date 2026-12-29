import type { LearnConfig, LearnFeatureId, LearnScreenId } from "@parikshaa/core";
import { LearnSettingsChanged, staffScope, type LedgerStore, type PracticeSite } from "@parikshaa/store";
import type { LearnSettings } from "./learn-settings.js";

/**
 * A screen of Learn and the features that go with it, on or off together from the command line (learn-family-page-cli.ts,
 * learn-proof-cli.ts), without a sign-in to the console. It goes through Learn's settings as the console's page does,
 * naming the version read; a second run changes nothing; each change is in the audit log.
 */

const TRIES = 4;

export interface SwitchDeps {
  readonly settings: Pick<LearnSettings, "view" | "save">;
  readonly ledger: Pick<LedgerStore, "appendAudit">;
}
export interface SwitchInput {
  readonly site: PracticeSite;
  readonly screen: LearnScreenId;
  readonly features: readonly LearnFeatureId[];
  readonly on: boolean;
  /** Says what it would change, and writes nothing. */
  readonly dryRun: boolean;
  /** The command, for the settings' `updatedBy` and the audit log. */
  readonly by: string;
  readonly action: string;
  readonly detail?: Readonly<Record<string, unknown>>;
}

/** What changed: `screens.ml: off → on`. */
export async function setSwitches(deps: SwitchDeps, { site, screen, features, on, dryRun, by, action, detail = {} }: SwitchInput): Promise<readonly string[]> {
  const { orgId } = site;
  const state = on ? "on" : "off";
  for (let i = 1; ; i++) {
    const { config, version } = await deps.settings.view(orgId);
    const was = config.screens.find((s) => s.id === screen)?.state;
    const changes = [
      ...(was === state ? [] : [`screens.${screen}: ${was ?? "not there"} → ${state}`]),
      ...features.filter((id) => config.features[id] !== on).map((id) => `features.${id}: ${config.features[id] ? "on" : "off"} → ${state}`),
    ];
    if (dryRun || changes.length === 0) return changes;
    const next: LearnConfig = {
      ...config,
      screens: config.screens.map((s) => (s.id === screen ? { ...s, state } : s)),
      features: { ...config.features, ...Object.fromEntries(features.map((id) => [id, on])) },
    };
    try {
      await deps.settings.save(orgId, next, version, by);
    } catch (error) {
      // Someone saved the settings meanwhile: read theirs and work it out again.
      if (error instanceof LearnSettingsChanged && i < TRIES) continue;
      throw error;
    }
    await deps.ledger.appendAudit(staffScope(orgId), { actorKind: "system", actorId: null, action, target: screen, detail: { by: "operator", via: by, site: site.slug, changed: changes, ...detail } });
    return changes;
  }
}
