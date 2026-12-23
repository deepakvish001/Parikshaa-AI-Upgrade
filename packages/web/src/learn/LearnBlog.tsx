import type { LanePageProps } from "./lane-pages.tsx";
import { Placeholder } from "./placeholder.tsx";
import "./learn-public.css";

/** `blog` and the addresses below it (`sub`). Lane H's (docs/learn/launch/tp-all/SEAM.md); not built yet: it says so, as every such screen does. */
export function Blog(_: LanePageProps) {
  return (
    <div className="lh-page">
      <Placeholder id="blog" />
    </div>
  );
}
