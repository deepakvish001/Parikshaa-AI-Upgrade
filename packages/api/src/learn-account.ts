import { LearnAccountStore } from "@parikshaa/store";
import type { LaneBase, LaneService } from "./learn-lane-base.js";

/**
 * The account area (TP5). Lane E's own file (docs/learn/launch/tp-all/SEAM.md): built once in learn-lanes.ts, its routes in
 * learn-account-routes.ts, its rows in store learn-account-store.ts (migration 0104).
 */
export class LearnAccount implements LaneService {
  readonly name = "account";
  readonly base: LaneBase;
  readonly store: LearnAccountStore;

  constructor(base: LaneBase) {
    this.base = base;
    this.store = new LearnAccountStore(base.sql);
  }
}
