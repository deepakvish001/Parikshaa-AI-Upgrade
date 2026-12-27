import { Suspense, useId, type ReactNode } from "react";
import { lazy } from "../lazy-chunk.ts";
import { TabPanel, Tabs } from "@parikshaa/brand/ui";
import type { LearnConfig } from "@parikshaa/core/browser";
import { useLearn } from "./context.tsx";
import { Loading, useLearnData, useSettings } from "./data.tsx";
import type { LanePageProps } from "./lane-pages.tsx";
import { progressText, useAchievements, type AchievementsView } from "./api-badges.ts";
import { Bar } from "./box.tsx";
import { PageHead } from "./page-head.tsx";
import "./page-parts.css";
import "@parikshaa/brand/engage.css";
import "./learn-badges.css";

/**
 * Achievements (TUF-PARITY-PLAN §2 rows 70 and 71): a tab each for badges and rewards, with an address of its own
 * (`achievements/rewards`). A tab whose feature is off is not there, and its address opens Badges. The leaderboard was a
 * third until it had a page of its own (LearnLeaderboard.tsx).
 * Lane A's page; a lane adds a tab in its block (docs/learn/launch/tp-all/SEAM.md).
 */
/** How many are earned, and the one that is closest: the nearest by the share of it done. */
function headLine({ groups }: AchievementsView): string {
  const all = groups.flatMap((g) => g.badges);
  const earned = all.filter((b) => b.state === "earned").length;
  if (earned === 0) return "Your first badge is one solved problem away.";
  const near = all.filter((b) => b.state !== "earned" && b.have > 0).sort((a, b) => b.have / b.need - a.have / a.need)[0];
  return `${earned} earned.${near === undefined ? "" : ` The next one is close: ${near.title}, ${progressText(near)}.`}`;
}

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

// Badges is the page an address without a tab opens, whatever its place in the row.
const TABS: readonly AchievementsTab[] = [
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
  const [first, part = null] = sub?.split("/") ?? [];
  const mine = useAchievements(signedIn && (!config.features.rewards || first !== "rewards")).data;
  const tabs = TABS.filter((tab) => tab.on(config) || (tab.id === "rewards" && (mine?.openClaims ?? 0) > 0));
  const tab = tabs.find((x) => x.id === first) ?? tabs.find((x) => x.id === "badges")!;
  const earned = mine?.groups.reduce((n, g) => n + g.earned, 0);
  const all = mine?.groups.reduce((n, g) => n + g.total, 0);
  return (
    <div className="pp-page la-page">
      <PageHead title="Achievements" sub={mine === undefined ? "Badges for the days, problems and courses you finish." : headLine(mine)} tone="gold" picture="medal">
        {all === undefined || all === 0 ? null : (
          <div className="la-of">
            <Bar done={earned!} of={all} />
            <p>
              {earned} of {all} badges
            </p>
          </div>
        )}
      </PageHead>
      {tabs.length < 2 ? null : <Tabs className="pp-tabs" label="Achievements" idBase={id} items={tabs} value={tab.id} onChange={(next) => go(`achievements/${next}`, true)} />}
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
