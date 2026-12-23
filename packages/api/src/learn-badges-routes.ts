import type { LearnBadges } from "./learn-badges.js";
import type { LaneRouteDeps, LaneRoutes } from "./learn-lane-base.js";

/**
 * Streak, badges and rewards (TP2): the learner's routes under `/practice/:site`, staff's under `/practice-admin`. Lane A's own file; `laneGuards`
 * (learn-lane-base.ts) has the site, the learner and the switches. None yet.
 */
export function registerLearnBadgesRoutes(_routes: LaneRoutes, _deps: LaneRouteDeps, _lane: LearnBadges): void {}
