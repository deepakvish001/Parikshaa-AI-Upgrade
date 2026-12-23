import type { LearnSocial } from "./learn-social.js";
import type { LaneRouteDeps, LaneRoutes } from "./learn-lane-base.js";

/**
 * Leaderboard and discussion (TP2): the learner's routes under `/practice/:site`, staff's under `/practice-admin`. Lane B's own file; `laneGuards`
 * (learn-lane-base.ts) has the site, the learner and the switches. None yet.
 */
export function registerLearnSocialRoutes(_routes: LaneRoutes, _deps: LaneRouteDeps, _lane: LearnSocial): void {}
