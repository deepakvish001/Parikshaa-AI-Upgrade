import type { LearnSpace } from "./learn-space.js";
import type { LaneRouteDeps, LaneRoutes } from "./learn-lane-base.js";

/**
 * My Space, profile, companies and experiences (TP4): the learner's routes under `/practice/:site`, staff's under `/practice-admin`. Lane D's own file; `laneGuards`
 * (learn-lane-base.ts) has the site, the learner and the switches. None yet.
 */
export function registerLearnSpaceRoutes(_routes: LaneRoutes, _deps: LaneRouteDeps, _lane: LearnSpace): void {}
