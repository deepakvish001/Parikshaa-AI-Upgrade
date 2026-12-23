import type { LearnAccount } from "./learn-account.js";
import type { LaneRouteDeps, LaneRoutes } from "./learn-lane-base.js";

/**
 * The account area (TP5): the learner's routes under `/practice/:site`, staff's under `/practice-admin`. Lane E's own file; `laneGuards`
 * (learn-lane-base.ts) has the site, the learner and the switches. None yet.
 */
export function registerLearnAccountRoutes(_routes: LaneRoutes, _deps: LaneRouteDeps, _lane: LearnAccount): void {}
