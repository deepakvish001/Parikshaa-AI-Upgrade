import type { LanePageProps } from "./lane-pages.tsx";
import { Placeholder } from "./placeholder.tsx";
import "./learn-space.css";

/** `experiences` and the addresses below it (`sub`). Lane D's (docs/learn/launch/tp-all/SEAM.md); not built yet: it says so, as every such screen does. */
export function Experiences(_: LanePageProps) {
  return (
    <div className="ld-page">
      <Placeholder id="experiences" />
    </div>
  );
}
