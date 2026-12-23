import { LearnIdeStore } from "@parikshaa/store";
import type { LaneBase, LaneService } from "./learn-lane-base.js";

/**
 * The IDE and saved code (TP7). Lane G's own file (docs/learn/launch/tp-all/SEAM.md): built once in learn-lanes.ts, its routes in
 * learn-ide-routes.ts, its rows in store learn-ide-store.ts (migration 0108).
 */
export class LearnIde implements LaneService {
  readonly name = "ide";
  readonly base: LaneBase;
  readonly store: LearnIdeStore;

  constructor(base: LaneBase) {
    this.base = base;
    this.store = new LearnIdeStore(base.sql);
  }
}
