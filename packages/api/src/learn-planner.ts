import { LearnPlannerStore } from "@parikshaa/store";
import type { LaneBase, LaneService } from "./learn-lane-base.js";

/**
 * The planner (TP3). Lane C's own file (docs/learn/launch/tp-all/SEAM.md): built once in learn-lanes.ts, its routes in
 * learn-planner-routes.ts, its rows in store learn-planner-store.ts (migration 0103).
 */
export class LearnPlanner implements LaneService {
  readonly name = "planner";
  readonly base: LaneBase;
  readonly store: LearnPlannerStore;

  constructor(base: LaneBase) {
    this.base = base;
    this.store = new LearnPlannerStore(base.sql);
  }
}
