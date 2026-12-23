import { useId } from "react";
import type { LaneTabProps } from "./lane-tabs.tsx";
import "./learn-planner.css";

/** The "Plan templates" page (lane C; docs/learn/launch/tp-all/SEAM.md). Not built yet, so its tab is not shown (learn-nav.ts LANE_TABS, `built`). */
export function PlannerAdmin(_: LaneTabProps) {
  const id = useId();
  return (
    <section className="card lc-admin" aria-labelledby={id}>
      <h2 id={id}>Plan templates</h2>
      <p className="notice">Plan templates is being built.</p>
    </section>
  );
}
