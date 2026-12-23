import { useId } from "react";
import type { LaneTabProps } from "./lane-tabs.tsx";
import "./learn-public.css";

/** The "Hall of fame" page (lane H; docs/learn/launch/tp-all/SEAM.md). Not built yet, so its tab is not shown (learn-nav.ts LANE_TABS, `built`). */
export function HallOfFameAdmin(_: LaneTabProps) {
  const id = useId();
  return (
    <section className="card lh-admin" aria-labelledby={id}>
      <h2 id={id}>Hall of fame</h2>
      <p className="notice">Hall of fame is being built.</p>
    </section>
  );
}
