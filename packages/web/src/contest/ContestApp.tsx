import { lazy, Suspense } from "react";
import { Empty } from "@parikshaa/brand/kit";
import { ContestBoardPage } from "./ContestBoard.tsx";
import { ContestBrief } from "./ContestBrief.tsx";
import { ContestList } from "./ContestList.tsx";
import { ContestResult } from "./ContestResult.tsx";
import { ContestProvider, useContest } from "./context.tsx";
import { GuardianPage } from "./GuardianPage.tsx";
import { IntegrityCase } from "./IntegrityCase.tsx";
import { Frame, Loading } from "./parts.tsx";
import { contestRouteOf } from "./routes.ts";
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
 * - `contest/<slug>/integrity/<case>`: a confirmed finding and its appeal (L12);
 * - `contest/guardian/<token>`: a guardian's page, from the link sent to them (§12.2).
 *
 * The contest's words are English only; a statement reads in English or Hinglish, and the notice in English or हिंदी.
 * Every page has its loading, failed, empty and offline states (DESIGN-SYSTEM §9), and the workspace its first visit.
 */
export function ContestApp({ site, baseUrl = "/api" }: { readonly site: string; readonly baseUrl?: string }) {
  return (
    <ContestProvider site={site} baseUrl={baseUrl}>
      <Pages />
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
    case "case":
      return <IntegrityCase key={route.caseId} slug={route.slug} caseId={route.caseId} />;
    case "guardian":
      return <GuardianPage token={route.token} />;
  }
}
