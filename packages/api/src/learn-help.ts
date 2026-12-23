import { LearnHelpStore } from "@parikshaa/store";
import type { LaneBase, LaneService } from "./learn-lane-base.js";

/**
 * Reports, help and the status notice (TP5). Lane E's own file (docs/learn/launch/tp-all/SEAM.md): built once in learn-lanes.ts, its routes in
 * learn-help-routes.ts, its rows in store learn-help-store.ts (migration 0105).
 */
export class LearnHelp implements LaneService {
  readonly name = "help";
  readonly base: LaneBase;
  readonly store: LearnHelpStore;

  constructor(base: LaneBase) {
    this.base = base;
    this.store = new LearnHelpStore(base.sql);
  }
}
