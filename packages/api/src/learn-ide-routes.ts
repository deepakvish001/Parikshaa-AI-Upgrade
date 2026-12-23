import type { LearnIde } from "./learn-ide.js";
import type { LaneRouteDeps, LaneRoutes } from "./learn-lane-base.js";

/**
 * The IDE and saved code (TP7): the learner's routes under `/practice/:site`, staff's under `/practice-admin`. Lane G's own file; `laneGuards`
 * (learn-lane-base.ts) has the site, the learner and the switches. None yet.
 */
export function registerLearnIdeRoutes(_routes: LaneRoutes, _deps: LaneRouteDeps, _lane: LearnIde): void {}
