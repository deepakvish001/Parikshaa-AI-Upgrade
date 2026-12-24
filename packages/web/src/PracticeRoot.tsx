import { Suspense, useState } from "react";
import { lazy } from "./lazy-chunk.ts";
import { handOffPending, isContestPath } from "./contest/routes.ts";
import { CHUNKS, fromChunk } from "./learn/screen-chunks.tsx";
import { isRecoverPath } from "./learn/reset-link.ts";
import { isLearnPage, isPracticeContestPage } from "./practice/contest-path.ts";

/**
 * A practice site (ROADMAP §15) lives at /practice/<site>. It is loaded only
 * there: a candidate sitting an exam never downloads it. With the flag
 * `learn_v2` on (learn/flag.ts) the site shows Learn v2's shell instead, from
 * a chunk of its own with its own styles, so neither the exam pages nor
 * today's practice pages carry any of it.
 *
 * A proctored contest's pages (`/practice/<site>/contest…`, a guardian's page
 * among them; docs/learn/CONTEST.md §3.1) are an app of their own, whichever shell
 * the site shows, chosen before either loads. So is the site's root when
 * Google's sign-in comes back for the contest app (contest/routes.ts): it
 * keeps the session and returns to the contest's page before Learn's shell,
 * which would land on Aaj, ever mounts.
 *
 * A practice contest's pages are still the older site's (practice/contest-path.ts): it opens for them with Learn on too,
 * for as long as the learner is on them, and nothing about the device's choice of shell changes. The other way round,
 * what coins buy is Learn's page alone, so Learn opens for it and for the coin store's old addresses.
 *
 * A forgotten password's two pages (learn/LearnReset.tsx) are Learn's on every site: the older pages and a contest's
 * link to them, and what follows them is a load back into the site's own shell.
 */
const PracticeApp = lazy(() => import("./practice/PracticeApp.tsx").then((m) => ({ default: m.PracticeApp })));
const LearnApp = fromChunk(CHUNKS.app, (m) => m.LearnApp);
const ContestApp = lazy(() => import("./contest/ContestApp.tsx").then((m) => ({ default: m.ContestApp })));

export function PracticeRoot({ site, learnV2 }: { readonly site: string; readonly learnV2: boolean }) {
  // Chosen once, at load: the contest app moves between its own pages by itself.
  const [contest] = useState(() => isContestPath(site, window.location.pathname) || handOffPending(site));
  const [older] = useState(() => isPracticeContestPage(site, window.location.pathname, window.location.search));
  const [recover] = useState(() => isRecoverPath(site, window.location.pathname));
  const [coins] = useState(() => isLearnPage(site, window.location.pathname));
  return (
    <Suspense fallback={null}>
      {contest ? <ContestApp site={site} learn={learnV2} /> : coins || (learnV2 && !older) ? <LearnApp site={site} /> : recover ? <LearnApp site={site} older /> : <PracticeApp site={site} learn={learnV2} />}
    </Suspense>
  );
}
