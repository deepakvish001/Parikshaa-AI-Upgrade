import type { LearnContests } from "./learn-contests.js";
import type { LaneRouteDeps, LaneRoutes } from "./learn-lane-base.js";

/**
 * Contests, the rest (TP6): the learner's routes under `/practice/:site`, staff's under `/practice-admin`. Lane F's own file; `laneGuards`
 * (learn-lane-base.ts) has the site, the learner and the switches. None yet.
 */
export function registerLearnContestsRoutes(_routes: LaneRoutes, _deps: LaneRouteDeps, _lane: LearnContests): void {}
