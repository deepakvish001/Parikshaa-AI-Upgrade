import { useId } from "react";
import type { LaneTabProps } from "./lane-tabs.tsx";
import "./learn-contests.css";

/** The "Rating and practice" page (lane F; docs/learn/launch/tp-all/SEAM.md). Not built yet, so its tab is not shown (learn-nav.ts LANE_TABS, `built`). */
export function ContestRating(_: LaneTabProps) {
  const id = useId();
  return (
    <section className="card lf-admin" aria-labelledby={id}>
      <h2 id={id}>Rating and practice</h2>
      <p className="notice">Rating and practice is being built.</p>
    </section>
  );
}
