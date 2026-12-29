import { LearnSettingsChanged, staffScope, type LedgerStore, type PracticeStore } from "@parikshaa/store";
import type { LearnSettings } from "./learn-settings.js";

/**
 * Whether a site's contest wizard offers the contest's own checks (contest-checks-cli.ts; docs/learn/PROOF-BUILD.md, P3),
 * without a sign-in to the console. It goes through Learn's settings as the console's page does, naming the version
 * read; a second run changes nothing; each change is in the audit log. A contest already set up keeps its own switches.
 */

const BY = "contest-checks-cli";
const TRIES = 4;

export type ChecksSwitchOutcome = { readonly kind: "no_site" } | { readonly kind: "done"; readonly changed: boolean; readonly dryRun: boolean };

export interface ChecksSwitchDeps {
  readonly practice: Pick<PracticeStore, "siteBySlug">;
  readonly settings: Pick<LearnSettings, "view" | "save">;
  readonly ledger: Pick<LedgerStore, "appendAudit">;
}

export async function setContestChecks(deps: ChecksSwitchDeps, input: { readonly site: string; readonly on: boolean; readonly dryRun: boolean }): Promise<ChecksSwitchOutcome> {
  const site = await deps.practice.siteBySlug(input.site.trim());
  if (site === null) return { kind: "no_site" };
  for (let i = 1; ; i++) {
    const { config, version } = await deps.settings.view(site.orgId);
    const changed = config.features.contestChecks !== input.on;
    if (!changed || input.dryRun) return { kind: "done", changed, dryRun: input.dryRun };
    try {
      await deps.settings.save(site.orgId, { ...config, features: { ...config.features, contestChecks: input.on } }, version, BY);
    } catch (error) {
      // Someone saved the settings meanwhile: read theirs and work it out again.
      if (error instanceof LearnSettingsChanged && i < TRIES) continue;
      throw error;
    }
    await deps.ledger.appendAudit(staffScope(site.orgId), { actorKind: "system", actorId: null, action: input.on ? "learn.contest_checks_on" : "learn.contest_checks_off", target: "contestChecks", detail: { by: "operator", via: BY, site: site.slug } });
    return { kind: "done", changed, dryRun: false };
  }
}
