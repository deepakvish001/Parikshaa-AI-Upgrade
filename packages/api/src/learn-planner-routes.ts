import type { LearnPlanner } from "./learn-planner.js";
import type { LaneRouteDeps, LaneRoutes } from "./learn-lane-base.js";

/**
 * The planner (TP3): the learner's routes under `/practice/:site`, staff's under `/practice-admin`. Lane C's own file; `laneGuards`
 * (learn-lane-base.ts) has the site, the learner and the switches. None yet.
 */
export function registerLearnPlannerRoutes(_routes: LaneRoutes, _deps: LaneRouteDeps, _lane: LearnPlanner): void {}
