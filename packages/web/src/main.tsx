import { StrictMode, Suspense, useState, type ComponentProps } from "react";
import { lazy } from "./lazy-chunk.ts";
import { createRoot } from "react-dom/client";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { App } from "./App.tsx";
import { Broken } from "./Broken.tsx";
import { ExamPage } from "./exam-page.ts";
import { PracticeRoot } from "./PracticeRoot.tsx";
import { handOffPending, isContestPath } from "./contest/routes.ts";
import { deviceStore, learnV2On } from "./learn/flag.ts";
import { openLearn } from "./learn/screen-chunks.tsx";
import { isPracticeContestPage } from "./practice/contest-path.ts";
import "./styles.css";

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

// Pages of their own, each loaded only there:
const path = window.location.pathname;
const Apart =
  // a proctored contest's phone camera (docs/learn/CONTEST.md §3.2 E1), /eye/<code>, opened on a phone from the
  // laptop's QR, or /eye to type the code;
  /^\/eye(?:\/|$)/.test(path)
    ? lazy(() => import("./contest/EyeApp.tsx"))
    : // a live interview's second camera (row 106), which a phone opens from the QR on the candidate's computer;
      /^\/interview-phone\/?$/.test(path)
      ? lazy(() => import("./live-video/InterviewPhone.tsx"))
      : // and Hire's pages for candidates (docs/HIRE-V2.md §2): /jobs/<company>.<code>, /careers/<company> and /my.
        /^\/(?:jobs|careers|my)(?:\/|$)/.test(path)
        ? lazy(() => import("./hire/HireApp.tsx"))
        : null;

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
          {Apart !== null ? (
            <Suspense fallback={<p role="status">Loading…</p>}>
              <ExamPage value={Exam}>
                <Apart />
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

// Learn's shell, its screen's code and what the page reads first are asked for together, and it is drawn when the
// first two are here (learn/screen-chunks.tsx); not for the contest app or a practice contest's older pages, which
// PracticeRoot opens in its place. Not
// awaited at the top: Learn's chunks import this one, and would wait for it to finish.
const inLearn = learnV2 && practiceSite !== null && !isContestPath(practiceSite, window.location.pathname) && !handOffPending(practiceSite) && !isPracticeContestPage(practiceSite, window.location.pathname, window.location.search);
if (inLearn) void openLearn(practiceSite).then(draw);
else draw();
