import { LearnContestsStore } from "@parikshaa/store";
import type { LaneBase, LaneService } from "./learn-lane-base.js";

/**
 * Contests, the rest (TP6). Lane F's own file (docs/learn/launch/tp-all/SEAM.md): built once in learn-lanes.ts, its routes in
 * learn-contests-routes.ts, its rows in store learn-contests-store.ts (migration 0111).
 */
export class LearnContests implements LaneService {
  readonly name = "contests";
  readonly base: LaneBase;
  readonly store: LearnContestsStore;

  constructor(base: LaneBase) {
    this.base = base;
    this.store = new LearnContestsStore(base.sql);
  }
}
