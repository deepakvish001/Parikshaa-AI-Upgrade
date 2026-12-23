import type { LanePageProps } from "./lane-pages.tsx";
import { Placeholder } from "./placeholder.tsx";
import "./learn-public.css";

/** `referral` and the addresses below it (`sub`). Lane H's (docs/learn/launch/tp-all/SEAM.md); not built yet: it says so, as every such screen does. */
export function Referral(_: LanePageProps) {
  return (
    <div className="lh-page">
      <Placeholder id="referral" />
    </div>
  );
}
