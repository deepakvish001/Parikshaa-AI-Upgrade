import { LearnAptitudeStore } from "@parikshaa/store";
import type { LaneBase, LaneService } from "./learn-lane-base.js";

/**
 * Aptitude sets and mocks, module and topic quizzes (TP7). Lane G's own file (docs/learn/launch/tp-all/SEAM.md): built once in learn-lanes.ts, its routes in
 * learn-aptitude-routes.ts, its rows in store learn-aptitude-store.ts (migration 0108).
 */
export class LearnAptitude implements LaneService {
  readonly name = "aptitude";
  readonly base: LaneBase;
  readonly store: LearnAptitudeStore;

  constructor(base: LaneBase) {
    this.base = base;
    this.store = new LearnAptitudeStore(base.sql);
  }
}
