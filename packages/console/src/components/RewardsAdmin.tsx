import { useId } from "react";
import type { LaneTabProps } from "./lane-tabs.tsx";
import "./learn-badges.css";

/** The "Rewards" page (lane A; docs/learn/launch/tp-all/SEAM.md). Not built yet, so its tab is not shown (learn-nav.ts LANE_TABS, `built`). */
export function RewardsAdmin(_: LaneTabProps) {
  const id = useId();
  return (
    <section className="card la-admin" aria-labelledby={id}>
      <h2 id={id}>Rewards</h2>
      <p className="notice">Rewards is being built.</p>
    </section>
  );
}
