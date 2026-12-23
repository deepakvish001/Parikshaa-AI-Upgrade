import { useId } from "react";
import type { LaneTabProps } from "./lane-tabs.tsx";
import "./learn-social.css";

/** The "Leaderboard" page (lane B; docs/learn/launch/tp-all/SEAM.md). Not built yet, so its tab is not shown (learn-nav.ts LANE_TABS, `built`). */
export function LeaderboardAdmin(_: LaneTabProps) {
  const id = useId();
  return (
    <section className="card lb-admin" aria-labelledby={id}>
      <h2 id={id}>Leaderboard</h2>
      <p className="notice">Leaderboard is being built.</p>
    </section>
  );
}
