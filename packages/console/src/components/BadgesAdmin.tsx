import { useId } from "react";
import type { LaneTabProps } from "./lane-tabs.tsx";
import "./learn-badges.css";

/** The "Badges and streaks" page (lane A; docs/learn/launch/tp-all/SEAM.md). Not built yet, so its tab is not shown (learn-nav.ts LANE_TABS, `built`). */
export function BadgesAdmin(_: LaneTabProps) {
  const id = useId();
  return (
    <section className="card la-admin" aria-labelledby={id}>
      <h2 id={id}>Badges and streaks</h2>
      <p className="notice">Badges and streaks is being built.</p>
    </section>
  );
}
