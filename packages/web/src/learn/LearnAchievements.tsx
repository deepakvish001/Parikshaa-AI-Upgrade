import { Suspense, useId, type ReactNode } from "react";
import { lazy } from "../lazy-chunk.ts";
import { TabPanel, Tabs } from "@parikshaa/brand/ui";
import type { LearnConfig } from "@parikshaa/core/browser";
import { useLearn } from "./context.tsx";
import { Loading, useLearnData, useSettings } from "./data.tsx";
import type { LanePageProps } from "./lane-pages.tsx";
import { useAchievements } from "./api-badges.ts";
import "@parikshaa/brand/engage.css";
import "./learn-badges.css";

/**
 * Achievements (TUF-PARITY-PLAN §2 rows 70 to 72): a tab each for badges, rewards and the leaderboard, with an address
 * of its own (`achievements/rewards`). A tab whose feature is off is not there, and its address opens Badges.
 * Lane A's page; lane B adds its tab in its block (docs/learn/launch/tp-all/SEAM.md).
 */
interface AchievementsTab {
  readonly id: string;
  readonly label: string;
  readonly on: (config: LearnConfig) => boolean;
  /** `part`: what follows the tab in the address (`rewards/coins`). */
  readonly panel: (part: string | null) => ReactNode;
}

// ---- Lane A ----
const Badges = lazy(() => import("./achievements-badges.tsx").then((m) => ({ default: m.Badges })));
const Rewards = lazy(() => import("./achievements-rewards.tsx").then((m) => ({ default: m.Rewards })));
// ---- end lane A ----
// ---- Lane B ----
const Leaderboard = lazy(() => import("./LearnLeaderboard.tsx").then((m) => ({ default: m.Leaderboard })));
// ---- end lane B ----

// Badges is the page an address without a tab opens, whatever its place in the row.
const TABS: readonly AchievementsTab[] = [
  // ---- Lane B ----
  { id: "leaderboard", label: "Leaderboard", on: (c) => c.features.leaderboard, panel: () => <Leaderboard /> },
  // ---- end lane B ----
  // ---- Lane A ----
  { id: "badges", label: "Badges", on: () => true, panel: () => <Badges /> },
  { id: "rewards", label: "Rewards", on: (c) => c.features.rewards, panel: (part) => <Rewards part={part} /> },
  // ---- end lane A ----
];

export function Achievements({ sub }: LanePageProps) {
  const { go } = useLearn();
  const config = useSettings();
  const id = useId();
  // Rewards switched off while a claim is under way: its tab stays for that learner, so an approved parcel gets its address.
  const { signedIn } = useLearnData();
  const claims = useAchievements(signedIn && !config.features.rewards).data?.openClaims ?? 0;
  const tabs = TABS.filter((tab) => tab.on(config) || (tab.id === "rewards" && claims > 0));
  const [first, part = null] = sub?.split("/") ?? [];
  const tab = tabs.find((x) => x.id === first) ?? tabs.find((x) => x.id === "badges")!;
  return (
    <div className="la-page">
      <h1 className="ln-page-h1">Achievements</h1>
      {tabs.length < 2 ? null : <Tabs className="la-tabs" label="Achievements" idBase={id} items={tabs} value={tab.id} onChange={(next) => go(`achievements/${next}`, true)} />}
      {tabs.length < 2 ? (
        <Suspense fallback={<Loading />}>{tab.panel(part)}</Suspense>
      ) : (
        tabs.map((x) => (
          <TabPanel key={x.id} idBase={id} id={x.id} value={tab.id}>
            {x === tab ? <Suspense fallback={<Loading />}>{x.panel(part)}</Suspense> : null}
          </TabPanel>
        ))
      )}
    </div>
  );
}
