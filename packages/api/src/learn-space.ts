import { LearnSpaceStore } from "@parikshaa/store";
import type { LaneBase, LaneService } from "./learn-lane-base.js";

/**
 * My Space, profile, companies and experiences (TP4). Lane D's own file (docs/learn/launch/tp-all/SEAM.md): built once in learn-lanes.ts, its routes in
 * learn-space-routes.ts, its rows in store learn-space-store.ts (migration 0110).
 */
export class LearnSpace implements LaneService {
  readonly name = "space";
  readonly base: LaneBase;
  readonly store: LearnSpaceStore;

  constructor(base: LaneBase) {
    this.base = base;
    this.store = new LearnSpaceStore(base.sql);
  }
}
