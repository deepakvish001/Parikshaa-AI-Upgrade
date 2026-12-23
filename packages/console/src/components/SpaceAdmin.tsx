import { useId } from "react";
import type { LaneTabProps } from "./lane-tabs.tsx";
import "./learn-space.css";

/** The "Lists and profiles" page (lane D; docs/learn/launch/tp-all/SEAM.md). Not built yet, so its tab is not shown (learn-nav.ts LANE_TABS, `built`). */
export function SpaceAdmin(_: LaneTabProps) {
  const id = useId();
  return (
    <section className="card ld-admin" aria-labelledby={id}>
      <h2 id={id}>Lists and profiles</h2>
      <p className="notice">Lists and profiles is being built.</p>
    </section>
  );
}
