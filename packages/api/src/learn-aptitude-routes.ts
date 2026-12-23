import type { LearnAptitude } from "./learn-aptitude.js";
import type { LaneRouteDeps, LaneRoutes } from "./learn-lane-base.js";

/**
 * Aptitude sets and mocks, module and topic quizzes (TP7): the learner's routes under `/practice/:site`, staff's under `/practice-admin`. Lane G's own file; `laneGuards`
 * (learn-lane-base.ts) has the site, the learner and the switches. None yet.
 */
export function registerLearnAptitudeRoutes(_routes: LaneRoutes, _deps: LaneRouteDeps, _lane: LearnAptitude): void {}
