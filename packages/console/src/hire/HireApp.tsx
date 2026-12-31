import { Component, lazy, Suspense, useCallback, useEffect, useMemo, useRef, useState, type ComponentType, type LazyExoticComponent, type ReactNode } from "react";
import { fault } from "@parikshaa/brand/faults";
import type { ConsoleClient, WhoAmI } from "../api.ts";
import { HireApi } from "./hire-api.ts";
import { Ask, Btn, HireContext, Loading, None, To, useShown, type Hire } from "./hire-kit.tsx";
import { pageKey, readRoute, samePage, writeRoute, type HirePage, type HireRoute, type TopPage } from "./hire-nav.ts";
import "./hire.css";

/**
 * Hiring in the console (docs/HIRE-V2.md §3; the owner's mock docs/hire/mock-v1): where one is, by the address, and the
 * screen for it. Each screen is a chunk of its own.
 *
 * To add a screen: give its page a line in SCREENS, its props being the place it is at. Until then nothing links to it
 * (`useHire().has`), and its address opens the hiring home. A page of no one job is named in PLACES too.
 */
type Screen<P extends HirePage> = LazyExoticComponent<ComponentType<{ readonly at: Extract<HireRoute, { page: P }> }>>;
const SCREENS: { readonly [P in HirePage]?: Screen<P> } = {
  // --- lane L1 ---
  home: lazy(() => import("./HireHome.tsx")),
  jobs: lazy(() => import("./HireJobs.tsx")),
  new: lazy(() => import("./HireEditor.tsx")),
  edit: lazy(() => import("./HireEditor.tsx")),
  job: lazy(() => import("./HirePipeline.tsx")),
  applicant: lazy(() => import("./HireApplicant.tsx")),
  settings: lazy(() => import("./HireSettings.tsx")),
  // --- lane L2 ---
  compare: lazy(() => import("./HireCompare.tsx")),
  report: lazy(() => import("./HireReports.tsx")),
  reports: lazy(() => import("./HireReports.tsx")),
  case: lazy(() => import("./HireCase.tsx")),
  integrity: lazy(() => import("./HireIntegrity.tsx")),
  interviews: lazy(() => import("./HireInterviews.tsx")),
  offers: lazy(() => import("./HireOffers.tsx")),
};
/** The row over every page: Hiring's own menu, in the mock's order. */
const PLACES: readonly (readonly [TopPage, string])[] = [
  ["home", "Home"],
  ["jobs", "Jobs"],
  ["interviews", "Interviews"],
  ["integrity", "Integrity"],
  ["offers", "Offers"],
  ["reports", "Reports"],
  ["settings", "Settings"],
];
const has = (page: HirePage): boolean => SCREENS[page] !== undefined;
/** The menu's entry a page is under. */
const placeOf = (page: HirePage): TopPage => PLACES.find(([p]) => p === page)?.[0] ?? (page === "case" ? "integrity" : page === "report" ? "reports" : "jobs");
const HOME: HireRoute = { page: "home" };

const here = (): HireRoute => {
  const at = readRoute(window.location.search) ?? HOME;
  return has(at.page) ? at : HOME;
};

