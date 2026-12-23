import { LearnPublicStore } from "@parikshaa/store";
import type { LaneBase, LaneService } from "./learn-lane-base.js";

/**
 * Landing, blog, pricing, referral, hall of fame (TP8). Lane H's own file (docs/learn/launch/tp-all/SEAM.md): built once in learn-lanes.ts, its routes in
 * learn-public-routes.ts, its rows in store learn-public-store.ts (migration 0109).
 */
export class LearnPublic implements LaneService {
  readonly name = "public";
  readonly base: LaneBase;
  readonly store: LearnPublicStore;

  constructor(base: LaneBase) {
    this.base = base;
    this.store = new LearnPublicStore(base.sql);
  }
}
