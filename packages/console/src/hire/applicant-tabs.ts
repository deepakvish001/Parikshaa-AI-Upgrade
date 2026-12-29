import { lazy, type ComponentType } from "react";
import type { Application, Job } from "./hire-api.ts";
import type { ApplicantTab } from "./hire-nav.ts";

/**
 * The tabs of an applicant's page, in the mock's order. A tab shows once it has a panel: to add one, give it its lazy
 * line here (a component, default exported, given the application and its job). Links to a tab without one are not drawn.
 */
export interface PanelProps {
  readonly a: Application;
  readonly job: Job;
}
export const TABS: readonly { readonly id: ApplicantTab; readonly name: string; readonly panel?: ComponentType<PanelProps> }[] = [
  { id: "overview", name: "Overview", panel: lazy(() => import("./ApplicantOverview.tsx")) },
  { id: "resume", name: "Resume", panel: lazy(() => import("./ApplicantResume.tsx")) },
  { id: "test", name: "Test", panel: lazy(() => import("./ApplicantTest.tsx")) },
  { id: "ai", name: "AI interview", panel: lazy(() => import("./ApplicantAi.tsx")) },
  { id: "live", name: "Live", panel: lazy(() => import("./interview-panel.tsx").then((m) => ({ default: m.LiveTab }))) },
  { id: "integrity", name: "Integrity", panel: lazy(() => import("./integrity-panel.tsx").then((m) => ({ default: m.IntegrityTab }))) },
  { id: "timeline", name: "Timeline", panel: lazy(() => import("./ApplicantTimeline.tsx")) },
  { id: "messages", name: "Messages", panel: lazy(() => import("./ApplicantMessages.tsx")) },
  { id: "offer", name: "Offer", panel: lazy(() => import("./offer-panel.tsx").then((m) => ({ default: m.OfferTab }))) },
];
export const hasTab = (id: ApplicantTab): boolean => TABS.some((t) => t.id === id && t.panel !== undefined);
