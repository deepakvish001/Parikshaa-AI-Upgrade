import type { LanePageProps } from "./lane-pages.tsx";
import { Placeholder } from "./placeholder.tsx";
import "./learn-tools.css";

/** `saved-code` and the addresses below it (`sub`). Lane G's (docs/learn/launch/tp-all/SEAM.md); not built yet: it says so, as every such screen does. */
export function SavedCode(_: LanePageProps) {
  return (
    <div className="lg-page">
      <Placeholder id="saved-code" />
    </div>
  );
}
