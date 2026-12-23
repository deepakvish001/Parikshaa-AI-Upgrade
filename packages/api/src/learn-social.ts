import { LearnSocialStore } from "@parikshaa/store";
import type { LaneBase, LaneService } from "./learn-lane-base.js";

/**
 * Leaderboard and discussion (TP2). Lane B's own file (docs/learn/launch/tp-all/SEAM.md): built once in learn-lanes.ts, its routes in
 * learn-social-routes.ts, its rows in store learn-social-store.ts (migration 0102).
 */
export class LearnSocial implements LaneService {
  readonly name = "social";
  readonly base: LaneBase;
  readonly store: LearnSocialStore;

  constructor(base: LaneBase) {
    this.base = base;
    this.store = new LearnSocialStore(base.sql);
  }
}
