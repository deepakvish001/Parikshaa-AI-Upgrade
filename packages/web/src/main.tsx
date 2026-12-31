import { StrictMode, Suspense, useState, type ComponentProps } from "react";
import { lazy } from "./lazy-chunk.ts";
import { createRoot } from "react-dom/client";
import { watchFaults, watchPage } from "@parikshaa/brand/faults";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { App } from "./App.tsx";
import { InviteGate } from "./components/InviteGate.tsx";
import { Broken } from "./Broken.tsx";
import { ExamPage } from "./exam-page.ts";
import { PracticeRoot } from "./PracticeRoot.tsx";
import { handOffPending, isContestPath } from "./contest/routes.ts";
import { deviceStore, learnV2On } from "./learn/flag.ts";
import { openLearn } from "./learn/screen-chunks.tsx";
import { isPracticeContestPage } from "./practice/contest-path.ts";
import "./styles.css";

watchFaults("web", () => import("@parikshaa/brand/fault-report"));

// A practice site (ROADMAP §15) lives at /practice/<site>; PracticeRoot loads it.
const practiceSite = /^\/practice\/([a-z0-9][a-z0-9-]*)(?:\/|$)/.exec(window.location.pathname)?.[1] ?? null;

// A practice site installs as an app of its own (Prep §17): its manifest, and
// in a production build the service worker that keeps the day offline and
// shows the daily reminder. An exam page registers neither.
if (practiceSite !== null) {
  const head = (tag: string, attributes: Record<string, string>) => document.head.append(Object.assign(document.createElement(tag), attributes));
  head("link", { rel: "manifest", href: `/api/practice/${practiceSite}/manifest.webmanifest` });
  head("link", { rel: "apple-touch-icon", href: "/icons/icon-192.png" });
  head("meta", { name: "theme-color", content: "#1f57f5" });
  if (import.meta.env.PROD && "serviceWorker" in navigator) {
    void navigator.serviceWorker.register("/sw.js", { scope: `/practice/${practiceSite}/` }).catch(() => undefined);
  }
}

// Learn v2's shell in its place, only where the flag `learn_v2` is on (learn/flag.ts).
const learnV2 = practiceSite !== null && learnV2On(window.location.search, import.meta.env.VITE_LEARN_V2, deviceStore());

// Pages a code or a program opens (linked-pages.tsx): a contest's phone camera, an interview's, Safe Exam Browser's.
const LinkedPage = lazy(() => import("./linked-pages.tsx"));
const linked = /^\/(?:eye|seb|interview-phone)(?:\/|$)/.test(window.location.pathname);

// Hire's pages for candidates (docs/HIRE-V2.md §2): /jobs/<company>.<code>, /careers/<company> and /my, loaded only there.
const HireApp = lazy(() => import("./hire/HireApp.tsx"));
const hirePage = /^\/(?:jobs|careers|my)(?:\/|$)/.test(window.location.pathname);

// The exam page as Hire opens it, with a memory of its own: its names for what it reads are not the portal's.
function Exam(props: ComponentProps<typeof App>) {
  const [queries] = useState(() => new QueryClient({ defaultOptions: { queries: { retry: false } } }));
  return (
    <QueryClientProvider client={queries}>
      <App {...props} />
    </QueryClientProvider>
  );
}

const root = document.getElementById("root");
if (root === null) throw new Error("No #root element");

const draw = () =>
  createRoot(root).render(
    <StrictMode>
      <Broken>
        <QueryClientProvider client={new QueryClient({ defaultOptions: { queries: { retry: false } } })}>
          {linked ? (
            <Suspense fallback={<p role="status">Loading…</p>}>
              <LinkedPage App={App} InviteGate={InviteGate} />
            </Suspense>
          ) : hirePage ? (
            <Suspense fallback={<p role="status">Loading…</p>}>
              <ExamPage value={Exam}>
                <HireApp />
              </ExamPage>
            </Suspense>
          ) : practiceSite === null ? (
            <App />
          ) : (
            <PracticeRoot site={practiceSite} learnV2={learnV2} />
          )}
        </QueryClientProvider>
      </Broken>
    </StrictMode>,
  );

// Sentry's SDK (brand/src/watch.ts) on a practice site's own pages alone: never beside an exam, a contest, an interview or a
// company's test, whose faults the few lines above tell.
if (practiceSite !== null && !isContestPath(practiceSite, window.location.pathname) && !handOffPending(practiceSite) && !isPracticeContestPage(practiceSite, window.location.pathname, window.location.search))
  watchPage("web", () => import("@parikshaa/brand/watch"));

// Learn's shell, its screen's code and what the page reads first are asked for together, and it is drawn when the
// first two are here (learn/screen-chunks.tsx); not for the contest app or a practice contest's older pages, which
// PracticeRoot opens in its place. Not
// awaited at the top: Learn's chunks import this one, and would wait for it to finish.
const inLearn = learnV2 && practiceSite !== null && !isContestPath(practiceSite, window.location.pathname) && !handOffPending(practiceSite) && !isPracticeContestPage(practiceSite, window.location.pathname, window.location.search);
if (inLearn) void openLearn(practiceSite).then(draw);
else draw();
