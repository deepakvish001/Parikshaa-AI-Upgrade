import { useId } from "react";
import type { LaneTabProps } from "./lane-tabs.tsx";
import "./learn-social.css";

/** The "Moderation" page (lane B; docs/learn/launch/tp-all/SEAM.md). Not built yet, so its tab is not shown (learn-nav.ts LANE_TABS, `built`). */
export function Moderation(_: LaneTabProps) {
  const id = useId();
  return (
    <section className="card lb-admin" aria-labelledby={id}>
      <h2 id={id}>Moderation</h2>
      <p className="notice">Moderation is being built.</p>
    </section>
  );
}
