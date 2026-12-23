import type { LearnHelp } from "./learn-help.js";
import type { LaneRouteDeps, LaneRoutes } from "./learn-lane-base.js";

/**
 * Reports, help and the status notice (TP5): the learner's routes under `/practice/:site`, staff's under `/practice-admin`. Lane E's own file; `laneGuards`
 * (learn-lane-base.ts) has the site, the learner and the switches. None yet.
 */
export function registerLearnHelpRoutes(_routes: LaneRoutes, _deps: LaneRouteDeps, _lane: LearnHelp): void {}
