import { FAMILY_SCREEN, familyOf, type LearnFeatureId, type LearnScreenId, type OwnFamily } from "@parikshaa/core";
import { practiceStaff, type PracticeStore } from "@parikshaa/store";
import { setSwitches, type SwitchDeps } from "./learn-switches.js";

/**
 * ML Problems, Web Problems, FDE Problems, LLD Problems and HLD Problems, on or off for a practice site's learners (learn-family-page-cli.ts; owner, 28 Dec 2026),
 * without a sign-in to the console. Web Problems has two switches, its page and `webStudio`, which every web problem's
 * own address hangs on too: they go together, in one save, as docs/learn/ML-WEB-BUILD.md asks.
 *
 * A page with no problem of its own live is not turned on: learners would find it empty. It goes through Learn's
 * settings as the console's page does, naming the version read; a second run changes nothing; each change is in the
 * audit log.
 */

const BY = "learn-family-page-cli";

/** Each family's switches. */
export const FAMILY_SWITCHES: Readonly<Record<OwnFamily, { readonly screen: LearnScreenId; readonly features: readonly LearnFeatureId[] }>> = {
  ml: { screen: FAMILY_SCREEN.ml, features: [] },
  web: { screen: FAMILY_SCREEN.web, features: ["webStudio"] },
  // Its servers (F5 and a few more) show while `webStudio` is on: that switch is Web Problems' own.
  fde: { screen: FAMILY_SCREEN.fde, features: [] },
  lld: { screen: FAMILY_SCREEN.lld, features: [] },
  hld: { screen: FAMILY_SCREEN.hld, features: [] },
};

export type FamilyPageOutcome =
  | { readonly kind: "no_site" }
  | { readonly kind: "empty" }
  /** `changes`: `screens.ml: off → on`. `live`: how many of the family's problems learners can open. */
  | { readonly kind: "done"; readonly changes: readonly string[]; readonly live: number; readonly dryRun: boolean; readonly siteOpen: boolean };

export interface FamilyPageDeps extends SwitchDeps {
  readonly practice: Pick<PracticeStore, "siteBySlug" | "problemBriefs">;
}

export async function setFamilyPage(deps: FamilyPageDeps, input: { readonly site: string; readonly family: OwnFamily; readonly on: boolean; readonly dryRun: boolean }): Promise<FamilyPageOutcome> {
  const site = await deps.practice.siteBySlug(input.site.trim());
  if (site === null) return { kind: "no_site" };
  const { orgId } = site;
  const live = (await deps.practice.problemBriefs(practiceStaff(orgId))).filter((p) => p.published && familyOf(p.slug) === input.family).length;
  if (input.on && live === 0) return { kind: "empty" };
  const { screen, features } = FAMILY_SWITCHES[input.family];
  const changes = await setSwitches(deps, { site, screen, features, on: input.on, dryRun: input.dryRun, by: BY, action: input.on ? "learn.family_page_on" : "learn.family_page_off", detail: { live } });
  return { kind: "done", changes, live, dryRun: input.dryRun, siteOpen: site.open };
}
