import type { LanePageProps } from "./lane-pages.tsx";
import { Placeholder } from "./placeholder.tsx";
import "./learn-account.css";

/** `account` and the addresses below it (`sub`). Lane E's (docs/learn/launch/tp-all/SEAM.md); not built yet: it says so, as every such screen does. */
export function MyAccount(_: LanePageProps) {
  return (
    <div className="le-page">
      <Placeholder id="account" />
    </div>
  );
}
