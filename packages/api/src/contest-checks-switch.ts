import { setFeature, type FeatureSwitchDeps, type FeatureSwitchOutcome } from "./feature-switch.js";

/**
 * Whether a site's contest wizard offers the contest's own checks (contest-checks-cli.ts; docs/learn/PROOF-BUILD.md, P3),
 * by command (feature-switch.ts). A contest already set up keeps its own switches.
 */
export type ChecksSwitchDeps = FeatureSwitchDeps;

export const setContestChecks = (deps: ChecksSwitchDeps, input: { readonly site: string; readonly on: boolean; readonly dryRun: boolean }): Promise<FeatureSwitchOutcome> =>
  setFeature(deps, { feature: "contestChecks", action: "learn.contest_checks", by: "contest-checks-cli" }, input);
