import type { LearnConfig, LearnFeatureId, LearnScreenId, OrgId, ScreenState } from "@parikshaa/core";
import { ContestSettingsChanged, LearnSettingsChanged, staffScope, type LearnContestsStore, type LedgerStore, type PracticeStore } from "@parikshaa/store";
import { LEARN_CONFIG_CACHE_MS, type LearnSettings } from "./learn-settings.js";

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
  "plan", "study-plans", "achievements", "leaderboard", "lists", "notes", "posts", "profile", "companies", "experiences", "account", "help", "reports", "contests", "aptitude", "core-cs", "ide", "saved-code", "blog",
  // The mock's own pages (tracker row 166).
  "build", "interview",
  // The mock has both, and the owner asked for them (28 Dec 2026). The first needs its days filled: learn-potd-cli.ts.
  "potd", "sql", "ai-track",
] as const satisfies readonly LearnScreenId[];
export const REVIEW_FEATURES = [
  "streakPanel", "rewards", "whatsNew", "firstSteps", "leaderboard", "discussion", "planWizard", "taskBar", "publicProfile", "profilePage", "smartLists", "reportProblem", "outageCard", "loginHistory",
  "contestRating", "contestVirtual", "contestOneList", "contestShell", "moduleQuizzes", "courseOrder", "planPage", "stageTests", "landing",
] as const satisfies readonly LearnFeatureId[];

/** What stays as it is, and why: learn-review.test.ts fails for a feature that is in neither list. */
export const REVIEW_LEFT_OUT: Readonly<Partial<Record<LearnScreenId | LearnFeatureId, string>>> = {
  battles: "it opens by its own switch (learn-battles-cli.ts): the judge does more work while it is on",
  battleChat: "messages between friends in Battles open with it (learn-battles-cli.ts)",
  pricing: "the owner opens it later",
  referral: "the owner opens it later",
  "hall-of-fame": "the owner opens it later",
  termsPage: "the owner publishes the legal pages later",
  privacyPage: "the owner publishes the legal pages later",
  refundPage: "the owner publishes the legal pages later",
  webStudio: "web problems open by their own switch, once the web judge runs on the server (docs/learn/ML-WEB-BUILD.md)",
  projects: "Projects open by their own switch, once the projects are imported and the new judge image runs (docs/learn/PROJECTS-PLAN.md)",
  projectBoard: "a board means something only once the projects' answers are not public (docs/learn/PROJECTS-PLAN.md §8)",
  projectAgent: "Sahayak in projects opens by its own switch, once its answers are measured and the owner says so (docs/learn/PROJECTS-PLAN.md §7)",
  contestChecks: "the contest wizard's own checks open by their own switch (docs/learn/PROOF-BUILD.md, P3)",
  verified: "it opens by its own switch, with the page Pramaan (learn-proof-cli.ts)",
  oneDevice: "it would sign the reviewers' other devices out",
};

const TRIES = 4;

/**
 * `screens.plan` or `features.rewards`, with what it was: a screen's state, a feature's on or off. `contests.autoRate` is
 * the contests' own setting (learn_contest_settings): the rating opens with it off, so that no past contest is rated,
 * and pays coins, by itself.
 */
export type Was = Readonly<Record<string, ScreenState | boolean>>;

export type ReviewOutcome =
  | { readonly kind: "not_staging" }
  | { readonly kind: "no_site" }
  /** `changes`: `screens.plan: off → on`. `kept`: on closing, switches somebody changed since, left as they are. */
  | { readonly kind: "done"; readonly changes: readonly string[]; readonly kept: readonly string[]; readonly dryRun: boolean; readonly siteOpen: boolean };

