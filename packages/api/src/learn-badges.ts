import { LearnBadgesStore } from "@parikshaa/store";
import type { LaneBase, LaneService } from "./learn-lane-base.js";

/**
 * Streak, badges and rewards (TP2). Lane A's own file (docs/learn/launch/tp-all/SEAM.md): built once in learn-lanes.ts, its routes in
 * learn-badges-routes.ts, its rows in store learn-badges-store.ts (migration 0101).
 */
export class LearnBadges implements LaneService {
  readonly name = "badges";
  readonly base: LaneBase;
  readonly store: LearnBadgesStore;

  constructor(base: LaneBase) {
    this.base = base;
    this.store = new LearnBadgesStore(base.sql);
  }
}
