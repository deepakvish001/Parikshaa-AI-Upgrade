import { useId } from "react";
import type { LaneTabProps } from "./lane-tabs.tsx";
import "./learn-support.css";

/** The "Help pages" page (lane E; docs/learn/launch/tp-all/SEAM.md). Not built yet, so its tab is not shown (learn-nav.ts LANE_TABS, `built`). */
export function HelpAdmin(_: LaneTabProps) {
  const id = useId();
  return (
    <section className="card le-admin" aria-labelledby={id}>
      <h2 id={id}>Help pages</h2>
      <p className="notice">Help pages is being built.</p>
    </section>
  );
}
