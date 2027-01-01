import { lazy, Suspense, type ComponentType } from "react";
import type { ConsoleClient } from "../api.ts";
import type { LaneTab } from "../learn-nav.ts";
import type { Allowed } from "./content-kit.tsx";
import type { PracticeCan } from "./Practice.tsx";

/**
 * The console pages TP2 to TP8's lanes own (docs/learn/launch/tp-all/SEAM.md): each a chunk of its own, drawn by the practice site's panel
 * (Practice.tsx) when its tab is chosen. A lane builds its component's file, then sets its tab's `built` in learn-nav.ts.
 */
export interface LaneTabProps {
  readonly client: ConsoleClient;
  readonly can: PracticeCan;
}

/** The service desk's steps (docs/learn/ADMIN-PANEL.md §1), each as `Gate` and `TwoStepBanner` take them (content-kit.tsx). */
export interface DeskCan {
  /** Hide, show and warn on what learners write (`community:moderate`). */
  readonly moderate: Allowed;
  /** Approve and send rewards (`rewards:fulfil`). */
  readonly fulfil: Allowed;
  /** Read and answer reports, write the help pages (`support:manage`). */
  readonly support: Allowed;
}

const PAGES: Readonly<Record<LaneTab, ComponentType<LaneTabProps>>> = {
  // ---- Lane A ----
  badges: lazy(() => import("./BadgesAdmin.tsx").then((m) => ({ default: m.BadgesAdmin }))),
  rewards: lazy(() => import("./RewardsAdmin.tsx").then((m) => ({ default: m.RewardsAdmin }))),
  "whats-new": lazy(() => import("./WhatsNewAdmin.tsx").then((m) => ({ default: m.WhatsNewAdmin }))),
  // ---- Lane B ----
  leaderboard: lazy(() => import("./LeaderboardAdmin.tsx").then((m) => ({ default: m.LeaderboardAdmin }))),
  moderation: lazy(() => import("./Moderation.tsx").then((m) => ({ default: m.Moderation }))),
  // ---- Lane C ----
  planner: lazy(() => import("./PlannerAdmin.tsx").then((m) => ({ default: m.PlannerAdmin }))),
  // ---- Lane D ----
  space: lazy(() => import("./SpaceAdmin.tsx").then((m) => ({ default: m.SpaceAdmin }))),
  // ---- Lane E ----
  support: lazy(() => import("./SupportQueue.tsx").then((m) => ({ default: m.SupportQueue }))),
  "help-pages": lazy(() => import("./HelpAdmin.tsx").then((m) => ({ default: m.HelpAdmin }))),
  // ---- Lane F ----
  "contest-rating": lazy(() => import("./ContestRating.tsx").then((m) => ({ default: m.ContestRating }))),
  // ---- Lane G ----
  "aptitude-sets": lazy(() => import("./AptitudeAdmin.tsx").then((m) => ({ default: m.AptitudeAdmin }))),
  // ---- Lane H ----
  pages: lazy(() => import("./PublicPagesAdmin.tsx").then((m) => ({ default: m.PublicPagesAdmin }))),
  referral: lazy(() => import("./ReferralAdmin.tsx").then((m) => ({ default: m.ReferralAdmin }))),
  "hall-of-fame": lazy(() => import("./HallOfFameAdmin.tsx").then((m) => ({ default: m.HallOfFameAdmin }))),
  // ---- Verified solves and the Pramaan Score ----
  "score-appeals": lazy(() => import("./ScoreAppeals.tsx").then((m) => ({ default: m.ScoreAppeals }))),
  // ---- Projects ----
  labs: lazy(() => import("./LabsAdmin.tsx").then((m) => ({ default: m.LabsAdmin }))),
  projects: lazy(() => import("./ProjectsAdmin.tsx").then((m) => ({ default: m.ProjectsAdmin }))),
  // ---- Taking content down ----
  takedowns: lazy(() => import("./TakedownsAdmin.tsx").then((m) => ({ default: m.TakedownsAdmin }))),
  // ---- end lanes ----
};

export function LanePage({ tab, ...props }: LaneTabProps & { readonly tab: LaneTab }) {
  const Shown = PAGES[tab];
  return (
    <Suspense fallback={<p className="notice">Loading…</p>}>
      <Shown {...props} />
    </Suspense>
  );
}