export interface ReviewDeps {
  readonly publicUrl: string;
  readonly practice: Pick<PracticeStore, "siteBySlug">;
  readonly settings: Pick<LearnSettings, "view" | "save">;
  readonly contests: Pick<LearnContestsStore, "settings" | "saveSettings">;
  readonly ledger: Pick<LedgerStore, "appendAudit" | "listAudit">;
  /** Waits; the tests' own does not. */
  readonly wait?: (ms: number) => Promise<unknown>;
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
export const AUTO_RATE = "contests.autoRate";

/** What an opening turns on, and the name it goes by in the settings and the audit log: what finds it again to close it. */
export interface Opening {
  readonly switches: Was;
  readonly by: string;
  readonly target: string;
  /** `learn.review`: its entries are `<action>_opened`, `<action>_open_done` and `<action>_closed`. */
  readonly action: string;
}
const REVIEW = { by: "learn-review-cli", target: "learn_review", action: "learn.review" } as const;
const read = (config: LearnConfig, autoRate: boolean, key: string): ScreenState | boolean | undefined => {
  if (key === AUTO_RATE) return autoRate;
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

const OPEN: Was = Object.fromEntries([...REVIEW_SCREENS.map((id) => [`screens.${id}`, "on"] as const), ...REVIEW_FEATURES.map((id) => [`features.${id}`, true] as const), [AUTO_RATE, false]]);

export async function setReview(deps: ReviewDeps, input: { readonly site: string; readonly open: boolean; readonly dryRun: boolean }): Promise<ReviewOutcome> {
  if (!isReviewPlace(deps.publicUrl)) return { kind: "not_staging" };
  return setOpening(deps, input, { ...REVIEW, switches: OPEN });
}

/** Turns an opening's switches on, or gives each back as it was before. Where it may run is the caller's to say. */
export async function setOpening(deps: Omit<ReviewDeps, "publicUrl">, input: { readonly site: string; readonly open: boolean; readonly dryRun: boolean }, opening: Opening): Promise<Exclude<ReviewOutcome, { kind: "not_staging" }>> {
  const site = await deps.practice.siteBySlug(input.site.trim());
  if (site === null) return { kind: "no_site" };
  const { orgId } = site;
  for (let i = 1; ; i++) {
    const { config, version } = await deps.settings.view(orgId);
    const contests = await deps.contests.settings(orgId);
    const valueOf = (key: string) => read(config, contests.autoRate, key);
    const before = input.open ? null : await wasBefore(deps, orgId, opening);
    const wanted: Record<string, ScreenState | boolean> = {};
    const kept: string[] = [];
    for (const [key, value] of Object.entries(before ?? opening.switches)) {
      const now = valueOf(key);
      if (now === undefined || now === value) continue;
      if (before !== null && now !== opening.switches[key]) kept.push(`${key}: ${show(now)}`);
      else wanted[key] = value;
    }
    const changed = Object.keys(wanted);
    const outcome = { kind: "done", changes: changed.map((key) => `${key}: ${show(valueOf(key)!)} → ${show(wanted[key]!)}`), kept, dryRun: input.dryRun, siteOpen: site.open } as const;
    if (input.dryRun) return outcome;
    const audit = (action: string, detail: Record<string, unknown>) =>
      deps.ledger.appendAudit(staffScope(orgId), { actorKind: "system", actorId: null, action: `${opening.action}_${action}`, target: opening.target, detail: { by: "operator", via: opening.by, site: site.slug, changed: outcome.changes, ...detail } });
    // The opening's entry goes first: it holds what the switches were, and a save that then fails leaves nothing to undo.
    if (input.open && changed.length > 0) await audit("opened", { was: Object.fromEntries(changed.map((key) => [key, valueOf(key)!])) });
    try {
      const autoRate = wanted[AUTO_RATE];
      const setAutoRate = async () => {
        if (typeof autoRate !== "boolean") return;
        const { title, lede, minField, rankCoins } = contests;
        await deps.contests.saveSettings(orgId, { title, lede, minField, rankCoins, autoRate }, contests.version, opening.by, new Date());
      };
      // Off before the rating opens, and on again only once it is closed.
      if (input.open) await setAutoRate();
      if (changed.some((key) => key !== AUTO_RATE)) await deps.settings.save(orgId, withSwitches(config, wanted), version, opening.by);
      if (!input.open && typeof autoRate === "boolean") {
        // The server keeps the settings for a while and still sees the rating as open: on again now, it would rate the past contests it held back.
        if (changed.length > 1) await (deps.wait ?? ((ms: number) => new Promise((done) => setTimeout(done, ms))))(LEARN_CONFIG_CACHE_MS + 5_000);
        await setAutoRate();
      }
    } catch (error) {
      // Someone saved the settings meanwhile: read theirs and work it out again.
      if ((error instanceof LearnSettingsChanged || error instanceof ContestSettingsChanged) && i < TRIES) continue;
      throw error;
    }
    // Says that the entry before it was carried out (wasBefore).
    if (input.open && changed.length > 0) await audit("open_done", {});
    // Closed even when there was nothing left to change: what was before is not to be given back twice.
    if (!input.open && Object.keys(before!).length > 0) await audit("closed", { kept });
    return outcome;
  }
}

/**
 * What each switch was when it was first opened, since the last closing. An opening that was refused and worked out again
 * (or never finished) changed no switch, so what it wrote down is not what stood when a later one did; only
 * `contests.autoRate`, which is saved first, may have been changed by it.
 */
async function wasBefore(deps: Pick<ReviewDeps, "ledger">, orgId: OrgId, { target, action }: Opening): Promise<Was> {
  const since = [];
  for (const entry of await deps.ledger.listAudit(staffScope(orgId), 200, target)) {
    if (entry.action === `${action}_closed`) break;
    since.unshift(entry);
  }
  const was: Record<string, ScreenState | boolean> = {};
  for (const [i, entry] of since.entries()) {
    if (entry.action !== `${action}_opened`) continue;
    const superseded = since[i + 1]?.action === `${action}_opened`;
    for (const [key, value] of Object.entries(entry.detail["was"] as Was)) if (!(key in was) && (!superseded || key === AUTO_RATE)) was[key] = value;
  }
  return was;
}
