import type { LearnConfig, LearnFeatureId, LearnScreenId, OrgId, ScreenState } from "@parikshaa/core";
import { LearnSettingsChanged, staffScope, type LedgerStore, type PracticeStore } from "@parikshaa/store";
import type { LearnSettings } from "./learn-settings.js";

/**
 * Open every new Learn page of a staging site for the owner to look at, and put the switches back afterwards
 * (learn-review-cli.ts; owner, 24 Dec 2026: on staging alone; the code's defaults stay off).
 *
 * Both go through Learn's settings as the console's page does: whole, checked, and naming the version read. What a switch
 * was before is in the audit log entry of the opening, written first, so closing always knows it. Closing gives back
 * exactly that, but for a switch somebody has changed since: that one is theirs, and it says so.
 */

/** The new screens the owner looks at. */
export const REVIEW_SCREENS = [
  "plan", "achievements", "lists", "notes", "posts", "profile", "companies", "experiences", "account", "help", "reports", "contests", "aptitude", "core-cs", "ide", "saved-code", "blog",
] as const satisfies readonly LearnScreenId[];
export const REVIEW_FEATURES = [
  "streakPanel", "rewards", "whatsNew", "leaderboard", "discussion", "planWizard", "taskBar", "publicProfile", "smartLists", "reportProblem", "outageCard", "loginHistory",
  "contestVirtual", "contestOneList", "moduleQuizzes", "landing",
] as const satisfies readonly LearnFeatureId[];

/** What stays as it is, and why: learn-review.test.ts fails for a feature that is in neither list. */
export const REVIEW_LEFT_OUT: Readonly<Partial<Record<LearnScreenId | LearnFeatureId, string>>> = {
  pricing: "the owner opens it later",
  referral: "the owner opens it later",
  "hall-of-fame": "the owner opens it later",
  termsPage: "the owner publishes the legal pages later",
  privacyPage: "the owner publishes the legal pages later",
  refundPage: "the owner publishes the legal pages later",
  oneDevice: "it would sign the reviewers' other devices out",
  contestRating: "turned on only with rating by itself off",
};

const BY = "learn-review-cli";
const TARGET = "learn_review";
const TRIES = 4;

/** `screens.plan` or `features.rewards`, with what it was: a screen's state, a feature's on or off. */
type Was = Readonly<Record<string, ScreenState | boolean>>;

export type ReviewOutcome =
  | { readonly kind: "not_staging" }
  | { readonly kind: "no_site" }
  /** `changes`: `screens.plan: off → on`. `kept`: on closing, switches somebody changed since, left as they are. */
  | { readonly kind: "done"; readonly changes: readonly string[]; readonly kept: readonly string[]; readonly dryRun: boolean; readonly siteOpen: boolean };

export interface ReviewDeps {
  readonly publicUrl: string;
  readonly practice: Pick<PracticeStore, "siteBySlug">;
  readonly settings: Pick<LearnSettings, "view" | "save">;
  readonly ledger: Pick<LedgerStore, "appendAudit" | "listAudit">;
}

/** Whether an address is staging's or this machine's. Anything else counts as production, one nobody thought of too. */
export function isReviewPlace(publicUrl: string): boolean {
  let host: string;
  try {
    host = new URL(publicUrl).hostname.toLowerCase();
  } catch {
    return false;
  }
  return host === "localhost" || host === "127.0.0.1" || host.split(".").includes("staging");
}

const show = (v: ScreenState | boolean) => (v === true ? "on" : v === false ? "off" : v);
const read = (config: LearnConfig, key: string): ScreenState | boolean | undefined => {
  const [part, id] = key.split(".") as [string, string];
  return part === "screens" ? config.screens.find((s) => s.id === id)?.state : config.features[id as LearnFeatureId];
};
/** The settings with these switches set; everything else as it was. */
function withSwitches(config: LearnConfig, next: Was): LearnConfig {
  return {
    ...config,
    screens: config.screens.map((s) => (Object.hasOwn(next, `screens.${s.id}`) ? { ...s, state: next[`screens.${s.id}`] as ScreenState } : s)),
    features: Object.fromEntries(Object.entries(config.features).map(([id, on]) => [id, Object.hasOwn(next, `features.${id}`) ? next[`features.${id}`] : on])) as unknown as LearnConfig["features"],
  };
}

const OPEN: Was = Object.fromEntries([...REVIEW_SCREENS.map((id) => [`screens.${id}`, "on"] as const), ...REVIEW_FEATURES.map((id) => [`features.${id}`, true] as const)]);

export async function setReview(deps: ReviewDeps, input: { readonly site: string; readonly open: boolean; readonly dryRun: boolean }): Promise<ReviewOutcome> {
  if (!isReviewPlace(deps.publicUrl)) return { kind: "not_staging" };
  const site = await deps.practice.siteBySlug(input.site.trim());
  if (site === null) return { kind: "no_site" };
  const { orgId } = site;
  for (let i = 1; ; i++) {
    const { config, version } = await deps.settings.view(orgId);
    const before = input.open ? null : await wasBefore(deps, orgId);
    const wanted: Record<string, ScreenState | boolean> = {};
    const kept: string[] = [];
    for (const [key, value] of Object.entries(before ?? OPEN)) {
      const now = read(config, key);
      if (now === undefined || now === value) continue;
      if (before !== null && now !== OPEN[key]) kept.push(`${key}: ${show(now)}`);
      else wanted[key] = value;
    }
    const changed = Object.keys(wanted);
    const outcome: ReviewOutcome = { kind: "done", changes: changed.map((key) => `${key}: ${show(read(config, key)!)} → ${show(wanted[key]!)}`), kept, dryRun: input.dryRun, siteOpen: site.open };
    if (input.dryRun) return outcome;
    const audit = (action: string, detail: Record<string, unknown>) =>
      deps.ledger.appendAudit(staffScope(orgId), { actorKind: "system", actorId: null, action, target: TARGET, detail: { by: "operator", via: BY, site: site.slug, changed: outcome.changes, ...detail } });
    // The opening's entry goes first: it holds what the switches were, and a save that then fails leaves nothing to undo.
    if (input.open && changed.length > 0) await audit("learn.review_opened", { was: Object.fromEntries(changed.map((key) => [key, read(config, key)!])) });
    try {
      if (changed.length > 0) await deps.settings.save(orgId, withSwitches(config, wanted), version, BY);
    } catch (error) {
      // Someone saved the settings meanwhile: read theirs and work it out again.
      if (error instanceof LearnSettingsChanged && i < TRIES) continue;
      throw error;
    }
    // Closed even when there was nothing left to change: what was before is not to be given back twice.
    if (!input.open && Object.keys(before!).length > 0) await audit("learn.review_closed", { kept });
    return outcome;
  }
}

/** What each switch was when it was first opened, since the last closing. */
async function wasBefore(deps: ReviewDeps, orgId: OrgId): Promise<Was> {
  const was: Record<string, ScreenState | boolean> = {};
  for (const entry of await deps.ledger.listAudit(staffScope(orgId), 200, TARGET)) {
    if (entry.action === "learn.review_closed") break;
    // Newest first, so an earlier opening's word replaces a later one's.
    if (entry.action === "learn.review_opened") Object.assign(was, entry.detail["was"]);
  }
  return was;
}
