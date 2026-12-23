import { useId } from "react";
import type { LaneTabProps } from "./lane-tabs.tsx";
import "./learn-public.css";

/** The "Referral" page (lane H; docs/learn/launch/tp-all/SEAM.md). Not built yet, so its tab is not shown (learn-nav.ts LANE_TABS, `built`). */
export function ReferralAdmin(_: LaneTabProps) {
  const id = useId();
  return (
    <section className="card lh-admin" aria-labelledby={id}>
      <h2 id={id}>Referral</h2>
      <p className="notice">Referral is being built.</p>
    </section>
  );
}
