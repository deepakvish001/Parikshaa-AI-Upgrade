import { Suspense, useCallback, useState } from "react";
import { lazy } from "../lazy-chunk.ts";
import { Empty } from "@parikshaa/brand/kit";
import { useSwitches } from "./after-api.ts";
import { ContestBoardPage } from "./ContestBoard.tsx";
import { ContestBrief } from "./ContestBrief.tsx";
import { ContestList } from "./ContestList.tsx";
import { ContestResult } from "./ContestResult.tsx";
import { ContestProvider, useContest } from "./context.tsx";
import { GuardianPage } from "./GuardianPage.tsx";
import { IntegrityCase } from "./IntegrityCase.tsx";
import { Frame, Loading } from "./parts.tsx";
import { contestRouteOf, inShell, shell, type ContestRoute } from "./routes.ts";
import { SystemCheck } from "./SystemCheck.tsx";
import "./contest.css";

/**
 * The lobby and the workspace come in a chunk of their own (docs/learn/CONTEST.md §6.8), with the page's proctoring:
 * the list, a brief and a result never carry them, and everything the contest needs at its start is on the device
 * from the lobby on.
 */
const ContestLive = lazy(() => import("./ContestLive.tsx").then((m) => ({ default: m.ContestLive })));

/**
 * A practice site's proctored contests (docs/learn/CONTEST.md §2.1, §3.1; lane C3), an app of its own at
 * `/practice/<site>/contest…`, chosen by PracticeRoot.tsx before Learn's shell or the practice app loads:
 *
 * - `contest`: the list (L1);
 * - `contest/<slug>`: the brief and registration (L2), signing in on it when signed out;
 * - `contest/<slug>/check`: the system check (L3);
 * - `contest/<slug>/live`: the lobby (L4–L8), then the workspace from the start (L9), with its overlays;
 * - `contest/<slug>/board`: the scoreboard (L10);
 * - `contest/<slug>/result`: the learner's result (L11);
 * - `contest/<slug>/practice`, and `contest/practice/<slug>` for a practice contest: once it is over, its problems and
 *   editorials, and taking it again against its clock (TP6);
 * - `contest/<slug>/integrity/<case>`: a confirmed finding and its appeal (L12);
 * - `contest/guardian/<token>`: a guardian's page, from the link sent to them (§12.2).
 *
 * The contest's words are English only; a statement reads in English or Hinglish, and the notice in English or हिंदी.
 * Every page has its loading, failed, empty and offline states (DESIGN-SYSTEM §9), and the workspace its first visit.
 */
/** A past contest's problems, editorials and runs (TP6): a chunk of its own, off the way of a contest to come. */
const ContestAfter = lazy(() => import("./ContestAfter.tsx").then((m) => ({ default: m.ContestAfter })));
const LearnApp = lazy(() => import("../learn/LearnApp.tsx").then((m) => ({ default: m.LearnApp })));

/** `learn`: the site shows Learn, whose shell a contest's page may be drawn in (`contestShell`). */
export function ContestApp({ site, baseUrl, learn = false }: { readonly site: string; readonly baseUrl?: string; readonly learn?: boolean }) {
  return (
    <ContestProvider site={site} {...(baseUrl === undefined ? {} : { baseUrl })}>
      {learn ? <InLearn /> : <Pages />}
    </ContestProvider>
  );
}

/**
 * The page a load opens, in Learn's shell where the site has it so (`contestShell`, off until staff turn it on) and it is
 * one the shell draws (routes.ts `inShell`). Chosen once: the check, the lobby and the contest are full pages always.
 */
function InLearn() {
  const { site, pathname } = useContest();
  const [asked] = useState(() => inShell(contestRouteOf(site, pathname)));
  const switches = useSwitches(asked);
  if (!asked) return <Pages />;
  if (!switches.settled)
    return (
      <Frame>
        <Loading label="Opening the contest…" shape="doc" />
      </Frame>
    );
  return switches.shell || shell.opened ? <Shell site={site} /> : <Pages />;
}

function Shell({ site }: { readonly site: string }) {
  useState(() => (shell.opened = true));
  return (
    <Suspense fallback={null}>
      <LearnApp site={site} />
    </Suspense>
  );
}

/** A contest's page inside Learn's shell (learn/LearnContests.tsx ContestPage): `path` is its address, `go` Learn's own way to another. */
export function ContestInShell({ site, path, go }: { readonly site: string; readonly path: string; readonly go: (path: string, replace: boolean) => void }) {
  const onGo = useCallback(
    (to: string, replace: boolean) => {
      if (!inShell(contestRouteOf(site, `/practice/${site}/${to}`)) && to !== "contests" && to !== "leaderboard") return false;
      go(to, replace);
      return true;
    },
    [site, go],
  );
  const route = contestRouteOf(site, `/practice/${site}/${path}`);
  return (
    <ContestProvider site={site} embedded onGo={onGo}>
      {route === null || !inShell(route) ? null : <Page route={route} />}
    </ContestProvider>
  );
}

function Pages() {
  const { site, pathname, href, follow } = useContest();
  const route = contestRouteOf(site, pathname);
  if (route === null)
    return (
      <Frame>
        <Empty
          title="No contest page at this address"
          body="The link may have a typo."
          action={
            <a className="ct-btn ct-btn-pri" href={href("contest")} onClick={follow("contest")}>
              See all contests
            </a>
          }
        />
      </Frame>
    );
  return <Page route={route} />;
}

function Page({ route }: { readonly route: ContestRoute }) {
  switch (route.screen) {
    case "list":
      return <ContestList />;
    case "brief":
      return <ContestBrief key={route.slug} slug={route.slug} />;
    case "check":
      return <SystemCheck key={route.slug} slug={route.slug} />;
    case "live":
      return (
        <Suspense
          fallback={
            <Frame>
              <Loading label="Opening the lobby…" shape="workspace" />
            </Frame>
          }
        >
          <ContestLive key={route.slug} slug={route.slug} />
        </Suspense>
      );
    case "board":
      return <ContestBoardPage key={route.slug} slug={route.slug} />;
    case "result":
      return <ContestResult key={route.slug} slug={route.slug} />;
    case "after":
      return (
        <Suspense
          fallback={
            <Frame>
              <Loading label="Loading the contest…" shape="doc" />
            </Frame>
          }
        >
          <ContestAfter key={`${route.kind}/${route.slug}`} kind={route.kind} slug={route.slug} />
        </Suspense>
      );
    case "case":
      return <IntegrityCase key={route.caseId} slug={route.slug} caseId={route.caseId} />;
    case "guardian":
      return <GuardianPage token={route.token} />;
  }
}