/** `onDirty`: told when a page has changes not saved, so that the side bar asks before leaving Hiring too. */
export function HireApp({ client, me, onDirty }: { client: ConsoleClient; me: WhoAmI; onDirty?: (dirty: boolean) => void }) {
  const [route, setRoute] = useState(here);
  const question = useRef<string | null>(null);
  const [leaving, setLeaving] = useState<{ readonly to: HireRoute; readonly why: string } | null>(null);
  const page = useRef<HTMLDivElement>(null);
  const guard = useCallback(
    (why: string | null) => {
      question.current = why;
      onDirty?.(why !== null);
    },
    [onDirty],
  );

  const shown = useRef(route);
  shown.current = route;
  const open = useCallback((to: HireRoute, replace: boolean) => {
    window.history[replace ? "replaceState" : "pushState"](null, "", `${window.location.pathname}${writeRoute(to)}`);
    setRoute(to);
  }, []);
  const go = useCallback<Hire["go"]>(
    (to, options) => {
      const now = here();
      if (question.current !== null && !samePage(now, to)) setLeaving({ to, why: question.current });
      else open(to, options?.replace === true || writeRoute(now) === writeRoute(to));
    },
    [open],
  );

  // The address says Hiring while Hiring is open, and nothing of it after.
  useEffect(() => {
    if (readRoute(window.location.search) === null) open(shown.current, true); // Its own place: React's development mode closes and opens it once.
    const back = () => {
      const to = here();
      if (question.current === null || samePage(shown.current, to)) return setRoute(to);
      // Back from unsaved changes: the page stays, and asks.
      window.history.pushState(null, "", `${window.location.pathname}${writeRoute(shown.current)}`);
      setLeaving({ to, why: question.current });
      return undefined;
    };
    window.addEventListener("popstate", back);
    return () => {
      window.removeEventListener("popstate", back);
      if (readRoute(window.location.search) !== null) window.history.replaceState(null, "", window.location.pathname);
    };
  }, [open]);
  useEffect(() => {
    const unload = (event: BeforeUnloadEvent) => {
      if (question.current !== null) event.preventDefault();
    };
    window.addEventListener("beforeunload", unload);
    return () => window.removeEventListener("beforeunload", unload);
  }, []);

  // A new page opens at its top, its title in focus once it is drawn; the first one leaves the focus where it was.
  const before = useRef(route);
  useEffect(() => {
    if (samePage(before.current, route)) return undefined;
    before.current = route;
    window.scrollTo?.({ top: 0 });
    const root = page.current;
    if (root === null) return undefined;
    const focus = () => {
      const title = root.querySelector<HTMLElement>("h1");
      title?.focus({ preventScroll: true });
      return title !== null;
    };
    if (focus()) return undefined;
    const drawn = new MutationObserver(() => focus() && drawn.disconnect());
    drawn.observe(root, { childList: true, subtree: true });
    return () => drawn.disconnect();
  }, [route]);

  const hire = useMemo<Hire>(
    () => ({
      api: new HireApi(client),
      client,
      me,
      can: (permission) => me.permissions.includes(permission),
      waits: (permission) => (me.waitingOnEmail ?? []).includes(permission),
      interviews: me.permissions.includes("attempt:review") || me.permissions.includes("hire:interview"),
      route,
      go,
      has,
      guard,
    }),
    [client, me, route, go, guard],
  );
  const Shown = SCREENS[route.page] as ComponentType<{ readonly at: HireRoute }> | undefined;
  const places = PLACES.filter(([p]) => has(p));
  const row = useShown<HTMLElement>(route.page);

  return (
    <HireContext.Provider value={hire}>
      <div className="hire hr-app" ref={page}>
        {places.length < 2 ? null : (
          <nav className="hr-places" ref={row} aria-label="Hiring">
            {places.map(([p, name]) => (
              <To key={p} to={{ page: p }} aria-current={placeOf(route.page) === p ? "page" : undefined}>
                {name}
              </To>
            ))}
          </nav>
        )}
        <Broken key={pageKey(route)}>
          <Suspense
            fallback={
              <div className="hr-page">
                <Loading what="Opening" />
              </div>
            }
          >
            {Shown === undefined ? null : <Shown at={route} />}
          </Suspense>
        </Broken>
        {leaving === null ? null : (
          <Ask
            title="Leave without saving?"
            onClose={() => setLeaving(null)}
            foot={
              <>
                <span className="hr-grow" />
                <Btn onClick={() => setLeaving(null)}>Stay here</Btn>
                <Btn
                  kind="danger"
                  onClick={() => {
                    guard(null);
                    setLeaving(null);
                    open(leaving.to, false);
                  }}
                >
                  Leave without saving
                </Btn>
              </>
            }
          >
            <p className="hr-sub">{leaving.why}</p>
          </Ask>
        )}
      </div>
    </HireContext.Provider>
  );
}

/** A screen that failed to load (a new version was put out) or to draw: said, with a way on, never a blank page. */
class Broken extends Component<{ readonly children: ReactNode }, { readonly broken: boolean }> {
  override state = { broken: false };
  static getDerivedStateFromError() {
    return { broken: true };
  }
  override componentDidCatch(error: unknown) {
    fault(error);
  }
  override render() {
    if (!this.state.broken) return this.props.children;
    return (
      <section className="hr-box" role="alert">
        <None action={<Btn onClick={() => window.location.reload()}>Reload the page</Btn>}>This page could not be opened. Reload to try again.</None>
      </section>
    );
  }
}
