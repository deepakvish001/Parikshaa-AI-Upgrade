import { useId } from "react";
import type { LaneTabProps } from "./lane-tabs.tsx";
import "./learn-tools.css";

/** The "Aptitude and quizzes" page (lane G; docs/learn/launch/tp-all/SEAM.md). Not built yet, so its tab is not shown (learn-nav.ts LANE_TABS, `built`). */
export function AptitudeAdmin(_: LaneTabProps) {
  const id = useId();
  return (
    <section className="card lg-admin" aria-labelledby={id}>
      <h2 id={id}>Aptitude and quizzes</h2>
      <p className="notice">Aptitude and quizzes is being built.</p>
    </section>
  );
}
