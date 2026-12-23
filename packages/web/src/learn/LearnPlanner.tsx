import type { LanePageProps } from "./lane-pages.tsx";
import { MeraPlan } from "./LearnPlan.tsx";
import "./learn-planner.css";

/** `plan` and the addresses below it (the wizard's steps, a sprint, a day). Lane C's (docs/learn/launch/tp-all/SEAM.md); until the `planWizard` feature is built and on, the plan as it was. */
export function Planner(_: LanePageProps) {
  return <MeraPlan />;
}
