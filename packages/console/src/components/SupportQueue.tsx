import { useId } from "react";
import type { LaneTabProps } from "./lane-tabs.tsx";
import "./learn-support.css";

/** The "Reports" page (lane E; docs/learn/launch/tp-all/SEAM.md). Not built yet, so its tab is not shown (learn-nav.ts LANE_TABS, `built`). */
export function SupportQueue(_: LaneTabProps) {
  const id = useId();
  return (
    <section className="card le-admin" aria-labelledby={id}>
      <h2 id={id}>Reports</h2>
      <p className="notice">Reports is being built.</p>
    </section>
  );
}
