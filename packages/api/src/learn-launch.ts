import { FAMILY_SCREEN, familyOf, type LearnFeatureId, type LearnScreenId, type OrgId, type OwnFamily } from "@parikshaa/core";
import { practiceStaff, type LearnLabsStore, type LearnProjectsStore, type PracticeStore } from "@parikshaa/store";
import { AUTO_RATE, REVIEW_FEATURES, REVIEW_SCREENS, setOpening, type ReviewDeps, type ReviewOutcome, type Was } from "./learn-review.js";

/**
 * Open a practice site's Learn as the owner approved it on staging (owner, 31 Dec 2026: "staging ka pura sab kuch as it
 * is www.parikshaa.org par laga do"): the pages opened for review there (learn-review.ts), and the ones staging opened by
 * switches of their own since. One command for production, and its undo.
 *
 * A page with nothing in it stays closed, and the outcome says so: run it again once its content is imported. What needs
 * words or a service of its own is left out too (`LAUNCH_LEFT_OUT`).
 */
const SCREENS = ["revision", "daily", "roadmap", "practice", "sheet", "jobs", "community", "pramaan", "battles"] as const satisfies readonly LearnScreenId[];
const FEATURES = ["contestChecks", "verified", "battleChat"] as const satisfies readonly LearnFeatureId[];

/** What the command leaves as it is, and why: learn-launch.test.ts fails for a switch that is in no list. */
export const LAUNCH_LEFT_OUT: Readonly<Partial<Record<LearnScreenId | LearnFeatureId, string>>> = {
  landing: "the landing page has words of its own to publish (learn-landing-cli.ts)",
  pricing: "off on staging: the owner opens it later",
  referral: "off on staging: the owner opens it later",
  "hall-of-fame": "off on staging: the owner opens it later",
  termsPage: "its words are the lawyer's (PLAN R7): staff publish the page, then turn it on in the console",
  privacyPage: "its words are the lawyer's (PLAN R7): staff publish the page, then turn it on in the console",
  refundPage: "its words are the lawyer's (PLAN R7): staff publish the page, then turn it on in the console",
  projectBoard: "off on staging (docs/learn/PROJECTS-PLAN.md §8)",
  projectAgent: "off on staging (docs/learn/PROJECTS-PLAN.md §7)",
  oneDevice: "off on staging: it would sign people's other devices out",
};

/** The switches that wait for content, each with what it waits for. */
export const LAUNCH_WAITS: readonly { readonly what: string; readonly screens: readonly LearnScreenId[]; readonly features: readonly LearnFeatureId[]; readonly needs: OwnFamily | "projects" | "labs"; /** Submit is the web judge's: without it the page would open and judge nothing. */ readonly webJudge?: true }[] = [
  { what: "ML Problems", screens: [FAMILY_SCREEN.ml], features: [], needs: "ml" },
  // Its page and its judge's switch together (docs/learn/ML-WEB-BUILD.md).
  { what: "Web Problems", screens: [FAMILY_SCREEN.web], features: ["webStudio"], needs: "web", webJudge: true },
  { what: "FDE Problems", screens: [FAMILY_SCREEN.fde], features: [], needs: "fde" },
  { what: "LLD Problems", screens: [FAMILY_SCREEN.lld], features: [], needs: "lld" },
  { what: "HLD Problems", screens: [FAMILY_SCREEN.hld], features: [], needs: "hld" },
  { what: "Projects", screens: [], features: ["projects"], needs: "projects", webJudge: true },
  { what: "Labs", screens: ["labs"], features: [], needs: "labs" },
];

export const LAUNCH_SCREENS: readonly LearnScreenId[] = [...REVIEW_SCREENS, ...SCREENS];
export const LAUNCH_FEATURES: readonly LearnFeatureId[] = [...REVIEW_FEATURES.filter((id) => id !== "landing"), ...FEATURES];

export interface LaunchDeps extends Omit<ReviewDeps, "publicUrl" | "practice"> {
  readonly practice: Pick<PracticeStore, "siteBySlug" | "problemBriefs">;
  readonly labs: Pick<LearnLabsStore, "labs">;
  readonly projects: Pick<LearnProjectsStore, "projects">;
  /** This server has a web judge (WEB_RUNNER_URL). */
  readonly webJudge: boolean;
}
export type LaunchOutcome = Exclude<ReviewOutcome, { kind: "not_staging" }> & { /** Pages left closed: nothing in them yet. */ readonly empty?: readonly string[]; /** Left closed: they have content, and no judge for it. */ readonly unjudged?: readonly string[] };

export async function setLaunch(deps: LaunchDeps, input: { readonly site: string; readonly open: boolean; readonly dryRun: boolean }): Promise<LaunchOutcome> {
  const site = await deps.practice.siteBySlug(input.site.trim());
  if (site === null) return { kind: "no_site" };
  const live = await counts(deps, site.orgId);
  const filled = LAUNCH_WAITS.filter((w) => live[w.needs] > 0);
  const ready = filled.filter((w) => w.webJudge !== true || deps.webJudge);
  // Closing gives back every switch an opening changed, one whose page has emptied since too.
  const waits = input.open ? ready : LAUNCH_WAITS;
  const switches: Was = Object.fromEntries([
    ...[...LAUNCH_SCREENS, ...waits.flatMap((w) => w.screens)].map((id) => [`screens.${id}`, "on"] as const),
    ...[...LAUNCH_FEATURES, ...waits.flatMap((w) => w.features)].map((id) => [`features.${id}`, true] as const),
    [AUTO_RATE, false] as const,
  ]);
  const done = await setOpening(deps, input, { switches, by: "learn-launch-cli", target: "learn_launch", action: "learn.launch" });
  return done.kind === "done" && input.open ? { ...done, empty: LAUNCH_WAITS.filter((w) => !filled.includes(w)).map((w) => w.what), unjudged: filled.filter((w) => !ready.includes(w)).map((w) => w.what) } : done;
}

async function counts(deps: LaunchDeps, orgId: OrgId): Promise<Readonly<Record<OwnFamily | "projects" | "labs", number>>> {
  const [problems, labs, projects] = await Promise.all([deps.practice.problemBriefs(practiceStaff(orgId)), deps.labs.labs(orgId), deps.projects.projects(orgId)]);
  const live = { ml: 0, web: 0, fde: 0, lld: 0, hld: 0, labs: labs.length, projects: projects.length };
  for (const p of problems) {
    const family = familyOf(p.slug);
    if (p.published && family !== "dsa") live[family]++;
  }
  return live;
}
