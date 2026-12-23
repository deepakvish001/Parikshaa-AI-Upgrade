import { lazy, Suspense, useId, type ReactNode } from "react";
import { TabPanel, Tabs } from "@parikshaa/brand/ui";
import type { LearnConfig } from "@parikshaa/core/browser";
import { useLearn } from "./context.tsx";
import { Loading, useSettings } from "./data.tsx";
import type { LanePageProps } from "./lane-pages.tsx";
import { Placeholder } from "./placeholder.tsx";
import "./learn-badges.css";

/**
 * Achievements (TUF-PARITY-PLAN §2 rows 70 to 72): a tab each for badges, rewards and the leaderboard, with an address
 * of its own (`achievements/rewards`). A tab whose feature is off is not there, and its address opens the first tab.
 * Lane A's page; lane B adds its tab in its block (docs/learn/launch/tp-all/SEAM.md).
 */
interface AchievementsTab {
  readonly id: string;
  readonly label: string;
  readonly on: (config: LearnConfig) => boolean;
  readonly panel: () => ReactNode;
}

// ---- Lane B ----
const Leaderboard = lazy(() => import("./LearnLeaderboard.tsx").then((m) => ({ default: m.Leaderboard })));
// ---- end lane B ----

const TABS: readonly AchievementsTab[] = [
  // ---- Lane A ----
  { id: "badges", label: "Badges", on: () => true, panel: () => <Placeholder id="achievements" /> },
  { id: "rewards", label: "Rewards", on: (c) => c.features.rewards, panel: () => <Placeholder id="achievements" /> },
  // ---- end lane A ----
  // ---- Lane B ----
  { id: "leaderboard", label: "Leaderboard", on: (c) => c.features.leaderboard, panel: () => <Leaderboard /> },
  // ---- end lane B ----
];

export function Achievements({ sub }: LanePageProps) {
  const { go } = useLearn();
  const config = useSettings();
  const id = useId();
  const tabs = TABS.filter((tab) => tab.on(config));
  const tab = tabs.find((x) => x.id === sub) ?? tabs[0]!;
  return (
    <div className="la-page">
      {tabs.length < 2 ? null : <Tabs label="Achievements" idBase={id} items={tabs} value={tab.id} onChange={(next) => go(`achievements/${next}`, true)} />}
      {tabs.length < 2 ? (
        tab.panel()
      ) : (
        tabs.map((x) => (
          <TabPanel key={x.id} idBase={id} id={x.id} value={tab.id}>
            {x === tab ? <Suspense fallback={<Loading />}>{x.panel()}</Suspense> : null}
          </TabPanel>
        ))
      )}
    </div>
  );
}
