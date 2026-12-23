import { useId } from "react";
import type { LaneTabProps } from "./lane-tabs.tsx";
import "./learn-badges.css";

/** The "What's new" page (lane A; docs/learn/launch/tp-all/SEAM.md). Not built yet, so its tab is not shown (learn-nav.ts LANE_TABS, `built`). */
export function WhatsNewAdmin(_: LaneTabProps) {
  const id = useId();
  return (
    <section className="card la-admin" aria-labelledby={id}>
      <h2 id={id}>What's new</h2>
      <p className="notice">What's new is being built.</p>
    </section>
  );
}
