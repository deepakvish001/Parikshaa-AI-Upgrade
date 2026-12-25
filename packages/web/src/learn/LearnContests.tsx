import { Suspense, useCallback, useEffect } from "react";
import { lazy } from "../lazy-chunk.ts";
import { ContestList } from "../contest/ContestList.tsx";
import { shell } from "../contest/routes.ts";
import { useLearn } from "./context.tsx";
import { Loading, useLearnConfig, useLearnData, useSettings } from "./data.tsx";
import "./learn-contests.css";

/**
 * The contests screen (TUF-PARITY-PLAN §2 row 73; docs/learn/CONTEST.md §8.4 #1), lane F's (docs/learn/launch/tp-all/SEAM.md): the
 * proctored contests' list, as the contest app draws it; with `contestOneList` on, one list of proctored and practice
 * contests (ContestHub.tsx); with `contestRating` on, the learner's rating above either, and with `contestVirtual` their
 * run under way. Below either, while `stageTests` is on, the practice contests anyone may start at any time.
 */
const ContestHub = lazy(() => import("./ContestHub.tsx").then((m) => ({ default: m.ContestHub })));
const RatingCard = lazy(() => import("./ContestHub.tsx").then((m) => ({ default: m.RatingCard })));
const RunsUnderWay = lazy(() => import("./ContestHub.tsx").then((m) => ({ default: m.RunsUnderWay })));
const PracticeContests = lazy(() => import("./PracticeContests.tsx").then((m) => ({ default: m.PracticeContests })));
const ContestInShell = lazy(() => import("../contest/ContestApp.tsx").then((m) => ({ default: m.ContestInShell })));

export function Contests() {
  const { site, signedIn } = useLearnData();
  const { features } = useSettings();
  const anyTime = features.stageTests ? (
    <Suspense fallback={null}>
      <PracticeContests />
    </Suspense>
  ) : null;
  if (features.contestOneList)
    return (
      <>
        <Suspense fallback={<Loading />}>
          <ContestHub />
        </Suspense>
        {anyTime}
      </>
    );
  return (
    <div className="lf-page">
      {features.contestVirtual && signedIn ? (
        <Suspense fallback={null}>
          <RunsUnderWay />
        </Suspense>
      ) : null}
      {features.contestRating && signedIn ? (
        <Suspense fallback={null}>
          <RatingCard />
        </Suspense>
      ) : null}
      <ContestList site={site} embedded />
      {anyTime}
    </div>
  );
}

/**
 * A contest's page (`contest/<slug>`, its scoreboard, result and practice) inside Learn's shell. The contest app opens
 * Learn for it while `contestShell` is on (contest/ContestApp.tsx); reached here any other way with that off (signing
 * in comes back to it), the address is loaded, and the contest app shows it.
 */
export function ContestPage({ sub }: { readonly sub: string | null }) {
  const { site } = useLearnData();
  const { go } = useLearn();
  const { config, settled } = useLearnConfig();
  const mine = shell.opened || config.features.contestShell;
  const elsewhere = settled && !mine;
  useEffect(() => {
    if (elsewhere) window.location.reload();
  }, [elsewhere]);
  const move = useCallback((path: string, replace: boolean) => go(path, replace), [go]);
  return mine && sub !== null ? (
    <Suspense fallback={<Loading shape="doc" />}>
      <ContestInShell key={sub} site={site} path={`contest/${sub}`} go={move} />
    </Suspense>
  ) : (
    <Loading shape="doc" />
  );
}
