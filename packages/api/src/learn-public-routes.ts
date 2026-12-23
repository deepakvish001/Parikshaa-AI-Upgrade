import type { LearnPublic } from "./learn-public.js";
import type { LaneRouteDeps, LaneRoutes } from "./learn-lane-base.js";

/**
 * Landing, blog, pricing, referral, hall of fame (TP8): the learner's routes under `/practice/:site`, staff's under `/practice-admin`. Lane H's own file; `laneGuards`
 * (learn-lane-base.ts) has the site, the learner and the switches. None yet.
 */
export function registerLearnPublicRoutes(_routes: LaneRoutes, _deps: LaneRouteDeps, _lane: LearnPublic): void {}
