import { FAMILY_SCREEN, familyOf, type LearnConfig, type LearnFeatureId, type LearnScreenId, type OwnFamily } from "@parikshaa/core";
import { LearnSettingsChanged, practiceStaff, staffScope, type LedgerStore, type PracticeStore } from "@parikshaa/store";
import type { LearnSettings } from "./learn-settings.js";

/**
 * ML Problems, Web Problems and FDE Problems, on or off for a practice site's learners (learn-family-page-cli.ts; owner, 28 Dec 2026),
 * without a sign-in to the console. Web Problems has two switches, its page and `webStudio`, which every web problem's
 * own address hangs on too: they go together, in one save, as docs/learn/ML-WEB-BUILD.md asks.
 *
 * A page with no problem of its own live is not turned on: learners would find it empty. It goes through Learn's
 * settings as the console's page does, naming the version read; a second run changes nothing; each change is in the
 * audit log.
 */

const BY = "learn-family-page-cli";
const TRIES = 4;

/** Each family's switches. */
export const FAMILY_SWITCHES: Readonly<Record<OwnFamily, { readonly screen: LearnScreenId; readonly features: readonly LearnFeatureId[] }>> = {
  ml: { screen: FAMILY_SCREEN.ml, features: [] },
  web: { screen: FAMILY_SCREEN.web, features: ["webStudio"] },
  // Its servers (F5 and a few more) show while `webStudio` is on: that switch is Web Problems' own.
  fde: { screen: FAMILY_SCREEN.fde, features: [] },
};

export type FamilyPageOutcome =
  | { readonly kind: "no_site" }
  | { readonly kind: "empty" }
  /** `changes`: `screens.ml: off → on`. `live`: how many of the family's problems learners can open. */
  | { readonly kind: "done"; readonly changes: readonly string[]; readonly live: number; readonly dryRun: boolean; readonly siteOpen: boolean };

export interface FamilyPageDeps {
  readonly practice: Pick<PracticeStore, "siteBySlug" | "problemBriefs">;
  readonly settings: Pick<LearnSettings, "view" | "save">;
  readonly ledger: Pick<LedgerStore, "appendAudit">;
}

export async function setFamilyPage(deps: FamilyPageDeps, input: { readonly site: string; readonly family: OwnFamily; readonly on: boolean; readonly dryRun: boolean }): Promise<FamilyPageOutcome> {
  const site = await deps.practice.siteBySlug(input.site.trim());
  if (site === null) return { kind: "no_site" };
  const { orgId } = site;
  const live = (await deps.practice.problemBriefs(practiceStaff(orgId))).filter((p) => p.published && familyOf(p.slug) === input.family).length;
  if (input.on && live === 0) return { kind: "empty" };
  const { screen, features } = FAMILY_SWITCHES[input.family];
  const state = input.on ? "on" : "off";
  for (let i = 1; ; i++) {
    const { config, version } = await deps.settings.view(orgId);
    const was = config.screens.find((s) => s.id === screen)?.state;
    const changes = [
      ...(was === state ? [] : [`screens.${screen}: ${was ?? "not there"} → ${state}`]),
      ...features.filter((id) => config.features[id] !== input.on).map((id) => `features.${id}: ${config.features[id] ? "on" : "off"} → ${state}`),
    ];
    const outcome: FamilyPageOutcome = { kind: "done", changes, live, dryRun: input.dryRun, siteOpen: site.open };
    if (input.dryRun || changes.length === 0) return outcome;
    const next: LearnConfig = {
      ...config,
      screens: config.screens.map((s) => (s.id === screen ? { ...s, state } : s)),
      features: { ...config.features, ...Object.fromEntries(features.map((id) => [id, input.on])) },
    };
    try {
      await deps.settings.save(orgId, next, version, BY);
    } catch (error) {
      // Someone saved the settings meanwhile: read theirs and work it out again.
      if (error instanceof LearnSettingsChanged && i < TRIES) continue;
      throw error;
    }
    await deps.ledger.appendAudit(staffScope(orgId), { actorKind: "system", actorId: null, action: input.on ? "learn.family_page_on" : "learn.family_page_off", target: screen, detail: { by: "operator", via: BY, site: site.slug, changed: changes, live } });
    return outcome;
  }
}
