import { useQueryClient } from "@tanstack/react-query";
import { ToastProvider } from "@parikshaa/brand/ui";
import { Suspense, useCallback, useEffect, useRef, type ReactNode } from "react";
import { Broken } from "../Broken.tsx";
import { CHECK, ROOMS } from "../hire-rooms/index.ts";
import { lazy } from "../lazy-chunk.ts";
import { useLook, usePageTheme } from "../look.ts";
import { HireProvider, useHire } from "./context.tsx";
import { useFocusAfter } from "./focus.ts";
import { ButtonLink, Loading, Nothing, NotLoaded } from "./kit.tsx";
import { useApplication, mineKey } from "./queries.ts";
import { hireRouteOf, hrefs, navigate, usePath, type HireRoute } from "./routes.ts";
import { Shell } from "./Shell.tsx";
import { SignInPage } from "./SignIn.tsx";
import { useTitle } from "./title.ts";
import "./hire.css";

/**
 * Hire for candidates (docs/HIRE-V2.md §2; H9): the job and careers pages anyone may read, and the candidate's own
 * pages under `/my`. One lazy part of the web app, each page a part of its own; drawn as docs/hire/mock-v1.
 */

const JobPage = lazy(() => import("./HireJob.tsx"));
const CareersPage = lazy(() => import("./HireCareers.tsx"));
const FindJob = lazy(() => import("./HireFind.tsx"));
const Apply = lazy(() => import("./HireApply.tsx"));
const Applications = lazy(() => import("./HireApplications.tsx"));
const Application = lazy(() => import("./HireApplication.tsx"));
const ProfilePage = lazy(() => import("./HireProfile.tsx"));

export default function HireApp() {
  useLook();
  usePageTheme(true);
  return (
    <HireProvider>
      <ToastProvider>
        <Pages />
      </ToastProvider>
    </HireProvider>
  );
}

function Pages() {
  const path = usePath();
  const route = hireRouteOf(path);
  const { signedIn } = useHire();
  const main = useRef<HTMLElement>(null);
  const first = useRef(true);

  // A new page starts at its top, and says so to a screen reader, as a page the browser loads does.
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    window.scrollTo(0, 0);
    main.current?.focus({ preventScroll: true });
  }, [path]);

  // Signing in or out puts another page in this one's place at the same address: what had the focus is gone with it.
  useFocusAfter(signedIn, main);

  const page = (
    <Broken at={path}>
      <Suspense fallback={<Loading />}>{draw(route)}</Suspense>
    </Broken>
  );
  if (bare(route))
    return (
      <main className="hire" id="main" ref={main} tabIndex={-1}>
        {page}
      </main>
    );
  return (
    <Shell route={route} main={main}>
      {page}
    </Shell>
  );
}

/** Whether the whole window is the page's. */
const bare = (route: HireRoute): boolean => (route.page === "room" && ROOMS[route.room]?.frame === "bare") || (route.page === "check" && CHECK?.frame === "bare");

function draw(route: HireRoute): ReactNode {
  switch (route.page) {
    case "job":
      return <JobPage key={`${route.company}.${route.code}`} company={route.company} code={route.code} />;
    case "apply":
      return <Apply key={`${route.company}.${route.code}`} company={route.company} code={route.code} />;
    case "find":
      return <FindJob />;
    case "careers":
      return <CareersPage company={route.company} />;
    case "applications":
      return (
        <Mine title="My applications" why="Sign in to see your applications.">
          <Applications />
        </Mine>
      );
    case "profile":
      return (
        <Mine title="Profile" why="Sign in to see your profile.">
          <ProfilePage />
        </Mine>
      );
    case "application":
      return (
        <Mine title="My application" why="Sign in to see this application.">
          <Application key={route.applicationId} id={route.applicationId} />
        </Mine>
      );
    case "room":
      return (
        <Mine title="My application" why="Sign in with the email you applied from: this opens only for you.">
          <RoomPage key={`${route.applicationId}/${route.room}`} route={route} />
        </Mine>
      );
    case "check":
      return CHECK === null ? <Lost /> : <CheckPage />;
    case "lost":
      return <Lost />;
  }
}

/** A page of the candidate's own: signing in stands in its place until they have. */
function Mine({ title, why, children }: { readonly title: string; readonly why: string; readonly children: ReactNode }) {
  const { signedIn } = useHire();
  return signedIn ? children : <SignInPage title={title} why={why} />;
}

function Lost() {
  useTitle("Not here", { noindex: true });
  return (
    <div className="hj-pg">
      <Nothing title="This page is not here" asPage>
        <p>The link may be cut short, or the job may have closed.</p>
        <ButtonLink to={hrefs.applications} look="primary">
          My applications
        </ButtonLink>
      </Nothing>
    </div>
  );
}

/** L4's rooms (rooms.ts), each drawn once its application is here. */
function RoomPage({ route }: { readonly route: Extract<HireRoute, { page: "room" }> }) {
  const { client } = useHire();
  const queries = useQueryClient();
  const application = useApplication(route.applicationId);
  const room = ROOMS[route.room];
  const back = hrefs.application(route.applicationId);
  const leave = useCallback(() => navigate(back), [back]);
  const refresh = useCallback(() => queries.invalidateQueries({ queryKey: [...mineKey, "applications"] }), [queries]);
  useTitle(room?.title ?? "My application", { noindex: true });

  if (application.isPending) return <Loading />;
  // A room already open keeps its place when a later reading fails: only the first one stands in its way.
  if (application.data === undefined) return <NotLoaded error={application.error} onAgain={() => void application.refetch()} />;
  if (room === undefined)
    return (
      <div className="hj-pg">
        <Nothing title="This does not open here yet" asPage>
          <p>Your application is as it was. We will write to you when this page is ready.</p>
          <ButtonLink to={back} look="primary">
            Back to the application
          </ButtonLink>
        </Nothing>
      </div>
    );
  return <room.Screen application={application.data} client={client} refresh={refresh} leave={leave} rest={route.rest} />;
}

function CheckPage() {
  useTitle(CHECK?.title ?? "Check my computer", { noindex: true });
  const leave = useCallback(() => navigate(hrefs.applications), []);
  return CHECK === null ? null : <CHECK.Screen leave={leave} />;
}
